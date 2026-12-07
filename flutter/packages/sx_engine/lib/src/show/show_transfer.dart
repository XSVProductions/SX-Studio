import 'dart:convert';
import 'dart:ffi';
import 'dart:io';

import 'package:ffi/ffi.dart';
import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';

import '../dmx/dmx_output.dart';
import '../player/player_files.dart';
import '../player/sx_show.dart';
import 'file_edits.dart';
import 'live_ini.dart';
import 'show_env.dart';
import 'text_files.dart';
import 'workspace_files.dart';

const _manifest = 'sx_transfer.json';
const _limit = 128 * 1024 * 1024;

/// Exact planned files and the report the operator approves before creating them.
class ShowTransfer {
  ShowTransfer._(this.kind, this.report, this._files, this._protected);

  final TransferKind kind;
  final TransferReview report;
  final Map<String, List<int>> _files;
  final List<String> _protected;

  /// Creates a new destination. A previous transfer is read for comparison only.
  String apply(String revision) {
    if (report.revision != revision) throw ToolError('The transfer changed. Review it again before creating a copy.');
    final path = _newDestination(kind, report.destination, _protected);
    if (kind == TransferKind.importShow) {
      final file = File(path);
      file.createSync(exclusive: true);
      try {
        file.writeAsBytesSync(_files.values.single, flush: true);
      } on FileSystemException {
        file.deleteSync();
        rethrow;
      }
    } else {
      _createDirectory(path);
      try {
        writeWorkspaceFiles(path, _files);
      } on FileSystemException {
        _deleteCreated(Directory(path), p.dirname(path));
        rethrow;
      }
    }
    return 'Created $path';
  }
}

