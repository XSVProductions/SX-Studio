import 'dart:io';

import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';
import 'package:sx_engine/src/tools/fixture_list.dart';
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

String _fixture(int n, int address, String id, String name, String model, String group, {String offsetPan = '0'}) =>
    '[Fixture$n]\r\naddress = $address\r\nname = $name\r\nmodel = $model\r\nquantity = 1\r\ngroup = $group\r\nid = $id\r\n'
    'offset_pan = $offsetPan\r\noffset_tilt = 0\r\nzoom_pan = 0\r\nzoom_tilt = 0\r\n';

/// Two 10-channel heads, a 4-channel par, a profile ShowXpress backed up,
/// and scenes and a movement that use the heads.
Directory _show() {
  final d = Directory.systemTemp.createTempSync('sx_fixtures_');
  void put(String rel, String text, {bool bom = false}) {
    File(p.join(d.path, rel))
      ..parent.createSync(recursive: true)
      ..writeAsBytesSync([if (bom) ..._bom, ...text.codeUnits]);
  }

  put(
    'fixtures.ini',
    '\r\n${_fixture(1, 1, '1763643109', 'PAR', 'Par 4ch', '')}${_fixture(2, 11, '1763643392', 'HEAD', 'Head 10ch', 'ad', offsetPan: '12.5')}'
        '${_fixture(3, 21, '1763643393', 'HEAD #2', 'Head 10ch', 'a')}',
    bom: true,
  );
  String profile(int n) => 'ViewType = VIEW_TYPE_HEAD\r\n\r\n${[for (var i = 0; i < n; i++) 'Channel = c$i\r\n x,0,255 \r\n'].join('\r\n')}';
  put('fixtures/Head 10ch.txt', profile(10), bom: true);
  put('fixtures/Head 10ch_backup.txt', profile(3));
  put('fixtures/Par 4ch.txt', profile(4));
  put('fixtures/Wash 6ch.txt', profile(6));
  put(
    'scenes/A.scex',
    '<Scene><Steps><Step><Fixture id="1763643392"/><Fixture id="1763643393"/></Step><Step><Fixture id="1763643392"/></Step></Steps></Scene>',
  );
  put('scenes/B.scex', '<Scene><Steps><Step><Fixture id="1763643392"/></Step></Steps></Scene>');
  put('Editor/Generator/projects/M.gpj', '[Fixture_0]\nID = 1763643393\nChannels = pan\n');
  return d;
}

