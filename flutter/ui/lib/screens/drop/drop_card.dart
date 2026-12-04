import 'dart:async';

import 'package:flutter/material.dart';
import 'package:sx_api/sx_api.dart';

import '../../app_state.dart';
import '../../theme.dart';
import '../../widgets/sx_widgets.dart';

/// The live drop controls. Compact mode fits the top of a phone and a grid section.
class DropCard extends StatefulWidget {
  const DropCard({super.key, this.compact = false, this.showTriggers = true});

  final bool compact, showTriggers;

  @override
  State<DropCard> createState() => _DropCardState();
}

class _DropCardState extends State<DropCard> {
  late final _app = AppScope.read(context);
  DropInfo? _info;
  Timer? _poll;
  String _error = '';
  bool _busy = false;
  int _request = 0;

  @override
  void initState() {
    super.initState();
    _load();
    _poll = Timer.periodic(const Duration(milliseconds: 850), (_) {
      if (!_busy && (_app.tab == 'lab' || _app.tab == 'skip')) _load();
    });
  }

  @override
  void dispose() {
    _poll?.cancel();
    super.dispose();
  }

  Future<void> _load() async {
    final sequence = ++_request;
    try {
      final data = await _app.client.drop();
      if (mounted && sequence == _request) setState(() => _info = data);
    } on ApiException {
      // The status card stays quiet when this connection has no Drop route.
    }
  }

  Future<void> _action(Future<DropInfo> Function(SxClient) action) async {
    if (_busy) return;
    ++_request;
    setState(() {
      _busy = true;
      _error = '';
    });
    try {
      final info = await action(_app.client);
      if (mounted) setState(() => _info = info);
    } on ApiException catch (error) {
      if (mounted) setState(() => _error = error.message);
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  Future<void> _configure() async {
    final client = _app.client;
    final result = await showModalBottomSheet<bool>(
      context: context,
      useSafeArea: true,
      isScrollControlled: true,
      constraints: const BoxConstraints(maxWidth: 650),
      backgroundColor: Sx.card,
      builder: (_) => _DropSettingsSheet(client: client),
    );
    if (mounted && result == true) await _load();
  }

  @override
  Widget build(BuildContext context) {
    final info = _info;
    if (info == null) return const SizedBox.shrink();
    final state = info.state;
    final ready = info.playing && info.settings.on && !info.blackout && !_busy;
    final settings = MiniButton('Drop settings', onPressed: _configure);
    if (!info.settings.on && widget.compact) return Align(alignment: Alignment.centerLeft, child: settings);
    final controls = Wrap(
      alignment: WrapAlignment.start,
      crossAxisAlignment: WrapCrossAlignment.center,
      spacing: 8,
      runSpacing: 6,
      children: [
        if (widget.showTriggers && info.settings.on) ...[
          MiniButton(state.armed ? 'Disarm Drop' : 'Arm Drop', on: state.armed, onPressed: ready ? () => _action((c) => c.dropArm(!state.armed)) : null),
          MiniButton('Fire Drop Now', primary: true, onPressed: ready ? () => _action((c) => c.dropFire()) : null),
        ],
        settings,
      ],
    );
    final summary = Wrap(
      spacing: 8,
      runSpacing: 4,
      children: [
        Text(dropPhases[state.phase] ?? 'Waiting', style: Sx.title),
        if (info.detectorSection.isNotEmpty) Text(info.detectorSection, style: Sx.sub),
        if (state.stage > 0) Text('Build level ${state.stage}', style: Sx.sub.copyWith(color: Sx.amber)),
        if (state.armed) Text('Waits for bar 1', style: Sx.sub.copyWith(color: Sx.amber)),
        if (state.barsLeft > 0) Text('Holds ${state.barsLeft} bars', style: Sx.sub),
        if (!info.playing && info.settings.on) Text('Start the SX Player', style: Sx.sub),
      ],
    );
    final body = Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        if (!widget.compact) SxHeader('Drop engine', sub: info.settings.on ? '' : 'Set a palette and a drop look for the SX Player.'),
        controls,
        if (info.settings.on) ...[const SizedBox(height: 6), summary],
        ErrorBox(_error),
      ],
    );
    return widget.compact ? body : SxCard(child: body);
  }
}

class _DropSettingsSheet extends StatefulWidget {
  const _DropSettingsSheet({required this.client});
  final SxClient client;

  @override
  State<_DropSettingsSheet> createState() => _DropSettingsSheetState();
}

class _DropSettingsSheetState extends State<_DropSettingsSheet> {
  DropInfo? _info;
  DropSettings? _draft;
  String _error = '';
  bool _saving = false;

  @override
  void initState() {
    super.initState();
    _load();
  }

  Future<void> _load() async {
    try {
      final info = await widget.client.drop(presets: true);
      if (mounted) {
        setState(() {
          _info = info;
          _draft = info.settings;
        });
      }
    } on ApiException catch (error) {
      if (mounted) setState(() => _error = error.message);
    }
  }

  void _set(DropSettings settings) => setState(() => _draft = settings);

