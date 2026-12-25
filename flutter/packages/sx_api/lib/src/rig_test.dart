import 'client.dart';
import 'json.dart';

/// Width and depth of ShowXpress's 2D view page, in its pixels. The top of
/// the page is the back of the room.
const rtGridW = 896, rtGridD = 592;

/// Where a head's icon is in the 2D view, in [rtGridW] by [rtGridD] pixels.
class RtPlace {
  const RtPlace(this.x, this.y);

  factory RtPlace.fromJson(Json j) => RtPlace(j.integer('x'), j.integer('y'));

  final int x;
  final int y;

  @override
  bool operator ==(Object other) => other is RtPlace && other.x == x && other.y == y;

  @override
  int get hashCode => Object.hash(x, y);

  Json toJson() => {'x': x, 'y': y};
}

/// Whether the RIG ID scene and button are in the show.
class RtInstall {
  const RtInstall({required this.scene, required this.old, required this.button, required this.setupPage, required this.where});

  factory RtInstall.fromJson(Json j) =>
      RtInstall(scene: j.boolean('scene'), old: j.boolean('old'), button: j.boolean('button'), setupPage: j.integerOrNull('setupPage'), where: j.str('where'));

  /// True when `scenes/RIG ID.scex` exists.
  final bool scene;

  /// True when that scene lights a head in another look than [RtHead] says.
  /// Rig Test refuses to save until it is updated.
  final bool old;

  /// True when a live button plays it.
  final bool button;

  /// The live page called SETUP, or null when there is none.
  final int? setupPage;

  /// Where the button is ("SETUP, line 1, column 3"), or ''.
  final String where;

  Json toJson() => {'scene': scene, 'old': old, 'button': button, 'setupPage': setupPage, 'where': where};
}

/// A 140SR and the look RIG ID gives it.
class RtHead {
  const RtHead({required this.id, required this.num, required this.label, required this.look, required this.hex, required this.flash, this.prism = false});

  factory RtHead.fromJson(Json j) => RtHead(
    id: j.str('id'),
    num: j.integer('num'),
    label: j.str('label'),
    look: j.str('look'),
    hex: j.str('hex'),
    flash: j.boolean('flash'),
    prism: j['prism'] == true,
  );

  final String id;
  final int num;
  final String label;

  /// The color's name, for example "Deep red".
  final String look;

  /// The color as RRGGBB, for the swatch.
  final String hex;

  /// True for #7 to #12, which pulse.
  final bool flash;

  /// True for #13 to #18, which shine through the prism.
  final bool prism;

  /// The look in words, for example "Blue flashing" or "Green prism".
  String get lookText => flash ? '$look flashing' : (prism ? '$look prism' : look);

  Json toJson() => {'id': id, 'num': num, 'label': label, 'look': look, 'hex': hex, 'flash': flash, 'prism': prism};
}

/// One mover position on a truss, for example the top left tower's right head.
class RtSlot {
  const RtSlot({required this.key, required this.tower, required this.towerName, required this.side, required this.x, required this.y, required this.extra});

  factory RtSlot.fromJson(Json j) => RtSlot(
    key: j.str('key'),
    tower: j.str('tower'),
    towerName: j.str('towerName'),
    side: j.str('side'),
    x: j.integer('x'),
    y: j.integer('y'),
    extra: j.boolean('extra'),
  );

  /// `tl-l`, `tl-r`, ... `bm-r`.
  final String key;

  /// `tl`, `tr`, `tm`, `bl`, `br` or `bm`.
  final String tower;
  final String towerName;

  /// 'left' or 'right'.
  final String side;

  /// Where the head's icon goes in the 2D view.
  final int x;
  final int y;

  /// True for the two middle towers, which only bigger events use.
  final bool extra;

  Json toJson() => {'key': key, 'tower': tower, 'towerName': towerName, 'side': side, 'x': x, 'y': y, 'extra': extra};
}

/// What the Rig Test screen shows.
class RtPreview {
  const RtPreview({
    required this.show,
    required this.saved,
    required this.extra,
    required this.install,
    required this.heads,
    required this.slots,
    required this.assign,
    this.free = const {},
  });

  factory RtPreview.fromJson(Json j) => RtPreview(
    show: j.str('show'),
    saved: j.strOrNull('saved'),
    extra: j.boolean('extra'),
    install: RtInstall.fromJson(j.obj('install')),
    heads: j.list('heads', RtHead.fromJson),
    slots: j.list('slots', RtSlot.fromJson),
    assign: {for (final e in j.obj('assign').entries) e.key: '${e.value ?? ''}'},
    free: {
      for (final e in (j.objOrNull('free') ?? const {}).entries)
        if (e.value case final Json p) e.key: RtPlace.fromJson(p),
    },
  );

  final String show;

  /// When Rig Test was last saved (`2026-11-23T12:17:44`), or null.
  final String? saved;

  /// True when the two middle towers are in use.
  final bool extra;
  final RtInstall install;

  /// Every 140SR, by number.
  final List<RtHead> heads;
  final List<RtSlot> slots;

  /// Slot key to head id, read back from the 2D view.
  final Map<String, String> assign;

  /// Heads placed on the grid off the trusses: head id to where they are.
  final Map<String, RtPlace> free;

  Json toJson() => {
    'ok': true,
    'show': show,
    'saved': saved,
    'extra': extra,
    'install': install.toJson(),
    'heads': [for (final h in heads) h.toJson()],
    'slots': [for (final s in slots) s.toJson()],
    'assign': assign,
    'free': {for (final e in free.entries) e.key: e.value.toJson()},
  };
}

extension RigTestApi on SxClient {
  Future<RtPreview> rt() => get('/api/rt', RtPreview.fromJson);

  /// Saves the heads' places to the 2D view: [assign] on the trusses, [free]
  /// anywhere else on the grid. With [rig], Tonight's Rig and SKIP FLASH
  /// follow: heads in neither count as not hung.
  Future<ToolResult> rtApply(Map<String, String> assign, {required bool extra, required bool rig, Map<String, RtPlace> free = const {}}) =>
      run('/api/rt/apply', {
        'assign': assign,
        'extra': extra,
        'rig': rig,
        if (free.isNotEmpty)
          'free': [
            for (final e in free.entries) {'id': e.key, ...e.value.toJson()},
          ],
      });

  /// Adds the RIG ID scene and its button on the SETUP page.
  Future<ToolResult> rtInstall() => run('/api/rt/install');
}
