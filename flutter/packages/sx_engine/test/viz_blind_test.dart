import 'dart:async';
import 'dart:convert';
import 'dart:io';
import 'dart:typed_data';

import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';
import 'package:sx_engine/src/viz/stream.dart';
import 'package:sx_engine/sx_engine.dart';
import 'package:test/test.dart';

const _moverProfile = '''
ViewAnglePan = 540
ViewAngleTilt = 270
Channel = pan
Channel = tilt
Channel = dimmer
Channel = shutter
 closed,0,7 open,8,255
Channel = red
Channel = green
Channel = blue
''';

const _parProfile = '''
Channel = red
Channel = green
Channel = blue
''';

const _sceneA = '''<?xml version="1.0" encoding="UTF-8"?>
<Scene>
  <Fixtures>
    <Fixture id="100" name="Mover 1" model="TestMover"/>
    <Fixture id="200" name="Par 1" model="TestPar"/>
  </Fixtures>
  <Steps>
    <Step length="100">
      <Fixture id="100">
        <Channel index="0" name="pan" value="40"/>
        <Channel index="1" name="tilt" value="90"/>
        <Channel index="2" name="dimmer" value="200"/>
        <Channel index="3" name="shutter" value="255"/>
        <Channel index="4" name="red" value="0"/>
        <Channel index="5" name="green" value="0"/>
        <Channel index="6" name="blue" value="255"/>
      </Fixture>
      <Fixture id="200">
        <Channel index="0" name="red" value="0"/>
        <Channel index="1" name="green" value="0"/>
        <Channel index="2" name="blue" value="200"/>
      </Fixture>
    </Step>
  </Steps>
</Scene>
''';

const _sceneB = '''<?xml version="1.0" encoding="UTF-8"?>
<Scene>
  <Fixtures>
    <Fixture id="100" name="Mover 1" model="TestMover"/>
    <Fixture id="200" name="Par 1" model="TestPar"/>
  </Fixtures>
  <Steps>
    <Step length="100">
      <Fixture id="100">
        <Channel index="0" name="pan" value="210"/>
        <Channel index="1" name="tilt" value="180"/>
        <Channel index="2" name="dimmer" value="51"/>
        <Channel index="3" name="shutter" value="255"/>
        <Channel index="4" name="red" value="255"/>
        <Channel index="5" name="green" value="0"/>
        <Channel index="6" name="blue" value="0"/>
      </Fixture>
      <Fixture id="200">
        <Channel index="0" name="red" value="255"/>
        <Channel index="1" name="green" value="0"/>
        <Channel index="2" name="blue" value="0"/>
      </Fixture>
    </Step>
  </Steps>
</Scene>
''';

