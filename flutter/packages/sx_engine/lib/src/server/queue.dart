import 'dart:async';

import 'package:sx_api/sx_api.dart';

import '../ps_compat.dart';
import 'api.dart';
import 'engine.dart' show runRoute;

class _Item {
  _Item(this.key, this.label, this.route, this.request, this.check, this.batch);

  final String key;
  final String label;
  final ApiRoute route;
  final ApiRequest request;
  final String? Function()? check;
  final Object? batch;
}

/// Saves waiting for ShowXpress to close.
///
/// While ShowXpress is open, a save in any tab is queued. Once ShowXpress has
/// been closed for a few seconds (it rewrites live.ini as it closes) the queue
/// runs in order, Google Drive import first and sync last, and ShowXpress is
/// opened again. A later save of the same thing replaces the earlier one.
///
/// Port of the QUEUE block in `df_aim_gui.ps1`.
class SaveQueue {
  SaveQueue({required this.sxOpen, required this.busy, required this.reopenSx, this.runSave = runRoute, this.capture});

  /// Runs a queued save. The engine's `runSave`, so save watchers see it.
  final Future<Json> Function(ApiRoute route, ApiRequest req) runSave;
  final String? Function() Function(ApiRoute route)? capture;

  final bool Function() sxOpen;

  /// True while live aim or the player holds the DMX interface. The queue
  /// waits for it.
  final bool Function() busy;
  final Future<ToolResult> Function() reopenSx;

  final _items = <_Item>[];
  var _closedTicks = 0;
  var _running = false;

  /// Whether to open ShowXpress again after the queue ran.
  bool reopen = true;

  /// What the last run did, until the UI has seen it.
  Json? done;

  bool get isEmpty => _items.isEmpty;

  /// There are queued or currently executing show writes.
  bool get hasWork => _running || !isEmpty;

  /// Queues a save and returns the answer the UI gets instead of the tool's.
  /// Pass [check] to override the default show capture (used by E3 transfer).
  Json add(ApiRoute route, Json body, {Map<String, String> query = const {}, bool fromPhone = false, Object? batch, String? Function()? check}) {
    final q = route.queue!;
    final key = q.key?.call(body) ?? route.path;
    final detail = q.detail?.call(body) ?? '';
    final label = detail.isEmpty ? q.label : '${q.label} $detail';
    final guard = check ?? capture?.call(route);
    final before = _items.length;
    _items.removeWhere((i) => psEq(i.key, key));
    final replaced = _items.length != before;
    _items.add(_Item(key, label, route, ApiRequest(body: body, query: query, fromPhone: fromPhone), guard, batch));
    return {'ok': true, 'queued': true, 'replaced': replaced, 'label': label, 'out': '', 'error': ''};
  }

  /// Drops the queued save with [key] (case ignored), or all of them for `*`.
  /// Port of `/api/queue/cancel`.
  void cancel(String key) => _items.removeWhere((i) => psEq(i.key, key) || key == '*');

  Json info() => {
    'items': [
      for (final i in _items) {'key': i.key, 'label': i.label},
    ],
    'reopen': reopen,
    'done': done,
  };

  /// Called about once a second.
  Future<void> step() async {
    if (_running) return;
    if (_items.isEmpty || sxOpen() || busy()) {
      _closedTicks = 0;
      return;
    }
    // give ShowXpress time to finish writing the show
    if (++_closedTicks < 4) return;
    await run(reopen: reopen);
  }

  /// Runs everything queued now.
  Future<void> run({required bool reopen}) async {
    if (_running || sxOpen() || busy()) return;
    _running = true;
    try {
      bool isPath(_Item i, String path) => i.route.path == path;
      final items = [
        ..._items.where((i) => isPath(i, '/api/gdrive/import')),
        ..._items.where((i) => !isPath(i, '/api/gdrive/import') && !isPath(i, '/api/gdrive/sync')),
        ..._items.where((i) => isPath(i, '/api/gdrive/sync')),
      ];
      _items.clear();
      _closedTicks = 0;
      final results = <Json>[];
      Object? lastBatch;
      var batchOk = false;
      for (final it in items) {
        String? error;
        try {
          final sameBatch = it.batch != null && identical(it.batch, lastBatch);
          error = sxOpen() || busy()
              ? 'ShowXpress or live output restarted. Review the save and submit it again.'
              : sameBatch
              ? (batchOk ? null : 'An earlier part of this import failed. Review the import and submit it again.')
              : it.check?.call();
        } on Exception {
          error = 'The queued show could not be checked. Review the save and submit it again.';
        }
        final r = error == null ? await runSave(it.route, it.request) : {'ok': false, 'error': error};
        lastBatch = it.batch;
        batchOk = r['ok'] != false;
        results.add({'label': it.label, 'ok': r['ok'] != false, 'error': '${r['error'] ?? ''}', 'out': '${r['out'] ?? ''}'});
      }
      ToolResult? reopened;
      if (reopen) reopened = await reopenSx();
      done = {
        'at': DateTime.now().toIso8601String().substring(0, 19),
        'results': results,
        'reopened': reopened?.ok ?? false,
        'reopenError': reopened == null || reopened.ok ? '' : reopened.error,
      };
    } finally {
      _running = false;
    }
  }
}
