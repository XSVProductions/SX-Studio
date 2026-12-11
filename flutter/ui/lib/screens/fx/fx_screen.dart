import 'dart:async';

import 'package:flutter/material.dart';
import 'package:sx_api/sx_api.dart';

import '../../app_state.dart';
import '../../theme.dart';
import '../../widgets/edit_conflict.dart';
import '../../widgets/sx_widgets.dart';
import '../rig/control_help.dart';
import 'effect_controllers.dart';
import 'pixel_map_card.dart';

/// Effects the SX Player runs on top of the scenes playing,
/// locked to its beat. A change goes to the player at once. The APC40's
/// knobs work the same slots. New in SX Studio.
class FxScreen extends StatefulWidget {
  const FxScreen(BuildContext _, {super.key});

  @override
  State<FxScreen> createState() => _FxScreenState();
}

const _controllersTip = ControlTip('Controller assignments', 'Set which effects the APC40 or APC mini can trigger.');
const _pixelTip = ControlTip('Pixel map', 'Place fixtures on a map so pixel effects can move across them in order.');
const _spreadTip = ControlTip('Spread', 'Stagger where each head is in the effect cycle. At zero, all heads move together.');
const _groupTip = ControlTip('Grouping', 'Run the effect across all heads, alternating heads, mirrored pairs or blocks.');
const _mirrorTip = ControlTip('Mirror', 'Reverse the pan swing for fixtures on the right side.');
const _dutyTip = ControlTip('Duty', 'Set how much of each cycle the prism is engaged.');

class _FxScreenState extends State<FxScreen> {
  FxInfo? _info;
  var _error = '';
  Timer? _poll;

  /// A slider being dragged: slot and which one, so a poll doesn't move it back.
  (String, String)? _dragging;
  bool _saving = false;
  bool _stopping = false;
  final _editing = <String>{};
  int _request = 0;
  _FxEdit? _draft;
  bool _showControllers = false;
  bool _showPixelMap = false;

  /// The slots as shown, with a dragged slider's value in them.
  List<FxSlot> _slots = const [];

