import 'dart:io';

import 'package:path/path.dart' as p;
import 'package:sx_engine/src/tools/mac_preshow.dart';
import 'package:sx_engine/sx_engine.dart';
import 'package:test/test.dart';

void main() {
  late Directory temp;
  late ShowEnv env;
  const output = EfkDmxSpec('');
  setUp(() {
    temp = Directory.systemTemp.createTempSync('sx_mac_pre_');
    env = ShowEnv(p.join(temp.path, 'shows', 'test'));
    File(p.join(temp.path, 'param.ini')).writeAsStringSync('OS2LENABLE = yes\r\nOS2LPORT = 7400\r\n');
  });
  tearDown(() => temp.deleteSync(recursive: true));

  test('checks AC sleep separately from battery sleep, USB products, show disk and the configured beat port', () async {
    final items = await macPreshow(
      env,
      output,
      query: (tool, args) async => switch (p.posix.basename(tool)) {
        'pmset' when args.last == 'batt' => "Now drawing from 'AC Power'\n -InternalBattery-0 (id=1) 83%; charging",
        'pmset' => 'Battery Power:\n sleep 10\nAC Power:\n displaysleep 1\n sleep 0\n',
        'df' => '/dev/disk1 4000000 100000 2097152 50% /Volumes/Show',
        'ioreg' => '"USB Product Name" = "APC mini mk2"\n"USB Product Name" = "D512S"',
        'netstat' => 'Local Address\n tcp4 0 0 *.7350 *.* LISTEN\ntcp4 0 0 127.0.0.1.7400 127.0.0.1.65432 ESTABLISHED',
        _ => null,
      },
    );
    final levels = {for (final item in items) item.title: item.level};
    expect(levels['On AC power'], 'ok');
    expect(levels['Battery 83%'], 'info');
    expect(levels['Idle sleep is off on AC power'], 'ok');
    expect(levels['2.0 GiB free on the show disk'], 'info');
    expect(levels['APC mini detected over USB'], 'ok');
    expect(levels['Chauvet DMX interface detected over USB'], 'ok');
    expect(levels['Beat link port 7400 has a connection'], 'ok');
    expect(levels['Could not confirm APC40 over USB'], 'info');
  });

  test('missing or unrecognized reports never pass or fail', () async {
    for (final response in [null, 'unrecognized']) {
      final items = await macPreshow(env, output, query: (_, _) async => response);
      expect(items, hasLength(8));
      expect(items.every((item) => item.level == 'info' && item.title.startsWith('Could not')), isTrue);
    }
  });

  test('Studio checks its project disk and avoids ShowXpress checks', () async {
    final items = await macPreshow(
      env,
      const EnttecProSpec(),
      project: 'club.sxshow',
      query: (tool, args) async {
        if (tool.endsWith('df')) expect(args.last, 'club.sxshow');
        return switch (args.last) {
          'batt' => "Now drawing from 'Battery Power'\n -InternalBattery-0 15%; discharging",
          'custom' => 'AC Power:\n sleep 15',
          'club.sxshow' => '/dev/disk1 2000000 1999999 1 100% /',
          _ => '"USB Product Name" = "USB Serial Converter"',
        };
      },
    );
    expect(items.where((i) => i.level == 'error').single.title, 'Running on battery');
    expect(items.where((i) => i.level == 'warn'), hasLength(2));
    expect(items.where((i) => i.title.contains('Enttec')).single.level, 'info');
    expect(items.any((i) => i.title.contains('beat link')), isFalse);
  });
}
