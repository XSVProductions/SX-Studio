import 'package:sx_engine/src/apc40/mac_midi.dart';
import 'package:sx_engine/src/player/midi_mac.dart';
import 'package:test/test.dart';

// The Mac's MIDI calls only exist inside the SX Studio app. Here (dart test)
// there are none, and everything says so without crashing.

void main() {
  test('the address list the app publishes', () {
    expect(parseMacMidiApi('1,11,12,13,14,15,16'), [11, 12, 13, 14, 15, 16]);
    expect(parseMacMidiApi(null), isNull);
    expect(parseMacMidiApi(''), isNull);
    expect(parseMacMidiApi('2,11,12,13,14,15,16'), isNull, reason: 'another version');
    expect(parseMacMidiApi('1,11,12,13,14,15'), isNull, reason: 'one missing');
    expect(parseMacMidiApi('1,11,12,0,14,15,16'), isNull, reason: 'a null address');
    expect(parseMacMidiApi('1,11,12,x,14,15,16'), isNull);
  });

  test('outside the app there is no MIDI, and nothing breaks', () {
    expect(macMidiAvailable, isFalse);
    expect(macMidiNames(input: true), isEmpty);
    final (port, r) = MacMidiPort.open(source: 0, onMessage: (_) {});
    expect(port, isNull);
    expect(r, -1);
    final apc = MacApc40Midi();
    expect(apc.present('APC40'), isFalse);
    expect(apc.open('APC40'), -1, reason: 'not plugged in');
    expect(apc.isOpen, isFalse);
    expect(apc.sysex(const [0xF0, 0xF7]), 1);
    apc.send(0x90, 1, 1);
    expect(apc.take(), isEmpty);
    apc.close();
    final mini = MacMidi.open('APC MINI', 'APC MINI', (_) {});
    expect(mini.name, '');
    expect(mini.why, 'APC MINI is not plugged in');
    mini.send(0x90);
    mini.close();
  });
}
