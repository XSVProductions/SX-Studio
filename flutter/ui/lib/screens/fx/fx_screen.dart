import 'dart:async';

import 'package:flutter/material.dart';
import 'package:sx_api/sx_api.dart';

import '../../app_state.dart';
import '../../theme.dart';
import '../../widgets/sx_widgets.dart';

/// Effects: 8 effects the SX Player runs on top of the scenes playing,
/// locked to its beat. A change goes to the player at once. The APC40's
/// knobs work the same slots. New in SX Studio.
class FxScreen extends StatefulWidget {
  const FxScreen(BuildContext _, {super.key});

  @override
  State<FxScreen> createState() => _FxScreenState();
}

class _FxScreenState extends State<FxScreen> {
  FxInfo? _info;
  var _error = '';
  Timer? _poll;

  /// A slider being dragged: slot and which one, so a poll doesn't move it back.
  (int, String)? _dragging;

  /// The slots as shown, with a dragged slider's value in them.
  List<FxSlot> _slots = const [];

  @override
  void initState() {
    super.initState();
    _load();
    // the APC40's knobs and other phones change the slots too
    _poll = Timer.periodic(const Duration(milliseconds: 1500), (_) {
      if (_dragging == null) _load();
    });
  }

  @override
  void dispose() {
    _poll?.cancel();
    super.dispose();
  }

  void _take(FxInfo i) {
    if (!mounted) return;
    setState(() {
      _info = i;
      _error = '';
      if (_dragging == null) _slots = i.slots;
    });
  }

  Future<void> _load() async {
    try {
      _take(await AppScope.read(context).client.effects());
    } on ApiException catch (e) {
      if (mounted) setState(() => _error = e.message);
    }
  }

  Future<void> _set(int n, FxSlot s) async {
    setState(() => _slots = [for (var i = 0; i < _slots.length; i++) i == n ? s : _slots[i]]);
    try {
      _take(await AppScope.read(context).client.effectSet(n, s));
    } on ApiException catch (e) {
      if (mounted) setState(() => _error = e.message);
    }
  }

  Future<void> _allOff() async {
    try {
      _take(await AppScope.read(context).client.effectsOff());
    } on ApiException catch (e) {
      if (mounted) setState(() => _error = e.message);
    }
  }

  @override
  Widget build(BuildContext context) {
    final i = _info;
    final on = _slots.where((s) => s.on).length;
    return ScreenBody(
      children: [
        SxCard(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              SxHeader(
                'Effects',
                sub:
                    'Up to 8 effects on top of the scenes playing, in time with the BPM. '
                    'They only change what the scenes put out: a dimmer effect dips a light that is on, a movement swings a head around where the scene aimed it.',
                actions: [if (on > 0) MiniButton('All off', icon: Icons.power_settings_new, onPressed: _allOff)],
              ),
              const SizedBox(height: 12),
              if (i == null && _error.isEmpty) Text('Loading.', style: Sx.sub),
              if (i != null) _PlayerLine(playing: i.playing, on: on),
              ErrorBox(_error),
              if (i != null && i.error.isNotEmpty) ErrorBox(i.error),
            ],
          ),
        ),
        if (i != null && i.groups.isNotEmpty)
          for (var n = 0; n < _slots.length; n++)
            _SlotCard(
              n: n,
              slot: _slots[n],
              groups: i.groups,
              onSet: (s) => _set(n, s),
              onDrag: (what, s) => setState(() {
                _dragging = (n, what);
                _slots = [for (var k = 0; k < _slots.length; k++) k == n ? s : _slots[k]];
              }),
              onDragEnd: (s) {
                _dragging = null;
                _set(n, s);
              },
            ),
      ],
    );
  }
}

/// Whether the effects are playing, and why not.
class _PlayerLine extends StatelessWidget {
  const _PlayerLine({required this.playing, required this.on});

  final bool playing;
  final int on;

  @override
  Widget build(BuildContext context) {
    final color = playing ? Sx.green : Sx.amber;
    final text = playing
        ? (on == 0 ? 'The SX Player is running. No effect is on.' : 'The SX Player is running ${on == 1 ? 'one effect' : '$on effects'}.')
        : 'Effects play on the SX Player only. Start it on the SX Player tab. ShowXpress can not play them.';
    return Container(
      width: double.infinity,
      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 9),
      decoration: Sx.tint(color),
      child: Row(
        children: [
          Icon(playing ? Icons.play_circle_outline : Icons.info_outline, size: 18, color: color),
          const SizedBox(width: 8),
          Expanded(
            child: Text(text, style: TextStyle(color: Sx.text, fontSize: 13)),
          ),
        ],
      ),
    );
  }
}

/// One effect slot.
class _SlotCard extends StatelessWidget {
  const _SlotCard({required this.n, required this.slot, required this.groups, required this.onSet, required this.onDrag, required this.onDragEnd});

