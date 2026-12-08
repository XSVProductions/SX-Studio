import 'package:flutter_test/flutter_test.dart';
import 'package:sx_studio/screens/remote/remote_row.dart';

import '../rig/harness.dart';

void main() {
  testWidgets('in an SX Studio project the check scenes play on the SX Player, even without an interface', (tester) async {
    final e = FakeEngine({});
    e.answers['/api/lab/title'] = (body) {
      e.posts.add((path: '/api/lab/title', body: body));
      return body['on'] == false ? {'ok': true} : {'ok': true, 'started': true, 'noDmx': true};
    };
    final app = await pumpScreen(
      tester,
      e,
      'aim',
      (_) => const PlayerSets(
        sets: [
          RemoteSet('DF CHECK 140 + 251', ['DF CHECK 140', 'DF CHECK 251']),
        ],
      ),
    );
    await tap(tester, find.text('Play DF CHECK 140 + 251'));
    expect(e.posts.map((p) => p.body['title']), ['DF CHECK 140', 'DF CHECK 251']);
    expect(find.textContaining('Started the SX Player. Playing DF CHECK 140 + 251.'), findsOneWidget);
    expect(find.textContaining('No DMX interface is plugged in, so it plays to the 3D View only.'), findsOneWidget);

    e.posts.clear();
    await tap(tester, find.text('Stop'));
    expect(e.posts.map((p) => (p.body['title'], p.body['on'])), [('DF CHECK 140', false), ('DF CHECK 251', false)]);
    expect(find.text('Stopped.'), findsOneWidget);

    e.answers['/api/lab/title'] = (_) => {'ok': false, 'error': "RIG ID is not on the show's pages. Install it first."};
    await tap(tester, find.text('Play DF CHECK 140 + 251'));
    expect(find.text("RIG ID is not on the show's pages. Install it first."), findsOneWidget);
    await finish(tester, app);
  });
}
