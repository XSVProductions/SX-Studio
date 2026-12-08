import 'dart:async';
import 'dart:convert';
import 'dart:io';
import 'dart:math';
import 'dart:typed_data';

import 'package:shelf/shelf.dart';
import 'package:shelf_web_socket/shelf_web_socket.dart';
import 'package:sx_api/sx_api.dart';
import 'package:web_socket_channel/web_socket_channel.dart';

import '../dmx/dmx_output.dart' show dmxFrameSize;
import '../library/fixture_library.dart';
import '../library/ofl_library.dart';
import '../player/sx_player.dart';
import '../show/show_env.dart';
import 'blind_preview.dart';
import 'frame.dart';
import 'gdtf.dart';
import 'network_input.dart';
import 'scene.dart';
import 'venue_store.dart';

/// A saved scene selection, or the built-in sample room.
typedef VizSelection = ({String? venueId, String? rigId});

typedef _Ticket = ({VizSelection selection, bool phone, bool window, int expiresAt});
typedef _Snapshot = ({int sequence, Uint8List bytes});
typedef _Status = ({String state, String message});

/// Read-only scene and live frame service, with bounded per-viewer buffering.
class VizStream {
  VizStream(
    this.venues, {
    required ShowEnv Function() show,
    required SxPlayer? Function() player,
    required void Function() touch,
    this.library,
    this.gdtf,
    this.network,
    this.parkedIds,
    this.pixelLayouts,
    VizInputSettings input = const VizInputSettings(),
  }) : _show = show,
       _player = player,
       _touch = touch,
       _input = input;

  static const _ticketLifetime = 30000;
  static const _tickHz = 20;
  static const _policyClose = 4008;
  static const _engineClose = 4001;
  static const path = '/api/viz/stream';

  final VizVenueStore venues;
  final FixtureLibrary? library;
  final VizGdtfStore? gdtf;
  final VizNetworkInput? network;
  final Set<String> Function()? parkedIds;
  final Map<String, PixelFixtureLayout> Function()? pixelLayouts;
  final ShowEnv Function() _show;
  final SxPlayer? Function() _player;
  final void Function() _touch;
  final _random = Random.secure();
  final _clock = Stopwatch()..start();
  final _epoch = DateTime.now().toUtc().toIso8601String();
  final _tickets = <String, _Ticket>{};
  final _viewers = <_Viewer>{};
  final _scenes = <VizSelection, VizScene>{};

  Timer? _timer;
  SxPlayer? _boundPlayer;
  VizPatch? _patch;
  String? _patchStamp;
  VizScene? _decoder;
  VizScene? _blindDecoder;
  BlindPreviewSpec? _blindSpec;
  BlindPreviewRunner? _blindRunner;
  _Snapshot? _samplePreview;
  VizInputSettings _input;
  VizInputMode? _networkMode;
  bool _inputChanged = false;
  double? _clockOffset;
  int _nextPatchCheck = 0, _generation = 0, _sequence = 0, _storeGeneration = -1;
  bool _sampling = false;

  /// The persisted visual input selection currently in use.
  VizInputSettings get input => _input;

  /// True when at least one connected viewer has opted into Blind Preview.
  bool get hasBlindViewer => _viewers.any((v) => v.blind);

  /// True while an isolated [BlindPreviewRunner] is live in memory.
  bool get hasActiveBlindRunner => _blindRunner != null;

  /// Current Blind Preview state reported by `/api/viz/blind`.
  Json get blindStatus => _blindSpec == null ? {'active': false} : _blindSpec!.toStatusJson(runnerActive: _blindRunner != null);

  /// Sets what Blind Preview will render for blind-opted viewers.
  ///
  /// The runner is created only while at least one blind viewer is connected.
  void setBlind(BlindPreviewSpec spec) {
    _blindSpec = spec;
    _disposeBlindRunner();
    for (final viewer in _viewers) {
      if (viewer.blind) viewer.blindDarkSent = false;
    }
    _syncBlindRunner();
  }

  /// Clears Blind Preview and disposes its runner immediately.
  void clearBlind() {
    _blindSpec = null;
    _disposeBlindRunner();
    for (final viewer in _viewers) {
      if (viewer.blind) {
        viewer
          ..blindDarkSent = false
          ..status = null
          ..latest = null;
      }
    }
  }

