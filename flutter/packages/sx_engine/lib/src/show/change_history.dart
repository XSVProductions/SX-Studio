import 'dart:convert';
import 'dart:io';
import 'dart:math';

import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';

import '../player/sx_show_rig.dart';
import '../server/api.dart';
import 'file_edits.dart';
import 'show_env.dart';
import 'text_files.dart';

const _showFiles = [
  'fixtures.ini',
  'Live/live.ini',
  'auto_show.json',
  'flip_state.json',
  'rig_test.json',
  'df_aim_state.json',
  'room_aim_state.json',
  'sx_presets.json',
  'sx_preset_links.json',
  ...sxRigFiles,
];
const _immediate = {
  '/api/looks/make': 'Looks',
  '/api/live/save': 'Live Aim',
  '/api/scene/revert': 'Scene restore',
  '/api/move/revert': 'Movement restore',
  '/api/auto/save': 'Auto Show',
  '/api/health/revert': 'Health restore',
  '/api/show-file/put-back': 'Show file restore',
  '/api/show-file/undo-restore': 'Show file restore undo',
  '/api/viz/venue/save': '3D venue layout',
};
final _idPattern = RegExp(r'^\d{20}-[a-f0-9]{16}$');
final _random = Random.secure();

typedef _BeforeSave = ({ShowEnv show, Map<String, List<int>> files, Map<String, List<int>?> nested});

/// Exact changes to the show files, kept in SX Studio's settings. The same
/// entry points cover queued saves as well as saves made with ShowXpress closed.
class ShowChangeHistory implements SaveWatcher {
  ShowChangeHistory(this._show, this.settings, {required this.linkedVenue, this.documentIdentity, int maxEntries = 200, int maxBytes = 150 * 1000 * 1000})
    : _maxEntries = maxEntries,
      _maxBytes = maxBytes;

  final ShowEnv Function() _show;
  final String settings;
  final bool Function(ShowEnv) linkedVenue;
  final String Function(ShowEnv)? documentIdentity;
  final int _maxEntries, _maxBytes;
  final _inFlight = <_BeforeSave>[];

  static ShowEnv _canonical(ShowEnv show) => ShowEnv(Directory(show.root).resolveSymbolicLinksSync(), sxRunning: show.sxRunning, now: show.now);

  static String _resolvedDirectory(String path) {
    final dir = Directory(path);
    if (dir.existsSync()) return dir.resolveSymbolicLinksSync();
    return p.join(_resolvedDirectory(p.dirname(path)), p.basename(path));
  }

  Directory _folder(ShowEnv show) {
    final base = _resolvedDirectory(p.normalize(p.absolute(settings)));
    final folder = _resolvedDirectory(p.join(base, 'show-history', fileEditRevision(documentIdentity?.call(show) ?? show.root, const [])));
    if (p.equals(show.root, folder) || p.isWithin(show.root, folder)) throw ToolError('Store change history outside the show folder.');
    if (!p.isWithin(base, folder)) {
      throw ToolError('The change history folder points outside SX Studio settings.');
    }
    return Directory(folder);
  }

  static bool _managed(String relative) {
    final path = relative.toLowerCase();
    return _showFiles.any((name) => name.toLowerCase() == path) ||
        (path.startsWith('scenes/') || path.startsWith('editor/generator/projects/')) && const {'.scex', '.gpj'}.contains(p.extension(path)) ||
        path.startsWith('fixtures/') && p.extension(path) == '.txt';
  }

  static String _path(ShowEnv show, String relative) {
    final path = p.normalize(show.path(relative));
    if (p.isAbsolute(relative) || p.split(relative).contains('..') || !_managed(relative) || !p.isWithin(show.root, path)) {
      throw ToolError('History contains a file outside the show.');
    }
    for (var target = path; !p.equals(target, show.root); target = p.dirname(target)) {
      if (FileSystemEntity.typeSync(target, followLinks: false) == FileSystemEntityType.link) throw ToolError('History cannot restore a linked file.');
    }
    return path;
  }

