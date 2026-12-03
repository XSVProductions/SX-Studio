import 'dart:convert';
import 'dart:math';
import 'dart:typed_data';

import 'package:archive/archive.dart';
import 'package:sx_api/sx_api.dart';
import 'package:xml/xml.dart';

/// Validates archive references without extracting arbitrary files to disk.
class VizExchangeArchive {
  VizExchangeArchive(List<int> bytes) {
    if (bytes.length > vizExchangeMaxBytes) throw const FormatException('The archive exceeds 16 MB.');
    var total = 0;
    final archive = bytes is Uint8List ? bytes : Uint8List.fromList(bytes);
    final raw = ByteData.sublistView(archive);
    try {
      final directory = ZipDirectory();
      for (final (index, header) in directory.headers(InputMemoryStream(archive), verify: true).indexed) {
        if (index >= 2048) throw const FormatException('The archive has too many files.');
        final name = header.filename.replaceAll('\\', '/');
        final type = (header.externalFileAttributes >> 16) & 0xf000;
        if (type == 0xa000 || name.split('/').any((part) => part.isEmpty || part == '.' || part == '..') || name.contains(':')) continue;
        final key = name.toLowerCase();
        total += header.uncompressedSize;
        if (total > 64 * 1024 * 1024) throw const FormatException('The archive unpacks to too much data.');
        if (_files.containsKey(key)) throw const FormatException('The archive contains duplicate file names.');
        if (_legacyStored(archive, raw, header, directory.centralDirectoryOffset) case final payload?) {
          _files[key] = ArchiveFile.bytes(name, payload);
          continue;
        }
        final source = header.file;
        if (source == null) throw const FormatException('Could not read a file in the ZIP archive.');
        source
          ..verify = true
          ..throwOnError = true;
        _files[key] = ArchiveFile.file(name, header.uncompressedSize, source);
      }
      if (directory.filePosition < 0) throw const FormatException('Could not read the ZIP archive.');
    } on ArchiveException {
      throw const FormatException('Could not read the ZIP archive.');
    }
  }

  final _files = <String, ArchiveFile>{};

  // Older GDTFs from the SDK set bit 3 on stored entries but omit the
  // descriptor. Accept only exact local/central sizes and a verified CRC.
  static Uint8List? _legacyStored(Uint8List bytes, ByteData raw, ZipFileHeader header, int directoryOffset) {
    const localSignature = 0x04034b50;
    final start = header.localHeaderOffset;
    final flags = header.generalPurposeBitFlag;
    if ((flags & ~0x800) != 8 || header.compressionMethod != 0 || start < 0 || start + 30 > directoryOffset) return null;
    int u16(int offset) => raw.getUint16(offset, Endian.little);
    int u32(int offset) => raw.getUint32(offset, Endian.little);
    if (u32(start) != localSignature || u16(start + 6) != flags || u16(start + 8) != 0) return null;
    final size = header.uncompressedSize;
    if (size < 0 || size != header.compressedSize || u32(start + 14) != header.crc32 || u32(start + 18) != size || u32(start + 22) != size) return null;
    final data = start + 30 + u16(start + 26) + u16(start + 28);
    final end = data + size;
    if (end > directoryOffset || end + 4 > bytes.length || (end == directoryOffset ? u32(end) != ZipFileHeader.signature : u32(end) != localSignature)) {
      return null;
    }
    final payload = Uint8List.sublistView(bytes, data, end);
    if (getCrc32(payload) != header.crc32) throw const FormatException('Could not read a file in the ZIP archive.');
    return payload;
  }

  Iterable<String> get names => _files.keys;

  Uint8List? bytes(String name, {int max = vizExchangeMaxBytes}) {
    final file = _files[name.replaceAll('\\', '/').toLowerCase()];
    if (file == null) return null;
    if (file.size > max) throw const FormatException('A file in the archive exceeds the import limit.');
    try {
      return file.content;
    } on ArchiveException {
      throw const FormatException('Could not read a file in the ZIP archive.');
    }
  }

  XmlElement xml(String name) {
    final data = bytes(name, max: 4 * 1024 * 1024);
    if (data == null) throw FormatException('The archive has no $name.');
    final text = utf8.decode(data);
    if (text.contains('<!DOCTYPE')) throw const FormatException('The XML cannot contain a document type.');
    try {
      return XmlDocument.parse(text).rootElement;
    } on XmlException {
      throw FormatException('The archive contains invalid $name.');
    }
  }
}

/// A deterministic-form, randomly assigned UUID for an interoperable scene node.
String vizExchangeId() {
  final random = Random.secure();
  final bytes = List.generate(16, (_) => random.nextInt(256));
  bytes[6] = (bytes[6] & 15) | 64;
  bytes[8] = (bytes[8] & 63) | 128;
  final hex = bytes.map((value) => value.toRadixString(16).padLeft(2, '0')).join();
  return '${hex.substring(0, 8)}-${hex.substring(8, 12)}-${hex.substring(12, 16)}-${hex.substring(16, 20)}-${hex.substring(20)}';
}
