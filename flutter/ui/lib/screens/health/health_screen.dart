import 'package:flutter/material.dart';
import 'package:sx_api/sx_api.dart';

import '../../app_state.dart';
import '../../theme.dart';
import '../../widgets/sx_widgets.dart';
import '../rig/control_help.dart';
import 'issue_row.dart';

const _keepFix = ControlTip('Delete revert backup', 'Permanently remove the backup for this fix.');
const _revertFix = ControlTip('Revert', 'Use the saved backup to undo this fix.');

/// Health Check: problems in the show, with fixes that can be applied,
/// reverted or kept. Checking changes nothing.
class HealthScreen extends StatefulWidget {
  const HealthScreen(BuildContext _, {super.key});

  @override
  State<HealthScreen> createState() => _HealthScreenState();
}

class _HealthScreenState extends State<HealthScreen> with ShowWatcher {
  HealthReport? _data;
  var _error = '';
  var _loading = true;
  var _notesOpen = false;
  var _appliedOpen = false;

  @override
  void initState() {
    super.initState();
    _load();
  }

  // The old poll read the health check again after the queue ran and when
  // ShowXpress closed. It holds no edits, so it always reads again.
  @override
  void onQueueRan() => _load();

  @override
  void onSxClosed() => _load();

  Future<void> _load() async {
    setState(() => _loading = true);
    final client = AppScope.read(context).client;
    try {
      final d = await client.health();
      if (!mounted) return;
      setState(() {
        _data = d;
        _error = '';
      });
    } on ApiException catch (e) {
      if (!mounted) return;
      setState(() {
        _data = null;
        _error = e.message;
      });
    } finally {
      if (mounted) setState(() => _loading = false);
    }
  }

  Future<void> _fix(HealthIssue i) async {
    final app = AppScope.read(context);
    final client = app.client;
    final ok = await askConfirm(context, 'Apply this fix?', confirmText(i.title, [i.advice, 'Look in Applied fixes to revert it.']), i.fix!.label);
    if (!ok || !mounted) return;
    // the other tabs' copies are stale too; this screen reloads with them (onSxClosed)
    await runSave(context, () => client.healthFix(i.fix!.key), what: 'fix', busy: 'Applying the fix.', after: () async => app.showEdited());
  }

