import 'dart:async';

import 'package:flutter/material.dart';
import 'package:sx_api/sx_api.dart';

import '../../app_state.dart';
import '../../theme.dart';
import '../../widgets/sx_widgets.dart';

/// Edits optional hardware assignments without changing the order of effect slots.
class EffectControllersCard extends StatefulWidget {
  const EffectControllersCard({super.key, required this.effects});

  final FxInfo effects;

  @override
  State<EffectControllersCard> createState() => _EffectControllersCardState();
}

class _EffectControllersCardState extends State<EffectControllersCard> {
  late final _client = AppScope.read(context).client;
  FxControllers? _state;
  List<FxBank>? _draft;
  String _selected = '', _miniBank = '', _error = '';
  bool _mini = false, _miniEnabled = false, _busy = false;
  Timer? _timer;
  int _request = 0;

  @override
  void initState() {
    super.initState();
    _load();
    _timer = Timer.periodic(const Duration(milliseconds: 1200), (_) {
      if (_draft == null && !_busy) _load();
    });
  }

  @override
  void dispose() {
    _timer?.cancel();
    super.dispose();
  }

  Future<void> _load() => _fetch(_client.effectsControllers);

  Future<void> _fetch(Future<FxControllers> Function() call) async {
    final request = ++_request;
    try {
      final result = await call();
      if (mounted && _request == request) {
        setState(() {
          _state = result;
          _error = '';
        });
      }
    } on ApiException catch (error) {
      if (mounted && _request == request) setState(() => _error = error.message);
    }
  }

  Future<void> _act(Future<FxControllers> Function() call) async {
    if (_busy) return;
    setState(() => _busy = true);
    await _fetch(call);
    if (!mounted) return;
    setState(() {
      _busy = false;
      if (_error.isEmpty) _draft = null;
    });
  }

  void _edit() => setState(() {
    _draft = [..._state!.banks];
    _miniEnabled = _state!.miniEnabled;
    _miniBank = _state!.miniBank;
  });

  void _update(FxBank bank) => setState(() {
    final index = _draft!.indexWhere((item) => item.id == bank.id);
    _draft![index] = bank;
  });

  void _add() {
    final names = _draft!.map((bank) => bank.id).toSet();
    var n = 1;
    while (names.contains('bank$n')) {
      n++;
    }
    setState(() {
      _selected = 'bank$n';
      _draft!.add(FxBank(id: _selected, name: 'Bank $n', slots: List.filled(fxLegacySlotCount, '')));
    });
  }