void main() {
  late Directory root;
  late String show;
  late File dmxLog;

  setUp(() {
    final raw = Directory.systemTemp.createTempSync('sx_viz_blind_');
    root = Directory(raw.resolveSymbolicLinksSync());
    show = p.join(root.path, 'show');
    dmxLog = File(p.join(root.path, 'dmx.log'));
    Directory(p.join(show, 'fixtures')).createSync(recursive: true);
    Directory(p.join(show, 'scenes')).createSync(recursive: true);
    Directory(p.join(show, 'Live')).createSync(recursive: true);
    File(p.join(show, 'fixtures', 'TestMover.txt')).writeAsStringSync(_moverProfile);
    File(p.join(show, 'fixtures', 'TestPar.txt')).writeAsStringSync(_parProfile);
    File(p.join(show, 'fixtures.ini')).writeAsStringSync('''
[Fixture1]
address = 1
id = 100
model = TestMover
name = Mover 1
quantity = 1
group = Movers
[Fixture2]
address = 20
id = 200
model = TestPar
name = Par 1
quantity = 1
group = Pars
''');
    File(p.join(show, 'scenes', 'SceneA.scex')).writeAsStringSync(_sceneA);
    File(p.join(show, 'scenes', 'SceneB.scex')).writeAsStringSync(_sceneB);
    File(p.join(show, 'Live', 'live.ini')).writeAsStringSync('''
[page1]
name = SHOW
nb_buttons = 2

[page1_button1]
line = 1
column = 1
name = SceneA.scex
title = Scene A

[page1_button2]
line = 1
column = 2
name = SceneB.scex
title = Scene B
''');
    File(p.join(show, 'sx_presets.json')).writeAsStringSync(
      jsonEncode({
        'rev': 1,
        'next': 3,
        'presets': [
          {'id': 'p1', 'name': 'Lime Green', 'kind': 'color', 'group': '', 'hex': '00ff00'},
          {'id': 'p2', 'name': 'Pure Red', 'kind': 'color', 'group': '', 'hex': 'ff0000'},
        ],
      }),
    );
  });

  tearDown(() => root.deleteSync(recursive: true));

  test('blind preview streams isolated frames without changing a single FakeDmx byte and disposes runner when last blind viewer leaves', () async {
    final e = Engine(EngineConfig(port: 0, phonePort: 0, token: 'blind-test', showPath: show, dmx: FakeDmxSpec(dmxLog.path)));
    await e.start();
    final client = SxClient(Uri.parse('http://127.0.0.1:${e.port}'), token: 'blind-test');
    final lab = e.find<LabPlayer>()!;
    final stream = e.find<VizStream>()!;
    addTearDown(() async {
      client.close();
      await e.stop();
    });
    writePlayFromShowFile(e.settingsFolder, false);

    // Start live SX Player and turn on Scene A.
    expect((await lab.start(show))['ok'], true);
    final player = lab.player!;
    player.send(PlayOn('sceneA', p.join(show, 'scenes', 'SceneA.scex')));

    // Wait for Scene A to appear on FakeDmx log and capture its exact bytes and mtime.
    const expectedSceneALog = '1=40\n2=90\n3=200\n4=255\n7=255\n22=200\n';
    await _waitUntil(() => dmxLog.existsSync() && dmxLog.readAsStringSync() == expectedSceneALog);
    final baselineMtime = dmxLog.lastModifiedSync();

    // Set Blind Preview target BEFORE any blind viewer connects: runner must NOT exist yet.
    expect(stream.hasActiveBlindRunner, isFalse);
    final setBefore = await client.setVizBlind({'kind': 'scene', 'path': 'SceneB.scex', 'label': 'Scene B'});
    expect(setBefore.active, isTrue);
    expect(setBefore.kind, 'scene');
    expect(setBefore.label, 'Scene B');
    expect(setBefore.runnerActive, isFalse);
    expect(stream.hasActiveBlindRunner, isFalse);

    // Connect Live viewer (Viewer 1) and Blind viewer (Viewer 2).
    final liveConn = await _connectViewer(client);
    final blindConn = await _connectViewer(client);
    addTearDown(() async {
      await liveConn.close();
      await blindConn.close();
    });

    // Live viewer receives Scene A live frames; runner is still inactive.
    expect((await liveConn.nextStatus()).str('state'), 'live');
    final liveFrame1 = await liveConn.nextFrame();
    expect(_slotDimmer(liveFrame1, 0), closeTo(200 / 255, 0.01));
    expect(_slotMix(liveFrame1, 1, 0), closeTo(0.0, 0.01)); // Par red = 0
    expect(_slotMix(liveFrame1, 1, 2), closeTo(200 / 255, 0.01)); // Par blue = 200
    expect(stream.hasActiveBlindRunner, isFalse);

    // Opt Viewer 2 into Blind Preview -> runner spins up immediately.
    blindConn.ws.add(jsonEncode({'type': 'viewer.blind', 'enabled': true}));
    final blindStatus = await blindConn.waitStatus('blind');
    expect(blindStatus.str('message'), 'Blind preview: Scene B');
    expect(stream.hasActiveBlindRunner, isTrue);

    // Blind viewer receives Scene B (dimmer 51/255, red 255/255).
    final blindFrame = await blindConn.waitFrameMatching((f) => (_slotDimmer(f, 0) - 51 / 255).abs() < 0.01 && _slotMix(f, 1, 0) > 0.95);
    expect(_slotDimmer(blindFrame, 0), closeTo(51 / 255, 0.01));
    expect(_slotMix(blindFrame, 0, 0), closeTo(1.0, 0.01));
    expect(_slotMix(blindFrame, 1, 0), closeTo(1.0, 0.01));

    // Meanwhile Live viewer STILL gets Scene A (dimmer 200/255, red 0).
    liveConn.ackLast();
    final liveFrame2 = await liveConn.nextFrame();
    expect(_slotDimmer(liveFrame2, 0), closeTo(200 / 255, 0.01));
    expect(_slotMix(liveFrame2, 1, 0), closeTo(0.0, 0.01));

    // Let several more live & blind ticks elapse, then prove FakeDmx output
    // stayed 100% byte-for-byte identical to Scene A (and never even rewrote).
    await Future<void>.delayed(const Duration(milliseconds: 220));
    expect(dmxLog.readAsStringSync(), expectedSceneALog);
    expect(dmxLog.lastModifiedSync(), baselineMtime);
    final sampled = await player.sampleFrame();
    expect(sampled, isNotNull);
    expect(sampled!.bytes[0], 40);
    expect(sampled.bytes[2], 200);
    expect(sampled.bytes[4], 0);
    expect(sampled.bytes[6], 255);
    expect(sampled.bytes[19], 0);
    expect(sampled.bytes[21], 200);

    // Disconnect the last blind viewer -> runner must be disposed immediately.
    await blindConn.close();
    await _waitUntil(() => !stream.hasActiveBlindRunner);
    expect(stream.hasActiveBlindRunner, isFalse);
    expect((await client.vizBlind()).runnerActive, isFalse);

    await lab.stop();
  });

  test('unsaved look draft previews in blind 3D without writing any file to disk', () async {
    final e = Engine(EngineConfig(port: 0, phonePort: 0, token: 'blind-look', showPath: show, dmx: const FakeDmxSpec()));
    await e.start();
    final client = SxClient(Uri.parse('http://127.0.0.1:${e.port}'), token: 'blind-look');
    addTearDown(() async {
      client.close();
      await e.stop();
    });

    final scenesBefore = Directory(p.join(show, 'scenes')).listSync().map((f) => p.basename(f.path)).toList()..sort();

    final conn = await _connectViewer(client);
    addTearDown(conn.close);
    conn.ws.add(jsonEncode({'type': 'viewer.blind', 'enabled': true}));
    await conn.waitStatus('blind');

    final blind = await client.setVizBlind({
      'kind': 'look',
      'label': 'Unsaved Amber Look',
      'look': {
        'name': 'SceneA.scex', // even a colliding name must work without touching SceneA.scex
        'steps': [
          {
            'len': 100,
            'f': {
              '100': [
                [2, 153, 0],
                [3, 255, 0],
                [4, 255, 0],
                [5, 128, 0],
                [6, 0, 0],
              ],
            },
          },
        ],
      },
    });
    expect(blind.active, isTrue);
    expect(blind.kind, 'look');
    expect(blind.label, 'Unsaved Amber Look');
    expect(blind.runnerActive, isTrue);

    final frame = await conn.waitFrameMatching((f) => (_slotDimmer(f, 0) - 153 / 255).abs() < 0.01 && _slotMix(f, 0, 0) > 0.95);
    expect(_slotDimmer(frame, 0), closeTo(153 / 255, 0.01));
    expect(_slotMix(frame, 0, 1), closeTo(128 / 255, 0.01));

    // Verify ZERO scene files were created or modified.
    final scenesAfter = Directory(p.join(show, 'scenes')).listSync().map((f) => p.basename(f.path)).toList()..sort();
    expect(scenesAfter, scenesBefore);
    expect(File(p.join(show, 'scenes', 'SceneA.scex')).readAsStringSync(), _sceneA);
  });

  test('preset blind preview supports clean base when stopped and live read-only copy when playing', () async {
    final e = Engine(EngineConfig(port: 0, phonePort: 0, token: 'blind-preset', showPath: show, dmx: FakeDmxSpec(dmxLog.path)));
    await e.start();
    final client = SxClient(Uri.parse('http://127.0.0.1:${e.port}'), token: 'blind-preset');
    final lab = e.find<LabPlayer>()!;
    final stream = e.find<VizStream>()!;
    addTearDown(() async {
      client.close();
      await e.stop();
    });
    writePlayFromShowFile(e.settingsFolder, false);

    final conn = await _connectViewer(client);
    addTearDown(conn.close);
    conn.ws.add(jsonEncode({'type': 'viewer.blind', 'enabled': true}));
    await conn.waitStatus('blind');

    // 1) Clean base while player is stopped: dimmer opens to 1.0, Lime Green preset sets green = 1.0.
    final clean = await client.setVizBlind({'kind': 'preset', 'presetId': 'p1', 'base': 'clean'});
    expect(clean.label, 'Lime Green');
    final cleanFrame = await conn.waitFrameMatching((f) => _slotDimmer(f, 0) > 0.98 && _slotMix(f, 0, 1) > 0.95 && _slotMix(f, 1, 1) > 0.95);
    expect(_slotDimmer(cleanFrame, 0), closeTo(1.0, 0.01));
    expect(_slotMix(cleanFrame, 0, 1), closeTo(1.0, 0.01));
    expect(_slotMix(cleanFrame, 1, 1), closeTo(1.0, 0.01));

    // 2) Live base while SX Player plays Scene A (dimmer 200, blue 255): Pure Red overlays red while keeping Scene A's dimmer.
    expect((await lab.start(show))['ok'], true);
    lab.player!.send(PlayOn('sceneA', p.join(show, 'scenes', 'SceneA.scex')));
    const expectedSceneALog = '1=40\n2=90\n3=200\n4=255\n7=255\n22=200\n';
    await _waitUntil(() => dmxLog.existsSync() && dmxLog.readAsStringSync() == expectedSceneALog);
    final baselineMtime = dmxLog.lastModifiedSync();

    // Player start increments generation; wait for new scene and re-ack.
    await conn.resyncScene();
    await client.setVizBlind({'kind': 'preset', 'presetId': 'p2', 'base': 'live'});
    final liveBaseFrame = await conn.waitFrameMatching((f) => (_slotDimmer(f, 0) - 200 / 255).abs() < 0.01 && _slotMix(f, 0, 0) > 0.95);
    expect(_slotDimmer(liveBaseFrame, 0), closeTo(200 / 255, 0.01));
    expect(_slotMix(liveBaseFrame, 0, 0), closeTo(1.0, 0.01));

    // DMX log stayed byte-for-byte identical to Scene A.
    expect(dmxLog.readAsStringSync(), expectedSceneALog);
    expect(dmxLog.lastModifiedSync(), baselineMtime);

    // Opting back out of blind disposes the runner immediately and returns viewer to live.
    conn.ws.add(jsonEncode({'type': 'viewer.blind', 'enabled': false}));
    await _waitUntil(() => !stream.hasActiveBlindRunner);
    expect(stream.hasActiveBlindRunner, isFalse);
    expect((await conn.waitStatus('live')).str('state'), 'live');

    // clearVizBlind clears active state completely.
    final cleared = await client.clearVizBlind();
    expect(cleared.active, isFalse);
    expect(cleared.runnerActive, isFalse);

    await lab.stop();
  });
}

