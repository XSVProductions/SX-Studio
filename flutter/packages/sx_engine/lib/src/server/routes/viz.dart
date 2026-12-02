import 'package:sx_api/sx_api.dart';

import '../../library/fixture_library.dart';
import '../../player/lab_player.dart';
import '../../show/show_env.dart';
import '../../viz/aim.dart';
import '../../viz/frame.dart';
import '../../viz/stream.dart';
import '../../viz/venue_store.dart';
import '../engine.dart';

/// Registers the venue library and the SX Player's read-only visual feed.
void registerVizRoutes(Engine e) {
  final venues = VizVenueStore(e.settingsFolder);
  final stream = VizStream(venues, show: e.show, player: () => e.find<LabPlayer>()?.player, touch: e.lifetime.touch, library: e.find<FixtureLibrary>());
  e.provide(stream);
  e.onStop(stream.stop);
  e.api.get('/api/viz/venues', (_) => venues.list());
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
