import 'package:flutter/material.dart';
import 'package:sx_api/sx_api.dart';

import '../../app_state.dart';
import '../../theme.dart';
import '../../sx_control.dart';
import '../../widgets/sx_widgets.dart';
import '../health/issue_row.dart';
import '../rig/control_help.dart';
import '../settings/settings_bits.dart' show whenText;

/// Pre-show Check: the show, the gear and the laptop in one look, plus lines
/// for the Health Check and the Google Drive backup. Checking changes nothing.
class PreScreen extends StatefulWidget {
  const PreScreen(BuildContext _, {super.key});

  @override
  State<PreScreen> createState() => _PreScreenState();
}

/// The Health Check line the old page added third in the list.
PreItem? healthLine(HealthReport? h) {
  if (h == null) return null;
  final e = h.issues.where((i) => i.level == 'error').length, w = h.issues.where((i) => i.level == 'warn').length;
  const fix = PreFix(key: 'tab:health', label: 'Open Health Check');
  if (e > 0) {
    return PreItem(
      group: 'Show',
      level: 'error',
      title: 'Health Check: $e ${e == 1 ? 'problem' : 'problems'} in the show',
      detail: w > 0 ? '$w ${w == 1 ? 'warning' : 'warnings'} too.' : '',
      advice: 'Open the Health Check tab and look at the red ones.',
      fix: fix,
    );
  }
  if (w > 0) {
    return PreItem(
      group: 'Show',
      level: 'warn',
      title: 'Health Check: $w ${w == 1 ? 'warning' : 'warnings'}',
      detail: 'No real problems.',
      advice: 'Have a look in the Health Check tab if you have time.',
      fix: fix,
    );
  }
  return const PreItem(group: 'Show', level: 'ok', title: 'Health Check: no problems in the show');
}

/// The Google Drive line the old page added last in the list.
PreItem? driveLine(DriveInfo? g, {DateTime? now}) {
  if (g == null) return null;
  if (!g.found) {
    return const PreItem(
      group: 'Show',
      level: 'info',
      title: 'Google Drive not found on this laptop',
      detail: "The show can't be backed up to Google Drive > AWAAZ > Lighting.",
      advice: 'Install Google Drive for desktop and sign in.',
    );
  }
  final n = now ?? DateTime.now(), last = DateTime.tryParse(g.last);
  if (last != null && last.year == n.year && last.month == n.month && last.day == n.day) {
    return PreItem(
      group: 'Show',
      level: 'ok',
      title: 'Backed up to Google Drive ${whenText(g.last, now: n)}',
    );
  }
  return PreItem(
    group: 'Show',
    level: 'warn',
    title: g.last.isNotEmpty ? 'Last backed up to Google Drive ${whenText(g.last, now: n)}' : 'Show not backed up to Google Drive yet',
    detail: 'A copy in Google Drive > AWAAZ > Lighting saves the night if this laptop dies.',
    advice: 'Close ShowXpress (save first), sync, then open it again.',
    fix: const PreFix(key: 'gsync', label: 'Sync now'),
  );
}

const _checkTip = ControlTip('Check again', 'Read the current show, devices and computer settings again.');
const _syncTip = ControlTip('Sync to Google Drive', 'Back up the current ShowXpress show to the Google Drive folder on this laptop.');

class _PreScreenState extends State<PreScreen> with ShowWatcher {
  List<PreItem>? _items;
  var _loading = true;
  DateTime? _at;
  DriveInfo? _drive;

  /// Whether the tab was on show at the last rebuild. The old page checked
  /// again each time the tab was opened.
  bool? _shown;

