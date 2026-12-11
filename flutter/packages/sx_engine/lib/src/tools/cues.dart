import 'dart:convert';
import 'dart:io';

import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';

import '../player/player_commands.dart';
import '../player/player_links.dart';
import '../player/player_show.dart';
import '../server/edit_revision.dart';
import '../show/show_env.dart';
import '../show/text_files.dart';
import 'effects.dart';
import 'presets.dart';

// THE CUES TAB: lists of looks stepped through with GO, for the formalities
// (see the cue lists in `player/player_core.dart`), and hotkeys that turn
// several buttons on together or work a cue list. Kept in the settings
// folder. The player is sent them when it starts and after each save.
// ShowXpress has no cue lists, so they stop when the show goes back to
// ShowXpress: what is playing then carries over as buttons. New in SX Studio.

/// The cues file in the settings folder.
File cuesFile(String settingsFolder) => File(p.join(settingsFolder, 'cues.json'));

/// The most lists, and the most cues in one.
const cueListMax = 40, cueMax = 200;

/// Why Go and Back can't work without the player.
const cuesNeedPlayer = 'Cues play on the SX Player only. Start it on the SX Player tab.';

/// A player that was running could not accept a cue or hotkey command.
const cuesPlayerRefused = 'SX Player did not accept the action. Check the player and try again.';

/// The Cues tab's state and the link to the player.
class CueControl implements PlayerCuesLink {
  CueControl({
    required this.show,
    required String settingsFolder,
    required this.player,
    this.ownPages,
    this.effects,
    this.onDrop,
    this.workspaceSettings,
    this.safety,
    this.onNight,
  }) : _settingsFolder = settingsFolder {
    reloadWorkspace();
  }

  /// Reloads the lists scoped to the active project.
  void reloadWorkspace() {
    final (l, k) = _read();
    _lists = l;
    _keys = k;
  }

  /// The show. Throws `ToolError` when there is none.
  final ShowEnv Function() show;
  final String _settingsFolder;
  final String Function()? workspaceSettings;
  String get settingsFolder => workspaceSettings?.call() ?? _settingsFolder;

  /// The SX Player, or null when the area isn't there.
  final PlayerControl? Function() player;

  /// The SX Player's own pages, or null when there are none.
  final List<PlayerPageSpec> Function()? ownPages;

  final EffectsControl? Function()? effects;
  final void Function(bool fire)? onDrop;

  /// MC duck and photo lock, or null when gig safety isn't there.
  final GigSafetyLink? Function()? safety;

  /// Next ([forward]) or previous moment of the night.
  final void Function(bool forward)? onNight;

  late List<CueList> _lists;
  late List<Hotkey> _keys;

  List<CueList> get lists => List.unmodifiable(_lists);
  List<Hotkey> get keys => List.unmodifiable(_keys);

  (List<CueList>, List<Hotkey>) _read() {
    try {
      final j = jsonDecode(readText(cuesFile(settingsFolder).path));
      if (j is Map<String, Object?>) return (j.list('lists', CueList.fromJson), j.list('keys', Hotkey.fromJson));
    } on Object {
      // none yet, or unreadable: none
    }
    return (const [], const []);
  }

  /// The show's pages and the player's own, by title, read again when live.ini changes.
  List<CuePage> _pages() {
    var key = '';
    ShowEnv? env;
    try {
      env = show();
      final live = env.file('Live/live.ini');
      key = '${env.root}|${live.existsSync() ? live.lastModifiedSync().microsecondsSinceEpoch : 0}';
    } on ToolError {
      env = null;
    }
    if (env != null && key != _pagesKey) {
      _pagesKey = key;
      _showPages = const [];
      try {
        final j = playerList(env);
        _showPages = [
          for (final pg in j['pages']! as List)
            CuePage(
              name: '${(pg as Map)['name']}',
              titles: [
                for (final b in pg['buttons'] as List)
                  if ('${(b as Map)['title']}'.trim().isNotEmpty) '${b['title']}'.trim(),
              ],
            ),
        ];
      } on Exception {
        // a broken live.ini: the screen shows no buttons to pick
      }
    }
    return [
      ..._showPages,
      for (final (i, pg) in (ownPages?.call() ?? const <PlayerPageSpec>[]).indexed)
        CuePage(
          name: 'SX Player page ${i + 1}',
          titles: [
            for (final b in pg.buttons)
              if (b.title.trim().isNotEmpty) b.title.trim(),
          ],
        ),
    ];
  }

