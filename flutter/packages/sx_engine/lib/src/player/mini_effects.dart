import 'package:sx_api/sx_api.dart';

import '../apc40/player_link.dart';

/// One hardware change. The engine applies it to the current slot by ID and
/// sends the resulting settings to the player, the editor and the APC40.
class MiniEffectEdit {
  const MiniEffectEdit(this.id, this.field, this.value);
  final String id, field;
  final int value;
}

/// The optional APC mini mk2 overlay. The show mapping handles MIDI whenever
/// this layer is inactive, and still handles the master fader while it is active.
class MiniEffects {
  static const padStart = 56;
  static const led = 0x96;
  static const _fields = ['size', 'spread', 'rate', 'kind', 'group', 'mirror', 'spreadOrder'];

  bool enabled = false, active = false, hardware = false;
  bool _shift = false, _chord = false;
  String selected = '';
  List<String> _ids = const [];
  final _pickup = <int, EffectPickup>{};
  final _predicted = <String, FxSlot>{};
  void Function(MiniEffectEdit)? edit;

  void configure(bool enable, List<String> ids, bool? turnOn) {
    final was = active;
    final oldIds = _ids;
    enabled = enable;
    active = enabled && (turnOn ?? active);
    _ids = ids;
    if (!enabled) _shift = _chord = false;
    if (active != was || ids.length != oldIds.length || ids.indexed.any((e) => oldIds[e.$1] != e.$2)) {
      selected = '';
      _pickup.clear();
      _predicted.clear();
    }
  }

  void syncSlots() => _predicted.clear();

  FxSlot? slotAt(int index, List<FxSlot> slots) {
    final id = index >= 0 && index < _ids.length ? _ids[index] : '';
    return id.isEmpty ? null : slots.where((slot) => slot.id == id).firstOrNull;
  }

  List<int> get waiting => [
    for (final e in _pickup.entries)
      if (e.value.waiting) e.key,
  ];

  bool handle(int status, int channel, int note, int value, List<FxSlot> slots, List<String> groups) {
    if (!enabled || !hardware || channel != 1) return false;
    final down = status == 0x90 && value != 0;
    final noteEvent = status == 0x90 || status == 0x80;
    if (noteEvent && note == 0x7a) {
      _shift = down;
      return true;
    }
    // Shift plus the first scene launch button labelled Clip Stop.
    if (noteEvent && note == 0x70 && (_shift || _chord)) {
      if (down && !_chord) {
        configure(enabled, _ids, !active);
        _chord = true;
      } else if (!down) {
        _chord = false;
      }
      return true;
    }
    if (!active) return false;
    if (noteEvent && note < 64) {
      if (slotAt(note - padStart, slots) case final slot? when down) {
        if (selected != slot.id) _pickup.clear();
        selected = slot.id;
        edit?.call(MiniEffectEdit(slot.id, 'toggle', 0));
      }
      return true;
    }
    if (status == 0xb0 && note >= 48 && note <= 55) {
      final fader = note - 48;
      final chosen = _predicted[selected] ?? slots.where((slot) => slot.id == selected).firstOrNull;
      if (chosen != null && fader < _fields.length) {
        final field = _fields[fader];
        final pickup = _pickup.putIfAbsent(fader, EffectPickup.new);
        if (pickup.take(selected, value, apc40FxKnobValue(chosen, field, groups))) {
          final now = apc40FxFromKnob(chosen, field, value, groups);
          _predicted[selected] = now;
          pickup.applied(apc40FxKnobValue(now, field, groups));
          edit?.call(MiniEffectEdit(selected, field, value));
        }
      }
      return true;
    }
    return false;
  }
}
