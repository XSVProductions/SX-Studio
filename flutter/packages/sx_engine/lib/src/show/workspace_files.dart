import 'dart:convert';
import 'dart:io';

import 'package:path/path.dart' as p;

import '../player/sx_show.dart';
import '../player/sx_show_rig.dart';
import 'file_edits.dart';
import 'live_ini.dart';
import 'show_env.dart';

const _projectFiles = {
  'fixtures.ini',
  'Live/live.ini',
  'auto_show.json',
  ...sxRigFiles,
  'sx_presets.json',
  'sx_drop.json',
  'tonights_color.json',
  'rig_test.json',
  'flip_state.json',
  'df_aim_state.json',
  'room_aim_state.json',
};

/// Relative show files the standalone reader can materialize. Native runtime
/// metadata is kept separate from the paths exported to ShowXpress.
bool workspaceFile(String rel) {
  if (isShowJunk(rel) || !rel.split('/').every(workspaceName)) return false;
  if (_projectFiles.contains(rel)) return true;
  final ext = p.extension(rel).toLowerCase();
  return rel.startsWith('scenes/') && (ext == '.scex' || ext == '.gpj') ||
      rel.startsWith('Editor/Generator/projects/') && ext == '.gpj' ||
      rel.startsWith('fixtures/') && ext == '.txt';
}

final _unsafeName = RegExp(r'[/\\:*?"<>|\x00-\x1f]|[ .]$|^(?:CON|PRN|AUX|NUL|COM[1-9]|LPT[1-9])(?:\.|$)', caseSensitive: false);

/// A single filename that is portable and cannot escape its parent.
bool workspaceName(String name) => name.isNotEmpty && !_unsafeName.hasMatch(name);

/// Prevents fixture models from resolving to profiles outside the show.
void validateWorkspaceModels(List<int> bytes) {
  for (final match in RegExp(r'^[\t ]*model[\t ]*=[\t ]*([^\r\n]*)', caseSensitive: false, multiLine: true).allMatches(utf8.decode(bytes))) {
    final name = match[1]!.trim();
    if (name.isNotEmpty && !workspaceName(name)) throw ToolError('The fixture patch contains an invalid profile name.');
  }
}

/// Validates references before a legacy reader accesses standalone files.
void validateWorkspaceReferences(ShowEnv env) {
  validateWorkspaceModels(env.file('fixtures.ini').readAsBytesSync());
  for (final b in LiveInfo.read(env).buttons) {
    final name = b.name.trim();
    if (name.isNotEmpty && !name.replaceAll(r'\', '/').split('/').every(workspaceName)) {
      throw ToolError('The standalone show contains an invalid Live button path.');
    }
  }
}

/// Finds a ShowXpress folder containing the canonical local path, if any.
String? enclosingShowFolder(String path) {
  var candidate = Directory(path).existsSync() ? path : p.dirname(path);
  while (true) {
    if (File(p.join(candidate, 'Live', 'live.ini')).existsSync()) return candidate;
    final parent = p.dirname(candidate);
    if (p.equals(candidate, parent)) return null;
    candidate = parent;
  }
}

/// Reads a show tree without following links. Paths are normalized in the archive.
Map<String, List<int>> snapshotWorkspace(String root) {
  final files = <String, List<int>>{};
  var size = 0;
  for (final f in Directory(root).listSync(recursive: true, followLinks: false).whereType<File>()) {
    final rel = p.relative(f.path, from: root).replaceAll(r'\', '/');
    if (!workspaceFile(rel)) continue;
    size += f.lengthSync();
    if (size > 128 * 1024 * 1024) throw ToolError('The supported show files exceed 128 MB.');
    files[rel] = f.readAsBytesSync();
  }
  return files;
}

/// Extracts and validates only the known show inputs from a standalone file.
Map<String, List<int>> workspaceBytes(SxShow archive) {
  final files = <String, List<int>>{};
  final seen = <String>{};
  var size = 0;
  for (final rel in archive.raw.keys) {
    if (!workspaceFile(rel)) continue;
    if (!seen.add(rel.toLowerCase())) throw ToolError('The show contains two files with the same name.');
    final sink = _LimitedBytes(128 * 1024 * 1024 - size);
    final decoder = gzip.decoder.startChunkedConversion(sink);
    decoder.add(base64Decode(archive.raw[rel]!));
    decoder.close();
    final bytes = sink.bytes;
    size += bytes.length;
    if (size > 128 * 1024 * 1024 || archive.hashes[rel] != fileDigest(bytes)) throw ToolError('The standalone show contains damaged or oversized files.');
    files[rel] = bytes;
  }
  if (!files.containsKey('fixtures.ini') || !files.containsKey('Live/live.ini')) throw ToolError('The standalone show has no patch or Live board.');
  return files;
}

class _LimitedBytes implements Sink<List<int>> {
  _LimitedBytes(this.max);
  final int max;
  final bytes = <int>[];

  @override
  void add(List<int> data) {
    if (bytes.length + data.length > max) throw ToolError('The standalone show contents exceed 128 MB.');
    bytes.addAll(data);
  }

  @override
  void close() {}
}

/// Materializes validated files in a newly created private or transfer folder.
void writeWorkspaceFiles(String root, Map<String, List<int>> files) {
  for (final entry in files.entries) {
    final file = File(p.join(root, entry.key));
    file.parent.createSync(recursive: true);
    file.createSync(exclusive: true);
    file.writeAsBytesSync(entry.value, flush: true);
  }
}

/// Builds the portable player model and includes the editable project inputs.
SxShow buildWorkspaceArchive(
  ShowEnv draft,
  Map<String, List<int>> files, {
  required String name,
  String projectId = '',
  Map<String, String> transferBase = const {},
  DateTime? now,
}) {
  final show = importSxShow(draft, now: now).withRoot(name);
  final raw = {for (final e in files.entries) e.key: base64Encode(gzip.encode(e.value))};
  return SxShow(
    root: show.root,
    builtAt: show.builtAt,
    sources: show.sources,
    patch: show.patch,
    startBpm: show.startBpm,
    board: show.board,
    files: show.files,
    rig: show.rig,
    hashes: {for (final e in files.entries) e.key: fileDigest(e.value)},
    raw: raw,
    transferBase: transferBase,
    projectId: sanitizeProjectId(projectId),
  );
}
