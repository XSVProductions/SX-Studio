import 'package:flutter/material.dart';
import 'package:sx_api/sx_api.dart';

import '../../app_state.dart';
import '../../theme.dart';
import '../../widgets/sx_widgets.dart';
import 'settings_bits.dart';

/// Settings > Show file: lets the SX Player play from SX Studio's own copy
/// of the show (an .sxshow, read from the ShowXpress files) instead of the
/// ShowXpress files themselves. Off until the user ticks it. New in the
/// Flutter app (step 4 of moving off ShowXpress). Laptop only.
class ShowFileCard extends StatefulWidget {
  const ShowFileCard({super.key});

  @override
  State<ShowFileCard> createState() => _ShowFileCardState();
}

class _ShowFileCardState extends State<ShowFileCard> {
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
            sub:
                "SX Studio can keep its own copy of the show, read from the ShowXpress files, and the SX Player can play from it. "
                "The ShowXpress files are only read, never changed. It is made again by itself when one of them changes.",
          ),
          ErrorBox(_error),
          if (i == null && _error.isEmpty)
            Padding(
              padding: const EdgeInsets.only(top: 14),
              child: Text('Reading the setting.', style: Sx.sub),
            ),
          if (i != null) ...[
            const SizedBox(height: 10),
            LinkCheck('Play the SX Player from the show file', value: i.play, onChanged: _busy ? null : (v) => _run((c) => c.showFileSave(v))),
            _line(
              i.play
                  ? 'On. Turn it off to go back to the ShowXpress files, as before.'
                  : 'Off. The SX Player plays from the ShowXpress files, as before. Turn it on once a test run on the rig went well.',
            ),
            _line(
              i.built.isEmpty
                  ? 'Not made yet. It is made when the SX Player starts, or with the button below.'
                  : '${_made(i.built)} ${i.buttons} buttons, ${i.scenes} scenes, ${i.movements} movements, '
                        '${i.fixtures} fixtures, ${i.models} fixture models, ${i.groups} groups.'
                        '${i.stale ? ' A ShowXpress file changed since, so it is made again when the player starts.' : ''}',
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
            const SizedBox(height: 12),
            MiniButton('Make it now', icon: Icons.refresh, onPressed: _busy ? null : () => _run((c) => c.showFileBuild())),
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
