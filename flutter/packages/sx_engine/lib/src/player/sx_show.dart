import 'dart:convert';
import 'dart:io';
import 'dart:math';

import 'package:crypto/crypto.dart';
import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';

import '../show/find_show.dart';
import '../show/show_env.dart';
import '../show/text_files.dart';
import 'player_files.dart';
import 'player_show.dart';
import 'player_source.dart';
import 'sx_show_rig.dart';

// An .sxshow file: everything the SX Player plays, read from the show's
// ShowXpress files in one go. The patch, the live board, and every scene and
// movement, kept as they are written (`player_source.dart`), so playing from
// it gives the frames playing from the files gives. It is built again when a
// file it was read from changes. ShowXpress's files are never written.
//
// Version 2 adds the rig (`sx_show_rig.dart`): fixtures with their own ids,
// profiles, groups, 2D and 3D places, the hung heads and the APC40 pages.
// The player doesn't use it yet. Version 3 adds each source file's bytes
// (gzip) and SHA-256, so the show file can be the master copy and write the
// ShowXpress files back (`sx_show_master.dart`).
//
// New in SX Studio, step 4 of moving off ShowXpress (phase A: the format, the
// import and playing from it).

/// The .sxshow layout this build writes and reads. A file with another is built again.
const sxShowVersion = 3;

final _showFileRx = RegExp(r'\.(scex|gpj)$', caseSensitive: false);
final _projectIdRx = RegExp(r'^[a-z0-9][a-z0-9_-]{7,63}$', caseSensitive: false);

/// Returns [raw] trimmed when it is a safe standalone project ID, else ''.
String sanitizeProjectId(String raw) {
  final id = raw.trim();
  return _projectIdRx.hasMatch(id) ? id : '';
}

/// Generates a random 32-character hex project ID for a standalone `.sxshow`.
String newProjectId() {
  final rng = Random.secure();
  final sb = StringBuffer();
  for (var i = 0; i < 16; i++) {
    sb.write(rng.nextInt(256).toRadixString(16).padLeft(2, '0'));
  }
  return sb.toString();
}

/// Where the .sxshow of the show at [root] is kept: in SX Studio's own
/// settings folder ([dir], else `settingsDir`), never in the show folder.
String sxShowPath(String root, {String? dir}) => p.join(dir ?? settingsDir, 'shows', '${p.basename(root)}.sxshow');

/// The file saying whether the SX Player plays from the .sxshow, in SX Studio's own settings folder.
File showFileSetting(String dir) => File(p.join(dir, 'show_file.json'));

/// True when the SX Player should play from the .sxshow: the default since
/// phase 2. Only a saved `"play": false` turns it off. A missing or damaged
/// setting file means on.
bool readPlayFromShowFile(String dir) {
  try {
    final f = showFileSetting(dir);
    if (!f.existsSync()) return true;
    final j = jsonDecode(f.readAsStringSync());
    return !(j is Map && j['play'] == false);
  } on Object {
    return true;
  }
}

/// Saves whether the SX Player plays from the .sxshow.
void writePlayFromShowFile(String dir, bool play) {
  final f = showFileSetting(dir);
  f.parent.createSync(recursive: true);
  File('${f.path}.tmp')
    ..writeAsStringSync(const JsonEncoder.withIndent('  ').convert({'play': play}))
    ..renameSync(f.path);
}

/// A scene or movement in an .sxshow: what it says, or why it can't be read.
class SxShowFile {
  const SxShowFile(this.rel, {this.scene, this.move, this.error});

  /// From the show folder, as found on disk (`scenes/RED.scex`).
  final String rel;
  final SceneSource? scene;
  final MoveSource? move;

  /// The player's message for a file that can't be played whatever the patch.
  final String? error;

  /// For an .sxshow file.
  Json toJson() => {'rel': rel, 'scene': ?scene?.toJson(), 'move': ?move?.toJson(), 'error': ?error};

  /// Reads what [toJson] wrote.
  factory SxShowFile.fromJson(Json j) => SxShowFile(
    j.str('rel'),
    scene: j.objOrNull('scene') == null ? null : SceneSource.fromJson(j.obj('scene')),
    move: j.objOrNull('move') == null ? null : MoveSource.fromJson(j.obj('move')),
    error: j.strOrNull('error'),
  );
}

