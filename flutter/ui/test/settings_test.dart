import 'dart:convert';

import 'package:flutter/gestures.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'package:sx_api/sx_api.dart';
import 'package:sx_studio/app_state.dart';
import 'package:sx_studio/screens/pair/pair_screen.dart';
import 'package:sx_studio/screens/rig/control_help.dart';
import 'package:sx_studio/screens/rig/hover.dart';
import 'package:sx_studio/screens/settings/settings_screen.dart';
import 'package:sx_studio/screens/settings/settings_model.dart';
import 'package:sx_studio/tabs.dart';
import 'package:sx_studio/theme.dart';

/// A pretend engine: answers each route, and keeps every POST body.
class _Engine {
  _Engine({
    this.phone = false,
    this.dmx = const DmxOutputSettings(),
    this.adapters = const [],
    this.dmxWarning = '',
    this.workspace,
    this.studioDevices = const StudioDevices(),
    this.midiInputs = const ['APC mini mk2'],
    this.midiOutputs = const ['APC mini mk2'],
    this.canMidi = true,
    this.playerRunning = false,
  });

  final bool phone;
  DmxOutputSettings dmx;
  final List<NetworkAdapter> adapters;
  final String dmxWarning;
  final WorkspaceInfo? workspace;
  StudioDevices studioDevices;
  final List<String> midiInputs;
  final List<String> midiOutputs;
  final bool canMidi;
  final bool playerRunning;
  var settings = const SxSettings().toJson();
  var pin = '';
  final gets = <String>[];
  final posts = <String, List<Json>>{};

  SxClient client() => SxClient(Uri.parse('http://laptop'), token: 't', client: MockClient(_answer));

  Future<http.Response> _answer(http.Request r) async {
    Json body = r.method == 'POST' && r.body.isNotEmpty ? (jsonDecode(r.body) as Map).cast<String, Object?>() : {};
    if (r.method == 'GET') gets.add(r.url.path);
    if (r.method == 'POST') posts.putIfAbsent(r.url.path, () => []).add(body);
    Json phoneInfo() => PhoneInfo(
      on: true,
      port: 47322,
      running: true,
      local: 'laptop.local',
      addrs: const [LanAddress(ip: '192.168.1.20', name: 'Wi-Fi', wifi: true)],
      pin: pin,
      pinLeft: pin.isEmpty ? 0 : 600,
    ).toJson();
    final Object answer = switch (r.url.path) {
      '/api/sx' => {
        'ok': true,
        'open': false,
        'q': {'items': <Object>[], 'reopen': true},
        if (workspace != null) 'workspace': workspace!.toJson(),
      },
      '/api/settings' => {'ok': true, 'settings': settings, 'ver': '2.0.0', 'phone': phone},
      '/api/settings/set' => () {
        settings = {...settings, ...body};
        return {'ok': true, 'settings': settings};
      }(),
      '/api/update' => const UpdateInfo(ok: true, current: '2.0.0', latest: '2.1.0', newer: true, asset: 'https://github.com/x/setup.exe').toJson(),
      '/api/update/install' => {'ok': false, 'error': 'Download failed: no network', 'out': ''},
      '/api/gdrive' => const DriveInfo(show: '/shows/Awaaz Lightshow', here: true, found: false, target: '').toJson(),
      '/api/compare' => {'ok': true, 'buttons': <Object>[], 'results': <Object>[]},
      '/api/phone' => phoneInfo(),
      '/api/dmx-output' => DmxOutputInfo(settings: dmx, ports: const ['COM3'], adapters: adapters, warning: dmxWarning, busy: false, test: false).toJson(),
      '/api/dmx-output/save' => () {
        dmx = DmxOutputSettings.fromJson((body['settings'] as Map).cast<String, Object?>());
        return DmxOutputInfo(
          settings: dmx,
          ports: const ['COM3'],
          adapters: adapters,
          warning: dmxWarning,
          busy: false,
          test: false,
          message: 'Saved.',
        ).toJson();
      }(),
      '/api/studio/devices' => StudioDevicesInfo(
        settings: studioDevices,
        midiInputs: midiInputs,
        midiOutputs: midiOutputs,
        canMidi: canMidi,
        playerRunning: playerRunning,
      ).toJson(),
      '/api/studio/devices/save' => () {
        studioDevices = StudioDevices.fromJson((body['settings'] as Map).cast<String, Object?>());
        return StudioDevicesInfo(
          settings: studioDevices,
          midiInputs: midiInputs,
          midiOutputs: midiOutputs,
          canMidi: canMidi,
          playerRunning: playerRunning,
          message: playerRunning ? 'Saved. Changes apply the next time the SX Player starts.' : 'Saved for this project.',
        ).toJson();
      }(),
      '/api/phone/pin' => () {
        pin = '482913';
        return phoneInfo();
      }(),
      _ => {'ok': false, 'error': 'not in this test'},
    };
    return http.Response(jsonEncode(answer), 200, headers: {'content-type': 'application/json'});
  }
}

