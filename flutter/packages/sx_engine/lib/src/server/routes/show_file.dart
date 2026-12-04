import 'dart:convert';
import 'dart:io';

import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';

import '../../player/player_files.dart' show PlayerError;
import '../../player/player_links.dart';
import '../../player/sx_show.dart';
import '../../player/sx_show_master.dart';
import '../../show/file_edits.dart';
import '../../show/show_env.dart';
import '../../show/text_files.dart';
import '../api.dart';
import '../engine.dart';

/// Settings > Show file: whether the SX Player plays from SX Studio's own
/// show file (an .sxshow) instead of the show's ShowXpress files, and making
/// that file. On by default since phase 2. Phase C adds the master copy: the
/// show file in the show folder, which SX Studio's saves go into
/// ([ShowMaster]) and which asks which copy wins when a ShowXpress file
/// changed outside SX Studio. New in the Flutter app (step 4 of moving off
/// ShowXpress). Laptop only, like DMX output.
void registerShowFileRoutes(Engine e) {
  final dir = e.settingsFolder;
  final master = ShowMaster(e.show, settings: dir);
  e.saveWatchers.add(master);

  File record(String root) => File(p.join(dir, 'show-restore', '${fileEditRevision(root, const [])}.json'));

  ShowFileInfo info({String message = ''}) {
    final env = e.show();
    final masterPath = sxMasterPath(env.root);
    final m = master.read(env);
    final SxShow? mine;
    if (m != null) {
      mine = m;
    } else {
      final path = sxShowPath(env.root, dir: dir);
      SxShow? show;
      try {
        if (File(path).existsSync()) show = SxShow.read(path);
      } on FormatException {
        show = null; // another version, or damaged: made again on the next start
      } on FileSystemException {
        show = null;
      }
      mine = show != null && show.root == env.root ? show : null;
    }
    final pending = m == null ? const <SxChange>[] : sxOutsideChanges(m, env);
    return ShowFileInfo(
      play: readPlayFromShowFile(dir),
      built: mine?.builtAt.toUtc().toIso8601String() ?? '',
      stale: m != null ? pending.isNotEmpty : (mine == null || sxShowStale(mine, env, settings: dir)),
      buttons: mine?.board.buttons.length ?? 0,
      scenes: mine?.sceneCount ?? 0,
      movements: mine?.moveCount ?? 0,
      broken: mine?.broken ?? const [],
      fixtures: mine?.rig.fixtures.length ?? 0,
      models: mine?.rig.profiles.length ?? 0,
      groups: mine?.rig.groups.length ?? 0,
      notes: mine?.rig.notes ?? const [],
      running: e.find<PlayerControl>()?.running ?? false,
      master: m != null,
      masterPath: masterPath,
      pending: [for (final c in pending) ShowFileChange(c.rel, c.kind.name)],
      message: message,
      canUndoRestore: record(p.normalize(p.absolute(env.root))).existsSync(),
    );
  }

  SxShow made(SxShow Function() make) {
    try {
      return make();
    } on PlayerError catch (err) {
      throw ToolError(err.message);
    } on FileSystemException catch (err) {
      throw ToolError('Could not make the show file: ${err.message}');
    }
  }

  e.api.get('/api/show-file', (req) => info(), phone: false);

  e.api.post('/api/show-file/save', (req) {
    final play = req.body['play'];
    if (play is! bool) throw ToolError('Nothing to save.');
    writePlayFromShowFile(dir, play);
    final running = e.find<PlayerControl>()?.running ?? false;
    final when = running ? ' It applies the next time the SX Player starts.' : '';
    return info(message: play ? 'Saved. The SX Player plays from the show file.$when' : "Saved. The SX Player plays from the show's ShowXpress files.$when");
  }, phone: false);

  e.api.post('/api/show-file/build', (req) {
    final env = e.show();
    if (master.read(env) != null) {
      throw ToolError('The show file is the master copy, so it is not made again from the ShowXpress files. Use Keep or Put back below.');
    }
    made(() => importSxShow(env, settings: dir)..write(sxShowPath(env.root, dir: dir)));
    return info(message: 'Made the show file from the ShowXpress files.');
  }, phone: false);

  e.api.post('/api/show-file/master', (req) {
    final on = req.body['on'];
    if (on is! bool) throw ToolError('Nothing to save.');
    final env = e.show();
    final path = sxMasterPath(env.root);
    if (on) {
      if (master.read(env) != null) return info(message: 'The show file is already the master copy.');
      master.write(env, made(() => importSxShow(env, settings: dir)));
      return info(
        message:
            "The show file is now the master copy, in the show folder. SX Studio's saves go into it and into the ShowXpress files. "
            'A change made in ShowXpress waits here until you keep it or put the show copy back.',
      );
    }
    if (!File(path).existsSync()) return info(message: 'The show file is not the master copy.');
    try {
      File(path).deleteSync();
    } on FileSystemException catch (err) {
      throw ToolError('Could not take the show file out of the show folder: ${err.message}');
    }
    master.forget();
    return info(message: 'Stopped. The ShowXpress files are the show again, and the show file follows them.');
  }, phone: false);

  e.api.post('/api/show-file/keep', (req) {
    final env = e.show();
    final m = master.read(env);
    if (m == null) throw ToolError('The show file is not the master copy.');
    final n = sxOutsideChanges(m, env).length;
    if (n == 0) return info(message: 'Nothing changed outside SX Studio.');
    master.write(env, made(() => sxCapture(env, m, settings: dir)));
    return info(message: 'Kept ${_files(n)} as ShowXpress has ${n == 1 ? 'it' : 'them'}. The show file has the changes now.');
  }, phone: false);

  ({String root, List<FileEdit> edits}) restorePlan({required bool undo}) {
    final env = e.show();
    final root = p.normalize(p.absolute(env.root));
    final edits = <FileEdit>[];
    if (undo) {
      final journal = record(root);
      if (!journal.existsSync()) return (root: root, edits: edits);
      final stored = jsonDecode(readText(journal.path)) as Json;
      if (stored['show'] != root) throw ToolError('This restore record belongs to a different show.');
      for (final previous in stored.list('files', FileEdit.fromJson)) {
        if (!p.isWithin(root, previous.path)) throw ToolError('The restore record has an invalid file.');
        if (previous.current) continue;
        final edit = previous.reverse();
        if (!edit.current) throw ToolError('${p.basename(edit.path)} changed since the restore. Review it before undoing.');
        edits.add(edit);
      }
      return (root: root, edits: edits);
    }
    final m = master.read(env);
    if (m == null) throw ToolError('The show file is not the master copy.');
    for (final c in sxOutsideChanges(m, env)) {
      final path = p.normalize(p.join(root, c.rel));
      final bytes = m.bytesOf(c.rel);
      if (!p.isWithin(root, path) || p.equals(path, p.join(root, 'param.ini')) || bytes == null || c.kind == SxChangeKind.added) continue;
      edits.add(FileEdit(path, fileBytes(path), bytes));
    }
    return (root: root, edits: edits);
  }

  String relative(String root, FileEdit e) => p.relative(e.path, from: root).replaceAll(r'\', '/');
  for (final undo in [false, true]) {
    final path = '/api/show-file/${undo ? 'undo-restore' : 'put-back'}';
    e.api.get('$path/preview', (_) {
      final plan = restorePlan(undo: undo);
      return {
        'ok': true,
        'show': plan.root,
        'revision': fileEditRevision(plan.root, plan.edits),
        'files': [
          for (final edit in plan.edits)
            ShowFileChange(
              relative(plan.root, edit),
              edit.before == null
                  ? 'gone'
                  : edit.after == null
                  ? 'added'
                  : 'changed',
              detail: edit.changedRange(),
            ).toJson(),
        ],
      };
    }, phone: false);
    e.api.post(path, (req) {
      e.show().requireSxClosed();
      final plan = restorePlan(undo: undo);
      if (req.body['revision'] != fileEditRevision(plan.root, plan.edits)) throw ToolError('The restore preview changed. Review the files again.');
      final names = req.body.strList('files').toSet();
      final edits = plan.edits.where((edit) => names.contains(relative(plan.root, edit))).toList();
      if (edits.length != names.length || edits.isEmpty) throw ToolError('Choose the files to restore.');
      if (undo && edits.length != plan.edits.length) throw ToolError('Undo applies to every file in this restore.');
      if (edits.any((edit) => p.equals(edit.path, p.join(plan.root, 'fixtures.ini'))) && req.body['patch'] != true) {
        throw ToolError('Confirm the fixture patch separately before writing it.');
      }
      final journal = record(plan.root);
      if (p.isWithin(plan.root, p.absolute(journal.path))) throw ToolError('The restore record needs a settings folder outside the show.');
      if (!undo && journal.existsSync()) {
        final previous = jsonDecode(readText(journal.path)) as Json;
        final priorEdits = previous.list('files', FileEdit.fromJson);
        if (previous['finished'] != true && priorEdits.any((edit) => !edit.current) && priorEdits.any((edit) => !edit.reverse().current)) {
          throw ToolError('Review and undo the interrupted restore before starting another one.');
        }
      }
      final entry = {'show': plan.root, 'at': DateTime.now().toUtc().toIso8601String(), 'files': edits};
      void saveRecord(bool finished) {
        journal.parent.createSync(recursive: true);
        writeTextSafely(journal.path, jsonEncode({...entry, 'finished': finished}), bom: false);
      }

      applyFileEdits(edits, record: undo ? null : () => saveRecord(false));
      if (undo) {
        journal.deleteSync();
      } else {
        saveRecord(true);
      }
      return info(
        message:
            '${undo ? 'Undid the restore of' : 'Put the show file copy back into'} ${_files(edits.length)}. ${edits.map((edit) => relative(plan.root, edit)).join(', ')}',
      );
    }, phone: false);
  }
}

String _files(int n) => n == 1 ? '1 file' : '$n files';

/// Phase C: while the show folder holds the master show file, takes what
/// each save in SX Studio changed into it, straight after the save. A file
/// changed any other way (in ShowXpress) is left for Settings > Show file to
/// keep or put back. Sees every POST but the ones that only play or press.
class ShowMaster implements SaveWatcher {
  ShowMaster(this._show, {required this.settings});

  final ShowEnv Function() _show;

  /// SX Studio's settings folder, for the APC40 pages.
  final String settings;

  // the master as last read or written, and the file's time and size then
  String? _path, _stamp;
  SxShow? _master;

  /// POSTs that only play, press or look, many times a second: never a show file save.
  static const _skip = {
    '/api/live/out',
    '/api/lab/cmd',
    '/api/lab/snap',
    '/api/lab/handat',
    '/api/remote/press',
    '/api/auto/cmd',
    '/api/music/record',
    '/api/queue/seen',
    '/api/dmx-output/check',
    '/api/dmx-output/find',
  };

  static bool _skips(String path) {
    final p = path.toLowerCase();
    return _skip.contains(p) || p.startsWith('/api/show-file/') || p.startsWith('/api/compare/') || p.startsWith('/api/viz/');
  }

  static String? _stampOf(String path) {
    final f = File(path);
    if (!f.existsSync()) return null;
    final s = f.statSync();
    return '${s.modified.millisecondsSinceEpoch}:${s.size}';
  }

  /// The master show file of the show at [env], or null when there is none
  /// or it can't be read. Read again only when the file changed (Google
  /// Drive brought one from the Mac, say).
  SxShow? read(ShowEnv env) {
    final path = sxMasterPath(env.root);
    final stamp = _stampOf(path);
    if (stamp == null) {
      forget();
      return null;
    }
    if (path == _path && stamp == _stamp) return _master;
    try {
      _master = readSxMaster(env);
    } on FormatException {
      _master = null;
    } on FileSystemException {
      _master = null;
    }
    _path = path;
    _stamp = stamp;
    return _master;
  }

  /// Writes [show] as the master show file of the show at [env].
  void write(ShowEnv env, SxShow show) {
    final path = sxMasterPath(env.root);
    show.write(path);
    _path = path;
    _stamp = _stampOf(path);
    _master = show;
  }

  /// Forgets the master read last, after it was taken out.
  void forget() {
    _path = _stamp = null;
    _master = null;
  }

  @override
  Object? before(ApiRoute route) {
    if (_skips(route.path)) return null;
    final env = _show();
    final m = read(env);
    if (m == null) return null;
    final rels = {...sxListed(env.root), ...m.sources.keys.where((k) => !sxIsSettingsSource(k))};
    return (env: env, stamps: sxStamps(env.root, rels));
  }

  @override
  void after(ApiRoute route, Object? token) {
    if (token is! ({ShowEnv env, Map<String, String> stamps})) return;
    final env = token.env;
    final m = read(env);
    if (m == null) return;
    final rels = {...sxListed(env.root), ...token.stamps.keys};
    final now = sxStamps(env.root, rels);
    final changed = {
      for (final MapEntry(:key, :value) in now.entries)
        if (token.stamps[key] != value) key,
    };
    // the APC40 pages are in SX Studio's settings folder: always taken in, never asked about
    final apc = m.sources.entries.where((x) => sxIsSettingsSource(x.key)).firstOrNull;
    final apcNow = File('$settings/apc40.json');
    final apcMoved = apc != null && apc.value != (apcNow.existsSync() ? '${apcNow.statSync().modified.millisecondsSinceEpoch}:${apcNow.lengthSync()}' : '-');
    if (changed.isEmpty && !apcMoved) return;
    try {
      write(env, sxCapture(env, m, take: changed, settings: settings));
    } on PlayerError catch (err) {
      stderr.writeln('the master show file was not made again after ${route.path}: ${err.message}');
    }
  }
}
