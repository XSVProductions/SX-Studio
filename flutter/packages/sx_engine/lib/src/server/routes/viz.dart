import 'dart:convert';
import 'dart:io';
import 'dart:typed_data';

import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';

import '../../library/fixture_library.dart';
import '../../player/gig_safety_control.dart';
import '../../player/lab_player.dart';
import '../../show/show_env.dart';
import '../../show/text_files.dart';
import '../../tools/pixel_map.dart';
import '../../viz/aim.dart';
import '../../viz/blind_preview.dart';
import '../../viz/floorplan_store.dart';
import '../../viz/frame.dart';
import '../../viz/gdtf.dart';
import '../../viz/model_store.dart';
import '../../viz/mvr.dart';
import '../../viz/network_input.dart';
import '../../viz/rig_layout.dart';
import '../../viz/stream.dart';
import '../../viz/venue_store.dart';
import '../engine.dart';
import 'viz_aim_points.dart';
import 'viz_render.dart';

/// Registers the venue library and the SX Player's read-only visual feed.
void registerVizRoutes(Engine e) {
  registerVizRenderRoutes(e);
  final venues = VizVenueStore(e.settingsFolder);
  final models = VizModelStore(e.settingsFolder);
  final floorPlans = VizFloorPlanStore(e.settingsFolder);
  final gdtf = VizGdtfStore(e.settingsFolder, models);
  final mvr = VizMvr(e.settingsFolder, venues, models, gdtf, webDir: e.config.webDir);
  e.provide(models);
  e.provide(floorPlans);
  final settingsFile = File(p.join(e.settingsFolder, 'viz', 'input.json'));
  final network = VizNetworkInput(ownsArtNetPort: e.dmx.artNetOrigins.contains);
  final stream = VizStream(
    venues,
    show: e.show,
    player: () => e.find<LabPlayer>()?.player,
    touch: e.lifetime.touch,
    library: e.find<FixtureLibrary>(),
    gdtf: gdtf,
    input: _readInput(settingsFile),
    network: network,
    parkedIds: () => e.find<GigSafetyControl>()?.parkedIds ?? const {},
    pixelLayouts: () {
      try {
        return resolvePixelLayouts(e.show(), e.workspace.preferences);
      } on Object {
        return const {};
      }
    },
  );
  e.provide(stream);
  final rigLayout = VizRigLayout(
    venues,
    e.settingsFolder,
    () => stream.scene((venueId: null, rigId: null)).patch,
    documentIdentity: e.workspace.documentIdentity,
  );
  e.provide(rigLayout);
  e.onStop(stream.stop);
  e.api.get('/api/viz/input', (_) => {'ok': true, 'settings': stream.input.toJson()});
  e.api.post('/api/viz/input/save', (req) async {
    final settings = _inputSettings(req.body.obj('settings'));
    settingsFile.parent.createSync(recursive: true);
    writeTextSafely(settingsFile.path, '${jsonEncode(settings.toJson())}\n', bom: false);
    await stream.setInput(settings);
    return {'ok': true, 'settings': stream.input.toJson()};
  });
  e.api.get('/api/viz/venues', (_) => venues.list());
  e.api.get('/api/viz/models', (_) => {'ok': true, 'models': models.list()});
  e.api.post(VizModelStore.importPath, (req) => _validate(() => {'ok': true, 'model': models.import(req.body).toJson()}));
  e.api.post(VizFloorPlanStore.importPath, (req) => _validate(() => {'ok': true, 'floorPlan': floorPlans.import(req.body).toJson()}));
  e.api.post(
    '/api/viz/gdtf/import',
    phone: false,
    (req) => _validate(() {
      final id = req.body.str('modelId').trim().toLowerCase();
      final patch = stream.scene((venueId: null, rigId: null)).patch;
      if (!patch.slots.any((slot) => slot.modelId == id)) throw ToolError('Choose a fixture model in the current patch.');
      final fixture = gdtf.save(id, _exchangeBytes(req.body), mode: req.body.strOrNull('mode'));
      return {'ok': true, 'name': fixture.name, 'mode': fixture.mode, 'meshCount': fixture.meshes.length};
    }),
  );
  e.api.post(
    '/api/viz/mvr/import',
    phone: false,
    (req) => _validate(() {
      final patch = stream.scene((venueId: null, rigId: null)).patch;
      final result = mvr.import(req.body.str('name'), _exchangeBytes(req.body), patch);
      return {'ok': true, 'venue': result.venue.toJson(), 'warnings': result.warnings};
    }),
  );
  e.api.get(
    '/api/viz/mvr/export',
    (req) => _validate(() {
      final scene = stream.scene((venueId: req.query['venueId'], rigId: req.query['rigId']));
      return {'ok': true, 'name': '${scene.venue?.name ?? 'Venue'}.mvr', 'data': base64Encode(mvr.export(scene))};
    }),
  );
  e.api.get(
    '/api/viz/venue',
    (req) => _validate(() {
      final venue = venues.read(req.query['id'] ?? '');
      if (venue == null) throw ToolError('Venue not found.');
      return {'ok': true, 'venue': venue.toJson()};
    }),
  );
  e.api.get('/api/viz/scene', (req) => _validate(() => stream.scene((venueId: req.query['venueId'], rigId: req.query['rigId'])).toJson()));
  e.api.post(
    '/api/viz/venue/save',
    (req) => _validate(() {
      // A venue is SX Studio's own: saving one never changes ShowXpress files.
      final venue = VizVenue.fromJson(req.body.obj('venue'));
      return {'ok': true, 'venue': venues.save(venue, _revision(req.body)).toJson()};
    }),
  );
  e.api.post(
    '/api/viz/venue/delete',
    (req) => _validate(() {
      venues.delete(req.body.str('id'), _revision(req.body));
      return {'ok': true};
    }),
  );
  e.api.post(
    '/api/viz/stream/ticket',
    (req) => _validate(() {
      if (req.body['version'] != vizProtocolVersion || req.body['source'] != 'player') {
        throw ToolError('Unsupported visualiser stream version or source.');
      }
      return stream.mint((venueId: req.body.strOrNull('venueId'), rigId: req.body.strOrNull('rigId')), phone: req.fromPhone);
    }),
  );
  final aim = VizAim(scene: stream.scene, show: e.show, player: () => e.find<LabPlayer>()?.player);
  e.provide<VizAim>(aim);
  registerVizAimPointRoutes(e, aim);
  e.api.get('/api/viz/selection', (_) => aim.selection);
  e.api.post('/api/viz/selection/set', (req) => _validate(() => aim.setSelection(req.body)));
  e.api.post('/api/viz/aim', (req) async {
    try {
      return await aim.aim(req.body);
    } on FormatException catch (error) {
      throw ToolError(error.message);
    }
  });
  e.api.post('/api/viz/aim/release', (_) => aim.release());
  e.api.get('/api/viz/blind', (_) => {'ok': true, 'blind': stream.blindStatus});
  e.api.post('/api/viz/blind/set', (req) async {
    try {
      Uint8List? liveBase;
      if (req.body.str('kind').trim().toLowerCase() == 'preset' && (req.body.strOrNull('base') ?? '').trim().toLowerCase() == 'live') {
        final player = e.find<LabPlayer>()?.player;
        if (player != null && player.running) {
          // One-shot read-only copy of the current live frame; never writes to SX Player.
          final sample = await player.sampleFrame();
          if (sample != null) liveBase = Uint8List.fromList(sample.bytes);
        }
      }
      final spec = BlindPreviewSpec.fromRequest(e.show(), req.body, settingsFolder: e.workspace.preferences, liveBaseFrame: liveBase);
      stream.setBlind(spec);
      return {'ok': true, 'blind': stream.blindStatus};
    } on FormatException catch (error) {
      throw ToolError(error.message);
    }
  });
  e.api.post('/api/viz/blind/clear', (_) {
    stream.clearBlind();
    return {'ok': true, 'blind': stream.blindStatus};
  });
}