  void _syncBlindRunner() {
    final spec = _blindSpec;
    if (spec != null && hasBlindViewer) {
      _blindRunner ??= spec.createRunner(_clock.elapsedMilliseconds.toDouble());
      if (_blindDecoder == null && _patch != null) {
        _blindDecoder = VizScene(_patch!, null, null, _generation);
      }
      return;
    }
    _disposeBlindRunner();
  }

  void _disposeBlindRunner() {
    _blindRunner?.dispose();
    _blindRunner = null;
    _blindDecoder = null;
  }

  /// Applies input settings without opening an output or touching a show.
  Future<void> setInput(VizInputSettings settings) async {
    _input = settings;
    _inputChanged = true;
    if (_viewers.isNotEmpty) await network?.listen(settings);
  }

  /// Builds current scene metadata for a setup editor or a viewer.
  VizScene scene(VizSelection selection) => _scene(selection, _readPatch());

  VizScene _scene(VizSelection selection, VizPatch patch) {
    final id = selection.venueId;
    if (id == null && selection.rigId != null) throw ToolError('Choose a venue for this rig.');
    final venue = id == null ? null : venues.read(id);
    if (id != null && venue == null) throw ToolError('Venue not found.');
    final rig = selection.rigId == null
        ? venue?.rigs.where((rig) => rig.patchBinding == patch.binding).firstOrNull ?? venue?.rigs.firstOrNull
        : venue?.rigs.where((rig) => rig.id == selection.rigId).firstOrNull;
    if (selection.rigId != null && rig == null) throw ToolError('Rig not found in this venue.');
    return VizScene(patch, venue, rig, _generation, pixelLayouts: pixelLayouts?.call() ?? const {});
  }

  VizPatch _readPatch() {
    OflLibrary? local;
    try {
      local = library?.load();
    } on ToolError {
      // The profile still provides a usable approximation offline.
    }
    try {
      return VizPatch.read(_show(), library: local, gdtf: gdtf, parkedIds: parkedIds?.call() ?? const {});
    } on ToolError catch (e) {
      return VizPatch.empty(e.message);
    } on Exception {
      return VizPatch.empty('The fixture patch could not be read.');
    }
  }

  String? _stamp() {
    try {
      final env = _show();
      final fixtures = Directory(env.path('fixtures'));
      final files = [
        env.file('fixtures.ini'),
        env.file('rig_state.json'),
        env.file('rig_test.json'),
        if (library case final source?) File(source.downloadedPath),
        if (library?.builtInPath case final builtIn?) File(builtIn),
        if (fixtures.existsSync()) ...fixtures.listSync(followLinks: false).whereType<File>(),
      ]..sort((a, b) => a.path.compareTo(b.path));
      final result = StringBuffer(env.root);
      result.writeln(gdtf?.generation ?? 0);
      final parked = [...?parkedIds?.call()]..sort();
      result.writeln(parked.join(','));
      final px = pixelLayouts?.call() ?? const <String, PixelFixtureLayout>{};
      if (px.isNotEmpty) {
        final pxKeys = [...px.keys]..sort();
        for (final k in pxKeys) {
          final l = px[k]!;
          result.writeln('$k:${l.shape}:${l.cols}x${l.rows}:${l.serpentine}:${l.reverse}');
        }
      }
      for (final file in files) {
        final info = file.statSync();
        result.write('${file.path}:${info.modified.microsecondsSinceEpoch}:${info.size}\n');
      }
      return result.toString();
    } on Exception {
      return null;
    }
  }

  /// Creates a short-lived single-use token scoped to this listener.
  Json mint(VizSelection selection, {required bool phone}) {
    final key = _mint(selection, phone: phone, window: false);
    return {'ok': true, 'version': vizProtocolVersion, 'streamPath': '$path?ticket=$key', 'expiresInMs': _ticketLifetime};
  }

  /// Opens a fresh ticket for the single laptop pop-out.
  String mintWindow(VizSelection selection) => _mint(selection, phone: false, window: true);

