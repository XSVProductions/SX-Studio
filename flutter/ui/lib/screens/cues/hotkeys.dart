import 'dart:async';

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'package:sx_api/sx_api.dart';

import '../../app_state.dart';
import '../../theme.dart';
import '../../widgets/sx_widgets.dart';

// Hotkeys: a key on the laptop (or a pad on the screen, for a touchscreen or
// a phone) that turns several buttons on together, or works a cue list. The
// SX Player tab and the Cues tab both show the pads and take the keys.
// New in SX Studio.

/// The keys SX Studio's hotkeys use now. The SX Player tab leaves these to
/// the hotkeys rather than pressing a ShowXpress button with the same key.
final hotkeysInUse = <String>{};

/// Every key a hotkey can be, in the order the menu shows them.
final hotkeyKeys = [
  for (var c = 'a'.codeUnitAt(0); c <= 'z'.codeUnitAt(0); c++) String.fromCharCode(c),
  for (var d = 0; d <= 9; d++) '$d',
  'space',
  for (var f = 1; f <= 12; f++) 'f$f',
  // what foot pedals and page turners send
  'pagedown', 'pageup', 'right', 'left', 'down', 'up', 'enter',
];

final _pedalKeys = <LogicalKeyboardKey, String>{
  LogicalKeyboardKey.pageDown: 'pagedown',
  LogicalKeyboardKey.pageUp: 'pageup',
  LogicalKeyboardKey.arrowRight: 'right',
  LogicalKeyboardKey.arrowLeft: 'left',
  LogicalKeyboardKey.arrowDown: 'down',
  LogicalKeyboardKey.arrowUp: 'up',
  LogicalKeyboardKey.enter: 'enter',
  LogicalKeyboardKey.numpadEnter: 'enter',
};

const _fKeys = [
  LogicalKeyboardKey.f1,
  LogicalKeyboardKey.f2,
  LogicalKeyboardKey.f3,
  LogicalKeyboardKey.f4,
  LogicalKeyboardKey.f5,
  LogicalKeyboardKey.f6,
  LogicalKeyboardKey.f7,
  LogicalKeyboardKey.f8,
  LogicalKeyboardKey.f9,
  LogicalKeyboardKey.f10,
  LogicalKeyboardKey.f11,
  LogicalKeyboardKey.f12,
];

/// The hotkey name of a key press, or null for one a hotkey can't be (or
/// one held with Ctrl, Alt or the Windows key, which belong to the app).
String? hotkeyOf(KeyEvent e) {
  if (e is! KeyDownEvent) return null;
  final kb = HardwareKeyboard.instance;
  if (kb.isControlPressed || kb.isAltPressed || kb.isMetaPressed) return null;
  final l = e.logicalKey;
  if (l == LogicalKeyboardKey.space) return 'space';
  final f = _fKeys.indexOf(l);
  if (f >= 0) return 'f${f + 1}';
  if (_pedalKeys[l] case final k?) return k;
  final c = (e.character ?? '').toLowerCase();
  return RegExp(r'^[a-z0-9]$').hasMatch(c) ? c : null;
}

/// True while a text field has the keyboard: keys are typing then.
bool typingNow() => FocusManager.instance.primaryFocus?.context?.findAncestorWidgetOfExactType<EditableText>() != null;

/// Fade times offered, in seconds.
const cueFades = [0.0, 0.5, 1.0, 2.0, 3.0, 5.0, 8.0, 10.0, 15.0, 20.0, 30.0, 60.0];

/// Waits offered, in seconds. 0 waits for GO.
const cueWaits = [0.0, 1.0, 2.0, 3.0, 5.0, 10.0, 15.0, 20.0, 30.0, 45.0, 60.0, 90.0, 120.0, 180.0, 300.0, 600.0];

/// "2 s", "1.5 s", "2 min".
String secsText(double s) {
  if (s >= 60 && s % 60 == 0) return '${(s / 60).round()} min';
  return '${s == s.roundToDouble() ? s.round() : s} s';
}

