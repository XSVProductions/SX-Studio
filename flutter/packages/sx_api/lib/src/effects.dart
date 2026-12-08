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
  'palette': '2-colour chase',
  'zoom': 'Zoom wave',
  'prism': 'Prism wave',
  'px_wipe': 'Pixel wipe',
  'px_chase': 'Pixel chase',
  'px_audio': 'Pixel audio pulse',
};

/// True for an effect that moves heads (pan and tilt).
bool fxMoves(String kind) => const ['circle', 'pan', 'tilt', 'eight'].contains(kind);

/// True for a 2D pixel-mapped multi-cell effect.
bool fxIsPixel(String kind) => const ['px_wipe', 'px_chase', 'px_audio'].contains(kind);

/// True for an effect that modulates fixture colour channels.
bool fxIsColor(String kind) => kind == 'rainbow' || kind == 'palette' || fxIsPixel(kind);

/// Orders available for a spread across the selected fixtures.
const fxSpreadOrders = {'rig': 'Rig order', 'around': 'Around the room'};

/// Grouping patterns for fixture selection and phase spread.
const fxGroupings = {'none': 'All heads', 'odd': 'Odd heads', 'even': 'Even heads', 'wings': 'Wings', 'blocks': 'Blocks'};

/// Supported block sizes when [FxSlot.grouping] is `blocks`.
const fxBlockSizes = [2, 3, 4, 6, 8];

/// Traversal directions for 2D pixel-mapped effects.
const fxPixelDirections = {'lr': 'Left to right', 'rl': 'Right to left', 'bt': 'Bottom to top', 'tb': 'Top to bottom', 'radial': 'Centre out'};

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

const fxLegacySlotCount = 8;
const fxMaxSlots = 64;
String fxSlotId(int number) => 'fx_${number.toString().padLeft(2, '0')}';

/// An ordered effect with an identity independent of its display position.
class FxSlot {
  const FxSlot({
    this.id = '',
    this.kind = 'pulse',
    this.group = 'all',
    this.rate = 4,
    this.size = 0.5,
    this.spread = 0,
    this.on = false,
    this.mirror = false,
    this.spreadOrder = 'rig',
    this.grouping = 'none',
    this.blockSize = 2,
    this.pixelDirection = 'lr',
  });

  factory FxSlot.fromJson(Json j) {
    final rawBlock = j.integer('blockSize');
    return FxSlot(
      id: j.str('id'),
      kind: fxKinds.containsKey(j.str('kind')) ? j.str('kind') : 'pulse',
      group: j.str('group').isEmpty ? 'all' : j.str('group'),
      rate: fxRates.contains(j.number('rate')) ? j.number('rate') : 4,
      size: j.number('size').clamp(0, 1).toDouble(),
      spread: j.number('spread').clamp(0, 1).toDouble(),
      on: j.boolean('on'),
      mirror: j.boolean('mirror'),
      spreadOrder: fxSpreadOrders.containsKey(j.str('spreadOrder')) ? j.str('spreadOrder') : 'rig',
      grouping: fxGroupings.containsKey(j.str('grouping')) ? j.str('grouping') : 'none',
      blockSize: rawBlock >= 2 && rawBlock <= 8 ? rawBlock : 2,
      pixelDirection: fxPixelDirections.containsKey(j.str('pixelDirection')) ? j.str('pixelDirection') : 'lr',
    );
  }

  final String id;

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

  /// Grouping pattern: none, odd, even, wings, or blocks.
  final String grouping;

  /// Number of consecutive heads per block when [grouping] is `blocks`.
  final int blockSize;

  /// Sweep direction for 2D pixel effects: lr, rl, bt, tb, or radial.
  final String pixelDirection;

