import 'package:sx_api/sx_api.dart';

// The APC40 on the SX Player. While ShowXpress is closed and the SX Player
// plays, the bridge plays the player instead: the same pads press the same
// buttons (by title), the faders move the player's speed faders, and the
// effects page and the knobs work the Effects tab's 8 slots, and PLAY,
// Bank Select left and STOP ALL CLIPS are the Cues tab's GO, Back and Release. The engine
// tells the bridge's isolate what the player is doing ([Apc40PlayerState]),
// and the bridge sends back what was pressed or turned ([Apc40PlayerAction]).
// New in SX Studio.

/// What the bridge needs to know about the SX Player. Null while it isn't
/// playing. A plain value, sent to the bridge's isolate.
class Apc40PlayerState {
  const Apc40PlayerState({this.on = const {}, this.colors = const {}, this.fx = const [], this.groups = const [], this.cues = false, this.banks = const []});

  /// The titles of the buttons playing, in lower case.
  final Set<String> on;

  /// The show's buttons: title in lower case to its ShowXpress colour ("#FF0000").
  final Map<String, String> colors;

  /// The effect slots, indexed by ID when there are configured banks.
  final List<FxSlot?> fx;
  final List<FxBank> banks;

  FxSlot? effectAt(int slot, [FxBank? bank]) {
    if (slot < 0 || slot >= fxLegacySlotCount) return null;
    if (bank != null) {
      final id = bank.slots[slot];
      return id.isEmpty ? null : fx.where((s) => s?.id == id).firstOrNull;
    }
    return slot < fx.length ? fx[slot] : null;
  }

  /// The effect groups' keys, in the Effects tab's order.
  final List<String> groups;

  /// A cue list has cues, so GO does something.
  final bool cues;

  /// This state with the buttons playing [on] and the slots [fx].
  Apc40PlayerState copyWith({Set<String>? on, List<FxSlot?>? fx}) =>
      Apc40PlayerState(on: on ?? this.on, colors: colors, fx: fx ?? this.fx, groups: groups, cues: cues, banks: banks);

  @override
  bool operator ==(Object other) =>
      other is Apc40PlayerState &&
      other.cues == cues &&
      _sameSet(other.on, on) &&
      _sameMap(other.colors, colors) &&
      _sameList(other.fx, fx) &&
      _sameList(other.banks, banks) &&
      _sameList(other.groups, groups);

  @override
  int get hashCode => Object.hash(on.length, colors.length, Object.hashAll(fx), Object.hashAll(banks), Object.hashAll(groups), cues);
}

bool _sameSet<T>(Set<T> a, Set<T> b) => a.length == b.length && a.containsAll(b);
bool _sameMap<K, V>(Map<K, V> a, Map<K, V> b) => a.length == b.length && a.entries.every((e) => b[e.key] == e.value);
bool _sameList<T>(List<T> a, List<T> b) {
  if (a.length != b.length) return false;
  for (var i = 0; i < a.length; i++) {
    if (a[i] != b[i]) return false;
  }
  return true;
}

/// Something done on the APC40 for the SX Player. A plain value, sent from
/// the bridge's isolate.
sealed class Apc40PlayerAction {
  const Apc40PlayerAction();
}

/// A pad: turn the button called [title] on or off.
class Apc40PlayerPad extends Apc40PlayerAction {
  const Apc40PlayerPad(this.title, this.on);
  final String title;
  final bool on;
}

/// A fader: the player's speed fader [k] (0-based) to [v], 0 to 1.
class Apc40PlayerFader extends Apc40PlayerAction {
  const Apc40PlayerFader(this.k, this.v);
  final int k;
  final double v;
}

/// An effect pad: turn slot [slot] on or off.
class Apc40FxToggle extends Apc40PlayerAction {
  const Apc40FxToggle(this.slot);
  final String slot;
}

/// A knob on an effect: [what] of slot [slot] to the knob's [v], 0 to 127.
class Apc40FxKnob extends Apc40PlayerAction {
  const Apc40FxKnob(this.slot, this.what, this.v);
  final String slot;

  /// kind, group, rate, size or spread.
  final String what;
  final int v;
}

/// A cue button: [does] is go, back or release, on the cue list playing
/// (or the first one with cues).
class Apc40Cue extends Apc40PlayerAction {
  const Apc40Cue(this.does);
  final String does;
}

/// The cue buttons, by note on channel 1: PLAY is GO, Bank Select left is
/// Back, STOP ALL CLIPS is Release. The same notes on the APC40 mk2 and the
/// first APC40.
const apc40CueNotes = {91: 'go', 97: 'back', 81: 'release'};

/// The PLAY button's light.
const apc40GoNote = 91;

/// What the 8 knobs on the right do to the effect picked, in order. The
/// last three do nothing yet.
const apc40FxKnobs = ['kind', 'group', 'rate', 'size', 'spread'];

/// The speeds slowest first, so the speed knob goes faster to the right.
final _faster = fxRates.reversed.toList();

/// Where a knob sits (0 to 127) for [what] of [s], so turning it carries on
/// from there. [groups] is the group keys in order.
int apc40FxKnobValue(FxSlot s, String what, List<String> groups) {
  int step(int i, int n) => n <= 0 || i < 0 ? 0 : ((i + 0.5) * 128 / n).floor().clamp(0, 127);
  return switch (what) {
    'kind' => step(fxKinds.keys.toList().indexOf(s.kind), fxKinds.length),
    'group' => step(groups.indexOf(s.group), groups.length),
    'rate' => step(_faster.indexOf(s.rate), _faster.length),
    'size' => (s.size * 127).round(),
    'spread' => (s.spread * 127).round(),
    'mirror' => s.mirror ? 127 : 0,
    'spreadOrder' => step(fxSpreadOrders.keys.toList().indexOf(s.spreadOrder), fxSpreadOrders.length),
    _ => 0,
  };
}

/// [s] with [what] set from a knob at [v] (0 to 127).
FxSlot apc40FxFromKnob(FxSlot s, String what, int v, List<String> groups) {
  T pick<T>(List<T> from) => from[(v.clamp(0, 127) * from.length ~/ 128).clamp(0, from.length - 1)];
  return switch (what) {
    'kind' => s.copyWith(kind: pick(fxKinds.keys.toList())),
    'group' => groups.isEmpty ? s : s.copyWith(group: pick(groups)),
    'rate' => s.copyWith(rate: pick(_faster)),
    'size' => s.copyWith(size: v.clamp(0, 127) / 127),
    'spread' => s.copyWith(spread: v.clamp(0, 127) / 127),
    'mirror' => s.copyWith(mirror: v >= 64),
    'spreadOrder' => s.copyWith(spreadOrder: pick(fxSpreadOrders.keys.toList())),
    _ => s,
  };
}

/// An absolute MIDI control takes over within three MIDI steps or after it crosses
/// the current value. Software edits rearm pickup even if the bank did not change.
class EffectPickup {
  String? _target;
  int? _last, _expected;
  bool waiting = false;

  bool take(String target, int value, int current) {
    if (_target != target) {
      _target = target;
      _last = null;
      _expected = null;
      waiting = true;
    }
    if (_expected != null && (_expected! - current).abs() > 3) waiting = true;
    final previous = _last;
    _last = value;
    final crossed = previous != null && (previous - current) * (value - current) <= 0;
    if (waiting && (value - current).abs() > 3 && !crossed) return false;
    waiting = false;
    _expected = current;
    return true;
  }

  void applied(int targetValue) => _expected = targetValue;
}
