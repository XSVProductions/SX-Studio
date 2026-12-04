import 'dart:convert';
import 'dart:io';

import 'package:crypto/crypto.dart';
import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';

import 'show_env.dart';
import 'text_files.dart';

/// A reviewed replacement, creation or removal with its expected original bytes.
class FileEdit {
  FileEdit(this.path, this.before, this.after);

  factory FileEdit.fromJson(Json json) {
    List<int>? bytes(String key) {
      final text = json.strOrNull(key);
      return text == null ? null : base64Decode(text);
    }

    return FileEdit(json.str('path'), bytes('before'), bytes('after'));
  }

  final String path;
  final List<int>? before, after;

  bool get changed => fileDigest(before) != fileDigest(after);
  bool get current => fileDigest(fileBytes(path)) == fileDigest(before);

  /// Journal entry with enough information to recover after an interruption.
  Json toJson() => {'path': path, 'before': before == null ? null : base64Encode(before!), 'after': after == null ? null : base64Encode(after!)};

  /// Reverses this replacement and checks the replacement bytes before doing it.
  FileEdit reverse() => FileEdit(path, after, before);

  /// Describes the changed range for a file restore review.
  String changedRange() {
    final a = const LineSplitter().convert(utf8.decode(before ?? const [], allowMalformed: true));
    final b = const LineSplitter().convert(utf8.decode(after ?? const [], allowMalformed: true));
    var first = 0, lastA = a.length, lastB = b.length;
    while (first < lastA && first < lastB && a[first] == b[first]) {
      first++;
    }
    while (lastA > first && lastB > first && a[lastA - 1] == b[lastB - 1]) {
      lastA--;
      lastB--;
    }
    if (lastA == first && lastB == first) return 'File encoding or line endings changed.';
    return 'From line ${first + 1}, ${lastA - first} current lines become ${lastB - first} saved lines.';
  }
}

/// An absent entry is distinct from an empty file.
List<int>? fileBytes(String path) {
  final file = File(path);
  return file.existsSync() ? file.readAsBytesSync() : null;
}

/// Content revision used for preview and write checks.
String fileDigest(List<int>? bytes) => bytes == null ? '-' : sha256.convert(bytes).toString();

/// Plan revision tied to the show and to every old and new file in the plan.
String fileEditRevision(String show, Iterable<FileEdit> edits) => sha256
    .convert(
      utf8.encode(
        jsonEncode([
          show,
          for (final e in edits) [e.path, fileDigest(e.before), fileDigest(e.after)],
        ]),
      ),
    )
    .toString();

void _put(String path, List<int>? bytes) {
  final file = File(path);
  if (bytes == null) {
    if (file.existsSync()) file.deleteSync();
  } else {
    file.parent.createSync(recursive: true);
    writeBytesSafely(path, bytes);
  }
}

/// Rechecks each original and applies files in order. An optional record is
/// written before the first change. Keep that record outside the show folder.
void applyFileEdits(Iterable<FileEdit> plan, {void Function()? record}) {
  final edits = plan.where((e) => e.changed).toList();
  for (final e in edits) {
    if (!e.current) throw ToolError('${p.basename(e.path)} changed. Review the changes and try again.');
  }
  record?.call();
  final done = <FileEdit>[];
  try {
    for (final e in edits) {
      _put(e.path, e.after);
      done.add(e);
    }
  } on FileSystemException catch (error) {
    final failed = <String>[];
    for (final e in done.reversed) {
      try {
        if (!e.reverse().current) {
          failed.add(e.path);
          continue;
        }
        _put(e.path, e.before);
      } on FileSystemException {
        failed.add(e.path);
      }
    }
    final recovery = failed.isEmpty ? 'Earlier changes were put back.' : 'Check these files before retrying: ${failed.join(', ')}.';
    throw ToolError('Could not save ${p.basename(error.path ?? '')}. $recovery');
  }
}
