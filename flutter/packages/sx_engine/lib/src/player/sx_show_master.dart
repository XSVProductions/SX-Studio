import 'dart:io';

import 'package:crypto/crypto.dart';
import 'package:path/path.dart' as p;

import '../show/show_env.dart';
import '../show/text_files.dart';
import 'sx_show.dart';

// THE SHOW FILE AS THE MASTER COPY (phase C of the show file plan).
//
// When the show folder holds `<show>.sxshow`, SX Studio's copy of the show is
// the master. It holds every file it was made from, byte for byte, so:
//
// - a save in SX Studio still writes the ShowXpress files (through the same
//   tools as always), and the engine takes what the save changed into the
//   show file straight after (`ShowMaster` in the show file routes). So the
//   ShowXpress files stay current and ShowXpress keeps working as a fallback.
// - a change made anywhere else (in ShowXpress itself) is not taken in by
//   itself. The SX Player keeps playing the show file's copy, and Settings >
//   Show file asks which copy wins: keep the change, or put the show file's
//   copy back into the ShowXpress files.
//
// The file lives in the show folder, so it goes to Google Drive and the Mac
// with the show. Taking the file out turns this off again.
//
// New in SX Studio.

/// The master show file of the show at [root]. Master mode is on while it is there.
String sxMasterPath(String root) => p.join(root, '${p.basename(root)}.sxshow');

/// A ShowXpress file that differs from the show file's copy of it.
typedef SxChange = ({String rel, SxChangeKind kind});

/// How a file differs from the show file's copy.
enum SxChangeKind {
  /// Its bytes changed.
  changed,

  /// The show file has no copy: a new scene or movement.
  added,

  /// It was in the show file and isn't in the show folder any more.
  gone,
}

String _hashOf(File f) => f.existsSync() ? sha256.convert(f.readAsBytesSync()).toString() : '-';

/// The files of the show at [env] whose bytes differ from [master]'s copy.
/// A file whose time changed but whose bytes didn't (a copy from Google
/// Drive, or ShowXpress writing the same thing again) is not a change.
List<SxChange> sxOutsideChanges(SxShow master, ShowEnv env) {
  final rels = {...sxListed(env.root), ...master.sources.keys.where((k) => !sxIsSettingsSource(k))};
  final now = sxStamps(env.root, rels);
  final out = <SxChange>[];
  for (final MapEntry(key: rel, value: stamp) in now.entries) {
    if (master.sources[rel] == stamp) continue;
    final had = master.hashes[rel] ?? '-', has = _hashOf(File('${env.root}/$rel'));
    if (had == has) continue;
    out.add((rel: rel, kind: had == '-' ? SxChangeKind.added : (has == '-' ? SxChangeKind.gone : SxChangeKind.changed)));
  }
  out.sort((a, b) => a.rel.toLowerCase().compareTo(b.rel.toLowerCase()));
  return out;
}

/// Makes the master show file again from the show folder at [env], taking
/// in the files in [take] (all of them when null) and keeping [master]'s
/// copy of every other file that changed outside SX Studio, so those still
/// wait for a choice. Reads only; the caller writes the result.
SxShow sxCapture(ShowEnv env, SxShow? master, {Set<String>? take, String? settings, DateTime? now}) {
  final keep = master == null ? const <SxChange>[] : sxOutsideChanges(master, env).where((c) => take != null && !take.contains(c.rel)).toList();
  if (keep.isEmpty) return importSxShow(env, settings: settings, now: now);

  // The show as it would be with the kept files as the show file has them:
  // made from a copy of the folder, then put back at the real folder.
  final tmp = Directory.systemTemp.createTempSync('sx_master_');
  try {
    final kept = {for (final c in keep) c.rel};
    final rels = {...sxListed(env.root), ...master!.sources.keys.where((k) => !sxIsSettingsSource(k)), ..._profiles(env.root)};
    for (final rel in rels) {
      final List<int>? bytes;
      if (kept.contains(rel)) {
        bytes = master.bytesOf(rel);
      } else {
        final f = File('${env.root}/$rel');
        bytes = f.existsSync() ? f.readAsBytesSync() : null;
      }
      if (bytes == null) continue;
      final out = File(p.join(tmp.path, rel))..parent.createSync(recursive: true);
      out.writeAsBytesSync(bytes);
    }
    final made = importSxShow(ShowEnv(tmp.path), settings: settings, now: now);
    final disk = sxStamps(env.root, made.sources.keys);
    final fixed = SxShow(
      root: env.root,
      builtAt: made.builtAt,
      sources: {
        for (final MapEntry(:key, :value) in made.sources.entries)
          key: sxIsSettingsSource(key) ? value : (kept.contains(key) ? (master.sources[key] ?? '-') : (disk[key] ?? '-')),
      },
      patch: made.patch,
      startBpm: made.startBpm,
      board: made.board,
      files: {for (final MapEntry(:key, :value) in made.files.entries) key: _outOf(value, tmp.path, env.root)},
      rig: made.rig,
      hashes: made.hashes,
      raw: made.raw,
    );
    return fixed;
  } finally {
    try {
      tmp.deleteSync(recursive: true);
    } on FileSystemException {
      // a temp folder left behind is harmless
    }
  }
}

/// Every fixture profile in the show folder, relative with `/`.
Iterable<String> _profiles(String root) {
  final d = Directory(p.join(root, 'fixtures'));
  if (!d.existsSync()) return const [];
  return [
    for (final f in d.listSync().whereType<File>().where(isShowInput))
      if (f.path.toLowerCase().endsWith('.txt')) 'fixtures/${p.basename(f.path)}',
  ];
}

/// [f] with the temp folder's path in its message changed back to the show's.
SxShowFile _outOf(SxShowFile f, String tmp, String root) {
  final e = f.error;
  if (e == null) return f;
  final fixed = e.replaceAll(tmp, root).replaceAll(tmp.replaceAll(r'\', '/'), root.replaceAll(r'\', '/'));
  return SxShowFile(f.rel, scene: f.scene, move: f.move, error: fixed);
}

/// What [sxPutBack] did.
typedef SxPutBack = ({SxShow show, List<String> restored, List<String> kept});

/// Writes the show file's copy of every file that changed or went outside SX
/// Studio back into the show folder, byte for byte. New files made outside
/// it (a scene made in ShowXpress) are kept and taken in: the show file has
/// nothing to put back for them. ShowXpress must be closed. The caller
/// writes the returned show file.
SxPutBack sxPutBack(ShowEnv env, SxShow master, {String? settings}) {
  env.requireSxClosed();
  final restored = <String>[], kept = <String>[];
  for (final c in sxOutsideChanges(master, env)) {
    final bytes = master.bytesOf(c.rel);
    if (c.kind == SxChangeKind.added || bytes == null) {
      kept.add(c.rel);
      continue;
    }
    final path = '${env.root}/${c.rel}';
    File(path).parent.createSync(recursive: true);
    writeBytesSafely(path, bytes);
    restored.add(c.rel);
  }
  return (show: sxCapture(env, master, settings: settings), restored: restored, kept: kept);
}

/// Reads the master show file of the show at [env], at that folder. Null
/// when there is none. Throws [FormatException] or [FileSystemException]
/// when it can't be read.
SxShow? readSxMaster(ShowEnv env) {
  final path = sxMasterPath(env.root);
  if (!File(path).existsSync()) return null;
  return SxShow.read(path).withRoot(env.root);
}
