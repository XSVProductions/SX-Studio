import 'dart:async';

import 'package:flutter/gestures.dart';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:sx_api/sx_api.dart';
import 'package:sx_studio/screens/cues/cues_screen.dart' show NightRail;
import 'package:sx_studio/screens/cues/hotkeys.dart';
import 'package:sx_studio/screens/lab/hand_later.dart';
import 'package:sx_studio/screens/lab/lab_grid.dart';
import 'package:sx_studio/screens/lab/lab_live.dart';
import 'package:sx_studio/screens/lab/lab_screen.dart';

import 'lab_fixture.dart';

TileState tileOf(WidgetTester t, String title) => t.widget<TileView>(find.ancestor(of: find.text(title), matching: find.byType(TileView))).state.value;

/// Presses [yes] in the dialog on top.
Future<void> confirm(WidgetTester t, String yes) async {
  await t.tap(find.descendant(of: find.byType(AlertDialog), matching: find.widgetWithText(FilledButton, yes)));
  await t.pump();
}

void main() {
  testWidgets('the board shows the show pages in order, without empty pages', (t) async {
    final h = await pumpLab(t, Script());
    expect(find.text('COLORS'), findsOneWidget);
    expect(find.text('MOVEMENTS'), findsOneWidget);
    expect(find.text('EMPTY'), findsNothing);
    expect(find.text('[A] scene'), findsOneWidget);
    expect(find.text('8 steps · BPM flash'), findsOneWidget);
    expect(find.text('scene file missing'), findsOneWidget);
    expect(find.text('[H] movement'), findsOneWidget);
    expect(find.text('Start the player'), findsOneWidget);
    await h.end();
  });

  testWidgets('Pre-show check opens the Pre-show Check, which has the SX Player lines', (t) async {
    final h = await pumpLab(t, Script(), width: 390);
    await t.ensureVisible(find.text('Pre-show check'));
    await t.tap(find.text('Pre-show check'));
    await t.pump();
    expect(h.app.tab, 'pre');
    await h.end();
  });

  testWidgets('outside a Studio project the player offers hand-over and leaves out the Cues cards', (t) async {
    final s = Script();
    final h = await pumpLab(t, s);
    expect(h.app.standalone, isFalse);
    await t.tap(find.text('RED'));
    await t.pump();
    await t.pump();
    expect(find.text('Hand over to ShowXpress'), findsOneWidget);
    expect(find.text('Hand over later'), findsOneWidget);
    expect(find.byType(HotkeysCard), findsNothing, reason: 'hotkeys use /api/cues, which only Studio mode answers');
    expect(find.byType(NightRail), findsNothing);
    expect(s.gets.where((p) => p.startsWith('/api/cues')), isEmpty);
    await h.end();
  });

  testWidgets('tapping a scene while stopped starts the player and plays it', (t) async {
    final s = Script();
    final h = await pumpLab(t, s);
    await t.tap(find.text('RED'));
    await t.pump();
    await t.pump();
    expect(s.posts.map((p) => p.$1), containsAllInOrder(['/api/lab/start', '/api/lab/cmd']));
    expect(s.cmds.single, {'cmd': 'press', 'sec': 'page1_button1'});
    expect(tileOf(t, 'RED').on, isTrue);
    expect(find.text('Playing on DMX USB. Tap a button to start or stop it.'), findsOneWidget);
    expect(find.text('Stop the player'), findsOneWidget);
    expect(find.text('TEMPO'), findsOneWidget);
    await h.end();
  });

  testWidgets('a tap shows at once, before the engine answers, and the status corrects it', (t) async {
    final s = Script()
      ..running = true
      ..status = playerStatus();
    final h = await pumpLab(t, s);
    s.cmdGate = Completer();
    await t.tap(find.text('RIG ID'));
    await t.pump();
    expect(tileOf(t, 'RIG ID').on, isTrue, reason: 'on before the engine answered');

    // A status from before the press doesn't undo it while the command is out.
    await h.poll();
    expect(tileOf(t, 'RIG ID').on, isTrue);

    s.cmdGate!.complete({'ok': true});
    await t.pump();
    // The engine never turned it on. The first status after the answer may be
    // older than the command, the second one wins.
    await t.pump(const Duration(milliseconds: 130));
    await t.pump();
    expect(tileOf(t, 'RIG ID').on, isTrue);
    await h.poll();
    expect(tileOf(t, 'RIG ID').on, isFalse);
    expect(tileOf(t, 'RIG ID').text, '2 steps');
    await h.end();
  });

  testWidgets('a playing button shows its step, and goes off when tapped', (t) async {
    final s = Script()
      ..running = true
      ..status = playerStatus(
        on: [
          {'slot': 'page1_button2', 'step': 3, 'of': 8, 'bpm': true},
          {'slot': 'page2_button1', 'step': 5, 'of': 12, 'mv': true},
        ],
      );
    final h = await pumpLab(t, s);
    expect(tileOf(t, 'RAINBOW CHASE').text, 'step 3 of 8');
    expect(tileOf(t, 'CIRCLE').text, 'moving');
    await t.tap(find.text('RAINBOW CHASE'));
    await t.pump();
    expect(tileOf(t, 'RAINBOW CHASE').on, isFalse);
    expect(s.cmds.last, {'cmd': 'press', 'sec': 'page1_button2'});
    s.status = playerStatus(
      on: [
        {'slot': 'page2_button1', 'step': 6, 'of': 12, 'mv': true},
      ],
    );
    await h.poll();
    expect(tileOf(t, 'RAINBOW CHASE').on, isFalse);
    expect(tileOf(t, 'RAINBOW CHASE').text, '8 steps · BPM flash');
    await h.end();
  });

  testWidgets('on a one-at-a-time page a tap turns the others off at once', (t) async {
    final s = Script()
      ..running = true
      ..status = playerStatus(
        on: [
          {'slot': 'page2_button1', 'step': 1, 'of': 12, 'mv': true},
        ],
      );
    final h = await pumpLab(t, s);
    s.cmdGate = Completer();
    await t.tap(find.text('FIGURE 8'));
    await t.pump();
    expect(tileOf(t, 'FIGURE 8').on, isTrue);
    expect(tileOf(t, 'CIRCLE').on, isFalse);
    s.cmdGate!.complete({'ok': true});
    await h.end();
  });

  testWidgets('a status poll rebuilds only the tiles whose state changed', (t) async {
    final s = Script()
      ..running = true
      ..status = playerStatus();
    final h = await pumpLab(t, s);
    await h.poll();
    final built = <String>[];
    debugOnRebuildDirtyWidget = (e, _) => switch (e.widget) {
      TileView(:final tile) => built.add(tile.title),
      LabScreen() => built.add('the screen'),
      _ => null,
    };
    addTearDown(() => debugOnRebuildDirtyWidget = null);
    await h.poll();
    expect(built, isEmpty, reason: 'the same status again');
    s.status = playerStatus(
      on: [
        {'slot': 'page1_button2', 'step': 3, 'of': 8, 'bpm': true},
      ],
    );
    await h.poll();
    expect(built, ['RAINBOW CHASE']);
    await h.end();
  });

  testWidgets('a button whose file is missing says so and sends nothing', (t) async {
    final s = Script()
      ..running = true
      ..status = playerStatus();
    final h = await pumpLab(t, s);
    await t.tap(find.text('GONE'));
    await t.pump();
    expect(find.text('GONE: its file is missing.'), findsWidgets);
    expect(s.cmds, isEmpty);
    await h.end();
  });

  testWidgets('blackout shows at once and follows the status', (t) async {
    final s = Script()
      ..running = true
      ..status = playerStatus();
    final h = await pumpLab(t, s);
    await t.tap(find.text('Blackout'));
    await t.pump();
    expect(find.text('Blackout is ON'), findsOneWidget);
    expect(s.cmds.last, {'cmd': 'bo', 'on': true});
    s.status = playerStatus(bo: true);
    await h.poll();
    expect(find.text('Blackout is ON'), findsOneWidget);
    await h.end();
  });

  testWidgets('a speed fader sends its value, at most every 60 ms', (t) async {
    final s = Script()
      ..running = true
      ..status = playerStatus();
    final h = await pumpLab(t, s);
    expect(find.text('×1.00 (normal)'), findsNWidgets(3), reason: 'the speed faders');
    expect(find.text('Faders'), findsOneWidget);
    expect(find.text('Fader 3'), findsOneWidget, reason: 'the dimmer master, in percent');
    expect(find.byType(Slider), findsNWidgets(4));
    final slider = find.byType(Slider).at(1);
    await t.drag(slider, const Offset(400, 0));
    await t.pump(const Duration(milliseconds: 70));
    final f = s.cmds.where((c) => c['cmd'] == 'fader').toList();
    expect(f, hasLength(1));
    expect(f.single['k'], 1);
    expect(f.single['v'], 1.0);
    expect(find.text('×4.0'), findsOneWidget);
    await h.end();
  });

  testWidgets('a key on the keyboard plays the button with that trigger', (t) async {
    final s = Script()
      ..running = true
      ..status = playerStatus();
    final h = await pumpLab(t, s);
    await t.sendKeyEvent(LogicalKeyboardKey.keyA);
    await t.pump();
    await t.sendKeyEvent(LogicalKeyboardKey.keyZ);
    await t.pump();
    expect(s.cmds, [
      {'cmd': 'key', 'key': 'a'},
    ]);
    await h.end();
  });

  testWidgets('outside Studio mode a show key plays its button even if a Studio hotkey used it', (t) async {
    hotkeysInUse.add('a');
    addTearDown(hotkeysInUse.clear);
    final s = Script()
      ..running = true
      ..status = playerStatus();
    final h = await pumpLab(t, s);
    await t.sendKeyEvent(LogicalKeyboardKey.keyA);
    await t.pump();
    expect(s.cmds, [
      {'cmd': 'key', 'key': 'a'},
    ]);
    await h.end();
  });

  testWidgets('the interface unplugged and back', (t) async {
    final s = Script()
      ..running = true
      ..status = playerStatus()
      ..event = {'n': 4, 'kind': 'restart', 'text': 'old news', 'at': ''};
    final h = await pumpLab(t, s);
    await h.poll();
    expect(find.text('old news'), findsNothing, reason: 'an event from before the screen opened is not shown');

    s.status = playerStatus(iface: 'lost');
    s.event = {'n': 5, 'kind': 'lost', 'text': 'The DMX interface was unplugged. Plug it back in - the player carries on by itself.', 'at': ''};
    await h.poll();
    expect(find.textContaining('The DMX interface is unplugged.'), findsOneWidget);
    expect(find.textContaining('The DMX interface was unplugged.'), findsOneWidget, reason: 'toast');

    s.status = playerStatus(reconn: 1);
    s.event = {'n': 6, 'kind': 'back', 'text': 'The DMX interface is back - the lights are playing again.', 'at': ''};
    await h.poll();
    expect(find.textContaining('The DMX interface is unplugged.'), findsNothing);
    expect(find.textContaining('The DMX interface is back'), findsOneWidget);
    await h.end();
  });

  testWidgets('the player restarting itself is said under the controls', (t) async {
    final s = Script()
      ..running = true
      ..status = playerStatus();
    final h = await pumpLab(t, s);
    await h.poll();
    s.event = {'n': 1, 'kind': 'restart', 'text': 'The SX Player stopped by itself and was started again.', 'at': ''};
    await h.poll();
    // The first event since the screen opened only sets the mark.
    expect(find.text('The SX Player stopped by itself and was started again.'), findsNothing);
    s.event = {'n': 2, 'kind': 'restart', 'text': 'Started again.', 'at': ''};
    await h.poll();
    expect(find.text('Started again.'), findsWidgets);
    await h.end();
  });

  testWidgets('the player stopping with no event says SX Studio lost it', (t) async {
    final s = Script()
      ..running = true
      ..status = playerStatus();
    final h = await pumpLab(t, s);
    s.running = false;
    await t.pump(const Duration(milliseconds: 500));
    await t.pump();
    expect(find.text('The player stopped. SX Studio lost it.'), findsOneWidget);
    expect(find.text('Start the player'), findsOneWidget);
    await h.end();
  });

  testWidgets('a command the player is gone for stops the screen', (t) async {
    final s = Script()
      ..running = true
      ..status = playerStatus();
    final h = await pumpLab(t, s);
    s.cmdGate = Completer()..complete({'ok': false, 'gone': true, 'error': 'The SX Player stopped.'});
    await t.tap(find.text('RED'));
    await t.pump();
    await t.pump();
    expect(find.text('Start the player'), findsOneWidget);
    expect(find.text('The SX Player stopped.'), findsWidgets);
    await h.end();
  });

  testWidgets('hand over to ShowXpress', (t) async {
    final s = Script()
      ..running = true
      ..status = playerStatus()
      ..handoff = {
        'ok': true,
        'error': '',
        'out': '',
        'titles': ['RED', 'CIRCLE'],
        'auto': false,
        'test': false,
      };
    final h = await pumpLab(t, s);
    await t.tap(find.text('Hand over to ShowXpress'));
    await t.pump();
    await confirm(t, 'Hand over');
    await t.pump();
    expect(s.posts.last.$1, '/api/lab/handoff');
    expect(find.text("Handed over: ShowXpress is starting. It will play RED, CIRCLE once it's ready."), findsOneWidget);
    expect(find.text('Start the player'), findsOneWidget);
    await h.end();
  });

  testWidgets('hand over later: an hour from now, then shown with its time, and cancelled', (t) async {
    final s = Script()
      ..running = true
      ..status = playerStatus();
    final h = await pumpLab(t, s, width: 390);
    await t.ensureVisible(find.text('Hand over later'));
    await t.tap(find.text('Hand over later'));
    await t.pumpAndSettle();
    expect(find.text('Hand over to ShowXpress later'), findsOneWidget);
    await t.tap(find.text('Set'));
    await t.pumpAndSettle();
    expect(s.posts.last.$1, '/api/lab/handat');
    expect(s.posts.last.$2, {'mins': 60});
    await h.poll();
    final at = clockOf(DateTime.parse(s.handAt).toLocal());
    expect(find.text('Hands over at $at'), findsOneWidget);
    expect(find.text('Hand over later'), findsNothing);

    await t.ensureVisible(find.text('Cancel'));
    await t.tap(find.text('Cancel'));
    await t.pump();
    expect(s.posts.last.$1, '/api/lab/handat');
    expect(s.posts.last.$2, isEmpty);
    await h.poll();
    expect(find.text('Hand over later'), findsOneWidget);
    await h.end();
  });

  testWidgets('hand over later at a time of day', (t) async {
    final s = Script()
      ..running = true
      ..status = playerStatus();
    final h = await pumpLab(t, s);
    await t.tap(find.text('Hand over later'));
    await t.pumpAndSettle();
    await t.tap(find.text('At a time'));
    await t.pumpAndSettle();
    expect(t.widget<FilledButton>(find.widgetWithText(FilledButton, 'Set')).enabled, isFalse);
    await t.enterText(find.descendant(of: find.byType(AlertDialog), matching: find.byType(TextField)), '21:15');
    await t.pumpAndSettle();
    await t.tap(find.text('Set'));
    await t.pumpAndSettle();
    expect(s.posts.last.$1, '/api/lab/handat');
    expect(s.posts.last.$2, {'at': '21:15'});
    await h.end();
  });

  testWidgets('stopping asks first while something plays', (t) async {
    final s = Script()
      ..running = true
      ..status = playerStatus(
        on: [
          {'slot': 'page1_button1', 'step': 1, 'of': 1},
        ],
      );
    final h = await pumpLab(t, s);
    await t.tap(find.text('Stop the player'));
    await t.pump();
    expect(find.text('Stop the player?'), findsOneWidget);
    await confirm(t, 'Stop the player');
    await t.pump();
    expect(s.posts.last.$1, '/api/lab/stop');
    expect(find.text('Stopped. The lights are out.'), findsOneWidget);
    expect(tileOf(t, 'RED').on, isFalse);
    await h.end();
  });

  testWidgets('the pinned bar has Stop, which asks first like the one in the card', (t) async {
    final s = Script()
      ..running = true
      ..status = playerStatus(
        on: [
          {'slot': 'page1_button1', 'step': 1, 'of': 1},
        ],
      );
    final h = await pumpLab(t, s, width: 380);
    expect(find.byKey(const ValueKey('pinned-stop')).hitTestable(), findsOneWidget);
    await t.tap(find.byKey(const ValueKey('pinned-stop')));
    await t.pump();
    expect(find.text('Stop the player?'), findsOneWidget);
    await confirm(t, 'Stop the player');
    await t.pump();
    expect(s.posts.last.$1, '/api/lab/stop');
    await h.end();
  });

  testWidgets('stopping asks first while the Auto Show plays on the player, even with no button on', (t) async {
    final s = Script()
      ..running = true
      ..status = playerStatus()
      ..auto = {'running': true, 'target': 'player'};
    final h = await pumpLab(t, s);
    await t.tap(find.text('Stop the player'));
    await t.pump();
    expect(find.text('Stop the player?'), findsOneWidget);
    expect(s.posts.where((p) => p.$1 == '/api/lab/stop'), isEmpty);
    await h.end();
  });

  testWidgets('starting closes ShowXpress first and carries on what it played', (t) async {
    final s = Script()
      ..sxOpen = true
      ..snapTitles = ['RED']
      ..start = {
        'ok': true,
        'iface': 'DMX USB',
        'out': '',
        'error': '',
        'test': false,
        'carried': ['RED'],
      };
    final h = await pumpLab(t, s);
    await t.tap(find.text('Start the player'));
    await t.pump();
    await t.pump();
    expect(find.textContaining('The player carries on with what ShowXpress is playing now: RED.'), findsOneWidget);
    await confirm(t, 'Close and start');
    await t.pump(const Duration(seconds: 1));
    await t.pump();
    expect(find.textContaining('Waiting for it to let go of the interface'), findsOneWidget);
    await t.pump(const Duration(milliseconds: 2600));
    await t.pump();
    expect(s.posts.map((p) => p.$1), containsAllInOrder(['/api/lab/snap', '/api/sx/close', '/api/lab/start']));
    expect(s.posts.firstWhere((p) => p.$1 == '/api/sx/close').$2, {'force': false, 'live': true});
    expect(find.text('Playing on DMX USB. Tap a button to start or stop it. Carried on from ShowXpress: RED.'), findsOneWidget);
    await h.end();
  });

  testWidgets('the refusal when ShowXpress is open', (t) async {
    final s = Script()
      ..start = {
        'ok': false,
        'sxopen': true,
        'error': 'ShowXpress is open - it has to be closed while the SX Player plays (only one program can use the DMX interface).',
        'out': '',
      };
    final h = await pumpLab(t, s);
    await t.tap(find.text('Start the player'));
    await t.pump();
    await t.pump();
    expect(find.text("Didn't work"), findsOneWidget);
    expect(find.textContaining('ShowXpress is open - it has to be closed'), findsOneWidget);
    expect(find.text('Start the player'), findsOneWidget);
    await h.end();
  });

  testWidgets('starting is refused while another screen sends DMX, before ShowXpress is touched', (t) async {
    final s = Script()
      ..sxOpen = true
      ..live = true;
    final h = await pumpLab(t, s);
    await t.tap(find.text('Start the player'));
    await t.pump();
    await t.pump();
    expect(find.text('Aim live, the colour preview or an editor or Looks preview is using the DMX interface. Finish that first.'), findsOneWidget);
    expect(s.posts, isEmpty);
    await h.end();
  });

  testWidgets('right-click a scene: Edit scene opens it in the Scene Editor', (t) async {
    final h = await pumpLab(t, Script());
    await t.tap(find.text('RED'), buttons: kSecondaryButton);
    await t.pumpAndSettle();
    await t.tap(find.text('Edit scene'));
    await t.pumpAndSettle();
    expect(h.app.tab, 'scene');
    expect(h.app.takeFile('scene'), 'RED.scex');
    await h.end();
  });

  testWidgets('long-press a movement: Edit movement opens it in the Movement Editor', (t) async {
    final s = Script()
      ..running = true
      ..status = playerStatus();
    final h = await pumpLab(t, s);
    await t.longPress(find.text('CIRCLE'));
    await t.pumpAndSettle();
    expect(s.cmds, isEmpty, reason: 'a long press is not a press');
    await t.tap(find.text('Edit movement'));
    await t.pumpAndSettle();
    expect(h.app.tab, 'move');
    expect(h.app.takeFile('move'), 'CIRCLE.gpj');
    await h.end();
  });

  testWidgets('in a Studio project Edit movement says the Movement Editor is in ShowXpress mode', (t) async {
    final h = await pumpLab(t, Script());
    h.app.useWorkspace(const WorkspaceInfo(mode: WorkspaceMode.studio, revision: 'studio'));
    await t.pump();
    await t.tap(find.text('CIRCLE'), buttons: kSecondaryButton);
    await t.pumpAndSettle();
    expect(find.text('Edit movement (in ShowXpress mode)'), findsOneWidget);
    await t.tap(find.text('Edit movement (in ShowXpress mode)'), warnIfMissed: false);
    await t.pumpAndSettle();
    expect(h.app.tab, 'lab');
    expect(h.app.takeFile('move'), isNull);
    await t.sendKeyEvent(LogicalKeyboardKey.escape);
    await t.pumpAndSettle();
    // Scenes edit in both modes.
    await t.tap(find.text('RED'), buttons: kSecondaryButton);
    await t.pumpAndSettle();
    await t.tap(find.text('Edit scene'));
    await t.pumpAndSettle();
    expect(h.app.tab, 'scene');
    await h.end();
  });

  testWidgets('the busking strip explains its buttons: on hover, and all of them behind the ?', (t) async {
    final h = await pumpLab(t, Script());
    final mouse = await t.createGesture(kind: PointerDeviceKind.mouse);
    await mouse.addPointer(location: Offset.zero);
    addTearDown(mouse.removePointer);
    await mouse.moveTo(t.getCenter(find.text('MC Duck')));
    await t.pump(const Duration(milliseconds: 400));
    expect(find.textContaining('For speeches.'), findsOneWidget);
    await mouse.moveTo(Offset.zero);
    await t.pump();

    await t.tap(find.byKey(const ValueKey('busking-help')));
    await t.pumpAndSettle();
    for (final name in ['MC Duck', 'Photo lock', 'Flash', 'Blinder', 'Park']) {
      expect(find.descendant(of: find.byType(AlertDialog), matching: find.text(name)), findsOneWidget);
    }
    expect(find.textContaining('For photos and video.'), findsOneWidget);
    await t.tap(find.text('Got it'));
    await t.pumpAndSettle();
    expect(find.byType(AlertDialog), findsNothing);
    await h.end();
  });

  for (final studio in [true, false]) {
    testWidgets('phone player help shows the controls for ${studio ? 'Studio' : 'ShowXpress'} mode', (t) async {
      final s = Script();
      final h = await pumpLab(t, s, width: 390, height: 844, studio: studio);
      final help = find.byKey(const ValueKey('player-help'));
      await t.scrollUntilVisible(help, 140, scrollable: find.byType(Scrollable).first);
      await t.tap(help);
      await t.pumpAndSettle();
      final dialog = find.byType(AlertDialog);
      Finder entry(String label) => find.descendant(of: dialog, matching: find.text(label));
      expect(entry('Edit layout'), findsOneWidget);
      expect(entry('Blackout'), findsOneWidget);
      expect(entry('Hand over later'), studio ? findsNothing : findsOneWidget);
      expect(entry('Run the night'), studio ? findsOneWidget : findsNothing);
      expect(s.posts, isEmpty);
      await t.tap(find.text('Got it'));
      await t.pumpAndSettle();
      await h.end();
    });
  }

  testWidgets('a missing file can not be edited', (t) async {
    final h = await pumpLab(t, Script());
    await t.tap(find.text('GONE'), buttons: kSecondaryButton);
    await t.pumpAndSettle();
    await t.tap(find.text('Edit scene (file missing)'), warnIfMissed: false);
    await t.pumpAndSettle();
    expect(h.app.tab, 'lab');
    expect(h.app.takeFile('scene'), isNull);
    await h.end();
  });

  testWidgets('the "open ShowXpress again" box is on the laptop only', (t) async {
    for (final phone in [false, true]) {
      final s = Script()
        ..running = true
        ..phone = phone
        ..status = playerStatus();
      final h = await pumpLab(t, s);
      expect(find.text('Open ShowXpress again when I stop'), phone ? findsNothing : findsOneWidget);
      await h.end();
    }
  });

  testWidgets('works at 380 px wide', (t) async {
    final s = Script()
      ..running = true
      ..status = playerStatus(warn: ['RED: 2 problems']);
    final h = await pumpLab(t, s, width: 380);
    expect(t.takeException(), isNull);
    expect(find.textContaining('Show check: 1 problem in the show'), findsOneWidget);
    expect(find.text('Master'), findsOneWidget);
    expect(find.text('Blackout'), findsOneWidget);
    // Two tiles side by side.
    final a = t.getTopLeft(find.text('RED'));
    final b = t.getTopLeft(find.text('RAINBOW CHASE'));
    expect(a.dy, b.dy);
    await h.end();
  });

  testWidgets('pages follow the saved layout, and hidden pages say how to get them back', (t) async {
    final s = Script()
      ..layout = {
        'pages': ['2', '1'],
        'order': {
          '1': ['page1_button2'],
        },
        'hidden': ['3'],
        'collapsed': [],
        'custom': [
          {
            'id': 'x1',
            'name': 'FIRST DANCE',
            'swap': false,
            'buttons': [
              {'id': 'x1_b1', 'title': 'BLUE', 'file': 'SPARE BLUE.scex', 'fader': 0, 'bpm': false, 'flash': false, 'beats': 1, 'color': -1},
              {'id': 'x1_b2', 'title': 'LOST', 'file': 'NOT THERE.scex', 'fader': 0, 'bpm': false, 'flash': false, 'beats': 1, 'color': -1},
            ],
          },
        ],
      };
    final h = await pumpLab(t, s);
    double y(String text) => t.getTopLeft(find.text(text)).dy;
    expect(y('MOVEMENTS'), lessThan(y('COLORS')));
    expect(y('COLORS'), lessThan(y('FIRST DANCE')));
    expect(find.text('SETUP'), findsNothing);
    expect(find.text('1 page is hidden. Use Edit layout to show it again.'), findsOneWidget);
    expect(t.getTopLeft(find.text('RAINBOW CHASE')).dx, lessThan(t.getTopLeft(find.text('RED')).dx));
    expect(find.text('scene file missing'), findsNWidgets(2), reason: "a player page's button whose file is gone");
    await h.end();
  });

  testWidgets('collapsing a page saves the layout and counts what plays on it', (t) async {
    final s = Script()
      ..running = true
      ..status = playerStatus(
        on: [
          {'slot': 'page1_button1', 'step': 1, 'of': 1},
        ],
      );
    final h = await pumpLab(t, s);
    // The board comes first now; a second COLORS further down is in a card below it.
    await t.tap(find.text('COLORS').first);
    await t.pump();
    await t.pump();
    expect(find.text('RED'), findsNothing);
    expect(find.text('1 PLAYING'), findsOneWidget);
    expect(s.posts.last.$1, '/api/settings/set');
    expect((s.layout['collapsed']! as List), ['1']);
    await h.end();
  });

  testWidgets('desktop edit layout hides a section and preserves custom page buttons on save', (t) async {
    final s = Script();
    final h = await pumpLab(t, s);
    await t.tap(find.text('Edit layout'));
    await t.pumpAndSettle();
    final section = find.byKey(const ValueKey('3'));
    await t.tap(find.descendant(of: section, matching: find.text('Hide')));
    await t.pumpAndSettle();
    expect(s.layout['desktop'], isNull);
    await t.tap(find.text('New page'));
    await t.pumpAndSettle();
    await t.enterText(find.byType(TextField).last, '  First <dance>  ');
    await confirm(t, 'Make the page');
    await t.pumpAndSettle();
    await t.tap(find.text('RAINBOW CHASE').last);
    await t.enterText(find.widgetWithText(TextField, 'Search'), 'spare');
    await t.pump();
    await t.tap(find.text('SPARE BLUE'));
    await t.pump();
    await confirm(t, 'Add');
    await t.pumpAndSettle();
    final custom = (s.layout['custom']! as List).single as Map;
    expect(custom['id'], 'x1');
    expect(custom['name'], 'First dance');
    expect((custom['buttons']! as List).map((b) => b['id']), ['x1_b1', 'x1_b2']);
    await t.tap(find.text('Save layout'));
    await t.pumpAndSettle();
    final desktop = s.layout['desktop']! as Map;
    expect((desktop['sections']! as List).singleWhere((p) => p['id'] == '3')['hidden'], isTrue);
    expect(s.layout['phone'], isNull);
    expect(find.text('SETUP'), findsNothing);
    expect(find.text('First dance'), findsOneWidget);
    await h.end();
  });

  testWidgets('edit layout gives Tempo, Faders and Hotkeys compact guides', (t) async {
    final h = await pumpLab(t, Script());
    await t.tap(find.text('Edit layout'));
    await t.pumpAndSettle();

    for (final (id, guide) in [
      ('widget_tempo', 'Tap tempo and BPM. Shows while the player runs.'),
      ('widget_faders', 'Speed and dimmer faders. Shows while the player runs.'),
      ('widget_hotkeys', 'Shortcuts for looks and cue lists.'),
    ]) {
      final section = find.byKey(ValueKey(id));
      final description = find.descendant(of: section, matching: find.text(guide));
      expect(description, findsOneWidget);
      expect(t.getSize(section).height, lessThan(62));
      expect(t.getRect(section).contains(t.getRect(description).bottomLeft), isTrue);
    }
    expect(t.takeException(), isNull);
    await h.end();
  });

  testWidgets('converted page fits its rows and the row controls refit the section', (t) async {
    final h = await pumpLab(t, Script());
    await t.tap(find.text('Edit layout'));
    await t.pumpAndSettle();
    final section = find.byKey(const ValueKey('1'));
    final cell = find.byKey(const ValueKey('cell-1-0-0'));
    final original = t.getSize(section).height;
    double bottomSpace(Finder lastRow) => t.getRect(section).bottom - t.getRect(lastRow).bottom;
    expect(bottomSpace(cell), inInclusiveRange(0, 31));
    final stripe = find.descendant(
      of: cell,
      matching: find.byWidgetPredicate((widget) {
        final decoration = widget is Container ? widget.decoration : null;
        return decoration is BoxDecoration && decoration.border is Border && (decoration.border! as Border).left.color == const Color(0xffff0000);
      }),
    );
    expect(stripe, findsOneWidget);

    await t.tap(find.descendant(of: section, matching: find.text('More rows')));
    await t.pumpAndSettle();
    final lastRow = find.byKey(const ValueKey('cell-1-1-0'));
    expect(t.getSize(section).height, original + 62);
    expect(bottomSpace(lastRow), inInclusiveRange(0, 31));
    expect(t.getRect(section).bottom, lessThan(t.getRect(find.byKey(const ValueKey('2'))).top));

    await t.tap(find.descendant(of: section, matching: find.text('Fewer rows')));
    await t.pumpAndSettle();
    expect(lastRow, findsNothing);
    expect(t.getSize(section).height, original);
    expect(bottomSpace(cell), inInclusiveRange(0, 31));
    await h.end();
  });

  testWidgets('Delete page comes after the grid controls and confirms the page by name', (t) async {
    final s = Script()
      ..layout = {
        'custom': [
          {'id': 'x1', 'name': 'First dance'},
        ],
      };
    final h = await pumpLab(t, s);
    await t.tap(find.text('Edit layout'));
    await t.pumpAndSettle();
    final section = find.byKey(const ValueKey('x1'));
    final delete = find.descendant(of: section, matching: find.text('Delete page'));
    final moreRows = find.descendant(of: section, matching: find.text('More rows'));
    await t.ensureVisible(moreRows);
    await t.pumpAndSettle();
    expect(t.getTopLeft(delete).dx, greaterThan(t.getTopRight(moreRows).dx));

    await t.tap(delete);
    await t.pumpAndSettle();
    expect(find.text('Delete First dance?'), findsOneWidget);
    expect(s.posts.where((post) => post.$1 == '/api/settings/set'), isEmpty);
    await t.tap(find.descendant(of: find.byType(AlertDialog), matching: find.text('Cancel')));
    await t.pumpAndSettle();
    expect(section, findsOneWidget);
    expect(s.posts.where((post) => post.$1 == '/api/settings/set'), isEmpty);

    await t.tap(delete);
    await t.pumpAndSettle();
    await confirm(t, 'Delete the page');
    await t.pumpAndSettle();
    expect(s.layout['custom'], isEmpty);
    expect(section, findsNothing);
    await h.end();
  });

  testWidgets('phone edit at 390 by 844 uses one section column and keeps live controls reachable', (t) async {
    final s = Script()
      ..phone = true
      ..running = true
      ..status = playerStatus();
    final h = await pumpLab(t, s, width: 390, height: 844);
    await t.tap(find.text('Edit layout'));
    await t.pumpAndSettle();
    final grid = t.widget<LabGridCanvas>(find.byType(LabGridCanvas)).grid;
    expect(grid.gridCols, 1);
    expect(grid.sections.every((section) => section.x == 0 && section.w == 1), isTrue);
    final blackout = find.text('Blackout').hitTestable(), master = find.text('Master').hitTestable();
    expect(blackout, findsOneWidget);
    expect(master, findsOneWidget);
    final masterPosition = t.getTopLeft(master);
    final scroll = find.descendant(of: find.byType(CustomScrollView).first, matching: find.byType(Scrollable)).first;
    final state = t.state<ScrollableState>(scroll);
    state.position.jumpTo(state.position.maxScrollExtent);
    await t.pumpAndSettle();
    expect(t.getTopLeft(master), masterPosition);
    expect(blackout, findsOneWidget);
    expect(t.takeException(), isNull);
    await h.end();
  });

  for (final device in [PointerDeviceKind.mouse, PointerDeviceKind.touch]) {
    testWidgets('phone layout moves a button to an empty cell with $device and supports undo', (t) async {
      final s = Script();
      final h = await pumpLab(t, s, width: 390);
      await t.tap(find.text('Edit layout'));
      await t.pumpAndSettle();
      final target = find.byKey(const ValueKey('cell-1-1-1'));
      await t.ensureVisible(target);
      await t.pumpAndSettle();
      final from = t.getCenter(find.text('RED'));
      final to = t.getCenter(target);
      final drag = await t.startGesture(from, kind: device);
      if (device == PointerDeviceKind.touch) await t.pump(kLongPressTimeout + const Duration(milliseconds: 50));
      await drag.moveTo(from + const Offset(12, 12));
      await t.pump();
      await drag.moveTo(to);
      await t.pump();
      await drag.up();
      await t.pumpAndSettle();
      expect(find.descendant(of: target, matching: find.text('RED')), findsOneWidget);
      expect(s.posts.where((p) => p.$1 == '/api/lab/cmd'), isEmpty);
      await t.tap(find.text('Undo'));
      await t.pumpAndSettle();
      expect(find.descendant(of: target, matching: find.text('RED')), findsNothing);
      await t.tap(find.text('Redo'));
      await t.pumpAndSettle();
      await t.tap(find.text('Save layout'));
      await t.pumpAndSettle();
      final phone = s.layout['phone']! as Map;
      final colors = (phone['sections']! as List).singleWhere((page) => page['id'] == '1');
      expect(colors['cells']['page1_button1'], {'row': 1, 'col': 1});
      expect(s.layout['desktop'], isNull);
      await h.end();
    });
  }

  testWidgets('resizing a page shows the new size while dragging and keeps every button, scaled', (t) async {
    final s = Script();
    final h = await pumpLab(t, s);
    await t.tap(find.text('Edit layout'));
    await t.pumpAndSettle();
    final handle = find.byTooltip('Resize COLORS');
    await t.ensureVisible(handle);
    await t.pumpAndSettle();
    final cell = find.byKey(const ValueKey('cell-1-0-0'));
    final before = t.getSize(cell);
    final drag = await t.startGesture(t.getCenter(handle), kind: PointerDeviceKind.mouse);
    for (var i = 0; i < 10; i++) {
      await drag.moveBy(const Offset(-50, 0));
      await t.pump();
    }
    final during = t.getSize(cell);
    expect(during.width, lessThan(before.width * .7), reason: 'the page follows the whole drag before it ends');
    expect(find.text('Undo'), findsOneWidget);
    await drag.up();
    await t.pumpAndSettle();
    expect(t.getSize(cell).width, during.width);
    for (final title in ['RED', 'RAINBOW CHASE']) {
      expect(find.text(title), findsWidgets, reason: '$title stays on its page');
    }
    await t.tap(find.text('Save layout'));
    await t.pumpAndSettle();
    final colors = ((s.layout['desktop']! as Map)['sections']! as List).singleWhere((page) => page['id'] == '1') as Map;
    expect(colors['tray'] ?? const [], isEmpty, reason: 'nothing goes to the overflow tray');
    expect((colors['cells'] as Map).keys, containsAll(['page1_button1', 'page1_button2']));
    await h.end();
  });

  testWidgets('growing a page moves the pages below it while dragging, as release will', (t) async {
    final s = Script();
    final h = await pumpLab(t, s);
    await t.tap(find.text('Edit layout'));
    await t.pumpAndSettle();
    final handle = find.byTooltip('Resize COLORS');
    await t.ensureVisible(handle);
    await t.pumpAndSettle();
    final below = find.byKey(const ValueKey('cell-2-0-0'));
    final top = t.getTopLeft(below).dy;
    final drag = await t.startGesture(t.getCenter(handle), kind: PointerDeviceKind.mouse);
    for (var i = 0; i < 4; i++) {
      await drag.moveBy(const Offset(0, 50));
      await t.pump();
    }
    final during = t.getTopLeft(below).dy;
    expect(during, greaterThan(top), reason: 'MOVEMENTS makes room for the bigger COLORS page');
    await drag.up();
    await t.pumpAndSettle();
    expect(t.getTopLeft(below).dy, during, reason: 'release lands where the preview showed');
    await t.tap(find.text('Cancel'));
    await t.pumpAndSettle();
    await h.end();
  });

  testWidgets('SX Player never renders Compare or polls /api/compare', (t) async {
    final s = Script();
    final h = await pumpLab(t, s);
    await h.poll();
    expect(find.text('Compare with ShowXpress'), findsNothing);
    expect(s.gets.where((p) => p == '/api/compare'), isEmpty);
    await h.end();
  });
}
