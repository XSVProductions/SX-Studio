import 'dart:async';

import 'package:flutter/material.dart';
import 'package:sx_api/sx_api.dart';

import '../../app_state.dart';
import '../../theme.dart';
import '../../widgets/sx_widgets.dart';

/// Effects the SX Player runs on top of the scenes playing,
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
  (String, String)? _dragging;
  bool _saving = false;
  int _request = 0;

  /// The slots as shown, with a dragged slider's value in them.
  List<FxSlot> _slots = const [];

  @override
  void initState() {
    super.initState();
    _load();
    // the APC40's knobs and other phones change the slots too
    _poll = Timer.periodic(const Duration(milliseconds: 1500), (_) {
      if (_dragging == null && !_saving) _load();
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
    final request = ++_request;
    try {
      final info = await AppScope.read(context).client.effects();
      if (request == _request) _take(info);
    } on ApiException catch (e) {
      if (mounted && request == _request) setState(() => _error = e.message);
    }
  }

  Future<void> _save(Future<FxInfo> Function(SxClient) send) async {
    if (_saving) return;
    ++_request;
    setState(() => _saving = true);
    try {
      _take(await send(AppScope.read(context).client));
    } on ApiException catch (e) {
      if (mounted) {
        setState(() {
          _error = e.message;
          _slots = _info?.slots ?? const [];
        });
      }
    } finally {
      if (mounted) setState(() => _saving = false);
    }
  }

  Future<void> _set(FxSlot slot) => _save((client) => client.effectSet(slot.id, slot));

  Future<void> _move(int n, int by) {
    final next = _slots.map((slot) => slot.id).toList();
    next.insert(n + by, next.removeAt(n));
    return _save((client) => client.effectOrder(next));
  }

  Future<void> _delete(FxSlot slot) async {
    final yes = await showDialog<bool>(
      context: context,
      builder: (context) => AlertDialog(
        title: Text('Delete ${fxKinds[slot.kind]}?', style: Sx.title),
        content: Text('This stops the effect and leaves its controller and hotkey assignments unassigned.', style: Sx.sub),
        actions: [
          TextButton(onPressed: () => Navigator.pop(context, false), child: const Text('Cancel')),
          SxYes('Delete effect', onPressed: () => Navigator.pop(context, true)),
        ],
      ),
    );
    if (mounted && yes == true) await _save((client) => client.effectDelete(slot.id));
  }

  @override
  Widget build(BuildContext context) {
    final i = _info;
    final on = _slots.where((s) => s.on).length;
    Widget card(int n) {
      final slot = _slots[n];
      return _SlotCard(
        key: ValueKey(slot.id),
        n: n,
        slot: slot,
        groups: i!.groups,
        onSet: _set,
        onDrag: (what, s) => setState(() {
          _dragging = (slot.id, what);
          _slots = [for (final old in _slots) old.id == slot.id ? s : old];
        }),
        onDragEnd: (s) {
          _dragging = null;
          _set(s);
        },
        moveUp: _saving || n == 0 ? null : () => _move(n, -1),
        moveDown: _saving || n + 1 == _slots.length ? null : () => _move(n, 1),
        delete: _saving ? null : () => _delete(slot),
      );
    }

    return LayoutBuilder(
      builder: (context, constraints) {
        final narrow = constraints.maxWidth < 850;
        return ScreenBody(
          children: [
            SxCard(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  SxHeader(
                    'Effects',
                    sub:
                        'Run effects on top of the scenes playing, in time with the BPM. '
                        'They only change what the scenes put out: a dimmer effect dips a light that is on, a movement swings a head around where the scene aimed it.',
                  ),
                  const SizedBox(height: 8),
                  Wrap(
                    spacing: 8,
                    runSpacing: 5,
                    children: [
                      MiniButton(
                        'Add effect',
                        primary: true,
                        onPressed: i != null && !_saving && _slots.length < fxMaxSlots ? () => _save((client) => client.effectAdd()) : null,
                      ),
                      if (on > 0) MiniButton('All off', onPressed: _saving ? null : () => _save((client) => client.effectsOff())),
                    ],
                  ),
                  const SizedBox(height: 12),
                  if (i == null && _error.isEmpty) Text('Loading.', style: Sx.sub),
                  if (i != null) _PlayerLine(playing: i.playing, on: on),
                  ErrorBox(_error),
                  if (i != null && i.error.isNotEmpty) ErrorBox(i.error),
                ],
              ),
            ),
            if (i != null)
              for (var n = 0; n < _slots.length; n += narrow ? 1 : 2)
                if (narrow)
                  card(n)
                else
                  Row(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Expanded(child: card(n)),
                      const SizedBox(width: 12),
                      Expanded(child: n + 1 < _slots.length ? card(n + 1) : const SizedBox()),
                    ],
                  ),
          ],
        );
      },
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
  const _SlotCard({
    super.key,
    required this.n,
    required this.slot,
    required this.groups,
    required this.onSet,
    required this.onDrag,
    required this.onDragEnd,
    this.moveUp,
    this.moveDown,
    this.delete,
  });

  final int n;
  final FxSlot slot;
  final List<FxGroup> groups;
  final ValueChanged<FxSlot> onSet;
  final void Function(String what, FxSlot s) onDrag;
  final ValueChanged<FxSlot> onDragEnd;
  final VoidCallback? moveUp, moveDown, delete;

  @override
  Widget build(BuildContext context) {
    final group = groups.where((g) => g.key == slot.group).firstOrNull;
    final moves = fxMoves(slot.kind), colour = slot.kind == 'rainbow';
    final fits = group == null || (moves ? group.moves : !colour || group.color);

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
          Text(slot.id, style: Sx.sub),
          for (var column = 1; column <= fxLegacySlotCount; column++)
            if (slot.id == fxSlotId(column)) Text('APC40 column $column', style: Sx.sub),
          Wrap(
            spacing: 6,
            runSpacing: 5,
            children: [
              MiniButton('Move up', onPressed: moveUp),
              MiniButton('Move down', onPressed: moveDown),
              MiniButton('Delete effect', danger: true, onPressed: delete),
            ],
          ),
          ...menus,
          ...sliders,
          ...looks,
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