  @override
  void initState() {
    super.initState();
    _load();
    // the APC40's knobs and other phones change the slots too
    _poll = Timer.periodic(const Duration(milliseconds: 1500), (_) {
      if (AppScope.read(context).tab == 'fx' && _dragging == null && !_saving && !_stopping) _load();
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
      if (_dragging == null) _slots = _draft?.slots ?? i.slots;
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

  Future<void> _live(Future<FxInfo> Function(SxClient) send) async {
    if (_saving || _draft != null) return;
    ++_request;
    setState(() => _saving = true);
    try {
      _take(await send(AppScope.read(context).client));
    } on ApiException catch (e) {
      if (mounted) setState(() => _error = e.message);
    } finally {
      if (mounted) setState(() => _saving = false);
    }
  }

  Future<void> _stopAll() async {
    if (_stopping) return;
    ++_request;
    setState(() => _stopping = true);
    try {
      final info = await AppScope.read(context).client.effectsOff();
      if (!mounted) return;
      _take(info);
    } on ApiException catch (e) {
      if (mounted) setState(() => _error = e.message);
    } finally {
      if (mounted) setState(() => _stopping = false);
    }
  }

  Future<void> _save(_FxEdit edit) async {
    if (_saving) return;
    ++_request;
    final client = AppScope.read(context).client;
    var current = edit.base;
    setState(() => _saving = true);
    try {
      while (mounted) {
        try {
          final saved = await edit.send(client, current);
          if (!mounted) return;
          _draft = null;
          AppScope.read(context).setDirty('fx', false);
          _take(saved);
          return;
        } on ApiException catch (e) {
          if (!mounted) return;
          if (!isEditConflict(e)) {
            AppScope.read(context).setDirty('fx', true);
            setState(() {
              _error = e.message;
              _draft = edit;
              _slots = edit.slots;
            });
            return;
          }
          final latest = FxInfo.fromJson(e.body.obj('serverState'));
          setState(() {
            _info = latest;
            _draft = edit;
            _slots = edit.slots;
          });
          AppScope.read(context).setDirty('fx', true);
          final choice = await askEditConflict(context, e, _effectDifferences(edit, latest));
          if (!mounted) return;
          if (choice == ConflictChoice.reload) {
            _discard();
            return;
          }
          if (choice != ConflictChoice.keep) return;
          current = latest;
        }
      }
    } finally {
      if (mounted) setState(() => _saving = false);
    }
  }

  void _discard() {
    setState(() {
      _draft = null;
      _error = '';
      _slots = _info?.slots ?? const [];
    });
    AppScope.read(context).setDirty('fx', false);
  }

  Future<void> _set(FxSlot slot) {
    final base = _info!;
    final before = base.slots.firstWhere((s) => s.id == slot.id);
    if (slot.on != before.on) return _live((client) => client.effectOn(slot.id, slot.on));
    final changed = {
      for (final field in slot.toJson().entries)
        if (before.toJson()[field.key] != field.value) field.key: field.value,
    };
    return _save(
      _FxEdit(
        base: base,
        slots: [for (final old in base.slots) old.id == slot.id ? slot : old],
        send: (client, current) {
          final latest = current.slots.where((s) => s.id == slot.id).firstOrNull;
          if (latest == null) throw ApiException('This effect was removed. Reload the latest effects to continue.');
          final merged = FxSlot.fromJson({...latest.toJson(), ...changed});
          return client.effectSet(slot.id, merged, baseRevision: current.revision);
        },
      ),
    );
  }

  Future<void> _move(int n, int by) {
    final id = _slots[n].id, anchor = _slots[n + by].id;
    List<FxSlot> move(List<FxSlot> slots) {
      final result = [...slots];
      final at = result.indexWhere((s) => s.id == id);
      if (at < 0) throw ApiException('This effect was removed. Reload the latest effects to continue.');
      final item = result.removeAt(at);
      final neighbour = result.indexWhere((s) => s.id == anchor);
      if (neighbour < 0) throw ApiException('The neighbouring effect was removed. Reload the latest effects to continue.');
      result.insert(by > 0 ? neighbour + 1 : neighbour, item);
      return result;
    }

    final base = _info!;
    return _save(
      _FxEdit(
        base: base,
        slots: move(base.slots),
        orderChanged: true,
        send: (client, current) => client.effectOrder([for (final s in move(current.slots)) s.id], baseRevision: current.revision),
      ),
    );
  }

  Future<void> _add() {
    final base = _info!;
    return _save(
      _FxEdit(
        base: base,
        slots: base.slots,
        adding: true,
        send: (client, current) => client.effectAdd(baseRevision: current.revision),
      ),
    );
  }

  Future<void> _delete(FxSlot slot) async {
    final base = _info!;
    final yes = await showDialog<bool>(
      context: context,
      builder: (context) => AlertDialog(
        title: Text('Delete ${fxKinds[slot.kind]}?', style: Sx.title),
        content: Text('This stops the effect and leaves its controller and hotkey assignments unassigned.', style: Sx.sub),
        actions: [
          TextButton(onPressed: () => Navigator.pop(context, false), child: const Text('Cancel')),
          MiniButton('Delete effect', danger: true, onPressed: () => Navigator.pop(context, true)),
        ],
      ),
    );
    if (mounted && yes == true) {
      await _save(
        _FxEdit(
          base: base,
          slots: [
            for (final s in base.slots)
              if (s.id != slot.id) s,
          ],
          send: (client, current) =>
              current.slots.any((s) => s.id == slot.id) ? client.effectDelete(slot.id, baseRevision: current.revision) : Future.value(current),
        ),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    final i = _info;
    final draft = _draft;
    final busy = _saving || draft != null;
    final liveSlots = {for (final slot in i?.slots ?? const <FxSlot>[]) slot.id: slot};
    final on = i?.playing == true ? liveSlots.values.where((s) => s.on).length : 0;
    Widget card(int n) {
      final stored = _slots[n];
      final slot = stored.copyWith(on: liveSlots[stored.id]?.on ?? false);
      final active = i!.playing && slot.on;
      final editing = _editing.contains(slot.id);
      return _SlotCard(
        key: ValueKey(slot.id),
        slot: slot,
        groups: i.groups,
        active: active,
        playing: i.playing,
        editing: editing,
        onEdit: busy ? null : () => setState(() => editing ? _editing.remove(slot.id) : _editing.add(slot.id)),
        onToggle: busy || _stopping || (!i.playing && !slot.on) ? null : (on) => _live((c) => c.effectOn(slot.id, on)),
        onSet: busy ? null : _set,
        onDrag: (what, s) => setState(() {
          if (_dragging == null) ++_request;
          _dragging = (slot.id, what);
          _slots = [for (final old in _slots) old.id == slot.id ? s : old];
        }),
        onDragEnd: (s) {
          _dragging = null;
          _set(s);
        },
        moveUp: busy || n == 0 ? null : () => _move(n, -1),
        moveDown: busy || n + 1 == _slots.length ? null : () => _move(n, 1),
        delete: busy ? null : () => _delete(slot),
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
                    actions: [
                      const ControlHelp('Effect controls', [
                        ControlTip(
                          'Effects on top of looks',
                          'A dimmer effect dips lights that are on. A movement effect swings fixtures around the scene aim.',
                        ),
                        _controllersTip,
                        _pixelTip,
                        _spreadTip,
                        _groupTip,
                        _mirrorTip,
                        _dutyTip,
                      ]),
                    ],
                    sub: 'Run effects over playing scenes in time with the BPM.',
                  ),
                  const SizedBox(height: 8),
                  Wrap(
                    spacing: 8,
                    runSpacing: 5,
                    children: [
                      MiniButton('Add effect', primary: true, onPressed: i != null && !busy && _slots.length < fxMaxSlots ? _add : null),
                      if (i != null)
                        _controllersTip.wrap(
                          MiniButton(
                            _showControllers ? 'Hide controllers' : 'Controller assignments',
                            onPressed: () => setState(() => _showControllers = !_showControllers),
                          ),
                        ),
                      if (i != null)
                        _pixelTip.wrap(
                          MiniButton(_showPixelMap ? 'Hide pixel map' : 'Pixel map', onPressed: () => setState(() => _showPixelMap = !_showPixelMap)),
                        ),
                      if (i != null)
                        OutlinedButton(
                          style: sxDangerStyle(),
                          onPressed: _stopping ? null : _stopAll,
                          child: Text(_stopping ? 'Stopping effects...' : 'Stop all effects'),
                        ),
                    ],
                  ),
                  const SizedBox(height: 12),
                  if (i == null && _error.isEmpty) Text('Loading.', style: Sx.sub),
                  if (i != null) _PlayerLine(playing: i.playing, on: on),
                  if (draft != null) ...[
                    Text(
                      _error.isEmpty ? 'Unsaved effect edit. Changed on another device.' : 'Unsaved effect edit.',
                      style: Sx.sub.copyWith(color: Sx.amberText),
                    ),
                    Wrap(
                      spacing: 8,
                      children: [
                        MiniButton('Review changes', onPressed: _saving ? null : () => _save(draft)),
                        MiniButton('Reload latest', onPressed: _saving ? null : _discard),
                      ],
                    ),
                  ],
                  ErrorBox(_error),
                  if (i != null && i.error.isNotEmpty) ErrorBox(i.error),
                ],
              ),
            ),
            if (_showControllers && i != null) EffectControllersCard(effects: i),
            if (_showPixelMap && i != null) PixelMapCard(onSaved: _load),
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

class _FxEdit {
  const _FxEdit({required this.base, required this.slots, required this.send, this.adding = false, this.orderChanged = false});

  final FxInfo base;
  final List<FxSlot> slots;
  final Future<FxInfo> Function(SxClient, FxInfo) send;
  final bool adding, orderChanged;
}

List<EditDifference> _effectDifferences(_FxEdit edit, FxInfo latest) {
  final draft = {for (final slot in edit.slots) slot.id: slot};
  final saved = {for (final slot in latest.slots) slot.id: slot};
  final rows = <EditDifference>[
    if (edit.adding) ('Effect slots', 'Add an effect', '${saved.length} saved'),
    if (edit.orderChanged) ('Slot order', draft.keys.join(', '), saved.keys.join(', ')),
  ];

  void field(String name, Object? a, Object? b) {
    if (a != b) rows.add((name, a?.toString() ?? 'None', b?.toString() ?? 'None'));
  }

  for (final id in {...draft.keys, ...saved.keys}) {
    final a = draft[id], b = saved[id];
    final left = fxKinds[a?.kind], right = fxKinds[b?.kind];
    if (a == null || b == null) {
      field('Effect $id', left, right);
      continue;
    }
    field('$id effect', left, right);
    field('$id heads', a.group, b.group);
    field('$id speed', fxRateText(a.rate), fxRateText(b.rate));
    field('$id size', '${(a.size * 100).round()} percent', '${(b.size * 100).round()} percent');
    field('$id spread', '${(a.spread * 100).round()} percent', '${(b.spread * 100).round()} percent');
    field('$id mirror', a.mirror ? 'On' : 'Off', b.mirror ? 'On' : 'Off');
    field('$id spread order', fxSpreadOrders[a.spreadOrder], fxSpreadOrders[b.spreadOrder]);
    field('$id grouping', fxGroupings[a.grouping], fxGroupings[b.grouping]);
    field('$id block size', a.blockSize, b.blockSize);
    field('$id pixel direction', fxPixelDirections[a.pixelDirection], fxPixelDirections[b.pixelDirection]);
  }
  return rows;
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
        : AppScope.of(context).standalone
        ? 'Start SX Player to run effects.'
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
          if (!playing) OutlinedButton(onPressed: () => AppScope.read(context).go('lab'), child: const Text('Open Player')),
        ],
      ),
    );
  }
}

/// One effect slot.
class _SlotCard extends StatelessWidget {
  const _SlotCard({
    super.key,
    required this.slot,
    required this.active,
    required this.playing,
    required this.editing,
    required this.onEdit,
    required this.onToggle,
    required this.groups,
    required this.onSet,
    required this.onDrag,
    required this.onDragEnd,
    this.moveUp,
    this.moveDown,
    this.delete,
  });

