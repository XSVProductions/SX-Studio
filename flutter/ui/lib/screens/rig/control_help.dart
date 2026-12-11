import 'package:flutter/material.dart';

import '../../theme.dart';
import 'hover.dart';

/// One control's label and explanation, shared by its tooltip and help list.
class ControlTip {
  const ControlTip(this.label, this.message);

  final String label, message;

  /// Uses mouse hover by default so tapping, holding and dragging still work.
  Widget wrap(Widget child, {bool touch = false}) => HoverTip(message: message, touch: touch, child: child);
}

/// A question-mark button for reading control explanations on any device.
class ControlHelp extends StatelessWidget {
  const ControlHelp(this.title, this.tips, {super.key});

  final String title;
  final List<ControlTip> tips;

  @override
  Widget build(BuildContext context) => IconButton(
    tooltip: title,
    onPressed: () => showDialog<void>(
      context: context,
      builder: (context) => AlertDialog(
        backgroundColor: Sx.card,
        title: Text(title, style: Sx.title),
        content: ConstrainedBox(
          constraints: const BoxConstraints(maxWidth: 460),
          child: Scrollbar(
            thumbVisibility: true,
            child: SingleChildScrollView(
              primary: true,
              padding: const EdgeInsets.only(right: 8),
              child: Column(
                mainAxisSize: MainAxisSize.min,
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  for (final tip in tips)
                    Padding(
                      padding: const EdgeInsets.only(bottom: 10),
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            tip.label,
                            style: TextStyle(fontWeight: FontWeight.w700, fontSize: 13.5, color: Sx.text),
                          ),
                          const SizedBox(height: 2),
                          Text(tip.message, style: Sx.sub.copyWith(height: 1.35)),
                        ],
                      ),
                    ),
                ],
              ),
            ),
          ),
        ),
        actions: [TextButton(onPressed: () => Navigator.pop(context), child: const Text('Got it'))],
      ),
    ),
    icon: Icon(Icons.help_outline, size: 18, color: Sx.dim),
    visualDensity: VisualDensity.compact,
  );
}