Future<AppState> _pump(WidgetTester tester, _Engine engine, {double width = 1200, Widget? probe}) async {
  tester.view.physicalSize = Size(width, 3200);
  tester.view.devicePixelRatio = 1;
  addTearDown(tester.view.reset);
  final app = AppState(engine.client(), tab: 'settings');
  _apps.add(app);
  await tester.pumpWidget(
    AppScope(
      state: app,
      child: MaterialApp(
        theme: sxTheme(),
        builder: (context, child) => ValueListenableBuilder(
          valueListenable: app.showTooltips,
          builder: (context, show, child) => TooltipVisibility(visible: show, child: child!),
          child: child,
        ),
        home: Scaffold(
          body: Stack(
            children: [
              const SettingsScreen(),
              if (probe != null) Positioned(top: 0, right: 0, child: probe),
            ],
          ),
        ),
      ),
    ),
  );
  await tester.pumpAndSettle();
  return app;
}

/// A Settings test. The screen and the app state come down at the end, so
/// their poll timers stop before the test checks for timers left running.
void _test(String name, Future<void> Function(WidgetTester tester) body) => testWidgets(name, (tester) async {
  await body(tester);
  await tester.pumpWidget(const SizedBox());
  _apps.removeLast().dispose();
});

final _apps = <AppState>[];

