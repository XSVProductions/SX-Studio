import 'dart:io';
import 'dart:math';

import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';
import 'package:sx_engine/src/server/api.dart';
import 'package:sx_engine/src/show/change_history.dart';
import 'package:sx_engine/src/show/show_env.dart';
import 'package:test/test.dart';

void main() {
  late Directory temp, settings;
  late ShowEnv show;
  late DateTime clock;
  final route = ApiRoute('POST', '/api/scene/save', (_) => '', phone: true, queue: const Queueable('Scene'));

  setUp(() {
    temp = Directory.systemTemp.createTempSync('sx_change_history_test_');
    settings = Directory(p.join(temp.path, 'settings'));
    clock = DateTime.utc(2026, 12, 4);
    show = ShowEnv(p.join(temp.path, 'show'), now: () => clock);
    Directory(show.path('scenes')).createSync(recursive: true);
  });
  tearDown(() => temp.deleteSync(recursive: true));

  ShowChangeHistory history({int maxEntries = 200, int maxBytes = 150 * 1000 * 1000}) =>
      ShowChangeHistory(() => show, settings.path, linkedVenue: (_) => false, maxEntries: maxEntries, maxBytes: maxBytes);

  void save(ShowChangeHistory changes, String name, List<int> bytes) {
    clock = clock.add(const Duration(seconds: 1));
    final before = changes.before(route);
    show.file('scenes/$name.scex').writeAsBytesSync(bytes);
    changes.after(route, before);
  }

  List<String> recorded(ShowChangeHistory changes) => changes.list().list('entries', (entry) => entry.strList('files').single);

  List<File> archives() => Directory(p.join(settings.path, 'show-history')).listSync(recursive: true).whereType<File>().toList();

  test('retention by count removes the oldest entry and keeps the newest entries', () {
    final changes = history(maxEntries: 2);
    save(changes, 'one', [1]);
    save(changes, 'two', [2]);
    expect(archives(), hasLength(2));
    save(changes, 'three', [3]);
    expect(archives(), hasLength(2));
    expect(recorded(changes), ['scenes/three.scex', 'scenes/two.scex']);
  });

  test('retention by compressed size deletes only as many old entries as needed', () {
    List<int> payload(int seed) {
      final random = Random(seed);
      return List.generate(4096, (_) => random.nextInt(256));
    }

    const budget = 10000;
    final changes = history(maxBytes: budget);
    save(changes, 'one', payload(1));
    save(changes, 'two', payload(2));
    expect(archives(), hasLength(2));
    save(changes, 'three', payload(3));
    expect(archives().fold(0, (sum, file) => sum + file.lengthSync()), lessThanOrEqualTo(budget));
    expect(recorded(changes), ['scenes/three.scex', 'scenes/two.scex']);
  });

  test('an oversized new entry is kept even if its timestamp sorts first', () {
    final changes = history(maxBytes: 1);
    save(changes, 'one', [1]);
    clock = clock.subtract(const Duration(days: 1));
    save(changes, 'two', [2]);
    expect(archives().single.lengthSync(), greaterThan(1));
    expect(recorded(changes), ['scenes/two.scex']);
  });
}