  Future<void> _revert(AppliedFix a, {bool force = false}) async {
    final client = AppScope.read(context).client;
    if (!force) {
      final ok = await askConfirm(
        context,
        'Revert this fix?',
        confirmText(a.title, ['Puts back what "${a.label}" changed, exactly as it was before.']),
        'Revert',
      );
      if (!ok) return;
    }
    HealthRevert r;
    try {
      r = await client.healthRevert(a.id, force: force);
    } on ApiException catch (e) {
      r = HealthRevert(result: ToolResult.failed(e.message));
    }
    if (!mounted) return;
    if (r.result.ok && r.conflict.isNotEmpty) {
      final again = await askConfirm(
        context,
        'Changed since the fix',
        Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          mainAxisSize: MainAxisSize.min,
          children: [
            for (final c in r.conflict) Padding(padding: const EdgeInsets.only(bottom: 4), child: Text('- $c')),
            const SizedBox(height: 8),
            const Text('Reverting puts back the version from before the fix, so those later changes are lost too.'),
          ],
        ),
        'Revert anyway',
      );
      if (again && mounted) await _revert(a, force: true);
      return;
    }
    final app = AppScope.read(context);
    if (r.result.ok) app.showEdited();
    await app.refresh();
    app.showResult(resultOf(r.result, 'revert'));
  }

  Future<void> _keep(AppliedFix a) async {
    final client = AppScope.read(context).client;
    final ok = await askConfirm(
      context,
      'Delete revert backup?',
      confirmText('', ["The backup of ${a.title} is deleted, so it can't be reverted any more. The fix itself stays."]),
      'Delete revert backup',
    );
    if (!ok || !mounted) return;
    await runSave(context, () => client.healthKeep(a.id), what: 'keep', busy: 'Saving.', after: _load);
  }

  @override
  Widget build(BuildContext context) {
    final app = AppScope.of(context);
    final d = _data;
    return ScreenBody(
      bar: SaveBar(
        hint: app.sxOpen
            ? 'ShowXpress is open. A fix waits until it closes.'
            : 'Checking changes nothing. A fix changes only what it says, and can be reverted under Applied fixes.',
        actions: [FilledButton(onPressed: _loading ? null : _load, child: const Text('Check again'))],
      ),
      children: [
        // one row per problem, so a show with hundreds builds only those on screen
        SxListCard(
          children: [
            const SxHeader(
              'Show health check',
              actions: [
                ControlHelp('Health Check controls', [_keepFix, _revertFix]),
              ],
              sub:
                  'Looks through the whole show for things that have caused trouble before: missing scenes, broken beat settings, '
                  'APC pads that fire two buttons, colour chases that spin the wheel. Checking changes nothing. Each problem shows a '
                  "recommended fix; where the helper can do it for you there's a button, and every fix can be reverted.",
            ),
            Padding(
              padding: const EdgeInsets.only(top: 12),
              child: _loading
                  ? Text('Checking the show.', style: Sx.sub)
                  : _error.isNotEmpty
                  ? Text(_error, style: TextStyle(color: Sx.red, fontSize: 13))
                  : d == null
                  ? const SizedBox.shrink()
                  : _summary(d),
            ),
            if (!_loading && d != null) ..._issues(d),
            if (d != null && d.applied.isNotEmpty) ...[
              OutlinedButton(onPressed: () => setState(() => _appliedOpen = !_appliedOpen), child: Text('Applied fixes (${d.applied.length})')),
              if (_appliedOpen) _applied(app, d.applied),
            ],
          ],
        ),
      ],
    );
  }

  Widget _applied(AppState app, List<AppliedFix> applied) => Container(
    margin: const EdgeInsets.only(top: 12, bottom: 4),
    padding: const EdgeInsets.fromLTRB(14, 6, 14, 6),
    decoration: BoxDecoration(
      color: Sx.panel,
      border: Border.all(color: Sx.green.withValues(alpha: .35)),
      borderRadius: BorderRadius.circular(12),
    ),
    child: Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        for (final (i, a) in applied.indexed)
          IssueRow(
            level: 'done',
            first: i == 0,
            title: a.title,
            detail: '${a.label}, ${a.time}.',
            advice: app.sxBlocks ? 'Close ShowXpress to restore this backup.' : '',
            actions: [
              _revertFix.wrap(MiniButton('Revert', icon: Icons.undo, onPressed: app.sxBlocks || _loading ? null : () => _revert(a))),
              _keepFix.wrap(MiniButton('Delete revert backup', danger: true, onPressed: _loading ? null : () => _keep(a))),
            ],
          ),
      ],
    ),
  );

  Widget _summary(HealthReport d) {
    int count(String level) => d.issues.where((i) => i.level == level).length;
    final fixable = d.issues.where((i) => i.fix != null).length;
    TextSpan n(int v, Color c) => TextSpan(
      text: '$v',
      style: TextStyle(color: c, fontWeight: FontWeight.w700),
    );
    TextSpan b(String t) => TextSpan(
      text: t,
      style: TextStyle(color: Sx.text, fontWeight: FontWeight.w700),
    );
    return Text.rich(
      TextSpan(
        children: [
          const TextSpan(text: 'Checked '),
          b('${d.buttons}'),
          const TextSpan(text: ' buttons and '),
          b('${d.scenes}'),
          const TextSpan(text: ' scenes. '),
          n(count('error'), Sx.red),
          const TextSpan(text: ' problem(s) · '),
          n(count('warn'), Sx.amber),
          const TextSpan(text: ' warning(s) · '),
          n(count('info'), Sx.blue),
          const TextSpan(text: ' note(s)'),
          if (fixable > 0) ...[const TextSpan(text: ' · '), n(fixable, Sx.green), const TextSpan(text: ' can be fixed here')],
        ],
      ),
      style: TextStyle(fontSize: 13, color: Sx.dim),
    );
  }

  List<Widget> _issues(HealthReport d) {
    final main = d.issues.where((i) => i.level != 'info').toList(), notes = d.issues.where((i) => i.level == 'info').toList();
    final app = AppScope.read(context);
    final queued = {for (final item in app.status?.queue.items ?? const <QueueItem>[]) item.key};
    Widget row(HealthIssue issue, bool first) {
      final fix = issue.fix;
      final pending = fix != null && queued.contains('fix-${fix.key}');
      return IssueRow(
        level: issue.level,
        first: first,
        title: issue.title,
        detail: issue.detail,
        advice: pending ? 'Fix queued. It runs after ShowXpress closes.' : issue.advice,
        actions: [
          if (fix != null)
            MiniButton(
              pending
                  ? 'Queued'
                  : app.sxBlocks
                  ? 'Queue fix'
                  : fix.label,
              primary: !pending,
              onPressed: _loading || pending ? null : () => _fix(issue),
            ),
        ],
      );
    }

    return [
      const SizedBox(height: 10),
      if (main.isEmpty)
        Padding(
          padding: const EdgeInsets.symmetric(vertical: 6),
          child: Row(
            children: [
              Icon(Icons.check, size: 16, color: Sx.green),
              const SizedBox(width: 6),
              Text('No problems found.', style: TextStyle(color: Sx.green)),
            ],
          ),
        ),
      for (final (k, i) in main.indexed) row(i, k == 0),
      if (notes.isNotEmpty) ...[
        InkWell(
          onTap: () => setState(() => _notesOpen = !_notesOpen),
          child: Padding(
            padding: const EdgeInsets.symmetric(vertical: 8),
            child: Row(
              children: [
                Icon(_notesOpen ? Icons.expand_more : Icons.chevron_right, size: 18, color: Sx.dim),
                const SizedBox(width: 4),
                Text('${notes.length} note(s), probably fine', style: TextStyle(fontSize: 13, color: Sx.dim)),
              ],
            ),
          ),
        ),
        if (_notesOpen)
          for (final (k, i) in notes.indexed) row(i, k == 0),
      ],
    ];
  }
}