  String _mint(VizSelection selection, {required bool phone, required bool window}) {
    // Resolve here so an invalid selection does not start a reconnect loop.
    _scene(selection, _patch ?? _readPatch());
    if (window) closeWindow();
    final now = _clock.elapsedMilliseconds;
    _tickets.removeWhere((_, ticket) => ticket.expiresAt <= now);
    if (_tickets.length >= 128) _tickets.remove(_tickets.keys.first);
    final key = List.generate(24, (_) => _random.nextInt(256).toRadixString(16).padLeft(2, '0')).join();
    _tickets[key] = (selection: selection, phone: phone, window: window, expiresAt: now + _ticketLifetime);
    return key;
  }

  /// Invalidates a pending window ticket or disconnects the active pop-out.
  void closeWindow() {
    _tickets.removeWhere((_, ticket) => ticket.window);
    final viewer = _viewers.where((viewer) => viewer.windowKey != null).firstOrNull;
    if (viewer != null) _remove(viewer, closeCode: _policyClose, reason: 'The 3D window was brought back into SX Studio.');
  }

  /// Authorizes the pop-out's selection and aim calls for its connected scene.
  VizSelection? windowSelection(Request request, {required bool phone}) {
    if (phone || !_windowOrigin(request)) return null;
    final key = request.headers['x-sx-viz-window'];
    if (key == null) return null;
    return _viewers.where((viewer) => viewer.windowKey == key).firstOrNull?.selection;
  }

  static bool _windowOrigin(Request request) {
    final uri = request.requestedUri;
    final origin = request.headers['origin'];
    return uri.scheme == 'http' && uri.host == '127.0.0.1' && (origin == uri.origin || (origin == null && request.method == 'GET'));
  }

  /// Verifies an upgrade and consumes its listener-bound ticket on success.
  FutureOr<Response> upgrade(Request request, {required bool phone}) {
    if (request.method != 'GET') return _refuse(405, 'Wrong method.');
    final origin = request.headers['origin'];
    if (origin == null || origin != request.requestedUri.origin) return _refuse(403, 'Wrong visualiser origin.');
    final key = request.url.queryParameters['ticket'];
    final ticket = _tickets[key];
    if (ticket == null || ticket.phone != phone || ticket.expiresAt <= _clock.elapsedMilliseconds || (ticket.window && !_windowOrigin(request))) {
      return _refuse(403, 'The visualiser ticket is no longer valid.');
    }
    if (_viewers.length >= 16) return _refuse(503, 'Too many visualiser windows are open.');
    return webSocketHandler((channel, _) {
      // The upgrade callback can run after another attempted upgrade.
      if (_tickets.remove(key) != ticket || ticket.expiresAt <= _clock.elapsedMilliseconds || _viewers.length >= 16) {
        unawaited(channel.sink.close(_policyClose, 'Ticket already used.'));
        return;
      }
      _connect(channel, ticket, windowKey: ticket.window ? key : null);
    }, allowedOrigins: [origin])(request);
  }

  static Response _refuse(int code, String reason) =>
      Response(code, body: jsonEncode({'ok': false, 'error': reason}), headers: {'content-type': 'application/json', 'cache-control': 'no-store'});

  void _connect(WebSocketChannel channel, _Ticket ticket, {required String? windowKey}) {
    if (network case final input? when _viewers.isEmpty) unawaited(input.listen(_input));
    final viewer = _Viewer(channel, ticket.phone, ticket.selection, _clock.elapsedMilliseconds, windowKey);
    _viewers.add(viewer);
    viewer.subscription = channel.stream.listen(
      (Object? message) => _message(viewer, message),
      onError: (Object _) => _remove(viewer),
      onDone: () => _remove(viewer),
      cancelOnError: true,
    );
    _touch();
    viewer.send({'type': 'hello', 'version': vizProtocolVersion, 'source': 'player', 'epoch': _epoch, 'tickHz': _tickHz});
    _refresh(_networkMode);
    _sendScene(viewer);
    if (_viewers.isNotEmpty) _timer ??= Timer.periodic(const Duration(milliseconds: 1000 ~/ _tickHz), (_) => _tick());
  }

