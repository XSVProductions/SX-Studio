import 'package:flutter/material.dart';
import 'package:sx_api/sx_api.dart';

import '../../app_state.dart';
import '../../theme.dart';
import '../../widgets/sx_widgets.dart';
import '../rig/control_help.dart';
import 'settings_bits.dart';

const _playCopy = ControlTip('Play from the show file', 'Plays from the SX Studio copy made from the ShowXpress files.');
const _masterCopy = ControlTip('Master copy', 'Makes the SX Studio show file the main copy. SX Studio saves edits to both copies.');
const _keepCopy = ControlTip('Keep the changes', 'Accept the edits made outside SX Studio into the main copy.');
const _restoreCopy = ControlTip('Put the copy back', 'Review which changed ShowXpress files to replace with the saved copy.');

/// Settings > Show file: lets the SX Player play from SX Studio's own copy
/// of the show (an .sxshow, read from the ShowXpress files) instead of the
/// ShowXpress files themselves. On by default. With the master copy ticked
/// (phase C) the show file in the show folder is the show: SX Studio's saves
/// go into it, and a change made in ShowXpress waits here to be kept or put
/// back. New in the Flutter app (step 4 of moving off ShowXpress). Laptop only.
class ShowFileCard extends StatefulWidget {
  const ShowFileCard({super.key});

  @override
  State<ShowFileCard> createState() => _ShowFileCardState();
}

class _ShowFileCardState extends State<ShowFileCard> with ShowWatcher {
  ShowFileInfo? _info;
  var _error = '';
  var _busy = false;

  @override
  void initState() {
    super.initState();
    _run((c) => c.showFile());
  }

  Future<void> _run(Future<ShowFileInfo> Function(SxClient c) call) async {
    setState(() => _busy = true);
    try {
      final i = await call(AppScope.read(context).client);
      if (mounted) {
        setState(() {
          _info = i;
          _error = '';
        });
      }
    } on ApiException catch (e) {
      if (mounted) setState(() => _error = e.message);
    }
    if (mounted) setState(() => _busy = false);
  }

  @override
  void onQueueRan() => _run((c) => c.showFile());

  @override
  void onSxClosed() => _run((c) => c.showFile());

  Future<void> _master(bool on) async {
    final ok = on
        ? await settingsAsk(
            context,
            'Make the show file the master copy?',
            "It goes into the show folder, so it travels with the show to Google Drive and the Mac. SX Studio's saves go into it "
                'and into the ShowXpress files as always, so ShowXpress still works. A change made in ShowXpress is not played '
                'until you keep it here.',
            'Make it the master',
          )
        : await settingsAsk(
            context,
            'Stop using the master copy?',
            'The show file is taken out of the show folder, and the ShowXpress files are the show again. '
                'Changes made in ShowXpress that you have not kept stay as ShowXpress has them.',
            'Stop',
          );
    if (ok && mounted) await _run((c) => c.showFileMaster(on));
  }