  final int n;
  final FxSlot slot;
  final List<FxGroup> groups;
  final ValueChanged<FxSlot> onSet;
  final void Function(String what, FxSlot s) onDrag;
  final ValueChanged<FxSlot> onDragEnd;

  @override
  Widget build(BuildContext context) {
    final group = groups.where((g) => g.key == slot.group).firstOrNull;
    final moves = fxMoves(slot.kind), colour = slot.kind == 'rainbow';
    final fits = group == null || (moves ? group.moves : !colour || group.color);
    final narrow = MediaQuery.sizeOf(context).width < 600;

    Widget field(String label, Widget child) => Padding(
      padding: const EdgeInsets.only(top: 10),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(label, style: TextStyle(color: Sx.text2, fontSize: 12.5)),
          const SizedBox(height: 4),
          child,
        ],
      ),
    );

    Widget slider(String what, String label, double v, FxSlot Function(double) make) => field(
      '$label  ${(v * 100).round()}%',
      SizedBox(
        height: 26,
        child: SliderTheme(
          data: SliderTheme.of(context).copyWith(
            activeTrackColor: Sx.accent,
            inactiveTrackColor: Sx.line2,
            thumbColor: Sx.accent,
            overlayColor: Colors.transparent,
            trackHeight: 4,
            padding: EdgeInsets.zero,
            thumbShape: const RoundSliderThumbShape(enabledThumbRadius: 8),
          ),
          child: Slider(value: v, onChanged: (x) => onDrag(what, make(x)), onChangeEnd: (x) => onDragEnd(make(x))),
        ),
      ),
    );

    final menus = [
      field(
        'Effect',
        SxMenu<String>(
          items: fxKinds,
          value: slot.kind,
          onPick: (k) => onSet(slot.copyWith(kind: k)),
        ),
      ),
      field(
        'Heads',
        SxMenu<String>(
          items: {for (final g in groups) g.key: '${g.name} (${g.heads})'},
          value: group?.key,
          hint: 'Pick the heads',
          onPick: (k) => onSet(slot.copyWith(group: k)),
        ),
      ),
      field(
        'Speed',
        SxMenu<double>(
          items: {for (final r in fxRates) r: fxRateText(r)},
          value: slot.rate,
          onPick: (r) => onSet(slot.copyWith(rate: r)),
        ),
      ),
    ];
    final sliders = [
      slider('size', moves ? 'Size' : (colour ? 'Amount' : 'Depth'), slot.size, (x) => slot.copyWith(size: x)),
      slider('spread', 'Spread', slot.spread, (x) => slot.copyWith(spread: x)),
    ];
    // the right wall swings the other way, and the spread can run around the room
    final looks = [
      if (moves)
        field(
          'Right side',
          Seg<bool>(
            value: slot.mirror,
            options: const {false: 'Same way', true: 'Mirror'},
            onChanged: (v) => onSet(slot.copyWith(mirror: v)),
          ),
        ),
      field(
        'Spread order',
        SxMenu<String>(
          items: fxSpreadOrders,
          value: slot.spreadOrder,
          onPick: (o) => onSet(slot.copyWith(spreadOrder: o)),
        ),
      ),
    ];

    return SxCard(
      padding: const EdgeInsets.fromLTRB(18, 14, 18, 16),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Expanded(child: Text('${n + 1}  ${fxKinds[slot.kind]}', style: Sx.title.copyWith(fontSize: 15))),
              Seg<bool>(
                value: slot.on,
                options: const {false: 'Off', true: 'On'},
                onChanged: (v) => onSet(slot.copyWith(on: v)),
              ),
            ],
          ),
          if (narrow) ...[
            ...menus,
            ...sliders,
          ] else
            Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                for (final (k, w) in menus.indexed) ...[if (k > 0) const SizedBox(width: 12), Expanded(child: w)],
                const SizedBox(width: 16),
                for (final (k, w) in sliders.indexed) ...[if (k > 0) const SizedBox(width: 12), Expanded(child: w)],
              ],
            ),
          if (narrow)
            ...looks
          else
            Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                for (final (k, w) in looks.indexed) ...[if (k > 0) const SizedBox(width: 12), Expanded(child: w)],
                // keeps the two fields as wide as the menus above
                for (var k = looks.length; k < 5; k++) ...[const SizedBox(width: 12), const Expanded(child: SizedBox())],
              ],
            ),
          if (!fits)
            Padding(
              padding: const EdgeInsets.only(top: 8),
              child: Text(
                moves ? 'None of these heads move: pick moving heads.' : 'None of these heads mix colour: pick colour heads.',
                style: TextStyle(color: Sx.amber, fontSize: 12.5),
              ),
            ),
        ],
      ),
    );
  }
}
