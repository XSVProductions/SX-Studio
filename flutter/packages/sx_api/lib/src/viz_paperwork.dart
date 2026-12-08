import 'dart:convert';
import 'dart:typed_data';

import 'client.dart';
import 'json.dart';

/// Optional user-supplied fixture ratings for one print run.
typedef VizPaperRating = ({double? weightKg, double? powerWatts});

/// The mains, the breaker on every circuit, and which circuit each truss is
/// on (by structure id; [vizPaperFloor] for fixtures on no truss). A truss
/// left out is on its own circuit, named after it.
typedef VizPaperPower = ({int volts, int breakerAmps, Map<String, String> circuits});

/// The circuit key for fixtures that hang on no truss.
const vizPaperFloor = '';

/// Mains voltages and breakers the paperwork dialog offers.
const vizPaperVolts = [120, 230];
const vizPaperBreakers = [15, 16, 20];

/// A circuit runs at most this share of its breaker.
const vizPaperCircuitLimit = 0.8;

/// One printable 3D View report.
typedef VizPaperPdf = ({String filename, Uint8List bytes});

/// Requests printable paperwork for the selected live visualiser scene.
extension VizPaperworkApi on SxClient {
  Future<VizPaperPdf> vizPaperwork({String? venueId, String? rigId, Map<String, VizPaperRating> ratings = const {}, VizPaperPower? power}) =>
      post('/api/viz/paperwork', {
        'venueId': ?venueId,
        'rigId': ?rigId,
        'ratings': {
          for (final MapEntry(:key, :value) in ratings.entries) key: {'weightKg': ?value.weightKg, 'powerWatts': ?value.powerWatts},
        },
        if (power != null) 'power': {'volts': power.volts, 'breakerAmps': power.breakerAmps, 'circuits': power.circuits},
      }, (json) => (filename: json.str('filename'), bytes: base64Decode(json.str('data'))));
}
