import 'dart:convert';
import 'dart:io';

import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';
import 'package:sx_engine/sx_engine.dart';
import 'package:sx_engine/src/server/queue_guard.dart';
import 'package:sx_engine/src/show/workspace_files.dart';
import 'package:test/test.dart';

// Saves queued while ShowXpress is open are kept on disk, so a restart or a
// crash does not lose them, and each still checks the show before it runs.

void main() {
  late Directory tmp;
  late String file;

  setUp(() {
    tmp = Directory(Directory.systemTemp.createTempSync('sx_queue_restart_').resolveSymbolicLinksSync());
    file = p.join(tmp.path, 'queued_saves.json');
  });
  tearDown(() => tmp.deleteSync(recursive: true));

  ApiRoute route(String path, {String? Function(Json body)? guard}) =>
      ApiRoute('POST', path, (req) => const {'ok': true}, phone: true, queue: Queueable('Save $path', guard: guard));

  final speed = route('/api/speed/apply');
  final rig = route('/api/rig/apply');
  final guarded = route('/api/guarded', guard: (body) => body['allowed'] == true ? null : 'Not allowed any more.');
  ApiRoute? find(String path) => {
    for (final r in [speed, rig, guarded]) r.path: r,
  }[path];

  SaveQueue queue({
    bool Function()? sxOpen,
    List<String>? ran,
    Json Function(ApiRoute route)? capture,
    String? Function(ApiRoute route, Json state)? recheck,
    List<String>? reopened,
    Future<Json> Function(ApiRoute route, ApiRequest req)? runSave,
  }) => SaveQueue(
    sxOpen: sxOpen ?? () => false,
    busy: () => false,
    reopenSx: () async {
      reopened?.add('open');
      return const ToolResult(ok: true);
    },
    runSave:
        runSave ??
        (r, req) async {
          ran?.add('${r.path} ${jsonEncode(req.body)} ${jsonEncode(req.query)} ${req.fromPhone}');
          return {'ok': true};
        },
    capture: capture,
    recheck: recheck,
    file: () => file,
  );

  test('Finder files stay out of scene lists and snapshots and cannot invalidate a queued Rig Test save', () {
    final env = ShowEnv(tmp.path);
    final rt = route('/api/rt/apply');
    void add(String path) => env.file(path)
      ..createSync(recursive: true)
      ..writeAsStringSync('<Scene/>');
    add('scenes/RED.scex');
    final check = captureQueuedShow(() => env, rt);
    for (final path in ['fixtures/.DS_Store', 'fixtures/._Light.txt', 'scenes/._RED.scex', 'Editor/Generator/projects/._Spin.gpj']) {
      add(path);
    }
    expect(check(), isNull);
    expect(snapshotWorkspace(env.root).keys, ['scenes/RED.scex']);
    expect(sceneList(env).scenes.single.file, 'RED.scex');
    add('scenes/BLUE.scex');
    expect(check(), isNotNull);
  });

  test('queued saves come back after a restart and run once', () async {
    final first = queue();
    first.add(
      speed,
      {
        'changes': [1, 2],
      },
      query: {'tab': 'speed'},
      fromPhone: true,
    );
    first.add(rig, {'changes': <Object?>[]});
    expect(File(file).existsSync(), isTrue);

    final ran = <String>[];
    final second = queue(ran: ran);
    expect(second.restore(find), 2);
    expect([for (final i in second.info()['items'] as List) (i as Map)['label']], ['Save /api/speed/apply', 'Save /api/rig/apply']);

    await second.run(reopen: false);
    expect(ran, ['/api/speed/apply {"changes":[1,2]} {"tab":"speed"} true', '/api/rig/apply {"changes":[]} {} false']);
    expect(File(file).existsSync(), isFalse, reason: 'nothing waits, so nothing is kept');
    expect(queue().restore(find), 0);
  });

  test('a cancelled save is gone after a restart too', () {
    final first = queue();
    first.add(speed, {'a': 1});
    first.add(rig, {'b': 2});
    first.cancel('/api/speed/apply');
    final second = queue();
    expect(second.restore(find), 1);
    first.cancel('*');
    expect(File(file).existsSync(), isFalse);
  });

  test('a restored save still checks the show it was queued for', () async {
    var hash = 'one';
    Json capture(ApiRoute r) => {'hash': hash};
    String? recheck(ApiRoute r, Json state) => state['hash'] == hash ? null : 'The show files changed while this save was waiting.';

    queue(capture: capture, recheck: recheck).add(speed, {'a': 1});
    final ran = <String>[];
    final same = queue(ran: ran, capture: capture, recheck: recheck);
    same.restore(find);
    await same.run(reopen: false);
    expect(ran, hasLength(1));

    queue(capture: capture, recheck: recheck).add(speed, {'a': 2});
    hash = 'two';
    final changed = queue(ran: ran, capture: capture, recheck: recheck);
    changed.restore(find);
    await changed.run(reopen: false);
    expect(ran, hasLength(1), reason: 'the show changed, so the save did not run');
    final results = (changed.done!['results'] as List).cast<Map>();
    expect(results.single['ok'], isFalse);
    expect(results.single['error'], contains('changed'));
  });

  test('a restored save without its show capture is refused', () async {
    File(file).writeAsStringSync(
      jsonEncode({
        'version': 1,
        'items': [
          {'key': '/api/speed/apply', 'label': 'Speed', 'path': '/api/speed/apply', 'body': {}},
        ],
      }),
    );
    final ran = <String>[];
    final q = queue(ran: ran, capture: (r) => {}, recheck: (r, s) => null);
    expect(q.restore(find), 1);
    await q.run(reopen: false);
    expect(ran, isEmpty);
    expect(((q.done!['results'] as List).single as Map)['error'], contains('could not be checked'));
  });

  test("a route's own guard is checked from the body after a restart", () async {
    queue().add(guarded, {'allowed': false});
    final ran = <String>[];
    final q = queue(ran: ran, capture: (r) => fail('a guarded route needs no capture'), recheck: (r, s) => fail('nor a recheck'));
    q.restore(find);
    await q.run(reopen: false);
    expect(ran, isEmpty);
    expect(((q.done!['results'] as List).single as Map)['error'], 'Not allowed any more.');
  });

  test('a failed part of a restored import stops the rest of it', () async {
    final batch = Object();
    final first = queue();
    first.add(speed, {'a': 1}, batch: batch);
    first.add(rig, {'b': 2}, batch: batch);
    final ran = <String>[];
    final q = queue(
      runSave: (r, req) async {
        ran.add(r.path);
        return {'ok': false, 'error': 'broken'};
      },
    );
    q.restore(find);
    await q.run(reopen: false);
    expect(ran, ['/api/speed/apply']);
    expect(((q.done!['results'] as List).last as Map)['error'], contains('earlier part of this import failed'));
  });

  test('a save is off the disk before it runs, so a crash mid-write does not replay it', () async {
    final first = queue();
    first.add(speed, {'a': 1});
    first.add(rig, {'b': 2});
    final kept = <List<Object?>>[];
    final q = queue(
      runSave: (r, req) async {
        final raw = File(file).existsSync() ? jsonDecode(File(file).readAsStringSync()) as Map : const {'items': <Object?>[]};
        kept.add([for (final i in raw['items'] as List) (i as Map)['path']]);
        return {'ok': true};
      },
    );
    q.restore(find);
    await q.run(reopen: false);
    expect(kept, [
      ['/api/rig/apply'],
      <Object?>[],
    ]);
  });

  test('restored saves do not open ShowXpress unless it was open in this session', () async {
    queue().add(speed, {'a': 1});
    final reopened = <String>[];
    final q = queue(reopened: reopened);
    q.restore(find);
    for (var i = 0; i < 5; i++) {
      await q.step();
    }
    expect(q.isEmpty, isTrue);
    expect(reopened, isEmpty);

    var open = true;
    final live = queue(reopened: reopened, sxOpen: () => open);
    live.add(speed, {'a': 2});
    await live.step();
    open = false;
    for (var i = 0; i < 5; i++) {
      await live.step();
    }
    expect(reopened, ['open']);
  });

  test('a gone route or a damaged file is skipped, and a newer save replaces a restored one', () {
    File(file).writeAsStringSync(
      jsonEncode({
        'version': 1,
        'items': [
          {
            'key': '/api/speed/apply',
            'label': 'Old speed',
            'path': '/api/speed/apply',
            'body': {'old': true},
          },
          {'key': '/api/gone', 'label': 'Gone', 'path': '/api/gone', 'body': {}},
          {'key': '/api/rig/apply', 'label': 'Rig', 'path': '/api/rig/apply', 'body': {}},
        ],
      }),
    );
    final q = queue();
    expect(q.restore(find), 2);
    expect([for (final i in q.info()['items'] as List) (i as Map)['label']], ['Old speed', 'Rig']);
    final again = q.add(speed, {'new': true});
    expect(again['replaced'], isTrue);
    expect([for (final i in q.info()['items'] as List) (i as Map)['label']], ['Rig', 'Save /api/speed/apply']);
    expect(queue().restore(find), 2, reason: 'the file follows the queue');

    File(file).writeAsStringSync('{not json');
    expect(queue().restore(find), 0);
  });

  test('the show capture survives being written to disk', () {
    final show = Directory(p.join(tmp.path, 'show'))..createSync();
    File(p.join(show.path, 'flip_state.json')).writeAsStringSync('{}');
    ShowEnv env() => ShowEnv(show.path);
    final state = jsonDecode(jsonEncode(queuedShowState(env, speed))) as Json;
    expect(checkQueuedShow(env, speed, state), isNull);
    File(p.join(show.path, 'flip_state.json')).writeAsStringSync('{"x":1}');
    expect(checkQueuedShow(env, speed, state), contains('changed while this save was waiting'));
    final other = Directory(p.join(tmp.path, 'other'))..createSync();
    expect(checkQueuedShow(() => ShowEnv(other.path), speed, state), contains('active show changed'));
  });
}