void main() {
  _test('Show tooltips controls hover and touch and keeps help and the saved choice', (t) async {
    SharedPreferences.setMockInitialValues({});
    const hint = 'A test explanation.';
    final app = await _pump(
      t,
      _Engine(),
      probe: const Row(
        children: [
          HoverTip(message: hint, child: Text('Test control')),
          ControlHelp('Test help', [ControlTip('Test control', hint)], key: ValueKey('test-help')),
        ],
      ),
    );
    final probe = find.text('Test control');
    final mouse = await t.createGesture(kind: PointerDeviceKind.mouse);
    await mouse.addPointer(location: Offset.zero);
    addTearDown(mouse.removePointer);
    await mouse.moveTo(t.getCenter(probe));
    await t.pump(const Duration(milliseconds: 400));
    expect(find.text(hint), findsOneWidget);

    await t.tap(find.text('Show tooltips'));
    await t.pumpAndSettle();
    expect(app.showTooltips.value, isFalse);
    expect(find.text(hint), findsNothing);
    await mouse.moveTo(Offset.zero);
    await mouse.moveTo(t.getCenter(probe));
    await t.pump(const Duration(milliseconds: 400));
    final finger = await t.startGesture(t.getCenter(probe));
    await t.pump(const Duration(milliseconds: 600));
    expect(find.text(hint), findsNothing);
    await finger.up();

    await t.tap(find.byKey(const ValueKey('test-help')));
    await t.pumpAndSettle();
    expect(find.text(hint), findsOneWidget);
    await t.tap(find.text('Got it'));
    await t.pumpAndSettle();

    final reopened = AppState(_Engine().client());
    try {
      await t.pump();
      expect(reopened.showTooltips.value, isFalse);
    } finally {
      reopened.dispose();
    }
    await t.tap(find.text('Show tooltips'));
    await t.pumpAndSettle();
    final held = await t.startGesture(t.getCenter(probe));
    await t.pump(const Duration(milliseconds: 600));
    expect(find.text(hint), findsOneWidget);
    await held.up();
  });

  _test('the laptop sees every section, a phone only the shared ones', (tester) async {
    await _pump(tester, _Engine());
    for (final t in ['Tabs', 'Google Drive', 'Phone & iPad', 'ShowXpress', 'DMX output', 'Updates']) {
      if (find.text(t).evaluate().isEmpty) {
        await tester.scrollUntilVisible(find.text(t), 250, scrollable: find.byType(Scrollable).first);
      }
      expect(find.text(t), findsOneWidget, reason: t);
    }
  });

  _test('on a phone the laptop-only sections are gone', (tester) async {
    await _pump(tester, _Engine(phone: true), width: 380);
    expect(find.text('Tabs'), findsOneWidget);
    expect(find.text('Google Drive'), findsOneWidget);
    expect(find.text('Phone & iPad'), findsNothing);
    expect(find.text('Updates'), findsNothing);
    expect(find.text('DMX output'), findsNothing);
    expect(tester.takeException(), isNull);
  });

  _test('an update asks first, then says why it failed', (tester) async {
    final engine = _Engine();
    await _pump(tester, engine);
    await tester.scrollUntilVisible(find.text('Check now'), 250, scrollable: find.byType(Scrollable).first);
    await tester.pump();
    await tester.tap(find.text('Check now'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Update to 2.1.0'));
    await tester.pumpAndSettle();
    expect(find.textContaining('SX Studio closes and opens again by itself'), findsOneWidget);
    expect(engine.posts['/api/update/install'], isNull);
    await tester.tap(find.text('Update'));
    await tester.pumpAndSettle();
    expect(engine.posts['/api/update/install'], hasLength(1));
    expect(find.text('Download failed: no network'), findsOneWidget);
    expect(find.text('Downloading the update...'), findsNothing);
  });

  _test('unticking a tab hides it everywhere', (tester) async {
    final engine = _Engine();
    final app = await _pump(tester, engine);
    final rig = find.byKey(const ValueKey('tab-name-rig'));
    await tester.scrollUntilVisible(rig, 150, scrollable: find.byType(Scrollable).first);
    final row = find.ancestor(of: rig, matching: find.byType(Row)).first;
    await tester.tap(find.descendant(of: row, matching: find.byType(Checkbox)));
    await tester.pumpAndSettle();
    expect(engine.posts['/api/settings/set']!.last['tabHidden'], ['rig']);
    expect(SettingsModel.of(app).visible().map((t) => t.id), isNot(contains('rig')));
  });

  _test('a tab moves inside its menu only', (tester) async {
    final engine = _Engine();
    await _pump(tester, engine);
    // the first tab can't go up, and the last of a menu can't go down
    final rigTest = find.byKey(const ValueKey('tab-name-rt'));
    await tester.scrollUntilVisible(rigTest, 150, scrollable: find.byType(Scrollable).first);
    final row = find.ancestor(of: rigTest, matching: find.byType(Row)).first;
    await tester.tap(find.descendant(of: row, matching: find.byIcon(Icons.arrow_drop_up)));
    await tester.pumpAndSettle();
    expect(engine.posts['/api/settings/set'], isNull);
    await tester.tap(find.descendant(of: row, matching: find.byIcon(Icons.arrow_drop_down)));
    await tester.pumpAndSettle();
    final order = (engine.posts['/api/settings/set']!.last['tabOrder'] as List).cast<String>();
    expect(order.take(2), ['aim', 'rt']);
    await tester.ensureVisible(find.text('Reset'));
    await tester.tap(find.text('Reset'));
    await tester.pumpAndSettle();
    expect(find.text('Reset the tabs?'), findsOneWidget);
    await tester.tap(find.text('Cancel').last);
    await tester.pumpAndSettle();
    expect(engine.posts['/api/settings/set'], hasLength(1));
  });

  _test('a new name is saved, and an empty one gives the tab its own name back', (tester) async {
    final engine = _Engine();
    final app = await _pump(tester, engine);
    await tester.enterText(find.byKey(const ValueKey('tab-name-rt')), 'Hang check');
    await tester.testTextInput.receiveAction(TextInputAction.done);
    await tester.pumpAndSettle();
    expect(engine.posts['/api/settings/set']!.last['tabNames'], {'rt': 'Hang check'});
    expect(SettingsModel.of(app).nameOf(tabs.first), 'Hang check');

    await tester.enterText(find.widgetWithText(TextField, 'Hang check'), '');
    await tester.testTextInput.receiveAction(TextInputAction.done);
    await tester.pumpAndSettle();
    expect(engine.posts['/api/settings/set']!.last['tabNames'], <String, String>{});
  });

  _test('a name being typed survives its row scrolling away and back', (tester) async {
    final engine = _Engine();
    await _pump(tester, engine);
    tester.view.physicalSize = const Size(1200, 700);
    await tester.pumpAndSettle();
    await tester.scrollUntilVisible(find.byKey(const ValueKey('tab-name-rt')), 150, scrollable: find.byType(Scrollable).first);
    await tester.pump();
    await tester.enterText(find.byKey(const ValueKey('tab-name-rt')), 'Hang check');
    await tester.pump();
    await tester.scrollUntilVisible(find.text('Updates'), 300, scrollable: find.byType(Scrollable).first);
    await tester.pumpAndSettle();
    expect(find.widgetWithText(TextField, 'Hang check'), findsNothing, reason: 'the row is off screen, so it is gone');
    await tester.scrollUntilVisible(find.byKey(const ValueKey('tab-name-rt')), -300, scrollable: find.byType(Scrollable).first);
    await tester.pumpAndSettle();
    expect(find.widgetWithText(TextField, 'Hang check'), findsOneWidget);
    await tester.testTextInput.receiveAction(TextInputAction.done);
    await tester.pumpAndSettle();
    expect(engine.posts['/api/settings/set']!.last['tabNames'], {'rt': 'Hang check'});
  });

  _test('Pair a phone shows the code', (tester) async {
    final engine = _Engine();
    await _pump(tester, engine);
    expect(find.textContaining('http://laptop.local:47322', findRichText: true), findsOneWidget);
    await tester.tap(find.text('Pair a phone'));
    await tester.pumpAndSettle();
    expect(engine.posts['/api/phone/pin'], hasLength(1));
    expect(find.text('482913'), findsOneWidget);
  });

  _test('the settings fit a phone screen', (tester) async {
    await _pump(tester, _Engine(), width: 380);
    expect(tester.takeException(), isNull);
  });

  _test('the DMX output card fits a narrow window with the Enttec and Art-Net shown', (tester) async {
    await _pump(tester, _Engine(dmx: const DmxOutputSettings(kind: DmxOutputKind.enttecArtnet)), width: 380);
    await tester.scrollUntilVisible(find.text('ART-NET'), 300, scrollable: find.byType(Scrollable).first);
    await tester.pumpAndSettle();
    expect(tester.takeException(), isNull);
    expect(find.text('ENTTEC DMX USB PRO'), findsOneWidget); // group labels are in capitals
    expect(find.text('ART-NET'), findsOneWidget);
  });

  _test('the DMX output card shows the sACN fields, and saves them', (tester) async {
    final engine = _Engine(dmx: const DmxOutputSettings(kind: DmxOutputKind.enttecSacn));
    await _pump(tester, engine, width: 380);
    await tester.scrollUntilVisible(find.text('SACN'), 300, scrollable: find.byType(Scrollable).first);
    await tester.pumpAndSettle();
    expect(tester.takeException(), isNull);
    expect(find.text('ART-NET'), findsNothing);
    final host = find.widgetWithText(TextField, 'IP address, or empty for multicast');
    await tester.enterText(host, '10.0.0.20');
    await tester.pumpAndSettle();
    await tester.ensureVisible(find.text('Save'));
    await tester.tap(find.text('Save'));
    await tester.pumpAndSettle();
    final saved = (engine.posts['/api/dmx-output/save']!.single['settings']! as Map)['sacnHost'];
    expect(saved, '10.0.0.20');
  });

  _test('Compare shows in ShowXpress Settings and never polls in Studio Settings', (tester) async {
    final sxEngine = _Engine(
      workspace: const WorkspaceInfo(mode: WorkspaceMode.showXpress, revision: 'sx1', name: 'ShowXpress Show'),
    );
    await _pump(tester, sxEngine);
    await tester.scrollUntilVisible(find.text('Compare with ShowXpress'), 250, scrollable: find.byType(Scrollable).first);
    expect(find.text('Compare with ShowXpress'), findsOneWidget);
    expect(sxEngine.gets, contains('/api/compare'));
    await tester.pumpWidget(const SizedBox());
    _apps.removeLast().dispose();

    final studioEngine = _Engine(
      workspace: const WorkspaceInfo(mode: WorkspaceMode.studio, revision: 'st1', name: 'Standalone'),
    );
    await _pump(tester, studioEngine);
    expect(find.text('Compare with ShowXpress'), findsNothing);
    expect(studioEngine.gets.where((p) => p == '/api/compare'), isEmpty);
  });

  _test('workspace default tab names are not treated as renames or saved when renaming another tab', (tester) async {
    final engine = _Engine(
      workspace: const WorkspaceInfo(mode: WorkspaceMode.showXpress, revision: 'sx2', name: 'ShowXpress Show'),
    );
    await _pump(tester, engine);
    expect(find.byWidgetPredicate((w) => w is TextField && w.controller?.text == 'Preset scene links'), findsOneWidget);
    expect(find.text('Presets'), findsNothing);
    await tester.enterText(find.byWidgetPredicate((w) => w is TextField && w.controller?.text == 'Rig Test'), 'Hang check');
    await tester.testTextInput.receiveAction(TextInputAction.done);
    await tester.pumpAndSettle();
    expect(engine.posts['/api/settings/set']!.last['tabNames'], {'rt': 'Hang check'});
  });

  _test('Studio MIDI and OS2L card is hidden and never polled in ShowXpress mode', (tester) async {
    final sxEngine = _Engine(
      workspace: const WorkspaceInfo(mode: WorkspaceMode.showXpress, revision: 'sx3', name: 'ShowXpress Show'),
    );
    await _pump(tester, sxEngine);
    expect(find.text('MIDI and OS2L'), findsNothing);
    expect(sxEngine.gets.where((p) => p == '/api/studio/devices'), isEmpty);
  });

  _test('Studio MIDI and OS2L card saves choices on Windows and notes next-start apply while playing', (tester) async {
    final winEngine = _Engine(
      workspace: const WorkspaceInfo(mode: WorkspaceMode.studio, revision: 'st3', name: 'Wedding'),
      studioDevices: const StudioDevices(midiIn: '', midiOut: '', os2lPort: 7350),
      midiInputs: const ['APC mini mk2', 'Virtual MIDI'],
      midiOutputs: const ['APC mini mk2'],
      canMidi: true,
      playerRunning: true,
    );
    await _pump(tester, winEngine);
    expect(find.text('MIDI and OS2L'), findsOneWidget);
    expect(find.text('SX Player is running now. Changes apply on the next SX Player start.'), findsOneWidget);

    await tester.enterText(find.byWidgetPredicate((w) => w is TextField && w.controller?.text == '7350'), '7388');
    await tester.pumpAndSettle();
    final saveButtons = find.widgetWithText(FilledButton, 'Save');
    await tester.tap(saveButtons.last);
    await tester.pumpAndSettle();
    expect(winEngine.posts['/api/studio/devices/save']!.last['settings'], {'midiIn': '', 'midiOut': '', 'os2lPort': 7388});
    expect(find.text('Saved. Changes apply the next time the SX Player starts.'), findsOneWidget);
  });

  _test('Studio MIDI and OS2L card shows Windows-only note on Mac while keeping OS2L editable', (tester) async {
    final macEngine = _Engine(
      workspace: const WorkspaceInfo(mode: WorkspaceMode.studio, revision: 'st4', name: 'Wedding'),
      studioDevices: const StudioDevices(os2lPort: 7350),
      midiInputs: const [],
      midiOutputs: const [],
      canMidi: false,
      playerRunning: false,
    );
    await _pump(tester, macEngine);
    expect(find.text('MIDI controllers are not available on this computer. OS2L still works here.'), findsOneWidget);
    expect(find.text('MIDI in'), findsNothing);
    expect(find.text('OS2L port'), findsOneWidget);
  });

  _test('DMX output card lists network adapters for Art-Net/sACN, saves choice, and shows missing-adapter warning', (tester) async {
    final engine = _Engine(
      dmx: const DmxOutputSettings(kind: DmxOutputKind.artnet, netInterface: '198.51.100.42'),
      adapters: const [
        NetworkAdapter(name: 'Ethernet', address: '192.168.50.10', netmask: '255.255.255.0'),
        NetworkAdapter(name: 'Wi-Fi', address: '10.0.0.42', netmask: '255.255.0.0'),
      ],
      dmxWarning: 'Saved network adapter 198.51.100.42 was not found; using Automatic.',
    );
    await _pump(tester, engine);
    await tester.scrollUntilVisible(find.text('198.51.100.42 (not found)'), 300, scrollable: find.byType(Scrollable).first);
    await tester.pumpAndSettle();
    expect(find.text('NETWORK ADAPTER'), findsOneWidget);
    expect(find.text('Saved network adapter 198.51.100.42 was not found; using Automatic.'), findsOneWidget);
    expect(find.text('198.51.100.42 (not found)'), findsOneWidget);

    await tester.tap(find.text('198.51.100.42 (not found)'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Ethernet (192.168.50.10)').last);
    await tester.pumpAndSettle();
    await tester.ensureVisible(find.widgetWithText(FilledButton, 'Save'));
    await tester.tap(find.widgetWithText(FilledButton, 'Save'));
    await tester.pumpAndSettle();
    expect((engine.posts['/api/dmx-output/save']!.last['settings'] as Map)['netInterface'], '192.168.50.10');
  });

  group('pairing screen', () {
    Future<List<String>> pumpPair(WidgetTester tester, Future<http.Response> Function(http.Request) answer) async {
      final paired = <String>[];
      await tester.pumpWidget(
        MaterialApp(
          theme: sxTheme(),
          home: PairScreen(
            client: SxClient(Uri.parse('http://laptop:47322'), token: '', client: MockClient(answer)),
            onPaired: paired.add,
          ),
        ),
      );
      return paired;
    }

    testWidgets('with phone access turned off the pair screen says so, until a code is tried', (tester) async {
      await tester.pumpWidget(
        MaterialApp(
          theme: sxTheme(),
          home: PairScreen(
            client: SxClient(
              Uri.parse('http://laptop:47322'),
              token: '',
              client: MockClient((r) async => http.Response(jsonEncode({'ok': false, 'error': 'That code is not right.'}), 200)),
            ),
            onPaired: (_) {},
            off: true,
          ),
        ),
      );
      const off = 'Phone access is turned off on the laptop (Settings, Phone & iPad).';
      expect(find.text(off), findsOneWidget);
      await tester.enterText(find.byType(TextField), '123456');
      await tester.pumpAndSettle();
      expect(find.text(off), findsNothing);
      expect(find.text('That code is not right.'), findsOneWidget);
    });

    testWidgets('six digits pair the phone', (tester) async {
      String? sent;
      final paired = await pumpPair(tester, (r) async {
        sent = (jsonDecode(r.body) as Map)['pin'] as String;
        return http.Response(jsonEncode({'ok': true, 'key': 'the-key'}), 200);
      });
      await tester.enterText(find.byType(TextField), '123456');
      await tester.pumpAndSettle();
      expect(sent, '123456');
      expect(paired, ['the-key']);
    });

    testWidgets("a wrong code says why, and nothing is paired", (tester) async {
      final paired = await pumpPair(
        tester,
        (r) async => http.Response(jsonEncode({'ok': false, 'error': 'That code is not right. Check the 6 digits on the laptop.'}), 200),
      );
      await tester.enterText(find.byType(TextField), '000000');
      await tester.pumpAndSettle();
      expect(find.text('That code is not right. Check the 6 digits on the laptop.'), findsOneWidget);
      expect(paired, isEmpty);
    });
  });
}
