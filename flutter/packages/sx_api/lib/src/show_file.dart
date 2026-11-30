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
    this.message = '',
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
    message: j.str('message'),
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

  /// What the last action did, for the screen.
  final String message;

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
    'message': message,
  };
}

extension ShowFileApi on SxClient {
  Future<ShowFileInfo> showFile() => get('/api/show-file', ShowFileInfo.fromJson);

  /// Turns playing from the show file on or off. It applies the next time the SX Player starts.
  Future<ShowFileInfo> showFileSave(bool play) => post('/api/show-file/save', {'play': play}, ShowFileInfo.fromJson);

  /// Makes the show file again from the ShowXpress files now.
  Future<ShowFileInfo> showFileBuild() => post('/api/show-file/build', const <String, Object?>{}, ShowFileInfo.fromJson);
}