/// A fade time as a menu: Snap, 0.5 s ... 1 min, and the value itself when
/// it is none of those.
Map<double, String> fadeItems(double v) => {
  for (final f in {...cueFades, v}.toList()..sort()) f: f == 0 ? 'Snap' : secsText(f),
};

/// A wait as a menu.
Map<double, String> waitItems(double v) => {
  for (final w in {...cueWaits, v}.toList()..sort()) w: w == 0 ? 'Waits for GO' : 'After ${secsText(w)}',
};

/// Waits for the user to press a key or a foot pedal, and answers its hotkey
/// name. Keys in [taken] are refused with a note. Null when cancelled.
Future<String?> learnHotkey(BuildContext context, Set<String> taken) => showDialog<String>(
  context: context,
  builder: (context) => _LearnDialog(taken: taken),
);

class _LearnDialog extends StatefulWidget {
  const _LearnDialog({required this.taken});

  final Set<String> taken;

  @override
  State<_LearnDialog> createState() => _LearnDialogState();
}

class _LearnDialogState extends State<_LearnDialog> {
  var _note = '';

  @override
  void initState() {
    super.initState();
    HardwareKeyboard.instance.addHandler(_onKey);
  }

  @override
  void dispose() {
    HardwareKeyboard.instance.removeHandler(_onKey);
    super.dispose();
  }

  bool _onKey(KeyEvent e) {
    if (e is KeyDownEvent && e.logicalKey == LogicalKeyboardKey.escape) return false;
    final k = hotkeyOf(e);
    if (k == null) return e is KeyDownEvent;
    if (widget.taken.contains(k)) {
      setState(() => _note = '${hotkeyText(k)} is already a hotkey. Press another.');
    } else {
      Navigator.pop(context, k);
    }
    return true;
  }

  @override
  Widget build(BuildContext context) => AlertDialog(
    title: Text('Press your pedal', style: Sx.title),
    content: SizedBox(
      width: 380,
      child: Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text('Press the foot pedal, page turner or key this hotkey should use.', style: Sx.sub),
          const SizedBox(height: 8),
          Text('Letters, digits, Space, F1 to F12, Page Up, Page Down, the arrows and Enter work.', style: Sx.sub),
          if (_note.isNotEmpty) ...[const SizedBox(height: 10), Text(_note, style: TextStyle(color: Sx.amber, fontSize: 13))],
        ],
      ),
    ),
    actions: [TextButton(onPressed: () => Navigator.pop(context), child: const Text('Cancel'))],
  );
}

/// Lets the user pick buttons by title from the show's pages and the
/// player's own. Null when cancelled.
Future<List<String>?> pickButtons(BuildContext context, List<CuePage> pages, List<String> picked) => showDialog<List<String>>(
  context: context,
  builder: (context) => _PickDialog(pages: pages, picked: picked),
);

class _PickDialog extends StatefulWidget {
  const _PickDialog({required this.pages, required this.picked});

  final List<CuePage> pages;
  final List<String> picked;

  @override
  State<_PickDialog> createState() => _PickDialogState();
}

class _PickDialogState extends State<_PickDialog> {
  late final _on = [...widget.picked];

  @override
  Widget build(BuildContext context) {
    final pages = [
      for (final p in widget.pages)
        if (p.titles.isNotEmpty) p,
    ];
    return AlertDialog(
      title: Text('Pick the buttons', style: Sx.title),
      contentPadding: const EdgeInsets.fromLTRB(16, 12, 16, 0),
      content: SizedBox(
        width: 520,
        height: MediaQuery.sizeOf(context).height * .6,
        child: pages.isEmpty
            ? Text('The show has no buttons to pick. Is a show picked in Settings?', style: Sx.sub)
            : ListView(
                children: [
                  for (final p in pages) ...[
                    Padding(
                      padding: const EdgeInsets.fromLTRB(2, 12, 2, 6),
                      child: Text(p.name.toUpperCase(), style: Sx.label),
                    ),
                    Wrap(
                      spacing: 8,
                      runSpacing: 8,
                      children: [
                        for (final t in p.titles.toSet())
                          _Chip(t, on: _on.contains(t), onTap: () => setState(() => _on.contains(t) ? _on.remove(t) : _on.add(t))),
                      ],
                    ),
                  ],
                ],
              ),
      ),
      actions: [
        Text(_on.isEmpty ? 'None picked' : '${_on.length} picked', style: Sx.sub),
        TextButton(onPressed: () => Navigator.pop(context), child: const Text('Cancel')),
        FilledButton(onPressed: () => Navigator.pop(context, _on), child: const Text('Done')),
      ],
    );
  }
}

