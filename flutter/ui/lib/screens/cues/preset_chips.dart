import 'package:flutter/material.dart';
import 'package:sx_api/sx_api.dart';

import '../../app_state.dart';
import '../../theme.dart';
import '../../widgets/sx_widgets.dart';

/// Preset attachments in a cue or a look hotkey.
class CuePresetChips extends StatefulWidget {
  const CuePresetChips({super.key, required this.refs, required this.info, required this.onChanged});

  final List<PresetRef> refs;
  final CuesInfo info;
  final ValueChanged<List<PresetRef>> onChanged;

  @override
  State<CuePresetChips> createState() => _CuePresetChipsState();
}

class _CuePresetChipsState extends State<CuePresetChips> {
  PresetBook? _book;
  bool _loading = false, _adding = false;
  String _group = '', _error = '';
  Preset? _preset;
  int? _replace;

  Future<void> _open([int? replace]) async {
    setState(() {
      _replace = replace;
      _group = replace == null ? '' : widget.refs[replace].group;
      _preset = null;
      _adding = true;
      _loading = true;
      _error = '';
    });
    try {
      final book = await AppScope.read(context).client.presets();
      if (mounted) setState(() => _book = book);
    } on ApiException catch (error) {
      if (mounted) setState(() => _error = error.message);
    } finally {
      if (mounted) setState(() => _loading = false);
    }
  }

  void _attach() {
    final ref = PresetRef(_group, _preset!.id);
    final values = [...widget.refs];
    final at = _replace;
    if (at != null && at < values.length) {
      values[at] = ref;
    } else if (!values.contains(ref)) {
      values.add(ref);
    }
    widget.onChanged(values);
    setState(() => _adding = false);
  }

  @override
  Widget build(BuildContext context) {
    final refs = widget.refs;
    final book = _book;
    return Padding(
      padding: const EdgeInsets.only(top: 8),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Wrap(
            spacing: 8,
            runSpacing: 6,
            crossAxisAlignment: WrapCrossAlignment.center,
            children: [
              for (final (index, ref) in refs.indexed)
                InputChip(
                  label: Text(
                    '${ref.group.isEmpty ? '' : '${book?.groups.where((g) => g.key == ref.group).firstOrNull?.name ?? ref.group}   '}${widget.info.presetNames[ref.preset] ?? 'Missing preset'}',
                  ),
                  labelStyle: Sx.sub.copyWith(color: widget.info.presetNames.containsKey(ref.preset) ? Sx.blue : Sx.amber),
                  backgroundColor: Sx.well,
                  tooltip: widget.info.presetNames.containsKey(ref.preset) ? 'Change preset' : 'Replace preset',
                  onPressed: () => _open(index),
                  onDeleted: () {
                    setState(() => _adding = false);
                    widget.onChanged([...refs]..removeAt(index));
                  },
                ),
              MiniButton('Add preset', onPressed: _loading || refs.length >= 24 ? null : _open),
            ],
          ),
          if (_adding) ...[
            ErrorBox(_error),
            if (_loading) Text('Reading presets', style: Sx.sub),
            if (book != null && !_loading)
              Wrap(
                spacing: 8,
                runSpacing: 6,
                crossAxisAlignment: WrapCrossAlignment.center,
                children: [
                  SizedBox(
                    width: 160,
                    child: SxMenu<String>(
                      items: {'': 'Preset group', for (final g in book.groups) g.key: g.name},
                      value: _group,
                      onPick: (value) => setState(() => _group = value),
                    ),
                  ),
                  SizedBox(
                    width: 190,
                    child: SxMenu<String>(
                      items: {for (final preset in book.presets) preset.id: '${preset.name}   ${presetKinds[preset.kind]}'},
                      value: _preset?.id,
                      hint: 'Choose a preset',
                      onPick: (id) => setState(() => _preset = book.byId(id)),
                    ),
                  ),
                  MiniButton('Attach preset', primary: true, onPressed: _preset == null ? null : _attach),
                  MiniButton(
                    'Use what is playing',
                    onPressed: widget.info.playingPresets.isEmpty
                        ? null
                        : () {
                            widget.onChanged({...refs, ...widget.info.playingPresets}.take(24).toList());
                            setState(() => _adding = false);
                          },
                  ),
                ],
              ),
          ],
        ],
      ),
    );
  }
}
