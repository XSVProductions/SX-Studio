import 'dart:async';
import 'dart:convert';
import 'dart:math' as math;

import 'package:file_selector/file_selector.dart';
import 'package:flutter/foundation.dart' show kIsWeb, listEquals;
import 'package:flutter/material.dart';
import 'package:sx_api/sx_api.dart';

import '../../app_state.dart';
import '../../page_store.dart';
import '../../theme.dart';
import '../../widgets/sx_widgets.dart';
import '../rig/control_help.dart';
import 'viz_fields.dart';
import 'viz_host.dart';
import 'viz_input.dart';
import 'viz_media_save.dart';
import 'viz_render.dart';
import 'viz_stream.dart';
import 'viz_units.dart';
import 'viz_venue_edit.dart';

part 'viz_setup_panel.dart';
part 'viz_floorplan_panel.dart';
part 'viz_paperwork.dart';
part 'viz_aim_actions.dart';
part 'viz_objects.dart';
part 'viz_exchange_actions.dart';

const _tab = 'viz';

/// The camera presets the page knows, in toolbar order.
const _cameras = {'home': 'Home', 'top': 'Top', 'front': 'Front', 'side': 'Side', 'fit': 'Fit'};

/// The four panes available in 4-view mode.
const _vizQuad = ControlTip('4-view', 'Switch between the 3D camera and a layout with top, front, side and 3D views.');
const _vizPresent = ControlTip('Present', 'Open a clean view of the venue with presentation tier controls.');
const _vizBlind = ControlTip('Blind', 'Preview a scene, look or preset in 3D without sending it to the real lights.');
const _vizAim = ControlTip('Aim live', 'Select fixtures and pick a surface in 3D to aim the real lights there.');
const _vizRelease = ControlTip('Release aim', 'Clear the live aim override and let the playing scenes control position again.');
const _vizInput = ControlTip('Viz input', 'Choose whether the 3D view follows the SX Player or receives lighting data over Art-Net or sACN.');
const _vizPaperwork = ControlTip('Paperwork', 'Generate documents from the saved rig, including patch and placement details.');

const _quadPanes = {'top': 'Top', 'front': 'Front', 'side': 'Side', 'perspective': '3D'};
const _layoutKey = 'sxh_viz_layout';
const _paneKey = 'sxh_viz_pane';

/// The sample room's entry in the venue menu (no venue saved).
const _sample = '';

/// The entry in the venue menu that starts a new venue.
const _newVenue = '+new';

/// A fixture in the view: its patch id and, for a fixture patched with a
/// quantity above one, which of them (0 for a single fixture).
typedef VizPick = VizMemberId;

/// The 3D View tab: fixture list on the left, the view in the middle, the
/// picked fixture (View) or the venue setup (Setup) on the right. The view is
/// a three.js page from the engine ([VizHostView]); everything around it is
/// Flutter.
///
/// The page gets the show from the engine's live stream: this screen asks
/// for a one-use ticket and passes the page only its path ([VizTicketer]).
/// While a venue is being edited, the page shows the unsaved venue
/// (`scene.load`) and the stream keeps the lights moving.
class VizScreen extends StatefulWidget {
  const VizScreen(BuildContext context, {super.key});

  @override
  State<VizScreen> createState() => _VizScreenState();
}

class _VizScreenState extends State<VizScreen> {
  final _host = VizHostController();
  final _media = VizMediaChunks();
  VizRenderController? _render;
  VizRenderController get _renderController => _render ??= VizRenderController(
    client: _client,
    send: _host.send,
    save: _saveMedia,
    onError: (error) {
      if (mounted) setState(() => _error = error);
    },
    nativeSave: !kIsWeb,
  );
  StreamSubscription<Map<String, Object?>>? _sub;
  late final AppLifecycleListener _life;
  late final VizTicketer _ticketer = VizTicketer(fetch: _fetchTicket, open: _openStream, onError: _streamError);

  var _shownTab = false;
  var _appVisible = true;
  var _windowBusy = false;

  /// What the page said when it started, null until it has.
  Map<String, Object?>? _ready;
  Map<String, Object?>? _perf;
  var _contextLost = false;
  var _error = '';
  var _streamNote = '';
  var _streamState = '';
  var _streamMessage = '';

  var _tier = 'auto';
  var _labels = false;
  PageStore? _store;
  var _layout = 'single';
  var _activePane = 'perspective';
  var _quadPhoneMode = false;
  var _blind = false;
  var _blindBusy = false;
  VizBlindState _blindState = const VizBlindState();
  var _blindScenes = <String, String>{};
  var _blindPresets = <String, String>{};
  String? _blindSceneFile;
  String? _blindPresetId;
  final _picked = <VizPick>[];
  Timer? _selectionPoll;
  Future<void> _selectionWrite = Future.value();
  var _selectionEdit = 0;
  var _readingSelection = false;
  var _aimBusy = false;
  var _aimApplied = false;
  var _aimStatus = '';
  var _paperworkBusy = false;

  /// The last [_active] sent, so a rebuild does not repeat it.
  bool? _sentActive;

  // venue and scene
  var _venues = <({String id, String name, int revision})>[];
  var _venueId = _sample;

  /// The venue as last saved, null for the sample room or a new venue.
  VizVenue? _saved;

  /// The venue being looked at or edited.
  VizVenue? _draft;
  var _dirty = false;
  var _saving = false;
  VizSceneInfo? _scene;
  var _loading = 'Loading the rig.';

  var _setup = false;
  var _tool = 'select';
  var _feet = true;

  /// Narrow layout: which panel shows under the view.
  var _narrowPanel = 'list';

  /// The truss open for editing in the setup panel.
  String? _openTruss;
  String? _openObject;
  var _importingObject = false;
  var _importingFloorPlan = false;
  var _calibratingFloorPlan = false;
  double? _calibMeasuredM;
  double? _calibTargetM;
  var _presentation = false;
  var _mobileControls = '';
  var _fixtureFilter = 'all';
  String? _activeTierId;
  var _exchangeBusy = false;

  // what the hang a row form holds
  String? _hangTruss;
  double? _hangSpacing;
  var _hangDrop = .25;
  var _hangBack = false;
  var _hangReverse = false;

  Timer? _previewTimer;

  @override
  void initState() {
    super.initState();
    _sub = _host.messages.listen(_onPage);
    _life = AppLifecycleListener(onStateChange: (s) => _setAppVisible(s == AppLifecycleState.resumed || s == AppLifecycleState.inactive));
    unawaited(_loadViewPrefs());
    WidgetsBinding.instance.addPostFrameCallback((_) => _loadAll());
  }