/// A button title to tap on or off. Tall enough for a finger.
class _Chip extends StatelessWidget {
  const _Chip(this.text, {required this.on, required this.onTap});

  final String text;
  final bool on;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) => Material(
    color: Colors.transparent,
    child: InkWell(
      borderRadius: BorderRadius.circular(8),
      onTap: onTap,
      child: Container(
        constraints: const BoxConstraints(minHeight: 40),
        padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
        decoration: on
            ? Sx.tint(Sx.accent, radius: 8)
            : BoxDecoration(
                color: Sx.well,
                borderRadius: BorderRadius.circular(8),
                border: Border.all(color: Sx.line),
              ),
        child: Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            if (on) ...[Icon(Icons.check, size: 16, color: Sx.accent), const SizedBox(width: 6)],
            Text(text, style: TextStyle(color: on ? Sx.text : Sx.text2, fontSize: 13)),
          ],
        ),
      ),
    ),
  );
}

/// The picked buttons as small tags, with a way to take one out.
class LookTags extends StatelessWidget {
  const LookTags({super.key, required this.looks, required this.missing, this.onRemove});

  final List<String> looks;

  /// Titles not in the show now: shown in amber.
  final Set<String> missing;
  final ValueChanged<String>? onRemove;

  @override
  Widget build(BuildContext context) {
    if (looks.isEmpty) return Text('No buttons yet.', style: TextStyle(color: Sx.amber, fontSize: 12.5));
    return Wrap(
      spacing: 6,
      runSpacing: 6,
      children: [
        for (final t in looks)
          Container(
            padding: EdgeInsets.fromLTRB(9, 4, onRemove == null ? 9 : 2, 4),
            decoration: Sx.tint(missing.contains(t) ? Sx.amber : Sx.blue, radius: 6),
            child: Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                Text(missing.contains(t) ? '$t (not in the show)' : t, style: TextStyle(color: Sx.text, fontSize: 12.5)),
                if (onRemove != null)
                  InkWell(
                    onTap: () => onRemove!(t),
                    child: Padding(
                      padding: const EdgeInsets.all(4),
                      child: Icon(Icons.close, size: 15, color: Sx.dim),
                    ),
                  ),
              ],
            ),
          ),
      ],
    );
  }
}

/// What a hotkey pad says under its key.
String hotkeyLabel(Hotkey k, List<CueList> lists, [List<FxSlot> effects = const [], Map<String, String> presets = const {}]) {
  if (k.name.isNotEmpty) return k.name;
  final list = lists.where((l) => l.id == k.list).firstOrNull?.name ?? 'cue list';
  return switch (k.does) {
    'go' => 'GO $list',
    'back' => 'Back $list',
    'release' => 'Release cues',
    'dropArm' => 'Arm Drop',
    'dropFire' => 'Fire Drop Now',
    'nightNext' => 'Next Moment',
    'nightBack' => 'Previous Moment',
    'mcDuck' => 'MC Duck',
    'photoLock' => 'Photo Lock',
    'effect' => fxKinds[effects.where((s) => s.id == k.effectId).firstOrNull?.kind] ?? 'Unassigned effect',
    _ => [...k.looks, for (final ref in k.presets) presets[ref.preset] ?? 'Missing preset'].join(', '),
  };
}

