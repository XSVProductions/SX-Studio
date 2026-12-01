import 'package:sx_api/sx_api.dart';
import 'package:sx_engine/sx_engine.dart';
import 'package:sx_engine/src/tools/aim/aim_show.dart';

/// Gives each head in the copy's dance floor aim scene that Apply would
/// refuse an aim it takes: its center as found, its corner one measured half
/// size away. The other heads keep theirs, so a T-bar partner left at home
/// stays untouched.
///
/// The owner's show is aimed for real, and on 2026-11-29 ten of its floor
/// corners were further out than Apply allows (`kMax`), so every Apply on
/// it refused. Tests that apply start from these aims instead, so they test
/// Apply and not the show of the day.
void goodFloorAims(ShowEnv env) {
  final s = AimShow(env, AimMode.floor);
  final a = s.currentAims();
  final fix = s.headFixes(a);
  int keep(int v, int d) => v + d <= 65535 ? v + d : v - d;
  aimLiveSave(env, AimMode.floor, {
    for (final m in s.movers)
      if (fix[m.id]!.warn.isNotEmpty)
        m.id: LiveAim(c: a.center[m.id]!, k: (keep(a.center[m.id]!.$1, s.refHalf[m.model]!.$1), keep(a.center[m.id]!.$2, s.refHalf[m.model]!.$2))),
  });
}

/// [then] after [goodFloorAims], for a parity test's `setup:`.
void Function(ShowEnv env) withGoodAims([void Function(ShowEnv env)? then]) => (env) {
  goodFloorAims(env);
  then?.call(env);
};
