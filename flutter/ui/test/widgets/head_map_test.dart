import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:sx_api/sx_api.dart';
import 'package:sx_studio/theme.dart';
import 'package:sx_studio/widgets/head_map.dart';

void main() {
  const view = SceneView2d(
    heads: [
      SceneView2dHead(id: 'a', name: 'Mover', model: 'M', x: 0, y: 0),
      SceneView2dHead(id: 'b', name: 'Mover #2', model: 'M', x: 900, y: 700),
      SceneView2dHead(id: 'c', name: 'Par', model: 'P'),
    ],
  );
  const heads = [
    HeadMapHead(id: 'a', name: 'Mover', model: 'M', detail: 'DMX 1'),
    HeadMapHead(id: 'b', name: 'Mover #2', model: 'M', detail: 'DMX 20'),
    HeadMapHead(id: 'c', name: 'Par', model: 'P', detail: 'DMX 40'),
  ];

  testWidgets('fits a phone, numbers its heads and lists the ones the 2D view has no place for', (t) async {
    t.view.physicalSize = const Size(380, 900);
    t.view.devicePixelRatio = 1;
    addTearDown(t.view.reset);
    final tapped = <String>[];
    await t.pumpWidget(
      MaterialApp(
        theme: sxTheme(),
        home: Scaffold(
          body: Padding(
            padding: const EdgeInsets.all(20),
            child: Column(
              children: [
                const HeadPickSwitch(),
                HeadMap(view: view, heads: heads, selected: const {'a'}, maxHeight: 240, onTap: (h) => tapped.add(h.id), onBox: (_, _) {}),
              ],
            ),
          ),
        ),
      ),
    );
    expect(t.takeException(), isNull);
    expect(t.getSize(find.byKey(const ValueKey('head-map'))).height, lessThanOrEqualTo(240.5));
    expect(find.text('1'), findsOneWidget);
    expect(find.text('2'), findsOneWidget);
    expect(find.text('Not in the 2D view'), findsOneWidget);
    await t.tap(find.byKey(const ValueKey('head-map-b')));
    await t.tap(find.text('Par · DMX 40'));
    expect(tapped, ['b', 'c']);
  });

  test('a 2D view is only used when it places one of the heads', () {
    expect(HeadMap.usable(null, ['a']), isFalse);
    expect(HeadMap.usable(view, ['c']), isFalse);
    expect(HeadMap.usable(view, ['c', 'b']), isTrue);
  });

  testWidgets('heads hung close together are pulled apart so each can be clicked', (t) async {
    // ShowXpress's 2D view has some heads 13 px apart, and two on one spot.
    const dense = SceneView2d(
      heads: [
        SceneView2dHead(id: 'a', name: 'Mover', model: 'M', x: 463, y: 246),
        SceneView2dHead(id: 'b', name: 'Mover #2', model: 'M', x: 463, y: 259),
        SceneView2dHead(id: 'c', name: 'Mover #3', model: 'M', x: 463, y: 259),
        SceneView2dHead(id: 'd', name: 'Mover #4', model: 'M', x: 80, y: 16),
        SceneView2dHead(id: 'e', name: 'Mover #5', model: 'M', x: 824, y: 560),
      ],
    );
    final ids = ['a', 'b', 'c', 'd', 'e'];
    final tapped = <String>[];
    await t.pumpWidget(
      MaterialApp(
        theme: sxTheme(),
        home: Scaffold(
          body: SizedBox(
            width: 700,
            child: HeadMap(
              view: dense,
              heads: [for (final id in ids) HeadMapHead(id: id, name: id, model: 'M')],
              selected: const {},
              onTap: (h) => tapped.add(h.id),
            ),
          ),
        ),
      ),
    );
    final rects = [for (final id in ids) t.getRect(find.byKey(ValueKey('head-map-$id')))];
    for (var i = 0; i < rects.length; i++) {
      for (var j = i + 1; j < rects.length; j++) {
        expect((rects[i].center - rects[j].center).distance, greaterThanOrEqualTo(rects[i].width), reason: '${ids[i]} and ${ids[j]}');
      }
    }
    for (final id in ids) {
      await t.tap(find.byKey(ValueKey('head-map-$id')));
    }
    expect(tapped, ids);
  });

  test('color wheel slot names find their color', () {
    expect(colorSlotHex('Pastel sky blue'), '80d0ff');
    expect(colorSlotHex('deep_red'), 'ff0000');
    expect(colorSlotHex('open'), 'ffffff');
    expect(colorSlotHex('red_yellow'), 'ff0000');
    expect(colorSlotHex('right_rotate'), isNull);
    expect(colorSlotHex('index'), isNull);
  });
}
