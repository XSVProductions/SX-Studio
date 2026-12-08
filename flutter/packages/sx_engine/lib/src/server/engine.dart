import 'dart:async';
import 'dart:convert';
import 'dart:io';
import 'dart:typed_data';

import 'package:path/path.dart' as p;
import 'package:shelf/shelf.dart';
import 'package:shelf/shelf_io.dart' as shelf_io;
import 'package:shelf_static/shelf_static.dart';
import 'package:sx_api/sx_api.dart';

import '../apc40/runner.dart';
import '../dmx/dmx_hub.dart';
import '../dmx/dmx_output.dart';
import '../show/find_show.dart';
import '../show/show_env.dart';
import '../dmx/default_dmx.dart';
import '../sx/default_sx_app.dart';
import '../sx/live_hold.dart';
import '../sx/sx_app.dart';
import '../tools/drop_control.dart';
import '../ps_compat.dart';
import '../viz/floorplan_store.dart';
import '../viz/model_store.dart';
import '../viz/stream.dart';
import 'api.dart';
import 'edit_revision.dart';
import 'kiosk.dart';
import 'lifetime.dart';
import 'phone.dart';
import 'queue.dart';
import 'queue_guard.dart';
import 'routes/gdrive.dart';
import 'routes/routes.dart';
import 'workspace.dart';

/// The version this build of SX Studio reports, and compares with GitHub's
/// newest release.
const sxStudioVersion = String.fromEnvironment('SX_VERSION', defaultValue: '2.0.0');

/// How to start the engine.
class EngineConfig {
  const EngineConfig({
    this.port = 47321,
    required this.token,
    this.showPath,
    this.webDir,
    this.dmx,
    this.phonePort = 47322,
    this.settingsDir,
    this.appVersion = sxStudioVersion,
    this.appExe,
  });

  /// Port for the laptop's own UI, on the loopback address. 0 picks a free one.
  final int port;

  /// The laptop UI's secret. Every call on the loopback port must carry it.
  /// It is never accepted on the network port.
  final String token;

  /// Use this show folder instead of looking for one. For development and tests.
  final String? showPath;

  /// The built web UI, served on both ports. Null serves the API only.
  final String? webDir;

  /// Where DMX goes. Null picks this computer's real interface.
  final DmxSpec? dmx;

  /// Network port phones and tablets connect to while phone access is on
  /// (the old relay's port). 0 picks a free one.
  final int phonePort;

  /// SX Studio's settings folder. The app passes the usual one
  /// (`settingsDir` in `find_show.dart`). Null gives the engine a throwaway
  /// folder it deletes when it stops, so a test that forgets this can never
  /// read or change the real settings.
  final String? settingsDir;

  /// SX Studio's version, for the update check.
  final String appVersion;

  /// The installed app's program, which an update opens again when it is
  /// done. Null (the engine on its own, tests) means there is nothing to
  /// update, and "update" only opens the release page.
  final String? appExe;
}

/// The laptop side of SX Studio: the tools, the save queue and the HTTP API.
///
/// The UI never touches show files or lights itself. It asks the engine over
/// HTTP, and so does a phone, which is why both see the same thing.
class Engine {
  Engine(this.config, {SxApp? sx}) : sx = sx ?? defaultSxApp(), dmx = DmxHub(config.dmx ?? defaultDmxSpec()) {
    queue = SaveQueue(
      sxOpen: () => this.sx.running,
      busy: () => dmx.busy || liveHold.on,
      reopenSx: this.sx.launch,
      runSave: runSave,
      capture: (route) {
        if (route.path.startsWith('/api/gdrive/')) {
          return queuedShowState(() => driveSetup(this).env, route, drive: () => driveSetup(this).at.dest);
        }
        return queuedShowState(show, route);
      },
      recheck: (route, state) {
        if (route.path.startsWith('/api/gdrive/')) {
          return checkQueuedShow(() => driveSetup(this).env, route, state, drive: () => driveSetup(this).at.dest);
        }
        return checkQueuedShow(show, route, state);
      },
      // in the settings folder, never the show folder
      file: () => p.join(settingsFolder, 'queued_saves.json'),
    );
    registerRoutes(this);
  }

  final EngineConfig config;
  final SxApp sx;
  final api = Api();
  late final SaveQueue queue;
  late final workspace = WorkspaceHub(this);
  int saving = 0;

  /// Set while someone aims live or the SX Player starts, so the queue does
  /// not reopen ShowXpress under them. The old server's `$liveHold`.
  final liveHold = LiveHold();

  /// See every POST run ([runSave]).
  final saveWatchers = <SaveWatcher>[];

