import 'package:flutter/material.dart';

import '../../theme.dart';
import '../../widgets/sx_widgets.dart';

/// What [HandLaterDialog] answers: minutes from now, or a time of day.
typedef HandLater = ({int? mins, String? at});

/// "8:30 PM", as the screen shows times.
String clockOf(DateTime t) => '${t.hour % 12 == 0 ? 12 : t.hour % 12}:${t.minute.toString().padLeft(2, '0')} ${t.hour < 12 ? 'AM' : 'PM'}';

/// Picks when the SX Player hands over to ShowXpress by itself: after a
/// warm-up hour, or when the formalities end. New in SX Studio.
class HandLaterDialog extends StatefulWidget {
  const HandLaterDialog({super.key});

  @override
  State<HandLaterDialog> createState() => _HandLaterDialogState();
}

class _HandLaterDialogState extends State<HandLaterDialog> {
  /// Minutes from now, or 0 for a time of day.
  var _mins = 60;
  final _at = TextEditingController();

  @override
  void dispose() {
    _at.dispose();
    super.dispose();
  }

  void _set() => Navigator.pop<HandLater>(context, _mins == 0 ? (mins: null, at: _at.text.trim()) : (mins: _mins, at: null));

  @override
  Widget build(BuildContext context) => AlertDialog(
    title: Text('Hand over to ShowXpress later', style: Sx.title),
    content: SizedBox(
      width: 460,
      child: Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            'At that time the player stops, and ShowXpress opens and carries on with what is playing, as Hand over does. '
            'The screen says so a minute before. It happens with this window closed too.',
            style: TextStyle(color: Sx.text2, height: 1.4),
          ),
          const SizedBox(height: 14),
          Seg<int>(
            value: _mins,
            options: const {15: '15 min', 30: '30 min', 45: '45 min', 60: '1 hour', 0: 'At a time'},
            onChanged: (v) => setState(() => _mins = v),
          ),
          if (_mins == 0) ...[
            const SizedBox(height: 12),
            TextField(
              controller: _at,
              autofocus: true,
              keyboardType: TextInputType.datetime,
              decoration: const InputDecoration(hintText: '20:30', labelText: 'Time, 24 hour'),
              onChanged: (_) => setState(() {}),
              onSubmitted: (_) => _at.text.trim().isEmpty ? null : _set(),
            ),
          ],
        ],
      ),
    ),
    actions: [
      TextButton(onPressed: () => Navigator.pop(context), child: const Text('Cancel')),
      FilledButton(onPressed: _mins == 0 && _at.text.trim().isEmpty ? null : _set, child: const Text('Set')),
    ],
  );
}
