import 'dart:async';

import 'package:sx_api/sx_api.dart';
import 'package:sx_engine/src/audio/music_actions.dart';
import 'package:sx_engine/src/audio/music_detector.dart';
import 'package:sx_engine/src/audio/showxpress_drop.dart';
import 'package:sx_engine/src/sx/sx_remote.dart';
import 'package:test/test.dart';

import '../fake_sx_remote.dart';
import 'edm_track.dart';
import 'music_detector_test.dart' show run;

const _mapping = DropSxSettings(colour1: {'Colours': 'Rose', 'Washes': 'Rose wash'}, colour2: {'Colours': 'Blue'}, look: 'Fan', flash: 'White hit');

void main() {
  test('replays detector events recorded from the test track through both lighting paths', () async {
    final track = EdmTrack.main();
    final recorded = run(track.y, track.fs);
    final session = _Session([
      ButtonOnAir('Playing', 'Scenes', true),
      ButtonOnAir('Rose', 'Colours', false),
      ButtonOnAir('Fan', 'Looks', false),
      ButtonOnAir('White hit', 'Flash', false),
    ]);
    var now = 0.0;
    final output = ShowXpressDrop(connect: () async => (session: session, error: ''), canSend: () => true, now: () => now)
      ..configure(
        const DropSettings(
          on: true,
          sx: DropSxSettings(colour1: {'Colours': 'Rose'}, look: 'Fan', flash: 'White hit'),
        ),
      );
    final legacy = MusicActions(const MusicSettings());
    final legacyOutput = <String>[];
    for (final event in recorded) {
      now = event.t;
      output.event(event);
      legacyOutput.addAll(legacy.event(event, now));
      await output.step();
    }
    expect(legacyOutput, contains(MusicActions.btnMsg('AUTO DROP', true)));
    expect(session.sent.where((line) => line == 'BUTTON_PRESS|Fan'), hasLength(1));
    expect(session.sent, containsAllInOrder(['BUTTON_PRESS|Fan', 'BUTTON_PRESS|White hit', 'BUTTON_RELEASE|White hit', 'BUTTON_RELEASE|Fan']));
    await output.stop();
    expect(session.list.where((b) => b.pressed).map((b) => b.title), ['Playing']);
  });

  test('a detector trace plays palette, hit and hold without touching legacy titles or the running scene', () async {
    final remote = await FakeSxRemote.start(password: 'test');
    addTearDown(remote.close);
    remote.buttons = [
      FakeButton('Scenes', 'Dance floor', pressed: true),
      FakeButton('Builds', 'AUTO DROP', pressed: true),
      FakeButton('Colours', 'Rose'),
      FakeButton('Washes', 'Rose wash'),
      FakeButton('Looks', 'Fan'),
      FakeButton('Flash', 'White hit'),
    ];
    var now = 0.0;
    final output = ShowXpressDrop(
      connect: () async {
        final cn = (await SxTcpSession.open(remote.port, remote.password))!;
        cn.list = (await cn.readList())!;
        return (session: cn, error: '');
      },
      canSend: () => true,
      now: () => now,
    )..configure(const DropSettings(on: true, holdBars: 1, sx: _mapping));
    final legacy = MusicActions(const MusicSettings());
    final legacyOutput = <String>[];
    Future<void> feed(MusicEvent event) async {
      now = event.t;
      legacyOutput.addAll(legacy.event(event, now));
      output.event(event);
      await output.step();
    }

    await output.step();
    expect(remote.pressed, ['Dance floor', 'AUTO DROP', 'Rose', 'Rose wash']);
    await feed(const MusicEvent(1, MusicEventKind.section, section: MusicSection.build));
    await feed(const MusicEvent(1.5, MusicEventKind.build, value: .45));
    await feed(const MusicEvent(2.7, MusicEventKind.build, value: .9));
    expect(output.state.stage, 3);
    await feed(const MusicEvent(3, MusicEventKind.gap));
    await feed(const MusicEvent(3.5, MusicEventKind.drop, value: .94));
    expect(remote.pressed, ['Dance floor', 'AUTO DROP', 'Rose', 'Rose wash', 'Fan', 'White hit']);
    await feed(const MusicEvent(4, MusicEventKind.beat, bar: 2, value: 120));
    expect(remote.pressed, ['Dance floor', 'AUTO DROP', 'Rose', 'Rose wash', 'Fan']);
    await feed(const MusicEvent(4.5, MusicEventKind.beat, bar: 3, value: 120));
    await feed(const MusicEvent(5, MusicEventKind.beat, bar: 4, value: 120));
    await feed(const MusicEvent(5.5, MusicEventKind.beat, bar: 1, value: 120));
    expect(remote.pressed, ['Dance floor', 'AUTO DROP', 'Rose', 'Rose wash']);
    expect(legacyOutput, contains(MusicActions.btnMsg('AUTO DROP', true)));
    expect(legacyOutput, contains(MusicActions.btnMsg('AUTO BUILD 3', true)));
    expect(remote.log.where((line) => line.startsWith('BUTTON_PRESS|')), [
      'BUTTON_PRESS|Rose',
      'BUTTON_PRESS|Rose wash',
      'BUTTON_PRESS|Fan',
      'BUTTON_PRESS|White hit',
    ]);
    await output.stop();
    expect(remote.pressed, ['Dance floor', 'AUTO DROP']);
  });

  test('a delayed connection cannot send after the SX Player takes over', () async {
    final connected = Completer<Connection>();
    final session = _Session([ButtonOnAir('Playing', 'Scenes', true), ButtonOnAir('Rose', 'Colours', false)]);
    var ownsOutput = true;
    final output = ShowXpressDrop(connect: () => connected.future, canSend: () => ownsOutput, now: () => 0)
      ..configure(const DropSettings(on: true, sx: _mapping));
    final pending = output.step();
    ownsOutput = false;
    connected.complete((session: session, error: ''));
    await pending;
    expect(session.sent, isEmpty);
    expect(session.closed, isTrue);
    await output.stop();
  });

  test('an idle board stays idle and a duplicate title is never guessed', () async {
    final session = _Session([
      ButtonOnAir('Playing', 'Scenes', false),
      ButtonOnAir('Rose', 'Colours', false),
      ButtonOnAir('Rose', 'Other colours', false),
      ButtonOnAir('Rose wash', 'Washes', false),
    ]);
    var now = 0.0;
    final output = ShowXpressDrop(connect: () async => (session: session, error: ''), canSend: () => true, now: () => now)
      ..configure(const DropSettings(on: true, sx: _mapping));
    await output.step();
    expect(output.error, 'Start a look in ShowXpress.');
    expect(session.sent, isEmpty);
    session.list.first.pressed = true;
    now = 3;
    await output.step();
    expect(session.sent, ['BUTTON_PRESS|Rose wash']);
    expect(output.error, contains('Rose'));
    await output.stop();
  });
}

class _Session implements ButtonSession {
  _Session(this.list);

  @override
  final List<ButtonOnAir> list;
  final sent = <String>[];
  bool closed = false;

  @override
  Future<void> send(List<String> cmds) async {
    sent.addAll(cmds);
    for (final cmd in cmds) {
      final [command, title] = cmd.split('|');
      list.firstWhere((b) => b.title == title).pressed = command == 'BUTTON_PRESS';
    }
  }

  @override
  Future<void> close() async => closed = true;
}