class _ViewerConn {
  _ViewerConn(this.ws, this.messages, this.generation);

  final WebSocket ws;
  final StreamIterator<Object?> messages;
  int generation;
  int? _lastSeq;

  Future<Json> nextStatus() async {
    while (await messages.moveNext().timeout(const Duration(seconds: 4))) {
      final raw = messages.current;
      if (raw is String) {
        final j = jsonDecode(raw) as Json;
        if (j.str('type') == 'scene') {
          generation = j.integer('generation');
          ws.add(jsonEncode({'type': 'scene.ack', 'generation': generation, 'patchRevision': j.integer('patchRevision')}));
          continue;
        }
        if (j.str('type') == 'status') return j;
      } else if (raw is List<int>) {
        _ack(Uint8List.fromList(raw));
      }
    }
    throw StateError('stream ended before status');
  }

  Future<Json> waitStatus(String state) async {
    final limit = DateTime.now().add(const Duration(seconds: 4));
    while (DateTime.now().isBefore(limit)) {
      final s = await nextStatus();
      if (s.str('state') == state) return s;
    }
    throw StateError('timed out waiting for status $state');
  }

  Future<void> resyncScene() async {
    final limit = DateTime.now().add(const Duration(seconds: 4));
    while (DateTime.now().isBefore(limit)) {
      if (!await messages.moveNext().timeout(const Duration(seconds: 4))) break;
      final raw = messages.current;
      if (raw is String) {
        final j = jsonDecode(raw) as Json;
        if (j.str('type') == 'scene') {
          generation = j.integer('generation');
          ws.add(jsonEncode({'type': 'scene.ack', 'generation': generation, 'patchRevision': j.integer('patchRevision')}));
          return;
        }
      } else if (raw is List<int>) {
        _ack(Uint8List.fromList(raw));
      }
    }
    throw StateError('timed out waiting for new scene');
  }

