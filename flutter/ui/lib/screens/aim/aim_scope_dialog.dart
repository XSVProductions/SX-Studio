import 'package:flutter/material.dart';
import 'package:sx_api/sx_api.dart';

import '../../theme.dart';
import '../../widgets/sx_widgets.dart';
import '../scene/scene_impact.dart';

/// [extra]: aim only, the movements added to the list by hand.
typedef SceneReviewChoice = ({String revision, String reviewedAt, List<String> scenes, List<String> allMovers, List<String> extra});

/// Lets the operator choose output scenes and review the staged files.
Future<SceneReviewChoice?> showSceneScope(
  BuildContext context, {
  required Json initial,
  required Future<Json> Function(List<String> scenes, List<String> allMovers, List<String> extra) load,
  required SxClient client,
  required bool sxOpen,
  bool home = false,
  bool rig = false,
}) => showDialog(
  context: context,
  builder: (context) => _AimScopeDialog(initial: initial, load: load, client: client, sxOpen: sxOpen, home: home, rig: rig),
);

class _AimScopeDialog extends StatefulWidget {
  const _AimScopeDialog({required this.initial, required this.load, required this.client, required this.sxOpen, required this.home, required this.rig});

  final Json initial;
  final Future<Json> Function(List<String> scenes, List<String> allMovers, List<String> extra) load;
  final SxClient client;
  final bool sxOpen, home, rig;

  @override
  State<_AimScopeDialog> createState() => _AimScopeDialogState();
}

class _AimScopeDialogState extends State<_AimScopeDialog> {
  late final _scenes = widget.initial.strList('scenes');
  late final _selected = widget.initial.strList('selected').toSet();
  late final _allMovers = widget.initial.strList('allMovers').toSet();
  late final _newCandidates = widget.initial.strList('newCandidates').toSet();

  /// Aim only: movements added by hand, and the ones that could be.
  late final _extra = widget.initial.strList('extra').toSet();
  late final _addable = widget.initial.strList('addable').toSet();
  Json? _preview;
  var _error = '';
  var _busy = false;

