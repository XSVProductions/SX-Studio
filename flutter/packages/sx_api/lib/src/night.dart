import 'client.dart';
import 'cues.dart';
import 'json.dart';

// RUN THE NIGHT: the moments of an event in order (Cocktail, Grand Entrance,
// First Dance...) on a rail with one big Next. Each moment does one thing
// while it is the current one, and stops doing it when the night moves on.
// A kiosk link shows up to four moments as big buttons on a tablet that is
// not paired, for a venue coordinator. New in SX Studio.

/// The most moments on the rail, and the most buttons on the kiosk.
const nightStepMax = 40, kioskButtonMax = 4;

/// The player's stack key for a moment is this and the moment's id. Hotkey
/// keys never start with it.
const nightStackPrefix = 'night-';

/// The moments a new night starts with.
const nightDefaultNames = ['Cocktail', 'Grand Entrance', 'First Dance', 'Speeches', 'Cake', 'Open Dancing', 'Last Song'];

/// One moment of the night.
class NightStep {
  const NightStep({required this.id, required this.name, this.action = const Hotkey(key: ''), this.effects = const []});

  factory NightStep.fromJson(Json j) => NightStep(
    id: j.str('id'),
    name: j.str('name').trim(),
    action: _action(Hotkey.fromJson(j.obj('action'))),
    effects: [
      for (final id in j.strList('effects'))
        if (id.trim().isNotEmpty) id.trim(),
    ],
  );

  static Hotkey _action(Hotkey h) => nightDoes.containsKey(h.does) ? h.copyWith(key: '') : h.copyWith(key: '', does: 'looks');

  /// `n` and digits, unique on the rail.
  final String id;
  final String name;

  /// What the moment does. Its `key` is unused. `looks` with nothing picked
  /// is a marker moment that changes nothing.
  final Hotkey action;

  /// Effects (by slot id) turned on for this moment and off after it. Filled
  /// by Capture this moment.
  final List<String> effects;

  /// The moment changes nothing when it is current.
  bool get empty => action.does == 'looks' && action.looks.isEmpty && action.presets.isEmpty && effects.isEmpty;

  NightStep copyWith({String? name, Hotkey? action, List<String>? effects}) =>
      NightStep(id: id, name: name ?? this.name, action: action ?? this.action, effects: effects ?? this.effects);

  Json toJson() => {'id': id, 'name': name, 'action': action.toJson(), if (effects.isNotEmpty) 'effects': effects};

  @override
  bool operator ==(Object other) =>
      other is NightStep && other.id == id && other.name == name && other.action == action && other.effects.join('|') == effects.join('|');

  @override
  int get hashCode => Object.hash(id, name, action, Object.hashAll(effects));
}

/// The rail, its kiosk buttons and where the night is.
class NightInfo {
  const NightInfo({
    this.steps = const [],
    this.at = -1,
    this.kiosk = const [],
    this.kioskNext = true,
    this.revision = '',
    this.error = '',
    this.playing = false,
  });

  factory NightInfo.fromJson(Json j) => NightInfo(
    steps: j.list('steps', NightStep.fromJson),
    at: j.integerOrNull('at') ?? -1,
    kiosk: j.strList('kiosk'),
    kioskNext: j['kioskNext'] == null || j.boolean('kioskNext'),
    revision: j.str('revision'),
    error: j.str('error'),
    playing: j.boolean('playing'),
  );

  final List<NightStep> steps;

  /// The current moment's index, or -1 before the first.
  final int at;

  /// The moments (by id) the kiosk shows as buttons, in order.
  final List<String> kiosk;

  /// The kiosk shows a Next moment button too.
  final bool kioskNext;
  final String revision;

  /// Why the last moment change did not fully work, or ''.
  final String error;

  /// Whether the player can run the rail.
  final bool playing;

  NightStep? get current => at >= 0 && at < steps.length ? steps[at] : null;
  NightStep? get next => at + 1 < steps.length ? steps[at + 1] : null;

  Json toJson() => {
    'steps': [for (final s in steps) s.toJson()],
    'at': at,
    'kiosk': kiosk,
    'kioskNext': kioskNext,
    'revision': revision,
    'playing': playing,
    if (error.isNotEmpty) 'error': error,
  };
}

/// One big button on the kiosk page.
class KioskButton {
  const KioskButton({required this.id, required this.name, this.on = false});

  factory KioskButton.fromJson(Json j) => KioskButton(id: j.str('id'), name: j.str('name'), on: j.boolean('on'));

  final String id;
  final String name;

  /// It is the current moment.
  final bool on;

  Json toJson() => {'id': id, 'name': name, 'on': on};
}

/// What the kiosk page shows.
class KioskView {
  const KioskView({this.buttons = const [], this.now = '', this.next = '', this.showNext = true});

  factory KioskView.fromJson(Json j) => KioskView(
    buttons: j.list('buttons', KioskButton.fromJson),
    now: j.str('now'),
    next: j.str('next'),
    showNext: j['showNext'] == null || j.boolean('showNext'),
  );

  final List<KioskButton> buttons;

  /// The current moment's name, or ''.
  final String now;

  /// The next moment's name, or '' after the last.
  final String next;
  final bool showNext;

  Json toJson() => {
    'buttons': [for (final b in buttons) b.toJson()],
    'now': now,
    'next': next,
    'showNext': showNext,
  };
}

/// Where a tablet opens the kiosk.
class KioskLink {
  const KioskLink({this.urls = const [], this.phoneOn = false});

  factory KioskLink.fromJson(Json j) => KioskLink(urls: j.strList('urls'), phoneOn: j.boolean('phoneOn'));

  /// The kiosk page's addresses, the Wi-Fi one first. Each carries the kiosk key.
  final List<String> urls;

  /// Phone access is on, so the kiosk page can be reached.
  final bool phoneOn;

  Json toJson() => {'urls': urls, 'phoneOn': phoneOn};
}

/// The rail's calls. Phones run the night too; only the laptop edits it.
extension NightApi on SxClient {
  Future<NightInfo> night() => get('/api/night', NightInfo.fromJson);

  Future<NightInfo> nightSave(List<NightStep> steps, {required List<String> kiosk, required bool kioskNext, required String baseRevision}) =>
      post('/api/night/save', {
        'baseRevision': baseRevision,
        'steps': [for (final s in steps) s.toJson()],
        'kiosk': kiosk,
        'kioskNext': kioskNext,
      }, NightInfo.fromJson);

  /// Makes moment [i] (0-based) the current one.
  Future<NightInfo> nightGo(int i) => post('/api/night/go', {'i': i}, NightInfo.fromJson);

  Future<NightInfo> nightNext() => post('/api/night/next', const {}, NightInfo.fromJson);

  Future<NightInfo> nightBack() => post('/api/night/back', const {}, NightInfo.fromJson);

  /// Leaves the current moment, so none is current.
  Future<NightInfo> nightEnd() => post('/api/night/end', const {}, NightInfo.fromJson);

  /// A new moment from what is playing now, added after the current one.
  /// Not saved: it comes back for the screen to show before saving.
  Future<NightStep> nightCapture() => post('/api/night/capture', const {}, (j) => NightStep.fromJson(j.obj('step')));

  Future<KioskLink> kioskLink() => get('/api/kiosk/link', KioskLink.fromJson);

  /// A new kiosk key: every kiosk link given out so far stops working.
  Future<KioskLink> kioskNewKey() => post('/api/kiosk/newkey', const {}, KioskLink.fromJson);
}