  FxSlot copyWith({
    String? id,
    String? kind,
    String? group,
    double? rate,
    double? size,
    double? spread,
    bool? on,
    bool? mirror,
    String? spreadOrder,
    String? grouping,
    int? blockSize,
    String? pixelDirection,
  }) => FxSlot(
    id: id ?? this.id,
    kind: kind ?? this.kind,
    group: group ?? this.group,
    rate: rate ?? this.rate,
    size: size ?? this.size,
    spread: spread ?? this.spread,
    on: on ?? this.on,
    mirror: mirror ?? this.mirror,
    spreadOrder: spreadOrder ?? this.spreadOrder,
    grouping: grouping ?? this.grouping,
    blockSize: blockSize ?? this.blockSize,
    pixelDirection: pixelDirection ?? this.pixelDirection,
  );

  Json toJson() => {
    if (id.isNotEmpty) 'id': id,
    'kind': kind,
    'group': group,
    'rate': rate,
    'size': size,
    'spread': spread,
    'on': on,
    'mirror': mirror,
    'spreadOrder': spreadOrder,
    'grouping': grouping,
    'blockSize': blockSize,
    'pixelDirection': pixelDirection,
  };

  @override
  bool operator ==(Object other) =>
      other is FxSlot &&
      other.id == id &&
      other.kind == kind &&
      other.group == group &&
      other.rate == rate &&
      other.size == size &&
      other.spread == spread &&
      other.on == on &&
      other.mirror == mirror &&
      other.spreadOrder == spreadOrder &&
      other.grouping == grouping &&
      other.blockSize == blockSize &&
      other.pixelDirection == pixelDirection;

  @override
  int get hashCode => Object.hash(id, kind, group, rate, size, spread, on, mirror, spreadOrder, grouping, blockSize, pixelDirection);
}

/// A set of heads an effect can run on.
class FxGroup {
  const FxGroup({
    required this.key,
    required this.name,
    this.heads = 0,
    this.moves = false,
    this.color = false,
    this.wheel = false,
    this.zoom = false,
    this.prism = false,
    this.pixels = false,
  });

  factory FxGroup.fromJson(Json j) => FxGroup(
    key: j.str('key'),
    name: j.str('name'),
    heads: j.integer('heads'),
    moves: j.boolean('moves'),
    color: j.boolean('color'),
    wheel: j.boolean('wheel'),
    zoom: j.boolean('zoom'),
    prism: j.boolean('prism'),
    pixels: j.boolean('pixels'),
  );

  final String key, name;

  /// How many heads.
  final int heads;

  /// Some of them have pan and tilt.
  final bool moves;

  /// Some of them mix colour (red, green, blue).
  final bool color;

  /// Some of them have a colour wheel.
  final bool wheel;

  /// Some of them have a zoom channel.
  final bool zoom;

  /// Some of them have a prism channel.
  final bool prism;

  /// Some of them have multiple RGB colour cells.
  final bool pixels;

  Json toJson() => {'key': key, 'name': name, 'heads': heads, 'moves': moves, 'color': color, 'wheel': wheel, 'zoom': zoom, 'prism': prism, 'pixels': pixels};
}

/// The Effects tab: the slots, the groups of heads, and whether the SX
/// Player is there to run them.
class FxInfo {
  const FxInfo({this.slots = const [], this.groups = const [], this.playing = false, this.error = '', this.revision = ''});

  factory FxInfo.fromJson(Json j) => FxInfo(
    slots: [for (final (i, slot) in j.list('slots', FxSlot.fromJson).indexed) slot.id.isEmpty ? slot.copyWith(id: fxSlotId(i + 1)) : slot],
    groups: j.list('groups', FxGroup.fromJson),
    playing: j.boolean('playing'),
    error: j.str('error'),
    revision: j.str('revision'),
  );

  /// In the order shown and applied by the player.
  final List<FxSlot> slots;
  final List<FxGroup> groups;

  /// The SX Player is running. Effects only play on it: ShowXpress can't.
  final bool playing;

  /// Why the show's heads couldn't be read, or ''.
  final String error;
  final String revision;

  Json toJson() => {
    'ok': true,
    if (revision.isNotEmpty) 'revision': revision,
    'slots': [for (final s in slots) s.toJson()],
    'groups': [for (final g in groups) g.toJson()],
    'playing': playing,
    'error': error,
  };
}

/// The Effects tab's calls. Phones reach them too.
extension EffectsApi on SxClient {
  Future<FxInfo> effects() => get('/api/effects', FxInfo.fromJson);