/// A show read for the SX Player.
class SxShow {
  const SxShow({
    required this.root,
    required this.builtAt,
    required this.sources,
    required this.patch,
    required this.startBpm,
    required this.board,
    required this.files,
    this.rig = const SxRig(),
    this.hashes = const {},
    this.raw = const {},
    this.transferBase = const {},
    this.projectId = '',
  });

  /// The show folder it was read from.
  final String root;
  final DateTime builtAt;

  /// Each file it was read from (relative, `/`) and its time and size, or `-`
  /// for one that wasn't there. A change to any means it is out of date.
  final Map<String, String> sources;

  /// Fixture id to DMX address (1-based), from fixtures.ini.
  final Map<String, int> patch;

  /// The Auto Show's BPM, else 120.
  final double startBpm;
  final PlayerBoard board;

  /// Every scene and movement, by its path from the show folder in lower case.
  final Map<String, SxShowFile> files;

  /// Fixtures, profiles, groups, places and the APC40 pages.
  final SxRig rig;

  /// Each source file in the show folder (as [sources]) to the SHA-256 of
  /// its bytes, or `-` for one that wasn't there.
  final Map<String, String> hashes;

  /// Each source file that was there to its bytes, gzip then base64.
  final Map<String, String> raw;

  /// Hashes of source files at an accepted import, for later comparisons.
  final Map<String, String> transferBase;

  /// Stable standalone project identifier used to keep device-local preferences
  /// attached when a `.sxshow` file is moved or renamed. Empty for older files.
  final String projectId;

  /// The bytes [rel] had, or null when it wasn't there.
  List<int>? bytesOf(String rel) => switch (raw[rel]) {
    null => null,
    final b => gzip.decode(base64Decode(b)),
  };

  /// The same show at another folder: a master show file copied to another
  /// computer with its show.
  SxShow withRoot(String root) => SxShow(
    root: root,
    builtAt: builtAt,
    sources: sources,
    patch: patch,
    startBpm: startBpm,
    board: board,
    files: files,
    rig: rig,
    hashes: hashes,
    raw: raw,
    transferBase: transferBase,
    projectId: projectId,
  );

  /// The same show with other [sources] stamps.
  SxShow withSources(Map<String, String> sources) => SxShow(
    root: root,
    builtAt: builtAt,
    sources: sources,
    patch: patch,
    startBpm: startBpm,
    board: board,
    files: files,
    rig: rig,
    hashes: hashes,
    raw: raw,
    transferBase: transferBase,
    projectId: projectId,
  );

  /// The same show with a stable standalone [projectId].
  SxShow withProjectId(String projectId) => SxShow(
    root: root,
    builtAt: builtAt,
    sources: sources,
    patch: patch,
    startBpm: startBpm,
    board: board,
    files: files,
    rig: rig,
    hashes: hashes,
    raw: raw,
    transferBase: transferBase,
    projectId: sanitizeProjectId(projectId),
  );

  /// For the file.
  Json toJson() => {
    'format': 'sxshow',
    'version': sxShowVersion,
    'name': p.basename(root),
    'root': root,
    if (projectId.isNotEmpty) 'projectId': projectId,
    'builtAt': builtAt.toUtc().toIso8601String(),
    'sources': sources,
    'patch': patch,
    'startBpm': numJson(startBpm),
    'board': board.toJson(),
    'files': {for (final MapEntry(:key, :value) in files.entries) key: value.toJson()},
    'rig': rig.toJson(),
    'hashes': hashes,
    'raw': raw,
    if (transferBase.isNotEmpty) 'transferBase': transferBase,
    'report': {
      'buttons': board.buttons.length,
      'scenes': sceneCount,
      'movements': moveCount,
      'broken': broken,
      'fixtures': rig.fixtures.length,
      'models': rig.profiles.length,
      'groups': rig.groups.length,
      'notes': rig.notes,
    },
  };

  /// How many scenes and movements it holds that can be played.
  int get sceneCount => files.values.where((f) => f.scene != null).length;
  int get moveCount => files.values.where((f) => f.move != null).length;

  /// The scenes and movements that can't be played, from the show folder,
  /// A to Z so every computer says them in the same order.
  List<String> get broken => [
    for (final f in files.values)
      if (f.error != null) f.rel,
  ]..sort((a, b) => a.toLowerCase().compareTo(b.toLowerCase()));