  /// Runs a POST route, with every [saveWatchers] told before and after.
  Future<Json> runSave(ApiRoute route, ApiRequest req) async {
    final project = _projectWrites(route.path) ? workspace.project : null;
    final Map<String, List<int>>? snapshot;
    try {
      snapshot = project?.beforeSave();
    } on ToolError catch (error) {
      return {'ok': false, 'error': error.message};
    } on FileSystemException {
      return {'ok': false, 'error': 'The standalone show could not be checked.'};
    }
    saving++;
    final tokens = [
      for (final w in saveWatchers)
        () {
          try {
            return w.before(route);
          } on Object catch (e) {
            stderr.writeln('save watcher failed before ${route.path}: $e');
            return null;
          }
        }(),
    ];
    try {
      final result = await runRoute(route, req);
      if (snapshot != null) {
        try {
          if (project!.save(snapshot)) {
            await workspace.onProjectIdStamped(project);
          }
        } on ToolError catch (error) {
          return {'ok': false, 'error': error.message};
        }
      }
      return result;
    } finally {
      for (var i = 0; i < tokens.length; i++) {
        try {
          saveWatchers[i].after(route, tokens[i]);
        } on Object catch (e, st) {
          stderr.writeln('save watcher failed after ${route.path}: $e\n$st');
        }
      }
      saving--;
    }
  }

  final _parts = <Type, Object>{};
  final _onStop = <FutureOr<void> Function()>[];

  /// Runs [fn] when the engine stops. For an area's timers and sessions.
  void onStop(FutureOr<void> Function() fn) => _onStop.add(fn);

  /// Shares one area's state with the others (the player, the settings...).
  /// An area calls this from its `register...Routes`.
  void provide<T extends Object>(T part) => _parts[T] = part;

  /// What an area shared with [provide], or null when it isn't there.
  T? find<T extends Object>() => _parts[T] as T?;

  /// Phone access: on or off, the pairing code and the paired phones.
  late final phones = PhoneAccess(settingsFolder);

  /// The kiosk page's own key (see `kiosk.dart`).
  late final kiosk = KioskAccess(settingsFolder);

  /// SX Studio's settings folder.
  late final String settingsFolder = config.settingsDir ?? (_ownSettings = Directory.systemTemp.createTempSync('sx_settings_')).path;

  /// The throwaway settings folder, when the config named none.
  Directory? _ownSettings;

  /// Live output and the player. Only one thing sends DMX at a time.
  final DmxHub dmx;

  /// When the app quits by itself: the old five-minute idle rule.
  late final lifetime = Lifetime.of(this);

  HttpServer? _server;
  HttpServer? _phoneServer;
  Timer? _tick;

  /// Why the network listener couldn't start, or ''.
  String phoneError = '';

  /// The show to work on. Throws `ToolError` when there is none.
  ShowEnv show() => workspace.show();

  /// The loopback port the laptop's UI uses.
  int get port => _server!.port;

  /// The network port phones use, or null while phone access is off.
  int? get phonePort => _phoneServer?.port;

  Future<void> start() async {
    workspace.restore();
    // saves still waiting when the app last quit; each checks the show again
    queue.restore(api.find);
    _server = await shelf_io.serve(_withWeb((req) => _handle(req, fromPhone: false), fromPhone: false), InternetAddress.loopbackIPv4, config.port);
    if (phones.on) await setPhoneListener(true);
    _tick = Timer.periodic(const Duration(seconds: 1), (_) {
      if (workspace.switching) return;
      queue.step();
      find<Apc40Runner>()?.step();
      find<DropControl>()?.step();
      lifetime.step();
    });
  }

  /// Starts or stops the network listener for phones. A failure to start is
  /// kept in [phoneError] for the Phone & iPad card.
  Future<void> setPhoneListener(bool on) async {
    if (!on) {
      find<VizStream>()?.revokePhones();
      await _phoneServer?.close(force: true);
      _phoneServer = null;
      return;
    }
    if (_phoneServer != null) return;
    // the app always names its web build: a phone must not be told to open a page that isn't there
    if (config.webDir case final web? when !File('$web/index.html').existsSync()) {
      phoneError = 'The phone page of SX Studio is missing - install SX Studio again.';
      return;
    }
    final web = _withWeb((req) => _handle(req, fromPhone: true), fromPhone: true);
    // every call from a phone is "the last phone", as the old relay noted it
    FutureOr<Response> handler(Request req) {
      phones.saw(_ip(req));
      return web(req);
    }

    try {
      // IPv6 and IPv4 together where the computer has both
      _phoneServer = await shelf_io.serve(handler, InternetAddress.anyIPv6, config.phonePort);
      phoneError = '';
    } on SocketException {
      try {
        _phoneServer = await shelf_io.serve(handler, InternetAddress.anyIPv4, config.phonePort);
        phoneError = '';
      } on SocketException catch (e) {
        phoneError = "Port ${config.phonePort} can't be used (${e.osError?.message ?? e.message})";
      }
    }
  }