  /// Titles that are no longer on the show's board or on an SX Player page.
  Iterable<String> missingButtons(Iterable<String> titles) {
    final available = {
      for (final page in _pages())
        for (final title in page.titles) title.toLowerCase(),
    };
    return titles.where((title) => !available.contains(title.trim().toLowerCase()));
  }

  String _pagesKey = '-';
  List<CuePage> _showPages = const [];

  Json _config(List<CueList> lists, List<Hotkey> keys) => {
    'lists': [for (final list in lists) list.toJson()],
    'keys': [for (final key in keys) key.toJson()],
  };

  /// What the Cues tab shows.
  CuesInfo info() {
    final pl = player();
    final playing = pl?.running ?? false;
    final st = playing ? pl!.status?.json : null;
    final pages = _pages();
    CueNow? now;
    if (st?['cue'] case final Map<String, Object?> c) now = CueNow.fromJson(c);
    // section to title, to name what is playing now
    final bySec = <String, String>{};
    if (st != null) {
      try {
        final j = playerList(show());
        for (final pg in j['pages']! as List) {
          for (final b in (pg as Map)['buttons'] as List) {
            bySec['${(b as Map)['sec']}'.toLowerCase()] = '${b['title']}'.trim();
          }
        }
      } on Exception {
        // no show: no titles
      }
      for (final pg in ownPages?.call() ?? const <PlayerPageSpec>[]) {
        for (final b in pg.buttons) {
          bySec[b.id.toLowerCase()] = b.title.trim();
        }
      }
    }
    final on = <String>[
      for (final s in PlayerStatus(st ?? const {}).on)
        if (bySec[s.toLowerCase()] case final t? when t.isNotEmpty) t,
    ];
    Map<String, String> presetNames = const {};
    try {
      presetNames = {for (final p in presetsById(show()).values) p.id: p.name};
    } on Exception {
      // A missing show or unavailable preset book does not stop a cue from playing.
    }
    return CuesInfo(
      lists: lists,
      keys: keys,
      now: now,
      playing: playing,
      pages: pages,
      effects: effects?.call()?.slots ?? const [],
      presetNames: presetNames,
      presetKeysOn: st?.strList('presetKeysOn') ?? const [],
      playingPresets: st?.list('playingPresets', PresetRef.fromJson) ?? const [],
      on: on,
      revision: configurationRevision(_config(_lists, _keys)),
      error: st == null ? '' : '${st['err'] ?? ''}',
    );
  }

  /// Saves every list and hotkey, checked. Throws `ToolError` for one the
  /// player can't take.
  CuesInfo save(List<CueList> lists, List<Hotkey> keys) {
    if (lists.length > cueListMax) throw ToolError('At most $cueListMax cue lists.');
    final ids = <String>{};
    for (final l in lists) {
      if (!RegExp(r'^c\d{1,6}$').hasMatch(l.id) || !ids.add(l.id)) throw ToolError('A cue list has a bad id: ${l.id}.');
      if (l.name.isEmpty) throw ToolError('Give every cue list a name.');
      for (final cue in l.cues) {
        _checkPresets(cue.presets);
      }
      if (l.cues.length > cueMax) throw ToolError('${l.name}: at most $cueMax cues.');
    }
    final used = <String>{};
    for (final k in keys) {
      if (!hotkeyRx.hasMatch(k.key)) throw ToolError('A hotkey has to be a letter, a digit, Space, F1 to F12, Page Up or Down, an arrow or Enter.');
      if (!used.add(k.key)) throw ToolError('Two hotkeys use ${hotkeyText(k.key)}.');
      if ((k.does == 'go' || k.does == 'back') && !ids.contains(k.list)) throw ToolError('Hotkey ${hotkeyText(k.key)}: pick its cue list.');
      if (k.does == 'effect' &&
          effects?.call()?.slotById(k.effectId) == null &&
          !_keys.any((old) => old.key == k.key && old.does == 'effect' && old.effectId == k.effectId)) {
        throw ToolError('Hotkey ${hotkeyText(k.key)}: pick its effect.');
      }
      if (k.does == 'looks') {
        _checkPresets(k.presets);
        if (k.looks.isEmpty && k.presets.isEmpty) throw ToolError('Hotkey ${hotkeyText(k.key)}: pick its buttons or presets.');
      }
    }
    if (keys.length > 60) throw ToolError('At most 60 hotkeys.');
    Directory(settingsFolder).createSync(recursive: true);
    final j = _config(lists, keys);
    writeTextSafely(cuesFile(settingsFolder).path, const JsonEncoder.withIndent('  ').convert(j), bom: false);
    _lists = List.of(lists);
    _keys = List.of(keys);
    _push();
    return info();
  }

