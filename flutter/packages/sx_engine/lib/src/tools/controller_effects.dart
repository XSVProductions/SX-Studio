import 'dart:convert';
import 'dart:io';

import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';

import '../apc40/player_link.dart';
import '../apc40/runner.dart';
import '../player/mini_effects.dart';
import '../player/player_commands.dart';
import '../player/player_links.dart';
import '../server/edit_revision.dart';
import '../server/engine.dart';
import '../show/show_env.dart';
import '../show/text_files.dart';
import 'effects.dart';

/// Owns the named banks and dispatches APC mini changes back to stable slots.
class ControllerEffects implements PlayerMiniEffectsLink {
  ControllerEffects(this.engine, this.effects) {
    try {
      final config = (jsonDecode(readText(_file)) as Map).cast<String, Object?>();
      final read = config.list('banks', FxBank.fromJson);
      if (read.isNotEmpty && read.every((bank) => bank.slots.length == fxLegacySlotCount)) {
        banks = read;
        miniEnabled = config.boolean('miniEnabled');
        miniBank = config.str('miniBank');
      }
    } on Object {
      // First launch or unreadable settings: use the original eight columns.
    }
  }

  final Engine engine;
  final EffectsControl effects;
  String get _file => p.join(engine.settingsFolder, 'effect-controllers.json');
  PlayerControl? get _player => engine.find<PlayerControl>();

  List<FxBank> banks = [
    FxBank(id: 'bank1', name: 'Bank 1', slots: [for (var i = 1; i <= fxLegacySlotCount; i++) fxSlotId(i)]),
  ];
  bool miniEnabled = false;
  String miniBank = 'bank1';

  FxBank get _mini => banks.where((bank) => bank.id == miniBank).firstOrNull ?? banks.first;

  Json _config(List<FxBank> banks, bool enable, String mini) => {
    'banks': [for (final bank in banks) bank.toJson()],
    'miniEnabled': enable,
    'miniBank': mini,
  };

  /// Shows config and the latest status of each controller, if connected.
  Json info() {
    final status = engine.find<Apc40Runner>()?.status();
    final player = _player?.status?.json ?? const <String, Object?>{};
    final config = _config(banks, miniEnabled, _mini.id);
    return {
      'ok': true,
      ...config,
      'revision': configurationRevision(config),
      'apc40Bank': status?.effectsBank ?? '',
      'apc40Waiting': status?.effectsWaiting ?? const <int>[],
      'miniActive': miniEnabled && player.boolean('miniEffectsActive'),
      'miniSelected': miniEnabled ? player.str('miniEffectSelected') : '',
      'miniWaiting': miniEnabled ? player.intList('miniEffectsWaiting') : const <int>[],
    };
  }

  /// Validates and persists only SX Studio controller settings.
  Json save(List<FxBank> next, bool enable, String mini) {
    if (next.isEmpty || next.length > 12) throw ToolError('Keep between one and twelve effects banks.');
    final ids = <String>{};
    for (final bank in next) {
      if (!RegExp(r'^bank[1-9][0-9]{0,5}$').hasMatch(bank.id) || !ids.add(bank.id)) throw ToolError('Each bank needs a different ID.');
      if (bank.name.trim().isEmpty || bank.name.length > 40) throw ToolError('Give each bank a name of up to 40 characters.');
      if (bank.slots.length != fxLegacySlotCount) throw ToolError('A bank has eight columns.');
      final old = banks.where((value) => value.id == bank.id).firstOrNull;
      for (final (i, id) in bank.slots.indexed) {
        if (id.isNotEmpty && effects.slotById(id) == null && old?.slots[i] != id) throw ToolError('That effect slot was removed.');
      }
    }
    if (!ids.contains(mini)) throw ToolError('Choose a bank for the APC mini.');
    final cleaned = [for (final bank in next) bank.copyWith(name: bank.name.trim())];
    Directory(engine.settingsFolder).createSync(recursive: true);
    writeTextSafely(_file, const JsonEncoder.withIndent('  ').convert(_config(cleaned, enable, mini)), bom: false);
    banks = cleaned;
    miniEnabled = enable;
    miniBank = mini;
    _sync();
    return info();
  }

  @override
  void playerStarted() => _sync(active: false);

  void _sync({bool? active}) => _player?.send(MiniEffectsCommand(miniEnabled, _mini.slots, active: active, groups: effects.groupKeys));

  /// Changes the APC mini layer for this player run only.
  Json miniLayer(bool active) {
    if (_player?.running != true || engine.sx.running) throw ToolError('Start the SX Player to switch the APC mini layer.');
    if (active && !miniEnabled) throw ToolError('Enable the APC mini Effects layer first.');
    _sync(active: active);
    return info();
  }

  /// Shows the named effects bank on the APC40.
  Json apc40Bank(String id) {
    if (!banks.any((bank) => bank.id == id)) throw ToolError('That effects bank was removed.');
    if (_player?.running != true || engine.sx.running) throw ToolError('Start the SX Player to switch the APC40 bank.');
    if (engine.find<Apc40Runner>()?.send('fxbank $id') != true) throw ToolError('The APC40 bridge is not running.');
    return info();
  }

  @override
  void miniEdit(MiniEffectEdit edit) {
    if (!miniEnabled || !_mini.slots.contains(edit.id) || _player?.running != true || engine.sx.running) return;
    effects.change(edit.id, (slot) => edit.field == 'toggle' ? slot.copyWith(on: !slot.on) : apc40FxFromKnob(slot, edit.field, edit.value, effects.groupKeys));
  }
}
