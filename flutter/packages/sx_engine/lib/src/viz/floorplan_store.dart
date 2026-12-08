import 'dart:convert';
import 'dart:io';
import 'dart:math';
import 'dart:typed_data';

import 'package:path/path.dart' as p;
import 'package:shelf/shelf.dart';
import 'package:sx_api/sx_api.dart';

import '../show/text_files.dart';

/// Stores portable floor-plan PNG/JPEG/WebP images alongside the venue library
/// (never inside a ShowXpress show folder).
class VizFloorPlanStore {
  VizFloorPlanStore(String settingsFolder) : _directory = Directory(p.join(settingsFolder, 'viz', 'floorplans'));

  static const publicPath = 'viz/floorplans/';
  static const importPath = '/api/viz/floorplan/import';
  static const maxRequestBytes = ((vizFloorPlanMaxBytes + 2) ~/ 3) * 4 + 4096;
  static const _types = {'png': 'image/png', 'jpg': 'image/jpeg', 'jpeg': 'image/jpeg', 'webp': 'image/webp'};
  static final _random = Random.secure();
  final Directory _directory;

  /// Validates and stores an uploaded PNG, JPEG, or WebP floor-plan image.
  VizFloorPlanFile import(Json json) {
    final name = json.str('name').trim();
    if (name.isEmpty || name.length > 160 || name.contains(RegExp(r'[/\\\x00-\x1f]'))) {
      throw const FormatException('Choose a floor plan with a valid file name.');
    }
    final extension = p.extension(name).toLowerCase().replaceFirst('.', '');
    if (!_types.containsKey(extension)) throw const FormatException('Choose a PNG, JPG, or WebP floor-plan image.');
    final encoded = json.str('data');
    if (encoded.length > ((vizFloorPlanMaxBytes + 2) ~/ 3) * 4) throw const FormatException('The floor-plan image exceeds 2.75 MB.');
    final Uint8List bytes;
    try {
      bytes = base64Decode(encoded);
    } on FormatException {
      throw const FormatException('The floor-plan upload could not be read.');
    }
    if (bytes.isEmpty || bytes.length > vizFloorPlanMaxBytes) throw const FormatException('The floor-plan image exceeds 2.75 MB.');
    final dims = parseImageDimensions(extension, bytes);
    final id = List.generate(16, (_) => _random.nextInt(256).toRadixString(16).padLeft(2, '0')).join();
    final fileName = '$id.$extension';
    final info = VizFloorPlanFile('floorplan/$fileName', name, dims.width, dims.height);
    _directory.createSync(recursive: true);
    final file = File(p.join(_directory.path, fileName));
    try {
      file.writeAsBytesSync(bytes, flush: true);
      writeTextSafely('${file.path}.json', '${jsonEncode(info.toJson())}\n', bom: false);
    } on FileSystemException {
      if (file.existsSync()) file.deleteSync();
      rethrow;
    }
    return info;
  }

  /// Serves a floor-plan image at its opaque URL for the 3D renderer.
  Response serve(Request request) {
    if (request.method != 'GET' && request.method != 'HEAD') return Response(405, headers: {'allow': 'GET, HEAD'});
    final name = request.url.path.substring(publicPath.length);
    if (!vizFloorPlanRef.hasMatch('floorplan/$name')) return Response.notFound('Floor plan not found.');
    final file = File(p.join(_directory.path, name));
    if (!_regular(file.path) || !_regular('${file.path}.json')) return Response.notFound('Floor plan not found.');
    return Response.ok(
      request.method == 'HEAD' ? null : file.openRead(),
      headers: {
        'content-type': _types[p.extension(name).substring(1)]!,
        'content-length': '${file.lengthSync()}',
        'cache-control': 'private, max-age=31536000, immutable',
        'x-content-type-options': 'nosniff',
      },
    );
  }

  static bool _regular(String path) => FileSystemEntity.typeSync(path, followLinks: false) == FileSystemEntityType.file;

