import 'dart:convert';
import 'dart:io';
import 'dart:typed_data';

import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';
import 'package:sx_engine/sx_engine.dart';
import 'package:test/test.dart';

const _bom = [0xEF, 0xBB, 0xBF];

class _FakeSx implements SxApp {
  @override
  bool running = false;

  @override
  Future<ToolResult> launch() async => const ToolResult(ok: true);

  @override
  Future<ToolResult> close({bool force = false}) async => const ToolResult(ok: true);
}

/// A zip with [files], the first stored and the rest deflated, as OFL's
/// download has both. No CRCs: the reader doesn't check them.
Uint8List _zip(Map<String, String> files) {
  final out = BytesBuilder();
  final central = BytesBuilder();
  var n = 0;
  void u16(BytesBuilder b, int v) => b.add([v & 0xff, v >> 8 & 0xff]);
  void u32(BytesBuilder b, int v) => b.add([v & 0xff, v >> 8 & 0xff, v >> 16 & 0xff, v >> 24 & 0xff]);
  for (final MapEntry(:key, :value) in files.entries) {
    final name = utf8.encode(key), raw = utf8.encode(value);
    final method = n == 0 ? 0 : 8;
    final data = method == 0 ? raw : ZLibEncoder(raw: true).convert(raw);
    final at = out.length;
    u32(out, 0x04034b50);
    for (final v in [20, 0, method, 0, 0]) {
      u16(out, v);
    }
    u32(out, 0);
    u32(out, data.length);
    u32(out, raw.length);
    u16(out, name.length);
    u16(out, 0);
    out
      ..add(name)
      ..add(data);
    u32(central, 0x02014b50);
    for (final v in [20, 20, 0, method, 0, 0]) {
      u16(central, v);
    }
    u32(central, 0);
    u32(central, data.length);
    u32(central, raw.length);
    for (final v in [name.length, 0, 0, 0, 0]) {
      u16(central, v);
    }
    u32(central, 0);
    u32(central, at);
    central.add(name);
    n++;
  }
  final cd = central.takeBytes(), start = out.length;
  out.add(cd);
  u32(out, 0x06054b50);
  for (final v in [0, 0, n, n]) {
    u16(out, v);
  }
  u32(out, cd.length);
  u32(out, start);
  u16(out, 0);
  return out.takeBytes();
}

/// A moving head with a fine pan, a color wheel, a gobo wheel, a shutter, a
/// switching channel and an unused channel.
final _head = {
  'name': 'Spot 100',
  'categories': ['Moving Head'],
  'meta': {'lastModifyDate': '2024-05-01'},
  'links': {
    'manual': ['https://example.com/spot.pdf'],
  },
  'physical': {
    'lens': {
      'degreesMinMax': [12, 18],
    },
  },
  'wheels': {
    'Color Wheel': {
      'slots': [
        {'type': 'Open'},
        {'type': 'Color', 'name': 'Deep Red'},
      ],
    },
    'Gobo Wheel': {
      'slots': [
        {'type': 'Open'},
        {'type': 'Gobo'},
      ],
    },
  },
  'availableChannels': {
    'Pan': {
      'fineChannelAliases': ['Pan fine'],
      'capability': {'type': 'Pan', 'angleStart': '0deg', 'angleEnd': '540deg'},
    },
    'Tilt': {
      'capability': {'type': 'Tilt', 'angleStart': '0deg', 'angleEnd': '200deg'},
    },
    'Color Wheel': {
      'capabilities': [
        {
          'dmxRange': [0, 9],
          'type': 'WheelSlot',
          'slotNumber': 1,
        },
        {
          'dmxRange': [10, 19],
          'type': 'WheelSlot',
          'slotNumber': 2,
        },
        {
          'dmxRange': [20, 255],
          'type': 'WheelRotation',
          'speedStart': 'slow CW',
          'speedEnd': 'fast CW',
        },
      ],
    },
    'Gobo Wheel': {
      'capabilities': [
        {
          'dmxRange': [0, 127],
          'type': 'WheelSlot',
          'slotNumber': 1,
        },
        {
          'dmxRange': [128, 255],
          'type': 'WheelSlot',
          'slotNumber': 2,
        },
      ],
    },
    'Strobe': {
      'capabilities': [
        {
          'dmxRange': [0, 7],
          'type': 'ShutterStrobe',
          'shutterEffect': 'Closed',
        },
        {
          'dmxRange': [8, 15],
          'type': 'ShutterStrobe',
          'shutterEffect': 'Open',
        },
        {
          'dmxRange': [16, 255],
          'type': 'ShutterStrobe',
          'shutterEffect': 'Strobe',
          'speedStart': 'slow',
          'speedEnd': 'fast',
        },
      ],
    },
    'Dimmer': {
      'dmxValueResolution': '16bit',
      'capabilities': [
        {
          'dmxRange': [0, 255],
          'type': 'NoFunction',
        },
        {
          'dmxRange': [256, 65535],
          'type': 'Intensity',
          'comment': 'Dimmer, 0-100%',
        },
      ],
    },
    'Mode': {
      'capabilities': [
        {
          'dmxRange': [0, 127],
          'type': 'Generic',
          'comment': 'Program',
          'switchChannels': {'Speed / Sound': 'Speed'},
        },
        {
          'dmxRange': [128, 255],
          'type': 'Generic',
          'comment': 'Sound',
          'switchChannels': {'Speed / Sound': 'Sensitivity'},
        },
      ],
    },
    'Speed': {
      'capability': {'type': 'EffectSpeed', 'speedStart': 'slow', 'speedEnd': 'fast'},
    },
    'Sensitivity': {
      'capability': {'type': 'SoundSensitivity', 'soundSensitivityStart': 'low', 'soundSensitivityEnd': 'high'},
    },
  },
  'modes': [
    {
      'name': '11-channel',
      'shortName': '11ch',
      'channels': ['Pan', 'Pan fine', 'Tilt', 'Color Wheel', 'Gobo Wheel', 'Strobe', 'Dimmer', 'Mode', 'Speed / Sound', null, 'Nope'],
    },
    {
      'name': 'Basic',
      'channels': ['Pan', 'Tilt', 'Dimmer'],
    },
  ],
};

