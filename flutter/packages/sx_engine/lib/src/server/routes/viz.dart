import 'dart:convert';
import 'dart:io';

import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';

import '../../library/fixture_library.dart';
import '../../player/lab_player.dart';
import '../../show/show_env.dart';
import '../../show/text_files.dart';
import '../../viz/aim.dart';
import '../../viz/frame.dart';
import '../../viz/model_store.dart';
import '../../viz/network_input.dart';
import '../../viz/stream.dart';
import '../../viz/venue_store.dart';
import '../engine.dart';

/// Registers the venue library and the SX Player's read-only visual feed.
void registerVizRoutes(Engine e) {
  final venues = VizVenueStore(e.settingsFolder);
  final models = VizModelStore(e.settingsFolder);
  e.provide(models);
  final settingsFile = File(p.join(e.settingsFolder, 'viz', 'input.json'));
  final network = VizNetworkInput(ownsArtNetPort: e.dmx.artNetOrigins.contains);
  final stream = VizStream(
    venues,
    show: e.show,
    player: () => e.find<LabPlayer>()?.player,
    touch: e.lifetime.touch,
    library: e.find<FixtureLibrary>(),
    input: _readInput(settingsFile),
    network: network,
  );
  e.provide(stream);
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