  Future<FxInfo> effectSet(String id, FxSlot slot, {required String baseRevision}) =>
      post('/api/effects/set', {'slot': id, ...slot.toJson(), 'baseRevision': baseRevision}, FxInfo.fromJson);

  Future<FxInfo> effectOn(String id, bool on) => post('/api/effects/on', {'slot': id, 'on': on}, FxInfo.fromJson);
  Future<FxInfo> effectAdd({required String baseRevision}) => post('/api/effects/add', {'baseRevision': baseRevision}, FxInfo.fromJson);
  Future<FxInfo> effectDelete(String id, {required String baseRevision}) =>
      post('/api/effects/delete', {'slot': id, 'baseRevision': baseRevision}, FxInfo.fromJson);
  Future<FxInfo> effectOrder(List<String> ids, {required String baseRevision}) =>
      post('/api/effects/order', {'order': ids, 'baseRevision': baseRevision}, FxInfo.fromJson);

  /// Turns every effect off.
  Future<FxInfo> effectsOff() => post('/api/effects/off', const {}, FxInfo.fromJson);
}

/// A stable hardware bank. Empty IDs are unassigned columns.
class FxBank {
  const FxBank({required this.id, required this.name, required this.slots});

  factory FxBank.fromJson(Json json) => FxBank(id: json.str('id'), name: json.str('name'), slots: json.strList('slots'));

  final String id, name;
  final List<String> slots;

  Json toJson() => {'id': id, 'name': name, 'slots': slots};

  FxBank copyWith({String? name, List<String>? slots}) => FxBank(id: id, name: name ?? this.name, slots: slots ?? this.slots);

  @override
  bool operator ==(Object other) =>
      other is FxBank &&
      id == other.id &&
      name == other.name &&
      slots.length == other.slots.length &&
      slots.indexed.every((entry) => entry.$2 == other.slots[entry.$1]);

  @override
  int get hashCode => Object.hash(id, name, Object.hashAll(slots));
}

/// Controller configuration and current capture status.
class FxControllers {
  const FxControllers({
    this.banks = const [],
    this.miniEnabled = false,
    this.miniBank = '',
    this.apc40Bank = '',
    this.apc40Waiting = const [],
    this.miniActive = false,
    this.miniSelected = '',
    this.miniWaiting = const [],
    this.revision = '',
  });

  factory FxControllers.fromJson(Json json) => FxControllers(
    banks: json.list('banks', FxBank.fromJson),
    miniEnabled: json.boolean('miniEnabled'),
    miniBank: json.str('miniBank'),
    apc40Bank: json.str('apc40Bank'),
    apc40Waiting: json.intList('apc40Waiting'),
    miniActive: json.boolean('miniActive'),
    miniSelected: json.str('miniSelected'),
    miniWaiting: json.intList('miniWaiting'),
    revision: json.str('revision'),
  );

  final List<FxBank> banks;
  final bool miniEnabled, miniActive;
  final String miniBank, apc40Bank, miniSelected, revision;
  final List<int> apc40Waiting, miniWaiting;
}

const fxMiniFaders = ['Size', 'Spread', 'Speed', 'Effect', 'Heads', 'Mirror', 'Spread order'];

extension EffectsControllersApi on SxClient {
  Future<FxControllers> effectsControllers() => get('/api/effects/controllers', FxControllers.fromJson);
  Future<FxControllers> effectsControllersSave({
    required List<FxBank> banks,
    required bool miniEnabled,
    required String miniBank,
    required String baseRevision,
  }) => post('/api/effects/controllers/save', {
    'banks': [for (final bank in banks) bank.toJson()],
    'miniEnabled': miniEnabled,
    'miniBank': miniBank,
    'baseRevision': baseRevision,
  }, FxControllers.fromJson);
  Future<FxControllers> effectsMiniLayer(bool active) => post('/api/effects/controllers/mini', {'active': active}, FxControllers.fromJson);
  Future<FxControllers> effectsApc40Bank(String id) => post('/api/effects/controllers/apc40', {'bank': id}, FxControllers.fromJson);
}
