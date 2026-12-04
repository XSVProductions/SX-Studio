import 'package:flutter/material.dart';
import 'package:sx_api/sx_api.dart';

import '../../theme.dart';
import '../../widgets/sx_widgets.dart';

/// Lets the operator choose Aim targets and review the staged files before applying.
Future<({String revision, List<String> scenes})?> showAimScope(
  BuildContext context, {
  required Json initial,
  required Future<Json> Function(List<String>) load,
  required bool home,
}) => showDialog(
  context: context,
  builder: (context) => _AimScopeDialog(initial: initial, load: load, home: home),
);

class _AimScopeDialog extends StatefulWidget {
  const _AimScopeDialog({required this.initial, required this.load, required this.home});

  final Json initial;
  final Future<Json> Function(List<String>) load;
  final bool home;

  @override
  State<_AimScopeDialog> createState() => _AimScopeDialogState();
}

class _AimScopeDialogState extends State<_AimScopeDialog> {
  late final _scenes = widget.initial.strList('scenes');
  late final _selected = widget.initial.strList('selected').toSet();
  Json? _preview;
  var _error = '';
  var _busy = false;

  Future<void> _check() async {
    setState(() {
      _busy = true;
      _error = '';
    });
    try {
      final preview = await widget.load(_selected.toList());
      if (mounted) setState(() => _preview = preview);
    } on ApiException catch (error) {
      if (mounted) setState(() => _error = error.message);
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    final changes = _preview?.list('changes', (file) => file);
    return AlertDialog(
      backgroundColor: Sx.panel,
      insetPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 20),
      title: Text(changes == null ? 'Choose aim scenes' : 'Review aim changes', style: Sx.title),
      content: SizedBox(
        width: 620,
        height: (MediaQuery.sizeOf(context).height * .6).clamp(140.0, 420.0).toDouble(),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Text(
              changes == null
                  ? 'Choose the output scenes for this show. The adjustment and check files are managed by the aim tool.'
                  : widget.initial.str('show'),
              style: Sx.sub,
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
                        return CheckboxListTile(
                          key: ValueKey(file),
                          dense: true,
                          contentPadding: EdgeInsets.zero,
                          title: Text(file, style: Sx.sub),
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
                      },
                    )
                  : changes.isEmpty
                  ? Text('The show files already match this selection.', style: Sx.sub)
                  : ListView.builder(
                      itemCount: changes.length,
                      itemBuilder: (context, index) {
                        final item = changes[index];
                        return ListTile(
                          dense: true,
                          contentPadding: EdgeInsets.zero,
                          title: Text(item.str('file'), style: TextStyle(color: Sx.text)),
                          subtitle: Text(
                            [
                              item.str('detail'),
                              if (item.strList('heads') case final heads when heads.isNotEmpty) 'Fixtures ${heads.join(', ')}',
                              if (item.strList('channels') case final channels when channels.isNotEmpty) 'Channels ${channels.join(', ')}',
                            ].join('\n'),
                            style: Sx.sub,
                          ),
                        );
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
            widget.home ? 'Reset selected' : 'Apply selected',
            primary: true,
            onPressed: () => Navigator.pop(context, (revision: _preview!.str('revision'), scenes: _selected.toList())),
          ),
      ],
    );
  }
}
