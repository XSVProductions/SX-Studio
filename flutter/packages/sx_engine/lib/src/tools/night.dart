import 'dart:convert';
import 'dart:io';

import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';

import '../server/edit_revision.dart';
import '../show/show_env.dart';
import '../show/text_files.dart';
import 'cues.dart';

// RUN THE NIGHT: the Next moment rail (see `sx_api/lib/src/night.dart`).
// Kept per project in `night.json` next to the cues. Which moment is current
// lives in memory only: after a restart the night starts before the first.

/// The night file in the project's settings folder.
File nightFile(String folder) => File(p.join(folder, 'night.json'));

class NightControl {
  NightControl({required this.folder, required this.cues}) {
    reloadWorkspace();
  }

  /// The project's settings folder.
  final String Function() folder;
  final CueControl cues;

  List<NightStep> _steps = const [];
  List<String> _kiosk = const [];
  bool _kioskNext = true;
  int _at = -1;
  String _error = '';

  List<NightStep> get steps => List.unmodifiable(_steps);

  NightStep? _stepAt(int i) => i >= 0 && i < _steps.length ? _steps[i] : null;

  /// Reads the project's night again. Nothing is current.
  void reloadWorkspace() {
    _at = -1;
    _error = '';
    try {
      final j = jsonDecode(readText(nightFile(folder()).path));
      if (j is Map<String, Object?>) {
        final n = NightInfo.fromJson(j);
        _steps = n.steps;
        _kiosk = n.kiosk;
        _kioskNext = n.kioskNext;
        return;
      }
    } on Object {
      // none yet, or unreadable: the default night
    }
    _steps = [for (final (i, name) in nightDefaultNames.indexed) NightStep(id: 'n${i + 1}', name: name)];
    _kiosk = const [];
    _kioskNext = true;
  }

  Json _config() => {
    'steps': [for (final s in _steps) s.toJson()],
    'kiosk': _kiosk,
    'kioskNext': _kioskNext,
  };

  /// Reports the confirmed moment and current player readiness.
  NightInfo info() => NightInfo(
    steps: steps,
    at: _at,
    kiosk: _kiosk,
    kioskNext: _kioskNext,
    revision: configurationRevision(_config()),
    error: _error,
    playing: cues.player()?.running == true,
  );

  /// Saves the rail, checked. The current moment stays current when it is
  /// still there; when it changed, the old version is left and the new one entered.
  NightInfo save(List<NightStep> steps, List<String> kiosk, bool kioskNext) {
    if (steps.length > nightStepMax) throw ToolError('At most $nightStepMax moments.');
    final ids = <String>{};
    for (final s in steps) {
      if (!RegExp(r'^n\d{1,6}$').hasMatch(s.id) || !ids.add(s.id)) throw ToolError('A moment has a bad id: ${s.id}.');
      if (s.name.isEmpty) throw ToolError('Give every moment a name.');
      if (s.name.length > 60) throw ToolError('${s.name.substring(0, 20)}...: use a shorter name.');
      if (s.effects.length > 16) throw ToolError('${s.name}: at most 16 effects.');
      final a = s.action;
      if (a.does == 'go' && !cues.lists.any((l) => l.id == a.list)) throw ToolError('${s.name}: pick its cue list.');
      if (a.does == 'effect' && a.effectId.isEmpty) throw ToolError('${s.name}: pick its effect.');
      if (a.presets.length > 24) throw ToolError('${s.name}: use up to 24 presets.');
      if (a.presets.any((ref) => ref.preset.isEmpty || ref.preset.length > 80 || ref.group.length > 120)) {
        throw ToolError('${s.name}: choose a preset and a valid fixture group.');
      }
    }
    if (kiosk.length > kioskButtonMax) throw ToolError('The kiosk shows at most $kioskButtonMax moments.');
    if (kiosk.toSet().length != kiosk.length || kiosk.any((id) => !ids.contains(id))) throw ToolError('A kiosk button names a moment that is gone.');
    final was = _stepAt(_at);
    Directory(folder()).createSync(recursive: true);
    _steps = List.of(steps);
    _kiosk = List.of(kiosk);
    _kioskNext = kioskNext;
    writeTextSafely(nightFile(folder()).path, const JsonEncoder.withIndent('  ').convert(_config()), bom: false);
    if (was != null) {
      final i = _steps.indexWhere((s) => s.id == was.id);
      if (i < 0 || _steps[i] != was) {
        final errs = <String>[];
        _run(was, false, errs);
        if (i >= 0) _run(_steps[i], true, errs);
        _error = errs.join(' ');
      }
      _at = i;
    }
    return info();
  }

