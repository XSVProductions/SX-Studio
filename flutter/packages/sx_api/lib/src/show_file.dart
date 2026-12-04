import 'client.dart';
import 'json.dart';

/// What `/api/show-file` answers: whether the SX Player plays from SX
/// Studio's own show file (an .sxshow) instead of the show's ShowXpress
/// files, and how that file stands. New in the Flutter app. Laptop only.
class ShowFileInfo {
  const ShowFileInfo({
    required this.play,
    this.built = '',
    this.stale = false,
    this.buttons = 0,
    this.scenes = 0,
    this.movements = 0,
    this.broken = const [],
    this.fixtures = 0,
    this.models = 0,
    this.groups = 0,
    this.notes = const [],
    this.running = false,
    this.master = false,
    this.masterPath = '',
    this.pending = const [],
    this.message = '',
    this.canUndoRestore = false,
  });

  factory ShowFileInfo.fromJson(Json j) => ShowFileInfo(
    play: j.boolean('play'),
    built: j.str('built'),
    stale: j.boolean('stale'),
    buttons: j.integer('buttons'),
    scenes: j.integer('scenes'),
    movements: j.integer('movements'),
    broken: j.strList('broken'),
    fixtures: j.integer('fixtures'),
    models: j.integer('models'),
    groups: j.integer('groups'),
    notes: j.strList('notes'),
    running: j.boolean('running'),
    master: j.boolean('master'),
    masterPath: j.str('masterPath'),
    pending: j.list('pending', ShowFileChange.fromJson),
    message: j.str('message'),
    canUndoRestore: j.boolean('canUndoRestore'),
  );

  /// The SX Player plays from the show file.
  final bool play;

  /// When the show file was last made (UTC, ISO 8601), or empty when there is none.
  final String built;

  /// A ShowXpress file changed since. It is made again when the player starts.
  final bool stale;

  /// Live buttons, scenes and movements in it.
  final int buttons, scenes, movements;

  /// Scenes and movements that can't be played, from the show folder.
  final List<String> broken;

  /// Fixtures, fixture models with a profile, and groups in it.
  final int fixtures, models, groups;

  /// What is missing or odd in the rig part (a model without a profile, two
  /// fixtures with the same id).
  final List<String> notes;

  /// The SX Player is running.
  final bool running;

  /// The show file in the show folder is the master copy of the show (phase C).
  final bool master;

  /// Where that master copy is, or would be.
  final String masterPath;

  /// Master copy only: ShowXpress files changed outside SX Studio, waiting
  /// to be kept or put back.
  final List<ShowFileChange> pending;

  /// What the last action did, for the screen.
  final String message;
  final bool canUndoRestore;

  Json toJson() => {
    'ok': true,
    'play': play,
    'built': built,
    'stale': stale,
    'buttons': buttons,
    'scenes': scenes,
    'movements': movements,
    'broken': broken,
    'fixtures': fixtures,
    'models': models,
    'groups': groups,
    'notes': notes,
    'running': running,
    'master': master,
    'masterPath': masterPath,
    'pending': [for (final c in pending) c.toJson()],
    'message': message,
    'canUndoRestore': canUndoRestore,
  };
}

/// A ShowXpress file that differs from the master show file's copy of it.
class ShowFileChange {
  const ShowFileChange(this.rel, this.kind, {this.detail = ''});

  factory ShowFileChange.fromJson(Json j) => ShowFileChange(j.str('rel'), j.str('kind'), detail: j.str('detail'));

  /// The file, relative to the show folder with `/`.
  final String rel;

  /// `changed`, `added` (the show file has no copy) or `gone` (deleted from the show folder).
  final String kind;
  final String detail;

  Json toJson() => {'rel': rel, 'kind': kind, if (detail.isNotEmpty) 'detail': detail};
}

/// The exact show and changed files available to restore or undo.
class ShowFileRestorePreview {
  const ShowFileRestorePreview(this.show, this.revision, this.files);

  factory ShowFileRestorePreview.fromJson(Json j) => ShowFileRestorePreview(j.str('show'), j.str('revision'), j.list('files', ShowFileChange.fromJson));

  final String show, revision;
  final List<ShowFileChange> files;
}

extension ShowFileApi on SxClient {
  Future<ShowFileInfo> showFile() => get('/api/show-file', ShowFileInfo.fromJson);

  /// Turns playing from the show file on or off. It applies the next time the SX Player starts.
  Future<ShowFileInfo> showFileSave(bool play) => post('/api/show-file/save', {'play': play}, ShowFileInfo.fromJson);

  /// Makes the show file again from the ShowXpress files now.
  Future<ShowFileInfo> showFileBuild() => post('/api/show-file/build', const <String, Object?>{}, ShowFileInfo.fromJson);

  /// Makes the show file in the show folder the master copy of the show, or stops that.
  Future<ShowFileInfo> showFileMaster(bool on) => post('/api/show-file/master', {'on': on}, ShowFileInfo.fromJson);

  /// Master copy: takes every change made outside SX Studio into the show file.
  Future<ShowFileInfo> showFileKeep() => post('/api/show-file/keep', const <String, Object?>{}, ShowFileInfo.fromJson);

  /// Lists the files and binds the user's review to their current revisions.
  Future<ShowFileRestorePreview> showFileRestorePreview({bool undo = false}) =>
      get('/api/show-file/${undo ? 'undo-restore' : 'put-back'}/preview', ShowFileRestorePreview.fromJson);

  /// Restores the selected files of a reviewed plan.
  Future<ShowFileInfo> showFilePutBack(String revision, List<String> files, {required bool patch, bool undo = false}) =>
      post('/api/show-file/${undo ? 'undo-restore' : 'put-back'}', {'revision': revision, 'files': files, 'patch': patch}, ShowFileInfo.fromJson);
}
