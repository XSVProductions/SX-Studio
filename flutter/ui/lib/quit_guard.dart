import 'dart:async';

import 'package:flutter/material.dart';
import 'package:sx_api/sx_api.dart';

import 'theme.dart';

/// What quitting SX Studio would stop that runs by itself. Quitting stops the
/// engine, and the SX Player and the Auto Show live in it. Live aim isn't
/// here: someone is at the laptop then.
enum QuitStops { player, autoShow }

/// Asks the engine what quitting would stop. Null when nothing runs, or when
/// the engine doesn't answer within two seconds (then nothing is asked: a
/// stuck engine must not keep the app from quitting).
Future<QuitStops?> quitStops(SxClient client) async {
  try {
    final s = await client.status().timeout(const Duration(seconds: 2));
    if (s.play) return QuitStops.player;
    if (s.auto?.running ?? false) return QuitStops.autoShow;
  } on Exception {
    // no answer: quit as before
  }
  return null;
}

/// What happens to the lights if SX Studio quits, or closes to [update].
String quitWarning(QuitStops what, {bool update = false}) {
  final doing = update ? 'Updating closes SX Studio for a moment, which stops' : 'Quitting SX Studio stops';
  return switch (what) {
    QuitStops.player =>
      'The SX Player is playing the lights. $doing it, and the room goes dark until you start it again.'
          '\n\nTo keep the lights on, hand over to ShowXpress first, on the SX Player screen.',
    QuitStops.autoShow => 'The Auto Show is running. $doing it, and ShowXpress stays on the buttons it has now.',
  };
}

/// Asks before quitting while [what] runs. True to quit.
Future<bool> askQuit(BuildContext context, QuitStops what) async =>
    await showDialog<bool>(
      context: context,
      builder: (context) => AlertDialog(
        title: Text('Quit SX Studio?', style: Sx.title),
        content: Text(quitWarning(what), style: TextStyle(color: Sx.text2, fontSize: 13.5, height: 1.45)),
        actions: [
          OutlinedButton(onPressed: () => Navigator.pop(context, false), child: const Text('Keep running')),
          FilledButton(onPressed: () => Navigator.pop(context, true), child: const Text('Quit anyway')),
        ],
      ),
    ) ??
    false;
