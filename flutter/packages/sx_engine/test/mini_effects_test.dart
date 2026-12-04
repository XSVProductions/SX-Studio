import 'package:sx_api/sx_api.dart';
import 'package:sx_engine/src/player/mini_effects.dart';
import 'package:test/test.dart';

void main() {
  test('APC mini layer is opt-in, captures top pads and faders, and leaves the master alone', () {
    final edits = <MiniEffectEdit>[];
    final mini = MiniEffects()
      ..hardware = true
      ..edit = edits.add;
    const slots = [FxSlot(id: 'fx_09', size: 0.5), FxSlot(id: 'fx_01', size: 0.8)];
    bool midi(int status, int note, int value) => mini.handle(status, 1, note, value, slots, const ['all']);
    void chord() {
      expect(midi(0x90, 0x7a, 127), isTrue);
      expect(midi(0x90, 0x70, 127), isTrue);
      expect(midi(0x80, 0x7a, 0), isTrue);
      expect(midi(0x80, 0x70, 0), isTrue);
    }

    expect(midi(0x90, 56, 127), isFalse);
    mini.configure(true, ['fx_01', 'fx_09'], null);
    expect(midi(0xb0, 48, 120), isFalse);
    chord();
    expect(mini.active, isTrue);
    expect(midi(0x90, 56, 127), isTrue);
    expect(mini.selected, 'fx_01');
    expect(edits.single.field, 'toggle');
    expect(midi(0xb0, 48, 20), isTrue);
    expect(mini.waiting, [0]);
    expect(edits, hasLength(1));
    expect(midi(0xb0, 48, 110), isTrue);
    expect(edits.last.id, 'fx_01');
    expect(edits.last.field, 'size');
    expect(mini.waiting, isEmpty);
    expect(midi(0x90, 57, 127), isTrue);
    expect(mini.selected, 'fx_09');
    expect(midi(0xb0, 48, 120), isTrue);
    expect(edits, hasLength(3), reason: 'selection change rearms pickup');
    expect(midi(0xb0, 56, 120), isFalse);
    chord();
    expect(mini.active, isFalse);
    expect(midi(0x90, 57, 127), isFalse);
  });
}
