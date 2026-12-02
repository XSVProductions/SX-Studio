import 'dart:convert';

import 'package:flutter_test/flutter_test.dart';
import 'package:sx_studio/screens/viz/viz_media_save.dart';

Map<String, Object?> chunk(String id, int i, int n, List<int> bytes, {String name = 'sx-viz-20261202-120000.png'}) => {
  'type': 'media.export',
  'exportId': id,
  'kind': 'snapshot',
  'mimeType': 'image/png',
  'filename': name,
  'chunkIndex': i,
  'chunkCount': n,
  'dataBase64': base64Encode(bytes),
};

void main() {
  test('chunks in any order make the whole file once the last one is in', () {
    final c = VizMediaChunks();
    expect(c.add(chunk('a', 1, 3, [3, 4])), isNull);
    expect(c.add(chunk('b', 0, 1, [9])), isNotNull); // another export alongside
    expect(c.add(chunk('a', 0, 3, [1, 2])), isNull);
    final f = c.add(chunk('a', 2, 3, [5]))!;
    expect(f.bytes, [1, 2, 3, 4, 5]);
    expect(f.filename, 'sx-viz-20261202-120000.png');
    expect(f.mimeType, 'image/png');
  });

  test('bad chunks are ignored and a file name cannot leave the folder', () {
    final c = VizMediaChunks();
    expect(c.add(chunk('a', 3, 3, [1])), isNull);
    expect(c.add({'type': 'media.export', 'exportId': 'x'}), isNull);
    expect(c.add(chunk('c', 0, 1, [1], name: '../../evil.png'))!.filename, '.._.._evil.png');
  });
}
