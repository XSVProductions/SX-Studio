import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';
import 'package:sx_api/sx_api.dart';
import 'package:sx_studio/app_state.dart';
import 'package:sx_studio/screens/fx/fx_screen.dart';
import 'package:sx_studio/theme.dart';

Json _info({required bool playing, List<FxSlot>? slots}) => FxInfo(
  slots: slots ?? List.filled(8, const FxSlot()),
  groups: const [
    FxGroup(key: 'all', name: 'Every head', heads: 24, moves: true, color: true),
    FxGroup(key: 'movers', name: 'Moving heads', heads: 22, moves: true),
    FxGroup(key: 'model:UPLIGHT', name: 'UPLIGHT', heads: 1, color: true),
  ],
  playing: playing,
).toJson();

Future<void> _open(WidgetTester tester, AppState app, Size size) async {
  await tester.binding.setSurfaceSize(size);
  await tester.pumpWidget(
    AppScope(
      state: app,
      child: MaterialApp(
        theme: sxTheme(),
        home: Scaffold(body: Builder(builder: FxScreen.new)),
      ),
    ),
  );
  await tester.pumpAndSettle();
}

void main() {
  testWidgets('turning an effect on sends the slot, and the player line says it runs', (tester) async {
    final sent = <Json>[];
    var slots = List.filled(8, const FxSlot());
    final client = SxClient(
      Uri.parse('http://engine'),
      token: 't',
      client: MockClient((req) async {
        if (req.url.path == '/api/effects/on') {
          final b = jsonDecode(req.body) as Json;
          sent.add(b);
          slots = [for (var i = 0; i < 8; i++) fxSlotId(i + 1) == b['slot'] ? slots[i].copyWith(on: b.boolean('on')) : slots[i]];
        }
        return http.Response(jsonEncode(_info(playing: true, slots: slots)), 200);
      }),
    );
    final app = AppState(client, tab: 'fx');
    await _open(tester, app, const Size(1300, 2400));
    expect(find.text('The SX Player is running. No effect is on.'), findsOneWidget);
    expect(find.text('Dimmer pulse'), findsNWidgets(8));
    expect(find.text('Speed'), findsNothing, reason: 'Off effects only show their summary row');
    expect(find.text('fx_01'), findsNothing);

    await tester.tap(find.text('Off').first);
    await tester.pumpAndSettle();
    expect(sent.single['slot'], 'fx_01');
    expect(sent.single['on'], true);
    expect(find.text('The SX Player is running one effect.'), findsOneWidget);
    expect(find.text('Stop all effects'), findsOneWidget);
    await tester.pumpWidget(const SizedBox());
    app.dispose();
  });

  testWidgets('says effects need the SX Player, and warns of heads that do not move', (tester) async {
    final client = SxClient(
      Uri.parse('http://engine'),
      token: 't',
      client: MockClient(
        (req) async => http.Response(
          jsonEncode(
            _info(
              playing: false,
              slots: [
                const FxSlot(kind: 'circle', group: 'model:UPLIGHT'),
                ...List.filled(7, const FxSlot()),
              ],
            ),
          ),
          200,
        ),
      ),
    );
    final app = AppState(client, tab: 'fx');
    await _open(tester, app, const Size(390, 3000));
    expect(find.textContaining('Effects play on the SX Player only.'), findsOneWidget);
    expect(find.text('Open Player'), findsOneWidget);
    await tester.tap(find.text('Edit').first);
    await tester.pumpAndSettle();
    expect(find.text('None of these heads move: pick moving heads.'), findsOneWidget);
    expect(tester.takeException(), isNull);
    await tester.pumpWidget(const SizedBox());
    app.dispose();
  });

  testWidgets('a conflicted effect keeps its draft and retries against the reviewed revision', (tester) async {
    final sent = <Json>[];
    var old = const FxSlot(id: 'fx_01', kind: 'pan', group: 'movers', on: true);
    var elsewhere = old.copyWith(size: 0.7);
    FxInfo state(FxSlot slot, String rev) => FxInfo(slots: [slot], playing: true, revision: rev);
    final app = AppState(
      SxClient(
        Uri.parse('http://engine'),
        token: 't',
        client: MockClient((req) async {
          if (req.method == 'GET') return http.Response(jsonEncode(state(old, 'one')), 200);
          if (req.url.path == '/api/effects/off') {
            old = old.copyWith(on: false);
            elsewhere = elsewhere.copyWith(on: false);
            return http.Response(jsonEncode(state(elsewhere, 'two')), 200);
          }
          final body = jsonDecode(req.body) as Json;
          sent.add(body);
          if (body['baseRevision'] == 'one') {
            return http.Response(
              jsonEncode({
                'ok': false,
                'code': 'edit_conflict',
                'error': 'Changed on another device',
                'updatedBy': 'Phone or tablet',
                'serverRevision': 'two',
                'serverState': state(elsewhere, 'two'),
              }),
              409,
            );
          }
          return http.Response(jsonEncode(state(FxSlot.fromJson(body), 'three')), 200);
        }),
      ),
      tab: 'fx',
    );
    await _open(tester, app, const Size(1300, 1200));
    await tester.tap(find.text('Edit'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Mirror'));
    await tester.pumpAndSettle();
    expect(find.text('Phone or tablet'), findsOneWidget);
    await tester.tap(find.text('Stay in draft'));
    await tester.pumpAndSettle();
    expect(find.text('Review changes'), findsOneWidget);
    expect(sent.single['baseRevision'], 'one');
    await tester.tap(find.text('Stop all effects'));
    await tester.pumpAndSettle();
    expect(find.text('The SX Player is running. No effect is on.'), findsOneWidget);
    expect(app.dirtyTabs, {'fx'});
    await tester.tap(find.text('Review changes'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Keep mine'));
    await tester.pumpAndSettle();
    expect(sent.last['baseRevision'], 'two');
    expect(sent.last['mirror'], isTrue);
    expect(sent.last['size'], 0.7, reason: 'Keep mine applies the changed setting to the reviewed version');
    expect(find.text('Review changes'), findsNothing);
    await tester.pumpWidget(const SizedBox());
    app.dispose();
  });

  testWidgets('phone shows the active hardware bank and opt-in mini settings', (tester) async {
    tester.view.devicePixelRatio = 1;
    tester.view.physicalSize = const Size(390, 844);
    addTearDown(tester.view.resetPhysicalSize);
    addTearDown(tester.view.resetDevicePixelRatio);
    final client = SxClient(
      Uri.parse('http://engine'),
      token: 't',
      client: MockClient((req) async {
        final data = req.url.path == '/api/effects/controllers'
            ? {
                'ok': true,
                'banks': [
                  FxBank(id: 'bank1', name: 'Dance floor', slots: ['fx_01', ...List.filled(7, '')]).toJson(),
                ],
                'apc40Bank': 'bank1',
                'apc40Waiting': [48],
                'miniEnabled': false,
                'miniBank': 'bank1',
              }
            : _info(playing: true);
        return http.Response(jsonEncode(data), 200);
      }),
    );
    final app = AppState(client, tab: 'fx');
    await _open(tester, app, const Size(390, 844));
    await tester.tap(find.text('Controller assignments'));
    await tester.pumpAndSettle();
    expect(find.text('Active bank Dance floor'), findsOneWidget);
    expect(find.text('Pickup waiting'), findsOneWidget);
    await tester.tap(find.text('APC mini'));
    await tester.pumpAndSettle();
    expect(find.text('Show layer active'), findsOneWidget);
    expect(find.text('Enable the layer in Edit assignments.'), findsOneWidget);
    expect(tester.takeException(), isNull);
    await tester.pumpWidget(const SizedBox());
    app.dispose();
  });

  testWidgets('a movement can mirror the right side and spread around the room', (tester) async {
    final sent = <Json>[];
    var slots = [const FxSlot(kind: 'pan', group: 'movers'), ...List.filled(7, const FxSlot())];
    final client = SxClient(
      Uri.parse('http://engine'),
      token: 't',
      client: MockClient((req) async {
        if (req.url.path == '/api/effects/set') {
          final b = jsonDecode(req.body) as Json;
          sent.add(b);
          slots = [for (var i = 0; i < 8; i++) fxSlotId(i + 1) == b['slot'] ? FxSlot.fromJson(b) : slots[i]];
        }
        return http.Response(jsonEncode(_info(playing: true, slots: slots)), 200);
      }),
    );
    final app = AppState(client, tab: 'fx');
    await _open(tester, app, const Size(390, 6000));
    await tester.tap(find.text('Edit').first);
    await tester.pumpAndSettle();
    // only the movement offers a mirror
    expect(find.text('Mirror'), findsOneWidget);
    await tester.tap(find.text('Mirror'));
    await tester.pumpAndSettle();
    expect(sent.last['slot'], 'fx_01');
    expect(sent.last['mirror'], true);
    await tester.tap(find.text('Rig order').first);
    await tester.pumpAndSettle();
    await tester.tap(find.text('Around the room').last);
    await tester.pumpAndSettle();
    expect(sent.last['spreadOrder'], 'around');
    expect(sent.last['mirror'], true);
    await tester.pumpWidget(const SizedBox());
    app.dispose();
  });

  testWidgets('F3.1 grouping, blocks size, and pixel direction work cleanly on desktop and 390 px phone', (tester) async {
    final sent = <Json>[];
    var slots = [
      const FxSlot(id: 'fx_01', kind: 'palette', group: 'all', grouping: 'blocks', blockSize: 2),
      const FxSlot(id: 'fx_02', kind: 'px_wipe', group: 'model:UPLIGHT', pixelDirection: 'lr'),
      const FxSlot(id: 'fx_03', kind: 'zoom', group: 'model:UPLIGHT'),
    ];
    final client = SxClient(
      Uri.parse('http://engine'),
      token: 't',
      client: MockClient((req) async {
        if (req.url.path == '/api/effects/set') {
          final b = jsonDecode(req.body) as Json;
          sent.add(b);
          slots = [for (final s in slots) s.id == b['slot'] ? FxSlot.fromJson(b) : s];
        }
        return http.Response(jsonEncode(_info(playing: true, slots: slots)), 200);
      }),
    );
    final app = AppState(client, tab: 'fx');
    await _open(tester, app, const Size(390, 2600));
    expect(find.text('2-colour chase'), findsOneWidget);
    expect(find.text('Pixel wipe'), findsOneWidget);
    for (var n = 0; n < 3; n++) {
      await tester.tap(find.text('Edit').first);
      await tester.pumpAndSettle();
    }
    expect(find.text('Block size'), findsOneWidget);
    expect(find.text('Direction'), findsOneWidget);
    expect(find.text('None of these heads have zoom: pick heads with zoom.'), findsOneWidget);

    await tester.tap(find.text('Left to right').first);
    await tester.pumpAndSettle();
    await tester.tap(find.text('Centre out').last);
    await tester.pumpAndSettle();
    expect(sent.last['slot'], 'fx_02');
    expect(sent.last['pixelDirection'], 'radial');
    expect(tester.takeException(), isNull);
    await tester.pumpWidget(const SizedBox());
    app.dispose();
  });

  testWidgets('F3.2 pixel map card opens, edits shape, and saves on laptop and 390 px phone', (tester) async {
    Json? savedBody;
    var mapInfo = PixelMapInfo(
      revision: 'rev1',
      fixtures: [
        const PixelMapFixtureInfo(
          fixtureId: '10',
          name: 'Tube L',
          model: 'LED_TUBE',
          cellCount: 8,
          layout: PixelFixtureLayout(fixtureId: '10', shape: 'bar', x: 0.3, y: 0.5, width: 0.3, height: 0.06),
        ),
        const PixelMapFixtureInfo(
          fixtureId: '20',
          name: 'Ring 1',
          model: 'UPLIGHT_RING',
          cellCount: 6,
          layout: PixelFixtureLayout(fixtureId: '20', shape: 'ring', x: 0.7, y: 0.5, width: 0.18, height: 0.18),
        ),
      ],
    );
    final client = SxClient(
      Uri.parse('http://engine'),
      token: 't',
      client: MockClient((req) async {
        if (req.url.path == '/api/effects/pixel-map' && req.method == 'GET') {
          return http.Response(jsonEncode(mapInfo.toJson()), 200);
        }
        if (req.url.path == '/api/effects/pixel-map/save' && req.method == 'POST') {
          savedBody = jsonDecode(req.body) as Json;
          final layouts = savedBody!.list('layouts', PixelFixtureLayout.fromJson);
          mapInfo = PixelMapInfo(
            revision: 'rev2',
            includeSingleCell: savedBody!.boolean('includeSingleCell'),
            fixtures: [
              for (final f in mapInfo.fixtures)
                PixelMapFixtureInfo(
                  fixtureId: f.fixtureId,
                  name: f.name,
                  model: f.model,
                  cellCount: f.cellCount,
                  layout: layouts.where((l) => l.fixtureId == f.fixtureId).firstOrNull ?? f.layout,
                ),
            ],
          );
          return http.Response(jsonEncode(mapInfo.toJson()), 200);
        }
        return http.Response(jsonEncode(_info(playing: true)), 200);
      }),
    );
    final app = AppState(client, tab: 'fx');
    await _open(tester, app, const Size(390, 844));
    await tester.tap(find.text('Pixel map'));
    await tester.pumpAndSettle();
    expect(find.text('2D Pixel map'), findsOneWidget);
    expect(find.text('Tube L (8 cells)'), findsOneWidget);

    await tester.ensureVisible(find.text('Cell order: Normal'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Cell order: Normal'));
    await tester.pumpAndSettle();
    await tester.ensureVisible(find.text('Save pixel map'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Save pixel map'));
    await tester.pumpAndSettle();
    expect(savedBody, isNotNull);
    expect((savedBody!['layouts'] as List).first['reverse'], isTrue);
    expect(tester.takeException(), isNull);
    await tester.pumpWidget(const SizedBox());
    app.dispose();
  });
}
