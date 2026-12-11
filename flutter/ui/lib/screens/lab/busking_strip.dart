import 'dart:async';
import 'dart:math' as math;

import 'package:flutter/material.dart';
import 'package:sx_api/sx_api.dart';

import '../../theme.dart';
import '../../widgets/sx_widgets.dart';
import '../rig/hover.dart';

/// What each control of the strip does, in a line. The laptop shows it on
/// hover; the "?" at the end of the strip lists them all, for a phone.
const buskingHelp = <(String, String)>[
  (
    'MC Duck',
    'For speeches. Fades every light to a warm white wash in 1 s and pauses effects, strobes and drops. Press again to fade back to the show exactly as it was.',
  ),
  ('Photo lock', 'For photos and video. Holds clean, steady white light: shutters open, no strobe, no colour jumps. Stays on until you press it again.'),
  ('Flash', 'Hold for full white on every light. Lets go when you let go (or after 10 s on its own).'),
  ('Blinder', 'Hold for a warm white hit on every light. Lets go when you let go (or after 10 s on its own).'),
  ('Speed', 'Speed of the scenes, movements and effects playing: Pause, half, normal or double.'),
  ('Park', 'Takes a broken or badly aimed head out of the show (dark, shutter closed) and holds the Gig Safety settings. The number is how many are parked.'),
  ('Auto-hold', 'The music went quiet (a breakdown), so effects are easing to a hold. They pick up again on the next beat.'),
  ('Group dimmers', 'Turn a group of lights down without touching the scene. Reset dimmers puts them all back to full.'),
];

/// A fixture model name as people say it: 'IntimidatorHybrid251Sr(19ch)'
/// reads 'Intimidator Hybrid 251SR'. The channel count and other brackets go,
/// joined words split, and a word with digits in it is upper case.
String friendlyGroupName(String raw) {
  var s = raw.replaceAll(RegExp(r'\s*\([^)]*\)?'), ' ');
  s = s.replaceAllMapped(RegExp(r'([a-z])([A-Z0-9])'), (m) => '${m[1]} ${m[2]}');
  s = s.replaceAllMapped(RegExp(r'([A-Za-z])(\d)'), (m) => '${m[1]} ${m[2]}');
  final words = [
    for (final w in s.split(RegExp(r'[\s_]+')))
      if (w.isNotEmpty) RegExp(r'\d').hasMatch(w) ? w.toUpperCase() : w,
  ];
  return words.isEmpty ? raw.trim() : words.join(' ');
}

/// Short dimmer labels for [raw] group names, for when the dimmers are too
/// narrow for full names: leading words two groups share
/// are dropped ("Intimidator Hybrid 140SR" and "Intimidator Hybrid 251SR"
/// become "140SR" and "251SR"), keeping a word with letters in it.
List<String> shortGroupLabels(List<String> raw) {
  final words = [for (final r in raw) friendlyGroupName(r).split(' ')];
  int shared(List<String> a, List<String> b) {
    var n = 0;
    while (n < a.length && n < b.length && a[n].toLowerCase() == b[n].toLowerCase()) {
      n++;
    }
    return n;
  }

  return [
    for (final (i, w) in words.indexed)
      () {
        var drop = 0;
        for (final (j, o) in words.indexed) {
          if (j != i) drop = math.max(drop, shared(w, o));
        }
        drop = math.min(drop, w.length - 1);
        while (drop > 0 && !w.skip(drop).any((x) => RegExp('[A-Za-z]').hasMatch(x))) {
          drop--;
        }
        return w.skip(drop).join(' ');
      }(),
  ];
}

String _help(String name) => buskingHelp.firstWhere((h) => h.$1 == name).$2;

/// Always-visible Busking & Gig Safety strip pinned above the SX Player board
/// on both laptop and phone (390 px).
///
/// Controls:
/// - F1.1 Park bad head (+ safety settings dialog)
/// - F1.2 MC duck toggle
/// - F1.3 Photographer-safe lock toggle
/// - F1.4 Breakdown auto-hold indicator (and toggle in dialog)
/// - F1.5 Hold-to-fire Flash & Blinder, Speed Master (Pause, 1/2x, 1x, 2x),
///        and per-group dimmers
class BuskingStrip extends StatelessWidget {
  const BuskingStrip({
    super.key,
    required this.snapshot,
    required this.onMcDuck,
    required this.onPhotoLock,
    required this.onFlash,
    required this.onSpeed,
    required this.onGroupDimmer,
    required this.onResetDimmers,
    required this.onOpenSafety,
    this.pending = const {},
  });

