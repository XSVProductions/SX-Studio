import 'client.dart';
import 'json.dart';
import 'presets.dart';
import 'remote.dart';

// THE ONE-COLOUR DROP ENGINE: the music detector's builds, gaps and drops,
// played on the SX Player through presets. Builds tighten the zoom and lift
// the level, the gap goes dark, and the drop snaps every head to one look in
// one colour with a white hit. Kept per show in sx_drop.json. New in SX Studio.

/// The palette modes, by key, with the name the screen shows.
const dropPalettes = {'single': 'Single colour', 'accent': 'Colour and white', 'couple': 'Couple palette'};

/// The drop engine's phases, by key, with the name the status shows.
const dropPhases = {'idle': 'Waiting', 'build': 'Build', 'gap': 'Gap', 'drop': 'Drop'};

/// ShowXpress button titles for the two palette slots (keyed by live page),
/// the held look, and the white hit. Empty mappings leave the board alone.
class DropSxSettings {
  const DropSxSettings({this.colour1 = const {}, this.colour2 = const {}, this.look = '', this.flash = ''});

  factory DropSxSettings.fromJson(Json json) {
    Map<String, String> colour(String key) => {
      for (final MapEntry(:key, :value) in json.obj(key).entries)
        if (key.trim().isNotEmpty && value is String && value.trim().isNotEmpty) key.trim(): value.trim(),
    };
    return DropSxSettings(colour1: colour('colour1'), colour2: colour('colour2'), look: json.str('look').trim(), flash: json.str('flash').trim());
  }

  final Map<String, String> colour1, colour2;
  final String look, flash;

  bool get configured => colour1.isNotEmpty || colour2.isNotEmpty || look.isNotEmpty || flash.isNotEmpty;

  Json toJson() => {'colour1': colour1, 'colour2': colour2, 'look': look, 'flash': flash};

  @override
  bool operator ==(Object other) =>
      other is DropSxSettings && _same(colour1, other.colour1) && _same(colour2, other.colour2) && look == other.look && flash == other.flash;

  @override
  int get hashCode => Object.hash(
    Object.hashAllUnordered(colour1.entries.map((e) => Object.hash(e.key, e.value))),
    Object.hashAllUnordered(colour2.entries.map((e) => Object.hash(e.key, e.value))),
    look,
    flash,
  );
}

/// How the drop engine plays, for one show.
class DropSettings {
  const DropSettings({
    this.on = false,
    this.auto = true,
    this.hold = true,
    this.palette = 'accent',
    this.colour1 = presetTonight,
    this.colour2 = presetWhite,
    this.position = '',
    this.beam = '',
    this.depth = 75,
    this.holdBars = 8,
    this.sx = const DropSxSettings(),
  });

  factory DropSettings.fromJson(Json j) {
    const d = DropSettings();
    String s(String k, String def) => j.containsKey(k) ? j.str(k).trim() : def;
    return DropSettings(
      on: j.boolean('on'),
      auto: j.containsKey('auto') ? j.boolean('auto') : d.auto,
      hold: j.containsKey('hold') ? j.boolean('hold') : d.hold,
      palette: dropPalettes.containsKey(j.str('palette')) ? j.str('palette') : d.palette,
      colour1: s('colour1', d.colour1),
      colour2: s('colour2', d.colour2),
      position: s('position', d.position),
      beam: s('beam', d.beam),
      depth: j.containsKey('depth') ? j.integer('depth').clamp(0, 100).toInt() : d.depth,
      holdBars: j.containsKey('holdBars') ? j.integer('holdBars').clamp(1, 64).toInt() : d.holdBars,
      sx: DropSxSettings.fromJson(j.obj('sx')),
    );
  }

  /// Plays at all. Off: the detector still presses its ShowXpress buttons, the SX Player gets nothing from here.
  final bool on;

  /// A drop the detector hears fires the drop. Off: only Arm Drop and Fire Drop Now do.
  final bool auto;

  /// Between drops too, every colour head stays on [colour1]: no rainbow from the scenes.
  /// Off: the scenes' colours play until a build starts.
  final bool hold;

  /// A key of [dropPalettes].
  /// - `single`: everything in [colour1], the hit too.
  /// - `accent`: [colour1], with the hit and the build's snares in white.
  /// - `couple`: [colour1] and [colour2], swapping every bar of the drop.
  final String palette;

  /// Colour preset ids. [colour2] is only used by the couple palette.
  final String colour1, colour2;

  /// Position and beam preset ids the drop snaps to. Empty: the heads keep the scene's.
  final String position, beam;

  /// 0 to 100: how far builds tighten the zoom and how dark they start and the gap goes.
  final int depth;

  /// How many bars the drop look holds before the scenes take over again.
  final int holdBars;

  /// Optional ShowXpress mappings. The SX Player resolves the presets instead.
  final DropSxSettings sx;

  DropSettings copyWith({
    bool? on,
    bool? auto,
    bool? hold,
    String? palette,
    String? colour1,
    String? colour2,
    String? position,
    String? beam,
    int? depth,
    int? holdBars,
    DropSxSettings? sx,
  }) => DropSettings(
    on: on ?? this.on,
    auto: auto ?? this.auto,
    hold: hold ?? this.hold,
    palette: palette ?? this.palette,
    colour1: colour1 ?? this.colour1,
    colour2: colour2 ?? this.colour2,
    position: position ?? this.position,
    beam: beam ?? this.beam,
    depth: depth ?? this.depth,
    holdBars: holdBars ?? this.holdBars,
    sx: sx ?? this.sx,
  );