Uint8List _exchangeBytes(Json body) {
  final encoded = body.str('data');
  if (encoded.length > ((vizExchangeMaxBytes + 2) ~/ 3) * 4) throw const FormatException('The archive exceeds 16 MB.');
  final bytes = base64Decode(encoded);
  if (bytes.length > vizExchangeMaxBytes) throw const FormatException('The archive exceeds 16 MB.');
  return bytes;
}

VizInputSettings _readInput(File file) {
  try {
    final Object? settings = jsonDecode(file.readAsStringSync());
    if (settings is Json) return VizInputSettings.fromJson(settings);
  } on Exception {
    // A missing or damaged preference uses the local player.
  }
  return const VizInputSettings();
}

VizInputSettings _inputSettings(Json json) {
  try {
    return VizInputSettings.fromJson(json);
  } on FormatException catch (error) {
    throw ToolError(error.message);
  }
}

Json _validate(Json Function() run) {
  try {
    return run();
  } on FormatException catch (error) {
    throw ToolError(error.message);
  } on VizRevisionConflict catch (conflict) {
    return {'ok': false, 'error': 'The venue revision changed. Reopen the venue before saving.', 'revision': conflict.revision};
  }
}

int _revision(Json json) {
  final value = json['expectedRevision'];
  if (value is! int || value < 0 || value >= 0xffffffff) throw ToolError('An expected venue revision is required.');
  return json.integer('expectedRevision');
}