  Future<void> stop() async {
    _tick?.cancel();
    for (final fn in _onStop) {
      await fn();
    }
    await dmx.stopAll();
    workspace.close();
    dmx.artNetOrigins.close();
    await _phoneServer?.close(force: true);
    await _server?.close(force: true);
    if (_ownSettings case final own? when own.existsSync()) own.deleteSync(recursive: true);
  }

  /// Serves the built web UI next to the API, when there is one. The UI's
  /// files need no key: a phone has to load them to show the pairing screen.
  /// A phone's page carries its key back when it showed the current one.
  Handler _withWeb(Handler api, {required bool fromPhone}) {
    final web = config.webDir;
    final files = web == null || !Directory(web).existsSync() ? null : createStaticHandler(web, defaultDocument: 'index.html');
    return (req) async {
      final path = req.url.path;
      if (find<VizModelStore>() case final models? when path.startsWith(VizModelStore.publicPath)) {
        return fromPhone && !phones.on ? _text(403, 'Phone access is turned off in SX Studio.') : models.serve(req);
      }
      if (find<VizFloorPlanStore>() case final plans? when path.startsWith(VizFloorPlanStore.publicPath)) {
        return fromPhone && !phones.on ? _text(403, 'Phone access is turned off in SX Studio.') : plans.serve(req);
      }
      // the old server's `switch ($path)` ignored case
      if (path.toLowerCase().startsWith('api/') || psEq(path, _brandPath)) return api(req);
      if (fromPhone && psEq(path, kioskPagePath) && req.method == 'GET') {
        return phones.on ? kioskPage(kiosk, req) : _text(403, 'Phone access is turned off in SX Studio.');
      }
      if (files == null || web == null) return api(req);
      if (fromPhone && (path == '' || psEq(path, 'index.html')) && req.method == 'GET') {
        return phones.on ? phonePage(web, phones, req) : _text(403, 'Phone access is turned off in SX Studio.');
      }
      final response = await files(req);
      if (!path.startsWith('viz/') || response.statusCode != 200) return response;
      final contentType = switch (path.split('.').last) {
        'glb' => 'model/gltf-binary',
        'gltf' => 'model/gltf+json',
        'obj' => 'text/plain; charset=utf-8',
        'webp' => 'image/webp',
        'hdr' => 'application/octet-stream',
        _ => null,
      };
      return contentType == null ? response : response.change(headers: {'content-type': contentType, 'cache-control': 'no-cache'});
    };
  }

  static const _pairPath = '/api/phone/pair';
  static const _brandPath = 'brand.png';

  /// `/brand.png`: the user's own banner image for Home, when they put one in
  /// the settings folder. Needs no key, as before. 404 when there is none,
  /// and the UI shows its built-in one.
  Response _brand() {
    final folders = [settingsFolder, if (config.settingsDir != null) '$homeDir/AwaazTools'];
    for (final folder in folders) {
      final f = File('$folder/$_brandPath');
      if (f.existsSync()) return Response.ok(f.readAsBytesSync(), headers: {'content-type': 'image/png', 'cache-control': 'no-store'});
    }
    return Response.notFound('no brand image');
  }

