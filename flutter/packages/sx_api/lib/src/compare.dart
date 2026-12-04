import 'client.dart';
import 'json.dart';

/// One live button the output comparison can test.
class CompareButton {
  const CompareButton({required this.title, this.page = '', this.kind = ''});

  factory CompareButton.fromJson(Json j) => CompareButton(title: j.str('title'), page: j.str('page'), kind: j.str('kind'));

  final String title;

  /// The live page it is on.
  final String page;

  /// 'scene', 'movement', 'beat' (steps on the beat, so it needs music to
  /// compare fairly) or '' (no file the SX Player can play).
  final String kind;

  Json toJson() => {'title': title, 'page': page, 'kind': kind};
}

/// What came out of comparing one button.
class CompareResult {
  const CompareResult({required this.title, required this.verdict, this.channels = 0, this.note = '', this.report = ''});

  factory CompareResult.fromJson(Json j) =>
      CompareResult(title: j.str('title'), verdict: j.str('verdict'), channels: j.integer('channels'), note: j.str('note'), report: j.str('report'));

  final String title;

  /// MATCH, DIFFERENT or NOT COMPARED.
  final String verdict;

  /// How many DMX channels came out differently.
  final int channels;

  /// Why the result can't be trusted, or why nothing was compared.
  final String note;

  /// The whole result as text, channel by channel.
  final String report;

  Json toJson() => {'title': title, 'verdict': verdict, 'channels': channels, 'note': note, 'report': report};
}

/// The output comparison: does the SX Player send what ShowXpress sends?
/// SX Studio presses each button in ShowXpress, records its Art-Net, then
/// plays the same button on the SX Player and compares them channel by
/// channel.
class CompareInfo {
  const CompareInfo({
    this.sxOpen = false,
    this.artNetOn = false,
    this.artNetChanged = false,
    this.running = false,
    this.now = '',
    this.stage = '',
    this.done = 0,
    this.total = 0,
    this.error = '',
    this.secs = 20,
    this.buttons = const [],
    this.results = const [],
    this.when = '',
    this.folder = '',
  });

  factory CompareInfo.fromJson(Json j) => CompareInfo(
    sxOpen: j.boolean('sxOpen'),
    artNetOn: j.boolean('artNetOn'),
    artNetChanged: j.boolean('artNetChanged'),
    running: j.boolean('running'),
    now: j.str('now'),
    stage: j.str('stage'),
    done: j.integer('done'),
    total: j.integer('total'),
    error: j.str('error'),
    secs: j.integer('secs'),
    buttons: j.list('buttons', CompareButton.fromJson),
    results: j.list('results', CompareResult.fromJson),
    when: j.str('when'),
    folder: j.str('folder'),
  );

  /// ShowXpress is running.
  final bool sxOpen;

  /// ShowXpress is set to send Art-Net to this computer.
  final bool artNetOn;

  /// SX Studio turned that on, and can put ShowXpress's files back as they were.
  final bool artNetChanged;

  /// A comparison is going on now: [now] is the button, [done] of [total].
  final bool running;
  final String now;

  /// What it is doing before the first button (opening ShowXpress), '' once recording.
  final String stage;
  final int done, total;

  /// Why the last comparison stopped early, '' when it didn't.
  final String error;

  /// How long each button is recorded, in seconds.
  final int secs;

  /// The live buttons, in board order.
  final List<CompareButton> buttons;

  /// The last comparison's results, in the order they were tested.
  final List<CompareResult> results;

  /// When the last comparison started ('' before the first), and the folder
  /// its recordings and report are in.
  final String when, folder;

  Json toJson() => {
    'ok': true,
    'sxOpen': sxOpen,
    'artNetOn': artNetOn,
    'artNetChanged': artNetChanged,
    'running': running,
    'now': now,
    'stage': stage,
    'done': done,
    'total': total,
    'error': error,
    'secs': secs,
    'buttons': [for (final b in buttons) b.toJson()],
    'results': [for (final r in results) r.toJson()],
    'when': when,
    'folder': folder,
  };
}

/// The parts of the ShowXpress files that an Art-Net operation will change.
class CompareArtNetPreview {
  const CompareArtNetPreview(this.revision, this.files);

  factory CompareArtNetPreview.fromJson(Json j) => CompareArtNetPreview(
    j.str('revision'),
    j.list('files', (f) => (path: f.str('path'), changed: f.boolean('changed'), before: f.strList('before'), after: f.strList('after'))),
  );

  final String revision;
  final List<({String path, bool changed, List<String> before, List<String> after})> files;
}

extension CompareApi on SxClient {
  Future<CompareInfo> compareInfo() => get('/api/compare', CompareInfo.fromJson);

  /// Sets ShowXpress up to send Art-Net to this computer ([on]), or puts its
  /// files back as they were. Queued while ShowXpress is open, like a save.
  /// The report is in [ToolResult.out].
  Future<ToolResult> compareArtNet(bool on, String revision) => run('/api/compare/artnet', {'on': on, 'revision': revision});

  /// Previews both protected files before applying any changes.
  Future<CompareArtNetPreview> compareArtNetPreview(bool on) => get('/api/compare/artnet/preview', CompareArtNetPreview.fromJson, query: {'on': '$on'});

  /// Starts comparing [titles], each recorded for [secs] seconds.
  Future<CompareInfo> compareStart(List<String> titles, {int secs = 20}) => post('/api/compare/start', {'titles': titles, 'secs': secs}, CompareInfo.fromJson);

  /// Stops after the button being recorded now.
  Future<CompareInfo> compareStop() => post('/api/compare/stop', const <String, Object?>{}, CompareInfo.fromJson);
}