  void _sendScene(_Viewer viewer) {
    if (!_viewers.contains(viewer)) return;
    if (viewer.scene != null && !viewer.sceneAcked) return;
    try {
      final scene = _scenes.putIfAbsent(viewer.selection, () => _scene(viewer.selection, _patch!));
      if (identical(scene, viewer.scene)) return;
      viewer
        ..scene = scene
        ..sceneAcked = false
        ..previewSent = false
        ..blindDarkSent = false
        ..status = null
        ..inFlight = null
        ..latest = null
        ..awaitingSince = _clock.elapsedMilliseconds;
      viewer.send(scene.toJson());
    } on Exception {
      _remove(viewer, closeCode: _policyClose, reason: 'The selected venue or rig is no longer available.');
    }
  }

  void _message(_Viewer viewer, Object? message) {
    if (!_viewers.contains(viewer)) return;
    if (message is! String || message.length > 1024) {
      _remove(viewer, closeCode: _policyClose, reason: 'Unsupported visualiser message.');
      return;
    }
    final Object? decoded;
    try {
      decoded = jsonDecode(message);
    } on FormatException {
      _remove(viewer, closeCode: _policyClose, reason: 'Invalid visualiser message.');
      return;
    }
    if (decoded is! Map<String, Object?>) return;
    final scene = viewer.scene;
    final now = _clock.elapsedMilliseconds;
    switch (decoded['type']) {
      case 'ping':
        _touch();
        viewer.lastHeard = now;
      case 'scene.ack' when scene != null && !viewer.sceneAcked:
        if (decoded['generation'] != scene.generation || decoded['patchRevision'] != scene.patch.revision) return;
        viewer
          ..sceneAcked = true
          ..lastHeard = now;
        if (scene.generation != _generation) _sendScene(viewer);
      case 'frame.ack' when scene != null && viewer.inFlight != null:
        if (decoded['generation'] != scene.generation || decoded['sequence'] != viewer.inFlight) return;
        final latest = viewer.latest;
        viewer
          ..inFlight = null
          ..latest = null
          ..lastHeard = now;
        if (latest != null) viewer.frame(latest, now);
      case 'viewer.blind':
        final enabled = decoded['enabled'] == true;
        viewer.lastHeard = now;
        if (viewer.blind != enabled) {
          viewer
            ..blind = enabled
            ..previewSent = false
            ..blindDarkSent = false
            ..status = null
            ..latest = null;
          _syncBlindRunner();
        }
    }
  }

  void _refresh(VizInputMode? networkMode) {
    final now = _clock.elapsedMilliseconds;
    final player = _player();
    final playerChanged = !identical(player, _boundPlayer);
    var patchChanged = false;
    var patchReplaced = false;
    if (_patch == null || playerChanged || now >= _nextPatchCheck) {
      _nextPatchCheck = now + 1000;
      final stamp = _stamp();
      if (_patch == null || stamp == null || _patchStamp != stamp) {
        _patchStamp = stamp;
        final read = _readPatch(), before = _patch;
        patchChanged = before == null || before.revision != read.revision;
        patchReplaced = before != null && before.revision != read.revision;
        if (patchChanged) _patch = read;
      }
    }
    final sourceChanged = _networkMode != networkMode || _inputChanged;
    if (!playerChanged && !patchChanged && !sourceChanged && _storeGeneration == venues.generation) return;
    if (playerChanged || sourceChanged) _clockOffset = null;
    if (patchReplaced) clearBlind();
    _networkMode = networkMode;
    _inputChanged = false;
    _boundPlayer = player;
    _storeGeneration = venues.generation;
    _scenes.clear();
    _samplePreview = null;
    _generation = (_generation + 1) & 0xffffffff;
    _sequence = 0;
    _decoder = VizScene(_patch!, null, null, _generation);
    if (_blindDecoder != null) _blindDecoder = VizScene(_patch!, null, null, _generation);
    for (final viewer in _viewers.toList()) {
      _sendScene(viewer);
    }
  }

