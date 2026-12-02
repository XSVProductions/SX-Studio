import 'dart:async';
import 'dart:convert';
import 'dart:io';

import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';
import 'package:sx_engine/sx_engine.dart';
import 'package:test/test.dart';

class _FakeOpener implements Opener {
  final opened = <String>[];

  @override
  Future<void> open(String target) async => opened.add(target);
}

void main() {
  late Directory tmp;
  late Engine engine;
  late SxClient laptop;
  late _FakeOpener opener;
  late HttpClient http;

  Uri windowUrl() => Uri.parse(opener.opened.single);
  Uri streamUrl(Uri base, String ticket) => base.replace(scheme: 'ws', path: '/api/viz/stream', queryParameters: {'ticket': ticket});
  Future<WebSocket> connect(Uri uri, String origin) => WebSocket.connect(uri.toString(), headers: {'Origin': origin});

  Future<int> status(Uri uri, {String method = 'GET', Map<String, String> headers = const {}}) async {
    final request = await http.openUrl(method, uri);
    headers.forEach(request.headers.set);
    final response = await request.close();
    await response.drain<void>();
    return response.statusCode;
  }

  setUp(() async {
    http = HttpClient();
    tmp = Directory.systemTemp.createTempSync('sx_viz_window_');
    engine = Engine(EngineConfig(port: 0, phonePort: 0, token: 't', settingsDir: p.join(tmp.path, 'cfg'), showPath: tmp.path, dmx: const FakeDmxSpec()));
    opener = _FakeOpener();
    engine.provide<Opener>(opener);
    await engine.start();
    laptop = SxClient(Uri.parse('http://127.0.0.1:${engine.port}'), token: 't');
  });

  tearDown(() async {
    http.close(force: true);
    laptop.close();
    await engine.stop();
    tmp.deleteSync(recursive: true);
  });

  test('opens the 3D page on this engine at the quality asked for', () async {
    final r = await laptop.vizWindow('ultra');
    expect(r.ok, isTrue);
    final url = windowUrl();
    expect(url.origin, laptop.base.origin);
    expect(url.path, '/viz/index.html');
    expect(url.queryParameters, {'host': 'window', 'tier': 'ultra', 'ticket': matches(RegExp(r'^[a-f0-9]{48}$'))});
  });

  test('an unknown quality opens at auto, so nothing else reaches the address', () async {
    await laptop.vizWindow('x&y=1');
    expect(windowUrl().queryParameters['tier'], 'auto');
    expect(windowUrl().queryParameters.keys, ['host', 'tier', 'ticket']);
  });

  test('the window capability is loopback-only, single-use, and scoped to a live socket', () async {
    engine.phones.setOn(true);
    await engine.setPhoneListener(true);
    final phone = Uri.parse('http://127.0.0.1:${engine.phonePort}');
    expect(await status(phone.resolve('/api/viz/window'), method: 'POST', headers: {'X-Sx-Token': engine.phones.key}), 403);
    expect(opener.opened, isEmpty);

    expect((await laptop.vizWindow('auto')).ok, isTrue);
    final ticket = windowUrl().queryParameters['ticket']!;
    final wsUrl = streamUrl(laptop.base, ticket);
    final selection = laptop.base.resolve('/api/viz/selection');
    final headers = {'X-Sx-Viz-Window': ticket};
    expect(await status(selection, headers: headers), 403);

    await expectLater(connect(wsUrl, 'http://example.invalid'), throwsA(isA<WebSocketException>()));
    final wrongHost = laptop.base.replace(host: 'localhost');
    await expectLater(connect(streamUrl(wrongHost, ticket), wrongHost.origin), throwsA(isA<WebSocketException>()));
    await expectLater(connect(streamUrl(phone, ticket), phone.origin), throwsA(isA<WebSocketException>()));

    final socket = await connect(wsUrl, laptop.base.origin);
    addTearDown(socket.close);
    final messages = StreamIterator<Object?>(socket);
    addTearDown(messages.cancel);
    expect(await messages.moveNext(), isTrue);
    expect((jsonDecode(messages.current! as String) as Map)['type'], 'hello');
    await expectLater(connect(wsUrl, laptop.base.origin), throwsA(isA<WebSocketException>()));
    expect(await status(selection, headers: headers), 200);
    expect(await status(selection, headers: {...headers, 'Origin': 'http://example.invalid'}), 403);
    expect(await status(laptop.base.resolve('/api/viz/venues'), headers: headers), 403);
    expect(await status(laptop.base.resolve('/api/viz/aim/release'), method: 'POST', headers: headers), 403);
    expect((await laptop.closeVizWindow()).ok, isTrue);
    while (await messages.moveNext()) {}
    expect(await status(selection, headers: headers), 403);
  });

  test('closing before the window connects revokes its ticket', () async {
    await laptop.vizWindow('auto');
    final wsUrl = streamUrl(laptop.base, windowUrl().queryParameters['ticket']!);
    expect((await laptop.closeVizWindow()).ok, isTrue);
    await expectLater(connect(wsUrl, laptop.base.origin), throwsA(isA<WebSocketException>()));
  });

  test('invalid venue and rig selections do not launch a window', () async {
    expect((await laptop.vizWindow('auto', venueId: 'missing')).ok, isFalse);
    expect((await laptop.vizWindow('auto', rigId: 'missing')).ok, isFalse);
    expect(opener.opened, isEmpty);
  });
}