  Future<void> _loadViewPrefs() async {
    try {
      final store = await openPageStore();
      if (!mounted) return;
      _store = store;
      final savedLayout = store.get(_layoutKey);
      final savedPane = store.get(_paneKey);
      final nextLayout = savedLayout == 'quad' ? 'quad' : 'single';
      final nextPane = _quadPanes.containsKey(savedPane) ? savedPane! : 'perspective';
      if (nextLayout != _layout || nextPane != _activePane) {
        setState(() {
          _layout = nextLayout;
          _activePane = nextPane;
        });
        _host.send({'type': 'view.options', 'layout': _layout, 'activePane': _activePane});
      }
    } on Object {
      // Ignore unavailable storage; default stays single perspective view.
    }
  }

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    final shown = AppScope.of(context).tab == _tab;
    final cameBack = shown && !_shownTab;
    _shownTab = shown;
    _pushActive();
    if (cameBack && !_dirty && _scene != null) unawaited(_refreshLayoutVenue());
  }

  @override
  void dispose() {
    _previewTimer?.cancel();
    _selectionPoll?.cancel();
    _ticketer.dispose();
    _life.dispose();
    _sub?.cancel();
    _render?.dispose();
    _host.dispose();
    super.dispose();
  }

  late final AppState _app = AppScope.read(context);
  SxClient get _client => _app.client;
  bool get _poppedOut => _app.vizPoppedOut;

  /// The page draws only while someone can see it here: this tab on show, the
  /// window not minimised, and the view not popped out into its own window.
  bool get _active => _shownTab && _appVisible && !_poppedOut;

  void _setAppVisible(bool v) {
    if (v == _appVisible) return;
    _appVisible = v;
    _pushActive();
  }

  void _pushActive({bool force = false}) {
    final a = _active;
    _ticketer.setActive(a);
    if (!force && a == _sentActive) return;
    if (!a) _render?.cancel();
    _sentActive = a;
    _host.setActive(a);
    if (a) {
      _selectionPoll ??= Timer.periodic(const Duration(seconds: 2), (_) => unawaited(_readSelection()));
    } else {
      _selectionPoll?.cancel();
      _selectionPoll = null;
    }
  }

  /// For the setup panel, which is an extension and can't call setState.
  void _set(VoidCallback f) => setState(f);

  // ------------------------------------------------------------- loading

  Future<void> _loadAll() async {
    await _loadVenues();
    if (!mounted) return;
    try {
      if (_app.vizScene.venueId == null) {
        final linked = await _client.linkedRigLayout();
        if (!mounted) return;
        if (linked.strOrNull('venueId') case final id? when _venues.any((v) => v.id == id)) {
          _app.setVizScene(venueId: id, rigId: linked.strOrNull('rigId'));
        }
      }
      if (_app.vizScene.venueId case final id? when !_dirty && _venues.any((v) => v.id == id)) {
        await _pickVenue(id);
        return;
      }
    } on ApiException {
      // The venue library also works without a show or a linked room.
    }
    await _loadScene();
    unawaited(_syncBlindStatus());
  }

  VizRig? _rigFor(VizVenue venue) => vizRig(venue, _app.vizScene.venueId == venue.id ? _app.vizScene.rigId : null);

  Future<void> _refreshLayoutVenue() async {
    final id = _app.vizScene.venueId ?? _saved?.id;
    if (id == null) return _loadScene();
    if (id != _venueId) {
      await _loadVenues();
      if (mounted && !_dirty) await _pickVenue(id);
      return;
    }
    try {
      final response = await _client.vizVenue(id);
      if (!mounted || _dirty || _venueId != id) return;
      setState(() => _saved = _draft = VizVenue.fromJson(response.obj('venue')));
    } on ApiException {
      // The scene request reports a venue that has been removed.
    }
    if (mounted) {
      await _loadScene();
      unawaited(_syncBlindStatus());
    }
  }

  Future<void> _loadVenues() async {
    try {
      final j = await _client.vizVenues();
      if (!mounted) return;
      setState(() => _venues = j.list('venues', (v) => (id: v.str('id'), name: v.str('name'), revision: v.integerOrNull('revision') ?? 0)));
    } on Object catch (e) {
      if (mounted) setState(() => _error = _why(e, 'The venue list could not be read.'));
    }
  }

  Future<void> _loadScene() async {
    // a new venue isn't on the laptop yet: the sample scene, with the venue previewed over it
    final saved = _saved;
    try {
      final j = await _client.vizScene(venueId: saved?.id, rigId: saved == null ? null : _rigFor(saved)?.id);
      if (!mounted) return;
      final scene = VizSceneInfo.fromEnvelope(j);
      setState(() {
        _scene = scene;
        _loading = '';
        _picked.removeWhere((p) => scene.fixture(p) == null);
      });
      _app.setVizScene(venueId: scene.venueId, rigId: scene.rigId);
      if (_dirty) _previewSoon();
      await _readSelection();
    } on Object catch (e) {
      if (mounted) setState(() => _loading = _why(e, 'The rig could not be read.'));
    }
  }

  static String _why(Object e, String fallback) => switch (e) {
    ApiException(:final message) => message,
    FormatException(:final message) => '$fallback $message',
    _ => fallback,
  };

  // -------------------------------------------------------------- stream

  Future<String> _fetchTicket() async {
    final id = _saved?.id;
    final j = await _client.vizTicket(venueId: id, rigId: id == null ? null : _rigFor(_saved!)?.id);
    final path = j.str('streamPath');
    if (!path.startsWith('/')) throw const FormatException('The laptop sent no stream path.');
    return path;
  }

  void _openStream(String path) => _host.send({'type': 'stream.open', 'version': 1, 'streamPath': path});

  void _streamError(String why) {
    if (mounted && why != _streamNote) setState(() => _streamNote = why);
  }

  /// A different venue: drop the old stream and ask for one for this venue.
  void _restartStream() {
    _host.send({'type': 'stream.close'});
    _ticketer.reset();
    _ticketer.request();
  }

  // ---------------------------------------------------------------- page

  /// Everything the page should know, sent again whenever it (re)starts.
  void _sendState() {
    _host.send({
      'type': 'view.options',
      'tier': _tier,
      'labels': _labels,
      'labelMode': _labels ? 'name' : 'off',
      'layout': _layout,
      'activePane': _activePane,
      'blind': _blind,
    });
    _host.send({'type': 'mode.set', 'mode': _setup ? 'setup' : 'live'});
    _host.send({'type': 'tool.set', 'tool': _tool});
    if (_presentation) _host.send({'type': 'view.presentation', 'enabled': true});
    if (_activeTierId != null || _presentation) _sendPackageTier();
    if (_draft?.floorPlan case final fp?) _sendFloorPlan(fp);
    if (_dirty) _sendPreview();
    _sendSelection();
    if (_setup) _sendSetupSelection();
    _pushActive(force: true);
    _ticketer.reset();
    _ticketer.request();
  }

  /// Saves a snapshot or video from the 3D view where the user picks.
  Future<void> _saveMedia(VizMediaFile f) async {
    String text;
    try {
      final at = await saveVizMedia(f);
      if (at == null) return;
      text = 'Saved $at';
    } on Object catch (e) {
      text = 'Could not save ${f.filename}: $e';
    }
    if (!mounted) return;
    ScaffoldMessenger.maybeOf(context)?.showSnackBar(SnackBar(content: Text(text)));
  }

  void _onPage(Map<String, Object?> m) {
    if (!mounted) return;
    switch (m['type']) {
      case 'ready':
        setState(() {
          _ready = m;
          _contextLost = false;
          _error = '';
        });
        _sendState();
      case 'perf':
        // only this tab shows it: no rebuild while hidden
        if (_active) setState(() => _perf = m);
      case 'pick.fixture':
        final id = m['fixtureId'];
        if (id is! String) return;
        _pick((fixtureId: id, member: (m['member'] as num?)?.toInt() ?? 0), additive: m['additive'] == true);
      case 'aim.target':
        unawaited(_aimTarget(m));
      case 'render.request':
        if (_active) unawaited(_renderController.start(m));
      case 'render.progress':
        _render?.report(m);
      case 'media.export':
        if (m['jobId'] != null) {
          _render?.media(m);
        } else if (_media.add(m) case final f?) {
          unawaited(_saveMedia(f));
        }
      case 'stream.ticketNeeded':
        _ticketer.request();
      case 'stream.status':
        final state = '${m['state'] ?? ''}';
        final message = '${m['message'] ?? ''}';
        final up = state == 'connected' || state == 'live' || state == 'idle' || state == 'blind';
        if (up) _ticketer.connected();
        if (state == _streamState && message == _streamMessage && (!up || _streamNote.isEmpty)) return;
        // a (re)connected stream loads the saved scene over the unsaved preview: put it back
        if (state == 'connected' && _dirty && state != _streamState) _previewSoon(const Duration(milliseconds: 400));
        setState(() {
          _streamState = state;
          _streamMessage = message;
          if (up) _streamNote = '';
        });
      case 'gizmo.commit':
        _gizmoCommit(m);
      case 'structure.pick':
        final id = m.strOrNull('structureId');
        if (_setup && id != null && _draft?.structures.any((s) => s.isTruss && s.id == id) == true) _pickStructure(id, notifyPage: false);
      case 'structure.transform':
        _structureTransform(m);
      case 'object.pick':
        if (_setup && _draft?.objects.any((object) => object.id == m['objectId']) == true) {
          _pickObject(m.str('objectId'), notifyPage: false);
        }
      case 'object.transform':
        _objectTransform(m);
      case 'floorplan.calibrated':
        final measured = (m['measuredM'] as num?)?.toDouble();
        if (measured != null && measured.isFinite && measured > 0) {
          setState(() {
            _calibratingFloorPlan = false;
            _calibMeasuredM = measured;
            _calibTargetM = measured;
          });
        }
      case 'view.presentationChanged':
        final enabled = m['enabled'] == true;
        if (enabled != _presentation) {
          setState(() => _presentation = enabled);
        }
      case 'view.packageTierChanged':
        final tierId = m.strOrNull('tierId');
        if (tierId != _activeTierId) {
          setState(() => _activeTierId = tierId);
        }
      case 'view.layoutChanged':
        final layout = m.strOrNull('layout');
        final pane = m.strOrNull('activePane');
        final nextLayout = layout == 'quad' || layout == 'single' ? layout! : _layout;
        final nextPane = pane != null && _quadPanes.containsKey(pane) ? pane : _activePane;
        final nextPhoneMode = m.containsKey('phoneMode') ? m['phoneMode'] == true : _quadPhoneMode;
        if (nextLayout != _layout || nextPane != _activePane || nextPhoneMode != _quadPhoneMode) {
          setState(() {
            _layout = nextLayout;
            _activePane = nextPane;
            _quadPhoneMode = nextPhoneMode;
          });
          _store?.set(_layoutKey, _layout);
          _store?.set(_paneKey, _activePane);
        }
      case 'contextLost':
        setState(() => _contextLost = true);
      case 'error':
        setState(() => _error = '${m['message'] ?? 'The 3D view hit a problem.'}');
    }
  }

  void _pick(VizPick p, {required bool additive}) {
    setState(() {
      _openTruss = _openObject = null;
      if (additive) {
        _picked.contains(p) ? _picked.remove(p) : _picked.add(p);
      } else {
        _picked
          ..clear()
          ..add(p);
      }
    });
    _sendSelection();
    _publishSelection();
  }

  void _sendSelection() => _host.send({'type': 'select.set', 'ids': _picked.map(vizMemberJson).toList()});

  void _pickStructure(String? id, {bool notifyPage = true}) {
    setState(() {
      _openTruss = id;
      _openObject = null;
      _narrowPanel = 'side';
    });
    if (notifyPage) _host.send({'type': 'select.structure', 'structureId': id});
  }

  void _pickObject(String? id, {bool notifyPage = true}) {
    setState(() {
      _openTruss = null;
      _openObject = id;
      _narrowPanel = 'side';
    });
    if (notifyPage) _host.send({'type': 'select.object', 'objectId': id});
  }

  void _sendSetupSelection() {
    if (_openTruss case final id?) {
      _host.send({'type': 'select.structure', 'structureId': id});
    } else if (_openObject case final id?) {
      _host.send({'type': 'select.object', 'objectId': id});
    }
  }

  void _structureTransform(Json message) {
    final venue = _draft, id = message.strOrNull('structureId');
    if (!_setup || venue == null || id == null || message['commit'] == false) return;
    final truss = vizStructure(venue, id);
    if (truss == null || !truss.isTruss) return;
    try {
      final pose = VizPose.fromJson(message);
      _edit((v) => vizPutTruss(v, vizTrussAt(v, truss, pose)), preview: false);
    } on FormatException {
      // An incomplete drag does not replace the draft.
    }
  }

  void _setTier(String t) {
    setState(() => _tier = t);
    _host.send({'type': 'view.options', 'tier': t});
  }

  void _setLayout(String layout) {
    final next = layout == 'quad' ? 'quad' : 'single';
    setState(() => _layout = next);
    _store?.set(_layoutKey, next);
    _host.send({'type': 'view.options', 'layout': _layout, 'activePane': _activePane});
  }

  void _setActivePane(String pane) {
    if (!_quadPanes.containsKey(pane)) return;
    setState(() => _activePane = pane);
    _store?.set(_paneKey, pane);
    _host.send({'type': 'view.options', 'layout': _layout, 'activePane': _activePane});
  }

  Future<void> _syncBlindStatus() async {
    try {
      final state = await _client.vizBlind();
      if (!mounted) return;
      if (state.active) {
        final wasBlind = _blind;
        setState(() {
          _blind = true;
          _blindState = state;
        });
        if (!wasBlind) {
          if (_tool == 'aim') _setAim(false);
          _host.send({'type': 'view.options', 'blind': true});
          unawaited(_loadBlindTargets());
        }
      } else if (_blindState.active) {
        setState(() => _blindState = const VizBlindState());
      }
    } on ApiException {
      // Blind status is optional for older or stubbed test engines.
    }
  }

  Future<void> _loadBlindTargets() async {
    final nextScenes = <String, String>{};
    final nextPresets = <String, String>{};
    try {
      final list = await _client.scenes();
      for (final item in list.scenes) {
        nextScenes[item.file] = item.name;
      }
    } on ApiException {
      // A show without scenes can still preview presets.
    }
    try {
      final book = await _client.presets();
      for (final preset in book.presets) {
        nextPresets[preset.id] = preset.name;
      }
    } on ApiException {
      // A show without presets can still preview scenes.
    }
    if (!mounted) return;
    setState(() {
      _blindScenes = nextScenes;
      _blindPresets = nextPresets;
    });
  }

  Future<void> _toggleBlind() async {
    if (_blind) {
      await _exitBlind();
      return;
    }
    if (_tool == 'aim') _setAim(false);
    setState(() {
      _blind = true;
      _error = '';
    });
    _host.send({'type': 'view.options', 'blind': true});
    await Future.wait([_syncBlindStatus(), _loadBlindTargets()]);
  }

  Future<void> _exitBlind() async {
    setState(() {
      _blindBusy = true;
      _blind = false;
      _blindState = const VizBlindState();
      _blindSceneFile = null;
      _blindPresetId = null;
    });
    _host.send({'type': 'view.options', 'blind': false});
    try {
      await _client.clearVizBlind();
    } on ApiException catch (e) {
      if (mounted) setState(() => _error = e.message);
    } finally {
      if (mounted) setState(() => _blindBusy = false);
    }
  }

  Future<void> _previewBlindScene(String file) async {
    final label = _blindScenes[file] ?? file;
    setState(() {
      _blindBusy = true;
      _blindSceneFile = file;
      _blindPresetId = null;
      _error = '';
    });
    _host.send({'type': 'view.options', 'blind': true});
    try {
      final state = await _client.setVizBlind({'kind': 'scene', 'path': file, 'label': label});
      if (!mounted) return;
      setState(() => _blindState = state);
    } on ApiException catch (e) {
      if (mounted) setState(() => _error = e.message);
    } finally {
      if (mounted) setState(() => _blindBusy = false);
    }
  }

  Future<void> _previewBlindPreset(String id) async {
    final label = _blindPresets[id] ?? id;
    setState(() {
      _blindBusy = true;
      _blindPresetId = id;
      _blindSceneFile = null;
      _error = '';
    });
    _host.send({'type': 'view.options', 'blind': true});
    try {
      final state = await _client.setVizBlind({'kind': 'preset', 'presetId': id, 'label': label, 'base': 'clean'});
      if (!mounted) return;
      setState(() => _blindState = state);
    } on ApiException catch (e) {
      if (mounted) setState(() => _error = e.message);
    } finally {
      if (mounted) setState(() => _blindBusy = false);
    }
  }

  void _camera(String name) => _host.send({'type': 'camera.preset', 'name': name});

  Uri _pageUrl({required String host}) {
    final base = _client.base;
    return base.replace(path: '/viz/index.html', queryParameters: {'tier': _tier, 'host': host});
  }

  Future<void> _popOut() async {
    if (_windowBusy || _poppedOut) return;
    setState(() {
      _windowBusy = true;
      _error = '';
    });
    _app.setVizPoppedOut(true);
    _pushActive();
    try {
      await _selectionWrite;
      final venue = _saved;
      final r = await _client.vizWindow(_tier, venueId: venue?.id, rigId: venue == null ? null : _rigFor(venue)?.id);
      if (!r.ok) throw ApiException(r.error.isEmpty ? 'Could not open the 3D window.' : r.error);
    } on ApiException catch (error) {
      if (!mounted) return;
      _app.setVizPoppedOut(false);
      _pushActive();
      setState(() => _error = error.message);
    } finally {
      if (mounted) setState(() => _windowBusy = false);
    }
  }

  Future<void> _bringBack() async {
    setState(() => _windowBusy = true);
    try {
      final r = await _client.closeVizWindow();
      if (!mounted) return;
      if (!r.ok) throw ApiException(r.error.isEmpty ? 'Could not disconnect the 3D window.' : r.error);
      _app.setVizPoppedOut(false);
      _pushActive();
      unawaited(_readSelection());
    } on ApiException catch (error) {
      if (mounted) setState(() => _error = error.message);
    } finally {
      if (mounted) setState(() => _windowBusy = false);
    }
  }

  // ---------------------------------------------------------------- edits

  /// Changes the draft. A pose the page already applied needs no preview.
  void _edit(VizVenue Function(VizVenue v) change, {bool preview = true}) {
    final v = _draft;
    if (v == null) return;
    final VizVenue next;
    try {
      next = change(v);
    } on FormatException catch (e) {
      setState(() => _error = e.message);
      return;
    }
    setState(() {
      _draft = next;
      _error = '';
      _markDirty(true);
    });
    if (preview) _previewSoon();
  }

  /// Changes the rig of the venue being edited.
  void _editRig(VizRig Function(VizVenue v, VizRig r) change) => _edit((v) {
    final r = _rigFor(v);
    if (r == null) return v;
    return vizWithRig(v, change(v, r));
  });

  void _markDirty(bool d) {
    if (_dirty == d) return;
    _dirty = d;
    if (!d) _previewTimer?.cancel();
    AppScope.read(context).setDirty(_tab, d);
  }

  void _previewSoon([Duration wait = const Duration(milliseconds: 120)]) {
    _previewTimer?.cancel();
    if (_ready != null) _previewTimer = Timer(wait, _sendPreview);
  }

  void _sendPreview() {
    _previewTimer?.cancel();
    _previewTimer = null;
    final v = _draft, s = _scene;
    if (_ready == null || v == null || s == null) return;
    _host.send({'type': 'scene.load', 'envelope': vizPreviewEnvelope(s.envelope, v, _rigFor(v))});
    _sendSelection();
    if (_setup) _sendSetupSelection();
  }

  void _gizmoCommit(Map<String, Object?> m) {
    if (!_setup || _draft == null) return;
    try {
      final Json j = m;
      final id = (fixtureId: j.str('fixtureId'), member: j.integerOrNull('member') ?? 0);
      final world = VizPose.fromJson(j);
      final parent = j.strOrNull('parentId');
      final along = j.numberOrNull('distanceAlongM');
      final v = _draft!;
      final r = _rigFor(v);
      if (r == null) return;
      // the page already shows it there: no preview to send
      setState(() {
        _draft = vizWithRig(v, vizFromGizmo(v, r, id, world, parentId: parent, distanceAlong: along));
        _markDirty(true);
      });
    } on FormatException {
      return;
    }
  }

  Future<bool> _okToLeave() async {
    if (!_dirty) return true;
    final ok = await showDialog<bool>(
      context: context,
      builder: (c) => AlertDialog(
        backgroundColor: Sx.panel,
        title: Text('Unsaved venue changes', style: Sx.title),
        content: Text('Leave them? The changes to ${_draft?.name ?? 'this venue'} will be lost.', style: Sx.sub),
        actions: [
          MiniButton('Keep editing', onPressed: () => Navigator.of(c).pop(false)),
          MiniButton('Leave them', primary: true, onPressed: () => Navigator.of(c).pop(true)),
        ],
      ),
    );
    return ok == true;
  }

  Future<void> _pickVenue(String id) async {
    if (id == _venueId && id != _newVenue) return;
    if (!await _okToLeave()) return;
    if (!mounted) return;
    if (_tool == 'aim') _setAim(false);
    if (id == _newVenue) return _startNewVenue();
    if (id == _sample) {
      setState(() {
        _venueId = _sample;
        _saved = _draft = null;
        _markDirty(false);
        _setup = false;
        _calibratingFloorPlan = false;
        _calibMeasuredM = null;
        _calibTargetM = null;
        _activeTierId = null;
      });
      _host.send({'type': 'mode.set', 'mode': 'live'});
    } else {
      try {
        final j = await _client.vizVenue(id);
        final v = VizVenue.fromJson(j.objOrNull('venue') ?? j);
        if (!mounted) return;
        setState(() {
          _venueId = id;
          _saved = _draft = v;
          _markDirty(false);
          _openTruss = null;
          _calibratingFloorPlan = false;
          _calibMeasuredM = null;
          _calibTargetM = null;
          _activeTierId = null;
        });
      } on Object catch (e) {
        if (mounted) setState(() => _error = _why(e, 'That venue could not be read.'));
        return;
      }
    }
    await _loadScene();
    _restartStream();
  }

  Future<void> _startNewVenue() async {
    final name = await _askName('New venue', 'Venue name', '');
    if (name == null || !mounted) return;
    final v = vizNewVenue(id: vizNewId(), name: name, patchBinding: _scene?.patchBinding ?? '');
    setState(() {
      _venueId = v.id;
      _saved = null;
      _draft = v;
      _setup = true;
      _openTruss = null;
      _calibratingFloorPlan = false;
      _calibMeasuredM = null;
      _calibTargetM = null;
      _activeTierId = null;
      _markDirty(true);
    });
    _host.send({'type': 'mode.set', 'mode': 'setup'});
    _previewSoon();
  }

  Future<String?> _askName(String title, String label, String start) {
    final c = TextEditingController(text: start);
    return showDialog<String>(
      context: context,
      builder: (d) {
        void done() {
          final t = c.text.trim();
          if (t.isNotEmpty && t.length <= 160) Navigator.of(d).pop(t);
        }

        return AlertDialog(
          backgroundColor: Sx.panel,
          title: Text(title, style: Sx.title),
          content: SizedBox(
            width: 360,
            child: TextField(
              controller: c,
              autofocus: true,
              decoration: InputDecoration(hintText: label),
              onSubmitted: (_) => done(),
            ),
          ),
          actions: [
            MiniButton('Cancel', onPressed: () => Navigator.of(d).pop()),
            MiniButton('OK', primary: true, onPressed: done),
          ],
        );
      },
    ).whenComplete(c.dispose);
  }

  Future<void> _save() async {
    final v = _draft;
    if (v == null || _saving) return;
    final binding = _scene?.patchBinding ?? '';
    final toSave = vizCopy(v, rigs: [for (final r in v.rigs) vizBind(r, binding)]);
    setState(() => _saving = true);
    try {
      final j = await _client.saveVizVenue(toSave, _saved?.revision ?? 0);
      final back = j.objOrNull('venue');
      final saved = back != null ? VizVenue.fromJson(back) : toSave.atRevision(j.integerOrNull('revision') ?? (_saved?.revision ?? 0) + 1);
      if (!mounted) return;
      final isNew = _saved == null;
      setState(() {
        _saved = _draft = saved;
        _venueId = saved.id;
        _markDirty(false);
        _error = '';
      });
      await _loadVenues();
      await _loadScene();
      if (mounted && j.boolean('layoutQueued')) {
        ScaffoldMessenger.maybeOf(
          context,
        )?.showSnackBar(const SnackBar(content: Text('ShowXpress views and BEAT scenes will update after ShowXpress closes.')));
      }
      // a new venue needs a stream for it; a saved one gets its new scene on the stream it has
      if (isNew) _restartStream();
    } on ApiException catch (e) {
      if (mounted) {
        setState(
          () => _error = e.status == 409 || e.message.toLowerCase().contains('revision')
              ? 'This venue was saved somewhere else in the meantime. Undo your changes to see that version, then make them again.'
              : e.message,
        );
      }
    } on FormatException catch (e) {
      if (mounted) setState(() => _error = 'The venue could not be saved: ${e.message}');
    } finally {
      if (mounted) setState(() => _saving = false);
    }
  }

  void _undo() {
    if (_saved == null) {
      // a new venue never saved: back to the sample room
      setState(() {
        _venueId = _sample;
        _draft = null;
        _markDirty(false);
      });
      _host.send({'type': 'mode.set', 'mode': _setup ? 'setup' : 'live'});
      unawaited(_loadScene().then((_) => _restartStream()));
      return;
    }
    setState(() {
      _draft = _saved;
      _markDirty(false);
      _error = '';
    });
    _sendPreview();
  }

  Future<void> _deleteVenue() async {
    final v = _saved;
    if (v == null) return;
    final ok = await showDialog<bool>(
      context: context,
      builder: (c) => AlertDialog(
        backgroundColor: Sx.panel,
        title: Text('Delete ${v.name}?', style: Sx.title),
        content: Text('The venue goes to the venue trash on this laptop. Your show and its lights are not changed.', style: Sx.sub),
        actions: [
          MiniButton('Cancel', onPressed: () => Navigator.of(c).pop(false)),
          MiniButton('Delete', danger: true, onPressed: () => Navigator.of(c).pop(true)),
        ],
      ),
    );
    if (ok != true || !mounted) return;
    try {
      await _client.deleteVizVenue(v.id, v.revision);
    } on ApiException catch (e) {
      if (mounted) setState(() => _error = e.message);
      return;
    }
    if (!mounted) return;
    setState(() {
      _venueId = _sample;
      _saved = _draft = null;
      _markDirty(false);
      _setup = false;
    });
    _host.send({'type': 'mode.set', 'mode': 'live'});
    await _loadVenues();
    await _loadScene();
    _restartStream();
  }

  void _setSetup(bool on) {
    if (on && _tool == 'aim') _setAim(false);
    if (on && _presentation) {
      setState(() => _presentation = false);
      _host.send({'type': 'view.presentation', 'enabled': false});
    }
    if (!on && _calibratingFloorPlan) _setCalibrateFloorPlan(false);
    if (on && _draft == null) {
      unawaited(_startNewVenue());
      return;
    }
    setState(() => _setup = on);
    _host.send({'type': 'mode.set', 'mode': on ? 'setup' : 'live'});
  }

  Future<void> _editInput() async {
    try {
      final client = _client;
      final settings = await client.vizInput();
      if (!mounted) return;
      await showDialog<void>(
        context: context,
        builder: (_) => VizInputDialog(settings: settings, save: client.saveVizInput),
      );
    } on ApiException catch (error) {
      if (mounted) setState(() => _error = error.message);
    }
  }

  void _about() => showDialog<void>(
    context: context,
    builder: (c) => AlertDialog(
      backgroundColor: Sx.panel,
      title: Text('3D View', style: Sx.title),
      content: SizedBox(
        width: 440,
        child: Text(
          'Your rig in 3D, moving with the show. Set up a venue once: the room size, the trusses, and which fixture hangs where. '
          'Fixtures you have not placed yet stand in a rough spot. Venues are kept on this laptop, apart from the show.'
          '${_diagnostics.isEmpty ? '' : '\n\nRenderer: $_diagnostics'}',
          style: Sx.sub,
        ),
      ),
      actions: [MiniButton('Close', primary: true, onPressed: () => Navigator.of(c).pop())],
    ),
  );

  // --------------------------------------------------------------- layout

  @override
  Widget build(BuildContext context) {
    final wide = !sxNarrow(context);
    final gutter = sxGutter(context);
    final view = _view();
    final side = _setup ? _setupPanel() : _inspector();
    return Padding(
      padding: EdgeInsets.fromLTRB(gutter, gutter < 22 ? 10 : 16, gutter, gutter < 22 ? 10 : 16),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          _toolbar(wide),
          const SizedBox(height: 10),
          if (_error.isNotEmpty) ...[ErrorBox(_error), const SizedBox(height: 10)],
          if (_dirty) ...[_saveBar(), const SizedBox(height: 10)],
          if (_blind) ...[_blindBar(), const SizedBox(height: 10)],
          if (_presentation && !_poppedOut) ...[_presentationBar(), const SizedBox(height: 10)],
          Expanded(
            child: wide
                ? Row(
                    crossAxisAlignment: CrossAxisAlignment.stretch,
                    children: [
                      SizedBox(width: 230, child: _list()),
                      const SizedBox(width: 10),
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.stretch,
                          children: [
                            if (_layout == 'quad' && _quadPhoneMode && !_poppedOut) ...[
                              Seg<String>(value: _activePane, options: _quadPanes, onChanged: _setActivePane),
                              const SizedBox(height: 8),
                            ],
                            Expanded(child: view),
                          ],
                        ),
                      ),
                      const SizedBox(width: 10),
                      SizedBox(width: _setup ? 320 : 260, child: side),
                    ],
                  )
                : Column(
                    crossAxisAlignment: CrossAxisAlignment.stretch,
                    children: [
                      if (_layout == 'quad' && !_poppedOut) ...[
                        Seg<String>(value: _activePane, options: _quadPanes, onChanged: _setActivePane),
                        const SizedBox(height: 8),
                      ],
                      Expanded(flex: 5, child: view),
                      const SizedBox(height: 8),
                      Seg<String>(
                        value: _narrowPanel,
                        options: {'list': 'Fixtures', 'side': _setup ? 'Setup' : 'Selected'},
                        onChanged: (v) => setState(() => _narrowPanel = v),
                      ),
                      const SizedBox(height: 8),
                      Expanded(flex: 4, child: _narrowPanel == 'list' ? _list() : side),
                    ],
                  ),
          ),
        ],
      ),
    );
  }

  Map<String, String> get _venueItems => {
    _sample: 'Sample room',
    for (final v in _venues) v.id: v.name,
    // a new venue not saved yet
    if (_draft != null && _saved == null) _draft!.id: '${_draft!.name} (new)',
    _newVenue: 'New venue',
  };

  String get _diagnostics {
    final perf = _perf;
    final fps = (perf?['fps'] as num?)?.round();
    final ms = (perf?['frameMsP95'] as num?)?.toStringAsFixed(1);
    final tier = perf?['tier'] ?? _ready?['tier'];
    return fps == null ? '' : '$fps fps, ${ms ?? '-'} ms${tier != null ? ', $tier' : ''}';
  }

  Widget _toolbar(bool wide) {
    final venueCams = {for (final c in _draft?.cameras ?? const <VizCamera>[]) c.id: c.name};
    if (!wide) return _phoneToolbar(venueCams);
    return Wrap(
      spacing: 8,
      runSpacing: 8,
      crossAxisAlignment: WrapCrossAlignment.center,
      children: [
        Text('3D View', style: Sx.title),
        const ControlHelp('3D View controls', [_vizQuad, _vizPresent, _vizBlind, _vizAim, _vizRelease, _vizInput, if (!kIsWeb) _vizPaperwork]),
        SizedBox(
          width: 190,
          child: SxMenu<String>(items: _venueItems, value: _venueId, onPick: (v) => unawaited(_pickVenue(v))),
        ),
        Seg<bool>(value: _setup, options: const {false: 'View', true: 'Setup'}, onChanged: _setSetup),
        if (_setup)
          Seg<String>(
            value: _tool,
            options: const {'select': 'Select', 'move': 'Move', 'rotate': 'Turn'},
            onChanged: (t) {
              setState(() => _tool = t);
              _host.send({'type': 'tool.set', 'tool': t});
            },
          ),
        SizedBox(
          width: 150,
          child: SxMenu<String>(
            items: const {'auto': 'Quality: Auto', 'lite': 'Quality: Lite', 'balanced': 'Quality: Balanced', 'ultra': 'Quality: Ultra'},
            value: _tier,
            onPick: _setTier,
          ),
        ),
        // a phone has no room for five buttons: one menu there
        if (wide)
          for (final MapEntry(key: id, value: label) in _cameras.entries) MiniButton(label, onPressed: _poppedOut ? null : () => _camera(id))
        else
          SizedBox(
            width: 110,
            child: SxMenu<String>(items: {..._cameras, ...venueCams}, value: null, hint: 'Camera', hintColor: Sx.text, onPick: _poppedOut ? null : _camera),
          ),
        if (wide && venueCams.isNotEmpty)
          SizedBox(
            width: 150,
            child: SxMenu<String>(items: venueCams, value: null, hint: 'Venue view', hintColor: Sx.text, onPick: _poppedOut ? null : _camera),
          ),
        _vizQuad.wrap(MiniButton('4-view', on: _layout == 'quad', onPressed: _poppedOut ? null : () => _setLayout(_layout == 'quad' ? 'single' : 'quad'))),
        _vizPresent.wrap(MiniButton('Present', on: _presentation, onPressed: _poppedOut ? null : _togglePresentation)),
        _blindToggleButton(),
        MiniButton(
          'Labels',
          on: _labels,
          onPressed: () {
            setState(() => _labels = !_labels);
            _host.send({'type': 'view.options', 'labels': _labels, 'labelMode': _labels ? 'name' : 'off'});
          },
        ),
        if (!_setup) _vizAim.wrap(MiniButton('Aim live', on: _tool == 'aim', onPressed: _aimBusy || _blind ? null : () => _setAim(_tool != 'aim'))),
        if (_aimApplied || _tool == 'aim') _vizRelease.wrap(MiniButton('Release aim', onPressed: _aimBusy ? null : _releaseAim)),
        if (_aimStatus.isNotEmpty) Text(_aimStatus, style: Sx.sub),
        MiniButton('Feet', on: _feet, onPressed: () => setState(() => _feet = !_feet)),
        if (!kIsWeb) _vizPaperwork.wrap(MiniButton('Paperwork', onPressed: _paperworkBusy || _dirty || _scene == null ? null : () => unawaited(_paperwork()))),
        if (_poppedOut)
          MiniButton('Bring back', onPressed: _windowBusy ? null : _bringBack)
        else if (!kIsWeb)
          MiniButton('Pop out', icon: Icons.open_in_new, onPressed: _windowBusy ? null : _popOut),
        _vizInput.wrap(MiniButton('Viz input', onPressed: _editInput)),
        if (!kIsWeb) _exchangeMenu(),
        MiniButton('About', onPressed: _about),
        if (_streamLine.isNotEmpty)
          Text(_streamLine, style: TextStyle(color: _streamNote.isNotEmpty || _blind || _streamState == 'blind' ? Sx.amber : Sx.dim, fontSize: 12)),
      ],
    );
  }

  Widget _phoneToolbar(Map<String, String> venueCams) {
    final groups = {'simulation': 'Simulation', 'capture': 'Capture', if (!_setup) 'aim': 'Aim on the rig'};
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Wrap(
          spacing: 8,
          runSpacing: 4,
          crossAxisAlignment: WrapCrossAlignment.center,
          children: [
            SizedBox(
              width: 154,
              child: SxMenu<String>(items: _venueItems, value: _venueId, onPick: (v) => unawaited(_pickVenue(v))),
            ),
            Seg<bool>(value: _setup, options: const {false: 'View', true: 'Setup'}, onChanged: _setSetup),
            const ControlHelp('3D View controls', [_vizQuad, _vizPresent, _vizBlind, _vizAim, _vizRelease, _vizInput]),
            SizedBox(
              width: 100,
              child: SxMenu<String>(items: {..._cameras, ...venueCams}, value: null, hint: 'Camera', onPick: _poppedOut ? null : _camera),
            ),
            _blindToggleButton(),
          ],
        ),
        Wrap(
          spacing: 6,
          runSpacing: 4,
          children: [
            for (final entry in groups.entries)
              MiniButton(
                entry.value,
                on: _mobileControls == entry.key,
                onPressed: () => setState(() {
                  _mobileControls = _mobileControls == entry.key ? '' : entry.key;
                }),
              ),
            if (_aimApplied || _tool == 'aim') MiniButton('Release aim', roomy: true, danger: true, onPressed: _aimBusy ? null : _releaseAim),
          ],
        ),
        Wrap(
          spacing: 6,
          runSpacing: 4,
          crossAxisAlignment: WrapCrossAlignment.center,
          children: [
            if (_mobileControls == 'simulation') ...[
              _vizQuad.wrap(
                MiniButton('4-view', on: _layout == 'quad', onPressed: _poppedOut ? null : () => _setLayout(_layout == 'quad' ? 'single' : 'quad')),
              ),
              MiniButton(
                'Labels',
                on: _labels,
                onPressed: () {
                  setState(() => _labels = !_labels);
                  _host.send({'type': 'view.options', 'labels': _labels, 'labelMode': _labels ? 'name' : 'off'});
                },
              ),
              _vizInput.wrap(MiniButton('Viz input', onPressed: _editInput)),
              MiniButton('About', onPressed: _about),
              SizedBox(
                width: 126,
                child: SxMenu<String>(
                  items: const {'auto': 'Quality: Auto', 'lite': 'Quality: Lite', 'balanced': 'Quality: Balanced', 'ultra': 'Quality: Ultra'},
                  value: _tier,
                  onPick: _setTier,
                ),
              ),
            ],
            if (_mobileControls == 'capture') ...[
              _vizPresent.wrap(
                MiniButton(
                  'Present',
                  on: _presentation,
                  onPressed: _poppedOut
                      ? null
                      : () {
                          _togglePresentation();
                          setState(() => _mobileControls = '');
                        },
                ),
              ),
              if (_poppedOut)
                MiniButton('Bring back', onPressed: _windowBusy ? null : _bringBack)
              else if (!kIsWeb)
                MiniButton('Pop out', onPressed: _windowBusy ? null : _popOut),
              if (!kIsWeb) ...[
                _vizPaperwork.wrap(MiniButton('Paperwork', onPressed: _paperworkBusy || _dirty || _scene == null ? null : () => unawaited(_paperwork()))),
                _exchangeMenu(),
              ],
            ],
            if (_mobileControls == 'aim' && !_setup) ...[
              _vizAim.wrap(MiniButton('Aim live', on: _tool == 'aim', onPressed: _aimBusy || _blind ? null : () => _setAim(_tool != 'aim'))),
              if (_blind) Text('Return to Live to aim on the rig.', style: Sx.sub),
            ],
            if (_setup) ...[
              Seg<String>(
                value: _tool,
                options: const {'select': 'Select', 'move': 'Move', 'rotate': 'Turn'},
                onChanged: (tool) {
                  setState(() => _tool = tool);
                  _host.send({'type': 'tool.set', 'tool': tool});
                },
              ),
              MiniButton('Feet', on: _feet, onPressed: () => setState(() => _feet = !_feet)),
            ],
          ],
        ),
        if (_aimStatus.isNotEmpty) Text(_aimStatus, style: Sx.sub),
        if (_streamLine.isNotEmpty) Text(_streamLine, style: Sx.sub),
      ],
    );
  }

  Widget _blindToggleButton() {
    final onPressed = _blindBusy || _poppedOut ? null : () => unawaited(_toggleBlind());
    if (!_blind)
      return _vizBlind.wrap(
        MiniButton(
          'Blind',
          onPressed: onPressed == null
              ? null
              : () {
                  if (_mobileControls.isNotEmpty) setState(() => _mobileControls = '');
                  onPressed();
                },
        ),
      );
    return InkWell(
      onTap: onPressed,
      borderRadius: BorderRadius.circular(8),
      child: Container(
        padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
        decoration: BoxDecoration(
          color: Sx.amber.withValues(alpha: .16),
          borderRadius: BorderRadius.circular(8),
          border: Border.all(color: Sx.amber),
        ),
        child: Text(
          'Blind',
          style: TextStyle(color: Sx.amber, fontSize: 12.5, fontWeight: FontWeight.w700),
        ),
      ),
    );
  }

  String get _streamLine {
    if (_streamNote.isNotEmpty) return _streamNote;
    return switch (_streamState) {
      'blind' => _streamMessage.isEmpty ? 'Blind preview (not live)' : _streamMessage,
      'live' => _streamMessage.isEmpty ? 'Live' : _streamMessage,
      'idle' => _streamMessage.isEmpty ? 'Connected, the show is not playing' : _streamMessage,
      'patchMismatch' => 'The show patch changed. Restart the player to see it.',
      'outputLost' => 'The light output stopped',
      'connecting' => 'Connecting',
      _ => '',
    };
  }

  Widget _blindBar() {
    final label = _blindState.active && _blindState.label.isNotEmpty ? _blindState.label : 'Pick a scene or preset';
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
      decoration: BoxDecoration(
        color: Sx.amber.withValues(alpha: .12),
        borderRadius: BorderRadius.circular(10),
        border: Border.all(color: Sx.amber, width: 1.5),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Row(
            children: [
              Expanded(
                child: Text(
                  'BLIND PREVIEW (NOT LIVE) - $label. Stage lights are unchanged.',
                  style: TextStyle(color: Sx.amber, fontSize: 13, fontWeight: FontWeight.w700),
                ),
              ),
              const SizedBox(width: 8),
              MiniButton('Back to Live', onPressed: _blindBusy ? null : () => unawaited(_exitBlind())),
            ],
          ),
          const SizedBox(height: 6),
          Wrap(
            spacing: 8,
            runSpacing: 6,
            crossAxisAlignment: WrapCrossAlignment.center,
            children: [
              if (_blindScenes.isNotEmpty)
                SizedBox(
                  width: 190,
                  child: SxMenu<String>(
                    items: _blindScenes,
                    value: _blindSceneFile,
                    hint: 'Scene to preview',
                    hintColor: Sx.text,
                    onPick: _blindBusy ? null : (file) => unawaited(_previewBlindScene(file)),
                  ),
                ),
              if (_blindPresets.isNotEmpty)
                SizedBox(
                  width: 190,
                  child: SxMenu<String>(
                    items: _blindPresets,
                    value: _blindPresetId,
                    hint: 'Preset to preview',
                    hintColor: Sx.text,
                    onPick: _blindBusy ? null : (id) => unawaited(_previewBlindPreset(id)),
                  ),
                ),
              if (!_setup) Text('Switch back to Live to aim real lights.', style: Sx.sub),
            ],
          ),
        ],
      ),
    );
  }

  Widget _saveBar() => Container(
    padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
    decoration: Sx.tint(Sx.amber),
    child: Row(
      children: [
        Expanded(
          child: Text(
            _saved == null ? 'New venue, not saved yet.' : 'Unsaved changes to ${_draft?.name ?? 'this venue'}.',
            style: TextStyle(color: Sx.amber, fontSize: 13),
          ),
        ),
        MiniButton(_saved == null ? 'Discard' : 'Undo', onPressed: _saving ? null : _undo),
        const SizedBox(width: 8),
        MiniButton(_saving ? 'Saving' : 'Save', primary: true, onPressed: _saving ? null : () => unawaited(_save())),
      ],
    ),
  );

  Widget _view() {
    if (_poppedOut) {
      return _panel(
        Center(
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              Text('The 3D view is open in its own window.', style: Sx.sub),
              const SizedBox(height: 10),
              MiniButton('Bring it back here', onPressed: _bringBack),
            ],
          ),
        ),
      );
    }
    return ClipRRect(
      borderRadius: BorderRadius.circular(12),
      child: DecoratedBox(
        decoration: BoxDecoration(
          color: Sx.well,
          border: Border.all(color: _blind ? Sx.amber : Sx.line, width: _blind ? 2 : 1),
        ),
        child: Stack(
          fit: StackFit.expand,
          children: [
            VizHostView(
              url: _pageUrl(host: kIsWeb ? 'iframe' : 'webview'),
              controller: _host,
            ),
            if (_contextLost)
              Positioned(
                left: 10,
                top: 10,
                child: Container(
                  padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
                  decoration: Sx.tint(Sx.amber),
                  child: Text('The graphics reset. Showing the simple view.', style: TextStyle(color: Sx.amber, fontSize: 12)),
                ),
              ),
          ],
        ),
      ),
    );
  }

  Widget _panel(Widget child) => Container(
    padding: const EdgeInsets.all(12),
    decoration: BoxDecoration(
      color: Sx.card,
      borderRadius: BorderRadius.circular(12),
      border: Border.all(color: Sx.line),
    ),
    child: child,
  );

  // ----------------------------------------------------------- fixture list

  Widget _list() {
    final s = _scene;
    final visible =
        s?.fixtures
            .where(
              (fixture) => switch (_fixtureFilter) {
                'hung' => fixture.visible,
                'placement' => fixture.visible && fixture.placement != 'placed' && _placement(fixture.id) == null,
                _ => true,
              },
            )
            .toList() ??
        const <VizSceneFixture>[];
    return _panel(
      Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Row(
            children: [
              Expanded(child: Text(s == null ? 'FIXTURES' : 'FIXTURES ${visible.length}', style: Sx.label)),
              if (visible.isNotEmpty)
                MiniButton(
                  visible.every((fixture) => _picked.contains(fixture.id)) ? 'Clear shown' : 'Select shown',
                  onPressed: () {
                    setState(() {
                      final ids = visible.map((fixture) => fixture.id);
                      if (ids.every(_picked.contains)) {
                        _picked.removeWhere(ids.contains);
                      } else {
                        _picked.addAll(ids.where((id) => !_picked.contains(id)));
                      }
                    });
                    _sendSelection();
                    _publishSelection();
                  },
                ),
            ],
          ),
          const SizedBox(height: 8),
          if (s != null && s.fixtures.isNotEmpty)
            SxMenu<String>(
              items: const {'all': 'All fixtures', 'hung': 'Hung', 'placement': 'Needs placement'},
              value: _fixtureFilter,
              onPick: (filter) => setState(() => _fixtureFilter = filter),
            ),
          if (s == null)
            Text(_loading, style: Sx.sub)
          else if (s.fixtures.isEmpty)
            Text('No fixtures in the show patch.', style: Sx.sub)
          else
            Expanded(
              child: visible.isEmpty
                  ? Text('No fixtures match this filter.', style: Sx.sub)
                  : ListView.builder(itemCount: visible.length, itemExtent: 52, itemBuilder: (c, i) => _row(s, visible[i])),
            ),
          if (s != null && s.diagnostics.isNotEmpty && (!_blind || !sxNarrow(context))) ...[
            const SizedBox(height: 6),
            Text(
              s.diagnostics.first,
              style: TextStyle(color: Sx.dim, fontSize: 11.5),
              maxLines: 3,
              overflow: TextOverflow.ellipsis,
            ),
          ],
        ],
      ),
    );
  }

  /// Whether the venue being edited gives [id] a position of its own.
  VizPlacement? _placement(VizMemberId id) {
    final v = _draft;
    return v == null ? null : _rigFor(v)?.placements[id];
  }

  Widget _row(VizSceneInfo s, VizSceneFixture f) {
    final on = _picked.contains(f.id);
    final placed = _placement(f.id) != null || f.placement == 'placed';
    final note = !f.visible
        ? 'not hung tonight'
        : f.placement == 'needsReview' && _placement(f.id) == null
        ? 'check position'
        : placed
        ? ''
        : 'rough spot';
    return InkWell(
      borderRadius: BorderRadius.circular(8),
      onTap: () => _pick(f.id, additive: true),
      child: Container(
        padding: const EdgeInsets.symmetric(horizontal: 8),
        margin: const EdgeInsets.only(bottom: 2),
        decoration: BoxDecoration(
          color: on ? Sx.hover : null,
          borderRadius: BorderRadius.circular(8),
          border: Border.all(color: on ? Sx.accent : Colors.transparent),
        ),
        child: Row(
          children: [
            Expanded(
              child: Column(
                mainAxisAlignment: MainAxisAlignment.center,
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    s.label(f),
                    maxLines: 2,
                    overflow: TextOverflow.ellipsis,
                    style: TextStyle(color: f.visible ? Sx.text : Sx.dim, fontSize: 13),
                  ),
                  if (note.isNotEmpty) Text(note, style: TextStyle(color: note == 'check position' ? Sx.amber : Sx.mute, fontSize: 11)),
                ],
              ),
            ),
            Text(vizAddress(f.address), style: TextStyle(color: Sx.dim, fontSize: 12)),
          ],
        ),
      ),
    );
  }

  // ------------------------------------------------------------ inspector

  /// Where [f] is now: the edited venue's exact spot when it has one, else
  /// where the engine put it.
  VizPose _worldOf(VizSceneFixture f) {
    final v = _draft, p = _placement(f.id);
    if (v != null && p != null) return vizPlacementWorld(v, p) ?? f.pose;
    return f.pose;
  }

  String _len(double m) => vizLength(m, feet: _feet);

  Widget _inspector() {
    final s = _scene;
    final picked = [
      if (s != null)
        for (final p in _picked) ?s.fixture(p),
    ];
    return _panel(
      Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Row(
            children: [
              Expanded(child: Text(picked.length > 1 ? 'SELECTED ${picked.length}' : 'SELECTED', style: Sx.label)),
              if (_picked.isNotEmpty)
                MiniButton(
                  'Clear',
                  onPressed: () {
                    setState(_picked.clear);
                    _sendSelection();
                    _publishSelection();
                  },
                ),
            ],
          ),
          const SizedBox(height: 8),
          if (picked.isEmpty)
            Text('Click a fixture in the view or the list. Shift-click in the view adds more.', style: Sx.sub)
          else
            Expanded(
              child: ListView(
                children: [
                  for (final f in picked) ...[_details(s!, f), if (f != picked.last) Divider(color: Sx.line, height: 18)],
                ],
              ),
            ),
        ],
      ),
    );
  }

  Widget _details(VizSceneInfo s, VizSceneFixture f) {
    final pose = _worldOf(f);
    final model = s.models[f.modelId];
    final p = _placement(f.id);
    final a = p?.attachment;
    final truss = a == null || _draft == null ? null : vizStructure(_draft!, a.structureId);
    final standing = vizIsStanding(pose.rotation);
    final turn = vizTurnDeg(pose.rotation);
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          s.label(f),
          style: TextStyle(color: Sx.text, fontSize: 14, fontWeight: FontWeight.w600),
        ),
        const SizedBox(height: 6),
        VizFact('Fixture', model == null ? f.modelId : '${model.name}, ${model.kind}'),
        VizFact('Address', f.address == 0 ? 'Not patched' : vizAddress(f.address)),
        if (f.groups.isNotEmpty) VizFact('Groups', f.groups.join(', ')),
        VizFact('Left, right', _len(pose.position.x)),
        VizFact('Height', _len(pose.position.y)),
        VizFact('To stage', _len(pose.position.z)),
        VizFact('Faces', '${turn.round()} deg${turn.round() == 0 ? ', the stage' : ''}'),
        VizFact('Mounted', standing ? 'Standing' : 'Hung'),
        if (truss != null && a != null) VizFact('On truss', '${truss.name}, ${_len(a.distance)} from its left end'),
        if (p?.tier case final tierId? when tierId.isNotEmpty)
          VizFact('Package tier', _effectiveTiers.where((t) => t.id == tierId).firstOrNull?.name ?? tierId),
        VizFact('Position', switch ((p != null, f.placement)) {
          (true, _) => 'Set in this venue',
          (_, 'placed') => 'Set in this venue',
          (_, 'needsReview') => 'Saved with an older patch, check it',
          _ => 'Rough spot, not placed yet',
        }),
        if (!f.visible) VizFact('Tonight', 'Not hung'),
        if (model != null && model.source == 'fallback') VizFact('Optics', 'Estimated'),
      ],
    );
  }
}