void main() {
  late Directory show;
  late ShowEnv env;
  var sxOpen = false;
  setUp(() {
    show = _show();
    sxOpen = false;
    env = ShowEnv(show.path, sxRunning: () => sxOpen, now: () => DateTime.utc(2026, 11, 29, 22));
  });
  tearDown(() => show.deleteSync(recursive: true));

  File ini() => File(p.join(show.path, 'fixtures.ini'));
  String text() => String.fromCharCodes(ini().readAsBytesSync().skip(3));

  test('the list: channels from the profiles, scenes and movements that use each, models to add', () {
    final l = readFixtureList(env);
    expect(
      [for (final f in l.fixtures) '${f.section} ${f.name} ${f.address}-${f.last} ${f.channels}ch ${f.groups} ${f.uses}'],
      ['Fixture1 PAR 1-4 4ch  0', 'Fixture2 HEAD 11-20 10ch ad 2', 'Fixture3 HEAD #2 21-30 10ch a 2'],
    );
    expect([for (final m in l.models) '${m.name} ${m.channels}'], ['Head 10ch 10', 'Par 4ch 4', 'Wash 6ch 6'], reason: 'no _backup copy');
    expect(l.clashes, isEmpty);
  });

  test('a new address changes that one line, and keeps the mark and line ends', () {
    final before = text();
    final l = setFixtureAddress(env, 'Fixture3', '1763643393', 40);
    expect(l.message, 'Moved HEAD #2 from address 21 to addresses 40 to 49.');
    expect(ini().readAsBytesSync().take(3), _bom);
    expect(text(), before.replaceFirst('address = 21\r\n', 'address = 40\r\n'));
    expect(setFixtureAddress(env, 'Fixture3', '1763643393', 40).message, 'HEAD #2 is at address 40 already.');
  });

  test('an address that overlaps, runs off a universe or is out of range is refused, and nothing changes', () {
    final before = ini().readAsBytesSync();
    void refused(int at, Object why) =>
        expect(() => setFixtureAddress(env, 'Fixture3', '1763643393', at), throwsA(isA<ToolError>().having((e) => e.message, 'message', why)));
    refused(15, 'Addresses 15 to 24 overlap HEAD (addresses 11 to 20). Nothing was changed.');
    refused(4, 'Addresses 4 to 13 overlap PAR (addresses 1 to 4). Nothing was changed.');
    refused(507, 'Addresses 507 to 516 run over the end of a universe (channel 512). Nothing was changed.');
    refused(0, 'The address has to be 1 to 2039. Nothing was changed.');
    expect(() => setFixtureAddress(env, 'Fixture3', '999', 40), throwsA(isA<ToolError>()), reason: 'the list changed since');
    sxOpen = true;
    expect(
      () => setFixtureAddress(env, 'Fixture3', '1763643393', 40),
      throwsA(isA<ToolError>().having((e) => e.message, 'message', startsWith('ShowXpress is OPEN'))),
    );
    expect(ini().readAsBytesSync(), before);
    // moving onto its own old channels is fine
    sxOpen = false;
    expect(setFixtureAddress(env, 'Fixture3', '1763643393', 25).message, startsWith('Moved HEAD #2'));
  });

  test('adding copies the last of that model with a new id, name and address, at the end', () {
    final l = addFixture(env, 'head 10CH');
    final f = l.fixtures.last;
    expect('${f.section} ${f.name} ${f.model} ${f.address} ${f.groups}', 'Fixture4 Head 10ch Head 10ch 31 a', reason: 'the model name was free');
    final now = DateTime.utc(2026, 11, 29, 22).millisecondsSinceEpoch ~/ 1000;
    expect(f.id, '$now');
    expect(
      l.message,
      'Added Head 10ch at addresses 31 to 40 (id $now). Place it in the 2D and 3D views in ShowXpress, and add it to scenes, to make it do something.',
    );
    expect(
      text().endsWith(
        '[Fixture4]\r\naddress = 31\r\nname = Head 10ch\r\nmodel = Head 10ch\r\nquantity = 1\r\ngroup = a\r\nid = $now\r\n'
        'offset_pan = 0\r\noffset_tilt = 0\r\nzoom_pan = 0\r\nzoom_tilt = 0\r\n',
      ),
      isTrue,
      reason: text(),
    );
    // the next one: a number after the name, a fresh id, the gap at 5 too small for 10 channels
    final l2 = addFixture(env, 'Head 10ch');
    expect('${l2.fixtures.last.name} ${l2.fixtures.last.address} ${l2.fixtures.last.id}', 'Head 10ch #2 41 ${now + 1}');
    // a smaller one fits the gap after the par
    expect(addFixture(env, 'Wash 6ch').fixtures.last.address, 5);
    expect(addFixture(env, 'Par 4ch', address: 100).fixtures.last.address, 100);
    expect(() => addFixture(env, 'Nope'), throwsA(isA<ToolError>().having((e) => e.message, 'message', contains('no profile for Nope'))));
    expect(() => addFixture(env, 'Par 4ch', address: 3), throwsA(isA<ToolError>()));
    expect(readFixtureList(env).clashes, isEmpty);
  });

  test('taking one out numbers the sections after it down, and says what still uses it', () {
    final l = removeFixture(env, 'Fixture2', '1763643392');
    expect(
      l.message,
      'Took HEAD out of the fixture list. 2 scenes and movements still have lines for its id, which do nothing now. Its place in the 2D and 3D views is left as it is.',
    );
    expect([for (final f in l.fixtures) '${f.section} ${f.name}'], ['Fixture1 PAR', 'Fixture2 HEAD #2']);
    expect(text(), '\r\n${_fixture(1, 1, '1763643109', 'PAR', 'Par 4ch', '')}${_fixture(2, 21, '1763643393', 'HEAD #2', 'Head 10ch', 'a')}');
    removeFixture(env, 'Fixture1', '1763643109');
    expect(() => removeFixture(env, 'Fixture1', '1763643393'), throwsA(isA<ToolError>().having((e) => e.message, 'message', contains('the only fixture'))));
  });

  test('channels that overlap in the file are said', () {
    ini().writeAsStringSync(text().replaceFirst('address = 21', 'address = 18'));
    expect(readFixtureList(env).clashes, ['HEAD (addresses 11 to 20) and HEAD #2 (addresses 18 to 27) share channels.']);
  });

  test('the routes ask for confirm, and the phone never reaches them', () async {
    final e = Engine(
      EngineConfig(port: 0, token: 'dev', showPath: show.path, dmx: FakeDmxSpec(p.join(show.path, '_frame.txt'))),
      sx: _FakeSx(),
    );
    await e.start();
    addTearDown(e.stop);
    final http = HttpClient();
    addTearDown(() => http.close(force: true));
    Future<String> post(String path, String body) async {
      final req = await http.postUrl(Uri.parse('http://127.0.0.1:${e.port}$path'));
      req.headers.set('x-sx-token', 'dev');
      req.write(body);
      return (await req.close()).transform(const SystemEncoding().decoder).join();
    }

    final before = ini().readAsBytesSync();
    expect(await post('/api/fixtures/remove', '{"section":"Fixture2","id":"1763643392"}'), contains('the change was not confirmed'));
    expect(await post('/api/fixtures/address', '{"section":"Fixture2","id":"1763643392","address":"x","confirm":true}'), contains('whole number'));
    expect(ini().readAsBytesSync(), before);
    expect(await post('/api/fixtures/address', '{"section":"Fixture2","id":"1763643392","address":60,"confirm":true}'), contains('Moved HEAD'));
    for (final r in ['/api/fixtures', '/api/fixtures/address', '/api/fixtures/add', '/api/fixtures/remove']) {
      expect(e.api.find(r)!.phone, isFalse, reason: r);
    }
  });
}
