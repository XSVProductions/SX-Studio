import 'dart:convert';
import 'dart:io';
import 'dart:math';
import 'dart:typed_data';

import 'package:path/path.dart' as p;
import 'package:shelf/shelf.dart';
import 'package:sx_api/sx_api.dart';

import '../show/text_files.dart';

/// Stores portable user models beside the venue documents.
class VizModelStore {
  VizModelStore(String settingsFolder) : _directory = Directory(p.join(settingsFolder, 'viz', 'models'));

  static const publicPath = 'viz/models/';
  static const importPath = '/api/viz/models/import';
  static const maxRequestBytes = ((vizModelMaxBytes + 2) ~/ 3) * 4 + 4096;
  static const _types = {'glb': 'model/gltf-binary', 'gltf': 'model/gltf+json', 'obj': 'text/plain; charset=utf-8'};
  static final _random = Random.secure();
  final Directory _directory;

  /// Returns the usable models with their original display names.
  List<VizModelFile> list() {
    if (!_directory.existsSync()) return [];
    final models = <VizModelFile>[];
    for (final entry in _directory.listSync(followLinks: false).whereType<File>()) {
      if (!entry.path.endsWith('.json')) continue;
      try {
        final model = VizModelFile.fromJson(jsonDecode(readText(entry.path)) as Json);
        final file = model.modelRef.substring('upload/'.length);
        if (p.basename(entry.path) == '$file.json' && _regular(p.join(_directory.path, file))) models.add(model);
      } on FormatException {
        // Ignore incomplete or damaged imports.
      } on TypeError {
        // Older or manually edited metadata may have the wrong shape.
      } on FileSystemException {
        // The file may have been removed while checking it.
      }
    }
    return models..sort((a, b) => a.name.toLowerCase().compareTo(b.name.toLowerCase()));
  }

  /// Checks a single portable file before copying it into the model library.
  VizModelFile import(Json json) {
    final name = json.str('name').trim();
    if (name.isEmpty || name.length > 160 || name.contains(RegExp(r'[/\\\x00-\x1f]'))) {
      throw const FormatException('Choose a model with a valid file name.');
    }
    final extension = p.extension(name).toLowerCase().replaceFirst('.', '');
    if (!_types.containsKey(extension)) throw const FormatException('Choose a GLB, glTF or OBJ file.');
    final encoded = json.str('data');
    if (encoded.length > ((vizModelMaxBytes + 2) ~/ 3) * 4) throw const FormatException('The model exceeds 2.75 MB.');
    final Uint8List bytes;
    try {
      bytes = base64Decode(encoded);
    } on FormatException {
      throw const FormatException('The model upload could not be read.');
    }
    if (bytes.length > vizModelMaxBytes) throw const FormatException('The model exceeds 2.75 MB.');
    _validate(extension, bytes);
    final id = List.generate(16, (_) => _random.nextInt(256).toRadixString(16).padLeft(2, '0')).join();
    final fileName = '$id.$extension';
    final model = VizModelFile('upload/$fileName', name);
    _directory.createSync(recursive: true);
    final file = File(p.join(_directory.path, fileName));
    try {
      file.writeAsBytesSync(bytes, flush: true);
      writeTextSafely('${file.path}.json', '${jsonEncode(model)}\n', bom: false);
    } on FileSystemException {
      if (file.existsSync()) file.deleteSync();
      rethrow;
    }
    return model;
  }

  /// Serves a model at its opaque URL for the embedded or standalone renderer.
  Response serve(Request request) {
    if (request.method != 'GET' && request.method != 'HEAD') return Response(405, headers: {'allow': 'GET, HEAD'});
    final name = request.url.path.substring(publicPath.length);
    if (!vizUploadRef.hasMatch('upload/$name')) return Response.notFound('Model not found.');
    final file = File(p.join(_directory.path, name));
    if (!_regular(file.path) || !_regular('${file.path}.json')) return Response.notFound('Model not found.');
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

  /// Copies an existing model into an interchange archive.
  Uint8List? asset(String ref) {
    final name = vizUploadRef.firstMatch(ref)?[1];
    if (name == null) return null;
    final file = File(p.join(_directory.path, name));
    if (!_regular(file.path) || file.lengthSync() > vizModelMaxBytes) return null;
    return file.readAsBytesSync();
  }

  static void _validate(String extension, Uint8List bytes) {
    if (extension == 'obj') {
      final obj = utf8.decode(bytes);
      if (!RegExp(r'^\s*v[ \t]+\S', multiLine: true).hasMatch(obj)) throw const FormatException('The OBJ has no vertices.');
      if (RegExp(r'^[ \t]*mtllib\b', multiLine: true).hasMatch(obj)) {
        throw const FormatException('Choose an OBJ without an external material file, or export a single GLB.');
      }
      return;
    }
    final json = jsonDecode(utf8.decode(extension == 'glb' ? _glbJson(bytes) : bytes));
    if (json is! Json || json.objOrNull('asset')?['version'] != '2.0') throw const FormatException('Choose a glTF version 2 model.');
    for (final key in ['buffers', 'images']) {
      for (final entry in json.list(key, (entry) => entry)) {
        final uri = entry['uri'];
        if (uri != null &&
            (uri is! String ||
                !RegExp(r'^data:(?:application/(?:octet-stream|gltf-buffer)|image/(?:png|jpeg|webp));base64,', caseSensitive: false).hasMatch(uri))) {
          throw const FormatException('Embed the model textures and buffers, or export a single GLB.');
        }
      }
    }
  }

  static Uint8List _glbJson(Uint8List bytes) {
    const invalid = FormatException('The GLB header is invalid.');
    if (bytes.length < 20) throw invalid;
    final data = ByteData.sublistView(bytes);
    int at(int offset) => data.getUint32(offset, Endian.little);
    if (at(0) != 0x46546c67 || at(4) != 2 || at(8) != bytes.length || at(16) != 0x4e4f534a || at(12) > bytes.length - 20) throw invalid;
    return Uint8List.sublistView(bytes, 20, 20 + at(12));
  }
}