  /// Reads what [toJson] wrote. Throws [FormatException] for anything else,
  /// including another [sxShowVersion].
  factory SxShow.fromJson(Json j) {
    if (j['format'] != 'sxshow' || j['version'] != sxShowVersion) throw FormatException('not an .sxshow version $sxShowVersion file');
    return SxShow(
      root: j.str('root'),
      builtAt: DateTime.parse(j.str('builtAt')),
      sources: {for (final MapEntry(:key, :value) in j.obj('sources').entries) key: '$value'},
      patch: {
        for (final MapEntry(:key, :value) in j.obj('patch').entries) key: value is int ? value : throw FormatException('patch "$key" should be a number'),
      },
      startBpm: numOfJson(j['startBpm']),
      board: PlayerBoard.fromJson(j.obj('board')),
      files: {
        for (final MapEntry(:key, :value) in j.obj('files').entries)
          key: value is Map<String, Object?> ? SxShowFile.fromJson(value) : throw FormatException('file "$key" should be an object'),
      },
      rig: SxRig.fromJson(j.obj('rig')),
      hashes: {for (final MapEntry(:key, :value) in j.obj('hashes').entries) key: '$value'},
      raw: {for (final MapEntry(:key, :value) in j.obj('raw').entries) key: '$value'},
      transferBase: {for (final MapEntry(:key, :value) in j.obj('transferBase').entries) key: '$value'},
      projectId: sanitizeProjectId(j.str('projectId')),
    );
  }

  /// Reads an .sxshow file.
  factory SxShow.read(String path) {
    final j = jsonDecode(readText(path));
    if (j is! Map<String, Object?>) throw const FormatException('not an .sxshow file');
    return SxShow.fromJson(j);
  }

  /// Writes it to [path] (through `writeTextSafely`).
  void write(String path) {
    Directory(p.dirname(path)).createSync(recursive: true);
    writeTextSafely(path, jsonEncode(toJson()), bom: false);
  }
}

/// Reads the show at [env] for the SX Player: fixtures.ini, live.ini, the
/// Auto Show's BPM, every scene and movement in `scenes` and
/// `Editor/Generator/projects`, and the rig ([importSxRig], with the APC40
/// pages from SX Studio's [settings] folder when given). Reads only. A file that can't be played is
/// kept with the player's message, as pressing it on the files would say.
/// Throws [PlayerError] when the show has no fixture list, as the player does.
SxShow importSxShow(ShowEnv env, {DateTime? now, String? settings}) {
  final root = env.root;
  final fixtures = env.path('fixtures.ini');
  if (!File(fixtures).existsSync()) throw PlayerError("The show's fixture list (fixtures.ini) was not found.");
  final patch = readPlayerPatch(fixtures);
  if (patch.isEmpty) throw PlayerError("No fixtures found in the show's fixtures.ini.");
  final board = boardOf(env);
  final rels = {
    ..._listed(root),
    for (final b in board.buttons)
      if (b.rel.isNotEmpty) b.rel,
  };
  const disk = DiskPlayerSource();
  final files = <String, SxShowFile>{};
  for (final rel in rels) {
    final path = '$root/$rel';
    final move = rel.toLowerCase().endsWith('.gpj');
    try {
      files[rel.toLowerCase()] = move ? SxShowFile(rel, move: disk.move(path)) : SxShowFile(rel, scene: disk.scene(path));
    } on PlayerError catch (e) {
      files[rel.toLowerCase()] = SxShowFile(rel, error: e.message);
    } on FileSystemException catch (e) {
      // as pressing it says (`PlayerCore.press`)
      files[rel.toLowerCase()] = SxShowFile(rel, error: e.message);
    }
  }
  final rig = importSxRig(env, settings: settings);
  final sources = _stamps(root, {...rels, ...sxRigProfileFiles(rig)}, settings);
  final hashes = <String, String>{}, raw = <String, String>{};
  for (final rel in sources.keys) {
    if (rel == _apc40Key) continue;
    final f = env.file(rel);
    if (!f.existsSync()) {
      hashes[rel] = '-';
      continue;
    }
    final bytes = f.readAsBytesSync();
    hashes[rel] = sha256.convert(bytes).toString();
    raw[rel] = base64Encode(gzip.encode(bytes));
  }
  return SxShow(
    root: root,
    builtAt: (now ?? DateTime.now()).toUtc(),
    sources: sources,
    patch: patch,
    startBpm: playerStartBpm(root),
    board: board,
    files: files,
    rig: rig,
    hashes: hashes,
    raw: raw,
  );
}

