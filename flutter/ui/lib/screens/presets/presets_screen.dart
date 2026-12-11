import 'dart:async';
import 'dart:math' as math;

import 'package:flutter/foundation.dart' show listEquals;
import 'package:flutter/material.dart';
import 'package:sx_api/sx_api.dart';

import '../../app_state.dart';
import '../../theme.dart';
import '../../widgets/sx_widgets.dart';
import '../scene/show_history.dart';
import '../rig/control_help.dart';
import 'scene_link_review.dart';

/// Named colour, position and beam presets shared by cues and drop looks.
class PresetsScreen extends StatefulWidget {
  const PresetsScreen(BuildContext _, {super.key});

  @override
  State<PresetsScreen> createState() => _PresetsScreenState();
}

const _presetHistory = ControlTip('Change history', 'See earlier preset changes and restore a saved version.');
const _starterPresets = ControlTip('Add starter presets', 'Add the starter colours available for this rig to the preset library.');
const _previewPreset = ControlTip('Live preview', 'Show this preset on the SX Player output while you edit it.');
const _takePreset = ControlTip('Take from playing', 'Copy the current pan and tilt from the running SX Player for these movers.');
const _fromScene = ControlTip('From scene', 'Copy the movers\' positions from a saved scene into this preset.');
const _aimPreset = ControlTip('Aim at a floor point', 'Calculate positions for these movers from a point you pick in the saved venue.');
const _reaimPreset = ControlTip('Re-aim for this venue', 'Recalculate the mover positions for the saved target in the current venue.');
const _linkPreset = ControlTip('Link ShowXpress scenes', 'Choose scenes to update when this preset is saved.');

class _PresetsScreenState extends State<PresetsScreen> with ShowWatcher<PresetsScreen> {
  late final _app = AppScope.read(context);
  final _owner = '${DateTime.now().microsecondsSinceEpoch}-${math.Random().nextInt(1 << 30)}';
  final _name = TextEditingController();
  final _hex = TextEditingController();
  final _editKey = GlobalKey();
  bool _pickScene = false;
  static final _hexPattern = RegExp(r'^[0-9a-fA-F]{6}$');
  String get _hexValue => _hex.text.trim().replaceFirst('#', '').toLowerCase();
  PresetBook? _book;
  PresetEditorInfo _editor = const PresetEditorInfo();
  Preset? _draft, _saved;
  List<PresetSceneLink> _links = const [];
  bool _showLinks = false;
  String? _linkScene, _linkGroup;
  String _filter = '', _model = '', _error = '';
  bool _busy = false, _preview = false;
  Future<void> _previewQueue = Future.value();
  Timer? _renewal, _previewSoon;

  List<PresetSceneLink> get _savedLinks => _editor.sceneLinks[_saved?.id] ?? const [];
  bool get _dirty => _draft != _saved || !listEquals(_links, _savedLinks) || (_saved?.kind == 'color' && !_hexPattern.hasMatch(_hexValue));
  bool get _canSave {
    final draft = _draft;
    return draft != null && draft.name.isNotEmpty && (draft.kind != 'color' || _hexPattern.hasMatch(_hexValue));
  }

  Future<void> _leaveDraft(FutureOr<void> Function() next) async {
    if (_busy) return;
    if (_dirty) {
      final choice = await showDialog<String>(
        context: context,
        builder: (context) => AlertDialog(
          title: const Text('Unsaved preset'),
          content: Text(_canSave ? 'Save your preset before continuing?' : 'Enter a preset name and a valid colour before saving.'),
          actions: [
            OutlinedButton(onPressed: () => Navigator.pop(context), child: const Text('Keep editing')),
            OutlinedButton(onPressed: () => Navigator.pop(context, 'discard'), child: const Text('Discard')),
            FilledButton(onPressed: _canSave ? () => Navigator.pop(context, 'save') : null, child: const Text('Save')),
          ],
        ),
      );
      if (!mounted || choice == null) return;
      if (choice == 'save') {
        await _save();
        if (!mounted || _dirty) return;
      }
    }
    await next();
  }