  Json _values() => {
    'on': on,
    'auto': auto,
    'hold': hold,
    'palette': palette,
    'colour1': colour1,
    'colour2': colour2,
    'position': position,
    'beam': beam,
    'depth': depth,
    'holdBars': holdBars,
  };

  Json toJson() => {..._values(), if (sx.configured) 'sx': sx.toJson()};

  @override
  bool operator ==(Object other) => other is DropSettings && sx == other.sx && _same(_values(), other._values());

  @override
  int get hashCode => Object.hash(on, auto, hold, palette, colour1, colour2, position, beam, depth, holdBars, sx);
}

/// What the drop engine wants on the rig now. The SX Player's preset layer
/// plays it over the scenes. Also the status the Drop card shows.
class DropState {
  const DropState({
    this.phase = 'idle',
    this.armed = false,
    this.stage = 0,
    this.colour = '',
    this.position = '',
    this.beam = '',
    this.white = false,
    this.tighten = 0,
    this.level = 1,
    this.fadeS = 0,
    this.barsLeft = 0,
  });

  factory DropState.fromJson(Json j) => DropState(
    phase: dropPhases.containsKey(j.str('phase')) ? j.str('phase') : 'idle',
    armed: j.boolean('armed'),
    stage: j.integer('stage').clamp(0, 3).toInt(),
    colour: j.str('colour'),
    position: j.str('position'),
    beam: j.str('beam'),
    white: j.boolean('white'),
    tighten: j.number('tighten').clamp(0, 1).toDouble(),
    level: j.containsKey('level') ? j.number('level').clamp(0, 1).toDouble() : 1,
    fadeS: j.number('fadeS').clamp(0, 60).toDouble(),
    barsLeft: j.integer('barsLeft'),
  );

  /// A key of [dropPhases]. `idle`: the engine puts out [colour] only (the colour hold), or nothing.
  final String phase;

  /// The next downbeat fires the drop (Arm Drop).
  final bool armed;

  /// The build level, 0 to 3. Only climbs during a build.
  final int stage;

  /// The colour preset id to play now, or '' for the scene's. [white] wins over it.
  final String colour;

  /// The position and beam preset ids to play now, or '' for the scene's.
  final String position, beam;

  /// The hit: every head white (or [colour] at full in the single palette, which says so by leaving this false).
  final bool white;

  /// 0 to 1: how far to close the zoom from the scene's toward tight.
  final double tighten;

  /// 0 to 1: the level to scale the scene's dimmers by.
  final double level;

  /// How long to fade to this state, in seconds. 0: snap.
  final double fadeS;

  /// Bars the drop look still holds.
  final int barsLeft;

  bool get idle => phase == 'idle';

  Json toJson() => {
    'phase': phase,
    'armed': armed,
    'stage': stage,
    'colour': colour,
    'position': position,
    'beam': beam,
    'white': white,
    'tighten': tighten,
    'level': level,
    'fadeS': fadeS,
    'barsLeft': barsLeft,
  };

  @override
  bool operator ==(Object other) => other is DropState && _same(toJson(), other.toJson());

  @override
  int get hashCode => Object.hash(phase, armed, stage, colour, position, beam, white, tighten, level, fadeS, barsLeft);
}

bool _same(Json a, Json b) => a.length == b.length && a.entries.every((e) => b[e.key] == e.value);

/// The Drop card's saved settings, transport and available looks.
class DropInfo {
  const DropInfo({
    this.settings = const DropSettings(),
    this.state = const DropState(),
    this.presets = const [],
    this.playing = false,
    this.blackout = false,
    this.detectorSection = '',
    this.showXpress = false,
    this.sxError = '',
    this.sxButtons = const [],
  });
  factory DropInfo.fromJson(Json j) => DropInfo(
    settings: DropSettings.fromJson(j.obj('settings')),
    state: DropState.fromJson(j.obj('state')),
    presets: j.list('presets', Preset.fromJson),
    playing: j.boolean('playing'),
    blackout: j.boolean('blackout'),
    detectorSection: j.str('detectorSection'),
    showXpress: j.boolean('showXpress'),
    sxError: j.str('sxError'),
    sxButtons: j.list('sxButtons', PressedOnAir.fromJson),
  );
  final DropSettings settings;
  final DropState state;
  final List<Preset> presets;
  final bool playing, blackout;
  final String detectorSection;
  final bool showXpress;
  final String sxError;
  final List<PressedOnAir> sxButtons;
}

extension DropApi on SxClient {
  Future<DropInfo> drop({bool presets = false}) => get('/api/drop', DropInfo.fromJson, query: {if (presets) 'presets': '1'});

  /// Only fields sent in [changes] change, so two screens can set different controls.
  Future<DropInfo> dropSave(Json changes) => post('/api/drop/save', {'settings': changes}, DropInfo.fromJson);
  Future<DropInfo> dropArm(bool on) => post('/api/drop/arm', {'on': on}, DropInfo.fromJson);
  Future<DropInfo> dropFire() => post('/api/drop/fire', const {}, DropInfo.fromJson);
}
