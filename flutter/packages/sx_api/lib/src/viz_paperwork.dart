import 'dart:convert';
import 'dart:typed_data';

import 'client.dart';
import 'json.dart';

/// Optional user-supplied fixture ratings for one print run.
typedef VizPaperRating = ({double? weightKg, double? powerWatts});

/// One printable 3D View report.
typedef VizPaperPdf = ({String filename, Uint8List bytes});

/// Requests printable paperwork for the selected live visualiser scene.
extension VizPaperworkApi on SxClient {
  Future<VizPaperPdf> vizPaperwork({String? venueId, String? rigId, Map<String, VizPaperRating> ratings = const {}}) => post('/api/viz/paperwork', {
    'venueId': ?venueId,
    'rigId': ?rigId,
    'ratings': {
      for (final MapEntry(:key, :value) in ratings.entries) key: {'weightKg': ?value.weightKg, 'powerWatts': ?value.powerWatts},
    },
  }, (json) => (filename: json.str('filename'), bytes: base64Decode(json.str('data'))));
}