  Future<Response> _handle(Request req, {required bool fromPhone}) async {
    final path = '/${req.url.path}';
    // The stream uses the short-lived ticket in place of the general API key.
    if (find<VizStream>() case final stream? when psEq(path, VizStream.path)) {
      if (fromPhone && !phones.on) return _json({'ok': false, 'error': 'Phone access is turned off in SX Studio.'}, 403);
      return await stream.upgrade(req, phone: fromPhone);
    }
    final route = api.find(path);
    if (fromPhone) {
      // The phones' key only. The laptop's token means nothing on this port.
      // a kiosk's key reaches the kiosk's own calls and nothing else
      final no = phones.on && kiosk.allows(req, path) ? null : phones.refuse(req, path: path, laptopOnly: route != null && !route.phone);
      if (no != null) return _json({'ok': false, 'error': no, 'out': ''}, 403);
    }
    if (psEq(req.url.path, _brandPath)) return _brand();
    if (psEq(path, _pairPath)) return _pair(req, fromPhone: fromPhone);
    if (route == null) return _json({'ok': false, 'error': 'Unknown action.', 'out': ''}, 404);
    // the header, or `?t=` as the old page's `sendBeacon` sent it on leaving
    final key = req.headers['x-sx-token'] ?? '';
    final window = switch (path) {
      '/api/viz/selection' || '/api/viz/selection/set' || '/api/viz/aim' || '/api/viz/aim/release' => find<VizStream>()?.windowSelection(req, phone: fromPhone),
      _ => null,
    };
    if (!fromPhone && window == null && !sameSecret(key.isEmpty ? req.url.queryParameters['t'] ?? '' : key, config.token)) {
      return _json({'ok': false, 'error': 'Open SX Studio from its icon.', 'out': ''}, 403);
    }
    lifetime.touch();
    if (req.method != route.method) return _json({'ok': false, 'error': 'Wrong method.', 'out': ''}, 405);
    if (fromPhone && (req.contentLength ?? 0) > 4000000) return _json({'ok': false, 'error': 'Too big.', 'out': ''}, 413);

    var body = const <String, Object?>{};
    if (req.method == 'POST') {
      final String text;
      final requestLimit = switch (route.path) {
        VizModelStore.importPath => VizModelStore.maxRequestBytes,
        VizFloorPlanStore.importPath => VizFloorPlanStore.maxRequestBytes,
        '/api/viz/gdtf/import' || '/api/viz/mvr/import' => ((vizExchangeMaxBytes + 2) ~/ 3) * 4 + 4096,
        _ => null,
      };
      if (requestLimit != null) {
        final bytes = BytesBuilder(copy: false);
        await for (final chunk in req.read()) {
          if (bytes.length + chunk.length > requestLimit) return _json({'ok': false, 'error': 'The uploaded file is too large.'}, 413);
          bytes.add(chunk);
        }
        try {
          text = utf8.decode(bytes.takeBytes());
        } on FormatException {
          return _json({'ok': false, 'error': 'The request is not valid JSON.'}, 400);
        }
      } else {
        text = await req.readAsString();
      }
      if (text.trim().isNotEmpty) {
        try {
          final decoded = jsonDecode(text);
          if (decoded is! Map) throw const FormatException();
          body = decoded.cast<String, Object?>();
        } on FormatException {
          return _json({'ok': false, 'error': 'The request is not valid JSON.', 'out': ''}, 400);
        }
      }
    }
    if (window != null) {
      if (find<VizStream>()?.windowSelection(req, phone: fromPhone) != window) {
        return _json({'ok': false, 'error': 'The 3D window is disconnected.'}, 403);
      }
      if (path == '/api/viz/aim') body = {...body, 'venueId': window.venueId, 'rigId': window.rigId};
    }
    final revision = req.headers['x-sx-workspace'];
    final stale = revision != null && revision != workspace.revision;
    if (path != '/api/sx' && (stale || workspace.switching)) {
      return _json({'ok': false, 'error': 'The workspace changed. Reopen this screen and try again.'}, 409);
    }
    if (workspace.studio && _legacyAction(path)) {
      return _json({'ok': false, 'error': 'This action belongs to the ShowXpress workspace.'}, 409);
    }
    if (!workspace.studio && (workspace.scoped || revision != null) && _studioAction(path)) {
      return _json({'ok': false, 'error': 'This action belongs to the SX Studio workspace.'}, 409);
    }
    if (req.method == 'POST' && workspace.scoped && revision == null && window == null && !_sharedAction(path)) {
      return _json({'ok': false, 'error': 'Open the current workspace before changing this show.'}, 409);
    }
    if (workspace.project != null && _projectWrites(path) && saving != 0) {
      return _json({'ok': false, 'error': 'Wait for the current standalone save.'}, 409);
    }
    // ShowXpress open and the page asked to queue: done when ShowXpress
    // closes. Otherwise now, and the tool refuses while ShowXpress is open.
    // Transfer routes validate hashes and queue explicitly so they also work from Studio mode.
    if (route.queue != null && !path.startsWith('/api/workspace/transfer/') && psTruthy(body['queue']) && !workspace.studio && sx.running) {
      try {
        return _json(queue.add(route, body, query: req.url.queryParameters, fromPhone: fromPhone));
      } on ToolError catch (error) {
        return _json({'ok': false, 'error': error.message, 'out': ''});
      } on FileSystemException {
        return _json({'ok': false, 'error': 'The show files could not be checked. Nothing was queued.', 'out': ''});
      }
    }
    final request = ApiRequest(body: body, query: req.url.queryParameters, fromPhone: fromPhone);
    final result = await (route.method == 'POST' ? runSave(route, request) : runRoute(route, request));
    return _json(result, result['code'] == 'edit_conflict' ? 409 : 200);
  }