  final GigSafetySnapshot snapshot;
  final VoidCallback onMcDuck;
  final VoidCallback onPhotoLock;
  final ValueChanged<String> onFlash;
  final ValueChanged<double> onSpeed;
  final void Function(String group, double level) onGroupDimmer;
  final VoidCallback onResetDimmers;
  final VoidCallback onOpenSafety;

  /// Toggles sent to the engine and not confirmed yet ('mcDuck', 'photoLock').
  /// They show as waiting, not as on, until the engine answers.
  final Set<String> pending;

  static const _speeds = <(double, String)>[(0.0, 'Pause'), (0.5, '1/2x'), (1.0, '1x'), (2.0, '2x')];

  @override
  Widget build(BuildContext context) {
    final phone = sxPhone(context);
    final safety = snapshot.safety;
    final parked = safety.parkedIds.length;
    final groups = _orderedGroups(snapshot.groups);
    final anyDimmed = safety.groupDimmers.values.any((v) => v < 0.999);

    return Material(
      color: Sx.panel,
      child: Container(
        width: double.infinity,
        decoration: BoxDecoration(
          border: Border(bottom: BorderSide(color: safety.photoLock || safety.mcDuck ? Sx.amber : Sx.line)),
        ),
        padding: EdgeInsets.symmetric(horizontal: phone ? 8 : 14, vertical: phone ? 6 : 8),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          mainAxisSize: MainAxisSize.min,
          children: [
            Wrap(
              spacing: 6,
              runSpacing: 6,
              crossAxisAlignment: WrapCrossAlignment.center,
              children: [
                _tip(
                  'MC Duck',
                  pending.contains('mcDuck')
                      ? const _AmberToggle(label: 'MC Duck...', active: false, onPressed: null)
                      : _AmberToggle(label: safety.mcDuck ? 'MC Duck ON' : 'MC Duck', active: safety.mcDuck, onPressed: onMcDuck),
                ),
                _tip(
                  'Photo lock',
                  pending.contains('photoLock')
                      ? const _AmberToggle(label: 'Photo lock...', active: false, onPressed: null)
                      : _AmberToggle(label: safety.photoLock ? 'PHOTO LOCK' : 'Photo lock', active: safety.photoLock, onPressed: onPhotoLock),
                ),
                _tip(
                  'Flash',
                  _HoldButton(label: 'Flash', active: safety.flash == 'flash', warm: false, onDown: () => onFlash('flash'), onUp: () => onFlash('off')),
                ),
                _tip(
                  'Blinder',
                  _HoldButton(label: 'Blinder', active: safety.flash == 'blinder', warm: true, onDown: () => onFlash('blinder'), onUp: () => onFlash('off')),
                ),
                _tip('Speed', _SpeedBar(speed: safety.speed, onPick: onSpeed)),
                _tip('Park', _AmberToggle(label: parked > 0 ? 'Park ($parked)' : 'Park', active: parked > 0, onPressed: onOpenSafety)),
                if (safety.breakdownHolding)
                  HoverTip(
                    message: _help('Auto-hold'),
                    child: Container(
                      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                      decoration: Sx.tint(Sx.amber, radius: 99),
                      child: Text(
                        'Auto-hold',
                        style: TextStyle(color: Sx.amberText, fontSize: 11, fontWeight: FontWeight.w700),
                      ),
                    ),
                  ),
                const BuskingHelpButton(),
              ],
            ),
            if (groups.isNotEmpty) ...[
              const SizedBox(height: 6),
              LayoutBuilder(
                builder: (context, c) {
                  final short = shortGroupLabels([for (final g in groups) g.name]);
                  final labels = {for (final (i, g) in groups.indexed) g.key: short[i]};
                  Widget slider(SafetyGroupInfo g, bool fill) => _GroupDimmerSlider(
                    name: friendlyGroupName(g.name),
                    label: fill ? friendlyGroupName(g.name) : labels[g.key] ?? friendlyGroupName(g.name),
                    heads: g.heads,
                    level: safety.groupDimmers[g.key] ?? 1.0,
                    compact: phone,
                    fill: fill,
                    onChanged: (v) => onGroupDimmer(g.key, v),
                  );
                  final reset = anyDimmed ? MiniButton('Reset dimmers', onPressed: onResetDimmers) : null;
                  // A laptop spreads the dimmers over the whole width, so each
                  // name shows in full. Too narrow for that (a phone, a small
                  // window) they keep a fixed width and scroll.
                  final room = c.maxWidth - (reset == null ? 0 : 120);
                  if (!phone && room / groups.length >= 180) {
                    return Row(
                      children: [
                        for (final g in groups)
                          Expanded(
                            child: Padding(padding: const EdgeInsets.only(right: 10), child: slider(g, true)),
                          ),
                        ?reset,
                      ],
                    );
                  }
                  // Reset stays in view at the end of the row, outside the scroll.
                  return Row(
                    children: [
                      Expanded(
                        child: SingleChildScrollView(
                          scrollDirection: Axis.horizontal,
                          child: Row(
                            children: [for (final g in groups) Padding(padding: const EdgeInsets.only(right: 10), child: slider(g, false))],
                          ),
                        ),
                      ),
                      ?reset,
                    ],
                  );
                },
              ),
            ],
          ],
        ),
      ),
    );
  }

  /// A control's line of help on hover. Not on a held finger: these act on
  /// press or release, so a phone gets them from the "?" instead.
  static Widget _tip(String name, Widget child) => HoverTip(message: _help(name), touch: false, child: child);

  /// Prioritizes Movers, Colour mixing / Washes / Uplights, and model groups
  /// ahead of the full-rig 'all' group so the strip shows the most useful faders first.
  static List<SafetyGroupInfo> _orderedGroups(List<SafetyGroupInfo> groups) {
    int rank(SafetyGroupInfo g) {
      if (g.key == 'movers') return 0;
      if (g.key == 'color') return 1;
      if (g.key.startsWith('model:')) return 2;
      if (g.key == 'all') return 3;
      return 4;
    }

    final sorted = [...groups]..sort((a, b) => rank(a).compareTo(rank(b)));
    return sorted.take(5).toList();
  }
}