  Future<ByteData> nextFrame() async {
    while (await messages.moveNext().timeout(const Duration(seconds: 4))) {
      final raw = messages.current;
      if (raw is List<int>) {
        final bytes = Uint8List.fromList(raw);
        final data = ByteData.sublistView(bytes);
        _lastSeq = data.getUint32(8, Endian.little);
        return data;
      }
      if (raw is String) {
        final j = jsonDecode(raw) as Json;
        if (j.str('type') == 'scene') {
          generation = j.integer('generation');
          ws.add(jsonEncode({'type': 'scene.ack', 'generation': generation, 'patchRevision': j.integer('patchRevision')}));
        }
      }
    }
    throw StateError('stream ended before binary frame');
  }

  Future<ByteData> waitFrameMatching(bool Function(ByteData) match) async {
    final limit = DateTime.now().add(const Duration(seconds: 4));
    while (DateTime.now().isBefore(limit)) {
      final f = await nextFrame();
      _ackFrame(f);
      if (match(f)) return f;
    }
    throw StateError('timed out waiting for matching blind frame');
  }

  void ackLast() {
    if (_lastSeq case final seq?) {
      ws.add(jsonEncode({'type': 'frame.ack', 'generation': generation, 'sequence': seq}));
    }
  }

  void _ack(Uint8List bytes) => _ackFrame(ByteData.sublistView(bytes));

