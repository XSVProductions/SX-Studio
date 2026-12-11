import 'package:flutter/material.dart';
import 'package:sx_api/sx_api.dart';

import '../../app_state.dart';
import '../../theme.dart';
import '../../widgets/sx_widgets.dart';
import '../aim/aim_scope_dialog.dart';

/// The load-in walk: each head lights white in turn, its address shown, and
/// the crew marks it OK or Dead, or flips its pan or tilt. Flips save through
/// Tonight's Rig (review, then queued while ShowXpress is open); dead heads
/// can be parked. New in SX Studio.
class LoadInCard extends StatefulWidget {
  const LoadInCard({super.key, this.transport});

  /// Lets Rig Test pin End walk while the fixture map scrolls.
  final ValueNotifier<({bool active, VoidCallback? end})>? transport;

  @override
  State<LoadInCard> createState() => _LoadInCardState();
}

class _LoadInCardState extends State<LoadInCard> {
  LoadInInfo? _info;
  var _error = '';
  var _busy = false;

  late final AppState _app = AppScope.read(context);
  SxClient get _client => _app.client;

  @override
  void initState() {
    super.initState();
    _app.polled.addListener(_poll);
    WidgetsBinding.instance.addPostFrameCallback((_) => _poll());
  }

  @override
  void dispose() {
    _app.polled.removeListener(_poll);
    super.dispose();
  }

  var _reading = false;
  var _action = 0;

  Future<void> _poll() async {
    if (!mounted || _app.tab != 'rt' || _reading || _busy) return;
    final action = _action;
    _reading = true;
    try {
      final info = await _client.loadIn();
      if (mounted && action == _action) {
        setState(() => _info = info);
        _publishTransport();
      }
    } on ApiException {
      // Keep End walk available based on the last confirmed walk state.
    } finally {
      _reading = false;
    }
  }

  void _end() => _run(_client.loadInEnd);

  void _publishTransport() {
    final active = _info?.on == true;
    widget.transport?.value = (active: active, end: active && !_busy ? _end : null);
  }

  Future<void> _run(Future<LoadInInfo> Function() call) async {
    if (_busy) return;
    _action++;
    setState(() => _busy = true);
    _publishTransport();
    try {
      final info = await call();
      if (mounted) {
        setState(() {
          _info = info;
          _error = '';
        });
      }
    } on ApiException catch (e) {
      if (mounted) setState(() => _error = e.message);
    } finally {
      if (mounted) {
        setState(() => _busy = false);
        _publishTransport();
      }
    }
  }

  Future<void> _park(List<LoadInHead> dead) async {
    try {
      final now = await _client.gigSafety();
      await _client.setParkedHeads({...now.safety.parkedIds, for (final h in dead) h.id}.toList()..sort());
      if (mounted) setState(() => _error = '');
      if (mounted) AppScope.read(context).showResult(SaveResult(ResultTone.ok, 'Dead heads parked', text: [dead.map((h) => h.name).join(', ')]));
    } on ApiException catch (e) {
      if (mounted) setState(() => _error = e.message);
    }
  }

  /// Saves the flips through Tonight's Rig, with the hung heads as they are.
  Future<void> _saveFlips(List<LoadInHead> flips) async {
    final app = AppScope.read(context);
    try {
      final rig = await app.client.rig();
      final heads = [
        for (final h in rig.heads)
          if (h.on) h.id,
      ];
      final walked = {for (final h in flips) h.id: h.flip};
      final flip = <String, Flip>{for (final h in rig.heads) h.id: (pan: h.rp != (walked[h.id]?.pan ?? false), tilt: h.rt != (walked[h.id]?.tilt ?? false))};
      Future<Json> review([List<String>? scenes, List<String>? all]) => app.client.rigReview(heads, flip, scenes: scenes, allMovers: all);
      final initial = await review();
      if (!mounted) return;
      final scope = await showSceneScope(
        context,
        initial: initial,
        load: (scenes, allMovers, _) => review(scenes, allMovers),
        client: app.client,
        sxOpen: app.sxBlocks,
        rig: true,
      );
      if (!mounted || scope == null) return;
      await runSave(
        context,
        () => app.client.rigApply(heads, flip, review: scope.revision, reviewedAt: scope.reviewedAt, scenes: scope.scenes, allMovers: scope.allMovers),
        what: 'rig',
        busy: 'Saving the flipped heads.',
        after: () async => app.showEdited(),
      );
    } on ApiException catch (e) {
      if (mounted) setState(() => _error = e.message);
    }
  }

