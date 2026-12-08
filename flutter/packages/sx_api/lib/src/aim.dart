import 'client.dart';
import 'json.dart';
import 'viz.dart';

/// Which looks Aim Movers fits: the dance floor movements, or AROUND ROOM.
enum AimMode {
  floor('Floor', 'DF AIM (ADJUST)'),
  room('Room', 'ROOM AIM (ADJUST)');

  const AimMode(this.title, this.aimTitle);

  /// How the old tool writes the mode (`-Mode Floor|Room`).
  final String title;

  /// The ShowXpress scene the user aims in.
  final String aimTitle;

  /// The body value the old routes take (`"mode":"room"`, anything else is the floor).
  static AimMode fromWire(String s) => s.toLowerCase() == 'room' ? room : floor;
}

/// One head's correction as Aim Movers works it out from the aim scene.
class AimHeadFix {
  const AimHeadFix({
    required this.label,
    required this.is140,
    required this.op,
    required this.ot,
    required this.sized,
    required this.copyFrom,
    required this.kp,
    required this.kt,
    required this.zp,
    required this.zt,
    required this.warn,
    this.four = false,
  });

  factory AimHeadFix.fromJson(Json j) => AimHeadFix(
    label: j.str('label'),
    is140: j.boolean('is140'),
    op: j.integer('op'),
    ot: j.integer('ot'),
    sized: j.boolean('sized'),
    copyFrom: j.str('copyFrom'),
    kp: j.integer('kp'),
    kt: j.integer('kt'),
    zp: j.integer('zp'),
    zt: j.integer('zt'),
    warn: j.str('warn'),
    four: j.boolean('four'),
  );

  /// "140 #3".
  final String label;
  final bool is140;

  /// OffsetPan / OffsetTilt: where step 1 aims, minus home (16-bit steps).
  final int op;
  final int ot;

  /// True when step 2 sets this head's own size.
  final bool sized;

  /// Label of the T-bar partner whose aim this head gets, or ''.
  final String copyFrom;

  /// Size from the corner, in percent of the normal floor (width, depth).
  final int kp;
  final int kt;

  /// ZoomPan / ZoomTilt written to the movements.
  final int zp;
  final int zt;

  /// Why this head's aim looks wrong, or ''.
  final String warn;

  /// Sized from four corners instead of one.
  final bool four;

  bool get moved => op != 0 || ot != 0;

  Json toJson() => {
    'label': label,
    'is140': is140,
    'op': op,
    'ot': ot,
    'sized': sized,
    'copyFrom': copyFrom,
    'kp': kp,
    'kt': kt,
    'zp': zp,
    'zt': zt,
    'warn': warn,
    if (four) 'four': true,
  };
}

/// Room mode only: whether ROOM AIM (ADJUST) and ROOM CHECK are on the SETUP page.
class RoomSetup {
  const RoomSetup({required this.aim, required this.check});

  factory RoomSetup.fromJson(Json j) => RoomSetup(aim: j.boolean('aim'), check: j.boolean('check'));

  final bool aim;
  final bool check;

  Json toJson() => {'aim': aim, 'check': check};
}

/// What the Aim Movers screen shows. `GET /api/preview[?mode=room]`.
class AimPreview {
  const AimPreview({
    required this.show,
    required this.lastW,
    required this.lastD,
    required this.sceneExists,
    required this.heads,
    required this.mode,
    required this.aimTitle,
    required this.checkTitle,
    required this.install,
    required this.targets,
  });

  factory AimPreview.fromJson(Json j) => AimPreview(
    show: j.str('show'),
    lastW: j.integer('lastW'),
    lastD: j.integer('lastD'),
    sceneExists: j.boolean('sceneExists'),
    heads: j.list('heads', AimHeadFix.fromJson),
    mode: j.str('mode'),
    aimTitle: j.str('aimTitle'),
    checkTitle: j.str('checkTitle'),
    install: j.objOrNull('install') == null ? null : RoomSetup.fromJson(j.obj('install')),
    targets: j.strList('targets'),
  );