  final FxSlot slot;
  final bool active, playing, editing;
  final VoidCallback? onEdit;
  final ValueChanged<bool>? onToggle;
  final List<FxGroup> groups;
  final ValueChanged<FxSlot>? onSet;
  final void Function(String what, FxSlot s) onDrag;
  final ValueChanged<FxSlot> onDragEnd;
  final VoidCallback? moveUp, moveDown, delete;

  @override
  Widget build(BuildContext context) {
    final group = groups.where((g) => g.key == slot.group).firstOrNull;
    final moves = fxMoves(slot.kind);
    final isPixel = fxIsPixel(slot.kind);
    final colour = fxIsColor(slot.kind);
    final String? mismatch = group == null
        ? null
        : switch (slot.kind) {
            'circle' || 'pan' || 'tilt' || 'eight' when !group.moves => 'None of these heads move: pick moving heads.',
            'zoom' when !group.zoom => 'None of these heads have zoom: pick heads with zoom.',
            'prism' when !group.prism => 'None of these heads have a prism: pick heads with a prism.',
            'palette' when !group.color && !group.wheel => 'None of these heads have colour: pick colour heads or movers.',
            'rainbow' when !group.color => 'None of these heads mix colour: pick colour heads.',
            'px_wipe' || 'px_chase' || 'px_audio' when !group.color => 'None of these heads mix colour: pick pixel bars, tubes, rings, or colour heads.',
            _ => null,
          };

    Widget field(String label, Widget child, {ControlTip? tip}) => Padding(
      padding: const EdgeInsets.only(top: 10),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(label, style: TextStyle(color: Sx.text2, fontSize: 12.5)),
          const SizedBox(height: 4),
          tip?.wrap(child) ?? child,
        ],
      ),
    );