  @override
  void initState() {
    super.initState();
    _load();
  }

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    final shown = AppScope.of(context).tab == 'pre';
    if (shown && _shown == false && !_loading) _load();
    _shown = shown;
  }

  /// After the queue ran the old page opened the tab on show again, which
  /// checks again when that is this one. Closing ShowXpress didn't.
  @override
  void onQueueRan() {
    if (AppScope.read(context).tab == 'pre') _load();
  }

  Future<({T? value, String? error})> _check<T>(Future<T> Function() read) async {
    try {
      return (value: await read(), error: null);
    } on ApiException catch (error) {
      return (value: null, error: error.message);
    }
  }

  PreItem _failed(String name, String error, {String group = 'Show'}) => PreItem(
    group: group,
    level: 'warn',
    title: "Couldn't check $name",
    detail: error,
    fix: const PreFix(key: 'retry', label: 'Retry'),
  );

  Future<void> _load() async {
    setState(() => _loading = true);
    final app = AppScope.read(context);
    final client = app.client;
    final health = app.standalone ? null : _check(client.health);
    final drive = app.standalone ? null : _check(client.gdrive);
    final pre = await _check(client.preshow);
    final h = await health, d = await drive;
    final items = [...?pre.value?.items];
    if (pre.error case final error?) items.add(_failed('output and show readiness', error, group: 'Output'));
    if (h?.error case final error?) items.add(_failed('Health Check', error));
    if (healthLine(h?.value) case final line?) items.add(line);
    if (d?.error case final error?) items.add(_failed('Google Drive backup', error));
    if (driveLine(d?.value) case final line?) items.add(line);
    if (!mounted) return;
    setState(() {
      _drive = d?.value;
      _items = items;
      _loading = false;
      _at = DateTime.now();
    });
  }

  static const _fixLabels = {
    'sleep': 'Keep PC awake on power',
    'usb': 'Apply USB power fix',
    'restart': 'Schedule PC restart',
    'gsync': 'Back up to Google Drive',
  };

  static const _ask = {
    'sleep': 'Sets "When plugged in, PC goes to sleep after" to Never.',
    'usb': 'Turns USB selective suspend off when plugged in, so Windows never powers down the APC mini or the DMX interface.',
    'restart': 'Windows restarts in 1 minute to finish its updates. Save your show and stop output first. To cancel the restart, run shutdown /a.',
  };

  Future<void> _fix(PreItem i) async {
    final app = AppScope.read(context);
    final key = i.fix!.key;
    if (key == 'retry') return _load();
    if (key.startsWith('tab:')) return app.go(key.substring(4));
    if (key == 'launch') return launchSx(context);
    if (key == 'gsync') return _sync();
    final ok = await askConfirm(context, i.title, confirmText('', [_ask[key] ?? '']), _fixLabels[key] ?? i.fix!.label);
    if (!ok || !mounted) return;
    await runSave(context, () => app.client.preshowFix(key), what: 'prefix', busy: 'Applying the fix.', after: _load);
  }

  Future<void> _sync() => runSave(context, AppScope.read(context).client.gdriveSync, what: 'gsync', busy: 'Copying the show to Google Drive.', after: _load);

  String _time(DateTime t) => '${t.hour % 12 == 0 ? 12 : t.hour % 12}:${t.minute.toString().padLeft(2, '0')} ${t.hour < 12 ? 'AM' : 'PM'}';

  @override
  Widget build(BuildContext context) {
    final app = AppScope.of(context);
    final items = _items;
    const outputHeading = 'Can the rig get light?';
    final groups = <String, List<PreItem>>{outputHeading: []};
    int priority(PreItem item) => switch (item.level) {
      'error' => 0,
      'warn' => 1,
      _ => 2,
    };
    for (final i in items ?? const <PreItem>[]) {
      final output = i.group == 'Output' || i.title.startsWith('DMX output') || i.title.startsWith('DMX interface') || i.title.startsWith('No DMX interface');
      groups.putIfAbsent(output ? outputHeading : i.group, () => []).add(i);
    }
    final output = groups[outputHeading]!;
    output.sort((a, b) => priority(a).compareTo(priority(b)));
    return ScreenBody(
      bar: SaveBar(
        hint: _at == null || items == null ? '' : 'Checked at ${_time(_at!)}.',
        actions: [
          _checkTip.wrap(FilledButton(onPressed: _loading ? null : _load, child: const Text('Check again'))),
          if (!app.standalone) _syncTip.wrap(OutlinedButton(onPressed: _drive?.found ?? false ? _sync : null, child: const Text('Sync to Google Drive'))),
        ],
      ),
      children: [
        SxCard(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              SxHeader(
                'Pre-show check',
                actions: [
                  ControlHelp('Pre-show controls', [_checkTip, if (!app.standalone) _syncTip]),
                ],
                sub: 'Check output, the show and the laptop before the gig.',
              ),
              Padding(
                padding: const EdgeInsets.only(top: 12),
                child: _loading
                    ? Text('Checking.', style: Sx.sub)
                    : items == null
                    ? const SizedBox.shrink()
                    : _summary(items),
              ),
              if (!_loading && _at != null) Text('Checked at ${_time(_at!)}', style: Sx.sub),
              if (!_loading && items != null)
                for (final g in groups.entries) ...[
                  Padding(
                    padding: const EdgeInsets.only(top: 14, bottom: 4),
                    child: Text(g.key == outputHeading ? g.key : g.key.toUpperCase(), style: g.key == outputHeading ? Sx.title : Sx.label),
                  ),
                  if (g.value.isEmpty) Text('Live output is unconfirmed. Check a fixture on the rig.', style: Sx.sub),
                  for (final (k, i) in g.value.indexed)
                    IssueRow(
                      level: i.level,
                      first: k == 0,
                      title: i.title,
                      detail: i.detail,
                      advice: i.fix?.key == 'launch' && app.status?.play == true
                          ? 'Use the output controls for a hand-over while SX Player is running.'
                          : i.level == 'ok'
                          ? ''
                          : i.advice,
                      actions: [
                        if (i.fix != null && i.level != 'ok')
                          MiniButton(
                            _fixLabels[i.fix!.key] ?? i.fix!.label,
                            primary: true,
                            onPressed: i.fix!.key == 'launch' && (app.sxOpen || app.status?.play == true) ? null : () => _fix(i),
                          ),
                      ],
                    ),
                ],
            ],
          ),
        ),
      ],
    );
  }

  Widget _summary(List<PreItem> items) {
    final e = items.where((i) => i.level == 'error').length, w = items.where((i) => i.level == 'warn').length;
    final base = TextStyle(fontSize: 13, color: Sx.dim);
    if (e > 0) {
      return Text.rich(
        TextSpan(
          children: [
            TextSpan(
              text: '$e ${e == 1 ? 'thing' : 'things'} to fix',
              style: TextStyle(color: Sx.red, fontWeight: FontWeight.w700),
            ),
            TextSpan(text: ' before the show, $w to check'),
          ],
        ),
        style: base,
      );
    }
    if (w > 0) {
      return Text.rich(
        TextSpan(
          children: [
            TextSpan(
              text: '$w ${w == 1 ? 'thing' : 'things'} to check',
              style: TextStyle(color: Sx.amberText, fontWeight: FontWeight.w700),
            ),
            const TextSpan(text: ', nothing broken'),
          ],
        ),
        style: base,
      );
    }
    return Row(
      children: [
        Icon(Icons.check, size: 16, color: Sx.green),
        const SizedBox(width: 6),
        Text(
          'All good, ready for the show',
          style: TextStyle(color: Sx.green, fontWeight: FontWeight.w700, fontSize: 13),
        ),
      ],
    );
  }
}