/// The hotkeys as pads, and the keyboard taking them while [tab] is on
/// show. With [info] the parent loads and passes it in; without, the card
/// loads it itself and reads it again every 1.5 s while [tab] is on show.
class HotkeysCard extends StatefulWidget {
  const HotkeysCard({super.key, required this.tab, this.info, this.onPressed, this.onEdit});

  final String tab;
  final CuesInfo? info;

  /// The answer after a pad or key, for a parent that passes [info].
  final ValueChanged<CuesInfo>? onPressed;

  /// Opens the editor when this card is already on the Cues tab.
  final VoidCallback? onEdit;

  @override
  State<HotkeysCard> createState() => _HotkeysCardState();
}

class _HotkeysCardState extends State<HotkeysCard> {
  late final AppState _app = AppScope.read(context);
  CuesInfo? _own;
  Timer? _poll;
  var _error = '';
  var _visible = false;
  bool _sending = false;
  int _request = 0;

  /// Pads folded away on the player (this computer's choice). Keys still work.
  var _folded = false;

  CuesInfo? get _info => widget.info ?? _own;

  @override
  void initState() {
    super.initState();
    HardwareKeyboard.instance.addHandler(_onKey);
    _app.addListener(_onApp);
    _onApp();
    if (widget.tab != 'cues') unawaited(_loadFolded());
  }

  static const _foldKey = 'sxh_hk_folded';

  Future<void> _loadFolded() async {
    final p = await SharedPreferences.getInstance();
    if (mounted && (p.getBool(_foldKey) ?? false)) setState(() => _folded = true);
  }

  Future<void> _fold() async {
    setState(() => _folded = !_folded);
    final p = await SharedPreferences.getInstance();
    await p.setBool(_foldKey, _folded);
  }

  @override
  void dispose() {
    _poll?.cancel();
    HardwareKeyboard.instance.removeHandler(_onKey);
    _app.removeListener(_onApp);
    super.dispose();
  }

  void _onApp() {
    final v = _app.tab == widget.tab;
    if (v == _visible) return;
    _visible = v;
    _poll?.cancel();
    _poll = null;
    if (v && widget.info == null) {
      _load();
      _poll = Timer.periodic(const Duration(milliseconds: 1500), (_) => _load());
    }
  }

  void _take(CuesInfo i) {
    hotkeysInUse
      ..clear()
      ..addAll(i.keys.map((k) => k.key));
    if (widget.info == null) _own = i;
    widget.onPressed?.call(i);
  }

  Future<void> _load() async {
    if (_sending) return;
    final request = ++_request;
    try {
      final i = await _app.client.cues();
      if (!mounted || request != _request) return;
      setState(() {
        _take(i);
        _error = '';
      });
    } on ApiException catch (e) {
      if (mounted) setState(() => _error = e.message);
    }
  }

  @override
  void didUpdateWidget(HotkeysCard old) {
    super.didUpdateWidget(old);
    final i = widget.info;
    if (i != null) {
      hotkeysInUse
        ..clear()
        ..addAll(i.keys.map((k) => k.key));
    }
  }

  bool _onKey(KeyEvent e) {
    final i = _info;
    if (!_visible || i == null || !i.playing) return false;
    final k = hotkeyOf(e);
    if (k == null || !i.keys.any((h) => h.key == k)) return false;
    if (typingNow()) return false;
    if (ModalRoute.of(context)?.isCurrent == false) return false;
    _press(k);
    return true;
  }

