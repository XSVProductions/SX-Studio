import 'dart:convert';
import 'dart:io';

import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';
import 'package:sx_engine/sx_engine.dart';
import 'package:test/test.dart';

// Run the night: the Next moment rail, its kiosk, and the hotkeys and foot
// pedals that drive it. New in SX Studio.

class _FakeSx implements SxApp {
  @override
  bool running = false;

  @override
  Future<ToolResult> launch() async => const ToolResult(ok: true);

  @override
  Future<ToolResult> close({bool force = false}) async => const ToolResult(ok: true);
}

class _Safety implements GigSafetyLink {
  final calls = <String>[];

  @override
  void mcDuck({bool? on}) => calls.add('duck $on');

  @override
  void photoLock({bool? on}) => calls.add('photo $on');
}

const _red = NightStep(
  id: 'n1',
  name: 'Entrance',
  action: Hotkey(key: '', looks: ['RED'], presets: [PresetRef('', 'p1')], fade: 1, only: true),
);
const _speech = NightStep(
  id: 'n2',
  name: 'Speeches',
  action: Hotkey(key: '', does: 'mcDuck'),
);
const _dance = NightStep(
  id: 'n3',
  name: 'Dancing',
  action: Hotkey(key: '', looks: ['BLUE']),
);

void main() {
  group('the rail', () {
    late Directory tmp;
    late _Player pl;
    late _Safety gig;
    late CueControl cc;
    late NightControl night;
    late List<String> buttons;

    setUp(() {
      tmp = Directory.systemTemp.createTempSync('sx_night_');
      pl = _Player();
      gig = _Safety();
      buttons = ['RED', 'BLUE'];
      cc = CueControl(
        show: () => throw ToolError('no show'),
        settingsFolder: tmp.path,
        player: () => pl,
        safety: () => gig,
        onNight: (fwd) => night.step(fwd),
        ownPages: () => [
          PlayerPageSpec(
            id: 'x1',
            swap: false,
            buttons: [
              for (final title in buttons) PlayerButtonSpec(id: title, title: title, file: '$title.scex', fader: 0, bpm: false, flash: false, beats: 0),
            ],
          ),
        ],
      );
      night = NightControl(folder: () => tmp.path, cues: cc);
    });
    tearDown(() => tmp.deleteSync(recursive: true));

    test('a new night has the usual moments, all markers, and none current', () {
      final n = night.info();
      expect(n.steps.map((s) => s.name), nightDefaultNames);
      expect(n.steps.every((s) => s.empty), isTrue);
      expect(n.at, -1);
      night.step(true);
      expect(pl.sent, isEmpty, reason: 'a marker moment changes nothing');
    });

    test('Next leaves the moment before and enters the next, forced on and off', () {
      night.save([_red, _speech, _dance], const [], true);
      night.step(true);
      final on = pl.sent.single as StackCommand;
      expect(on.titles, ['RED']);
      expect((on.key, on.on, on.only, on.fade), ('night-n1', true, true, 1.0));
      expect(on.presets.single.preset, 'p1');
      pl.sent.clear();

      night.step(true);
      final off = pl.sent.single as StackCommand;
      expect(off.titles, ['RED']);
      expect((off.key, off.on), ('night-n1', false));
      expect(gig.calls, ['duck true']);

      night.step(true);
      expect(gig.calls, ['duck true', 'duck false'], reason: 'leaving Speeches lifts the duck');
      expect((pl.sent.last as StackCommand).titles, ['BLUE']);
      expect(() => night.step(true), throwsA(predicate((e) => e is ToolError && e.message == 'Dancing is the last moment.')));

      night.step(false);
      expect(gig.calls.last, 'duck true');
      expect(night.info().at, 1);
      night.end();
      expect((night.info().at, gig.calls.last), (-1, 'duck false'));
    });

    test('a stopped player or rejected send keeps the previous moment', () {
      night.save([_red, _speech], const [], true);
      pl.playing = false;
      expect(() => night.go(0), throwsA(isA<ToolError>()));
      expect(night.info().at, -1);
      expect(night.info().playing, isFalse);

      pl.playing = true;
      pl.accepts = false;
      final result = night.go(0);
      expect(result.at, -1);
      expect(result.playing, isTrue);
      expect(result.error, contains('SX Player did not accept the action'));
    });

    test('a moment with a missing button still becomes current, with the reason', () {
      night.save([_red, _dance], const [], true);
      buttons.remove('RED');
      final result = night.step(true);
      expect(result.current, _red);
      expect(result.error, contains('There is no show button called RED'));
    });

    test('a broken previous moment does not block Next', () {
      night.save([_red, _dance], const [], true);
      night.go(0);
      buttons.remove('RED');
      final result = night.step(true);
      expect(result.current, _dance);
      expect(result.error, contains('Entrance: There is no show button called RED'));
      expect((pl.sent.last as StackCommand).titles, ['BLUE']);
    });

    test('saves per project, reads back, and checks what it is given', () {
      night.save([_red, _speech], const ['n2'], false);
      final j = jsonDecode(File(p.join(tmp.path, 'night.json')).readAsStringSync()) as Map;
      expect((j['steps'] as List).length, 2);
      final again = NightControl(folder: () => tmp.path, cues: cc).info();
      expect(again.steps, [_red, _speech]);
      expect(again.kiosk, ['n2']);
      expect(again.kioskNext, isFalse);

      expect(() => night.save([_red, _red], const [], true), throwsA(isA<ToolError>()), reason: 'two moments with one id');
      expect(() => night.save(const [NightStep(id: 'n1', name: '')], const [], true), throwsA(isA<ToolError>()));
      expect(() => night.save([_red], const ['n9'], true), throwsA(isA<ToolError>()), reason: 'a kiosk button for a gone moment');
      expect(() => night.save([_red], const ['n1', 'n1'], true), throwsA(isA<ToolError>()));
      expect(
        () => night.save(
          const [
            NightStep(
              id: 'n1',
              name: 'Go',
              action: Hotkey(key: '', does: 'go', list: 'c7'),
            ),
          ],
          const [],
          true,
        ),
        throwsA(isA<ToolError>()),
        reason: 'a GO moment needs a cue list that is there',
      );
    });

    test('changing the current moment leaves the old version and enters the new', () {
      night.save([_red, _dance], const [], true);
      night.go(0);
      pl.sent.clear();
      night.save(
        [
          _red.copyWith(action: _red.action.copyWith(looks: ['WASH'])),
          _dance,
        ],
        const [],
        true,
      );
      final sent = pl.sent.cast<StackCommand>();
      expect([for (final s in sent) '${s.titles.join()} ${s.on}'], ['RED false', 'WASH true']);
      expect(night.info().at, 0);
      pl.sent.clear();
      night.save([_dance], const [], true);
      expect((pl.sent.single as StackCommand).on, false, reason: 'the current moment deleted: it is left');
      expect(night.info().at, -1);
    });

    test('the kiosk shows its moments and presses only those', () {
      night.save([_red, _speech, _dance], const ['n3', 'n1'], true);
      var k = night.kiosk();
      expect(k.buttons.map((b) => b.name), ['Dancing', 'Entrance']);
      expect((k.now, k.next), ('', 'Entrance'));
      night.kioskPress('n3');
      k = night.kiosk();
      expect(k.buttons.map((b) => b.on), [true, false]);
      expect((k.now, k.next), ('Dancing', ''));
      expect(() => night.kioskPress('n2'), throwsA(isA<ToolError>()));
    });

    test('capture makes a moment of the buttons, presets and effects playing', () {
      expect(() => night.capture(DateTime(2026, 12, 7, 21, 5)), throwsA(isA<ToolError>()), reason: 'nothing playing');
      pl.said = {
        'on': [
          {'slot': 'page1_button1'},
        ],
        'playingPresets': [
          {'preset': 'p1'},
        ],
      };
      // no show: titles cannot be named, the presets still are
      final s = night.capture(DateTime(2026, 12, 7, 21, 5));
      expect(s.name, 'Captured 21:05');
      expect(s.id, 'n8');
      expect(s.action.presets.single.preset, 'p1');
      expect(s.action.only, isTrue);
    });
  });

  group('hotkeys and foot pedals', () {
    late Directory tmp;
    late _Player pl;
    late _Safety gig;
    var steps = <bool>[];

    setUp(() {
      tmp = Directory.systemTemp.createTempSync('sx_pedal_');
      pl = _Player();
      gig = _Safety();
      steps = [];
    });
    tearDown(() => tmp.deleteSync(recursive: true));

    test('a pedal key steps the night, and gig safety toggles', () {
      final cc = CueControl(show: () => throw ToolError('no show'), settingsFolder: tmp.path, player: () => pl, safety: () => gig, onNight: steps.add);
      cc.save([], const [
        Hotkey(key: 'pagedown', does: 'nightNext'),
        Hotkey(key: 'pageup', does: 'nightBack'),
        Hotkey(key: 'm', does: 'mcDuck'),
        Hotkey(key: 'enter', does: 'photoLock'),
      ]);
      cc.press('pagedown');
      cc.press('PageUp');
      cc.press('m');
      cc.press('enter');
      expect(steps, [true, false]);
      expect(gig.calls, ['duck null', 'photo null']);
      expect(hotkeyText('pagedown'), 'Page Down');
      expect(hotkeyText('left'), 'Left arrow');
    });

    test('without gig safety the key says so', () {
      final cc = CueControl(show: () => throw ToolError('no show'), settingsFolder: tmp.path, player: () => pl);
      cc.save([], const [Hotkey(key: 'm', does: 'mcDuck')]);
      expect(() => cc.press('m'), throwsA(isA<ToolError>()));
    });
  });

  group('the kiosk link', () {
    late Directory settings;
    late Engine engine;
    late SxClient laptop;

    setUp(() async {
      settings = Directory.systemTemp.createTempSync('sx_kiosk_');
      engine = Engine(
        EngineConfig(port: 0, phonePort: 0, token: 'laptop-secret', settingsDir: settings.path),
        sx: _FakeSx(),
      );
      await engine.start();
      engine.provide<PlayerControl>(_Player());
      laptop = SxClient(Uri.parse('http://127.0.0.1:${engine.port}'), token: 'laptop-secret');
      await laptop.phoneSet(true);
    });
    tearDown(() async {
      laptop.close();
      await engine.stop();
      settings.deleteSync(recursive: true);
    });

    Future<({int status, String body, String cookie})> raw(String method, String path, {Map<String, String> headers = const {}, Object? body}) async {
      final c = HttpClient();
      try {
        final req = await c.openUrl(method, Uri.parse('http://127.0.0.1:${engine.phonePort}$path'));
        headers.forEach(req.headers.set);
        if (body != null) req.write(jsonEncode(body));
        final res = await req.close();
        return (status: res.statusCode, body: await res.transform(utf8.decoder).join(), cookie: res.headers.value('set-cookie') ?? '');
      } finally {
        c.close(force: true);
      }
    }

    test('the kiosk key opens the page and the kiosk calls, and nothing else', () async {
      final link = await laptop.kioskLink();
      expect(link.phoneOn, isTrue);
      expect(link.urls, isNotEmpty);
      final key = Uri.parse(link.urls.first).queryParameters['k']!;
      expect(key, engine.kiosk.key);

      final page = await raw('GET', '/kiosk?k=$key');
      expect(page.status, 200);
      expect(page.body, contains('/api/kiosk/press'));
      expect(page.cookie, startsWith('$kioskCookie=$key'));
      expect((await raw('GET', '/kiosk?k=wrong')).status, 403);

      final cookie = {'cookie': '$kioskCookie=$key'};
      final view = await raw('GET', '/api/kiosk/view', headers: cookie);
      expect(view.status, 200);
      expect(jsonDecode(view.body), containsPair('showNext', true));
      expect((await raw('GET', '/api/kiosk/view')).status, 403, reason: 'no key');
      expect((await raw('GET', '/api/night', headers: cookie)).status, 403, reason: 'the kiosk key reaches the kiosk only');
      expect((await raw('GET', '/api/settings', headers: {kioskHeader: key})).status, 403);
      expect((await raw('POST', '/api/night/next', headers: cookie, body: {})).status, 403);

      final next = await raw('POST', '/api/kiosk/press', headers: cookie, body: {'next': true});
      expect(next.status, 200);
      expect(jsonDecode(next.body), containsPair('now', 'Cocktail'));

      await laptop.kioskNewKey();
      expect((await raw('GET', '/api/kiosk/view', headers: cookie)).status, 403, reason: 'a new link stops the old one');

      engine.phones.setOn(false);
      final fresh = {kioskHeader: engine.kiosk.key};
      expect((await raw('GET', '/api/kiosk/view', headers: fresh)).status, 403, reason: 'phone access off: no kiosk');
    });

    test('a phone cannot edit the night or get the kiosk link', () async {
      final pin = await laptop.phonePin();
      final ph = SxClient(Uri.parse('http://127.0.0.1:${engine.phonePort}'), token: '');
      addTearDown(ph.close);
      final key = await ph.phonePair(pin.pin);
      final paired = SxClient(Uri.parse('http://127.0.0.1:${engine.phonePort}'), token: key);
      addTearDown(paired.close);
      final n = await paired.night();
      expect(n.steps, hasLength(7));
      await paired.nightNext();
      await expectLater(paired.kioskLink(), throwsA(isA<ApiException>().having((e) => e.status, 'status', 403)));
      await expectLater(paired.nightSave(n.steps, kiosk: const [], kioskNext: true, baseRevision: n.revision), throwsA(isA<ApiException>()));
      expect((await laptop.night()).at, 0);
    });
  });
}

/// A player stand-in that keeps what it was sent.
class _Player implements PlayerControl {
  var playing = true;
  var accepts = true;
  final sent = <PlayerCommand>[];
  Map<String, Object?>? said;

  @override
  bool get running => playing;

  @override
  PlayerStatus? get status => said == null ? null : PlayerStatus(said!);

  @override
  bool send(PlayerCommand c) {
    if (!playing || !accepts) return false;
    sent.add(c);
    return true;
  }

  @override
  bool effects(List<FxSlot> slots, [FxRig? rig]) => playing;

  @override
  bool titleOn(String title) => playing;

  @override
  bool titleOff(String title) => playing;

  @override
  bool setBpm(double bpm) => playing;

  @override
  bool sync() => playing;

  @override
  bool tap() => playing;
}