  @override
  void onQueueRan() {
    if (!_dirty) unawaited(_load());
  }

  @override
  void onSxClosed() => onQueueRan();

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
    _hex.dispose();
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
    final current = _saved, draft = _draft, hex = _hexValue;
    await _readBook();
    if (mounted && _draft == draft && _hexValue == hex) _select(current == null ? null : _book?.byId(current.id));
  });

  Future<void> _readBook() async {
    final book = await _app.client.presets();
    final editor = await _app.client.presetEditor();
    if (!mounted) return;
    setState(() {
      _book = book;
      _editor = editor;
    });
  }

  void _select(Preset? preset, {bool fresh = false, bool scroll = false}) {
    setState(() {
      _saved = fresh ? null : preset;
      _draft = preset;
      _name.text = preset?.name ?? '';
      _hex.text = preset?.hex ?? '';
      _pickScene = false;
      _links = _editor.sceneLinks[preset?.id] ?? const [];
      _showLinks = _links.isNotEmpty;
      _linkScene = _linkGroup = null;
      _model = preset?.beam.keys.firstOrNull ?? '';
    });
    _app.setDirty('presets', fresh);
    _updatePreview();
    if (scroll && preset != null) {
      WidgetsBinding.instance.addPostFrameCallback((_) {
        if (_editKey.currentContext case final visible?) {
          Scrollable.ensureVisible(visible);
        }
      });
    }
  }

  void _edit(Preset preset) {
    setState(() => _draft = preset);
    _app.setDirty('presets', _dirty);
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
    if (_links.isNotEmpty || _savedLinks.isNotEmpty) {
      final rev = _book!.rev, links = _links;
      final changes = await _app.client.presetSceneReview(rev, draft, links);
      if (!mounted || await confirmPresetSceneReview(context, changes) != true || !mounted) return;
      final result = await runSave(
        context,
        () => _app.client.presetSceneApply(rev, draft, links, changes.str('revision')),
        busy: 'Saving preset links.',
        after: () async {
          await _readBook();
          if (!mounted) return;
          _select(_book!.byId(draft.id));
          _app.showEdited();
        },
      );
      if (mounted && result.extra['queued'] == true) _select(null);
      return;
    }
    final book = await _app.client.presetSave(_book!.rev, draft);
    final kept = draft.id.isEmpty ? book.presets.firstWhere((p) => p.kind == draft.kind && p.name == draft.name) : book.byId(draft.id);
    if (!mounted) return;
    setState(() => _book = book);
    _select(kept);
  });

  Future<void> _history() async {
    final undone = await showDialog<bool>(
      context: context,
      builder: (_) => ShowHistoryPanel(_app.client, allowUndo: !_dirty),
    );
    if (!mounted || undone != true) return;
    _app.showEdited();
    await _load();
  }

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
    if (mounted) _edit(draft.copyWith(heads: take.heads, clearTarget: true, clearSourceScene: true));
  });

  Future<void> _captureScene(Preset draft, String scene) => _run(() async {
    final captured = await _app.client.presetFromScene('position', draft.group, scene);
    if (!mounted) return;
    _pickScene = false;
    _edit(draft.copyWith(heads: captured.heads, sourceScene: captured.sourceScene, clearTarget: true));
  });

  Future<void> _aim(Preset draft, {bool again = false}) => _run(() async {
    final target = again ? draft.target : await _pickFloor(draft.target);
    if (!mounted || target == null) return;
    final aimed = await _app.client.presetAimPosition(draft.group, target);
    if (mounted) _edit(draft.copyWith(heads: aimed.heads, target: aimed.target, clearSourceScene: true));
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
    final kinds = presetKinds.keys.where((kind) => _filter.isEmpty || _filter == kind).toList();
    final columns = _filter.isEmpty && MediaQuery.sizeOf(context).width >= 1100;
    return ScreenBody(
      children: [
        SxCard(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              SxHeader(
                'Presets',
                sub: 'Change a preset once and every cue, hotkey and drop look that uses it follows.',
                actions: [
                  ControlHelp('Preset controls', [
                    _presetHistory,
                    if (book?.starters.isNotEmpty ?? false) _starterPresets,
                    if (_app.workspace?.mode != WorkspaceMode.showXpress) ...[_previewPreset, _takePreset],
                    if (!_app.standalone) _linkPreset,
                    _fromScene,
                    _aimPreset,
                    _reaimPreset,
                  ]),
                ],
              ),
              const SizedBox(height: 12),
              Wrap(
                spacing: 8,
                runSpacing: 6,
                crossAxisAlignment: WrapCrossAlignment.center,
                children: [
                  Seg<String>(
                    value: _filter,
                    options: const {'': 'All kinds', ...presetKinds},
                    onChanged: (kind) {
                      if (draft != null && kind.isNotEmpty && draft.kind != kind && _preview) _stopPreview();
                      setState(() => _filter = kind);
                    },
                  ),
                  const ControlTip(
                    'Reload',
                    'Read the saved presets and scene links again.',
                  ).wrap(MiniButton('Reload', onPressed: _busy ? null : () => _leaveDraft(_load))),
                  _presetHistory.wrap(MiniButton('Change history', onPressed: _busy ? null : _history)),
                  if (book != null && book.starters.isNotEmpty) _starterPresets.wrap(MiniButton('Add starter presets', onPressed: _busy ? null : _starters)),
                ],
              ),
              ErrorBox(_error),
              if (book != null && book.error.isNotEmpty) ErrorBox(book.error),
            ],
          ),
        ),
        if (book != null)
          if (columns)
            SliverCrossAxisGroup(
              slivers: [
                for (final (i, kind) in kinds.indexed) ...[
                  if (i > 0) const SliverConstrainedCrossAxis(maxExtent: 12, sliver: SliverToBoxAdapter()),
                  SliverCrossAxisExpanded(flex: 1, sliver: _section(book, kind, draft)),
                ],
              ],
            )
          else
            for (final kind in kinds) _section(book, kind, draft),
      ],
    );
  }

  Widget _section(PresetBook book, String kind, Preset? draft) {
    final presets = book.presets.where((preset) => preset.kind == kind);
    return SxListCard(
      key: ValueKey('presets-$kind'),
      stretch: true,
      padding: const EdgeInsets.all(12),
      children: [
        SxHeader(
          presetKinds[kind]!,
          actions: [
            MiniButton(
              'Add ${presetKinds[kind]!.toLowerCase()}',
              onPressed: _busy
                  ? null
                  : () => _leaveDraft(() => _select(Preset(id: '', kind: kind, group: kind == 'position' ? 'movers' : ''), fresh: true, scroll: true)),
            ),
          ],
        ),
        if (presets.isEmpty && draft?.kind != kind)
          Padding(
            padding: const EdgeInsets.only(top: 8),
            child: Text('No saved presets', style: Sx.sub),
          ),
        for (final preset in presets) ...[
          const SizedBox(height: 8),
          _presetRow(book, preset, preset.id == draft?.id),
          if (draft?.id == preset.id) Padding(key: _editKey, padding: const EdgeInsets.only(top: 8), child: _editorCard(book, draft!)),
        ],
        if (draft != null && draft.id.isEmpty && draft.kind == kind)
          Padding(key: _editKey, padding: const EdgeInsets.only(top: 8), child: _editorCard(book, draft)),
      ],
    );
  }

  Widget _presetRow(PresetBook book, Preset preset, bool selected) {
    final group = preset.group.isEmpty ? 'Every compatible head' : book.groups.where((group) => group.key == preset.group).firstOrNull?.name ?? 'Missing group';
    final use = _editor.usedBy[preset.id] ?? const [];
    final summary = _summary(preset);
    return Semantics(
      button: true,
      selected: selected,
      child: Material(
        color: selected ? Sx.accent.withValues(alpha: .08) : Sx.well,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(9),
          side: BorderSide(color: selected ? Sx.accent : Sx.line),
        ),
        clipBehavior: Clip.antiAlias,
        child: InkWell(
          onTap: _busy || selected ? null : () => _leaveDraft(() => _select(_book!.byId(preset.id), scroll: true)),
          child: Padding(
            padding: const EdgeInsets.all(10),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    if (preset.kind == 'color') ...[_colorDot(preset.hex, size: 16, round: true), const SizedBox(width: 7)],
                    Expanded(
                      child: Text(preset.name, maxLines: 1, overflow: TextOverflow.ellipsis, style: Sx.title),
                    ),
                    if (preset.builtIn) ...[const SizedBox(width: 6), _tag('Built in', Sx.blue)],
                  ],
                ),
                const SizedBox(height: 3),
                Text('${presetKinds[preset.kind]}, $group', maxLines: 1, overflow: TextOverflow.ellipsis, style: Sx.sub.copyWith(fontSize: 11)),
                if (summary.isNotEmpty)
                  Tooltip(
                    message: summary,
                    child: Text(summary, maxLines: 1, overflow: TextOverflow.ellipsis, style: Sx.sub),
                  ),
                if (use.isNotEmpty) ...[
                  const SizedBox(height: 5),
                  Wrap(
                    spacing: 4,
                    runSpacing: 4,
                    crossAxisAlignment: WrapCrossAlignment.center,
                    children: [
                      Text('Used by', style: Sx.sub.copyWith(fontSize: 10)),
                      for (final label in use.take(3)) _tag(label, Sx.text2),
                      if (use.length > 3) Tooltip(message: use.skip(3).join(', '), child: _tag('${use.length - 3} more', Sx.text2)),
                    ],
                  ),
                ],
              ],
            ),
          ),
        ),
      ),
    );
  }

  Widget _tag(String label, Color tone) => Container(
    constraints: const BoxConstraints(maxWidth: 160),
    padding: const EdgeInsets.symmetric(horizontal: 7, vertical: 2),
    decoration: Sx.tint(tone, radius: 9),
    child: Text(
      label,
      maxLines: 1,
      overflow: TextOverflow.ellipsis,
      style: Sx.sub.copyWith(color: tone, fontSize: 10),
    ),
  );

  String _summary(Preset preset) {
    if (preset.kind == 'color') {
      final slots = [
        for (final wheel in _editor.wheels.entries)
          if (nearestWheel(wheel.value, preset.hex) case final slot?) '${wheel.key} ${slot.name}',
      ];
      return slots.isEmpty ? '' : slots.join(', ');
    }
    if (preset.kind == 'position') {
      final count = preset.heads.length;
      return [
        '$count ${count == 1 ? 'head' : 'heads'}',
        if (preset.target != null) 'aimed in 3D' else if (preset.sourceScene case final name? when name.isNotEmpty) 'from $name',
      ].join(', ');
    }
    final zoom = <int>{}, prisms = <String>{}, focus = <int>{};
    for (final model in preset.beam.entries) {
      if (model.value['zoom'] case final value?) zoom.add(_percent(value));
      if (model.value['focus'] case final value?) focus.add(_percent(value));
      final caps = _editor.models[model.key]?.prisms ?? const <Prism>[];
      for (final (index, key) in const ['prism', 'prism2'].indexed) {
        if (model.value[key] case final value?) {
          prisms.add(
            value == 0
                ? 'Prism off'
                : index < caps.length && value == caps[index].on
                ? caps[index].name
                : 'Prism set',
          );
        }
      }
    }
    String range(Set<int> values) => values.length == 1 ? '${values.single}%' : '${values.reduce(math.min)} to ${values.reduce(math.max)}%';
    final parts = [if (zoom.isNotEmpty) 'Zoom ${range(zoom)}', if (prisms.isNotEmpty) prisms.join(', '), if (focus.isNotEmpty) 'Focus ${range(focus)}'];
    if (parts.isNotEmpty) return parts.join(', ');
    final count = preset.beam.length;
    return count == 0 ? 'No beam settings' : '$count fixture ${count == 1 ? 'model' : 'models'}';
  }

  int _percent(int value) => (value * 100 / 255).round();

  Widget _editorCard(PresetBook book, Preset draft) => SxCard(
    padding: const EdgeInsets.all(10),
    child: Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        SxHeader(
          '${presetKinds[draft.kind]} preset',
          sub: _dirty ? 'Unsaved' : null,
          actions: [
            if (_app.workspace?.mode != WorkspaceMode.showXpress)
              _previewPreset.wrap(SxLabeledSwitch('Live preview', value: _preview, onChanged: (_) => _togglePreview())),
          ],
        ),
        if (draft.builtIn) ...[
          Text(draft.name, style: Sx.title),
          if (draft.kind == 'color') _colour(draft),
          if (draft.kind != 'color') Text(_summary(draft), style: Sx.sub),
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
            Text(_summary(draft), style: Sx.sub),
            Wrap(
              spacing: 8,
              runSpacing: 6,
              children: [
                if (_app.workspace?.mode != WorkspaceMode.showXpress)
                  _takePreset.wrap(MiniButton('Take from playing', onPressed: _busy ? null : () => _take(draft))),
                _fromScene.wrap(MiniButton('From scene', onPressed: _busy || _editor.scenes.isEmpty ? null : () => setState(() => _pickScene = !_pickScene))),
                _aimPreset.wrap(MiniButton('Aim at a floor point', onPressed: _busy ? null : () => _aim(draft))),
                if (draft.target != null) _reaimPreset.wrap(MiniButton('Re-aim for this venue', onPressed: _busy ? null : () => _aim(draft, again: true))),
              ],
            ),
            if (_pickScene)
              SxMenu<String>(
                items: {for (final scene in _editor.scenes) scene: scene.replaceFirst(RegExp(r'\.scex$', caseSensitive: false), '')},
                value: null,
                hint: 'Choose a scene',
                onPick: _busy ? null : (scene) => _captureScene(draft, scene),
              ),
          ],
          if (draft.kind == 'beam') _beam(draft),
          const SizedBox(height: 14),
          if (!_app.standalone && draft.id.isNotEmpty) ...[_sceneLinks(book, draft), const SizedBox(height: 12)],
          Wrap(
            spacing: 8,
            runSpacing: 6,
            children: [
              MiniButton('Save preset', primary: true, onPressed: !_busy && _dirty && _canSave ? _save : null),
              if (_saved != null && !_saved!.builtIn)
                MiniButton('Delete preset', danger: true, onPressed: _busy || _savedLinks.isNotEmpty ? null : () => _delete(_saved!)),
            ],
          ),
        ],
      ],
    ),
  );

  Widget _sceneLinks(PresetBook book, Preset draft) {
    final groups = {
      '': 'Every compatible head',
      for (final group in book.groups)
        if (draft.kind != 'position' || group.moves) group.key: group.name,
    };
    final scene = _linkScene, group = _linkGroup ?? draft.group;
    final next = scene == null ? null : PresetSceneLink(scene, group);
    String shortName(String file) => file.replaceFirst(RegExp(r'\.scex$', caseSensitive: false), '');
    void update(List<PresetSceneLink> links) {
      setState(() => _links = links);
      _app.setDirty('presets', _dirty);
    }

    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Align(
          alignment: Alignment.centerLeft,
          child: _linkPreset.wrap(
            MiniButton(_showLinks ? 'Hide scene links' : 'Link ShowXpress scenes', onPressed: () => setState(() => _showLinks = !_showLinks)),
          ),
        ),
        if (_showLinks) ...[
          const SizedBox(height: 7),
          Text('Each link updates the selected group on channels already used by the scene. Review changes when you save.', style: Sx.sub),
          if (_savedLinks.isNotEmpty) Text('Unlinking keeps the scene values. Save after removing all links before deleting the preset.', style: Sx.sub),
          for (final link in _links)
            ListTile(
              contentPadding: EdgeInsets.zero,
              dense: true,
              title: Text(shortName(link.scene)),
              subtitle: Text(groups[link.group] ?? link.group, style: Sx.sub),
              trailing: MiniButton('Unlink', onPressed: _busy ? null : () => update(_links.where((item) => item != link).toList())),
            ),
          const SizedBox(height: 7),
          SxMenu<String>(
            items: {for (final file in _editor.scenes) file: shortName(file)},
            value: scene,
            hint: 'Choose a scene',
            onPick: _editor.scenes.isEmpty || _busy ? null : (file) => setState(() => _linkScene = file),
          ),
          const SizedBox(height: 6),
          SxMenu<String>(items: groups, value: group, onPick: _busy ? null : (value) => setState(() => _linkGroup = value)),
          const SizedBox(height: 6),
          Align(
            alignment: Alignment.centerLeft,
            child: MiniButton('Add scene link', onPressed: _busy || next == null || _links.contains(next) ? null : () => update([..._links, next])),
          ),
        ],
      ],
    );
  }

  Widget _colorDot(String hex, {double size = 25, bool round = false}) {
    final value = int.tryParse(hex, radix: 16);
    return DecoratedBox(
      decoration: BoxDecoration(
        color: value == null ? Sx.well : Color(0xff000000 | value),
        border: Border.all(color: Sx.line2),
        borderRadius: BorderRadius.circular(round ? size / 2 : 5),
      ),
      child: SizedBox.square(dimension: size),
    );
  }

  Widget _colour(Preset draft) => Column(
    crossAxisAlignment: CrossAxisAlignment.start,
    children: [
      TextField(
        controller: _hex,
        readOnly: draft.builtIn,
        decoration: InputDecoration(
          labelText: 'Hex colour',
          hintText: 'rrggbb',
          errorText: draft.builtIn || _hexPattern.hasMatch(_hexValue) ? null : 'Enter six hex digits',
        ),
        onChanged: (_) {
          if (_hexPattern.hasMatch(_hexValue)) {
            _edit(draft.copyWith(hex: _hexValue));
          } else {
            setState(() {});
            _app.setDirty('presets', _dirty);
          }
        },
      ),
      const SizedBox(height: 10),
      for (final wheel in _editor.wheels.entries) ...[
        Text(wheel.key, style: Sx.title),
        const SizedBox(height: 5),
        Wrap(
          spacing: 5,
          runSpacing: 5,
          children: [
            for (final slot in wheel.value)
              Semantics(
                button: !draft.builtIn,
                selected: slot.hex == draft.hex,
                label: '${slot.name}, DMX ${slot.value}',
                child: Tooltip(
                  message: '${slot.name} DMX ${slot.value}',
                  child: InkWell(
                    onTap: draft.builtIn
                        ? null
                        : () {
                            _hex.text = slot.hex;
                            _edit(draft.copyWith(hex: slot.hex));
                          },
                    borderRadius: BorderRadius.circular(9),
                    child: Container(
                      padding: const EdgeInsets.all(3),
                      decoration: BoxDecoration(
                        color: Sx.hover,
                        borderRadius: BorderRadius.circular(9),
                        border: Border.all(color: slot.hex == draft.hex ? Sx.accent : Sx.line),
                      ),
                      child: _colorDot(slot.hex, size: 18),
                    ),
                  ),
                ),
              ),
          ],
        ),
        if (nearestWheel(wheel.value, draft.hex) case final slot?) Text('${slot.name} DMX ${slot.value}', style: Sx.sub),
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
