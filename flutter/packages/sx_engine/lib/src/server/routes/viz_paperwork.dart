import 'dart:convert';

import 'package:sx_api/sx_api.dart';

import '../../show/show_env.dart';
import '../../viz/paperwork.dart';
import '../../viz/stream.dart';
import '../engine.dart';

/// Registers printable paperwork for the current 3D View venue and rig.
void registerVizPaperworkRoutes(Engine engine) {
  engine.api.post('/api/viz/paperwork', (req) {
    try {
      final stream = engine.find<VizStream>()!;
      final scene = stream.scene((venueId: req.body.strOrNull('venueId'), rigId: req.body.strOrNull('rigId')));
      final ratings = vizPaperRatings(req.body.obj('ratings'));
      final power = vizPaperPower(req.body.objOrNull('power'));
      final name = (scene.venue?.name ?? 'Sample room').replaceAll(RegExp(r'[^A-Za-z0-9 _-]'), '_');
      return {'ok': true, 'filename': '$name - 3D paperwork.pdf', 'data': base64Encode(vizPaperwork(scene, ratings, power: power))};
    } on FormatException catch (error) {
      throw ToolError(error.message);
    }
  });
}