  @override
  Widget build(BuildContext context) {
    final info = _info;
    final app = AppScope.of(context);
    final h = info?.current;
    final walking = info?.on == true;
    final canStart = app.connected && app.status?.play == true && !app.sxBlocks;
    return SxCard(
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          SxHeader(
            'Load-in walk',
            sub: walking && h != null ? 'Head ${info!.at + 1} of ${info.heads.length}' : 'Light one fixture at a time and check its address and movement.',
            actions: [if (walking && widget.transport == null) OutlinedButton(onPressed: _busy ? null : _end, child: const Text('End walk'))],
          ),
          const SizedBox(height: 10),
          if (walking && h != null) ...[
            Text(h.name, style: Sx.title),
            const SizedBox(height: 2),
            Text(
              h.where,
              style: TextStyle(color: Sx.text, fontSize: 16, fontWeight: FontWeight.w600),
            ),
            if (h.moves)
              Padding(
                padding: const EdgeInsets.only(top: 4),
                child: Text('It pans one way, then tilts, then comes back. If it turns the other way to the rest, flip it.', style: Sx.sub),
              ),
            const SizedBox(height: 12),
            Wrap(
              spacing: 10,
              runSpacing: 10,
              children: [
                FilledButton(onPressed: _busy ? null : () => _run(() => _client.loadInMark('ok')), child: const Text('OK')),
                FilledButton(style: sxDangerStyle(), onPressed: _busy ? null : () => _run(() => _client.loadInMark('dead')), child: const Text('Dead')),
                if (h.canFlip) ...[
                  MiniButton(
                    h.flip.pan ? 'Pan flipped' : 'Flip Pan',
                    primary: h.flip.pan,
                    onPressed: _busy ? null : () => _run(() => _client.loadInFlip('pan')),
                  ),
                  MiniButton(
                    h.flip.tilt ? 'Tilt flipped' : 'Flip Tilt',
                    primary: h.flip.tilt,
                    onPressed: _busy ? null : () => _run(() => _client.loadInFlip('tilt')),
                  ),
                ],
                MiniButton('Back', onPressed: _busy || info!.at == 0 ? null : () => _run(() => _client.loadInGo(info.at - 1))),
              ],
            ),
          ] else if (!walking)
            Wrap(
              spacing: 10,
              runSpacing: 10,
              children: [
                FilledButton(
                  onPressed: _busy || !canStart ? null : () => _run(() => _client.loadInStart()),
                  child: Text(info != null && info.checked > 0 ? 'Walk again' : 'Start the walk'),
                ),
                if (!canStart) ...[
                  OutlinedButton(onPressed: () => app.go('lab'), child: const Text('Open Player')),
                  Text(
                    !app.connected
                        ? 'Player status is unavailable.'
                        : app.sxBlocks
                        ? 'Close ShowXpress first.'
                        : 'Start SX Player first.',
                    style: Sx.sub,
                  ),
                ],
              ],
            ),
          if (info != null && info.heads.isNotEmpty) ...[
            const SizedBox(height: 12),
            Wrap(
              spacing: 6,
              runSpacing: 6,
              children: [
                for (final (i, head) in info.heads.indexed)
                  _HeadChip(i: i, head: head, lit: walking && i == info.at, onTap: _busy || !walking ? null : () => _run(() => _client.loadInGo(i))),
              ],
            ),
          ],
          if (info != null && !info.on && info.checked > 0) ..._summary(info),
          if (info?.error case final e? when e.isNotEmpty)
            Padding(
              padding: const EdgeInsets.only(top: 8),
              child: Text(e, style: TextStyle(color: Sx.amberText)),
            ),
          ErrorBox(_error),
        ],
      ),
    );
  }

  List<Widget> _summary(LoadInInfo info) {
    final ok = info.heads.where((h) => h.mark == 'ok').length;
    final dead = info.dead, flips = info.flips;
    return [
      const SizedBox(height: 12),
      Text(
        [
          'Walked ${info.checked} of ${info.heads.length} heads: $ok OK.',
          if (dead.isNotEmpty) 'Dead: ${dead.map((h) => h.name).join(', ')}.',
          if (flips.isNotEmpty) 'To flip: ${flips.map((h) => h.name).join(', ')}.',
        ].join(' '),
        style: TextStyle(color: Sx.text),
      ),
      if (dead.isNotEmpty || flips.isNotEmpty) ...[
        const SizedBox(height: 10),
        Wrap(
          spacing: 10,
          runSpacing: 10,
          children: [
            if (dead.isNotEmpty) MiniButton('Park dead heads', onPressed: () => _park(dead)),
            if (flips.isNotEmpty) MiniButton('Save flips', primary: true, onPressed: () => _saveFlips(flips)),
          ],
        ),
      ],
    ];
  }
}

class _HeadChip extends StatelessWidget {
  const _HeadChip({required this.i, required this.head, required this.lit, this.onTap});

  final int i;
  final LoadInHead head;
  final bool lit;
  final VoidCallback? onTap;

  @override
  Widget build(BuildContext context) {
    final colour = switch (head.mark) {
      'ok' => Sx.green,
      'dead' => Sx.red,
      _ => Sx.line,
    };
    return Tooltip(
      message: '${head.name}, ${head.where}',
      child: InkWell(
        onTap: onTap,
        borderRadius: BorderRadius.circular(8),
        child: Container(
          constraints: const BoxConstraints(minWidth: 34),
          padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 5),
          decoration: BoxDecoration(
            color: lit ? Sx.accent.withValues(alpha: .25) : Sx.panel,
            border: Border.all(color: lit ? Sx.accent : colour, width: lit || head.mark.isNotEmpty ? 2 : 1),
            borderRadius: BorderRadius.circular(8),
          ),
          child: Text(
            '${i + 1}',
            textAlign: TextAlign.center,
            style: TextStyle(color: Sx.text, fontWeight: FontWeight.w600),
          ),
        ),
      ),
    );
  }
}
