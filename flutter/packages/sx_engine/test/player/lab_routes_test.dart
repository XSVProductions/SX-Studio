// The old app refuses the SX Player on a Mac, and so does the port, so these
// run everywhere else.
@TestOn('!mac-os')
library;

import 'dart:convert';
import 'dart:io';

import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';
import 'package:sx_engine/sx_engine.dart';
import 'package:test/test.dart';

import 'test_show.dart';

class _FakeSx implements SxApp {
  @override
  bool running = false;
  var launches = 0;
  ToolResult opens = const ToolResult(ok: true, out: '  (test) ShowXpress would open now');

  @override
  Future<ToolResult> launch() async {
    launches++;
    return opens;
  }

  @override
  Future<ToolResult> close({bool force = false}) async => const ToolResult(ok: true);
}

class _FakeAuto implements PlayerAutoShowLink {
  @override
  bool running = false;
  @override
  bool onPlayer = false;
  var restarts = 0;

  @override
  Future<void> restart() async => restarts++;
}

class _FakeRemote implements PlayerShowXpressLink {
  List<PressedButton>? now;
  final pending = <(List<String>, String)>[];
  final cleared = <String>[];

  @override
  Future<List<PressedButton>?> pressed() async => now;

  @override
  void setPendingPress(List<String> titles, String label) => pending.add((titles, label));

  @override
  void clearPendingPress(String label) => cleared.add(label);
}

class _FakeLayout implements PlayerLayoutSource {
  @override
  List<PlayerPageSpec> customPages = const [];
}

