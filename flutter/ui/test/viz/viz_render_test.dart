import 'dart:convert';

import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';
import 'package:sx_api/sx_api.dart';
import 'package:sx_studio/screens/viz/viz_media_save.dart';
import 'package:sx_studio/screens/viz/viz_render.dart';

void main() {
  testWidgets('one engine allocation opens one native save with the actual codec', (tester) async {
    final posted = <String>[];
    final bridge = <Json>[], faults = <String>[];
    final saved = <VizMediaFile>[];
    var next = 'pending';
    final client = SxClient(
      Uri.parse('http://laptop'),
      token: 'test',
      client: MockClient((request) async {
        posted.add(request.url.path);
        final body = request.body.isEmpty ? <String, Object?>{} : jsonDecode(request.body) as Json;
        final status = switch (request.url.path) {
          '/api/viz/render/update' => body.str('status'),
          '/api/viz/render/cancel' => 'cancelled',
          _ => 'starting',
        };
        return http.Response(
          jsonEncode({
            'ok': true,
            'jobId': next,
            'options': {'kind': 'turntable', 'format': 'mp4'},
            'status': status,
            'progress': 0,
          }),
          200,
        );
      }),
    );
    addTearDown(client.close);
    final controller = VizRenderController(client: client, send: bridge.add, save: (file) async => saved.add(file), onError: faults.add, nativeSave: true);
    addTearDown(controller.dispose);
    await controller.start({'kind': 'turntable'});
    expect(bridge.single, {'type': 'render.start', 'jobId': 'pending', 'kind': 'turntable', 'format': 'mp4'});
    final bare = [26, 69, 223, 163, 99, 98, 97];
    Json media(String jobId, int index, List<int> bytes) => {
      'type': 'media.export',
      'jobId': jobId,
      'exportId': 'file1',
      'kind': 'video',
      'mimeType': 'video/webm;codecs=vp9',
      'filename': 'turntable.webm',
      'byteLength': bare.length,
      'chunkIndex': index,
      'chunkCount': 2,
      'dataBase64': base64Encode(bytes),
    };
    controller.media(media('previous', 0, [1, 2, 3, 4]));
    controller.media(media('pending', 0, bare.sublist(0, 4)));
    controller.media(media('pending', 1, bare.sublist(4)));
    expect(saved, isEmpty);
    controller.report({'type': 'render.progress', 'jobId': 'pending', 'status': 'completed'});
    await tester.pump();
    expect(saved.single.bytes, bare);
    expect(saved.single.mimeType, 'video/webm;codecs=vp9');
    expect(saved.single.filename, 'turntable.webm');
    expect(faults, isEmpty);

    next = 'second';
    await controller.start({'kind': 'turntable'});
    controller.cancel();
    await tester.pump();
    controller.media(media('second', 0, bare.sublist(0, 4)));
    controller.report({'type': 'render.progress', 'jobId': 'second', 'status': 'completed'});
    expect(saved, hasLength(1));
    expect(bridge.last, {'type': 'render.cancel', 'jobId': 'second'});
    expect(posted, ['/api/viz/render/start', '/api/viz/render/update', '/api/viz/render/start', '/api/viz/render/cancel']);
  });
}