/// True when a file [show] was read from changed, went, or a new scene or
/// movement came, so it must be built again. Pass the [settings] folder
/// [importSxShow] was given, for the APC40 pages.
bool sxShowStale(SxShow show, ShowEnv env, {String? settings}) {
  if (show.root != env.root) return true;
  // what it was read from, and what is in the two folders now
  final now = _stamps(env.root, {..._listed(env.root), ...show.sources.keys.where((k) => k != _apc40Key)}, settings);
  if (now.length != show.sources.length) return true;
  for (final MapEntry(:key, :value) in now.entries) {
    if (show.sources[key] != value) return true;
  }
  return false;
}

/// The .sxshow at [path] for the show at [env], built again first when it is
/// missing, unreadable, from another version, or out of date.
SxShow ensureSxShow(ShowEnv env, String path, {String? settings}) {
  if (File(path).existsSync()) {
    try {
      final s = SxShow.read(path);
      if (!sxShowStale(s, env, settings: settings)) return s;
    } on FormatException {
      // built again below
    } on FileSystemException {
      // built again below
    }
  }
  final s = importSxShow(env, settings: settings)..write(path);
  return s;
}

/// Scenes and movements in the show's two folders, relative with `/`.
Set<String> sxListed(String root) => _listed(root);

/// The time and size of each of [rels] in the show at [root], and of the
/// files every show file reads, or `-` for one that isn't there.
Map<String, String> sxStamps(String root, Iterable<String> rels) => _stamps(root, rels.where((r) => r != _apc40Key), null);

/// True for the source key of SX Studio's apc40.json, which isn't a show file.
bool sxIsSettingsSource(String rel) => rel == _apc40Key;

/// Scenes and movements in the show's two folders, relative with `/`.
Set<String> _listed(String root) => {
  for (final dir in ['scenes', 'Editor/Generator/projects'])
    if (Directory(p.join(root, dir)).existsSync())
      for (final f in Directory(p.join(root, dir)).listSync(recursive: true).whereType<File>().where(isShowInput))
        if (_showFileRx.hasMatch(f.path)) p.relative(f.path, from: root).replaceAll(r'\', '/'),
};

/// The source key of SX Studio's apc40.json, which isn't in the show folder.
const _apc40Key = '@settings/apc40.json';

Map<String, String> _stamps(String root, Iterable<String> rels, String? settings) => {
  for (final rel in ['fixtures.ini', 'Live/live.ini', 'auto_show.json', ...sxRigFiles, ...rels]) rel: _stamp('$root/$rel'),
  if (settings != null) _apc40Key: _stamp(p.join(settings, 'apc40.json')),
};

String _stamp(String path) {
  final f = File(path);
  if (!f.existsSync()) return '-';
  final s = f.statSync();
  return '${s.modified.millisecondsSinceEpoch}:${s.size}';
}

/// Plays scenes and movements from an .sxshow. A path outside the show
/// folder, as the SX Player screen can send, comes from disk.
class SxShowSource implements PlayerSource {
  SxShowSource(this.show, String root) : _root = '${_slashes(root).toLowerCase()}/';

  final SxShow show;
  final String _root;
  static const _disk = DiskPlayerSource();

  static String _slashes(String s) => s.replaceAll(r'\', '/');

  /// Its entry, or null for a path outside the show folder.
  (SxShowFile?,)? _entry(String path) {
    final n = _slashes(path).toLowerCase();
    if (!n.startsWith(_root)) return null;
    return (show.files[n.substring(_root.length)],);
  }

  SxShowFile _found(SxShowFile? f, String path) {
    if (f == null) throw PlayerError("Could not find file '$path'.");
    if (f.error case final e?) throw PlayerError(e);
    return f;
  }

  @override
  DateTime stamp(String path) => switch (_entry(path)) {
    null => _disk.stamp(path),
    (null,) => throw PlayerError("Could not find file '$path'."),
    _ => show.builtAt,
  };

  @override
  SceneSource scene(String path) => switch (_entry(path)) {
    null => _disk.scene(path),
    (final f,) => _found(f, path).scene ?? (throw PlayerError("'$path' is a movement, not a scene")),
  };

  @override
  MoveSource move(String path) => switch (_entry(path)) {
    null => _disk.move(path),
    (final f,) => _found(f, path).move ?? (throw PlayerError("'$path' is a scene, not a movement")),
  };
}