class _AmberToggle extends StatelessWidget {
  const _AmberToggle({required this.label, required this.active, required this.onPressed});

  final String label;
  final bool active;

  /// Null while the engine hasn't confirmed the last press.
  final VoidCallback? onPressed;

  @override
  Widget build(BuildContext context) {
    if (!active || onPressed == null) return MiniButton(label, onPressed: onPressed);
    return InkWell(
      onTap: onPressed,
      borderRadius: BorderRadius.circular(8),
      child: Container(
        padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
        decoration: BoxDecoration(
          color: Sx.amber.withValues(alpha: .18),
          borderRadius: BorderRadius.circular(8),
          border: Border.all(color: Sx.amber, width: 1.5),
        ),
        child: Text(
          label,
          style: TextStyle(color: Sx.amberText, fontSize: 12.5, fontWeight: FontWeight.w700),
        ),
      ),
    );
  }
}

class _HoldButton extends StatelessWidget {
  const _HoldButton({required this.label, required this.active, required this.warm, required this.onDown, required this.onUp});

  final String label;
  final bool active;
  final bool warm;
  final VoidCallback onDown;
  final VoidCallback onUp;

  @override
  Widget build(BuildContext context) {
    final tone = warm ? Sx.amber : Sx.accent;
    final fg = active ? (warm ? Sx.amberText : Sx.accent) : Sx.text;
    return Listener(
      onPointerDown: (_) => onDown(),
      onPointerUp: (_) => onUp(),
      onPointerCancel: (_) => onUp(),
      child: Container(
        padding: const EdgeInsets.symmetric(horizontal: 11, vertical: 6),
        decoration: BoxDecoration(
          color: active ? tone.withValues(alpha: .22) : Sx.hover,
          borderRadius: BorderRadius.circular(8),
          border: Border.all(color: active ? tone : Sx.line, width: active ? 1.5 : 1),
        ),
        child: Text(
          label,
          style: TextStyle(color: fg, fontSize: 12.5, fontWeight: FontWeight.w700),
        ),
      ),
    );
  }
}

