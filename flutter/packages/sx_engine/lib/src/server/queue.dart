import 'dart:async';
import 'dart:convert';
import 'dart:io';

import 'package:sx_api/sx_api.dart';

import '../ps_compat.dart';
import 'api.dart';
import 'engine.dart' show runRoute;

class _Item {
  _Item(this.key, this.label, this.route, this.request, this.state, this.batch);

  final String key;
  final String label;
  final ApiRoute route;
  final ApiRequest request;

  /// What the show capture saw when the save was queued, or null.
  final Json? state;

  /// The import this save belongs to, so a failed part stops the rest.
  final String? batch;

  Json toJson() => {
    'key': key,
    'label': label,
    'path': route.path,
    'body': request.body,
    'query': request.query,
    'fromPhone': request.fromPhone,
    if (state != null) 'state': state,
    if (batch != null) 'batch': batch,
  };
}

/// Saves waiting for ShowXpress to close.
///
/// While ShowXpress is open, a save in any tab is queued. Once ShowXpress has
/// been closed for a few seconds (it rewrites live.ini as it closes) the queue
/// runs in order, Google Drive import first and sync last, and ShowXpress is
/// opened again. A later save of the same thing replaces the earlier one.
///
/// With a [file] the queue is kept on disk too, so saves still waiting when
/// the app quits or crashes are there again after [restore]. Each one still
/// checks the show before it runs, so a show changed in between refuses it.
///
/// Port of the QUEUE block in `df_aim_gui.ps1`.
class SaveQueue {
  SaveQueue({required this.sxOpen, required this.busy, required this.reopenSx, this.runSave = runRoute, this.capture, this.recheck, this.file});

  /// Runs a queued save. The engine's `runSave`, so save watchers see it.
  final Future<Json> Function(ApiRoute route, ApiRequest req) runSave;

  /// What a save checks later, taken when it is queued: plain JSON so it can
  /// be kept on disk. [recheck] reads it back just before the save runs.
  final Json Function(ApiRoute route)? capture;
  final String? Function(ApiRoute route, Json state)? recheck;

  /// Where the waiting saves are kept, or null to keep them in memory only.
  final String Function()? file;

  final bool Function() sxOpen;

  /// True while live aim or the player holds the DMX interface. The queue
  /// waits for it.
  final bool Function() busy;
  final Future<ToolResult> Function() reopenSx;

  final _items = <_Item>[];

  /// Taken out of [_items] by [run] and not started yet.
  final _left = <_Item>[];
  final _batchIds = Expando<String>();
  var _nextBatch = 0;
  var _closedTicks = 0;
  var _running = false;

  /// Whether ShowXpress was seen open since the app started. Saves restored
  /// from disk with ShowXpress already closed do not open it afterwards.
  var _sxSeen = false;

  /// Whether to open ShowXpress again after the queue ran.
  bool reopen = true;

  /// What the last run did, until the UI has seen it.
  Json? done;

  bool get isEmpty => _items.isEmpty;

  /// There are queued or currently executing show writes.
  bool get hasWork => _running || !isEmpty;

  /// Queues a save and returns the answer the UI gets instead of the tool's.
  Json add(ApiRoute route, Json body, {Map<String, String> query = const {}, bool fromPhone = false, Object? batch}) {
    final q = route.queue!;
    final key = q.key?.call(body) ?? route.path;
    final detail = q.detail?.call(body) ?? '';
    final label = detail.isEmpty ? q.label : '${q.label} $detail';
    final state = q.guard == null ? capture?.call(route) : null;
    final batchId = batch == null ? null : (batch is String ? batch : _batchIds[batch] ??= 'b${DateTime.now().microsecondsSinceEpoch}-${_nextBatch++}');
    final before = _items.length;
    _items.removeWhere((i) => psEq(i.key, key));
    final replaced = _items.length != before;
    _items.add(_Item(key, label, route, ApiRequest(body: body, query: query, fromPhone: fromPhone), state, batchId));
    _save();
    return {'ok': true, 'queued': true, 'replaced': replaced, 'label': label, 'out': '', 'error': ''};
  }