  @override
  Widget build(BuildContext context) {
    final data = _state;
    final editing = _draft != null;
    final banks = _draft ?? data?.banks ?? const <FxBank>[];
    final bank = banks.where((bank) => bank.id == _selected).firstOrNull ?? banks.where((bank) => bank.id == data?.apc40Bank).firstOrNull ?? banks.firstOrNull;
    final miniBank = editing ? _miniBank : data?.miniBank;
    final miniEnabled = editing ? _miniEnabled : data?.miniEnabled == true;
    final effects = {for (final slot in widget.effects.slots) slot.id: slot};
    return SxCard(
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          SxHeader(
            'Effect controllers',
            actions: [
              if (!editing && data != null) MiniButton('Edit assignments', onPressed: _busy ? null : _edit),
              if (editing) ...[
                MiniButton(
                  'Cancel',
                  onPressed: _busy
                      ? null
                      : () => setState(() {
                          _draft = null;
                          _error = '';
                        }),
                ),
                MiniButton(
                  'Save assignments',
                  primary: true,
                  onPressed: _busy
                      ? null
                      : () => _act(
                          () => _client.effectsControllersSave(banks: banks, miniEnabled: _miniEnabled, miniBank: _miniBank, baseRevision: data!.revision),
                        ),
                ),
              ],
            ],
          ),
          if (bank != null && data != null) ...[
            Seg<bool>(value: _mini, options: const {false: 'APC40', true: 'APC mini'}, onChanged: (mini) => setState(() => _mini = mini)),
            const SizedBox(height: 12),
            if (!_mini) ...[
              Text(
                data.apc40Bank.isEmpty
                    ? 'Select a bank to see its eight assignments.'
                    : 'Active bank ${banks.where((item) => item.id == data.apc40Bank).firstOrNull?.name ?? ''}',
                style: Sx.title,
              ),
              Text('On the Effects page use Up and Down to switch banks. Hold Shift and press Up to enter Effects.', style: Sx.sub),
              const SizedBox(height: 8),
              Wrap(
                spacing: 8,
                runSpacing: 6,
                children: [
                  for (final item in banks) MiniButton(item.name, on: item.id == bank.id, onPressed: () => setState(() => _selected = item.id)),
                  if (editing) MiniButton('Add bank', onPressed: banks.length < 12 ? _add : null),
                  if (!editing && widget.effects.playing)
                    MiniButton('Show on APC40', onPressed: _busy ? null : () => _act(() => _client.effectsApc40Bank(bank.id))),
                ],
              ),
              const SizedBox(height: 10),
              if (editing) ...[
                TextFormField(
                  key: ValueKey(bank.id),
                  initialValue: bank.name,
                  maxLength: 40,
                  decoration: const InputDecoration(labelText: 'Bank name'),
                  onChanged: (name) => _update(bank.copyWith(name: name)),
                ),
                if (banks.length > 1)
                  MiniButton(
                    'Remove bank',
                    danger: true,
                    onPressed: () => setState(() {
                      _draft!.remove(bank);
                      if (_miniBank == bank.id) _miniBank = _draft!.first.id;
                    }),
                  ),
              ],
              LayoutBuilder(
                builder: (context, constraints) {
                  final columns = constraints.maxWidth >= 800 ? 4 : 2;
                  const gap = 8.0;
                  final width = (constraints.maxWidth - gap * (columns - 1)) / columns;
                  return Wrap(
                    spacing: gap,
                    runSpacing: gap,
                    children: [
                      for (final (index, id) in bank.slots.indexed)
                        SizedBox(
                          width: width,
                          child: DecoratedBox(
                            decoration: Sx.tint(effects[id]?.on == true ? Sx.green : Sx.line),
                            child: Padding(
                              padding: const EdgeInsets.all(10),
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Text('Column ${index + 1}', style: Sx.title),
                                  if (editing)
                                    SxMenu<String>(
                                      items: {'': 'Unassigned', for (final slot in effects.values) slot.id: '${fxKinds[slot.kind]} ${slot.id}'},
                                      value: effects.containsKey(id) ? id : '',
                                      onPick: (assigned) {
                                        final slots = [...bank.slots]..[index] = assigned;
                                        _update(bank.copyWith(slots: slots));
                                      },
                                    )
                                  else ...[
                                    Text(fxKinds[effects[id]?.kind] ?? 'Unassigned', style: Sx.sub),
                                    if (effects.containsKey(id)) Text('$id   ${(effects[id]!.size * 100).round()} percent', style: Sx.sub),
                                    if (data.apc40Bank == bank.id && data.apc40Waiting.contains(48 + index))
                                      Text('Pickup waiting', style: Sx.sub.copyWith(color: Sx.amber)),
                                  ],
                                ],
                              ),
                            ),
                          ),
                        ),
                    ],
                  );
                },
              ),
              if (data.apc40Bank == bank.id && data.apc40Waiting.any((control) => control < 48))
                Padding(
                  padding: const EdgeInsets.only(top: 8),
                  child: Text('Device knob pickup waiting', style: Sx.sub.copyWith(color: Sx.amber)),
                ),
            ] else ...[
              Text(data.miniActive ? 'Effects layer active' : 'Show layer active', style: Sx.title),
              Text(
                'On APC mini mk2, hold Shift and press Clip Stop to switch. The top row selects and toggles an effect. The master fader keeps its show assignment.',
                style: Sx.sub,
              ),
              if (editing) ...[
                SwitchListTile(
                  contentPadding: EdgeInsets.zero,
                  title: const Text('Allow the Effects layer'),
                  value: miniEnabled,
                  onChanged: (value) => setState(() => _miniEnabled = value),
                ),
                SxMenu<String>(items: {for (final item in banks) item.id: item.name}, value: miniBank, onPick: (id) => setState(() => _miniBank = id)),
              ] else ...[
                Text(banks.where((item) => item.id == miniBank).firstOrNull?.name ?? '', style: Sx.sub),
                if (data.miniSelected.isNotEmpty) Text('Selected ${fxKinds[effects[data.miniSelected]?.kind] ?? ''} ${data.miniSelected}', style: Sx.sub),
                if (miniEnabled && widget.effects.playing)
                  MiniButton(
                    data.miniActive ? 'Switch to Show layer' : 'Switch to Effects layer',
                    onPressed: _busy ? null : () => _act(() => _client.effectsMiniLayer(!data.miniActive)),
                  ),
                if (!miniEnabled) Text('Enable the layer in Edit assignments.', style: Sx.sub),
              ],
              const SizedBox(height: 8),
              Wrap(
                spacing: 12,
                runSpacing: 6,
                children: [
                  for (final (i, name) in fxMiniFaders.indexed)
                    Text('Fader ${i + 1} $name${data.miniWaiting.contains(i) ? '   Pickup waiting' : ''}', style: Sx.sub),
                  Text('Fader 8 reserved', style: Sx.sub),
                ],
              ),
            ],
          ],
          ErrorBox(_error),
        ],
      ),
    );
  }
}
