import 'dart:async';
import 'dart:math' as math;

import 'package:flutter/material.dart';
import 'package:sx_api/sx_api.dart';

import '../../app_state.dart';
import '../../theme.dart';
import '../../widgets/sx_widgets.dart';

/// Named colour, position and beam presets shared by cues and drop looks.
class PresetsScreen extends StatefulWidget {
  const PresetsScreen(BuildContext _, {super.key});

  @override
  State<PresetsScreen> createState() => _PresetsScreenState();
}

class _PresetsScreenState extends State<PresetsScreen> {
  late final _app = AppScope.read(context);
  final _owner = '${DateTime.now().microsecondsSinceEpoch}-${math.Random().nextInt(1 << 30)}';
  final _name = TextEditingController();
  PresetBook? _book;
  PresetEditorInfo _editor = const PresetEditorInfo();
  Preset? _draft, _saved;
  String _filter = '', _model = '', _error = '';
  bool _busy = false, _preview = false;
  Future<void> _previewQueue = Future.value();
  Timer? _renewal, _previewSoon;

  @override
  void initState() {
    super.initState();
    _app.addListener(_visibility);
    unawaited(_load());
  }

  void _visibility() {
    if (_app.tab != 'presets' && _preview) _stopPreview();
  }

  @override
  void dispose() {
    _app.removeListener(_visibility);
    _renewal?.cancel();
    _previewSoon?.cancel();
    if (_preview) _sendPreview(null);
    _name.dispose();
    super.dispose();
  }