/// Stages an import or copy export entirely off the source and destination.
/// Re-running this plan at apply detects intervening changes and destinations.
ShowTransfer reviewShowTransfer(TransferKind kind, String pickedSource, String pickedDestination, {String previous = '', List<String> protected = const []}) {
  final incoming = kind == TransferKind.importShow;
  final source = _existing(pickedSource, folder: incoming);
  final compare = previous.isEmpty ? '' : _existing(previous, folder: !incoming);
  final blocked = [...protected, if (incoming) source, if (!incoming && compare.isNotEmpty) compare];
  final destination = _newDestination(kind, pickedDestination, blocked);
  final items = <TransferItem>[];
  final staged = Directory.systemTemp.createTempSync('sx_transfer_');
  try {
    final archive = incoming ? null : _readArchive(source);
    final bytes = incoming ? snapshotWorkspace(source) : workspaceBytes(archive!);
    final sourceHashes = {for (final key in bytes.keys.toList()..sort()) key: fileDigest(bytes[key])};
    final paths = incoming ? _inventory(source) : archive!.raw.keys.toSet();
    final copy = <String, List<int>>{};
    for (final rel in paths.toList()..sort()) {
      final payload = bytes[rel];
      if (payload != null && _maps(rel)) {
        copy[rel] = payload;
      } else {
        items.add(TransferItem(rel, !incoming && _native(rel) ? TransferDisposition.native : TransferDisposition.skipped, _skipReason(rel)));
      }
    }
    for (final rel in const ['fixtures.ini', 'Live/live.ini']) {
      if (!copy.containsKey(rel)) throw ToolError('The source is missing $rel.');
    }
    validateWorkspaceModels(copy['fixtures.ini']!);
    writeWorkspaceFiles(staged.path, copy);
    Directory(p.join(staged.path, 'scenes')).createSync();
    final env = ShowEnv(staged.path);
    // Filter unsupported references before asking the existing player parser
    // to resolve them from the temporary folder.
    final board = LiveInfo.read(env);
    final unsupported = <String>{};
    final accepted = <String, String>{};
    final names = {for (final file in copy.keys) file.toLowerCase(): file};
    for (final b in board.buttons) {
      final name = b.name.trim();
      final ext = p.extension(name).toLowerCase();
      final rel = switch (ext) {
        '.scex' => 'scenes/$name',
        '.gpj' => 'Editor/Generator/projects/$name',
        _ => '',
      };
      final found = workspaceName(name) ? names[rel.toLowerCase()] : null;
      if (found == null) {
        unsupported.add(b.sec.toLowerCase());
        items.add(TransferItem('Live: ${b.pageName}, ${b.title}', TransferDisposition.skipped, 'Unsupported or missing scene or movement reference.'));
      } else {
        accepted[b.sec.toLowerCase()] = found;
      }
    }
    _rewriteBoard(board, unsupported, {for (final entry in accepted.entries) entry.key: p.basename(entry.value)}, copy);
    final checked = importSxShow(env, now: DateTime.utc(2000));
    final broken = {
      for (final f in checked.files.values)
        if (f.error != null) f.rel.toLowerCase(): f.error!,
    };
    for (final f in broken.entries) {
      final rel = names[f.key];
      if (rel != null) {
        copy.remove(rel);
        env.file(rel).deleteSync();
        items.add(TransferItem(rel, TransferDisposition.skipped, f.value));
      }
    }
    final reflected = <String, String>{};
    for (final b in board.buttons) {
      final found = accepted[b.sec.toLowerCase()];
      if (found == null) continue;
      if (broken.containsKey(found.toLowerCase())) {
        unsupported.add(b.sec.toLowerCase());
        items.add(TransferItem('Live: ${b.pageName}, ${b.title}', TransferDisposition.skipped, 'The referenced file could not be read.'));
      } else {
        reflected[b.sec.toLowerCase()] = p.basename(found);
        items.add(TransferItem('Live: ${b.pageName}, ${b.title}', TransferDisposition.mapped, found));
      }
    }
    _rewriteBoard(board, unsupported, reflected, copy);
    final patchNotes = _checkPatch(checked);
    final old = compare.isEmpty ? null : _comparison(compare, folder: !incoming);
    for (final entry in copy.entries) {
      final key = entry.key;
      final current = fileDigest(entry.value);
      final prior = old?.hashes[key], base = old?.base[key];
      final conflict = prior != null && prior != current && (base == null || prior != base && current != base);
      final detail = switch (key) {
        'fixtures.ini' => 'Patch and fixture IDs. ${patchNotes.join(' ')}'.trim(),
        'Live/live.ini' => 'Supported Live buttons and page settings. Device triggers and remote access settings are omitted.',
        _ when key.toLowerCase().endsWith('.gpj') => 'Supported movement, with its editable parameters.',
        _ => 'Copied byte for byte.',
      };
      items.add(
        TransferItem(
          key,
          conflict ? TransferDisposition.conflict : TransferDisposition.mapped,
          conflict ? 'The previous version stays at $compare. This transfer uses the current source. $detail' : detail,
        ),
      );
    }
    if (old != null) {
      for (final key in old.hashes.keys) {
        if (_maps(key) && !sourceHashes.containsKey(key)) {
          items.add(TransferItem(key, TransferDisposition.conflict, 'Only in the previous transfer, which keeps its copy.'));
        }
      }
    }
    items.add(
      TransferItem(
        incoming ? p.basename(destination) : _manifest,
        TransferDisposition.mapped,
        incoming ? 'New standalone project.' : 'Records the base hashes for the next comparison.',
      ),
    );
    if (!incoming) {
      for (final title in ['Effects, cues and hotkeys', 'Player grid and APC banks', '3D models, venue and calibration', 'DMX output and device settings']) {
        items.add(TransferItem(title, TransferDisposition.native, 'Kept with the SX Studio workspace.'));
      }
    }
    items.sort((a, b) => a.path.toLowerCase().compareTo(b.path.toLowerCase()));
    final payload = incoming
        ? {
            p.basename(destination): utf8.encode(
              jsonEncode(
                buildWorkspaceArchive(
                  env,
                  copy,
                  name: p.basenameWithoutExtension(destination),
                  transferBase: {for (final e in copy.entries) e.key: fileDigest(e.value)},
                  now: File(p.join(source, 'Live', 'live.ini')).lastModifiedSync(),
                ).withSources(sourceHashes).toJson(),
              ),
            ),
          }
        : {
            ...copy,
            _manifest: utf8.encode(
              jsonEncode({
                'base': {for (final e in copy.entries) e.key: fileDigest(e.value)},
              }),
            ),
          };
    if (incoming && payload.values.single.length > _limit) throw ToolError('The converted show exceeds 128 MB.');
    final rev = fileEditRevision(jsonEncode([kind.name, source, destination, compare, items, sourceHashes, old?.hashes, old?.base]), [
      for (final e in payload.entries) FileEdit(e.key, null, e.value),
    ]);
    return ShowTransfer._(kind, TransferReview(revision: rev, source: source, destination: destination, previous: compare, items: items), payload, blocked);
  } on PlayerError catch (error) {
    throw ToolError(error.message);
  } on FormatException {
    throw ToolError('The source show contains unreadable data.');
  } on FileSystemException {
    throw ToolError('The source or the previous transfer could not be read.');
  } finally {
    _deleteCreated(staged, Directory.systemTemp.resolveSymbolicLinksSync());
  }
}

