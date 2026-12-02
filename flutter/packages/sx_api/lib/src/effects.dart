import 'client.dart';
import 'json.dart';

/// The effects the SX Player can run on top of the scenes playing, by key,
/// with the name the screen shows. New in SX Studio.
const fxKinds = {
  'pulse': 'Dimmer pulse',
  'chase': 'Dimmer chase',
  'circle': 'Circle',
  'pan': 'Pan sweep',
  'tilt': 'Tilt wave',
  'eight': 'Figure 8',
  'rainbow': 'Rainbow',
};

/// True for an effect that moves heads (pan and tilt).
bool fxMoves(String kind) => const ['circle', 'pan', 'tilt', 'eight'].contains(kind);

/// Orders available for a spread across the selected fixtures.
const fxSpreadOrders = {'rig': 'Rig order', 'around': 'Around the room'};

/// The speeds an effect can run at, in beats for one cycle. The APC40's knob
/// steps through them.
const fxRates = [0.25, 0.5, 1.0, 2.0, 4.0, 8.0, 16.0, 32.0];

/// How a speed reads: "1/4 beat", "1 beat", "8 beats".
String fxRateText(double r) => switch (r) {
  0.25 => '1/4 beat',
  0.5 => '1/2 beat',
  1 => '1 beat',
  _ => '${r == r.roundToDouble() ? r.round() : r} beats',
};

/// One of the 8 effect slots (the APC40's 8 columns).
class FxSlot {
  const FxSlot({
    this.kind = 'pulse',
    this.group = 'all',
    this.rate = 4,
    this.size = 0.5,
    this.spread = 0,
    this.on = false,
    this.mirror = false,
    this.spreadOrder = 'rig',
  });

  factory FxSlot.fromJson(Json j) => FxSlot(
    kind: fxKinds.containsKey(j.str('kind')) ? j.str('kind') : 'pulse',
    group: j.str('group').isEmpty ? 'all' : j.str('group'),
    rate: fxRates.contains(j.number('rate')) ? j.number('rate') : 4,
    size: j.number('size').clamp(0, 1).toDouble(),
    spread: j.number('spread').clamp(0, 1).toDouble(),
    on: j.boolean('on'),
    mirror: j.boolean('mirror'),
    spreadOrder: fxSpreadOrders.containsKey(j.str('spreadOrder')) ? j.str('spreadOrder') : 'rig',
  );

  /// A key of [fxKinds].
  final String kind;

  /// Which heads: a key of [FxInfo.groups].
  final String group;

  /// Beats per cycle, one of [fxRates].
  final double rate;

  /// How much, 0 to 1: how deep a dimmer effect dips, how wide a movement
  /// goes, how much of the color is the rainbow.
  final double size;

  /// 0 = every head together, 1 = spread evenly over one cycle.
  final double spread;

  final bool on;

  /// Reflects the movement's pan offset for heads on the room's right.
  final bool mirror;

  /// How phase spread traverses the selected group.
  final String spreadOrder;

  FxSlot copyWith({String? kind, String? group, double? rate, double? size, double? spread, bool? on, bool? mirror, String? spreadOrder}) => FxSlot(
    kind: kind ?? this.kind,
    group: group ?? this.group,
    rate: rate ?? this.rate,
    size: size ?? this.size,
    spread: spread ?? this.spread,
    on: on ?? this.on,
    mirror: mirror ?? this.mirror,
    spreadOrder: spreadOrder ?? this.spreadOrder,
  );

  Json toJson() => {'kind': kind, 'group': group, 'rate': rate, 'size': size, 'spread': spread, 'on': on, 'mirror': mirror, 'spreadOrder': spreadOrder};

  @override
  bool operator ==(Object other) =>
      other is FxSlot &&
      other.kind == kind &&
      other.group == group &&
      other.rate == rate &&
      other.size == size &&
      other.spread == spread &&
      other.on == on &&
      other.mirror == mirror &&
      other.spreadOrder == spreadOrder;

  @override
  int get hashCode => Object.hash(kind, group, rate, size, spread, on, mirror, spreadOrder);
}

/// A set of heads an effect can run on.
class FxGroup {
  const FxGroup({required this.key, required this.name, this.heads = 0, this.moves = false, this.color = false});

  factory FxGroup.fromJson(Json j) =>
      FxGroup(key: j.str('key'), name: j.str('name'), heads: j.integer('heads'), moves: j.boolean('moves'), color: j.boolean('color'));

  final String key, name;

  /// How many heads.
  final int heads;

  /// Some of them have pan and tilt.
  final bool moves;

  /// Some of them mix colour (red, green, blue).
  final bool color;

  Json toJson() => {'key': key, 'name': name, 'heads': heads, 'moves': moves, 'color': color};
}

/// The Effects tab: the 8 slots, the groups of heads, and whether the SX
/// Player is there to run them.
class FxInfo {
  const FxInfo({this.slots = const [], this.groups = const [], this.playing = false, this.error = ''});

  factory FxInfo.fromJson(Json j) =>
      FxInfo(slots: j.list('slots', FxSlot.fromJson), groups: j.list('groups', FxGroup.fromJson), playing: j.boolean('playing'), error: j.str('error'));

  /// Always 8.
  final List<FxSlot> slots;
  final List<FxGroup> groups;

  /// The SX Player is running. Effects only play on it: ShowXpress can't.
  final bool playing;

  /// Why the show's heads couldn't be read, or ''.
  final String error;

  Json toJson() => {
    'ok': true,
    'slots': [for (final s in slots) s.toJson()],
    'groups': [for (final g in groups) g.toJson()],
    'playing': playing,
    'error': error,
  };
}

/// The Effects tab's calls. Phones reach them too.
extension EffectsApi on SxClient {
  Future<FxInfo> effects() => get('/api/effects', FxInfo.fromJson);

  /// Sets slot [n] (0 to 7).
  Future<FxInfo> effectSet(int n, FxSlot slot) => post('/api/effects/set', {'slot': n, ...slot.toJson()}, FxInfo.fromJson);

  /// Turns every effect off.
  Future<FxInfo> effectsOff() => post('/api/effects/off', const {}, FxInfo.fromJson);
}