/// A 2 x 2 matrix with templates, inserted per pixel and per channel, and for
/// each pixel group.
final _panel = {
  'name': 'Panel/4 [RGB]',
  'categories': ['Matrix', 'Color Changer'],
  'meta': {'lastModifyDate': '2025-02-03'},
  'matrix': {
    'pixelCount': [2, 2, 1],
    'pixelGroups': {'Top': 'all', 'Left': 'all'},
  },
  'availableChannels': {
    'Master': {
      'capability': {'type': 'Intensity'},
    },
  },
  'templateChannels': {
    r'Red $pixelKey': {
      'capability': {'type': 'ColorIntensity', 'color': 'Red'},
    },
    r'Green $pixelKey': {
      'capability': {'type': 'ColorIntensity', 'color': 'Green'},
    },
  },
  'modes': [
    {
      'name': 'XY per pixel',
      'channels': [
        'Master',
        {
          'insert': 'matrixChannels',
          'repeatFor': 'eachPixelXYZ',
          'channelOrder': 'perPixel',
          'templateChannels': [r'Red $pixelKey', null],
        },
      ],
    },
    {
      'name': 'YX per channel',
      'channels': [
        {
          'insert': 'matrixChannels',
          'repeatFor': 'eachPixelYXZ',
          'channelOrder': 'perChannel',
          'templateChannels': [r'Red $pixelKey', r'Green $pixelKey'],
        },
      ],
    },
    {
      'name': 'Groups',
      'channels': [
        {
          'insert': 'matrixChannels',
          'repeatFor': 'eachPixelGroup',
          'channelOrder': 'perPixel',
          'templateChannels': [r'Red $pixelKey'],
        },
      ],
    },
  ],
};

Uint8List _library({bool withPanel = true}) => _zip({
  'manufacturers.json': jsonEncode({
    r'$schema': 'x',
    'acme': {'name': 'Acme'},
    'brite': {'name': 'Brite'},
  }),
  'acme/spot-100.json': jsonEncode(_head),
  if (withPanel) 'brite/panel-4.json': jsonEncode(_panel),
  'brite/broken.json': '{not json',
  'nobody/orphan.json': jsonEncode(_head),
});

String _fixture(int n, int address, String id, String name, String model) =>
    '[Fixture$n]\r\naddress = $address\r\nname = $name\r\nmodel = $model\r\nquantity = 1\r\ngroup = \r\nid = $id\r\n'
    'offset_pan = 0\r\noffset_tilt = 0\r\nzoom_pan = 0\r\nzoom_tilt = 0\r\n';

