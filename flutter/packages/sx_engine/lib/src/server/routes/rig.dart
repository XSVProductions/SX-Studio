import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';

import '../../ps_compat.dart';
import '../../show/file_edits.dart';
import '../../show/movers.dart';
import '../../show/show_env.dart';
import '../../tools/flip.dart';
import '../../tools/aim/review.dart' show affectedShowChannels;
import '../../tools/rig.dart';
import '../../tools/rig_layout.dart';
import '../../tools/rig_scope.dart';
import '../../tools/rig_test.dart';
import '../../tools/skip_flash.dart';
import '../../viz/rig_layout.dart';
import '../api.dart';
import '../engine.dart';
import '../ps_body.dart';

final _digits = RegExp(r'^\d+$');
const vizRigLayoutSyncPath = '/api/rig/layout/sync';

/// Tonight's Rig (with Reverse Heads), Strobe and Rig Test.
///
/// Port of their cases in `Invoke-Action` and the request loop of `df_aim_gui.ps1`.
void registerRigRoutes(Engine e) {
  e.api.get('/api/rig', (req) {
    final env = e.show();
    return rigPreview(env, leave: layoutSceneFiles(env));
  });
  e.api.get('/api/skip', (req) => skipPreview(e.show()));
  e.api.get('/api/rt', (req) => rtPreview(e.show()));

  e.api.post('/api/skip/apply', queue: const Queueable('Strobe'), (req) {
    final ids = bodyTexts(req.body['heads']);
    if (ids.any((i) => !_digits.hasMatch(i)) || ids.length < 2) throw ToolError('Pick at least 2 heads.');
    return skipApply(e.show(), ids);
  });

  VizRigLayout layoutStore() => e.find<VizRigLayout>()!;
  e.api.get('/api/rig/places', (_) => layoutStore().places(e.show()));
  e.api.get('/api/rig/layout/linked', (_) => layoutStore().linked(e.show()));
  e.api.post('/api/rig/layout/connect', (req) => layoutStore().connect(e.show(), venueId: req.body.strOrNull('venueId'), rigId: req.body.strOrNull('rigId')));
  e.api.post(vizRigLayoutSyncPath, queue: Queueable('3D venue layout', key: (body) => '3d-layout-${body.str('show')}'), (req) {
    final env = e.show();
    final linked = layoutStore().linked(env);
    if (req.body['show'] != env.root || req.body['venueId'] != linked['venueId'] || req.body['rigId'] != linked['rigId']) {
      throw ToolError('The show or linked venue changed before the layout could be synced.');
    }
    return layoutStore().sync(env)?.out ?? '';
  });

  Object rigPlan(ApiRequest req, {required bool preview}) {
    final env = e.show();
    final reviewed = req.body.strOrNull('review');
    final scoped = preview || reviewed != null;
    final scope = RigSceneChoices(env, e.settingsFolder);
    if (preview && !req.body.containsKey('scenes')) {
      return {
        'ok': true,
        'show': env.root,
        'scenes': scope.candidates.toList(),
        'selected': scope.selected.toList(),
        'allMovers': scope.allMovers.toList(),
        'newCandidates': scope.newCandidates.toList(),
      };
    }
    final chosen = req.body.containsKey('scenes') ? req.body.strList('scenes').toSet() : scope.selected;
    final allMovers = req.body.containsKey('allMovers') ? req.body.strList('allMovers').toSet() : scope.allMovers;
    final preference = scoped ? scope.edit(chosen, allMovers) : null;
    final ids = bodyTexts(req.body['heads']);
    if (ids.any((i) => !_digits.hasMatch(i)) || ids.isEmpty) throw ToolError('Tick at least one head.');
    final places = _places(req.body['places']);
    final source = req.body.objOrNull('layout');
    if (source != null && places?.isNotEmpty == true) layoutStore().checkRevision(env, source);
    // Reversed heads are saved from this tab too, always the full list, so a
    // queued save that replaces an older one keeps it
    final flip = <String, Flip>{};
    final flipBody = req.body['flip'];
    if (flipBody != null) {
      for (final MapEntry(:key, :value) in _properties(flipBody).entries) {
        if (!_digits.hasMatch(key)) throw ToolError('Unknown head.');
        final pan = psTruthy(field(value, 'pan')), tilt = psTruthy(field(value, 'tilt'));
        if (pan || tilt) flip[key] = (pan: pan, tilt: tilt);
      }
    }
    final reviewedAt = DateTime.tryParse(req.body.str('reviewedAt')) ?? env.now();
    final plannedEnv = ShowEnv(env.root, sxRunning: env.sxRunning, now: () => reviewedAt);
    final layoutScope = RigSceneChoices.normalized(chosen, allMovers);
    final (:selected, allMovers: all) = layoutScope;
    late List<FileEdit> reviewedFiles;
    String revision(List<FileEdit> files) => fileEditRevision(env.root, files);
    final report = layoutStore().applyTogether(
      plannedEnv,
      (draft, store) {
        var fo = '';
        if (flipBody != null) {
          final String fout;
          try {
            fout = flipApply(draft, flip);
          } on ToolError catch (x) {
            throw ToolError('Reversed heads NOT saved (nothing was changed): ${x.message}');
          }
          if (!fout.contains('nothing to change')) fo = "  Reversed heads:\n${fout.trimRight()}\n\n  Tonight's Rig:\n";
        }
        final layout = _layout(store, draft, ids, places, true, layoutScope);
        final out = rigApply(draft, ids, leave: layout.scenes, selected: selected, allMovers: all);
        final skip = skipSceneFile(draft)?.toLowerCase();
        final skipOut = skip == null || selected.contains(skip)
            ? _updateSkipFlash(draft, all.contains(skip) ? showMovers(draft).map((m) => m.id).toList() : ids, strict: true)
            : '';
        return '$fo$out\n$skipOut${layout.out}';
      },
      preview: preview,
      extra: [?preference],
      review: (files) {
        reviewedFiles = files;
        if (reviewed != null && reviewed != revision(files)) throw ToolError('The rig preview changed. Review the files again before saving.');
      },
    );
    if (!preview) return report;
    return {
      'ok': true,
      'show': env.root,
      'revision': revision(reviewedFiles),
      'reviewedAt': reviewedAt.toIso8601String(),
      'changes': [
        for (final edit in reviewedFiles)
          if (edit.changed && edit.path != preference?.path)
            {
              'file': p.isWithin(env.root, edit.path) ? p.relative(edit.path, from: env.root).replaceAll(r'\', '/') : p.basename(edit.path),
              'detail': edit.changedRange(),
              ...affectedShowChannels(edit),
            },
      ],
    };
  }

  e.api.post('/api/rig/review', (req) => rigPlan(req, preview: true));
  e.api.post('/api/rig/apply', queue: const Queueable("Tonight's Rig"), (req) => rigPlan(req, preview: false));

  e.api.post('/api/rt/install', queue: const Queueable('RIG ID button'), (req) => rtInstall(e.show()));

  e.api.post('/api/rt/apply', queue: const Queueable('Rig Test (2D view)'), (req) {
    final assign = psMap<String>();
    final slot = RegExp(r'^(tl|tr|tm|bl|br|bm)-(l|r)$', caseSensitive: false);
    if (psTruthy(req.body['assign'])) {
      for (final MapEntry(:key, :value) in _properties(req.body['assign']).entries) {
        final id = bodyText(value);
        if (slot.hasMatch(key) && _digits.hasMatch(id)) assign[key] = id;
      }
    }
    if (assign.isEmpty) throw ToolError('Put at least one mover on a truss.');
    final env = e.show();
    var out = rtApply(env, assign, extra: psTruthy(req.body['extra']));
    if (psTruthy(req.body['rig'])) {
      String? last(String prefix) => out.split('\n').where((l) => RegExp('^$prefix: [\\d,]+\$').hasMatch(l)).lastOrNull?.substring(prefix.length + 2);
      final rigHeads = last('RIGHEADS');
      var layoutOut = '';
      if (rigHeads != null) {
        final layout = _layout(layoutStore(), env, rigHeadIds([rigHeads]));
        layoutOut = layout.out;
        try {
          out += "\n\n  Tonight's Rig:\n${rigApply(env, rigHeadIds([rigHeads]), leave: layout.scenes)}";
        } on ToolError catch (x) {
          out += "\n\n  Tonight's Rig NOT updated: ${x.message}";
        }
      }
      final skipHeads = last('SKIPHEADS');
      if (skipHeads != null) out += '\n${_updateSkipFlash(env, skipHeads.split(','))}';
      out += layoutOut;
    } else {
      // the heads moved but which are hung didn't change: the beat scenes and views follow
      final hung = RigState.read(env).hung ?? [for (final m in showMovers(env)) m.id];
      out += _layout(layoutStore(), env, hung).out;
    }
    return out;
  });
}

/// The beat scenes, the 2D view and the 3D view follow the hung heads
/// ([rigLayoutApply]). The report starts with a blank line. A failure is
/// reported, not thrown, so the rest of the save still goes ahead.
///
/// New in the Flutter app.
({String out, Set<String> scenes}) _layout(
  VizRigLayout store,
  ShowEnv env,
  List<String> heads, [
  List<RigPlace>? places,
  bool strict = false,
  RigSceneScope? scope,
]) {
  try {
    final linked = places != null && places.isNotEmpty ? store.move(env, heads, places, scope: scope) : store.sync(env, hung: heads, scope: scope);
    final r =
        linked ??
        rigLayoutApply(
          env,
          heads,
          places: places?.map((p) => (id: p.id, x: p.x!, y: p.y!, h: p.h)).toList(),
          selected: scope?.selected,
          allMovers: scope?.allMovers ?? const {},
        );
    final origin = linked == null ? 'from where the heads are in the 2D view' : 'from the venue layout';
    return (out: '\n\n  Beat scenes and views ($origin):\n${r.out}', scenes: r.scenes);
  } on ToolError catch (x) {
    if (strict) rethrow;
    return (out: '\n\n  Beat scenes and views NOT updated: ${x.message}', scenes: <String>{});
  }
}

/// SKIP FLASH follows the hung heads too. It needs 2 or more.
///
/// Port of `Update-SkipFlash`. Starts with a line break, like the old one.
String _updateSkipFlash(ShowEnv env, List<String> heads, {bool strict = false}) {
  final ids = heads.where(_digits.hasMatch).toList();
  if (ids.length < 2) return '\n  SKIP FLASH not changed (it needs at least 2 heads)';
  final String out;
  try {
    out = skipApply(env, ids);
  } on ToolError catch (x) {
    // Some shows do not have this optional scene. Refuse malformed scenes.
    if (strict && !x.message.startsWith('Scene for the SKIP FLASH button not found')) rethrow;
    return '\n  SKIP FLASH NOT updated: ${x.message}';
  }
  return out.contains('nothing to change') ? '\n  SKIP FLASH already flashes these ${ids.length} heads' : '\n  SKIP FLASH now flashes ${ids.length} heads';
}

/// `$x.PSObject.Properties` of a value decoded from a request: an object's
/// fields. Text and lists have their .NET properties (`Length`, `Count`...),
/// none of them a head or a truss, so they stand in as one such name.
/// Numbers and true/false have none.
Map<String, Object?> _properties(Object? v) => switch (v) {
  Map m => m.cast<String, Object?>(),
  String _ => const {'Length': null},
  List _ => const {'Length': null},
  _ => const {},
};

/// The Room layout grid's places from a save, or null when it sent none.
/// New in the Flutter app.
List<RigPlace>? _places(Object? body) {
  if (body is! List) return null;
  return [
    for (final p in body)
      if (p case {'id': final Object id, 'x': final num x, 'y': final num y} && final Json j when x.isFinite && y.isFinite)
        RigPlace(
          id: '$id',
          label: '',
          x: x.round(),
          y: y.round(),
          h: switch (j['h']) {
            final num h when h.isFinite => h.toDouble(),
            _ => defaultHeight,
          },
          positionFeet: j['positionFeet'] == null ? null : vizVector(j, 'positionFeet'),
        ),
  ].where((p) => _digits.hasMatch(p.id)).toList();
}