  Future<void> _press(String k) async {
    if (_sending) return;
    _request++;
    setState(() => _sending = true);
    try {
      final i = await _app.client.cueKey(k);
      if (!mounted) return;
      setState(() {
        _take(i);
        _error = '';
      });
    } on ApiException catch (e) {
      if (mounted) setState(() => _error = e.message);
    } finally {
      if (mounted) setState(() => _sending = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    final i = _info;
    if (i == null) return const SizedBox.shrink();
    final on = i.on.toSet();
    final folded = _folded && widget.tab != 'cues';
    return SxCard(
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          SxHeader(
            'Hotkeys',
            sub: i.keys.isEmpty
                ? 'A key or pad that turns several buttons on together or runs a cue list.'
                : 'Tap a pad or press its key. Pressed again, its buttons go off.',
            actions: [
              if (widget.tab != 'cues') MiniButton(i.keys.isEmpty ? 'Make hotkeys' : 'Edit', icon: Icons.keyboard, onPressed: () => _app.go('cues')),
              if (i.keys.isEmpty && widget.onEdit != null) MiniButton('Make hotkeys', icon: Icons.keyboard, onPressed: widget.onEdit),
              if (widget.tab != 'cues' && i.keys.isNotEmpty)
                MiniButton(folded ? 'Show' : 'Hide', icon: folded ? Icons.arrow_right : Icons.arrow_drop_down, onPressed: () => unawaited(_fold())),
            ],
          ),
          if (i.keys.isNotEmpty && !folded) ...[
            const SizedBox(height: 12),
            Wrap(
              spacing: 10,
              runSpacing: 10,
              children: [
                for (final k in i.keys)
                  HotkeyPad(
                    hotkey: k,
                    label: hotkeyLabel(k, i.lists, i.effects, i.presetNames),
                    lit: k.does == 'effect'
                        ? i.effects.any((s) => s.id == k.effectId && s.on)
                        : k.does == 'looks' && (k.presets.isNotEmpty ? i.presetKeysOn.contains(k.key) : k.looks.isNotEmpty && k.looks.every(on.contains)),
                    onTap: i.playing && !_sending ? () => _press(k.key) : null,
                  ),
              ],
            ),
            if (_sending) Text('Sending hotkey...', style: Sx.sub),
            if (!i.playing) ...[const SizedBox(height: 10), Text('Hotkeys work while the SX Player runs.', style: TextStyle(color: Sx.amber, fontSize: 12.5))],
          ],
          ErrorBox(_error),
        ],
      ),
    );
  }
}

/// One hotkey pad: big enough for a finger, lit while its buttons are on.
class HotkeyPad extends StatelessWidget {
  const HotkeyPad({super.key, required this.hotkey, required this.label, required this.lit, this.onTap});

  final Hotkey hotkey;
  final String label;
  final bool lit;
  final VoidCallback? onTap;

  @override
  Widget build(BuildContext context) {
    final color = switch (hotkey.does) {
      'go' || 'back' => Sx.green,
      'release' => Sx.red,
      _ => Sx.accent,
    };
    return Material(
      color: Colors.transparent,
      child: InkWell(
        borderRadius: BorderRadius.circular(10),
        onTap: onTap,
        child: Container(
          width: 132,
          constraints: const BoxConstraints(minHeight: 76),
          padding: const EdgeInsets.fromLTRB(10, 8, 10, 8),
          decoration: lit
              ? BoxDecoration(
                  color: color.withValues(alpha: .28),
                  borderRadius: BorderRadius.circular(10),
                  border: Border.all(color: color, width: 2),
                )
              : BoxDecoration(
                  color: Sx.well,
                  borderRadius: BorderRadius.circular(10),
                  border: Border.all(color: onTap == null ? Sx.line : color.withValues(alpha: .55)),
                ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              // "Page Down" and "Right arrow" shrink to fit the pad
              FittedBox(
                fit: BoxFit.scaleDown,
                alignment: Alignment.centerLeft,
                child: Text(
                  hotkeyText(hotkey.key),
                  maxLines: 1,
                  style: TextStyle(fontFamily: Sx.display, fontSize: 18, fontWeight: FontWeight.w700, color: onTap == null ? Sx.dim : color),
                ),
              ),
              const SizedBox(height: 4),
              Text(label, style: TextStyle(color: Sx.text, fontSize: 12, height: 1.2)),
            ],
          ),
        ),
      ),
    );
  }
}
