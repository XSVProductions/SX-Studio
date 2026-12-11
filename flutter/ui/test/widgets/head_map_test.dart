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
}