  final String show;

  /// Overall size last applied, in percent.
  final int lastW;
  final int lastD;
  final bool sceneExists;
  final List<AimHeadFix> heads;

  /// 'Floor' or 'Room', as the old tool writes it.
  final String mode;
  final String aimTitle;
  final String checkTitle;

  /// Null on the floor.
  final RoomSetup? install;

  /// The movements Apply writes to, without `.gpj`.
  final List<String> targets;

  Json toJson() => {
    'ok': true,
    'show': show,
    'lastW': lastW,
    'lastD': lastD,
    'sceneExists': sceneExists,
    'heads': [for (final h in heads) h.toJson()],
    'mode': mode,
    'aimTitle': aimTitle,
    'checkTitle': checkTitle,
    'install': install?.toJson(),
    'targets': targets,
  };
}

extension AimApi on SxClient {
  Future<AimPreview> aimPreview(AimMode mode) => get('/api/preview', AimPreview.fromJson, query: mode == AimMode.room ? const {'mode': 'room'} : null);

  /// Apply tonight's aims at width [w] and depth [d] percent. [force] applies
  /// even when some aims look wrong.
  /// [extra] are the movements added to the list, as in [reviewAim].
  Future<ToolResult> aimApply(AimMode mode, {required int w, required int d, bool force = false, String? review, List<String>? scenes, List<String>? extra}) =>
      run('/api/apply', {'w': w, 'd': d, 'force': force, 'mode': mode.name, 'review': ?review, 'scenes': ?scenes, 'extra': ?extra});

  /// Every correction off and size back to 100.
  Future<ToolResult> aimHome(AimMode mode, {String? review, List<String>? scenes, List<String>? extra}) =>
      run('/api/home', {'mode': mode.name, 'review': ?review, 'scenes': ?scenes, 'extra': ?extra});

  /// Builds a read-only review of the exact Aim files and changed channels.
  /// [extra] are movements added to the list by hand (show paths, see the
  /// `addable` the review without [scenes] answers), remembered per show.
  Future<Json> reviewAim(AimMode mode, {required int w, required int d, required bool home, required bool force, List<String>? scenes, List<String>? extra}) =>
      post('/api/aim/review', {'mode': mode.name, 'w': w, 'd': d, 'home': home, 'force': force, 'scenes': ?scenes, 'extra': ?extra}, (j) => j);

  /// Puts ROOM AIM (ADJUST) and ROOM CHECK on the SETUP page.
  Future<ToolResult> aimInstall() => run('/api/aim/install');

  Future<Json> aimPointFixtures(AimMode mode, String venueId, {String? rigId}) =>
      get('/api/aim/point/fixtures', (j) => j, query: {'mode': mode.name, 'venueId': venueId, 'rigId': ?rigId});

  Future<Json> previewAimPoint(AimPoint point) => post('/api/aim/point', point.toJson(), (j) => j);

  Future<ToolResult> saveAimPoint(AimPoint point) => run('/api/aim/point/save', point.toJson());
}

/// A world point in metres to save in the existing center or corner aim step.
/// The optional calibration is a confirmed translation for the selected heads.
class AimPoint {
  const AimPoint({
    required this.mode,
    required this.show,
    required this.venueId,
    required this.rigId,
    required this.revision,
    required this.fixtures,
    required this.target,
    this.corner = false,
    this.offsetM,
  });

  final AimMode mode;
  final String show, venueId, rigId;
  final int revision;
  final List<VizMemberId> fixtures;
  final VizVec target;
  final bool corner;
  final VizVec? offsetM;

  Json toJson() => {
    'mode': mode.name,
    'show': show,
    'step': corner ? 'corner' : 'center',
    'venueId': venueId,
    'rigId': rigId,
    'revision': revision,
    'fixtures': fixtures.map(vizMemberJson).toList(),
    'target': vizVectorJson(target),
    if (offsetM case final offset?) 'offsetM': vizVectorJson(offset),
  };
}
