import 'package:sx_api/sx_api.dart';
import 'package:sx_engine/sx_engine.dart';
import 'package:test/test.dart';

/// 6:30 PM, before an evening gig.
final _env = ShowEnv('/shows/Show', now: () => DateTime(2026, 11, 29, 18, 30));

Json _board(List<(String, String)> buttons) => {
  'pages': [
    {
      'buttons': [
        for (final (t, k) in buttons) {'title': t, 'kind': k},
      ],
    },
  ],
};

PreItem _item(List<PreItem> items, String title) =>
    items.firstWhere((i) => i.title.startsWith(title), orElse: () => throw StateError('no item "$title" in ${items.map((i) => i.title)}'));

void main() {
  test('a laptop ready for the SX Player: all its lines are fine', () {
    final items = playerCheck(
      _env,
      PlayerCheckFacts(
        dmx: const EfkDmxSpec('C:/Program Files/ShowXpress'),
        sxInstalled: true,
        music: const MusicStatus(running: true, bpm: 127.6, device: 'Microphone'),
        buttons: _board([('RED', 'scex'), ('CIRCLE', 'gpj')]),
      ),
      LaptopFacts(updatesPausedUntil: DateTime(2026, 12, 6, 8)),
    );
    expect(items.map((i) => (i.group, i.level, i.title)), [
      ('SX Player', 'ok', 'ShowXpress can take over'),
      ('SX Player', 'ok', 'The SX Player uses the Chauvet interface'),
      ('SX Player', 'ok', '2 buttons ready to play'),
      ('SX Player', 'ok', 'The music detector hears a beat'),
      ('Laptop', 'ok', 'Windows updates are paused'),
    ]);
    expect(_item(items, 'The music detector').detail, '128 BPM from Microphone.');
    expect(_item(items, 'Windows updates').detail, 'Until Dec 6.');
  });

  test('nothing in it is an error, so a night on ShowXpress alone still passes', () {
    final items = playerCheck(
      _env,
      PlayerCheckFacts(
        dmx: const EnttecProSpec('COM4'),
        novaRunning: true,
        music: const MusicStatus(running: true, device: 'Microphone'),
        buttons: _board([('RED', 'scex'), ('GONE', 'missing')]),
      ),
      const LaptopFacts(activeHours: (start: 8, end: 17)),
    );
    expect(items.where((i) => i.level == 'error'), isEmpty);
    expect(_item(items, 'ShowXpress not found').detail, "If the SX Player stops and can't start again, nothing takes over.");
    expect(_item(items, 'Enttec on COM4 not found').level, 'warn');
    expect(_item(items, '1 button has no file').detail, 'GONE');
    expect(_item(items, 'NovaLCT is running').level, 'warn');
    expect(_item(items, 'The music detector hears no beat').level, 'warn');
    final w = _item(items, 'Windows may restart for updates during the gig');
    expect(w.group, 'Laptop');
    expect(w.detail, 'Its active hours are 8:00 to 17:00. Outside them it can restart by itself to finish an update.');
  });

  test('active hours that cover the next hours, also past midnight', () {
    List<PreItem> at(int start, int end) => playerCheck(_env, const PlayerCheckFacts(dmx: FakeDmxSpec()), LaptopFacts(activeHours: (start: start, end: end)));
    expect(_item(at(14, 2), 'Windows won').level, 'ok');
    expect(_item(at(16, 23), 'Windows may restart').level, 'warn', reason: 'ends at 23:00, the gig runs past it');
    // a restart already waiting is the Laptop group's own line, not said twice
    expect(playerCheck(_env, const PlayerCheckFacts(dmx: FakeDmxSpec()), const LaptopFacts(rebootPending: true)).where((i) => i.group == 'Laptop'), isEmpty);
    // not Windows: no laptop facts, no line
    expect(playerCheck(_env, const PlayerCheckFacts(dmx: FakeDmxSpec()), null).where((i) => i.group == 'Laptop'), isEmpty);
  });

  test('each DMX output says what the player plays on', () {
    List<String> out(DmxSpec s, {List<String> ports = const []}) => [
      for (final i in playerCheck(_env, PlayerCheckFacts(dmx: s, serialPorts: ports, sxInstalled: true), null))
        if (i.title.contains('Enttec') || i.title.contains('SX Player s') || i.title.contains('SX Player u')) '${i.level} ${i.title}',
    ];
    expect(out(const EnttecProSpec('COM4'), ports: ['COM3', 'com4']), ['ok The SX Player uses the Enttec on COM4']);
    expect(out(const EnttecProSpec(''), ports: ['COM3']), ['ok The SX Player uses the Enttec']);
    expect(out(const EnttecProSpec('')), ['warn No Enttec found']);
    expect(out(const ArtNetSpec(host: '2.0.0.10', first: 0, count: 1)), ['info The SX Player sends Art-Net to 2.0.0.10']);
    expect(out(const MultiDmxSpec([EfkDmxSpec('x'), ArtNetSpec(host: '2.255.255.255', first: 0, count: 1)])), [
      'ok The SX Player uses the Chauvet interface',
      'info The SX Player sends Art-Net to 2.255.255.255',
    ]);
    expect(out(const SacnSpec()), ['info The SX Player sends sACN to the network (multicast), universe 1']);
    expect(out(const SacnSpec(host: '10.0.0.20')), ['info The SX Player sends sACN to 10.0.0.20']);
  });

  test("buttons that can't be read, many missing files, and a detector that is off", () {
    final none = playerCheck(_env, const PlayerCheckFacts(dmx: FakeDmxSpec(), music: MusicStatus()), null);
    expect(_item(none, "The show's buttons can't be read").level, 'warn');
    expect(_item(none, 'The music detector is off').level, 'info');
    final err = playerCheck(
      _env,
      const PlayerCheckFacts(
        dmx: FakeDmxSpec(),
        music: MusicStatus(error: 'No audio input.'),
      ),
      null,
    );
    expect(_item(err, 'The music detector is not listening').detail, 'No audio input.');
    final many = playerCheck(_env, PlayerCheckFacts(dmx: const FakeDmxSpec(), buttons: _board([for (var i = 1; i <= 7; i++) ('B$i', 'missing')])), null);
    expect(_item(many, '7 buttons have no file').detail, 'B1, B2, B3, B4, B5 and 2 more');
  });
}