  bool _run(NightStep s, bool on, List<String> errs) {
    var refused = false;
    void tryRun(Hotkey k) {
      try {
        cues.run(k, on: on, stackKey: '$nightStackPrefix${s.id}');
      } on ToolError catch (e) {
        refused |= e.message == cuesNeedPlayer || e.message == cuesPlayerRefused;
        errs.add('${s.name}: ${e.message}');
      }
    }

    if (!s.empty) {
      if (s.action.does == 'looks') {
        for (final title in cues.missingButtons(s.action.looks)) {
          errs.add('${s.name}: There is no show button called $title.');
        }
      }
      tryRun(s.action);
    }
    for (final id in s.effects) {
      tryRun(Hotkey(key: '', does: 'effect', effectId: id));
    }
    return refused;
  }

  /// Makes moment [i] current after the running engine accepts its actions.
  NightInfo go(int i) {
    if (i < 0 || i >= _steps.length) throw ToolError('There is no moment ${i + 1}.');
    if (cues.player()?.running != true) throw ToolError(cuesNeedPlayer);
    final next = _steps[i];
    final previous = _at == i ? null : _stepAt(_at);
    final errors = <String>[];
    if (previous != null) _run(previous, false, errors);
    if (_run(next, true, errors)) {
      _run(next, false, errors);
      if (previous != null) _run(previous, true, errors);
    } else {
      _at = i;
    }
    _error = errors.join(' ');
    return info();
  }

  /// The next moment ([forward]) or the one before.
  NightInfo step(bool forward) {
    if (_steps.isEmpty) throw ToolError('The night has no moments yet.');
    final i = forward ? _at + 1 : _at - 1;
    if (forward && i >= _steps.length) throw ToolError('${_steps.last.name} is the last moment.');
    if (!forward && i < 0) throw ToolError(_at < 0 ? 'The night has not started.' : '${_steps.first.name} is the first moment.');
    return go(i);
  }

  /// Leaves the current moment: none is current.
  NightInfo end() {
    final errs = <String>[];
    if (_stepAt(_at) case final was?) _run(was, false, errs);
    _at = -1;
    _error = errs.join(' ');
    return info();
  }

  /// A new moment from what plays now: the buttons on, the presets playing
  /// and the effects on. Not saved.
  NightStep capture(DateTime now) {
    final c = cues.info();
    if (!c.playing) throw ToolError(cuesNeedPlayer);
    final fx = [
      for (final s in c.effects)
        if (s.on) s.id,
    ];
    if (c.on.isEmpty && c.playingPresets.isEmpty && fx.isEmpty) throw ToolError('Nothing is playing to capture.');
    var n = 1;
    final used = {for (final s in _steps) s.id};
    while (used.contains('n$n')) {
      n++;
    }
    String two(int v) => v.toString().padLeft(2, '0');
    return NightStep(
      id: 'n$n',
      name: 'Captured ${two(now.hour)}:${two(now.minute)}',
      action: Hotkey(key: '', looks: c.on, presets: c.playingPresets.take(24).toList(), fade: 1, only: true),
      effects: fx.take(16).toList(),
    );
  }

  /// What the kiosk page shows.
  KioskView kiosk() {
    final cur = _stepAt(_at);
    return KioskView(
      buttons: [
        for (final id in _kiosk)
          if (_steps.where((s) => s.id == id).firstOrNull case final s?) KioskButton(id: s.id, name: s.name, on: s.id == cur?.id),
      ],
      now: cur?.name ?? '',
      next: _stepAt(_at + 1)?.name ?? '',
      showNext: _kioskNext,
    );
  }

  /// A kiosk button: moment [id], which has to be on the kiosk.
  void kioskPress(String id) {
    if (!_kiosk.contains(id)) throw ToolError('That button is not on the kiosk. Reload the page.');
    go(_steps.indexWhere((s) => s.id == id));
  }
}