  void _ackFrame(ByteData data) {
    final seq = data.getUint32(8, Endian.little);
    _lastSeq = seq;
    ws.add(jsonEncode({'type': 'frame.ack', 'generation': generation, 'sequence': seq}));
  }

  Future<void> close() async {
    await messages.cancel();
    await ws.close();
  }
}

Future<_ViewerConn> _connectViewer(SxClient client) async {
  final ticket = await client.vizTicket();
  final uri = client.base.resolve(ticket.str('streamPath')).replace(scheme: 'ws');
  final ws = await WebSocket.connect(uri.toString(), headers: {'Origin': client.base.origin});
  final messages = StreamIterator<Object?>(ws);
  int generation = 0;
  while (await messages.moveNext().timeout(const Duration(seconds: 4))) {
    final raw = messages.current;
    if (raw is! String) continue;
    final j = jsonDecode(raw) as Json;
    if (j.str('type') == 'scene') {
      generation = j.integer('generation');
      ws.add(jsonEncode({'type': 'scene.ack', 'generation': generation, 'patchRevision': j.integer('patchRevision')}));
      return _ViewerConn(ws, messages, generation);
    }
  }
  throw StateError('did not receive initial scene');
}

double _slotDimmer(ByteData frame, int slot) => frame.getFloat32(32 + slot * 64 + 12, Endian.little);

double _slotMix(ByteData frame, int slot, int channel) => frame.getFloat32(32 + slot * 64 + 16 + channel * 4, Endian.little);

Future<void> _waitUntil(bool Function() condition) async {
  final limit = DateTime.now().add(const Duration(seconds: 4));
  while (DateTime.now().isBefore(limit)) {
    if (condition()) return;
    await Future<void>.delayed(const Duration(milliseconds: 25));
  }
  throw StateError('condition did not become true before timeout');
}