void main() {
  late Directory show;
  late File log;
  late _FakeSx sx;
  late Engine engine;
  late HttpClient http;

  setUp(() async {
    show = makeTestShow();
    log = File(p.join(show.path, '_dmx_frame.txt'));
    sx = _FakeSx();
    engine = Engine(
      EngineConfig(port: 0, token: 'dev', showPath: show.path, dmx: FakeDmxSpec(log.path)),
      sx: sx,
    );
    await engine.start();
    http = HttpClient();
  });

  tearDown(() async {
    http.close(force: true);
    await engine.stop();
    try {
      show.deleteSync(recursive: true);
    } on FileSystemException {
      // On Windows a player the test killed in the middle of writing its
      // frame file keeps that file open until the test run ends. The temp
      // folder stays behind then.
      if (!Platform.isWindows) rethrow;
    }
  });

  Future<Map<String, Object?>> call(String path, [Map<String, Object?>? body]) async {
    final uri = Uri.parse('http://127.0.0.1:${engine.port}$path');
    final req = body == null ? await http.getUrl(uri) : await http.postUrl(uri);
    req.headers.set('x-sx-token', 'dev');
    if (body != null) req.write(jsonEncode(body));
    final res = await req.close();
    return (jsonDecode(await res.transform(utf8.decoder).join()) as Map).cast<String, Object?>();
  }

  Future<Map<String, Object?>> cmd(Map<String, Object?> body) => call('/api/lab/cmd', body);
  LabPlayer lab() => engine.find<PlayerControl>()! as LabPlayer;

  test('start, press, refusals, status and stop', () async {
    expect(await cmd({'cmd': 'tap'}), {'ok': false, 'gone': true, 'error': 'The SX Player stopped.'});
    final list = await call('/api/lab');
    expect((list['pages']! as List).length, 2);

    final s = await call('/api/lab/start', {});
    expect(s['ok'], isTrue, reason: '${s['error']}');
    expect(s['iface'], 'test interface');
    expect(s['test'], isTrue);
    expect(s['carried'], isEmpty);
    expect((s['list']! as Map)['pages'], list['pages']);
    expect(s.containsKey('auto'), isFalse);
    expect((await call('/api/sx'))['play'], isTrue);

    expect(await cmd({'cmd': 'press', 'sec': 'PAGE1_BUTTON1'}), {'ok': true});
    await until(() => frameOf(log)[1] == 255, reason: 'RED, found ignoring case like the old hashtable');

    expect(await cmd({'cmd': 'press', 'sec': 'page9_button1'}), {'ok': false, 'error': 'That button is not in the show any more - press Reload.'});
    expect(await cmd({'cmd': 'fader', 'k': 16, 'v': 0.5}), {'ok': false, 'error': 'Bad fader value.'});
    expect(await cmd({'cmd': 'fader', 'k': '1.5', 'v': 0.5}), {'ok': false, 'error': 'Bad fader value.'});
    expect(await cmd({'cmd': 'fader', 'k': 0, 'v': 'NaN'}), {'ok': false, 'error': 'Bad fader value.'});
    expect(await cmd({'cmd': 'fader', 'k': '0', 'v': 7}), {'ok': true});
    expect(await cmd({'cmd': 'bpm', 'v': 39.9}), {'ok': false, 'error': 'The BPM has to be 40 to 250.'});
    expect(await cmd({'cmd': 'bpm', 'v': '133.456'}), {'ok': true});
    expect(await cmd({'cmd': 'key', 'key': 'ab'}), {'ok': false, 'error': 'Bad key.'});
    expect(await cmd({'cmd': 'nope'}), {'ok': false, 'error': 'Unknown player command.'});
    File(p.join(show.path, 'scenes', 'BLUE.scex')).deleteSync();
    expect(await cmd({'cmd': 'on', 'sec': 'page1_button2'}), {'ok': false, 'error': 'The file for BLUE is missing.'});
    expect(await cmd({'cmd': 'bo', 'on': 1}), {'ok': true});
    await until(() => frameOf(log).isEmpty, reason: 'blackout');

    await until(() => ((lab().statusJson?['fd'] as List?)?.first) == 1);
    final st = await call('/api/lab/status');
    expect(st['running'], isTrue);
    final status = st['status']! as Map;
    expect(status['bpm'], 133.46);
    expect(status['bo'], isTrue);
    expect((status['on']! as List).single, {'slot': 'page1_button1', 'step': 1, 'of': 1});
    expect(st['event'], isNull);

    expect(await call('/api/lab/stop', {}), {'ok': true});
    expect(log.readAsStringSync(), '');
    expect((await call('/api/lab/status'))['running'], isFalse);
    expect((await call('/api/sx'))['play'], isFalse);
  });

  test('a check scene plays by its title and starts the player first', () async {
    expect(await call('/api/lab/title', {'title': ' '}), {'ok': false, 'error': 'Which button?'});
    final r = await call('/api/lab/title', {'title': 'red'});
    expect(r['ok'], isTrue, reason: '${r['error']}');
    expect(r['started'], isTrue);
    expect(r.containsKey('noDmx'), isFalse, reason: 'the test interface is there');
    await until(() => frameOf(log)[1] == 255, reason: 'RED, by title, any case');
    final again = await call('/api/lab/title', {'title': 'RED'});
    expect(again['started'], isFalse, reason: 'the player was already playing');
    expect(await call('/api/lab/title', {'title': 'RED', 'on': false}), {'ok': true});
    await until(() => frameOf(log).isEmpty, reason: 'RED off');
    final none = await call('/api/lab/title', {'title': 'RIG ID'});
    expect(none['ok'], isFalse);
    expect(none['error'], "RIG ID is not on the show's pages. Install it first.");
  });

  test('start refuses while ShowXpress or live output has the interface', () async {
    sx.running = true;
    final r = await call('/api/lab/start', {});
    expect(r['sxopen'], isTrue);
    expect(r['error'], 'ShowXpress is open - it has to be closed while the SX Player plays (only one program can use the DMX interface).');
    sx.running = false;
    await engine.dmx.startLive();
    expect((await call('/api/lab/start', {}))['error'], 'Aim live or the colour preview is using the DMX interface. Finish that first.');
    await engine.dmx.stopLive();
  });

  test('hand-over: ShowXpress gets what was playing, and the screen hears about it', () async {
    final remote = _FakeRemote();
    engine.provide<PlayerShowXpressLink>(remote);
    await call('/api/lab/start', {});
    await cmd({'cmd': 'press', 'sec': 'page1_button1'});
    await cmd({'cmd': 'press', 'sec': 'page2_button1'});
    await until(() => (lab().statusJson?['on'] as List?)?.length == 2);
    final r = await call('/api/lab/handoff', {});
    expect(r, {
      'ok': true,
      'error': '',
      'out': '  (test) ShowXpress would open now',
      'titles': ['RED', 'BEAT'],
      'auto': false,
      'test': true,
    });
    expect(sx.launches, 1);
    expect(remote.pending.single.$1, ['RED', 'BEAT']);
    expect(remote.pending.single.$2, 'what the SX Player was playing');
    expect(log.readAsStringSync(), '');
    final ev = (await call('/api/lab/status'))['event']! as Map;
    expect(ev['kind'], 'handoff');
    expect(ev['text'], 'Handed over to ShowXpress.');
    expect(ev['n'], 1);
    expect(ev['at'], matches(RegExp(r'^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{7}[+-]\d\d:\d\d$')));

    // not running: just open ShowXpress
    expect(await call('/api/lab/handoff', {}), {'ok': true, 'error': '', 'titles': [], 'test': true});
    expect(sx.launches, 2);
  });

  test('ShowXpress opening while the player plays makes the player hand over', () async {
    await call('/api/lab/start', {});
    sx.running = true;
    await until(() => lab().event != null, max: const Duration(seconds: 3));
    expect(lab().running, isFalse);
    expect(lab().event?.text, 'ShowXpress was opened, so the SX Player stopped and handed over to it.');
    expect(sx.launches, 0);
  });

  test('a player that stops by itself is started again with what it was playing', () async {
    await call('/api/lab/start', {});
    await cmd({'cmd': 'press', 'sec': 'page1_button2'});
    await cmd({'cmd': 'fader', 'k': 0, 'v': 0.25});
    await cmd({'cmd': 'bo', 'on': true});
    await until(() => (lab().statusJson?['on'] as List?)?.length == 1 && lab().statusJson?['bo'] == true);
    final pl = engine.find<PlayerControl>()!;
    expect(pl.status!.on, ['page1_button2']);
    // what a crash looks like from outside
    lab().player!.kill();
    await until(() => lab().event?.kind == 'restart', max: const Duration(seconds: 4));
    expect(lab().event?.text, 'The SX Player stopped by itself and was started again - the lights were dark for a few seconds.');
    await until(() => lab().statusJson?['bo'] == true && (lab().statusJson?['on'] as List).isNotEmpty);
    expect(lab().status!.on, ['page1_button2']);
    expect((lab().statusJson!['fd']! as List).first, 0.25);
  });

  /// Crashes the player [n] times, each time waiting for the watchdog to act.
  Future<void> crash(int n) async {
    for (var i = 0; i < n; i++) {
      final before = lab().event?.n ?? 0;
      await until(() => lab().player?.running ?? false, max: const Duration(seconds: 4));
      lab().player!.kill();
      await until(() => (lab().event?.n ?? 0) > before, max: const Duration(seconds: 6));
    }
  }

  test('a player that keeps stopping hands over to ShowXpress by itself, with what was playing', () async {
    final remote = _FakeRemote();
    engine.provide<PlayerShowXpressLink>(remote);
    await call('/api/lab/start', {});
    await cmd({'cmd': 'press', 'sec': 'page1_button1'});
    await until(() => (lab().statusJson?['on'] as List?)?.length == 1);
    await crash(3);
    expect(lab().event?.kind, 'restart');
    expect(sx.launches, 0);
    await crash(1);
    expect(lab().event?.kind, 'handoff');
    expect(
      lab().event?.text,
      'The SX Player stopped and could not be started again, so SX Studio opened ShowXpress to carry on. The lights are dark until it starts.',
    );
    expect(sx.launches, 1);
    expect(remote.pending.single.$1, ['RED']);
    expect(lab().running, isFalse);
    expect(lab().player, isNull, reason: 'the watchdog is done, nothing restarts the player behind ShowXpress');
  });

  test("when ShowXpress can't open either, the screen says to open it", () async {
    sx.opens = const ToolResult(ok: false, error: "Can't find ShowXpress.");
    await call('/api/lab/start', {});
    await crash(4);
    expect(lab().event?.kind, 'gone');
    expect(lab().event?.text, "The SX Player stopped and could not be started again, and ShowXpress did not open. Open it yourself. Can't find ShowXpress.");
    expect(sx.launches, 1);
  });

  test('hand over later: set, shown in the status, checked, and cancelled', () async {
    expect(await call('/api/lab/handat', {'mins': 30}), {'ok': false, 'error': "The SX Player isn't playing."});
    await call('/api/lab/start', {});
    final before = DateTime.now();
    final r = await call('/api/lab/handat', {'mins': 30});
    expect(r['ok'], isTrue);
    final at = DateTime.parse('${(await call('/api/lab/status'))['handAt']}');
    expect(at.difference(before).inMinutes, inInclusiveRange(29, 30));
    expect(r['out'], startsWith('  Hands over to ShowXpress at '));

    for (final bad in [
      {'mins': 0},
      {'mins': 601},
      {'mins': '30'},
    ]) {
      expect(await call('/api/lab/handat', bad), {'ok': false, 'error': 'Pick 1 to 600 minutes.'});
    }
    for (final bad in ['25:00', '8', 'soon', '20:61']) {
      expect(await call('/api/lab/handat', {'at': bad}), {'ok': false, 'error': 'Type a time like 20:30.'}, reason: bad);
    }

    // a time of day is the next time the clock says so
    final soon = DateTime.now().add(const Duration(minutes: 2));
    final hm = '${soon.hour}:${soon.minute.toString().padLeft(2, '0')}';
    expect((await call('/api/lab/handat', {'at': hm}))['ok'], isTrue);
    final next = DateTime.parse('${(await call('/api/lab/status'))['handAt']}').toLocal();
    expect((next.hour, next.minute), (soon.hour, soon.minute));
    expect(next.isAfter(DateTime.now()), isTrue);
    final past = DateTime.now().subtract(const Duration(minutes: 2));
    await call('/api/lab/handat', {'at': '${past.hour}.${past.minute.toString().padLeft(2, '0')}'});
    final tomorrow = DateTime.parse('${(await call('/api/lab/status'))['handAt']}');
    expect(tomorrow.difference(DateTime.now()).inHours, 23, reason: 'a time just gone is tomorrow');

    expect(await call('/api/lab/handat', {}), {'ok': true});
    expect((await call('/api/lab/status')).containsKey('handAt'), isFalse);

    // Stop forgets it
    await call('/api/lab/handat', {'mins': 30});
    await call('/api/lab/stop', {});
    expect(lab().handAt, isNull);
    expect(sx.launches, 0);
  });

  test('at the time set the player hands over by itself, with what was playing, and says so a minute before', () async {
    final remote = _FakeRemote();
    engine.provide<PlayerShowXpressLink>(remote);
    await call('/api/lab/start', {});
    await cmd({'cmd': 'press', 'sec': 'page1_button1'});
    await until(() => (lab().statusJson?['on'] as List?)?.length == 1);
    lab().handOverAt(DateTime.now().add(const Duration(seconds: 50)));
    await until(() => lab().event?.kind == 'soon', max: const Duration(seconds: 3));
    expect(lab().event?.text, startsWith('Handing over to ShowXpress at '));
    expect(lab().running, isTrue);

    lab().handOverAt(DateTime.now().add(const Duration(milliseconds: 1500)));
    await until(() => lab().event?.kind == 'handoff', max: const Duration(seconds: 5));
    expect(lab().event?.text, matches(RegExp(r'^Handed over to ShowXpress at \d{1,2}:\d\d [AP]M, as set\.$')));
    expect(lab().running, isFalse);
    expect(lab().handAt, isNull);
    expect(sx.launches, 1);
    expect(remote.pending.single.$1, ['RED']);
  });

  test('the Pre-show Check ends with the SX Player lines, then what this computer can check', () async {
    engine.provide<Laptop>(const OtherLaptop());
    final r = PreReport.fromJson(await call('/api/pre'));
    final mine = [
      for (final i in r.items)
        if (i.group == 'SX Player') '${i.level} ${i.title}',
    ];
    expect(mine.first, 'warn ShowXpress not found', reason: 'the fake ShowXpress is no install');
    expect([for (final i in r.items) if (i.group == 'Output') '${i.level} ${i.title}'], contains('warn The SX Player sends to a test file'));
    expect(mine.where((t) => t.contains('buttons ready to play') || t.contains('no file')), isNotEmpty);
    final groups = [for (final i in r.items) i.group];
    expect(groups.lastIndexOf('SX Player'), lessThan(groups.indexOf('This computer')));
    expect(r.items.last.group, 'This computer');
    expect(r.items.where((i) => i.group == 'This computer').map((i) => i.title), contains('DMX goes to a test file here'));
  });

  test('the Auto Show moves to the player and back', () async {
    final auto = _FakeAuto()..running = true;
    engine.provide<PlayerAutoShowLink>(auto);
    final s = await call('/api/lab/start', {});
    expect(s['auto'], isTrue);
    expect(auto.restarts, 1);
    auto.onPlayer = true;
    expect(lab().titleOn('RED'), isTrue);
    await until(() => frameOf(log)[1] == 255, reason: 'the Auto Show pressed RED by title');
    expect(lab().setBpm(100), isTrue);
    await until(() => lab().status?.bpm == 100);
    await call('/api/lab/stop', {});
    expect(auto.restarts, 2, reason: 'back to ShowXpress');
    expect(lab().titleOn('RED'), isFalse);
  });

  test('carries on with what ShowXpress was playing', () async {
    final remote = _FakeRemote()
      ..now = [(page: ' Setup ', title: 'BLUE'), (page: 'COLORS', title: 'RED'), (page: 'BEATS', title: 'RED'), (page: 'BEATS', title: 'A|B')];
    engine.provide<PlayerShowXpressLink>(remote);
    sx.running = true;
    expect(await call('/api/lab/snap', {}), {
      'ok': true,
      'titles': ['RED'],
    });
    sx.running = false;
    final s = await call('/api/lab/start', {});
    expect(s['carried'], ['RED']);
    expect(remote.cleared, ['what the SX Player was playing']);
    await until(() => frameOf(log)[1] == 255);
  });

  test("the player's own pages", () async {
    final layout = _FakeLayout()
      ..customPages = [
        const PlayerPageSpec(
          id: 'x1',
          swap: true,
          buttons: [
            PlayerButtonSpec(id: 'x1_b1', title: 'MY BLUE', file: 'BLUE.scex', fader: 0, bpm: false, flash: false, beats: 1),
            PlayerButtonSpec(id: 'x1_b2', title: 'GONE', file: 'GONE.scex', fader: 0, bpm: false, flash: false, beats: 1),
          ],
        ),
      ];
    engine.provide<PlayerLayoutSource>(layout);
    await call('/api/lab/start', {});
    expect(await cmd({'cmd': 'press', 'sec': 'x1_b2'}), {'ok': false, 'error': 'The file for GONE is missing.'});
    expect(await cmd({'cmd': 'press', 'sec': 'X1_B1'}), {'ok': true});
    await until(() => frameOf(log)[2] == 200);
    // the layout changes: the button goes away and stops
    layout.customPages = const [];
    engine.find<LabPlayerHooks>()!.syncExtras();
    await until(() => frameOf(log).isEmpty);
    expect(await cmd({'cmd': 'press', 'sec': 'x1_b1'}), {'ok': false, 'error': 'That button is not in the show any more - press Reload.'});
  });

  test('Settings > Show file: on by default, off plays the files, on plays the .sxshow and follows an edited scene', () async {
    final path = sxShowPath(show.path, dir: engine.settingsFolder);
    var info = ShowFileInfo.fromJson(await call('/api/show-file'));
    expect((info.play, info.built, info.stale), (true, '', true));

    // off: the player reads the ShowXpress files and makes no show file
    await call('/api/show-file/save', {'play': false});
    expect((await call('/api/lab/start', {}))['ok'], isTrue);
    expect(File(path).existsSync(), isFalse);
    await call('/api/lab/stop', {});

    info = ShowFileInfo.fromJson(await call('/api/show-file/save', {'play': true}));
    expect(info.play, isTrue);
    expect(info.message, 'Saved. The SX Player plays from the show file.');
    expect((await call('/api/show-file/save', {'play': 'yes'}))['error'], 'Nothing to save.');

    final s = await call('/api/lab/start', {});
    expect(s['ok'], isTrue, reason: '${s['error']}');
    expect(File(path).existsSync(), isTrue, reason: 'made at the start');
    info = ShowFileInfo.fromJson(await call('/api/show-file'));
    expect((info.stale, info.buttons, info.scenes, info.running), (false, 3, 3, true));
    expect(info.built, isNotEmpty);
    expect(await cmd({'cmd': 'press', 'sec': 'page1_button1'}), {'ok': true});
    await until(() => frameOf(log)[1] == 255, reason: 'RED from the show file');

    // a save while it plays: made again within a few seconds, and the next press plays it
    final red = File(p.join(show.path, 'scenes', 'RED.scex'));
    red.writeAsStringSync(red.readAsStringSync().replaceFirst('value="255"', 'value="90"'));
    red.setLastModifiedSync(DateTime.now().add(const Duration(seconds: 5)));
    await until(() => SxShow.read(path).builtAt.toIso8601String() != info.built, max: const Duration(seconds: 6), reason: 'made again');
    expect(frameOf(log)[1], 255, reason: 'what plays carries on until pressed again, as with the files');
    await cmd({'cmd': 'press', 'sec': 'page1_button2'});
    await cmd({'cmd': 'press', 'sec': 'page1_button1'});
    await until(() => frameOf(log)[1] == 90, reason: 'the edited RED');

    expect(
      (await call('/api/show-file/save', {'play': false}))['message'],
      "Saved. The SX Player plays from the show's ShowXpress files. It applies the next time the SX Player starts.",
    );
    await call('/api/lab/stop', {});
  });

  test('Settings > Show file: made by hand, with what it holds and what is broken', () async {
    File(p.join(show.path, 'scenes', 'BAD.scex')).writeAsStringSync('<Scene><Steps/></Scene>');
    final info = ShowFileInfo.fromJson(await call('/api/show-file/build', {}));
    expect(info.message, 'Made the show file from the ShowXpress files.');
    expect((info.play, info.stale, info.scenes), (true, false, 3));
    expect(info.broken, ['scenes/BAD.scex']);
    File(p.join(show.path, 'scenes', 'NEW.scex')).writeAsStringSync('<Scene/>');
    expect(ShowFileInfo.fromJson(await call('/api/show-file')).stale, isTrue, reason: 'a new scene');
    File(p.join(show.path, 'fixtures.ini')).deleteSync();
    expect((await call('/api/show-file/build', {}))['error'], "The show's fixture list (fixtures.ini) was not found.");
  });

  test('Settings > Show file: the master copy in the show folder, what plays, keep and put back', () async {
    // presses RED again until it plays [v]: the player looks at the show file every 2 seconds
    Future<void> playsRed(int v, String reason) async {
      final end = DateTime.now().add(const Duration(seconds: 8));
      while (frameOf(log)[1] != v) {
        if (DateTime.now().isAfter(end)) fail('timed out: $reason (plays ${frameOf(log)[1]})');
        await cmd({'cmd': 'press', 'sec': 'page1_button2'});
        await cmd({'cmd': 'press', 'sec': 'page1_button1'});
        await Future<void>.delayed(const Duration(milliseconds: 300));
      }
    }

    final master = sxMasterPath(show.path);
    var info = ShowFileInfo.fromJson(await call('/api/show-file'));
    expect((info.master, info.masterPath), (false, master));
    expect(info.pending, isEmpty);
    expect((await call('/api/show-file/master', {'on': 'yes'}))['error'], 'Nothing to save.');
    expect((await call('/api/show-file/keep', {}))['error'], 'The show file is not the master copy.');

    info = ShowFileInfo.fromJson(await call('/api/show-file/master', {'on': true}));
    expect(info.master, isTrue);
    expect(info.message, startsWith('The show file is now the master copy, in the show folder.'));
    expect(File(master).existsSync(), isTrue);
    expect((info.buttons, info.scenes, info.stale), (3, 3, false));
    expect((await call('/api/show-file/build', {}))['error'], startsWith('The show file is the master copy'));

    expect((await call('/api/lab/start', {}))['ok'], isTrue);
    await cmd({'cmd': 'press', 'sec': 'page1_button1'});
    await until(() => frameOf(log)[1] == 255);

    // changed in ShowXpress: waits, and the player keeps the master copy
    final red = File(p.join(show.path, 'scenes', 'RED.scex'));
    final redBytes = red.readAsBytesSync();
    red.writeAsStringSync(red.readAsStringSync().replaceFirst('value="255"', 'value="90"'));
    red.setLastModifiedSync(DateTime.now().add(const Duration(seconds: 5)));
    info = ShowFileInfo.fromJson(await call('/api/show-file'));
    expect([for (final c in info.pending) '${c.rel} ${c.kind}'], ['scenes/RED.scex changed']);
    expect(info.stale, isTrue);
    // longer than the player takes to see a change
    await Future<void>.delayed(const Duration(milliseconds: 3500));
    await cmd({'cmd': 'press', 'sec': 'page1_button2'});
    await cmd({'cmd': 'press', 'sec': 'page1_button1'});
    await Future<void>.delayed(const Duration(milliseconds: 500));
    expect(frameOf(log)[1], 255, reason: 'still the master copy of RED');

    // put back: refused while ShowXpress is open, then the bytes come back
    sx.running = true;
    expect((await call('/api/show-file/put-back', {}))['error'], startsWith('ShowXpress is OPEN'));
    sx.running = false;
    final restore = await call('/api/show-file/put-back/preview');
    final restored = {
      'revision': restore['revision'],
      'files': ['scenes/RED.scex'],
    };
    expect((await call('/api/show-file/put-back', {...restored, 'revision': 'stale'}))['ok'], isFalse);
    info = ShowFileInfo.fromJson(await call('/api/show-file/put-back', restored));
    expect(info.message, 'Put the show file copy back into 1 file. scenes/RED.scex');
    expect(info.canUndoRestore, isTrue);
    expect(red.readAsBytesSync(), redBytes);
    expect(info.pending, isEmpty);
    final undo = await call('/api/show-file/undo-restore/preview');
    final undone = ShowFileInfo.fromJson(
      await call('/api/show-file/undo-restore', {
        'revision': undo['revision'],
        'files': ['scenes/RED.scex'],
      }),
    );
    expect(red.readAsStringSync(), contains('value="90"'));
    expect(undone.canUndoRestore, isFalse);
    red.writeAsBytesSync(redBytes);

    // keep: the player plays the change within a few seconds
    red.writeAsStringSync(red.readAsStringSync().replaceFirst('value="255"', 'value="60"'));
    red.setLastModifiedSync(DateTime.now().add(const Duration(seconds: 8)));
    info = ShowFileInfo.fromJson(await call('/api/show-file/keep', {}));
    expect(info.message, 'Kept 1 file as ShowXpress has it. The show file has the changes now.');
    expect(info.pending, isEmpty);
    await playsRed(60, 'the kept RED');
    expect(ShowFileInfo.fromJson(await call('/api/show-file/keep', {})).message, 'Nothing changed outside SX Studio.');

    // a save in SX Studio goes into the show file straight after, and plays
    engine.api.post('/api/test/save-red', (req) {
      red.writeAsStringSync(red.readAsStringSync().replaceFirst('value="60"', 'value="45"'));
      red.setLastModifiedSync(DateTime.now().add(const Duration(seconds: 9)));
      return {'ok': true};
    }, phone: false);
    await call('/api/test/save-red', {});
    expect(ShowFileInfo.fromJson(await call('/api/show-file')).pending, isEmpty);
    expect(utf8.decode(SxShow.read(master).bytesOf('scenes/RED.scex')!), contains('value="45"'));
    await playsRed(45, 'the saved RED');

    // off: the file goes, and the player goes back to following the ShowXpress files
    info = ShowFileInfo.fromJson(await call('/api/show-file/master', {'on': false}));
    expect((info.master, File(master).existsSync()), (false, false));
    expect(info.message, 'Stopped. The ShowXpress files are the show again, and the show file follows them.');
    red.writeAsStringSync(red.readAsStringSync().replaceFirst('value="45"', 'value="30"'));
    red.setLastModifiedSync(DateTime.now().add(const Duration(seconds: 11)));
    await playsRed(30, 'follows the files again');
    await call('/api/lab/stop', {});
  });
}