  /// Parses image width and height directly from PNG, JPEG, or WebP headers.
  static ({int width, int height}) parseImageDimensions(String extension, Uint8List bytes) {
    if (extension == 'png') return _pngDimensions(bytes);
    if (extension == 'jpg' || extension == 'jpeg') return _jpegDimensions(bytes);
    if (extension == 'webp') return _webpDimensions(bytes);
    throw const FormatException('Choose a PNG, JPG, or WebP floor-plan image.');
  }

  static ({int width, int height}) _pngDimensions(Uint8List b) {
    const sig = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
    if (b.length < 24) throw const FormatException('The PNG file is incomplete.');
    for (var i = 0; i < sig.length; i++) {
      if (b[i] != sig[i]) throw const FormatException('The file is not a valid PNG image.');
    }
    if (b[12] != 0x49 || b[13] != 0x48 || b[14] != 0x44 || b[15] != 0x52) {
      throw const FormatException('The PNG header is invalid.');
    }
    final data = ByteData.sublistView(b);
    final w = data.getUint32(16, Endian.big);
    final h = data.getUint32(20, Endian.big);
    return _checkDims(w, h);
  }

  static ({int width, int height}) _jpegDimensions(Uint8List b) {
    if (b.length < 4 || b[0] != 0xff || b[1] != 0xd8) {
      throw const FormatException('The file is not a valid JPEG image.');
    }
    var i = 2;
    while (i + 3 < b.length) {
      while (i < b.length && b[i] == 0xff) {
        i++;
      }
      if (i >= b.length) break;
      final marker = b[i++];
      if (marker == 0xd9 || marker == 0xda) break; // EOI / SOS
      if (marker == 0x01 || (marker >= 0xd0 && marker <= 0xd7)) continue; // standalone
      if (i + 1 >= b.length) break;
      final len = (b[i] << 8) | b[i + 1];
      if (len < 2 || i + len > b.length) break;
      final isSof =
          (marker >= 0xc0 && marker <= 0xc3) || (marker >= 0xc5 && marker <= 0xc7) || (marker >= 0xc9 && marker <= 0xcb) || (marker >= 0xcd && marker <= 0xcf);
      if (isSof && len >= 7) {
        final h = (b[i + 3] << 8) | b[i + 4];
        final w = (b[i + 5] << 8) | b[i + 6];
        return _checkDims(w, h);
      }
      i += len;
    }
    throw const FormatException('The JPEG dimensions could not be read.');
  }

  static ({int width, int height}) _webpDimensions(Uint8List b) {
    if (b.length < 30 || b[0] != 0x52 || b[1] != 0x49 || b[2] != 0x46 || b[3] != 0x46 || b[8] != 0x57 || b[9] != 0x45 || b[10] != 0x42 || b[11] != 0x50) {
      throw const FormatException('The file is not a valid WebP image.');
    }
    final chunk = String.fromCharCodes(b.sublist(12, 16));
    if (chunk == 'VP8X' && b.length >= 30) {
      final w = 1 + (b[24] | (b[25] << 8) | (b[26] << 16));
      final h = 1 + (b[27] | (b[28] << 8) | (b[29] << 16));
      return _checkDims(w, h);
    }
    if (chunk == 'VP8 ' && b.length >= 30) {
      final w = (b[26] | (b[27] << 8)) & 0x3fff;
      final h = (b[28] | (b[29] << 8)) & 0x3fff;
      return _checkDims(w, h);
    }
    if (chunk == 'VP8L' && b.length >= 25 && b[20] == 0x2f) {
      final bits = b[21] | (b[22] << 8) | (b[23] << 16) | (b[24] << 24);
      final w = 1 + (bits & 0x3fff);
      final h = 1 + ((bits >> 14) & 0x3fff);
      return _checkDims(w, h);
    }
    throw const FormatException('The WebP dimensions could not be read.');
  }

  static ({int width, int height}) _checkDims(int w, int h) {
    if (w < 1 || h < 1 || w > 32768 || h > 32768) {
      throw const FormatException('The floor-plan image dimensions are out of range.');
    }
    return (width: w, height: h);
  }
}