  void _tick() {
    if (_viewers.isEmpty) return;
    final player = _player();
    final external = switch (_input.mode) {
      VizInputMode.artnet || VizInputMode.sacn => network?.frame(_input.mode),
      VizInputMode.auto when player?.running != true => network?.frame(VizInputMode.sacn) ?? network?.frame(VizInputMode.artnet),
      _ => null,
    };
    _refresh(external?.mode);
    final now = _clock.elapsedMilliseconds;
    for (final viewer in _viewers.toList()) {
      if (now - viewer.lastHeard > 35000 || ((!viewer.sceneAcked || viewer.inFlight != null) && now - viewer.awaitingSince > 10000)) {
        _remove(viewer, closeCode: _policyClose, reason: 'Visualiser stopped responding.');
      }
    }
    if (hasBlindViewer) _tickBlind(now);
    final hasLiveViewer = _viewers.any((v) => !v.blind);
    if (!hasLiveViewer) return;
    final ready = _viewers.any((v) => !v.blind && v.sceneAcked && v.scene?.generation == _generation);
    if (external != null) {
      _status((state: 'live', message: external.name));
      if (ready) _publish(external.bytes, now.toDouble(), universeMask: external.universeMask);
    } else if (_input.mode == VizInputMode.artnet || _input.mode == VizInputMode.sacn) {
      final mode = _input.mode;
      final name = mode == VizInputMode.artnet ? 'Art-Net' : 'sACN';
      _status((state: 'idle', message: network?.errorFor(mode) ?? 'Waiting for $name.'));
    } else if (player == null || !player.running) {
      _idle(now);
    } else if (!_patch!.matches(player.patch)) {
      _status((state: 'patchMismatch', message: 'Restart SX Player to use the current patch.'));
    } else if (!_sampling && ready) {
      unawaited(_sample(player, _generation));
    }
  }

  void _tickBlind(int now) {
    final spec = _blindSpec;
    if (spec == null) {
      const status = (state: 'blind', message: 'Blind preview ready. Pick a scene, look, or preset.');
      _Snapshot? dark;
      for (final viewer in _viewers) {
        if (!viewer.blind) continue;
        _setStatus(viewer, status);
        if (viewer.blindDarkSent || !viewer.sceneAcked || viewer.scene?.generation != _generation) continue;
        final decoder = _blindDecoder ??= VizScene(_patch!, null, null, _generation);
        dark ??= (
          sequence: _sequence = (_sequence + 1) & 0xffffffff,
          bytes: encodeVizFrame(
            sequence: _sequence,
            clockMs: now.toDouble(),
            generation: _generation,
            patchRevision: _patch!.revision,
            states: decoder.decode(Uint8List(dmxFrameSize), now.toDouble()),
          ),
        );
        viewer.blindDarkSent = true;
        viewer.frame(dark, now);
      }
      return;
    }
    _syncBlindRunner();
    final runner = _blindRunner;
    if (runner == null) return;
    final status = (state: 'blind', message: 'Blind preview: ${spec.label}');
    for (final viewer in _viewers) {
      if (viewer.blind) _setStatus(viewer, status);
    }
    final ready = _viewers.any((v) => v.blind && v.sceneAcked && v.scene?.generation == _generation);
    if (!ready) return;
    final clockMs = now.toDouble();
    final frameBytes = runner.frame(clockMs);
    final decoder = _blindDecoder ??= VizScene(_patch!, null, null, _generation);
    final sequence = _sequence = (_sequence + 1) & 0xffffffff;
    final states = decoder.decode(frameBytes, clockMs);
    final bytes = encodeVizFrame(sequence: sequence, clockMs: clockMs, generation: _generation, patchRevision: _patch!.revision, states: states);
    final snapshot = (sequence: sequence, bytes: bytes);
    for (final viewer in _viewers) {
      if (viewer.blind && viewer.sceneAcked && viewer.scene?.generation == _generation) viewer.frame(snapshot, now);
    }
  }

  void _idle(int now) {
    for (final viewer in _viewers) {
      if (viewer.blind) continue;
      final scene = viewer.scene;
      final preview = scene?.sampleLighting;
      _setStatus(viewer, (
        state: 'idle',
        message: preview == null ? 'SX Player is not sending DMX.' : 'Sample lighting preview. SX Player is not sending DMX.',
      ));
      if (preview == null || viewer.previewSent || !viewer.sceneAcked || scene!.generation != _generation) continue;
      final snapshot = _samplePreview ??= (
        sequence: ++_sequence,
        bytes: encodeVizFrame(sequence: _sequence, clockMs: now.toDouble(), generation: _generation, patchRevision: scene.patch.revision, states: preview),
      );
      viewer.previewSent = true;
      viewer.frame(snapshot, now);
    }
  }