  Future<void> _check() async {
    setState(() {
      _busy = true;
      _error = '';
    });
    try {
      final preview = await widget.load(_selected.toList(), _allMovers.toList(), _extra.toList());
      if (mounted) setState(() => _preview = preview);
    } on ApiException catch (error) {
      if (mounted) setState(() => _error = error.message);
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  /// Name without the folder, for the add list.
  static String _name(String path) => path.split('/').last.replaceAll(RegExp(r'\.gpj$', caseSensitive: false), '');

  Future<void> _add() async {
    final pick = await showDialog<String>(
      context: context,
      builder: (context) => SimpleDialog(
        backgroundColor: Sx.panel,
        title: Text('Add a movement', style: Sx.title),
        children: [
          Padding(
            padding: const EdgeInsets.fromLTRB(24, 0, 24, 8),
            child: Text('Movements in this show that are not on the MOVEMENTS page. The one you pick gets the aim too.', style: Sx.sub),
          ),
          for (final f in (_addable.toList()..sort()))
            SimpleDialogOption(
              onPressed: () => Navigator.pop(context, f),
              child: Text(_name(f), style: TextStyle(color: Sx.text)),
            ),
        ],
      ),
    );
    if (pick == null || !mounted) return;
    setState(() {
      _addable.remove(pick);
      _extra.add(pick);
      if (!_scenes.contains(pick)) _scenes.add(pick);
      _selected.add(pick);
    });
  }

  void _removeAdded(String file) => setState(() {
    _extra.remove(file);
    _scenes.remove(file);
    _selected.remove(file);
    _addable.add(file);
  });

  @override
  Widget build(BuildContext context) {
    final changes = _preview?.list('changes', (file) => file);
    return AlertDialog(
      backgroundColor: Sx.panel,
      insetPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 20),
      title: Text(
        changes == null ? (widget.rig ? 'Choose rig scenes' : 'Choose aim scenes') : (widget.rig ? 'Review rig changes' : 'Review aim changes'),
        style: Sx.title,
      ),
      content: SizedBox(
        width: 620,
        height: (MediaQuery.sizeOf(context).height * .6).clamp(140.0, 420.0).toDouble(),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Text(
              changes == null
                  ? (widget.rig
                        ? 'Choose the scenes that follow this save. Head reversals apply across the show.'
                        : 'Choose the output scenes for this show. The adjustment and check files are managed by the aim tool.')
                  : '${changes.length} files, ${changes.expand((item) => item.strList('heads')).toSet().length} fixtures, '
                        '${changes.expand((item) => item.strList('channels')).toSet().length} named channels',
              style: Sx.sub,
            ),
            const SizedBox(height: 8),
            SelectableText(widget.initial.str('show'), style: Sx.sub),
            Text(widget.sxOpen ? 'ShowXpress is open. A save waits for it to close.' : 'ShowXpress is closed. This is a read only preview.', style: Sx.sub),
            if (changes == null)
              Wrap(
                spacing: 8,
                crossAxisAlignment: WrapCrossAlignment.center,
                children: [
                  MiniButton('Tick all', onPressed: _busy ? null : () => setState(() => _selected.addAll(_scenes))),
                  MiniButton('Untick all', onPressed: _busy ? null : () => setState(_selected.clear)),
                  Text('${_selected.length} of ${_scenes.length} selected', style: Sx.sub),
                  if (!widget.rig && _addable.isNotEmpty) MiniButton('Add a movement', onPressed: _busy ? null : _add),
                ],
              ),
            ErrorBox(_error),
            const SizedBox(height: 8),
            if (_busy) Text('Checking which files will change.', style: Sx.sub),
            Expanded(
              child: changes == null
                  ? ListView.builder(
                      itemCount: _scenes.length,
                      itemBuilder: (context, index) {
                        final file = _scenes[index];
                        final checkbox = CheckboxListTile(
                          key: ValueKey(file),
                          dense: true,
                          contentPadding: EdgeInsets.zero,
                          title: Text(file, style: Sx.sub),
                          subtitle: _extra.contains(file)
                              ? Text('Added by you', style: TextStyle(color: Sx.blue))
                              : _newCandidates.contains(file)
                              ? Text('New candidate', style: TextStyle(color: Sx.amber))
                              : null,
                          value: _selected.contains(file),
                          onChanged: _busy
                              ? null
                              : (value) => setState(() {
                                  if (value == true) {
                                    _selected.add(file);
                                  } else {
                                    _selected.remove(file);
                                  }
                                }),
                        );
                        return Column(
                          crossAxisAlignment: CrossAxisAlignment.stretch,
                          children: [
                            checkbox,
                            if (widget.rig && _selected.contains(file))
                              CheckboxListTile(
                                dense: true,
                                contentPadding: const EdgeInsets.only(left: 20),
                                title: Text('Use all movers', style: Sx.sub),
                                value: _allMovers.contains(file),
                                onChanged: _busy
                                    ? null
                                    : (on) => setState(() {
                                        if (on == true) {
                                          _allMovers.add(file);
                                        } else {
                                          _allMovers.remove(file);
                                        }
                                      }),
                              ),
                            if (_extra.contains(file))
                              Align(
                                alignment: Alignment.centerRight,
                                child: MiniButton('Take off the list', onPressed: _busy ? null : () => _removeAdded(file)),
                              ),
                            if (file.startsWith('scenes/') && file.toLowerCase().endsWith('.scex'))
                              Align(
                                alignment: Alignment.centerRight,
                                child: MiniButton(
                                  'What touches this scene',
                                  onPressed: () => showDialog<void>(
                                    context: context,
                                    builder: (_) => SceneImpactPanel(widget.client, file.substring('scenes/'.length), editable: false),
                                  ),
                                ),
                              ),
                            if (file.toLowerCase().endsWith('grand entrance.gpj'))
                              Text(
                                'Player buttons using this movement share one file. The rendered Grand Entrance scene has its own selection.',
                                style: Sx.sub,
                              ),
                          ],
                        );
                      },
                    )
                  : changes.isEmpty
                  ? Text('The show files already match this selection.', style: Sx.sub)
                  : ListView.builder(
                      itemCount: changes.length,
                      itemBuilder: (context, index) {
                        final item = changes[index];
                        return _FileDiff(item);
                      },
                    ),
            ),
          ],
        ),
      ),
      actions: [
        MiniButton('Cancel', onPressed: () => Navigator.pop(context)),
        if (changes != null) MiniButton('Back', onPressed: () => setState(() => _preview = null)),
        if (changes == null)
          MiniButton('Review selected', primary: true, onPressed: _busy ? null : _check)
        else
          MiniButton(
            widget.rig
                ? 'Save selected'
                : widget.home
                ? 'Reset selected'
                : 'Apply selected',
            primary: true,
            onPressed: () => Navigator.pop(context, (
              revision: _preview!.str('revision'),
              reviewedAt: _preview!.str('reviewedAt'),
              scenes: _selected.toList(),
              allMovers: _allMovers.toList(),
              extra: _extra.toList(),
            )),
          ),
      ],
    );
  }
}

class _FileDiff extends StatelessWidget {
  const _FileDiff(this.item);

  final Json item;

  @override
  Widget build(BuildContext context) {
    final diff = item.list('diff', (row) => row);
    final subtitle = Text(
      [
        item.str('detail'),
        if (item.strList('heads') case final heads when heads.isNotEmpty) 'Fixtures ${heads.join(', ')}',
        if (item.strList('channels') case final channels when channels.isNotEmpty) 'Channels ${channels.join(', ')}',
      ].join('\n'),
      style: Sx.sub,
    );
    final title = Text(item.str('file'), style: TextStyle(color: Sx.text));
    if (diff.isEmpty) return ListTile(title: title, subtitle: subtitle, dense: true, contentPadding: EdgeInsets.zero);
    return ExpansionTile(
      tilePadding: EdgeInsets.zero,
      title: title,
      subtitle: subtitle,
      children: [
        SizedBox(
          height: (diff.length * 72.0).clamp(72.0, 260.0).toDouble(),
          child: ListView.builder(
            primary: false,
            itemCount: diff.length,
            itemBuilder: (context, index) {
              final row = diff[index];
              return ListTile(
                dense: true,
                title: Text(['Fixture ${row.str('head')}', row.str('channel'), if (row['step'] != null) 'Step ${row.integer('step')}'].join(', ')),
                subtitle: Text('Before ${row.strOrNull('before') ?? 'absent'}\nAfter ${row.strOrNull('after') ?? 'absent'}', style: Sx.sub),
              );
            },
          ),
        ),
      ],
    );
  }
}
