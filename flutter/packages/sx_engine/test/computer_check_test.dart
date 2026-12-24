import 'package:sx_engine/sx_engine.dart';
import 'package:test/test.dart';

// The Pre-show Check's "This computer" lines: which rig checks the computer
// it runs on can do.

List<String> _lines(ComputerFacts f) => [for (final i in computerCheck(f)) '${i.level} ${i.title}'];

void main() {
  test('a Windows laptop with the Chauvet driver can do every check', () {
    final items = computerCheck(
      const ComputerFacts(
        os: 'windows',
        dmx: EfkDmxSpec(r'C:\Program Files\ShowXpress'),
        audioInputs: ['Line In', 'Microphone'],
        controllers: true,
        chauvetDriver: true,
      ),
    );
    expect(items.map((i) => i.group).toSet(), {'This computer'});
    expect(items.map((i) => '${i.level} ${i.title}'), [
      'ok Music detection can listen here',
      'ok BPM input works here',
      'ok The Chauvet interface driver is here',
      'ok APC mini and APC40 work here',
    ]);
    expect(items.first.detail, 'Line In, Microphone');
  });

  test('a Mac says what to check by hand', () {
    final lines = _lines(const ComputerFacts(os: 'mac', dmx: EfkDmxSpec('')));
    expect(lines, [
      'info Live audio is unavailable here',
      'ok BPM input works here',
      'warn The Chauvet interface driver is not on this computer',
      'info APC mini and APC40 do not work here',
      'info Gear and laptop checks need Windows',
    ]);
  });

  test('a Mac with live audio checks the available inputs', () {
    expect(_lines(const ComputerFacts(os: 'mac', dmx: FakeDmxSpec(), canListen: true)).first, 'warn No audio input for music detection');
    const mac = ComputerFacts(os: 'mac', dmx: FakeDmxSpec(), canListen: true, audioInputs: ['DM3']);
    expect(_lines(mac).first, 'ok Music detection can listen here');
    expect(computerCheck(mac).first.detail, 'DM3');
  });

  test('Windows with no audio input warns, and an Enttec needs a serial port', () {
    expect(_lines(const ComputerFacts(os: 'windows', dmx: EnttecProSpec(), controllers: true)), [
      'warn No audio input for music detection',
      'ok BPM input works here',
      'warn No serial port for an Enttec here',
      'ok APC mini and APC40 work here',
    ]);
    final items = computerCheck(
      const ComputerFacts(os: 'windows', dmx: EnttecProSpec('COM3'), serialPorts: ['COM3', 'COM4', 'COM5', 'COM6'], controllers: true),
    );
    final enttec = items.firstWhere((i) => i.title == 'An Enttec can be used here');
    expect(enttec.level, 'ok');
    expect(enttec.detail, 'Serial ports now: COM3, COM4, COM5 and 1 more.');
  });

  test('network outputs work anywhere and say so once', () {
    final lines = _lines(
      const ComputerFacts(
        os: 'other',
        dmx: MultiDmxSpec([ArtNetSpec(host: '10.0.0.5'), SacnSpec(), FakeDmxSpec()]),
      ),
    );
    expect(lines, [
      'info Live audio is unavailable here',
      'info Only a BPM you set works here',
      'ok Network DMX works here',
      'info DMX goes to a test file here',
      'info APC mini and APC40 do not work here',
      'info Gear and laptop checks need Windows',
    ]);
  });

  test('no line has a fix button, and the words use no symbols', () {
    for (final f in const [ComputerFacts(os: 'mac', dmx: EfkDmxSpec('')), ComputerFacts(os: 'windows', dmx: EnttecProSpec())]) {
      for (final i in computerCheck(f)) {
        expect(i.fix, isNull);
        expect('${i.title} ${i.detail} ${i.advice}', isNot(matches(RegExp(r'[\u2014\u2013>]'))));
      }
    }
  });
}