class _SpeedBar extends StatelessWidget {
  const _SpeedBar({required this.speed, required this.onPick});

  final double speed;
  final ValueChanged<double> onPick;

  @override
  Widget build(BuildContext context) => Container(
    padding: const EdgeInsets.all(2),
    decoration: BoxDecoration(
      color: Sx.well,
      borderRadius: BorderRadius.circular(8),
      border: Border.all(color: Sx.line),
    ),
    child: Row(
      mainAxisSize: MainAxisSize.min,
      children: [
        for (final (value, label) in BuskingStrip._speeds)
          InkWell(
            onTap: () => onPick(value),
            borderRadius: BorderRadius.circular(6),
            child: Container(
              padding: const EdgeInsets.symmetric(horizontal: 7, vertical: 4),
              decoration: BoxDecoration(
                color: (speed - value).abs() < 0.05 ? (value == 0 ? Sx.amber.withValues(alpha: .2) : Sx.hover) : Colors.transparent,
                borderRadius: BorderRadius.circular(6),
                border: (speed - value).abs() < 0.05 ? Border.all(color: value == 0 ? Sx.amber : Sx.accent) : null,
              ),
              child: Text(
                label,
                style: TextStyle(
                  color: (speed - value).abs() < 0.05 ? (value == 0 ? Sx.amberText : Sx.accent) : Sx.dim,
                  fontSize: 11.5,
                  fontWeight: FontWeight.w600,
                ),
              ),
            ),
          ),
      ],
    ),
  );
}

/// One group dimmer: the group's name, a slider and the level. With [fill]
/// it takes the width it is given and the name gets all of it but what the
/// slider (90 px at least) and the level need.
class _GroupDimmerSlider extends StatelessWidget {
  const _GroupDimmerSlider({
    required this.name,
    required this.label,
    required this.heads,
    required this.level,
    required this.compact,
    required this.fill,
    required this.onChanged,
  });

  /// The group's full name, for the tooltip.
  final String name;

  /// What the slider shows, short enough to tell the groups apart.
  final String label;
  final int heads;
  final double level;
  final bool compact, fill;
  final ValueChanged<double> onChanged;

  @override
  Widget build(BuildContext context) {
    final pct = (level * 100).round();
    final tip = '$name, $heads ${heads == 1 ? 'head' : 'heads'}. Turns this group down without touching the scene. Now $pct%.';
    return Container(
      key: ValueKey('group-dimmer-$name'),
      width: fill ? null : (compact ? 168 : 196),
      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
      decoration: BoxDecoration(
        color: Sx.well,
        borderRadius: BorderRadius.circular(8),
        border: Border.all(color: pct < 100 ? Sx.amber : Sx.line),
      ),
      child: LayoutBuilder(
        builder: (context, c) => Row(
          children: [
            // The name answers a finger held on it. The slider's tip is for
            // the mouse only, since a finger there moves the level.
            HoverTip(
              message: tip,
              child: ConstrainedBox(
                constraints: BoxConstraints(maxWidth: fill ? (c.maxWidth - 34 - 90).clamp(64.0, double.infinity) : (compact ? 64 : 78)),
                child: Text(
                  label,
                  overflow: TextOverflow.ellipsis,
                  style: TextStyle(color: Sx.text, fontSize: 11.5, fontWeight: FontWeight.w600),
                ),
              ),
            ),
            Expanded(
              child: HoverTip(
                message: tip,
                touch: false,
                child: SliderTheme(
                  data: SliderTheme.of(context).copyWith(
                    trackHeight: 3,
                    thumbShape: const RoundSliderThumbShape(enabledThumbRadius: 6),
                    overlayShape: const RoundSliderOverlayShape(overlayRadius: 12),
                    activeTrackColor: pct < 100 ? Sx.amber : Sx.accent,
                    inactiveTrackColor: Sx.line,
                    thumbColor: pct < 100 ? Sx.amber : Sx.accent,
                  ),
                  child: Slider(value: level.clamp(0.0, 1.0), onChanged: onChanged),
                ),
              ),
            ),
            SizedBox(
              width: 34,
              child: Text(
                '$pct%',
                textAlign: TextAlign.right,
                style: TextStyle(color: pct < 100 ? Sx.amberText : Sx.dim, fontSize: 11),
              ),
            ),
          ],
        ),
      ),
    );
  }
}