  Future<void> _run(Future<void> Function() action) async {
    if (_busy) return;
    setState(() {
      _busy = true;
      _error = '';
    });
    try {
      await action();
    } on ApiException catch (error) {
      if (mounted) setState(() => _error = error.message);
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  Future<void> _load() => _run(() async {
    final book = await _app.client.presets();
    final editor = await _app.client.presetEditor();
    if (!mounted) return;
    setState(() {
      _book = book;
      _editor = editor;
    });
    final current = _saved;
    if (current != null) _select(book.byId(current.id));
  });

  void _select(Preset? preset, {bool fresh = false}) {
    setState(() {
      _saved = fresh ? null : preset;
      _draft = preset;
      _name.text = preset?.name ?? '';
      _model = preset?.beam.keys.firstOrNull ?? '';
    });
    _app.setDirty('presets', fresh);
    _updatePreview();
  }

  void _edit(Preset preset) {
    setState(() => _draft = preset);
    _app.setDirty('presets', preset != _saved);
    _updatePreview();
  }

  void _sendPreview(Preset? draft) {
    final client = _app.client;
    _previewQueue = _previewQueue.then((_) async {
      try {
        await client.presetPreview(_owner, draft);
      } on ApiException catch (error) {
        if (mounted && draft != null && _preview) {
          _stopPreview();
          setState(() => _error = error.message);
        }
      }
    });
  }

  void _updatePreview() {
    _previewSoon?.cancel();
    if (!_preview) return;
    _previewSoon = Timer(const Duration(milliseconds: 140), () => _sendPreview(_draft));
  }

  void _stopPreview() {
    _renewal?.cancel();
    _previewSoon?.cancel();
    if (_preview) _sendPreview(null);
    if (mounted) setState(() => _preview = false);
  }

  void _togglePreview() {
    if (_preview) {
      _stopPreview();
      return;
    }
    setState(() => _preview = true);
    _sendPreview(_draft);
    _renewal = Timer.periodic(const Duration(seconds: 2), (_) => _sendPreview(_draft));
  }

  Future<void> _save() => _run(() async {
    final draft = _draft!;
    final book = await _app.client.presetSave(_book!.rev, draft);
    final kept = draft.id.isEmpty ? book.presets.firstWhere((p) => p.kind == draft.kind && p.name == draft.name) : book.byId(draft.id);
    if (!mounted) return;
    setState(() => _book = book);
    _select(kept);
  });

  Future<void> _delete(Preset preset) async {
    final yes = await showDialog<bool>(
      context: context,
      builder: (context) => AlertDialog(
        title: Text('Delete ${preset.name}?'),
        content: const Text('Any cue or hotkey that uses it will show a missing preset.'),
        actions: [
          OutlinedButton(onPressed: () => Navigator.pop(context, false), child: const Text('Cancel')),
          MiniButton('Delete preset', danger: true, onPressed: () => Navigator.pop(context, true)),
        ],
      ),
    );
    if (!mounted || yes != true) return;
    await _run(() async {
      final book = await _app.client.presetDelete(_book!.rev, preset.id);
      if (!mounted) return;
      setState(() => _book = book);
      _stopPreview();
      _select(null);
    });
  }

  Future<void> _starters() => _run(() async {
    final book = await _app.client.presetStarters(_book!.rev);
    if (mounted) setState(() => _book = book);
  });

  Future<void> _take(Preset draft) => _run(() async {
    final take = await _app.client.presetFromPlaying(draft.group);
    if (mounted) _edit(draft.copyWith(heads: take.heads, clearTarget: true));
  });

  Future<void> _aim(Preset draft, {bool again = false}) => _run(() async {
    final target = again ? draft.target : await _pickFloor(draft.target);
    if (!mounted || target == null) return;
    final aimed = await _app.client.presetAimPosition(draft.group, target);
    if (mounted) _edit(draft.copyWith(heads: aimed.heads, target: aimed.target));
  });

  Future<PresetTarget?> _pickFloor(PresetTarget? previous) async {
    final venues = (await _app.client.vizVenues()).list('venues', (j) => j);
    if (!mounted) return null;
    if (venues.isEmpty) throw ApiException('Save a venue and place the fixtures in 3D Setup first.');
    var selected = venues.where((venue) => venue.str('id') == previous?.venueId).firstOrNull?.str('id') ?? venues.first.str('id');
    Future<Json> load() => _app.client.vizScene(venueId: selected);
    var scene = load();
    return showModalBottomSheet<PresetTarget>(
      context: context,
      useSafeArea: true,
      isScrollControlled: true,
      backgroundColor: Sx.card,
      constraints: const BoxConstraints(maxWidth: 620),
      builder: (context) => StatefulBuilder(
        builder: (context, change) => Padding(
          padding: const EdgeInsets.all(20),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              SxHeader('Aim at a floor point', sub: 'Tap inside the saved venue to aim the selected group.'),
              SxMenu<String>(
                items: {for (final venue in venues) venue.str('id'): venue.str('name')},
                value: selected,
                onPick: (id) => change(() {
                  selected = id;
                  scene = load();
                }),
              ),
              const SizedBox(height: 14),
              FutureBuilder<Json>(
                future: scene,
                builder: (context, snap) {
                  if (snap.hasError) return ErrorBox(snap.error.toString());
                  final data = snap.data?.obj('scene');
                  if (snap.connectionState != ConnectionState.done || data == null) return Text('Reading the floor plan', style: Sx.sub);
                  return _FloorPicker(
                    scene: data,
                    onPick: (x, z) => Navigator.pop(context, PresetTarget(venueId: selected, x: x, y: 0, z: z)),
                  );
                },
              ),
            ],
          ),
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final book = _book;
    final draft = _draft;
    return ScreenBody(
      children: [
        SxCard(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              SxHeader(
                'Presets',
                sub: 'Change a colour, position or beam once. Cues and drop looks that use it follow.',
                actions: [
                  MiniButton('Reload', onPressed: _busy ? null : _load),
                  if (book != null && book.starters.isNotEmpty) MiniButton('Add starter presets', onPressed: _busy ? null : _starters),
                ],
              ),
              ErrorBox(_error),
              if (book != null) ...[
                if (book.error.isNotEmpty) ErrorBox(book.error),
                Wrap(
                  spacing: 8,
                  runSpacing: 6,
                  children: [
                    for (final entry in {'': 'All kinds', ...presetKinds}.entries)
                      MiniButton(entry.value, on: _filter == entry.key, onPressed: () => setState(() => _filter = entry.key)),
                    SxMenu<String>(
                      items: presetKinds,
                      hint: 'New preset',
                      value: null,
                      onPick: (kind) => _select(Preset(id: '', kind: kind, group: kind == 'position' ? 'movers' : ''), fresh: true),
                    ),
                  ],
                ),
              ],
            ],
          ),
        ),
        if (book != null)
          LayoutBuilder(
            builder: (context, constraints) {
              final cards = SxCard(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    for (final p in book.presets.where((p) => _filter.isEmpty || _filter == p.kind))
                      Padding(
                        padding: const EdgeInsets.only(bottom: 8),
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            MiniButton(p.name, on: p.id == draft?.id, onPressed: () => _select(p)),
                            if (p.builtIn) Text('Built in', style: Sx.sub),
                            if (_editor.usedBy[p.id] case final uses?) Text('Used by ${uses.join(', ')}', style: Sx.sub),
                          ],
                        ),
                      ),
                  ],
                ),
              );
              final edit = draft == null ? null : _editorCard(book, draft);
              return constraints.maxWidth < 770
                  ? Column(
                      crossAxisAlignment: CrossAxisAlignment.stretch,
                      children: [
                        cards,
                        if (edit != null) ...[const SizedBox(height: 14), edit],
                      ],
                    )
                  : Row(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Expanded(flex: 2, child: cards),
                        if (edit != null) ...[const SizedBox(width: 16), Expanded(flex: 3, child: edit)],
                      ],
                    );
            },
          ),
      ],
    );
  }

  Widget _editorCard(PresetBook book, Preset draft) => SxCard(
    child: Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        SxHeader(
          '${presetKinds[draft.kind]} preset',
          actions: [MiniButton(_preview ? 'Stop live preview' : 'Live preview', on: _preview, onPressed: _togglePreview)],
        ),
        if (draft.builtIn) ...[
          Text(draft.name, style: Sx.title),
          if (draft.kind == 'color') _colorDot(draft.hex),
        ] else ...[
          TextField(
            controller: _name,
            maxLength: 80,
            decoration: const InputDecoration(labelText: 'Preset name'),
            onChanged: (name) => _edit(draft.copyWith(name: name.trim())),
          ),
          SxMenu<String>(
            items: {
              '': 'Every compatible head',
              for (final g in book.groups)
                if (draft.kind != 'position' || g.moves) g.key: g.name,
            },
            value: draft.group,
            onPick: (group) => _edit(draft.copyWith(group: group)),
          ),
          const SizedBox(height: 14),
          if (draft.kind == 'color') _colour(draft),
          if (draft.kind == 'position') ...[
            Text('${draft.heads.length} heads have a position', style: Sx.sub),
            Wrap(
              spacing: 8,
              runSpacing: 6,
              children: [
                MiniButton('Take from playing', onPressed: _busy ? null : () => _take(draft)),
                MiniButton('Aim at a floor point', onPressed: _busy ? null : () => _aim(draft)),
                if (draft.target != null) MiniButton('Re-aim for this venue', onPressed: _busy ? null : () => _aim(draft, again: true)),
              ],
            ),
          ],
          if (draft.kind == 'beam') _beam(draft),
          const SizedBox(height: 14),
          Wrap(
            spacing: 8,
            runSpacing: 6,
            children: [
              MiniButton('Save preset', primary: true, onPressed: !_busy && draft.name.isNotEmpty && draft != _saved ? _save : null),
              if (_saved != null) MiniButton('Delete preset', danger: true, onPressed: _busy ? null : () => _delete(_saved!)),
            ],
          ),
        ],
      ],
    ),
  );

  Widget _colorDot(String hex) {
    final value = int.tryParse(hex, radix: 16);
    return DecoratedBox(
      decoration: BoxDecoration(
        color: value == null ? Sx.well : Color(0xff000000 | value),
        border: Border.all(color: Sx.line2),
        borderRadius: BorderRadius.circular(6),
      ),
      child: const SizedBox(width: 25, height: 25),
    );
  }

  Widget _colour(Preset draft) => Column(
    crossAxisAlignment: CrossAxisAlignment.start,
    children: [
      for (final wheel in _editor.wheels.entries) ...[
        Text(wheel.key, style: Sx.title),
        const SizedBox(height: 5),
        Wrap(
          spacing: 5,
          runSpacing: 5,
          children: [
            for (final slot in wheel.value)
              Semantics(
                button: true,
                selected: slot.hex == draft.hex,
                label: '${slot.name}, DMX ${slot.value}',
                child: Tooltip(
                  message: '${slot.name} DMX ${slot.value}',
                  child: InkWell(
                    onTap: () => _edit(draft.copyWith(hex: slot.hex)),
                    borderRadius: BorderRadius.circular(9),
                    child: Container(
                      padding: const EdgeInsets.all(5),
                      decoration: BoxDecoration(
                        color: Sx.hover,
                        borderRadius: BorderRadius.circular(9),
                        border: Border.all(color: slot.hex == draft.hex ? Sx.accent : Sx.line),
                      ),
                      child: _colorDot(slot.hex),
                    ),
                  ),
                ),
              ),
          ],
        ),
        if (wheel.value.where((slot) => slot.hex == draft.hex).firstOrNull case final slot?) Text('${slot.name} DMX ${slot.value}', style: Sx.sub),
        const SizedBox(height: 12),
      ],
    ],
  );

  Widget _beam(Preset draft) {
    final models = _editor.models;
    final model = models.containsKey(_model) ? _model : models.keys.firstOrNull;
    if (model == null) return Text('No fixture models are available', style: Sx.sub);
    final caps = models[model]!;
    final parts = draft.beam[model] ?? const <String, int>{};
    void value(String part, int v) => _edit(
      draft.copyWith(
        beam: {
          ...draft.beam,
          model: {...parts, part: v},
        },
      ),
    );
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        SxMenu<String>(items: {for (final name in models.keys) name: name}, value: model, onPick: (key) => setState(() => _model = key)),
        for (final part in {'zoom': caps.zoom, 'focus': caps.focus, 'frost': caps.frost, 'gobo': caps.gobo}.entries)
          if (part.value >= 0) ...[
            Text('${presetBeamParts[part.key]} ${((parts[part.key] ?? 0) * 100 / 255).round()} percent', style: Sx.sub),
            Slider(value: (parts[part.key] ?? 0) / 255, onChanged: (v) => value(part.key, (255 * v).round())),
          ],
        for (final (i, prism) in caps.prisms.take(2).indexed)
          Padding(
            padding: const EdgeInsets.only(bottom: 8),
            child: SxMenu<int>(
              items: {0: i == 0 ? 'Prism off' : 'Second prism off', if (prism.on != 0) prism.on: prism.name},
              value: parts[i == 0 ? 'prism' : 'prism2'],
              hint: i == 0 ? 'Choose prism' : 'Choose second prism',
              onPick: (v) => value(i == 0 ? 'prism' : 'prism2', v),
            ),
          ),
        if (caps.shut case final shutter?)
          SxMenu<int>(
            items: {shutter.closed: 'Shutter closed', shutter.open: 'Shutter open'},
            value: parts['shutter'],
            hint: 'Choose shutter',
            onPick: (v) => value('shutter', v),
          ),
      ],
    );
  }
}

