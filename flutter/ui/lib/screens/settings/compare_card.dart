import 'dart:async';

import 'package:flutter/material.dart';
import 'package:sx_api/sx_api.dart';

import '../../app_state.dart';
import '../../theme.dart';
import '../../widgets/sx_widgets.dart';

/// Which buttons a comparison tests.
enum CompareSet { playable, everything, different, picked }

/// The output comparison in ShowXpress settings: does the SX
/// Player send what ShowXpress sends? SX Studio presses each button in
/// ShowXpress, records the Art-Net it sends, plays the same button on the SX
/// Player and compares them channel by channel. New in the Flutter app.
class CompareCard extends StatefulWidget {
  const CompareCard({super.key});

  @override
  State<CompareCard> createState() => _CompareCardState();
}

class _CompareCardState extends State<CompareCard> {
  CompareInfo? _info;
  var _error = '';
  var _busy = false;
  var _set = CompareSet.playable;
  var _secs = 20;
  final _picked = <String>{};
  Timer? _poll;
  var _ticks = 0;

  /// How many rows of results the card shows before "See all".
  static const _shown = 8;

  @override
  void initState() {
    super.initState();
    _load();
    _poll = Timer.periodic(const Duration(seconds: 1), (_) {
      // every second while it runs, otherwise now and then for ShowXpress opening or closing
      if ((_info?.running ?? false) || ++_ticks % 4 == 0) _load(quiet: true);
    });
  }

  @override
  void dispose() {
    _poll?.cancel();
    super.dispose();
  }

  Future<void> _load({bool quiet = false}) async {
    final app = AppScope.read(context);
    if (app.standalone || (_busy && quiet)) return;
    try {
      final i = await app.client.compareInfo();
      if (!mounted) return;
      setState(() {
        _info = i;
        if (!quiet) _error = '';
      });
    } on ApiException catch (e) {
      if (mounted && !quiet) setState(() => _error = e.message);
    }
  }

  Future<void> _run(Future<CompareInfo> Function(SxClient c) call) async {
    setState(() => _busy = true);
    try {
      final i = await call(AppScope.read(context).client);
      if (mounted) {
        setState(() {
          _info = i;
          _error = '';
        });
      }
    } on ApiException catch (e) {
      if (mounted) setState(() => _error = e.message);
    }
    if (mounted) setState(() => _busy = false);
  }