/// Modal sheet/dialog for F1.1 Park bad head and F1.2/F1.3/F1.4 safety settings.
class GigSafetyDialog extends StatefulWidget {
  const GigSafetyDialog({super.key, required this.client, required this.initial, required this.onUpdated});

  final SxClient client;
  final GigSafetySnapshot initial;
  final ValueChanged<GigSafetySnapshot> onUpdated;

  @override
  State<GigSafetyDialog> createState() => _GigSafetyDialogState();
}

class _GigSafetyDialogState extends State<GigSafetyDialog> {
  late GigSafetySnapshot _snap = widget.initial;
  var _positionPresets = <String, String>{'': 'Keep current position'};
  var _busy = false;
  var _error = '';

  @override
  void initState() {
    super.initState();
    unawaited(_loadPresets());
  }

  Future<void> _loadPresets() async {
    try {
      final book = await widget.client.presets();
      if (!mounted) return;
      setState(() {
        _positionPresets = {
          '': 'Keep current position',
          for (final p in book.presets)
            if (p.kind == 'position') p.id: p.name,
        };
      });
    } on ApiException {
      // Position presets are optional.
    }
  }

  void _applyState(GigSafetyState next) {
    final parked = next.parkedIds.toSet();
    final updated = GigSafetySnapshot(
      safety: next,
      groups: _snap.groups,
      heads: [for (final h in _snap.heads) SafetyHeadInfo(id: h.id, name: h.name, model: h.model, addr: h.addr, parked: parked.contains(h.id))],
    );
    setState(() {
      _snap = updated;
      _error = '';
    });
    widget.onUpdated(updated);
  }