    Widget slider(String what, String label, double v, FxSlot Function(double) make, {ControlTip? tip}) => field(
      '$label  ${(v * 100).round()}%',
      tip: tip,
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
          child: Slider(value: v, onChanged: onSet == null ? null : (x) => onDrag(what, make(x)), onChangeEnd: (x) => onDragEnd(make(x))),
        ),
      ),
    );

    final menus = [
      field(
        'Effect',
        SxMenu<String>(
          items: fxKinds,
          value: slot.kind,
          onPick: onSet == null ? null : (k) => onSet!(slot.copyWith(kind: k)),
        ),
      ),
      field(
        'Heads',
        SxMenu<String>(
          items: {for (final g in groups) g.key: '${g.name} (${g.heads})'},
          value: group?.key,
          hint: 'Pick the heads',
          onPick: onSet == null ? null : (k) => onSet!(slot.copyWith(group: k)),
        ),
      ),
      field(
        'Speed',
        SxMenu<double>(
          items: {for (final r in fxRates) r: fxRateText(r)},
          value: slot.rate,
          onPick: onSet == null ? null : (r) => onSet!(slot.copyWith(rate: r)),
        ),
      ),
    ];
    final sliders = [
      slider(
        'size',
        moves
            ? 'Size'
            : slot.kind == 'prism'
            ? 'Duty'
            : (colour ? 'Amount' : 'Depth'),
        slot.size,
        (x) => slot.copyWith(size: x),
        tip: slot.kind == 'prism' ? _dutyTip : null,
      ),
      slider('spread', isPixel ? 'Detail' : 'Spread', slot.spread, (x) => slot.copyWith(spread: x), tip: isPixel ? null : _spreadTip),
    ];
    // the right wall swings the other way, and the spread can run around the room
    final looks = [
      if (moves)
        field(
          'Right side',
          tip: _mirrorTip,
          Seg<bool>(
            value: slot.mirror,
            options: const {false: 'Same way', true: 'Mirror'},
            onChanged: (v) => onSet?.call(slot.copyWith(mirror: v)),
          ),
        ),
      field(
        'Grouping',
        tip: _groupTip,
        SxMenu<String>(
          items: fxGroupings,
          value: slot.grouping,
          onPick: onSet == null ? null : (g) => onSet!(slot.copyWith(grouping: g)),
        ),
      ),
      if (slot.grouping == 'blocks')
        field(
          'Block size',
          SxMenu<int>(
            items: {for (final b in fxBlockSizes) b: '$b heads'},
            value: fxBlockSizes.contains(slot.blockSize) ? slot.blockSize : fxBlockSizes.first,
            onPick: onSet == null ? null : (b) => onSet!(slot.copyWith(blockSize: b)),
          ),
        ),
      if (isPixel)
        field(
          'Direction',
          SxMenu<String>(
            items: fxPixelDirections,
            value: slot.pixelDirection,
            onPick: onSet == null ? null : (d) => onSet!(slot.copyWith(pixelDirection: d)),
          ),
        )
      else
        field(
          'Spread order',
          SxMenu<String>(
            items: fxSpreadOrders,
            value: slot.spreadOrder,
            onPick: onSet == null ? null : (o) => onSet!(slot.copyWith(spreadOrder: o)),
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
              Expanded(
                child: Text(
                  '${fxKinds[slot.kind]} ${active
                          ? "(active)"
                          : slot.on
                          ? "(waiting)"
                          : ""}'
                      .trim(),
                  style: Sx.title.copyWith(fontSize: 15, color: active ? Sx.green : Sx.text),
                ),
              ),
              Tooltip(
                message: !playing && !slot.on
                    ? 'Start SX Player first'
                    : slot.on
                    ? 'Turn effect off'
                    : 'Turn effect on',
                child: OutlinedButton(onPressed: onToggle == null ? null : () => onToggle!(!slot.on), child: Text(slot.on ? 'On' : 'Off')),
              ),
              TextButton(onPressed: onEdit, child: Text(editing ? 'Done' : 'Edit')),
              PopupMenuButton<String>(
                tooltip: 'Effect options',
                onSelected: (action) {
                  switch (action) {
                    case 'up':
                      moveUp?.call();
                    case 'down':
                      moveDown?.call();
                    case 'delete':
                      delete?.call();
                  }
                },
                itemBuilder: (_) => [
                  PopupMenuItem(value: 'up', enabled: moveUp != null, child: const Text('Move up')),
                  PopupMenuItem(value: 'down', enabled: moveDown != null, child: const Text('Move down')),
                  PopupMenuItem(value: 'delete', enabled: delete != null, child: const Text('Delete effect')),
                ],
              ),
            ],
          ),
          if (editing) ...[...menus, ...sliders, ...looks] else if (active) ...[menus[1], sliders.first],
          if ((active || editing) && mismatch != null)
            Padding(
              padding: const EdgeInsets.only(top: 8),
              child: Text(mismatch, style: TextStyle(color: Sx.amber, fontSize: 12.5)),
            ),
        ],
      ),
    );
  }
}
