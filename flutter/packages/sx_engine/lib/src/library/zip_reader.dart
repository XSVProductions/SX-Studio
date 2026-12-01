import 'dart:convert';
import 'dart:io';
import 'dart:typed_data';

/// The files in a zip, read whole into memory. Stored and deflated entries
/// only, which is all Open Fixture Library's download uses. Folders are left
/// out. Throws [FormatException] for anything that isn't a zip it can read.
///
/// New in SX Studio, for the fixture library (no zip package in the engine).
Map<String, Uint8List> readZip(Uint8List bytes) {
  final d = ByteData.sublistView(bytes);
  int u16(int at) => d.getUint16(at, Endian.little);
  int u32(int at) => d.getUint32(at, Endian.little);

  // the end of central directory record: the last one, after any comment
  var end = -1;
  for (var i = bytes.length - 22; i >= 0 && i >= bytes.length - 22 - 0xFFFF; i--) {
    if (u32(i) == 0x06054b50) {
      end = i;
      break;
    }
  }
  if (end < 0) throw const FormatException('not a zip file');
  final count = u16(end + 10);
  var at = u32(end + 16);
  final out = <String, Uint8List>{};
  for (var n = 0; n < count; n++) {
    if (at + 46 > bytes.length || u32(at) != 0x02014b50) throw const FormatException('the zip file is damaged');
    final method = u16(at + 10);
    final packed = u32(at + 20);
    final nameLen = u16(at + 28), extraLen = u16(at + 30), commentLen = u16(at + 32);
    final local = u32(at + 42);
    final name = utf8.decode(bytes.sublist(at + 46, at + 46 + nameLen), allowMalformed: true);
    at += 46 + nameLen + extraLen + commentLen;
    if (name.endsWith('/')) continue;
    if (local + 30 > bytes.length || u32(local) != 0x04034b50) throw FormatException('the zip file is damaged at $name');
    final start = local + 30 + u16(local + 26) + u16(local + 28);
    if (start + packed > bytes.length) throw FormatException('the zip file is cut short at $name');
    final data = Uint8List.sublistView(bytes, start, start + packed);
    out[name] = switch (method) {
      0 => Uint8List.fromList(data),
      8 => Uint8List.fromList(ZLibDecoder(raw: true).convert(data)),
      _ => throw FormatException('$name is packed in a way this can not read ($method)'),
    };
  }
  return out;
}
