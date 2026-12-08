import 'auto.dart';
import 'client.dart';
import 'json.dart';
import 'remote.dart';
import 'workspace.dart';

/// One save waiting for ShowXpress to close.
class QueueItem {
  const QueueItem({required this.key, required this.label});

  factory QueueItem.fromJson(Json j) => QueueItem(key: j.str('key'), label: j.str('label'));

  final String key;
  final String label;

  Json toJson() => {'key': key, 'label': label};
}

/// The save queue as the UI shows it.
class QueueInfo {
  const QueueInfo({this.items = const [], this.reopen = true, this.done});

  factory QueueInfo.fromJson(Json j) => QueueInfo(items: j.list('items', QueueItem.fromJson), reopen: j.boolean('reopen'), done: j.objOrNull('done'));

  final List<QueueItem> items;

  /// Whether ShowXpress opens again after the queue ran.
  final bool reopen;

  /// What the last run did (`at`, `results`, `reopened`, `reopenError`), until
  /// the UI has shown it and called `queueSeen`.
  final Json? done;

  Json toJson() => {
    'items': [for (final i in items) i.toJson()],
    'reopen': reopen,
    'done': done,
  };
}

/// What the UI polls every couple of seconds: is ShowXpress open, what is
/// queued, and who holds the lights.
class SxStatus {
  const SxStatus({
    required this.open,
    this.queue = const QueueInfo(),
    this.live = false,
    this.play = false,
    this.pend = false,
    this.photoLock = false,
    this.mcDuck = false,
    this.parkedCount = 0,
    this.auto,
    this.rem,
    this.workspace,
  });

  factory SxStatus.fromJson(Json j) => SxStatus(
    open: j.boolean('open'),
    queue: QueueInfo.fromJson(j.obj('q')),
    live: j.boolean('live'),
    play: j.boolean('play'),
    pend: j.boolean('pend'),
    photoLock: j.boolean('photoLock'),
    mcDuck: j.boolean('mcDuck'),
    parkedCount: j.integer('parkedCount'),
    auto: switch (j.objOrNull('auto')) {
      final a? => AutoStatus.fromJson(a),
      null => null,
    },
    rem: switch (j.objOrNull('rem')) {
      final r? => RemoteLast.fromJson(r),
      null => null,
    },
    workspace: switch (j.objOrNull('workspace')) {
      final w? => WorkspaceInfo.fromJson(w),
      null => null,
    },
  );

  /// ShowXpress is open.
  final bool open;
  final QueueInfo queue;

  /// Live aim is sending DMX.
  final bool live;

  /// SX Player is sending DMX.
  final bool play;

  /// Button presses are waiting for ShowXpress to open.
  final bool pend;

  /// Photographer-safe lock is active on SX Player.
  final bool photoLock;

  /// MC duck speech wash is active on SX Player.
  final bool mcDuck;

  /// Number of fixtures currently parked.
  final int parkedCount;

  /// Auto Show status, or null when it never ran since the engine started.
  final AutoStatus? auto;

  /// The last automatic press (see `RemoteLast`), or null.
  final RemoteLast? rem;
  final WorkspaceInfo? workspace;

  Json toJson() => {
    'open': open,
    'q': queue.toJson(),
    'live': live,
    'play': play,
    'pend': pend,
    'photoLock': photoLock,
    'mcDuck': mcDuck,
    'parkedCount': parkedCount,
    'auto': auto?.toJson(),
    'rem': rem?.toJson(),
    'workspace': ?workspace?.toJson(),
  };
}

extension StatusApi on SxClient {
  /// ShowXpress, the queue and what plays. Remembers whether ShowXpress is
  /// open, so saves made meanwhile ask to be queued ([SxClient.sxOpen]).
  Future<SxStatus> status() async {
    final s = await get('/api/sx', SxStatus.fromJson);
    sxOpen = s.open;
    return s;
  }

  Future<ToolResult> sxLaunch() => run('/api/sx/launch');

  /// [force] kills ShowXpress without saving. [live] says live
  /// aim or the SX Player wants the DMX interface next, so the save queue
  /// holds off reopening ShowXpress (for up to 180 seconds).
  /// After a force close the next saves run straight away, as the old page.
  Future<ToolResult> sxClose({bool force = false, bool live = false}) async {
    final r = await run('/api/sx/close', {'force': force, 'live': live});
    if (force && r.ok) sxOpen = false;
    return r;
  }

  /// Drops one queued save, or all of them with key `*`.
  Future<ToolResult> queueCancel(String key) => run('/api/queue/cancel', {'key': key});

  Future<ToolResult> queueReopen(bool on) => run('/api/queue/reopen', {'on': on});

  /// Tells the engine the UI has shown the last queue run's results.
  Future<ToolResult> queueSeen() => run('/api/queue/seen');
}
