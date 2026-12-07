import 'dart:io';

import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';
import 'package:sx_engine/src/player/player_core.dart';
import 'package:sx_engine/src/player/player_files.dart';
import 'package:sx_engine/sx_engine.dart';
import 'package:test/test.dart';

import 'test_show.dart';

Directory _tempDir(String prefix) => Directory(Directory.systemTemp.createTempSync(prefix).resolveSymbolicLinksSync());

void _write(Directory root, String rel, String content) {
  File(p.join(root.path, rel))
    ..parent.createSync(recursive: true)
    ..writeAsStringSync(content);
}

String _sceneXml(String body) => '<?xml version="1.0" encoding="UTF-8"?>\n<Scene><Steps><Step length="100">$body</Step></Steps></Scene>';

void main() {
  group('SX Player blackout', () {
    test('keeps pan/tilt/colour/gobo/prism/zoom/focus identical, zeroes dim/udim/shutter/strobe, darkens RGBW pars and unknown heads', () {
      final dir = _tempDir('sx_blackout_');
      addTearDown(() => dir.deleteSync(recursive: true));

      // Fixture 1 (addr 1, ch 0..13): moving head with fine pan/tilt, colour, gobo, prism, zoom, focus, dim, udim, shutter, strobe, extra mode channel.
      // Fixture 2 (addr 21, ch 20..24): RGBW par with no dimmer/shutter + strobe.
      // Fixture 3 (addr 31, ch 30..33): head with no dimmer, no shutter, no colour (pan/tilt/control only).
      // Channel 50: unpatched.
      _write(
        dir,
        'scenes/LOOK.scex',
        _sceneXml(
          '<Fixture id="m1">'
          '<Channel index="0" value="128"/>' // pan
          '<Channel index="1" value="64"/>' // upan
          '<Channel index="2" value="95"/>' // tilt
          '<Channel index="3" value="12"/>' // utilt
          '<Channel index="4" value="31"/>' // color wheel
          '<Channel index="5" value="44"/>' // gobo
          '<Channel index="6" value="10"/>' // prism
          '<Channel index="7" value="180"/>' // zoom
          '<Channel index="8" value="140"/>' // focus
          '<Channel index="9" value="255"/>' // dim
          '<Channel index="10" value="200"/>' // udim
          '<Channel index="11" value="250"/>' // shutter (open)
          '<Channel index="12" value="111"/>' // strobe
          '<Channel index="13" value="77"/>' // extra non-intensity channel (frost/mode)
          '</Fixture>'
          '<Fixture id="p1">'
          '<Channel index="0" value="255"/>' // red
          '<Channel index="1" value="120"/>' // green
          '<Channel index="2" value="80"/>' // blue
          '<Channel index="3" value="200"/>' // white
          '<Channel index="4" value="90"/>' // strobe
          '</Fixture>'
          '<Fixture id="u1">'
          '<Channel index="0" value="150"/>' // pan
          '<Channel index="1" value="160"/>' // tilt
          '<Channel index="2" value="210"/>' // macro
          '</Fixture>'
          '<Fixture id="unpatched">'
          '<Channel index="0" value="123"/>'
          '</Fixture>',
        ),
      );

      const mover = FxHead(
        id: 'm1',
        firstChannel: 0,
        channelCount: 14,
        pan: 0,
        upan: 1,
        tilt: 2,
        utilt: 3,
        colourWheel: 4,
        prism: 6,
        zoom: 7,
        focus: 8,
        dim: 9,
        udim: 10,
        shutter: 11,
        strobe: 12,
      );
      const par = FxHead(id: 'p1', firstChannel: 20, channelCount: 5, red: [20], green: [21], blue: [22], white: [23], strobe: 24);
      const unknown = FxHead(id: 'u1', firstChannel: 30, channelCount: 3, pan: 30, tilt: 31);
      const rig = FxRig(
        heads: [mover, par, unknown],
        groups: {
          'all': [0, 1, 2],
          'movers': [0, 2],
        },
      );

      final core = PlayerCore(PlayerFiles({'m1': 1, 'p1': 21, 'u1': 31, 'unpatched': 51}));
      core.apply(const EffectsCommand([], rig), 0);
      core.on('look', p.join(dir.path, 'scenes', 'LOOK.scex'), 0);

      final live = core.frame(100);
      expect(live.sublist(0, 14), [128, 64, 95, 12, 31, 44, 10, 180, 140, 255, 200, 250, 111, 77]);
      expect(live.sublist(20, 25), [255, 120, 80, 200, 90]);
      expect(live.sublist(30, 33), [150, 160, 210]);
      expect(live[50], 123);

      core.apply(const BlackoutCommand(true), 100);
      final dark = core.frame(120);

      // Moving head: non-intensity channels are byte-identical; dim/udim/shutter/strobe are 0.
      for (final ch in [0, 1, 2, 3, 4, 5, 6, 7, 8, 13]) {
        expect(dark[ch], live[ch], reason: 'mover channel $ch must stay identical during blackout');
      }
      expect([dark[9], dark[10], dark[11], dark[12]], [0, 0, 0, 0], reason: 'dim, udim, shutter and strobe must be 0');

      // Dimmerless RGBW par: colour + strobe channels go to 0.
      expect(dark.sublist(20, 25), [0, 0, 0, 0, 0], reason: 'dimmerless RGBW par zeroes colour and strobe channels');

      // Patched head with no dimmer, no shutter and no colour: all channels go to 0.
      expect(dark.sublist(30, 33), [0, 0, 0], reason: 'head with no dim/shutter/colour goes fully to 0');

      // Unpatched channel stays 0.
      expect(dark[50], 0, reason: 'unpatched channels stay 0 during blackout');

      // Leaving blackout returns the exact live frame with no pan/tilt snap.
      core.apply(const BlackoutCommand(false), 120);
      final restored = core.frame(140);
      expect(restored, live);
    });

    test('effects keep running underneath while blackout holds dimmer and shutter at 0', () {
      final dir = _tempDir('sx_blackout_fx_');
      addTearDown(() => dir.deleteSync(recursive: true));

      _write(
        dir,
        'scenes/BASE.scex',
        _sceneXml(
          '<Fixture id="m1">'
          '<Channel index="0" value="128"/>'
          '<Channel index="2" value="100"/>'
          '<Channel index="4" value="255"/>'
          '<Channel index="5" value="255"/>'
          '</Fixture>',
        ),
      );
      const mover = FxHead(id: 'm1', firstChannel: 0, channelCount: 6, pan: 0, upan: 1, tilt: 2, utilt: 3, dim: 4, shutter: 5);
      const rig = FxRig(
        heads: [mover],
        groups: {
          'all': [0],
          'movers': [0],
        },
      );

      final core = PlayerCore(PlayerFiles({'m1': 1}));
      core.setBpm(120, 0, 'manual');
      core.apply(const EffectsCommand([FxSlot(kind: 'pan', group: 'movers', rate: 4, size: 1, on: true)], rig), 0);
      core.on('base', p.join(dir.path, 'scenes', 'BASE.scex'), 0);

      core.apply(const BlackoutCommand(true), 0);
      // 120 BPM: beat 0 (t=0) pan=128; beat 1 (t=500) pan=+swing; beat 3 (t=1500) pan=-swing.
      final f0 = core.frame(0);
      final f1 = core.frame(500);
      final f3 = core.frame(1500);
      expect(f0[0], 128);
      expect(f1[0], greaterThan(150), reason: 'pan effect swings right while dark');
      expect(f3[0], lessThan(105), reason: 'pan effect swings left while dark');
      for (final frame in [f0, f1, f3]) {
        expect([frame[4], frame[5]], [0, 0], reason: 'dimmer and shutter stay 0 while effect runs');
      }

      // Leaving blackout at beat 3 restores dim/shutter at the exact live pan position.
      core.apply(const BlackoutCommand(false), 1500);
      final liveAt3 = core.frame(1500);
      expect([liveAt3[0], liveAt3[1]], [f3[0], f3[1]], reason: 'no pan snap when leaving blackout');
      expect([liveAt3[4], liveAt3[5]], [255, 255]);
    });

    test('SxPlayer DMX output and 3D sampleFrame see the same blacked-out frame, while stop sends all zeros', () async {
      final show = _tempDir('sx_blackout_player_');
      addTearDown(() => show.deleteSync(recursive: true));

      _write(
        show,
        'fixtures/MOVER.txt',
        'ViewType = VIEW_TYPE_HEAD\r\n\r\n'
            'Channel = pan\r\n\r\n'
            'Channel = tilt\r\n\r\n'
            'Channel = color\r\n white,0,9 red,10,19 \r\n\r\n'
            'Channel = dimmer\r\n\r\n'
            'Channel = shutter\r\n closed,0,7 open,8,255 \r\n',
      );
      _write(show, 'fixtures.ini', '[Fixture1]\r\naddress = 1\r\nid = 100\r\nmodel = MOVER\r\nname = Head 1\r\nquantity = 1\r\n');
      _write(
        show,
        'scenes/LOOK.scex',
        _sceneXml(
          '<Fixture id="100">'
          '<Channel index="0" value="120"/>'
          '<Channel index="1" value="88"/>'
          '<Channel index="2" value="15"/>'
          '<Channel index="3" value="255"/>'
          '<Channel index="4" value="250"/>'
          '</Fixture>',
        ),
      );
      _write(show, 'Live/live.ini', '[page1]\r\nname = MAIN\r\n[page1_button1]\r\nline = 1\r\ncolumn = 1\r\nname = LOOK.scex\r\ntitle = LOOK\r\n');

      final log = File(p.join(show.path, '_dmx_frame.txt'));
      final (rig, _) = effectsRig(ShowEnv(show.path));
      final pl = await SxPlayer.start(PlayerConfig(show: show.path, dmx: FakeDmxSpec(log.path)));
      addTearDown(pl.stop);

      pl.send(EffectsCommand(const [], rig));
      pl.send(const PressCommand('page1_button1'));
      await until(() => frameOf(log)[4] == 255 && frameOf(log)[5] == 250, reason: 'scene playing');

      pl.send(const BlackoutCommand(true));
      await until(() => frameOf(log)[4] == null && frameOf(log)[5] == null, reason: 'dimmer and shutter zeroed');
      expect(frameOf(log), {1: 120, 2: 88, 3: 15}, reason: 'DMX keeps pan/tilt/colour while dimmer/shutter are 0');

      final sample = await pl.sampleFrame();
      expect(sample, isNotNull);
      expect(sample!.bytes.sublist(0, 5), [120, 88, 15, 0, 0], reason: '3D visualiser sampleFrame matches blacked-out DMX frame');

      // Stop still sends an all-zero shutdown frame (not blackout).
      await pl.stop();
      expect(log.readAsStringSync(), '', reason: 'stop sends all-zero shutdown frame');
    });

    test('writes the profile shutter closed value when the closed range does not start at 0', () {
      final show = _tempDir('sx_blackout_shutter_');
      addTearDown(() => show.deleteSync(recursive: true));

      // Fixture 1: shutter closed range starts at 16 (not 0), open is 0..15.
      // Fixture 2: shutter channel has no open range (fallback to one(['shutter'])), shutterClosed stays 0.
      _write(
        show,
        'fixtures/OFFSET_SHUTTER.txt',
        'ViewType = VIEW_TYPE_HEAD\r\n\r\n'
            'Channel = pan\r\n\r\n'
            'Channel = tilt\r\n\r\n'
            'Channel = color\r\n white,0,9 red,10,19 \r\n\r\n'
            'Channel = dimmer\r\n\r\n'
            'Channel = shutter\r\n open,0,15 closed,16,31 strobe,32,255 \r\n',
      );
      _write(
        show,
        'fixtures/FALLBACK_SHUTTER.txt',
        'ViewType = VIEW_TYPE_HEAD\r\n\r\n'
            'Channel = pan\r\n\r\n'
            'Channel = tilt\r\n\r\n'
            'Channel = shutter\r\n no_function,0,9 strobe,10,255 \r\n',
      );
      _write(
        show,
        'fixtures.ini',
        '[Fixture1]\r\naddress = 1\r\nid = 301\r\nmodel = OFFSET_SHUTTER\r\nname = Offset Head\r\nquantity = 1\r\n'
            '[Fixture2]\r\naddress = 11\r\nid = 302\r\nmodel = FALLBACK_SHUTTER\r\nname = Fallback Head\r\nquantity = 1\r\n',
      );
      _write(show, 'Live/live.ini', '[live]\r\n');
      _write(
        show,
        'scenes/LOOK.scex',
        _sceneXml(
          '<Fixture id="301">'
          '<Channel index="0" value="140"/>'
          '<Channel index="1" value="85"/>'
          '<Channel index="2" value="15"/>'
          '<Channel index="3" value="255"/>'
          '<Channel index="4" value="10"/>'
          '</Fixture>'
          '<Fixture id="302">'
          '<Channel index="0" value="99"/>'
          '<Channel index="1" value="77"/>'
          '<Channel index="2" value="180"/>'
          '</Fixture>',
        ),
      );

      final (rig, _) = effectsRig(ShowEnv(show.path));
      expect(rig.heads.length, 2);
      expect(rig.heads[0].shutter, 4);
      expect(rig.heads[0].shutterClosed, 16);
      expect(rig.heads[1].shutter, 12);
      expect(rig.heads[1].shutterClosed, 0);

      final core = PlayerCore(PlayerFiles({'301': 1, '302': 11}));
      core.apply(EffectsCommand(const [], rig), 0);
      core.on('look', p.join(show.path, 'scenes', 'LOOK.scex'), 0);

      final live = core.frame(100);
      expect(live.sublist(0, 5), [140, 85, 15, 255, 10]);
      expect(live.sublist(10, 13), [99, 77, 180]);

      core.apply(const BlackoutCommand(true), 100);
      final dark = core.frame(120);
      expect(dark.sublist(0, 5), [140, 85, 15, 0, 16], reason: 'offset shutter writes profile closed value 16 while keeping pan/tilt/color and zeroing dim');
      expect(dark.sublist(10, 13), [99, 77, 0], reason: 'fallback shutter keeps closed value 0');

      core.apply(const BlackoutCommand(false), 120);
      expect(core.frame(140), live);
    });

    final realShow = Platform.environment['SX_SHOW'];
    test('real Awaaz fixture profiles (140SR + UPLIGHT) in a temp copy keep pan/tilt/wheels/colour and zero dimmer/shutter/strobe', () {
      final src140 = File(p.join(realShow!, 'fixtures', 'Intimidator Hybrid 140SR (19ch).txt'));
      final srcUplight = File(p.join(realShow, 'fixtures', 'UPLIGHT.txt'));
      expect(src140.existsSync(), isTrue, reason: '140SR profile missing from SX_SHOW');
      expect(srcUplight.existsSync(), isTrue, reason: 'UPLIGHT profile missing from SX_SHOW');

      final tmp = _tempDir('sx_blackout_real_');
      addTearDown(() => tmp.deleteSync(recursive: true));

      Directory(p.join(tmp.path, 'fixtures')).createSync(recursive: true);
      Directory(p.join(tmp.path, 'scenes')).createSync(recursive: true);
      src140.copySync(p.join(tmp.path, 'fixtures', 'Intimidator Hybrid 140SR (19ch).txt'));
      srcUplight.copySync(p.join(tmp.path, 'fixtures', 'UPLIGHT.txt'));

      _write(
        tmp,
        'fixtures.ini',
        '[Fixture1]\r\naddress = 1\r\nid = 2001\r\nmodel = UPLIGHT\r\nname = Uplight 1\r\nquantity = 1\r\n'
            '[Fixture2]\r\naddress = 11\r\nid = 2002\r\nmodel = Intimidator Hybrid 140SR (19ch)\r\nname = 140SR 1\r\nquantity = 1\r\n',
      );
      _write(tmp, 'Live/live.ini', '[live]\r\n');
      _write(
        tmp,
        'scenes/REAL_LOOK.scex',
        _sceneXml(
          '<Fixture id="2001">'
          '<Channel index="0" value="255"/>' // dimmer
          '<Channel index="1" value="220"/>' // red
          '<Channel index="2" value="40"/>' // green
          '<Channel index="3" value="180"/>' // blue
          '<Channel index="4" value="60"/>' // white
          '<Channel index="7" value="140"/>' // strobe_dimmer
          '</Fixture>'
          '<Fixture id="2002">'
          '<Channel index="0" value="128"/>' // pan
          '<Channel index="1" value="55"/>' // upan
          '<Channel index="2" value="90"/>' // tilt
          '<Channel index="3" value="17"/>' // utilt
          '<Channel index="5" value="31"/>' // color (blue)
          '<Channel index="6" value="16"/>' // gobo
          '<Channel index="9" value="10"/>' // 8 facet prism
          '<Channel index="11" value="120"/>' // focus
          '<Channel index="13" value="180"/>' // zoom
          '<Channel index="15" value="255"/>' // dimmer
          '<Channel index="16" value="250"/>' // shutter (open)
          '</Fixture>',
        ),
      );

      final (rig, _) = effectsRig(ShowEnv(tmp.path));
      expect(rig.heads.length, 2);

      final core = PlayerCore(PlayerFiles({'2001': 1, '2002': 11}));
      core.apply(EffectsCommand(const [], rig), 0);
      core.on('real', p.join(tmp.path, 'scenes', 'REAL_LOOK.scex'), 0);

      final live = core.frame(100);
      core.apply(const BlackoutCommand(true), 100);
      final dark = core.frame(120);

      // UPLIGHT (addr 1, ch 0..9): dimmer (0) and strobe_dimmer (7) go to 0; RGBW (1..4) stay identical.
      expect(dark[0], 0, reason: 'UPLIGHT dimmer zeroed');
      expect(dark[7], 0, reason: 'UPLIGHT strobe_dimmer zeroed');
      expect(dark.sublist(1, 5), live.sublist(1, 5), reason: 'UPLIGHT colour channels preserved while dimmed');

      // 140SR (addr 11, ch 10..28): dimmer (25) and shutter (26) go to 0; pan/upan/tilt/utilt/color/gobo/prism/focus/zoom stay identical.
      expect(dark[25], 0, reason: '140SR dimmer zeroed');
      expect(dark[26], 0, reason: '140SR shutter closed (0)');
      for (final offset in [0, 1, 2, 3, 5, 6, 9, 11, 13]) {
        expect(dark[10 + offset], live[10 + offset], reason: '140SR channel index $offset preserved');
      }

      // Release blackout: exact live frame restored with no snap.
      core.apply(const BlackoutCommand(false), 120);
      expect(core.frame(140), live);
    }, skip: realShow == null ? 'SX_SHOW is not set' : false);
  });
}
