import 'dart:convert';

import 'client.dart';
import 'json.dart';

/// Maximum archive size accepted by the laptop's visualiser file import.
const vizExchangeMaxBytes = 16 * 1024 * 1024;

/// The visualiser's local fixture library and venue interchange calls.
extension VizExchangeApi on SxClient {
  Future<Json> importGdtf(String modelId, List<int> bytes, {String? mode}) =>
      post('/api/viz/gdtf/import', {'modelId': modelId, 'mode': ?mode, 'data': base64Encode(bytes)}, (j) => j);

  Future<Json> importMvr(String name, List<int> bytes) => post('/api/viz/mvr/import', {'name': name, 'data': base64Encode(bytes)}, (j) => j);

  Future<Json> exportMvr(String venueId, {String? rigId}) => get('/api/viz/mvr/export', (j) => j, query: {'venueId': venueId, 'rigId': ?rigId});
}
