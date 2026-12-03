import 'dart:convert';
import 'dart:typed_data';

import 'package:file_selector/file_selector.dart';
import 'package:flutter/foundation.dart';

/// One finished export from the 3D view.
typedef VizMediaFile = ({String filename, String mimeType, Uint8List bytes});

/// Puts the 3D view's `media.export` chunks back together. The page sends a
/// snapshot or video as base64 chunks of up to 512 KB, numbered from 0, all
/// with the same `exportId` (see sx-3d/STATUS.md, I1b).
class VizMediaChunks {
  final _parts = <String, List<String?>>{};

  /// Adds one chunk. Returns the whole file once its last chunk is in, else null.
  VizMediaFile? add(Map<String, Object?> m) {
    final id = m['exportId'], name = m['filename'], data = m['dataBase64'];
    final index = (m['chunkIndex'] as num?)?.toInt(), count = (m['chunkCount'] as num?)?.toInt();
    if (id is! String || name is! String || data is! String || index == null || count == null) return null;
    if (count < 1 || count > 4000 || index < 0 || index >= count) return null;
    final parts = _parts.putIfAbsent(id, () => List<String?>.filled(count, null));
    if (parts.length != count) return null;
    parts[index] = data;
    if (parts.any((p) => p == null)) return null;
    _parts.remove(id);
    final b = BytesBuilder(copy: false);
    for (final p in parts) {
      b.add(base64Decode(p!));
    }
    // a file name from the page, kept to plain characters
    final safe = name.replaceAll(RegExp(r'[^A-Za-z0-9._-]'), '_');
    return (filename: safe.isEmpty ? 'sx-viz' : safe, mimeType: '${m['mimeType'] ?? ''}', bytes: b.takeBytes());
  }
}

/// Asks where to save [f] and writes it. Returns the path, or null when the
/// user cancelled. In a phone's browser the page downloads the file itself.
Future<String?> saveVizMedia(VizMediaFile f) async {
  if (kIsWeb) return null;
  final ext = f.filename.contains('.') ? f.filename.split('.').last : '';
  final at = await getSaveLocation(
    suggestedName: f.filename,
    acceptedTypeGroups: [
      if (ext == 'pdf')
        const XTypeGroup(label: 'PDF', extensions: ['pdf'], mimeTypes: ['application/pdf'], uniformTypeIdentifiers: ['com.adobe.pdf'])
      else if (ext == 'png')
        const XTypeGroup(label: 'PNG', extensions: ['png'], mimeTypes: ['image/png'], uniformTypeIdentifiers: ['public.png'])
      else if (ext == 'mp4')
        const XTypeGroup(label: 'MP4', extensions: ['mp4'], mimeTypes: ['video/mp4'], uniformTypeIdentifiers: ['public.mpeg-4'])
      else if (ext == 'webm')
        const XTypeGroup(label: 'WebM', extensions: ['webm'], mimeTypes: ['video/webm'], uniformTypeIdentifiers: ['org.webmproject.webm'])
      else if (ext.isNotEmpty)
        XTypeGroup(label: ext.toUpperCase(), extensions: [ext]),
    ],
  );
  if (at == null) return null;
  await XFile.fromData(f.bytes, mimeType: f.mimeType, name: f.filename).saveTo(at.path);
  return at.path;
}
