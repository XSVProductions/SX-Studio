import 'dart:convert';
import 'dart:io';

import 'package:path/path.dart' as p;
import 'package:sx_engine/src/server/routes/show_file.dart';
import 'package:sx_engine/sx_engine.dart';
import 'package:test/test.dart';

import 'test_show.dart';

/// Every file in [d] but the master show file, relative, as base64.
Map<String, String> _files(Directory d) => {
  for (final f in d.listSync(recursive: true).whereType<File>())
    if (!f.path.endsWith('.sxshow')) p.relative(f.path, from: d.path).replaceAll(r'\', '/'): base64Encode(f.readAsBytesSync()),
};

void main() {
  late Directory show, settings;
  late ShowEnv env;
  var sxOpen = false;
  setUp(() {
    show = makeTestShow();
    settings = Directory.systemTemp.createTempSync('sx_master_settings_');
    sxOpen = false;
    env = ShowEnv(show.path, sxRunning: () => sxOpen);
  });
  tearDown(() {
    show.deleteSync(recursive: true);
    settings.deleteSync(recursive: true);
  });

  File f(String rel) => File(p.join(show.path, rel));
  // a change with a time that is surely new, as a save a moment later has
  void edit(String rel, String from, String to) {
    final x = f(rel);
    x.writeAsStringSync(x.readAsStringSync().replaceFirst(from, to));
    x.setLastModifiedSync(DateTime.now().add(const Duration(seconds: 5)));
  }

  SxShow master() => importSxShow(env, settings: settings.path)..write(sxMasterPath(show.path));

  test('it lives in the show folder, named after it, and holds every file byte for byte', () {
    expect(sxMasterPath(show.path), p.join(show.path, '${p.basename(show.path)}.sxshow'));
    expect(readSxMaster(env), isNull, reason: 'master mode is off without the file');
    final m = master();
    final back = readSxMaster(env)!;
    for (final rel in ['fixtures.ini', 'Live/live.ini', 'scenes/RED.scex']) {
      expect(back.bytesOf(rel), f(rel).readAsBytesSync(), reason: rel);
    }
    expect(back.bytesOf('auto_show.json'), isNull, reason: 'not in this show');
    expect(back.hashes['auto_show.json'], '-');
    expect(jsonEncode(back.toJson()), jsonEncode(m.toJson()));
    expect(sxOutsideChanges(back, env), isEmpty);
  });

  test('read at another folder (from the Mac, through Google Drive), it is that folder\'s', () {
    master();
    final copy = Directory.systemTemp.createTempSync('sx_master_copy_');
    addTearDown(() => copy.deleteSync(recursive: true));
    final there = Directory(p.join(copy.path, p.basename(show.path)))..createSync();
    for (final e in show.listSync(recursive: true).whereType<File>()) {
      File(p.join(there.path, p.relative(e.path, from: show.path)))
        ..parent.createSync(recursive: true)
        ..writeAsBytesSync(e.readAsBytesSync());
    }
    final m = readSxMaster(ShowEnv(there.path))!;
    expect(m.root, there.path);
    expect(sxOutsideChanges(m, ShowEnv(there.path)), isEmpty, reason: 'new times, same bytes: not a change');
  });

  test('changes outside SX Studio: changed, added and gone, and a new time alone is none', () {
    final m = master();
    f('scenes/BLUE.scex').setLastModifiedSync(DateTime.now().add(const Duration(seconds: 9)));
    expect(sxOutsideChanges(m, env), isEmpty);
    edit('scenes/RED.scex', 'value="255"', 'value="7"');
    f('scenes/NEW.scex').writeAsStringSync('<Scene/>');
    f('scenes/BEAT.scex').deleteSync();
    expect(
      [for (final c in sxOutsideChanges(m, env)) '${c.rel} ${c.kind.name}'],
      ['scenes/BEAT.scex gone', 'scenes/NEW.scex added', 'scenes/RED.scex changed'],
    );
  });

  test('a capture takes in what it is told to and keeps the master copy of the rest', () {
    final m = master();
    edit('scenes/RED.scex', 'value="255"', 'value="7"');
    edit('scenes/BLUE.scex', 'value="200"', 'value="8"');
    final c = sxCapture(env, m, take: {'scenes/BLUE.scex'}, settings: settings.path);
    expect(utf8.decode(c.bytesOf('scenes/BLUE.scex')!), contains('value="8"'));
    expect(utf8.decode(c.bytesOf('scenes/RED.scex')!), contains('value="255"'), reason: 'the outside change still waits');
    expect(c.root, show.path);
    expect([for (final x in sxOutsideChanges(c, env)) x.rel], ['scenes/RED.scex']);
    // what plays is the master copy of RED, and BLUE as saved
    expect(jsonEncode(c.files['scenes/red.scex']!.toJson()), jsonEncode(m.files['scenes/red.scex']!.toJson()));
    expect(jsonEncode(c.files['scenes/blue.scex']!.toJson()), isNot(jsonEncode(m.files['scenes/blue.scex']!.toJson())));
    // and a kept file that went is still in the show file
    f('scenes/BEAT.scex').deleteSync();
    final c2 = sxCapture(env, c, take: const {}, settings: settings.path);
    expect(c2.bytesOf('scenes/BEAT.scex'), isNotNull);
    expect(c2.files['scenes/beat.scex']!.scene, isNotNull);
    expect([for (final x in sxOutsideChanges(c2, env)) x.rel], ['scenes/BEAT.scex', 'scenes/RED.scex']);
    // taking everything is the show folder as it is
    expect(sxOutsideChanges(sxCapture(env, c2, settings: settings.path), env), isEmpty);
  });

  test('put back: the master copy over what changed or went, new files kept, refused while ShowXpress is open', () {
    final before = _files(show);
    final m = master();
    edit('scenes/RED.scex', 'value="255"', 'value="7"');
    edit('Live/live.ini', 'name = COLORS', 'name = HUES');
    f('scenes/BEAT.scex').deleteSync();
    f('scenes/NEW.scex').writeAsStringSync('<Scene/>');

    sxOpen = true;
    expect(() => sxPutBack(env, m, settings: settings.path), throwsA(isA<ToolError>()));
    expect(f('scenes/BEAT.scex').existsSync(), isFalse, reason: 'nothing written');
    sxOpen = false;

    final r = sxPutBack(env, m, settings: settings.path);
    expect(r.restored, ['Live/live.ini', 'scenes/BEAT.scex', 'scenes/RED.scex']);
    expect(r.kept, ['scenes/NEW.scex']);
    final now = _files(show)..remove('scenes/NEW.scex');
    expect(now, before, reason: 'byte for byte');
    expect(sxOutsideChanges(r.show, env), isEmpty);
    expect(r.show.files.containsKey('scenes/new.scex'), isTrue);
  });

  group('the save watcher', () {
    late ShowMaster watcher;
    final save = ApiRoute('POST', '/api/scene/save', (_) => null, phone: true);
    final press = ApiRoute('POST', '/api/live/out', (_) => null, phone: true);
    setUp(() => watcher = ShowMaster(() => env, settings: settings.path));

    void run(ApiRoute route, void Function() handler) {
      final token = watcher.before(route);
      handler();
      watcher.after(route, token);
    }

    test('does nothing without the master file', () {
      run(save, () => edit('scenes/RED.scex', 'value="255"', 'value="7"'));
      expect(File(sxMasterPath(show.path)).existsSync(), isFalse);
    });

    test('takes in what a save changed, and only that', () {
      master();
      edit('scenes/BLUE.scex', 'value="200"', 'value="8"'); // in ShowXpress
      run(save, () {
        edit('scenes/RED.scex', 'value="255"', 'value="7"');
        f('scenes/MADE.scex').writeAsStringSync('<Scene/>');
      });
      final m = readSxMaster(env)!;
      expect(utf8.decode(m.bytesOf('scenes/RED.scex')!), contains('value="7"'));
      expect(m.bytesOf('scenes/MADE.scex'), isNotNull);
      expect([for (final c in sxOutsideChanges(m, env)) c.rel], ['scenes/BLUE.scex'], reason: 'the ShowXpress change still waits');
    });

    test('a press or a save that changed nothing leaves the file alone', () {
      master();
      final at = File(sxMasterPath(show.path)).lastModifiedSync();
      final bytes = File(sxMasterPath(show.path)).readAsBytesSync();
      run(press, () => edit('scenes/RED.scex', 'value="255"', 'value="7"'));
      run(save, () {});
      expect(File(sxMasterPath(show.path)).readAsBytesSync(), bytes);
      expect(File(sxMasterPath(show.path)).lastModifiedSync(), at);
    });

    test('a save of the APC40 pages, in the settings folder, is taken in', () {
      File(p.join(settings.path, 'apc40.json')).writeAsStringSync(jsonEncode({'pages': <Object?>[]}));
      master();
      run(save, () {
        File(p.join(settings.path, 'apc40.json'))
          ..writeAsStringSync(
            jsonEncode({
              'pages': [
                {
                  'name': 'Dance Floor',
                  'pads': {'0': 'RED'},
                },
              ],
            }),
          )
          ..setLastModifiedSync(DateTime.now().add(const Duration(seconds: 5)));
      });
      expect(readSxMaster(env)!.rig.apc40!.pages.single.name, 'Dance Floor');
    });
  });
}