  Future<void> _sample(SxPlayer player, int generation) async {
    _sampling = true;
    try {
      final sample = await player.sampleFrame();
      if (_viewers.isEmpty || generation != _generation || !identical(_player(), player)) return;
      if (sample == null) {
        _status((state: 'outputLost', message: 'The DMX output is unavailable.'));
        return;
      }
      _status((state: 'live', message: 'SX Player'));
      final now = _clock.elapsedMicroseconds / 1000;
      final offset = _clockOffset ??= now - sample.clockMs;
      final clockMs = sample.clockMs + offset;
      _publish(sample.bytes, clockMs);
    } finally {
      _sampling = false;
    }
  }

  void _publish(Uint8List frame, double clockMs, {int universeMask = 0xffff}) {
    final sequence = _sequence = (_sequence + 1) & 0xffffffff;
    final states = _decoder!.decode(frame, clockMs, universeMask: universeMask);
    final bytes = encodeVizFrame(sequence: sequence, clockMs: clockMs, generation: _generation, patchRevision: _patch!.revision, states: states);
    final now = _clock.elapsedMilliseconds;
    for (final viewer in _viewers) {
      if (!viewer.blind && viewer.sceneAcked && viewer.scene?.generation == _generation) viewer.frame((sequence: sequence, bytes: bytes), now);
    }
  }

  void _status(_Status status) {
    for (final viewer in _viewers) {
      if (!viewer.blind) _setStatus(viewer, status);
    }
  }

  void _setStatus(_Viewer viewer, _Status status) {
    if (viewer.status == status) return;
    if (status.state != 'live' && status.state != 'blind') viewer.latest = null;
    viewer.status = status;
    viewer.send({'type': 'status', 'state': status.state, 'message': status.message});
  }

  void _remove(_Viewer viewer, {int? closeCode, String? reason}) {
    if (!_viewers.remove(viewer)) return;
    if (!_viewers.any((other) => other.selection == viewer.selection)) _scenes.remove(viewer.selection);
    unawaited(viewer.subscription.cancel());
    unawaited(viewer.channel.sink.close(closeCode, reason).then<void>((_) {}, onError: (Object _) {}));
    _syncBlindRunner();
    if (_viewers.isEmpty) {
      network?.close();
      _timer?.cancel();
      _timer = null;
      _nextPatchCheck = 0;
    }
  }

  /// Revokes phone tickets and closes upgraded phone sessions immediately.
  void revokePhones() {
    _tickets.removeWhere((_, ticket) => ticket.phone);
    for (final viewer in _viewers.where((v) => v.phone).toList()) {
      _remove(viewer, closeCode: _policyClose, reason: 'Phone access was revoked.');
    }
  }

  /// Stops polling and closes all viewers on engine shutdown or workspace change.
  void stop() {
    clearBlind();
    _tickets.clear();
    for (final viewer in _viewers.toList()) {
      _remove(viewer, closeCode: _engineClose, reason: 'SX Studio is closing.');
    }
  }
}

class _Viewer {
  _Viewer(this.channel, this.phone, this.selection, this.lastHeard, this.windowKey);

  final WebSocketChannel channel;
  final bool phone;
  final VizSelection selection;
  final String? windowKey;
  late final StreamSubscription<Object?> subscription;
  int lastHeard, awaitingSince = 0;
  VizScene? scene;
  _Status? status;
  bool sceneAcked = false;
  bool previewSent = false;
  bool blind = false;
  bool blindDarkSent = false;
  int? inFlight;
  _Snapshot? latest;

  void send(Json message) => channel.sink.add(jsonEncode(message));

  void frame(_Snapshot snapshot, int now) {
    if (inFlight != null) {
      latest = snapshot;
      return;
    }
    inFlight = snapshot.sequence;
    awaitingSince = now;
    channel.sink.add(snapshot.bytes);
  }
}