  Future<void> _run(Future<GigSafetyState> Function() call) async {
    setState(() => _busy = true);
    try {
      final next = await call();
      if (mounted) _applyState(next);
    } on ApiException catch (e) {
      if (mounted) setState(() => _error = e.message);
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    final s = _snap.safety.settings;
    return AlertDialog(
      title: const Text('Gig Safety and Park Heads'),
      content: SizedBox(
        width: 480,
        child: SingleChildScrollView(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            mainAxisSize: MainAxisSize.min,
            children: [
              if (_error.isNotEmpty) ...[ErrorBox(_error), const SizedBox(height: 10)],
              Row(
                children: [
                  Expanded(child: Text('PARK BAD HEADS', style: Sx.label)),
                  if (s.parkedIds.isNotEmpty) MiniButton('Clear all', onPressed: _busy ? null : () => unawaited(_run(() => widget.client.clearParkedHeads()))),
                ],
              ),
              const SizedBox(height: 4),
              Text('Parked heads stay at dimmer 0 / shutter closed above every layer and are skipped by spread math. Saved per project.', style: Sx.sub),
              const SizedBox(height: 8),
              if (_snap.heads.isEmpty)
                Text('No patched heads found in this show.', style: Sx.sub)
              else
                for (final h in _snap.heads)
                  Padding(
                    padding: const EdgeInsets.only(bottom: 4),
                    child: Row(
                      children: [
                        Expanded(
                          child: Text(
                            '${h.name} (${h.model}, DMX ${h.addr})',
                            style: TextStyle(color: h.parked ? Sx.amberText : Sx.text, fontSize: 13),
                            overflow: TextOverflow.ellipsis,
                          ),
                        ),
                        const SizedBox(width: 8),
                        _AmberToggle(
                          label: h.parked ? 'Parked' : 'Park',
                          active: h.parked,
                          onPressed: _busy ? () {} : () => unawaited(_run(() => widget.client.parkHead(h.id, parked: !h.parked))),
                        ),
                      ],
                    ),
                  ),
              const Divider(height: 22),
              Text('MC DUCK SPEECH WASH', style: Sx.label),
              const SizedBox(height: 6),
              Row(
                children: [
                  Expanded(
                    child: Text('Mover position preset', style: TextStyle(color: Sx.text, fontSize: 13)),
                  ),
                  SizedBox(
                    width: 210,
                    child: SxMenu<String>(
                      items: _positionPresets,
                      value: _positionPresets.containsKey(s.mcDuckPositionPresetId) ? s.mcDuckPositionPresetId : '',
                      onPick: _busy
                          ? null
                          : (id) => unawaited(
                              _run(
                                () => widget.client.saveGigSafetySettings({
                                  'mcDuck': {'positionPresetId': id},
                                }),
                              ),
                            ),
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 6),
              SwitchListTile(
                contentPadding: EdgeInsets.zero,
                title: Text('Mic gate (music detector input)', style: TextStyle(color: Sx.text, fontSize: 13)),
                subtitle: Text('Enters after 0.5 s speech above threshold, leaves after 3 s quiet.', style: Sx.sub),
                value: s.mcDuckMicGate,
                onChanged: _busy
                    ? null
                    : (v) => unawaited(
                        _run(
                          () => widget.client.saveGigSafetySettings({
                            'mcDuck': {'micGate': v},
                          }),
                        ),
                      ),
              ),
              const Divider(height: 22),
              Text('BREAKDOWN AUTO-HOLD', style: Sx.label),
              SwitchListTile(
                contentPadding: EdgeInsets.zero,
                title: Text('Ease effect speed to 0 on breakdowns', style: TextStyle(color: Sx.text, fontSize: 13)),
                subtitle: Text('When OS2L/BPM goes stale (> 1.5 s) or audio drops, eases to 0 in 1 s and resumes on the next beat.', style: Sx.sub),
                value: s.breakdownHoldEnabled,
                onChanged: _busy ? null : (v) => unawaited(_run(() => widget.client.setBreakdownHold(enabled: v))),
              ),
            ],
          ),
        ),
      ),
      actions: [TextButton(onPressed: () => Navigator.of(context).pop(), child: const Text('Done'))],
    );
  }
}

/// The "?" at the end of the strip: what every control does, as a list that
/// works the same with a finger as with a mouse.
class BuskingHelpButton extends StatelessWidget {
  const BuskingHelpButton({super.key});

  @override
  Widget build(BuildContext context) => HoverTip(
    message: 'What these buttons do',
    touch: false,
    child: IconButton(
      key: const ValueKey('busking-help'),
      onPressed: () => showDialog<void>(context: context, builder: (_) => const _BuskingHelp()),
      icon: Icon(Icons.help_outline, size: 18, color: Sx.dim),
      visualDensity: VisualDensity.compact,
      padding: EdgeInsets.zero,
      constraints: const BoxConstraints(minWidth: 32, minHeight: 32),
    ),
  );
}

class _BuskingHelp extends StatelessWidget {
  const _BuskingHelp();

  @override
  Widget build(BuildContext context) => AlertDialog(
    backgroundColor: Sx.card,
    title: Text('Busking and Gig Safety', style: Sx.title),
    content: ConstrainedBox(
      constraints: const BoxConstraints(maxWidth: 460),
      child: SingleChildScrollView(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            for (final (name, text) in buskingHelp)
              Padding(
                padding: const EdgeInsets.only(bottom: 10),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      name,
                      style: TextStyle(fontWeight: FontWeight.w700, fontSize: 13.5, color: Sx.text),
                    ),
                    const SizedBox(height: 2),
                    Text(text, style: TextStyle(fontSize: 13, color: Sx.dim, height: 1.35)),
                  ],
                ),
              ),
            Text('On a laptop, rest the mouse on a button to see its line.', style: TextStyle(fontSize: 12, color: Sx.mute)),
          ],
        ),
      ),
    ),
    actions: [TextButton(onPressed: () => Navigator.pop(context), child: const Text('Got it'))],
  );
}