  Future<void> _save() async {
    final was = _info!.settings.toJson();
    final changes = {
      for (final entry in _draft!.toJson().entries)
        if (entry.value != was[entry.key]) entry.key: entry.value,
    };
    setState(() => _saving = true);
    try {
      if (changes.isNotEmpty) await widget.client.dropSave(changes);
      if (mounted) Navigator.pop(context, true);
    } on ApiException catch (error) {
      if (mounted) {
        setState(() {
          _error = error.message;
          _saving = false;
        });
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    final draft = _draft, info = _info;
    Widget choice(String title, String kind, String id, ValueChanged<String> onPick, String fallback) {
      final options = <String, String>{'': fallback, for (final p in info!.presets.where((p) => p.kind == kind)) p.id: p.name};
      return Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(title, style: Sx.sub),
          SxMenu<String>(items: options, value: id, hint: 'Missing preset', onPick: onPick),
        ],
      );
    }

    Widget swatches(String selected, ValueChanged<String> onPick) => Wrap(
      spacing: 8,
      runSpacing: 6,
      children: [
        for (final preset in info!.presets.where((p) => p.kind == 'color'))
          Semantics(
            selected: preset.id == selected,
            button: true,
            label: preset.name,
            child: Tooltip(
              message: preset.name,
              child: InkWell(
                onTap: () => onPick(preset.id),
                borderRadius: BorderRadius.circular(9),
                child: Container(
                  width: 34,
                  height: 34,
                  decoration: BoxDecoration(
                    color: Color(0xff000000 | (int.tryParse(preset.hex, radix: 16) ?? 0xffffff)),
                    border: Border.all(color: preset.id == selected ? Sx.accent : Sx.line2, width: preset.id == selected ? 3 : 1),
                    borderRadius: BorderRadius.circular(8),
                  ),
                ),
              ),
            ),
          ),
      ],
    );

    return SizedBox(
      height: MediaQuery.sizeOf(context).height * .84,
      child: Padding(
        padding: const EdgeInsets.fromLTRB(18, 18, 18, 12),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            SxHeader('Drop settings', sub: 'Saved for this show.'),
            Expanded(
              child: ListView(
                children: [
                  ErrorBox(_error),
                  if (draft == null && _error.isEmpty) Text('Reading saved settings', style: Sx.sub),
                  if (draft != null && info != null) ...[
                    Wrap(
                      spacing: 8,
                      runSpacing: 6,
                      children: [
                        MiniButton(
                          'Drop engine',
                          on: draft.on,
                          onPressed: () => _set(draft.copyWith(on: !draft.on)),
                        ),
                        MiniButton(
                          'Auto drops',
                          on: draft.auto,
                          onPressed: () => _set(draft.copyWith(auto: !draft.auto)),
                        ),
                        MiniButton(
                          'Hold palette between drops',
                          on: draft.hold,
                          onPressed: () => _set(draft.copyWith(hold: !draft.hold)),
                        ),
                      ],
                    ),
                    const SizedBox(height: 14),
                    Text('Palette', style: Sx.title),
                    SxMenu<String>(
                      items: dropPalettes,
                      value: draft.palette,
                      onPick: (id) => _set(draft.copyWith(palette: id)),
                    ),
                    const SizedBox(height: 8),
                    choice('Primary colour', 'color', draft.colour1, (id) => _set(draft.copyWith(colour1: id)), 'Scene colour'),
                    swatches(draft.colour1, (id) => _set(draft.copyWith(colour1: id))),
                    if (draft.palette == 'couple') ...[
                      const SizedBox(height: 8),
                      choice('Second colour', 'color', draft.colour2, (id) => _set(draft.copyWith(colour2: id)), 'Scene colour'),
                      swatches(draft.colour2, (id) => _set(draft.copyWith(colour2: id))),
                    ],
                    const SizedBox(height: 16),
                    Text('Drop look', style: Sx.title),
                    Wrap(
                      spacing: 10,
                      runSpacing: 6,
                      children: [
                        SizedBox(
                          width: 210,
                          child: choice('Position', 'position', draft.position, (id) => _set(draft.copyWith(position: id)), 'Scene position'),
                        ),
                        SizedBox(width: 210, child: choice('Beam', 'beam', draft.beam, (id) => _set(draft.copyWith(beam: id)), 'Scene beam')),
                      ],
                    ),
                    const SizedBox(height: 12),
                    Text('Build depth ${draft.depth} percent', style: Sx.sub),
                    Slider(
                      value: draft.depth.toDouble(),
                      max: 100,
                      onChanged: (v) => _set(draft.copyWith(depth: v.round())),
                    ),
                    Text('Holds ${draft.holdBars} bars', style: Sx.sub),
                    Slider(
                      value: draft.holdBars.toDouble(),
                      min: 1,
                      max: 64,
                      divisions: 63,
                      onChanged: (v) => _set(draft.copyWith(holdBars: v.round())),
                    ),
                  ],
                ],
              ),
            ),
            Wrap(
              spacing: 8,
              children: [
                OutlinedButton(onPressed: _saving ? null : () => Navigator.pop(context, false), child: const Text('Cancel')),
                FilledButton(onPressed: _saving || draft == null ? null : _save, child: const Text('Save drop settings')),
              ],
            ),
          ],
        ),
      ),
    );
  }
}