  Future<void> _putBack({bool undo = false}) async {
    final ShowFileRestorePreview preview;
    try {
      preview = await AppScope.read(context).client.showFileRestorePreview(undo: undo);
    } on ApiException catch (e) {
      if (mounted) setState(() => _error = e.message);
      return;
    }
    if (!mounted) return;
    if (preview.files.isEmpty) {
      setState(() => _error = 'There are no files to restore.');
      return;
    }
    const patch = 'fixtures.ini';
    final selected = {
      for (final file in preview.files)
        if (undo || file.rel.toLowerCase() != patch) file.rel,
    };
    final ok = await showDialog<bool>(
      context: context,
      builder: (dialog) => StatefulBuilder(
        builder: (context, change) => AlertDialog(
          backgroundColor: Sx.panel,
          title: Text(undo ? 'Undo the last restore?' : 'Review the files to restore', style: Sx.title),
          scrollable: true,
          content: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(preview.show, style: TextStyle(color: Sx.text2)),
              const SizedBox(height: 8),
              for (final file in preview.files) ...[
                LinkCheck(
                  '${file.rel} (${file.kind == 'gone'
                      ? 're-create'
                      : file.kind == 'added'
                      ? 'remove'
                      : 'replace'})',
                  value: selected.contains(file.rel),
                  onChanged: undo
                      ? null
                      : (on) => change(() {
                          if (on) {
                            selected.add(file.rel);
                          } else {
                            selected.remove(file.rel);
                          }
                        }),
                ),
                if (file.detail.isNotEmpty)
                  Padding(
                    padding: const EdgeInsets.only(left: 12, bottom: 6),
                    child: Text(file.detail, style: Sx.sub),
                  ),
              ],
              const SizedBox(height: 8),
              Text('Save and close ShowXpress before writing these files.', style: Sx.sub),
            ],
          ),
          actions: [
            MiniButton('Cancel', onPressed: () => Navigator.pop(dialog, false)),
            MiniButton(undo ? 'Undo restore' : 'Put it back', primary: true, onPressed: selected.isEmpty ? null : () => Navigator.pop(dialog, true)),
          ],
        ),
      ),
    );
    if (ok != true || !mounted) return;
    final includesPatch = selected.any((name) => name.toLowerCase() == patch);
    if (includesPatch &&
        !await settingsAsk(
          context,
          'Write the fixture patch?',
          'This writes fixtures.ini in ${preview.show}. Verify the fixture patch before continuing.',
          'Write the patch',
        )) {
      return;
    }
    if (mounted) await _run((c) => c.showFilePutBack(preview.revision, selected.toList(), patch: includesPatch, undo: undo));
  }

  static String _kindWord(String kind) => switch (kind) {
    'added' => 'new',
    'gone' => 'deleted',
    _ => 'changed',
  };

  /// "Made at 8:30 PM, 29 Nov." in this computer's time.
  static String _made(String iso) {
    final t = DateTime.tryParse(iso)?.toLocal();
    if (t == null) return '';
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    final h = t.hour % 12 == 0 ? 12 : t.hour % 12;
    return 'Made at $h:${t.minute.toString().padLeft(2, '0')} ${t.hour < 12 ? 'AM' : 'PM'}, ${t.day} ${months[t.month - 1]}.';
  }

  @override
  Widget build(BuildContext context) {
    final i = _info;
    return SxCard(
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const SxHeader(
            'Show file',
            actions: [
              ControlHelp('Show file controls', [_playCopy, _masterCopy, _keepCopy, _restoreCopy]),
            ],
            sub:
                "SX Studio keeps its own copy of the show, read from the ShowXpress files, and the SX Player plays from it. "
                "It is made again by itself when one of them changes, unless it is the master copy.",
          ),
          ErrorBox(_error),
          if (i == null && _error.isEmpty)
            Padding(
              padding: const EdgeInsets.only(top: 14),
              child: Text('Reading the setting.', style: Sx.sub),
            ),
          if (i != null) ...[
            const SizedBox(height: 10),
            _playCopy.wrap(
              LinkCheck('Play the SX Player from the show file', value: i.play, onChanged: _busy ? null : (v) => _run((c) => c.showFileSave(v))),
              touch: true,
            ),
            _line(i.play ? 'On, the default. Turn it off to play from the ShowXpress files instead.' : 'Off. The SX Player plays from the ShowXpress files.'),
            _line(
              i.built.isEmpty
                  ? 'Not made yet. It is made when the SX Player starts, or with the button below.'
                  : '${_made(i.built)} ${i.buttons} buttons, ${i.scenes} scenes, ${i.movements} movements, '
                        '${i.fixtures} fixtures, ${i.models} fixture models, ${i.groups} groups.'
                        '${i.stale && !i.master ? ' A ShowXpress file changed since, so it is made again when the player starts.' : ''}',
            ),
            const SizedBox(height: 10),
            _masterCopy.wrap(LinkCheck('Keep the show in the show file (master copy)', value: i.master, onChanged: _busy ? null : _master), touch: true),
            _line(
              i.master
                  ? "On. The show file in the show folder is the show. SX Studio's saves go into it and into the ShowXpress files."
                  : 'Off. The ShowXpress files are the show.',
            ),
            if (i.pending.isNotEmpty)
              Container(
                width: double.infinity,
                margin: const EdgeInsets.only(top: 10),
                padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 10),
                decoration: Sx.tint(Sx.amber),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      '${i.pending.length == 1 ? '1 ShowXpress file was' : '${i.pending.length} ShowXpress files were'} changed outside SX Studio. '
                      'The SX Player plays the show file copy until you choose:',
                      style: TextStyle(color: Sx.text, fontSize: 13),
                    ),
                    const SizedBox(height: 6),
                    for (final c in i.pending.take(20)) Text('${c.rel} (${_kindWord(c.kind)})', style: TextStyle(color: Sx.text2, fontSize: 12.5)),
                    if (i.pending.length > 20) Text('and ${i.pending.length - 20} more.', style: TextStyle(color: Sx.text2, fontSize: 12.5)),
                    const SizedBox(height: 10),
                    Wrap(
                      spacing: 8,
                      runSpacing: 8,
                      children: [
                        _keepCopy.wrap(MiniButton('Keep the changes', icon: Icons.check, onPressed: _busy ? null : () => _run((c) => c.showFileKeep()))),
                        _restoreCopy.wrap(MiniButton('Put the copy back', icon: Icons.undo, onPressed: _busy ? null : () => _putBack())),
                      ],
                    ),
                  ],
                ),
              ),
            if (i.broken.isNotEmpty)
              Container(
                width: double.infinity,
                margin: const EdgeInsets.only(top: 10),
                padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 10),
                decoration: Sx.tint(Sx.amber),
                child: Text("These scenes or movements can't be played: ${i.broken.join(', ')}", style: TextStyle(color: Sx.text, fontSize: 13)),
              ),
            if (i.notes.isNotEmpty)
              Container(
                width: double.infinity,
                margin: const EdgeInsets.only(top: 10),
                padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 10),
                decoration: Sx.tint(Sx.amber),
                child: Text('In the fixture list: ${i.notes.join(' ')}', style: TextStyle(color: Sx.text, fontSize: 13)),
              ),
            if (i.message.isNotEmpty)
              Container(
                width: double.infinity,
                margin: const EdgeInsets.only(top: 10),
                padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 10),
                decoration: Sx.tint(Sx.blue),
                child: Text(i.message, style: TextStyle(color: Sx.text, fontSize: 13)),
              ),
            if (i.canUndoRestore) MiniButton('Undo last restore', icon: Icons.undo, onPressed: _busy ? null : () => _putBack(undo: true)),
            if (!i.master) ...[
              const SizedBox(height: 12),
              MiniButton('Make it now', icon: Icons.refresh, onPressed: _busy ? null : () => _run((c) => c.showFileBuild())),
            ],
          ],
        ],
      ),
    );
  }

  Widget _line(String text) => Padding(
    padding: const EdgeInsets.only(top: 6),
    child: Text(text, style: Sx.sub),
  );
}