  Map<String, List<int>> _snapshot(ShowEnv show) {
    final files = <String, List<int>>{};
    void take(String rel) {
      final String path;
      try {
        path = _path(show, rel);
      } on ToolError {
        return;
      }
      if (fileBytes(path) case final bytes?) files[rel] = bytes;
    }

    for (final rel in _showFiles) {
      take(rel);
    }
    for (final rel in ['scenes', 'Editor/Generator/projects', 'fixtures']) {
      final dir = Directory(show.path(rel));
      if (FileSystemEntity.typeSync(dir.path, followLinks: false) != FileSystemEntityType.directory) continue;
      for (final file in dir.listSync(recursive: true, followLinks: false).whereType<File>().where(isShowInput)) {
        final path = p.relative(file.path, from: show.root).replaceAll(r'\', '/');
        if (_managed(path)) take(path);
      }
    }
    return files;
  }

  @override
  Object? before(ApiRoute route) {
    if (route.path.startsWith('/api/workspace/transfer/')) return null;
    if (route.queue == null && !_immediate.containsKey(route.path)) return null;
    final ShowEnv show;
    try {
      show = _canonical(_show());
    } on ToolError {
      return null;
    }
    final before = (show: show, files: _snapshot(show), nested: <String, List<int>?>{});
    _inFlight.add(before);
    return before;
  }

  @override
  void after(ApiRoute route, Object? token) {
    if (token is! _BeforeSave) return;
    _inFlight.remove(token);
    final show = token.show;
    final after = _snapshot(show);
    final changes = <FileEdit>[];
    for (final path in ({...token.files.keys, ...after.keys, ...token.nested.keys}.toList()..sort())) {
      final edit = FileEdit(path, token.nested.containsKey(path) ? token.nested[path] : token.files[path], after[path]);
      if (edit.changed) changes.add(edit);
    }
    if (changes.isEmpty) return;
    final hasVenue = changes.any((edit) => const ['3DView/fixtures.ini', 'Editor/2DView/fixtures.ini'].contains(edit.path)) && linkedVenue(show);
    _record(show, route.queue?.label ?? _immediate[route.path]!, changes, hasVenue: hasVenue);
    for (final outer in _inFlight.where((entry) => p.equals(entry.show.root, show.root))) {
      for (final edit in changes) {
        outer.nested[edit.path] = edit.after;
      }
    }
  }

  /// Live Aim can drain the pending queue after its own save. Capture its
  /// transaction first so the queued edits have their own independent entries.
  void checkpoint() {
    if (_inFlight.isEmpty) return;
    final token = _inFlight.last;
    final after = _snapshot(token.show);
    final changes = [
      for (final path in {...token.files.keys, ...after.keys}) FileEdit(path, token.files[path], after[path]),
    ];
    final written = changes.where((edit) => edit.changed).toList();
    if (written.isNotEmpty) _record(token.show, 'Live Aim', written);
    token.files
      ..clear()
      ..addAll(after);
  }

  /// Records an already-applied batch of relative [edits] against an explicit
  /// [target] show folder (for example an E3 transfer into a ShowXpress folder).
  void recordExternal(ShowEnv target, String action, List<FileEdit> edits) {
    final written = edits.where((edit) => edit.changed).toList();
    if (written.isEmpty) return;
    _record(_canonical(target), action, written);
  }

  void _record(ShowEnv show, String action, List<FileEdit> edits, {bool hasVenue = false}) {
    final at = show.now().toUtc();
    final seconds = at.microsecondsSinceEpoch.toString().padLeft(20, '0');
    final salt = [for (var i = 0; i < 8; i++) _random.nextInt(256).toRadixString(16).padLeft(2, '0')].join();
    final id = '$seconds-$salt';
    final folder = _folder(show)..createSync(recursive: true);
    final reason = hasVenue
        ? 'Restore linked positions from the venue layout.'
        : _canUndo(edits)
        ? ''
        : 'Use Show file to restore the fixture patch.';
    final entry = {
      'id': id,
      'at': at.toIso8601String(),
      'action': action,
      'reversible': reason.isEmpty,
      'reason': reason,
      'changes': [
        for (final edit in edits) {...edit.toJson(), 'beforeSha': fileDigest(edit.before), 'afterSha': fileDigest(edit.after)},
      ],
    };
    final path = p.join(folder.path, '$id.gz');
    writeBytesSafely(path, gzip.encode(utf8.encode(jsonEncode(entry))));
    try {
      _prune(folder, keep: path);
    } on FileSystemException catch (error) {
      // The save and its record are already committed. Retry pruning on the next save.
      stderr.writeln('Could not prune show change history: $error');
    }
  }

  Iterable<File> _records(Directory folder) => folder.listSync(followLinks: false).whereType<File>().where((file) {
    return p.extension(file.path) == '.gz' && _idPattern.hasMatch(p.basenameWithoutExtension(file.path));
  });

  /// Keep the newest records by count and compressed size. If the new record
  /// alone exceeds the size limit, it is kept as the only record.
  void _prune(Directory folder, {required String keep}) {
    final files = _records(folder).toList()..sort((a, b) => a.path.compareTo(b.path));
    final sizes = files.map((file) => file.lengthSync()).toList();
    var count = files.length;
    var bytes = sizes.fold(0, (sum, size) => sum + size);
    for (final (index, file) in files.indexed) {
      if (count <= _maxEntries && bytes <= _maxBytes) break;
      if (file.path == keep) continue;
      file.deleteSync();
      count--;
      bytes -= sizes[index];
    }
  }

  Json _read(File file) => jsonDecode(utf8.decode(gzip.decode(file.readAsBytesSync()))) as Json;

  Json list({String? file}) {
    final folder = _folder(_canonical(_show()));
    final entries = <Json>[];
    if (folder.existsSync()) {
      final files = _records(folder).toList()..sort((a, b) => b.path.compareTo(a.path));
      for (final record in files) {
        final entry = _read(record);
        final paths = entry.list('changes', (edit) => edit.str('path'));
        if (file != null && !paths.any((path) => path.toLowerCase() == file.toLowerCase())) continue;
        entries.add({
          'id': entry.str('id'),
          'at': entry.str('at'),
          'action': entry.str('action'),
          'reversible': entry.boolean('reversible'),
          'reason': entry.str('reason'),
          'files': paths,
        });
        if (entries.length == 50) break;
      }
    }
    return {'ok': true, 'entries': entries};
  }

  Json _entry(ShowEnv show, String id) {
    if (!_idPattern.hasMatch(id)) throw ToolError('Unknown change history entry.');
    final file = File(p.join(_folder(show).path, '$id.gz'));
    if (FileSystemEntity.typeSync(file.path, followLinks: false) != FileSystemEntityType.file) throw ToolError('Unknown change history entry.');
    return _read(file);
  }

  String? sceneCreator(String file) {
    for (final entry in list(file: file).list('entries', (entry) => entry)) {
      final saved = _entry(_canonical(_show()), entry.str('id'));
      for (final edit in saved.list('changes', FileEdit.fromJson)) {
        if (edit.path.toLowerCase() == file.toLowerCase() && edit.before == null && edit.after != null) return saved.str('action');
      }
    }
    return null;
  }

  Json file(String id, String relative) {
    final record = _entry(_canonical(_show()), id);
    final edit = record.list('changes', FileEdit.fromJson).where((edit) => edit.path == relative).firstOrNull;
    if (edit == null) throw ToolError('This file is not part of that save.');
    String? preview(List<int>? bytes) => bytes == null ? null : utf8.decode(bytes.take(100000).toList(), allowMalformed: true);
    return {
      'ok': true,
      'detail': edit.changedRange(),
      'beforeSha': fileDigest(edit.before),
      'afterSha': fileDigest(edit.after),
      'before': preview(edit.before),
      'after': preview(edit.after),
      'shortened': (edit.before?.length ?? 0) > 100000 || (edit.after?.length ?? 0) > 100000,
    };
  }

  bool _canUndo(Iterable<FileEdit> changes) => changes.every((edit) => _managed(edit.path) && edit.path.toLowerCase() != 'fixtures.ini');

  String undo(String id) {
    final show = _canonical(_show());
    show.requireSxClosed();
    final entry = _entry(show, id);
    if (!entry.boolean('reversible')) throw ToolError(entry.str('reason'));
    final reversed = entry.list('changes', FileEdit.fromJson).map((edit) => edit.reverse()).toList();
    if (!_canUndo(reversed)) throw ToolError('This save includes fixture patch changes. Use Show file to restore the patch.');
    final plan = [for (final edit in reversed) FileEdit(_path(show, edit.path), edit.before, edit.after)];
    if (plan.any((edit) => !edit.current)) throw ToolError('Files changed after this save. Reopen the current files before undoing.');
    applyFileEdits(plan);
    _record(show, 'Undo ${entry.str('action')}', reversed);
    return 'Restored ${reversed.length} files from before ${entry.str('action')}.';
  }
}