bool _maps(String key) =>
    ['fixtures.ini', 'Live/live.ini', 'Editor/groups.ini'].contains(key) ||
    (workspaceFile(key) && (key.startsWith('fixtures/') || key.startsWith('scenes/') || key.startsWith('Editor/Generator/projects/')));

bool _native(String key) => workspaceFile(key) || key.startsWith('@settings/') || key.toLowerCase().contains('gdtf') || key.toLowerCase().endsWith('.mvr');

String _skipReason(String path) => switch (p.basename(path).toLowerCase()) {
  'param.ini' => 'Application preferences and remote settings are outside the transfer.',
  _ when _native(path) => 'Project-specific metadata stays in the source.',
  _ => 'Timeline, media, device mapping or another format outside the supported show files.',
};

Set<String> _inventory(String path) => {
  for (final e in Directory(path).listSync(recursive: true, followLinks: false))
    if (e is! Directory) p.relative(e.path, from: path).replaceAll(r'\', '/'),
};

SxShow _readArchive(String path) {
  if (p.extension(path).toLowerCase() != '.sxshow') throw ToolError('Choose a standalone .sxshow file.');
  if (File(path).lengthSync() > _limit) throw ToolError('The standalone show exceeds 128 MB.');
  return SxShow.read(path);
}

({Map<String, String> hashes, Map<String, String> base}) _comparison(String path, {required bool folder}) {
  if (!folder) {
    final old = _readArchive(path);
    return (hashes: {for (final e in workspaceBytes(old).entries) e.key: fileDigest(e.value)}, base: old.transferBase);
  }
  final meta = File(p.join(path, _manifest));
  final Object? manifest = meta.existsSync() ? jsonDecode(readText(meta.path)) : const <String, Object?>{};
  if (manifest is! Json) throw const FormatException('Invalid transfer manifest');
  final body = manifest.obj('base');
  return (
    hashes: {for (final entry in snapshotWorkspace(path).entries) entry.key: fileDigest(entry.value)},
    base: {for (final e in body.entries) e.key: '${e.value}'},
  );
}

String _existing(String path, {required bool folder}) {
  if (!p.isAbsolute(path.trim())) throw ToolError('Enter a full source path on the laptop.');
  final selected = p.normalize(path.trim());
  if (FileSystemEntity.typeSync(selected, followLinks: false) != (folder ? FileSystemEntityType.directory : FileSystemEntityType.file)) {
    throw ToolError(folder ? 'Choose an existing show folder.' : 'Choose an existing .sxshow file.');
  }
  return folder ? Directory(selected).resolveSymbolicLinksSync() : File(selected).resolveSymbolicLinksSync();
}

String _newDestination(TransferKind kind, String path, List<String> protected) {
  if (!p.isAbsolute(path.trim())) throw ToolError('Enter a full destination path on the laptop.');
  final wanted = p.normalize(path.trim());
  final name = p.basename(wanted);
  if (!workspaceName(name)) throw ToolError('Choose a valid file or folder name.');
  if (kind == TransferKind.importShow && p.extension(name).toLowerCase() != '.sxshow') throw ToolError('The new file name must end in .sxshow.');
  final parent = Directory(p.dirname(wanted));
  if (!parent.existsSync()) throw ToolError('Choose an existing parent folder and a new name.');
  final dest = p.join(parent.resolveSymbolicLinksSync(), name);
  if (FileSystemEntity.typeSync(dest, followLinks: false) != FileSystemEntityType.notFound) {
    throw ToolError('Choose a new destination. That file or folder already exists.');
  }
  if (enclosingShowFolder(dest) != null || protected.any((root) => p.equals(root, dest) || p.isWithin(root, dest))) {
    throw ToolError('Choose a new destination outside the ShowXpress show and previous transfer.');
  }
  return dest;
}

List<String> _checkPatch(SxShow show) {
  final notes = [...show.rig.notes];
  final channels = <int>{};
  final ids = <String>{};
  for (final f in show.rig.fixtures) {
    if (f.address == 0) continue;
    if (f.id.isNotEmpty && !ids.add(f.id)) throw ToolError('The patch has more than one fixture with ID ${f.id}.');
    final length = (show.rig.profiles[f.model]?.channels.length ?? 1) * f.quantity.clamp(1, 8192);
    final end = f.address + length - 1;
    if (f.address < 1 || end > dmxFrameSize) throw ToolError('${f.name} exceeds the supported DMX address range.');
    var overlap = false;
    for (var channel = f.address; channel <= end; channel++) {
      if (!channels.add(channel)) overlap = true;
    }
    if (overlap) notes.add('${f.name} overlaps another fixture on DMX.');
  }
  return notes.toSet().toList();
}

void _rewriteBoard(LiveInfo source, Set<String> remove, Map<String, String> keep, Map<String, List<int>> copy) {
  final live = source.ini;
  final sections = {for (final s in source.sections) s.$1.toLowerCase(): s.$2};
  final slots = <int, int>{};
  final renamed = <String, String>{};
  for (final b in source.buttons) {
    if (remove.contains(b.sec.toLowerCase())) continue;
    final n = (slots[b.page] ?? 0) + 1;
    slots[b.page] = n;
    renamed[b.sec.toLowerCase()] = 'page${b.page}_button$n';
  }
  final lines = <String>[];
  var current = '';
  final header = RegExp(r'^\[(.+)\]\s*$');
  final page = RegExp(r'^page(\d+)$');
  final local = RegExp(r'^\s*(?:trigger_(?!keyboard\s*=)[^=]+|[^=]*(?:midi|os2l)[^=]*|live_mobile[^=]*|allow_live_mobile)\s*=', caseSensitive: false);
  for (final line in live.lines) {
    if (header.firstMatch(line) case final m?) {
      current = m[1]!.toLowerCase();
      if (remove.contains(current)) continue;
      lines.add(renamed.containsKey(current) ? '[${renamed[current]}]' : line);
      if (page.firstMatch(current) case final pageMatch? when !sections[current]!.containsKey('nb_buttons')) {
        lines.add('nb_buttons = ${slots[int.parse(pageMatch[1]!)] ?? 0}');
      }
      continue;
    }
    if (remove.contains(current) || local.hasMatch(line)) continue;
    if (page.firstMatch(current) case final pageMatch? when line.startsWith('nb_buttons =')) {
      lines.add('nb_buttons = ${slots[int.parse(pageMatch[1]!)] ?? 0}');
    } else if (keep[current] case final name? when line.startsWith('name =')) {
      lines.add('name = $name');
    } else {
      lines.add(line);
    }
  }
  final bytes = [
    if (live.bom) ...[0xef, 0xbb, 0xbf],
    ...utf8.encode(lines.join(live.nl)),
  ];
  copy['Live/live.ini'] = bytes;
  File(live.path).writeAsBytesSync(bytes);
}

void _createDirectory(String path) {
  final int rc;
  if (Platform.isWindows) {
    final create = DynamicLibrary.open(
      'kernel32.dll',
    ).lookupFunction<Int32 Function(Pointer<Utf16>, Pointer<Void>), int Function(Pointer<Utf16>, Pointer<Void>)>('CreateDirectoryW');
    final target = path.toNativeUtf16();
    try {
      rc = create(target, nullptr) == 0 ? -1 : 0;
    } finally {
      malloc.free(target);
    }
  } else {
    final create = DynamicLibrary.process().lookupFunction<Int32 Function(Pointer<Utf8>, Uint32), int Function(Pointer<Utf8>, int)>('mkdir');
    final target = path.toNativeUtf8();
    try {
      rc = create(target, 448);
    } finally {
      malloc.free(target);
    }
  }
  if (rc != 0) throw ToolError('Could not create the new destination folder. Choose a new writable location.');
}

void _deleteCreated(Directory dir, String parent) {
  if (FileSystemEntity.typeSync(dir.path, followLinks: false) != FileSystemEntityType.directory) return;
  final actual = dir.resolveSymbolicLinksSync();
  if (p.equals(actual, dir.path) && p.equals(p.dirname(actual), parent)) dir.deleteSync(recursive: true);
}