  Future<void> _artNet(bool on) async {
    final client = AppScope.read(context).client;
    final CompareArtNetPreview preview;
    try {
      preview = await client.compareArtNetPreview(on);
    } on ApiException catch (error) {
      if (mounted) setState(() => _error = error.message);
      return;
    }
    if (!mounted) return;
    final ok = await showDialog<bool>(
      context: context,
      builder: (dialog) => AlertDialog(
        backgroundColor: Sx.panel,
        title: Text(on ? 'Enable ShowXpress Art-Net?' : 'Restore ShowXpress Art-Net settings?', style: Sx.title),
        scrollable: true,
        content: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            for (final file in preview.files) ...[
              SelectableText(file.path, style: Sx.sub),
              if (file.changed) ...[
                Text('Before', style: Sx.label),
                SelectableText(file.before.isEmpty ? 'No Art-Net settings' : file.before.join('\n')),
                Text('After', style: Sx.label),
                SelectableText(file.after.isEmpty ? 'No Art-Net settings' : file.after.join('\n')),
              ] else
                const Text('Already matches'),
              const SizedBox(height: 12),
            ],
            const Text('ShowXpress must be closed. If it is open, this write waits for it to close.'),
          ],
        ),
        actions: [
          MiniButton('Cancel', onPressed: () => Navigator.pop(dialog, false)),
          MiniButton('Write these files', primary: true, onPressed: () => Navigator.pop(dialog, true)),
        ],
      ),
    );
    if (ok != true || !mounted) return;
    await runSave(context, () => client.compareArtNet(on, preview.revision), busy: on ? 'Setting ShowXpress up.' : 'Putting ShowXpress back.', after: _load);
    await _load(quiet: true);
  }

  /// The titles [set] picks from [i], in board order.
  List<String> _titles(CompareInfo i, CompareSet set) {
    final bad = {
      for (final r in i.results)
        if (r.verdict != 'MATCH') r.title,
    };
    return [
      for (final b in i.buttons)
        if (switch (set) {
          CompareSet.playable => b.kind == 'scene' || b.kind == 'movement',
          CompareSet.everything => b.kind.isNotEmpty,
          CompareSet.different => bad.contains(b.title),
          CompareSet.picked => _picked.contains(b.title),
        })
          b.title,
    ];
  }

  Future<void> _pick(CompareInfo i) async {
    final got = await showDialog<Set<String>>(
      context: context,
      builder: (context) => _PickButtons(buttons: i.buttons, picked: _picked),
    );
    if (got == null || !mounted) return;
    setState(() {
      _picked
        ..clear()
        ..addAll(got);
      _set = CompareSet.picked;
    });
  }

  static String _length(int seconds) {
    if (seconds < 90) return 'about $seconds seconds';
    final m = (seconds / 60).round();
    if (m < 90) return 'about $m minutes';
    final h = m ~/ 60;
    return 'about $h hour${h == 1 ? '' : 's'} ${m % 60} minutes';
  }

  @override
  Widget build(BuildContext context) {
    final i = _info;
    final titles = i == null ? const <String>[] : _titles(i, _set);
    final canStart = i != null && !i.running && !_busy && i.artNetOn && titles.isNotEmpty;
    return SxCard(
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          SxHeader(
            'Compare with ShowXpress',
            sub:
                'Presses each button in ShowXpress and records what it sends, then plays the same button on the SX Player and compares them channel by channel. '
                'Shows where the SX Player still differs.',
            actions: [
              if (i != null && i.running)
                OutlinedButton(onPressed: _busy ? null : () => _run((c) => c.compareStop()), child: const Text('Stop'))
              else if (i != null)
                FilledButton(
                  onPressed: canStart ? () => _run((c) => c.compareStart(titles, secs: _secs)) : null,
                  child: const Text('Start'),
                ),
            ],
          ),
          ErrorBox(_error),
          if (i == null && _error.isEmpty)
            Padding(
              padding: const EdgeInsets.only(top: 14),
              child: Text('Reading the buttons.', style: Sx.sub),
            ),
          if (i != null) ...[
            if (i.running) _runningBox(i),
            if (!i.running && i.error.isNotEmpty) ErrorBox(i.error),
            GroupLabel('ShowXpress'),
            _setupRow(i),
            if (!i.running) ...[
              GroupLabel('Buttons'),
              Seg<CompareSet>(
                value: _set,
                options: const {
                  CompareSet.playable: 'Scenes and movements',
                  CompareSet.everything: 'Everything',
                  CompareSet.different: 'Different last time',
                  CompareSet.picked: 'Picked',
                },
                onChanged: (v) => v == CompareSet.picked ? _pick(i) : setState(() => _set = v),
              ),
              const SizedBox(height: 10),
              Wrap(
                spacing: 10,
                runSpacing: 8,
                crossAxisAlignment: WrapCrossAlignment.center,
                children: [
                  Text('Record each for', style: TextStyle(color: Sx.text, fontSize: 13)),
                  Seg<int>(value: _secs, options: const {10: '10 s', 20: '20 s', 30: '30 s'}, onChanged: (v) => setState(() => _secs = v)),
                  if (_set == CompareSet.picked) MiniButton('Change', onPressed: () => _pick(i)),
                ],
              ),
              const SizedBox(height: 8),
              Text(
                titles.isEmpty
                    ? switch (_set) {
                        CompareSet.different => 'Nothing was different last time.',
                        CompareSet.picked => 'No buttons picked.',
                        _ => 'No live buttons to compare.',
                      }
                    : '${titles.length} button${titles.length == 1 ? '' : 's'}, ${_length(titles.length * (_secs + 3))}.'
                          '${_set == CompareSet.everything ? ' Beat buttons step on the beat, so with no music they may not compare fairly.' : ''}',
                style: Sx.sub,
              ),
            ],
            if (i.results.isNotEmpty) ..._results(i),
          ],
        ],
      ),
    );
  }

  Widget _note(String text, Color color) => Container(
    width: double.infinity,
    margin: const EdgeInsets.only(bottom: 10),
    padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 10),
    decoration: Sx.tint(color),
    child: Text(text, style: TextStyle(color: Sx.text, fontSize: 13)),
  );

  Widget _setupRow(CompareInfo i) {
    final lines = <Widget>[
      if (!i.artNetOn)
        _note(
          "ShowXpress doesn't send Art-Net yet. Set up ShowXpress turns Art-Net on in its settings and sends every fixture to this computer as well as the lights. "
          'Your files are kept in SX Studio, to put back afterwards.${i.sxOpen ? ' ShowXpress is open, so it waits until you close it.' : ''}',
          Sx.amber,
        )
      else if (!i.running)
        _note(
          i.sxOpen
              ? 'ShowXpress is open. If it was opened before SX Studio started listening, it holds the Art-Net port and Start says so: then close ShowXpress (save first) and press Start again.'
              : 'Plug in its DMX interface, then press Start with ShowXpress closed. SX Studio listens for Art-Net first, then opens ShowXpress itself. '
                    'If ShowXpress shows an ArtNet listen error, click OK there: that is expected.',
          i.sxOpen ? Sx.blue : Sx.amber,
        ),
    ];
    final status = i.artNetOn ? 'Sends Art-Net to this computer${i.artNetChanged ? ' (set up by SX Studio)' : ''}.' : 'Not set up.';
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        ...lines,
        Wrap(
          spacing: 10,
          runSpacing: 8,
          crossAxisAlignment: WrapCrossAlignment.center,
          children: [
            Text('${i.sxOpen ? 'Open' : 'Closed'}. $status', style: TextStyle(color: Sx.text, fontSize: 13)),
            if (!i.artNetOn) FilledButton(onPressed: i.running || _busy ? null : () => _artNet(true), child: const Text('Set up ShowXpress')),
            if (i.artNetChanged) OutlinedButton(onPressed: i.running || _busy ? null : () => _artNet(false), child: const Text('Put ShowXpress back')),
          ],
        ),
      ],
    );
  }

  Widget _runningBox(CompareInfo i) => Container(
    width: double.infinity,
    margin: const EdgeInsets.only(top: 12),
    padding: const EdgeInsets.all(12),
    decoration: Sx.tint(Sx.accent),
    child: Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          i.stage.isNotEmpty
              ? i.stage
              : i.now.isEmpty
              ? 'Starting.'
              : 'Recording ${i.now}',
          style: TextStyle(color: Sx.text, fontSize: 15, fontWeight: FontWeight.w600),
        ),
        const SizedBox(height: 4),
        Text(
          '${i.done + 1 > i.total ? i.total : i.done + 1} of ${i.total}, ${_length((i.total - i.done) * (i.secs + 3))} to go. '
          'Leave ShowXpress alone until it is done.',
          style: Sx.sub,
        ),
      ],
    ),
  );

  Color _verdictColor(String v) => switch (v) {
    'MATCH' => Sx.green,
    'DIFFERENT' => Sx.red,
    _ => Sx.amber,
  };

  List<Widget> _results(CompareInfo i) {
    final match = i.results.where((r) => r.verdict == 'MATCH').length;
    final diff = i.results.where((r) => r.verdict == 'DIFFERENT').length;
    final none = i.results.length - match - diff;
    final bad = [
      for (final r in i.results)
        if (r.verdict != 'MATCH') r,
    ];
    return [
      GroupLabel(
        'Last comparison',
        count: i.results.length,
        trailing: i.results.length > _shown || (bad.length < i.results.length && bad.isNotEmpty)
            ? MiniButton('See all', onPressed: () => _showAll(i.results))
            : null,
      ),
      Text(
        '${i.when.isEmpty ? '' : '${i.when}: '}$match the same, $diff different${none > 0 ? ', $none not compared' : ''}.'
        '${bad.isEmpty ? ' The SX Player sends what ShowXpress sends.' : ''}',
        style: TextStyle(color: Sx.text, fontSize: 13),
      ),
      const SizedBox(height: 8),
      for (final r in bad.take(_shown)) _row(r),
      if (bad.length > _shown) Text('And ${bad.length - _shown} more.', style: Sx.sub),
      if (i.folder.isNotEmpty)
        Padding(
          padding: const EdgeInsets.only(top: 8),
          child: SelectableText('Recordings and the report: ${i.folder}', style: TextStyle(color: Sx.dim, fontSize: 12)),
        ),
    ];
  }

  Widget _row(CompareResult r) {
    final c = _verdictColor(r.verdict);
    final why = r.verdict == 'DIFFERENT'
        ? '${r.channels} channel${r.channels == 1 ? '' : 's'} differ${r.channels == 1 ? 's' : ''}${r.note.isEmpty ? '' : '. ${r.note}'}'
        : r.note;
    return InkWell(
      onTap: r.report.trim().isEmpty ? null : () => showReport(context, r.title, r.report),
      borderRadius: BorderRadius.circular(8),
      child: Padding(
        padding: const EdgeInsets.symmetric(vertical: 5),
        child: Row(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Container(
              width: 112,
              padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
              decoration: Sx.tint(c, radius: 6),
              child: Text(
                r.verdict == 'MATCH' ? 'SAME' : r.verdict,
                textAlign: TextAlign.center,
                style: TextStyle(color: Sx.text, fontSize: 11, fontWeight: FontWeight.w700, letterSpacing: .6),
              ),
            ),
            const SizedBox(width: 10),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    r.title,
                    style: TextStyle(color: Sx.text, fontSize: 13.5, fontWeight: FontWeight.w600),
                  ),
                  if (why.isNotEmpty) Text(why, style: TextStyle(color: Sx.dim, fontSize: 12)),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }

  Future<void> _showAll(List<CompareResult> results) => showDialog<void>(
    context: context,
    builder: (context) => AlertDialog(
      title: Text('Last comparison', style: Sx.title),
      content: SizedBox(
        width: 520,
        height: 460,
        child: ListView.builder(itemCount: results.length, itemBuilder: (context, k) => _row(results[k])),
      ),
      actions: [TextButton(onPressed: () => Navigator.pop(context), child: const Text('OK'))],
    ),
  );
}

/// Picks the buttons to compare. Null when cancelled.
class _PickButtons extends StatefulWidget {
  const _PickButtons({required this.buttons, required this.picked});

  final List<CompareButton> buttons;
  final Set<String> picked;

  @override
  State<_PickButtons> createState() => _PickButtonsState();
}

class _PickButtonsState extends State<_PickButtons> {
  late final _picked = {...widget.picked};
  var _q = '';

  static const _kinds = {'scene': 'scene', 'movement': 'movement', 'beat': 'steps on the beat', '': 'nothing the SX Player can play'};

  @override
  Widget build(BuildContext context) {
    final q = _q.trim().toLowerCase();
    final shown = [
      for (final b in widget.buttons)
        if (q.isEmpty || '${b.title} ${b.page}'.toLowerCase().contains(q)) b,
    ];
    return AlertDialog(
      title: Text('Buttons to compare', style: Sx.title),
      content: SizedBox(
        width: 520,
        height: 460,
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            TextField(
              autofocus: true,
              decoration: const InputDecoration(hintText: 'Search'),
              onChanged: (v) => setState(() => _q = v),
            ),
            const SizedBox(height: 6),
            Expanded(
              child: ListView.builder(
                itemCount: shown.length,
                itemBuilder: (context, k) {
                  final b = shown[k];
                  return CheckboxListTile(
                    dense: true,
                    value: _picked.contains(b.title),
                    onChanged: b.kind.isEmpty ? null : (v) => setState(() => v == true ? _picked.add(b.title) : _picked.remove(b.title)),
                    controlAffinity: ListTileControlAffinity.leading,
                    contentPadding: EdgeInsets.zero,
                    title: Text(b.title, style: const TextStyle(fontWeight: FontWeight.w600)),
                    subtitle: Text('${b.page}, ${_kinds[b.kind] ?? b.kind}', style: TextStyle(fontSize: 12, color: Sx.dim)),
                  );
                },
              ),
            ),
          ],
        ),
      ),
      actions: [
        TextButton(onPressed: () => setState(_picked.clear), child: const Text('None')),
        TextButton(onPressed: () => Navigator.pop(context), child: const Text('Cancel')),
        FilledButton(onPressed: () => Navigator.pop(context, _picked), child: Text('Pick ${_picked.length}')),
      ],
    );
  }
}