Directory _show() {
  final d = Directory.systemTemp.createTempSync('sx_library_');
  File(p.join(d.path, 'fixtures.ini')).writeAsBytesSync([..._bom, ...utf8.encode('\r\n${_fixture(1, 1, '1763643109', 'PAR', 'Par 4ch')}')]);
  File(p.join(d.path, 'fixtures', 'Par 4ch.txt'))
    ..parent.createSync(recursive: true)
    ..writeAsStringSync('ViewType = VIEW_TYPE_PAR_CAN\r\n\r\n${[for (var i = 0; i < 4; i++) 'Channel = c$i\r\n'].join('\r\n')}');
  return d;
}

void main() {
  final lib = OflLibrary.fromZip(_library());

  test('the zip is read, makers by name, fixtures A to Z, bad files and unknown makers left out', () {
    expect(lib.makers, {'acme': 'Acme', 'brite': 'Brite'});
    expect([for (final e in lib.entries) '${e.maker}: ${e.name}'], ['Acme: Spot 100', 'Brite: Panel/4 [RGB]']);
    expect(lib.newest, '2025-02-03');
    expect(lib.fixture('acme/none'), isNull);
    expect(() => OflLibrary.fromZip(Uint8List.fromList([1, 2, 3])), throwsFormatException);
    expect(() => OflLibrary.fromZip(_zip({'a.txt': 'x'})), throwsFormatException);
  });

  test('a mode lists its channels in DMX order: fine aliases, switching channels and unused ones', () {
    final f = lib.fixture('acme/spot-100')!;
    final m = f.modes.first;
    expect(
      [for (final c in m.channels) c?.name],
      ['Pan', 'Pan fine', 'Tilt', 'Color Wheel', 'Gobo Wheel', 'Strobe', 'Dimmer', 'Mode', 'Speed / Sound', null, null],
    );
    expect(m.channels[1]!.fine, 1);
    expect(f.panAngle, 540);
    expect(f.tiltAngle, 200);
    expect(f.beamAngle, 18);
    expect(f.manual, 'https://example.com/spot.pdf');
  });

  test('matrix inserts follow OFL: axis order, per pixel or per channel, pixel groups', () {
    final f = lib.fixture('brite/panel-4')!;
    expect([for (final c in f.modes[0].channels) c?.name], ['Master', 'Red (1, 1)', null, 'Red (2, 1)', null, 'Red (1, 2)', null, 'Red (2, 2)', null]);
    expect(
      [for (final c in f.modes[1].channels) c?.name],
      ['Red (1, 1)', 'Red (1, 2)', 'Red (2, 1)', 'Red (2, 2)', 'Green (1, 1)', 'Green (1, 2)', 'Green (2, 1)', 'Green (2, 2)'],
    );
    expect([for (final c in f.modes[2].channels) c?.name], ['Red Top', 'Red Left']);
    expect(naturalCompare('2', '10'), lessThan(0));
    expect(naturalCompare('10', 'alice'), lessThan(0));
  });

  test('the ShowXpress profile: header, ShowXpress channel names, 8-bit ranges, CRLF', () {
    final f = lib.fixture('acme/spot-100')!;
    expect(sxModelName(f, f.modes[0]), 'Acme Spot 100 (11ch)');
    expect(sxModelName(f, f.modes[1]), 'Acme Spot 100 (Basic)');
    final panel = lib.fixture('brite/panel-4')!;
    expect(sxModelName(panel, panel.modes[0]), 'Brite Panel 4 (RGB) (XY per pixel)');
    expect(sxChannelNames(panel, panel.modes[1]), ['red', 'red', 'red', 'red', 'green', 'green', 'green', 'green']);
    expect(sxViewType(panel, panel.modes[0]), 'COLOR_PANEL');

    expect(
      sxProfileText(f, f.modes[0]),
      [
        'ViewType = VIEW_TYPE_HEAD',
        'ViewPower = VIEW_POWER_LED30W',
        'ViewAnglePan = 540',
        'ViewAngleTilt = 200',
        'ViewAngleBeam = 18',
        'ViewReversePan = FALSE',
        'ViewReverseTilt = FALSE',
        'ViewReverseDimmer = FALSE',
        'ViewReverseIris = FALSE',
        'ViewColor = 16777215',
        '2DViewImage = ',
        '',
        'Channel = pan',
        ' dimmer,0,255 ',
        '',
        'Channel = upan',
        ' 16 bit,0,255 ',
        '',
        'Channel = tilt',
        ' dimmer,0,255 ',
        '',
        'Channel = color',
        ' open,0,9 deep_red,10,19 right_rotate,20,255 ',
        '',
        'Channel = gobo',
        ' open,0,127 gobo1,128,255 ',
        '',
        'Channel = shutter',
        ' closed,0,7 open,8,15 strobe,16,255 ',
        '',
        'Channel = dimmer',
        ' no_function,0,0 dimmer_0_100,1,255 ',
        '',
        'Channel = mode',
        ' program,0,127 sound,128,255 ',
        '',
        'Channel = effect_speed',
        ' dimmer,0,255 ',
        '',
        'Channel = reserved',
        '',
        'Channel = reserved',
        '',
        '',
      ].join('\r\n'),
    );
  });

  group('adding from the library', () {
    late Directory show;
    late ShowEnv env;
    var sxOpen = false;
    setUp(() {
      show = _show();
      sxOpen = false;
      env = ShowEnv(show.path, sxRunning: () => sxOpen, now: () => DateTime.utc(2026, 11, 30, 22));
    });
    tearDown(() => show.deleteSync(recursive: true));

    File profile(String model) => File(p.join(show.path, 'fixtures', '$model.txt'));

    test('writes the profile with a byte order mark, then adds the fixture after the free channels', () {
      final out = addLibraryFixture(env, lib, 'acme/spot-100', 0);
      final f = profile('Acme Spot 100 (11ch)');
      expect(f.readAsBytesSync().take(3), _bom);
      expect(out.message, startsWith('Wrote the profile Acme Spot 100 (11ch) from the fixture library. Added Acme Spot 100 (11ch) at addresses 5 to 15'));
      final added = out.fixtures.last;
      expect('${added.model} ${added.address}-${added.last}', 'Acme Spot 100 (11ch) 5-15');
      expect(libraryFixture(lib, 'acme/spot-100', env).modes.map((m) => m.exists), [true, false]);
    });

    test('a profile already in the show is used as it is, never overwritten', () {
      profile('Acme Spot 100 (Basic)').writeAsStringSync('ViewType = VIEW_TYPE_HEAD\r\n\r\nChannel = a\r\n\r\nChannel = b\r\n');
      final out = addLibraryFixture(env, lib, 'acme/spot-100', 1, address: 100);
      expect(out.message, startsWith('Used the profile Acme Spot 100 (Basic) that was already in the show.'));
      expect(profile('Acme Spot 100 (Basic)').readAsStringSync(), contains('Channel = a'));
      expect('${out.fixtures.last.address}-${out.fixtures.last.last}', '100-101');
    });

    test('an address that clashes takes the new profile out again, and nothing changes', () {
      final before = File(p.join(show.path, 'fixtures.ini')).readAsBytesSync();
      expect(() => addLibraryFixture(env, lib, 'acme/spot-100', 0, address: 2), throwsA(isA<ToolError>()));
      expect(profile('Acme Spot 100 (11ch)').existsSync(), isFalse);
      expect(File(p.join(show.path, 'fixtures.ini')).readAsBytesSync(), before);
    });

    test('refuses while ShowXpress is open, and for a mode or fixture that is not there', () {
      sxOpen = true;
      expect(
        () => addLibraryFixture(env, lib, 'acme/spot-100', 0),
        throwsA(isA<ToolError>().having((e) => e.message, 'message', contains('ShowXpress is OPEN'))),
      );
      sxOpen = false;
      expect(() => addLibraryFixture(env, lib, 'acme/spot-100', 5), throwsA(isA<ToolError>().having((e) => e.message, 'message', contains('has no mode 6'))));
      expect(() => addLibraryFixture(env, lib, 'acme/nope', 0), throwsA(isA<ToolError>()));
      expect(profile('Acme Spot 100 (11ch)').existsSync(), isFalse);
    });
  });

  group('the copy on this computer', () {
    late Directory settings, web;
    setUp(() {
      settings = Directory.systemTemp.createTempSync('sx_lib_settings_');
      web = Directory.systemTemp.createTempSync('sx_lib_web_');
    });
    tearDown(() {
      settings.deleteSync(recursive: true);
      web.deleteSync(recursive: true);
    });

    void builtIn() => File(p.join(web.path, 'library', 'ofl.zip'))
      ..parent.createSync(recursive: true)
      ..writeAsBytesSync(_library(withPanel: false));

    test('none at all says to update', () {
      final l = FixtureLibrary(settingsFolder: settings.path, webDir: web.path);
      expect(() => l.load(), throwsA(isA<ToolError>().having((e) => e.message, 'message', contains('Update now'))));
      expect(l.info().ready, isFalse);
    });

    test('the built-in copy until one is downloaded, and a damaged download falls back to it', () async {
      builtIn();
      var now = DateTime.utc(2026, 11, 30, 12);
      var fetches = 0;
      final l = FixtureLibrary(
        settingsFolder: settings.path,
        webDir: web.path,
        now: () => now,
        fetch: () async {
          fetches++;
          return _library();
        },
      );
      var info = l.info();
      expect('${info.source} ${info.count} ${info.updated}', 'built in 1 ');
      expect([for (final m in info.makers) '${m.name}: ${m.fixtures.map((f) => f.name).join(', ')}'], ['Acme: Spot 100']);

      expect(await l.update(), 'Updated the fixture library: 2 fixtures from 2 makers, newest change 2025-02-03.');
      info = l.info();
      expect('${info.source} ${info.count} ${info.updated}', 'downloaded 2 2026-11-30');
      expect(await l.update(), startsWith('The fixture library is up to date'));

      // a week has not gone by: no download
      now = now.add(const Duration(days: 6));
      l.updateIfDue();
      expect(fetches, 2);
      now = now.add(const Duration(days: 2));
      l.updateIfDue();
      await Future<void>.delayed(Duration.zero);
      expect(fetches, 3);

      File(l.downloadedPath).writeAsBytesSync([1, 2, 3]);
      expect(l.info().source, 'built in');
    });

    test('a failed or wrong download keeps the copy here and says why', () async {
      builtIn();
      var answer = Future<Uint8List>.error(const SocketException('no network'));
      final l = FixtureLibrary(settingsFolder: settings.path, webDir: web.path, fetch: () => answer);
      await expectLater(l.update(), throwsA(isA<ToolError>().having((e) => e.message, 'message', contains('Could not reach'))));
      expect(l.info().error, contains('Could not reach'));
      answer = Future.value(_zip({'readme.txt': 'hello'}));
      await expectLater(l.update(), throwsA(isA<ToolError>().having((e) => e.message, 'message', contains("isn't a fixture library"))));
      expect(File(l.downloadedPath).existsSync(), isFalse);
      expect(l.info().source, 'built in');
    });
  });

  test('the routes: library from the app folder, add asks for confirm, the phone never reaches them', () async {
    final show = _show();
    addTearDown(() => show.deleteSync(recursive: true));
    final web = Directory.systemTemp.createTempSync('sx_lib_web_');
    addTearDown(() => web.deleteSync(recursive: true));
    File(p.join(web.path, 'index.html')).writeAsStringSync('<html></html>');
    File(p.join(web.path, 'library', 'ofl.zip'))
      ..parent.createSync(recursive: true)
      ..writeAsBytesSync(_library());
    final e = Engine(
      EngineConfig(port: 0, token: 'dev', showPath: show.path, webDir: web.path, dmx: FakeDmxSpec(p.join(show.path, '_frame.txt'))),
      sx: _FakeSx(),
    );
    await e.start();
    addTearDown(e.stop);
    final http = HttpClient();
    addTearDown(() => http.close(force: true));
    Future<Json> call(String method, String path, [String body = '{}']) async {
      final req = await http.openUrl(method, Uri.parse('http://127.0.0.1:${e.port}$path'));
      req.headers.set('x-sx-token', 'dev');
      if (method == 'POST') req.write(body);
      final text = await (await req.close()).transform(utf8.decoder).join();
      return (jsonDecode(text) as Map).cast<String, Object?>();
    }

    final info = LibraryInfo.fromJson(await call('GET', '/api/library'));
    expect('${info.ready} ${info.source} ${info.count}', 'true built in 2');
    final spot = LibraryFixture.fromJson(await call('GET', '/api/library/fixture?key=acme%2Fspot-100'));
    expect([for (final m in spot.modes) '${m.model} ${m.channels.length}'], ['Acme Spot 100 (11ch) 11', 'Acme Spot 100 (Basic) 3']);
    expect(spot.modes.first.channels[1].sx, 'upan');

    expect((await call('POST', '/api/fixtures/add-library', '{"key":"acme/spot-100","mode":0}'))['error'], contains('not confirmed'));
    expect(File(p.join(show.path, 'fixtures', 'Acme Spot 100 (11ch).txt')).existsSync(), isFalse);
    final added = FixtureListInfo.fromJson(await call('POST', '/api/fixtures/add-library', '{"key":"acme/spot-100","mode":0,"confirm":true}'));
    expect(added.fixtures.last.model, 'Acme Spot 100 (11ch)');
    for (final r in ['/api/library', '/api/library/fixture', '/api/library/update', '/api/fixtures/add-library']) {
      expect(e.api.find(r)!.phone, isFalse, reason: r);
    }
  });
}