  /// `/api/phone/pair`: the one call a phone may make without a key.
  Future<Response> _pair(Request req, {required bool fromPhone}) async {
    if (req.method != 'POST') return _json({'ok': false, 'error': 'Wrong method.', 'out': ''}, 405);
    if (!fromPhone) return _json({'ok': false, 'error': 'Pairing is for phones.'});
    if ((req.contentLength ?? 0) > 10000) return _json({'ok': false, 'error': 'Too big.', 'out': ''}, 413);
    var code = '';
    try {
      final j = jsonDecode(await req.readAsString());
      if (j is Map) code = '${j['pin'] ?? ''}';
    } on FormatException {
      code = '';
    }
    try {
      final key = phones.pair(code);
      return _json({'ok': true, 'key': key}, 200, phones.cookieHeader);
    } on PairRefused catch (e) {
      // a wrong code answers slowly, so guessing takes longer
      if (e.wrongCode) await Future<void>.delayed(const Duration(milliseconds: 600));
      return _json({'ok': false, 'error': e.message});
    }
  }

  String _ip(Request req) {
    final info = req.context['shelf.io.connection_info'];
    if (info is! HttpConnectionInfo) return '';
    final a = info.remoteAddress;
    // an IPv4 phone on the IPv6 listener shows as ::ffff:a.b.c.d
    return a.address.startsWith('::ffff:') ? a.address.substring(7) : a.address;
  }

  Response _json(Object? value, [int status = 200, Map<String, String> more = const {}]) =>
      Response(status, body: jsonEncode(value), headers: {'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...more});

  Response _text(int status, String text) => Response(status, body: text, headers: {'content-type': 'text/plain', 'cache-control': 'no-store'});
}

bool _projectWrites(String path) => const {
  '/api/auto/save',
  '/api/presets/save',
  '/api/presets/delete',
  '/api/presets/starters',
  '/api/drop/save',
  '/api/fixtures/address',
  '/api/fixtures/add',
  '/api/fixtures/add-library',
  '/api/fixtures/remove',
  '/api/show-history/undo',
  '/api/scene/save',
  '/api/scene/revert',
  '/api/viz/venue/save',
  '/api/viz/mvr/import',
  '/api/scene/policy',
}.contains(path);

bool _legacyAction(String path) =>
    !const {'/api/rig/layout/linked', '/api/rig/layout/connect'}.contains(path) &&
    (const [
          '/api/aim/',
          '/api/rig/',
          '/api/rt/',
          '/api/color/',
          '/api/speed/',
          '/api/skip/',
          '/api/apc/',
          '/api/gdrive/',
          '/api/compare/',
          '/api/health/',
          '/api/show-file/',
          '/api/remote/',
          '/api/presets/showxpress/',
          '/api/looks/',
          '/api/move/',
        ].any(path.startsWith) ||
        const {
          '/api/aim',
          '/api/apply',
          '/api/home',
          '/api/rig',
          '/api/rt',
          '/api/color',
          '/api/speed',
          '/api/skip',
          '/api/apc',
          '/api/gdrive',
          '/api/compare',
          '/api/health',
          '/api/move',
          '/api/moves',
          '/api/show-file',
          '/api/remote',
          '/api/sx/launch',
          '/api/sx/close',
          '/api/lab/handoff',
          '/api/lab/snap',
          '/api/lab/handat',
        }.contains(path));

bool _sharedAction(String path) => const ['/api/workspace/', '/api/phone/', '/api/update/'].any(path.startsWith);

bool _studioAction(String path) => const ['/api/lab', '/api/effects', '/api/cues', '/api/presets/preview', '/api/presets/capture-playing'].any(path.startsWith);

/// Runs a route's handler and turns whatever happens into a JSON object.
Future<Json> runRoute(ApiRoute route, ApiRequest req) async {
  try {
    final r = await route.handler(req);
    if (r is String) return ToolResult(ok: true, out: r).toJson();
    // Through JSON text, so wire types become plain maps.
    final plain = jsonDecode(jsonEncode(r ?? const {'ok': true}));
    return plain is Map ? plain.cast<String, Object?>() : {'ok': true, 'value': plain};
  } on EditConflict catch (e) {
    return e.body;
  } on ToolError catch (e) {
    return ToolResult.failed(e.message).toJson();
  } catch (e, st) {
    stderr.writeln('${route.path} failed: $e\n$st');
    return ToolResult(ok: false, error: 'Something went wrong - see Full details.', out: '$e\n$st').toJson();
  }
}