  void _checkPresets(List<PresetRef> refs) {
    if (refs.length > 24) throw ToolError('Use up to 24 presets in one cue or hotkey.');
    if (refs.any((ref) => ref.preset.isEmpty || ref.preset.length > 80 || ref.group.length > 120)) {
      throw ToolError('Choose a preset and a valid fixture group.');
    }
  }

  CueList _list(String id) => _lists.where((l) => l.id == id).firstOrNull ?? (throw ToolError('That cue list is gone. Reload the page.'));

  void _send(PlayerCommand c) {
    final pl = player();
    if (pl == null || !pl.running) throw ToolError(cuesNeedPlayer);
    if (!pl.send(c)) throw ToolError(cuesPlayerRefused);
  }

  /// GO: the next cue of [list], or cue [n] (0-based).
  void go(String list, int? n) {
    final l = _list(list);
    if (l.cues.isEmpty) throw ToolError('${l.name} has no cues yet.');
    if (n != null && (n < 0 || n >= l.cues.length)) throw ToolError('${l.name} has no cue ${n + 1}.');
    _send(CueGoCommand(list, n));
  }

  /// Back one cue.
  void back(String list) {
    _list(list);
    _send(CueBackCommand(list));
  }

  /// Stops the list playing.
  void release() => _send(const CueReleaseCommand());

  /// Presses hotkey [key]. Throws `ToolError` for a key with nothing on it.
  void press(String key) {
    final k = _keys.where((h) => h.key == key.toLowerCase()).firstOrNull;
    if (k == null) throw ToolError('No hotkey is ${hotkeyText(key.toLowerCase())}.');
    run(k);
  }

  /// Does what [k] does: a hotkey's press, or a moment of the night entered
  /// ([on] true) or left ([on] false). Toggles when [on] is null. One-shot
  /// actions (GO, Back, Release, the drop, the rail) only run when [on] isn't
  /// false. [stackKey] names the player's preset layer, the hotkey's key when null.
  void run(Hotkey k, {bool? on, String? stackKey}) {
    if (on == false && const {'go', 'back', 'release', 'dropArm', 'dropFire', 'nightNext', 'nightBack'}.contains(k.does)) return;
    switch (k.does) {
      case 'go':
        go(k.list, null);
      case 'back':
        back(k.list);
      case 'release':
        release();
      case 'dropArm':
      case 'dropFire':
        final drop = onDrop;
        if (drop == null) throw ToolError('The drop engine is unavailable.');
        drop(k.does == 'dropFire');
      case 'nightNext':
      case 'nightBack':
        final night = onNight;
        if (night == null) throw ToolError('Run the night is unavailable.');
        night(k.does == 'nightNext');
      case 'mcDuck':
      case 'photoLock':
        final gig = safety?.call();
        if (gig == null) throw ToolError('Gig safety is unavailable in this version.');
        k.does == 'mcDuck' ? gig.mcDuck(on: on) : gig.photoLock(on: on);
      case 'effect':
        if (player()?.running != true) throw ToolError(cuesNeedPlayer);
        final control = effects?.call();
        if (control?.slotById(k.effectId) == null) throw ToolError('That effect was removed. Pick another effect.');
        control!.change(k.effectId, (s) => s.copyWith(on: on ?? !s.on));
      default:
        if (k.looks.isEmpty && k.presets.isEmpty) return;
        _send(StackCommand(k.looks, k.fade, k.only, key: stackKey ?? k.key, presets: k.presets, on: on));
    }
  }

  /// A list has cues, so GO from a controller does something.
  bool get hasCues => _lists.any((l) => l.cues.isNotEmpty);

  /// GO, Back or Release from the APC40 ([does]): on the list playing, or
  /// else the first list with cues.
  void pressFromController(String does) {
    final pl = player();
    final c = pl != null && pl.running ? pl.status?.json['cue'] : null;
    final playing = c is Map<String, Object?> ? CueNow.fromJson(c).list : null;
    final id = _lists.any((l) => l.id == playing) ? playing! : _lists.where((l) => l.cues.isNotEmpty).firstOrNull?.id;
    if (does == 'release') return release();
    if (id == null) throw ToolError('No cue list has cues yet.');
    if (does == 'back') return back(id);
    go(id, null);
  }

  void _push() {
    final pl = player();
    if (pl != null && pl.running) pl.send(CuesCommand(lists, keys));
  }

  @override
  void playerStarted() => _push();
}