  /// Drops the queued save with [key] (case ignored), or all of them for `*`.
  /// Port of `/api/queue/cancel`.
  void cancel(String key) {
    _items.removeWhere((i) => psEq(i.key, key) || key == '*');
    _save();
  }

  Json info() => {
    'items': [
      for (final i in _items) {'key': i.key, 'label': i.label},
    ],
    'reopen': reopen,
    'done': done,
  };

  /// Puts back the saves kept on disk, behind any queued since. [find] looks
  /// a route up by path; a save whose route is gone is dropped. Returns how
  /// many came back.
  int restore(ApiRoute? Function(String path) find) {
    final path = file?.call();
    if (path == null) return 0;
    final f = File(path);
    final back = <_Item>[];
    try {
      if (!f.existsSync()) return 0;
      final raw = jsonDecode(f.readAsStringSync());
      final list = raw is Map ? raw['items'] : null;
      for (final it in list is List ? list : const []) {
        if (it is! Map) continue;
        final route = find('${it['path'] ?? ''}');
        final body = it['body'];
        if (route == null || route.queue == null || body is! Map) continue;
        final query = it['query'];
        final state = it['state'];
        back.add(
          _Item(
            '${it['key'] ?? route.path}',
            '${it['label'] ?? route.queue!.label}',
            route,
            ApiRequest(
              body: body.cast<String, Object?>(),
              query: query is Map ? {for (final e in query.entries) '${e.key}': '${e.value}'} : const {},
              fromPhone: it['fromPhone'] == true,
            ),
            state is Map ? state.cast<String, Object?>() : null,
            it['batch'] is String ? it['batch'] as String : null,
          ),
        );
      }
    } on FormatException {
      // a damaged file: nothing comes back, and the next save rewrites it
    } on FileSystemException {
      return 0;
    }
    // a save queued since start replaces the older one of the same thing
    final fresh = back.where((b) => !_items.any((i) => psEq(i.key, b.key))).toList();
    _items.insertAll(0, fresh);
    _save();
    return fresh.length;
  }

  void _save() {
    final path = file?.call();
    if (path == null) return;
    final f = File(path);
    try {
      final all = [..._left, ..._items];
      if (all.isEmpty) {
        if (f.existsSync()) f.deleteSync();
        return;
      }
      final tmp = File('$path.tmp');
      tmp.parent.createSync(recursive: true);
      tmp.writeAsStringSync(
        jsonEncode({
          'version': 1,
          'items': [for (final i in all) i.toJson()],
        }),
        flush: true,
      );
      tmp.renameSync(path);
    } on FileSystemException {
      // kept in memory still; only a restart would lose it
    } on JsonUnsupportedObjectError {
      // a body that is not plain JSON stays in memory only
    }
  }

  /// Why [it] must not run now, or null.
  String? _check(_Item it) {
    final guard = it.route.queue?.guard;
    if (guard != null) return guard(it.request.body);
    final check = recheck;
    if (check == null) return null;
    final state = it.state;
    if (state == null) return 'The queued save could not be checked. Review the save and submit it again.';
    return check(it.route, state);
  }

  /// Called about once a second.
  Future<void> step() async {
    if (_running) return;
    final open = sxOpen();
    if (open) _sxSeen = true;
    if (_items.isEmpty || open || busy()) {
      _closedTicks = 0;
      return;
    }
    // give ShowXpress time to finish writing the show
    if (++_closedTicks < 4) return;
    await run(reopen: reopen && _sxSeen);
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
      _left.addAll(items);
      _closedTicks = 0;
      final results = <Json>[];
      Object? lastBatch;
      var batchOk = false;
      for (final it in items) {
        // off the disk before it starts: a crash mid-write must not replay it
        _left.remove(it);
        _save();
        String? error;
        try {
          final sameBatch = it.batch != null && it.batch == lastBatch;
          error = sxOpen() || busy()
              ? 'ShowXpress or live output restarted. Review the save and submit it again.'
              : sameBatch
              ? (batchOk ? null : 'An earlier part of this import failed. Review the import and submit it again.')
              : _check(it);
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
      _left.clear();
      _running = false;
      _save();
    }
  }
}