class _FloorPicker extends StatelessWidget {
  const _FloorPicker({required this.scene, required this.onPick});
  final Json scene;
  final void Function(double, double) onPick;

  @override
  Widget build(BuildContext context) {
    final room = scene.obj('room');
    final width = room.number('width'), depth = room.number('length');
    if (width <= 0 || depth <= 0) return const ErrorBox('This venue has no floor plan.');
    return AspectRatio(
      aspectRatio: (width / depth).clamp(1.3, 2.2),
      child: LayoutBuilder(
        builder: (context, layout) {
          Offset at(VizVec point) => Offset((point.x / width + .5) * layout.maxWidth, (point.z / depth + .5) * layout.maxHeight);
          return GestureDetector(
            onTapUp: (e) => onPick((e.localPosition.dx / layout.maxWidth - .5) * width, (e.localPosition.dy / layout.maxHeight - .5) * depth),
            child: Container(
              decoration: Sx.tint(Sx.line2),
              child: Stack(
                clipBehavior: Clip.hardEdge,
                children: [
                  Positioned.fill(
                    child: Center(
                      child: FractionallySizedBox(
                        widthFactor: (room.number('danceFloorWidth') / width).clamp(.1, 1),
                        heightFactor: (room.number('danceFloorLength') / depth).clamp(.1, 1),
                        child: Container(decoration: Sx.tint(Sx.blue)),
                      ),
                    ),
                  ),
                  for (final fixture in scene.list('fixtures', (j) => j).where((head) => head.str('placement') == 'placed'))
                    Positioned(
                      left: at(vizVector(fixture, 'position')).dx - 4,
                      top: at(vizVector(fixture, 'position')).dy - 4,
                      child: IgnorePointer(
                        child: DecoratedBox(
                          decoration: BoxDecoration(color: Sx.accent, shape: BoxShape.circle),
                          child: const SizedBox(width: 8, height: 8),
                        ),
                      ),
                    ),
                ],
              ),
            ),
          );
        },
      ),
    );
  }
}
