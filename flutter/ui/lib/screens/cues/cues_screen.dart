import 'dart:async';

import 'package:flutter/foundation.dart' show kIsWeb;
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:sx_api/sx_api.dart';

import '../../app_state.dart';
import '../../theme.dart';
import '../../widgets/edit_conflict.dart';
import '../../widgets/sx_widgets.dart';
import '../rig/control_help.dart';
import 'hotkeys.dart';
import 'preset_chips.dart';

part 'night_rail.dart';

const _snapTip = ControlTip('Snap', 'Apply the look immediately, with no fade.');
const _nextCueTip = ControlTip('Next cue', 'Pick a wait to advance automatically, or choose GO to advance by hand.');
const _otherButtonsTip = ControlTip('Other buttons', 'Choose whether to leave the other playing buttons on or turn them off when this look starts.');
const _cueGoTip = ControlTip('GO', 'Runs the next cue in the list.');
const _cueReleaseTip = ControlTip('Release', 'Ends this cue list and releases its active look.');

/// Cues: lists of looks stepped through with GO, each fading in over its
/// own time, for the formalities (entrance, speeches, cake, first dance).
/// And hotkeys that turn several buttons on together. Both play on the SX
/// Player only. New in SX Studio.
class CuesScreen extends StatefulWidget {
  const CuesScreen(BuildContext _, {super.key});

  @override
  State<CuesScreen> createState() => _CuesScreenState();
}

/// A cue list being edited.
class _DList {
  _DList(this.id, this.name, this.loop, this.cues);

  final String id;
  String name;
  bool loop;
  final List<_DCue> cues;

  CueList get value => CueList(id: id, name: name.trim(), loop: loop, cues: [for (final c in cues) c.cue]);
}

/// A cue being edited, with an id of its own so its fields keep their text when cues move.
class _DCue {
  _DCue(this.uid, this.cue);

  final int uid;
  Cue cue;
}

class _HDraft {
  _HDraft(this.uid, this.key);

  final int uid;
  Hotkey key;
}

class _CuesScreenState extends State<CuesScreen> {
  late final AppState _app = AppScope.read(context);
  CuesInfo? _info;
  var _error = '';
  Timer? _poll;
  var _visible = false;

  /// Edits not saved yet, or null when not editing.
  List<_DList>? _lists;
  List<_HDraft>? _keys;
  var _uid = 0;
  var _saving = false;
  var _sendingCue = false;
  var _saveError = '';
  CuesInfo? _base;
  int _request = 0;

  bool get _editing => _lists != null;

  @override
  void initState() {
    super.initState();
    _app.addListener(_onApp);
    _onApp();
  }

  @override
  void dispose() {
    _poll?.cancel();
    _app.removeListener(_onApp);
    super.dispose();
  }

  void _onApp() {
    final v = _app.tab == 'cues';
    if (v == _visible) return;
    _visible = v;
    _poll?.cancel();
    _poll = null;
    if (v) {
      _load();
      // where the cues are moves on by itself (waits, other phones, hotkeys)
      _poll = Timer.periodic(const Duration(seconds: 1), (_) => _load());
    }
  }

  void _take(CuesInfo i) {
    if (!mounted) return;
    setState(() {
      _info = i;
      _error = '';
    });
  }

  Future<void> _load() async {
    if (_saving || _sendingCue) return;
    final request = ++_request;
    try {
      final info = await _app.client.cues();
      if (request == _request) _take(info);
    } on ApiException catch (e) {
      if (mounted && request == _request) setState(() => _error = e.message);
    }
  }

  Future<void> _run(Future<CuesInfo> Function(SxClient c) f) async {
    if (_sendingCue) return;
    ++_request;
    setState(() => _sendingCue = true);
    try {
      _take(await f(_app.client));
    } on ApiException catch (e) {
      if (mounted) setState(() => _error = e.message);
    } finally {
      if (mounted) setState(() => _sendingCue = false);
    }
  }

  // ---- editing

  void _edit() {
    final i = _info;
    if (i == null) return;
    setState(() {
      _base = i;
      _lists = [
        for (final l in i.lists) _DList(l.id, l.name, l.loop, [for (final c in l.cues) _DCue(++_uid, c)]),
      ];
      _keys = [for (final k in i.keys) _HDraft(++_uid, k)];
      _saveError = '';
    });
  }

  void _changed() {
    setState(() {});
    final i = _base;
    final dirty = i != null && _editing && !(_sameLists(i.lists) && _sameKeys(i.keys));
    _app.setDirty('cues', dirty);
  }

  bool _sameLists(List<CueList> saved) {
    final d = _lists!;
    if (d.length != saved.length) return false;
    for (var n = 0; n < d.length; n++) {
      if (d[n].value != saved[n]) return false;
    }
    return true;
  }

  bool _sameKeys(List<Hotkey> saved) {
    final d = _keys!;
    if (d.length != saved.length) return false;
    for (var n = 0; n < d.length; n++) {
      if (d[n].key != saved[n]) return false;
    }
    return true;
  }

  void _stopEditing() {
    setState(() {
      _base = null;
      _lists = null;
      _keys = null;
      _saveError = '';
    });
    _app.setDirty('cues', false);
  }

  Future<void> _save() async {
    if (_saving) return;
    final lists = [for (final l in _lists!) l.value];
    final keys = [for (final k in _keys!) k.key];
    var revision = _base!.revision;
    ++_request;
    setState(() {
      _saving = true;
      _saveError = '';
    });
    try {
      while (mounted) {
        try {
          final saved = await _app.client.cuesSave(lists, keys, baseRevision: revision);
          if (!mounted) return;
          _take(saved);
          _stopEditing();
          return;
        } on ApiException catch (e) {
          if (!mounted) return;
          if (!isEditConflict(e)) {
            setState(() => _saveError = e.message);
            return;
          }
          final latest = CuesInfo.fromJson(e.body.obj('serverState'));
          _take(latest);
          final choice = await askEditConflict(context, e, _cueDifferences(lists, keys, latest));
          if (!mounted) return;
          if (choice == ConflictChoice.reload) {
            _edit();
            _app.setDirty('cues', false);
            return;
          }
          if (choice != ConflictChoice.keep) return;
          revision = latest.revision;
        }
      }
    } finally {
      if (mounted) setState(() => _saving = false);
    }
  }

  void _addList() {
    final used = {for (final l in _lists!) l.id};
    var n = 1;
    while (used.contains('c$n')) {
      n++;
    }
    _lists!.add(_DList('c$n', 'Cue list ${_lists!.length + 1}', false, []));
    _changed();
  }

  void _addKey() {
    final used = {for (final k in _keys!) k.key.key};
    final free = hotkeyKeys.where((k) => !used.contains(k)).firstOrNull;
    if (free == null) return;
    _keys!.add(_HDraft(++_uid, Hotkey(key: free, looks: [...?_info?.on])));
    _changed();
  }

  @override
  Widget build(BuildContext context) {
    final i = _info;
    final lists = _lists;
    return ScreenBody(
      bar: _editing
          ? SaveBar(
              hint: _saveError.isNotEmpty ? _saveError : 'Edit the cue lists and hotkeys, then save. They play as soon as they are saved.',
              failed: _saveError.isNotEmpty,
              actions: [
                OutlinedButton(onPressed: _saving ? null : _stopEditing, child: const Text('Cancel')),
                FilledButton(onPressed: _saving ? null : _save, child: Text(_saving ? 'Saving' : 'Save')),
              ],
            )
          : null,
      children: [
        if (_base != null && i?.revision != _base?.revision)
          SxCard(
            child: Text('Changed on another device', style: Sx.sub.copyWith(color: Sx.amber)),
          ),
        SxCard(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              SxHeader(
                'Cues',
                actions: [
                  const ControlHelp('Cue controls', [_cueGoTip, _cueReleaseTip, _snapTip, _nextCueTip, _otherButtonsTip]),
                  if (i != null && !_editing) MiniButton('Edit', icon: Icons.edit, onPressed: _edit),
                  if (_editing) MiniButton('New cue list', icon: Icons.add, onPressed: _addList),
                ],
              ),
              const SizedBox(height: 4),
              Text('Cue lists step through lighting looks with GO. Event moments mark parts of the night and can start a look or cue list.', style: Sx.sub),
              const SizedBox(height: 12),
              if (i == null && _error.isEmpty) Text('Loading.', style: Sx.sub),
              if (i != null) _PlayerLine(playing: i.playing),
              ErrorBox(_error),
              if (i != null && i.error.isNotEmpty && i.playing) ErrorBox(i.error),
              if (i != null && i.lists.isEmpty && !_editing) ...[
                const SizedBox(height: 10),
                Text('No cue lists yet. Tap Edit, then New cue list.', style: Sx.sub),
              ],
            ],
          ),
        ),
        if (i != null && lists == null)
          for (final l in i.lists) _RunCard(list: l, info: i, sending: _sendingCue, run: _run),
        if (i != null && lists != null)
          for (final (n, l) in lists.indexed)
            _EditListCard(
              key: ValueKey(l.id),
              list: l,
              info: i,
              newUid: () => ++_uid,
              onChanged: _changed,
              onDelete: () {
                lists.removeAt(n);
                _keys!.removeWhere((k) => k.key.list == l.id && (k.key.does == 'go' || k.key.does == 'back'));
                _changed();
              },
            ),
        if (!_editing) const NightRail(tab: 'cues'),
        if (i != null && !_editing) HotkeysCard(tab: 'cues', info: i, onPressed: _take, onEdit: _edit),
        if (i != null && _editing) _EditKeysCard(keys: _keys!, lists: lists!, info: i, onAdd: _addKey, onChanged: _changed),
      ],
    );
  }
}

/// Whether the SX Player is there to play the cues.
class _PlayerLine extends StatelessWidget {
  const _PlayerLine({required this.playing});

  final bool playing;

  @override
  Widget build(BuildContext context) {
    final color = playing ? Sx.green : Sx.amber;
    return Container(
      width: double.infinity,
      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 9),
      decoration: Sx.tint(color),
      child: Row(
        children: [
          Icon(playing ? Icons.play_circle_outline : Icons.info_outline, size: 18, color: color),
          const SizedBox(width: 8),
          Expanded(
            child: Text(
              playing
                  ? 'The SX Player is running. GO plays the next cue. On the APC40, PLAY is GO, the left Bank Select arrow is Back and STOP ALL CLIPS is Release.'
                  : AppScope.of(context).standalone
                  ? 'Start SX Player to run cues.'
                  : 'Cues play on the SX Player only. Start it on the SX Player tab. ShowXpress can not play them: '
                        'when the show goes back to ShowXpress, the buttons playing carry over and the cue list stops.',
              style: TextStyle(color: Sx.text, fontSize: 13),
            ),
          ),
        ],
      ),
    );
  }
}

/// A big button for a finger: GO, Back, Release.
class _BigButton extends StatelessWidget {
  const _BigButton(this.text, {required this.icon, required this.onPressed, this.primary = false});

  final String text;
  final IconData icon;
  final VoidCallback? onPressed;
  final bool primary;

  @override
  Widget build(BuildContext context) {
    // on a phone Back and Release are their icons only
    final child = text.isEmpty
        ? Icon(icon, size: 24)
        : Row(
            mainAxisAlignment: MainAxisAlignment.center,
            mainAxisSize: MainAxisSize.min,
            children: [
              Icon(icon, size: primary ? 26 : 20),
              const SizedBox(width: 8),
              Flexible(
                child: Text(
                  text,
                  overflow: TextOverflow.fade,
                  softWrap: false,
                  style: TextStyle(fontFamily: Sx.display, fontSize: primary ? 20 : 14, fontWeight: FontWeight.w700, letterSpacing: 1),
                ),
              ),
            ],
          );
    final style = ButtonStyle(
      minimumSize: const WidgetStatePropertyAll(Size(0, 60)),
      padding: const WidgetStatePropertyAll(EdgeInsets.symmetric(horizontal: 8)),
      shape: WidgetStatePropertyAll(RoundedRectangleBorder(borderRadius: BorderRadius.circular(10))),
    );
    return primary ? FilledButton(onPressed: onPressed, style: style, child: child) : OutlinedButton(onPressed: onPressed, style: style, child: child);
  }
}

/// One cue list while the show runs: where it is, GO, Back, Release, and
/// its cues to jump to.
class _RunCard extends StatelessWidget {
  const _RunCard({required this.list, required this.info, required this.sending, required this.run});

  final CueList list;
  final CuesInfo info;
  final bool sending;
  final Future<void> Function(Future<CuesInfo> Function(SxClient c)) run;

  @override
  Widget build(BuildContext context) {
    final now = info.now?.list == list.id ? info.now : null;
    final n = now?.n ?? -1;
    final cur = n >= 0 && n < list.cues.length ? list.cues[n] : null;
    final nextN = n < 0 ? 0 : (n + 1 < list.cues.length ? n + 1 : (list.loop ? 0 : -1));
    final next = nextN >= 0 && list.cues.isNotEmpty ? list.cues[nextN] : null;
    final can = info.playing && !sending && list.cues.isNotEmpty;
    String name(int k) => list.cues[k].name.isEmpty ? 'Cue ${k + 1}' : list.cues[k].name;
    final narrow = sxPhone(context);

    final state = sending
        ? 'Sending cue...'
        : now == null
        ? 'Not playing'
        : now.fade < 1
        ? 'Fading in, ${(now.fade * 100).round()}%'
        : now.next >= 0
        ? 'Next cue in ${now.next.ceil()} s'
        : 'Waits for GO';

    return SxCard(
      padding: const EdgeInsets.fromLTRB(18, 14, 18, 16),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Expanded(child: Text(list.name, style: Sx.title.copyWith(fontSize: 16))),
              if (list.loop) ...[Icon(Icons.repeat, size: 16, color: Sx.dim), const SizedBox(width: 4), Text('Loops', style: Sx.sub)],
            ],
          ),
          const SizedBox(height: 10),
          Container(
            width: double.infinity,
            padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
            decoration: Sx.tint(now == null ? Sx.dim : Sx.accent),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  cur == null ? (list.cues.isEmpty ? 'No cues yet' : 'Ready') : '${n + 1} of ${list.cues.length}   ${name(n)}',
                  style: TextStyle(color: Sx.text, fontSize: 17, fontWeight: FontWeight.w700),
                ),
                const SizedBox(height: 3),
                Text(
                  '$state${next == null ? (now == null ? '' : '   Last cue') : '   GO plays: ${name(nextN)}'}',
                  style: TextStyle(color: Sx.text2, fontSize: 13),
                ),
              ],
            ),
          ),
          const SizedBox(height: 12),
          Row(
            children: [
              Expanded(
                child: _BigButton(narrow ? '' : 'Back', icon: Icons.skip_previous, onPressed: can && n > 0 ? () => run((c) => c.cueBack(list.id)) : null),
              ),
              const SizedBox(width: 10),
              Expanded(
                flex: 2,
                child: _cueGoTip.wrap(
                  _BigButton('GO', icon: Icons.play_arrow, primary: true, onPressed: can && next != null ? () => run((c) => c.cueGo(list.id, nextN)) : null),
                ),
              ),
              const SizedBox(width: 10),
              Expanded(
                child: _cueReleaseTip.wrap(
                  _BigButton(narrow ? '' : 'Release', icon: Icons.stop, onPressed: now != null && !sending ? () => run((c) => c.cueRelease()) : null),
                ),
              ),
            ],
          ),
          if (list.cues.isNotEmpty) ...[
            const SizedBox(height: 12),
            for (var k = 0; k < list.cues.length; k++)
              _CueRow(
                n: k,
                cue: list.cues[k],
                current: k == n,
                missing: _missing(list.cues[k].looks, info),
                presetNames: info.presetNames,
                onJump: can && k != n ? () => run((c) => c.cueGo(list.id, k)) : null,
              ),
          ],
        ],
      ),
    );
  }
}

/// Titles in [looks] that no page has now.
Set<String> _missing(List<String> looks, CuesInfo i) {
  final all = {for (final p in i.pages) ...p.titles};
  if (all.isEmpty) return const {};
  return {
    for (final t in looks)
      if (!all.contains(t)) t,
  };
}

/// One cue in the run view.
class _CueRow extends StatelessWidget {
  const _CueRow({required this.n, required this.cue, required this.current, required this.missing, required this.presetNames, this.onJump});

  final int n;
  final Cue cue;
  final bool current;
  final Set<String> missing;
  final Map<String, String> presetNames;
  final VoidCallback? onJump;

  @override
  Widget build(BuildContext context) {
    final how = [
      cue.fade == 0 ? 'Snap' : 'Fade ${secsText(cue.fade)}',
      if (cue.wait > 0) 'next after ${secsText(cue.wait)}',
      if (!cue.only) 'on top',
    ].join(', ');
    return Container(
      margin: const EdgeInsets.only(top: 6),
      padding: const EdgeInsets.fromLTRB(12, 6, 6, 6),
      constraints: const BoxConstraints(minHeight: 52),
      decoration: current
          ? Sx.tint(Sx.accent, radius: 8)
          : BoxDecoration(
              color: Sx.well,
              borderRadius: BorderRadius.circular(8),
              border: Border.all(color: Sx.line),
            ),
      child: Row(
        children: [
          SizedBox(
            width: 28,
            child: Text(
              '${n + 1}',
              style: TextStyle(fontFamily: Sx.display, color: current ? Sx.accent : Sx.dim, fontWeight: FontWeight.w700),
            ),
          ),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              mainAxisSize: MainAxisSize.min,
              children: [
                Text(
                  cue.name.isEmpty ? 'Cue ${n + 1}' : cue.name,
                  style: TextStyle(color: Sx.text, fontSize: 14, fontWeight: FontWeight.w600),
                ),
                const SizedBox(height: 2),
                Text(
                  '${cue.looks.isEmpty ? (cue.presets.isEmpty ? 'Nothing on' : 'Presets only') : cue.looks.join(' + ')}   $how',
                  maxLines: 2,
                  overflow: TextOverflow.ellipsis,
                  style: TextStyle(color: missing.isEmpty ? Sx.dim : Sx.amber, fontSize: 12.5),
                ),
                for (final ref in cue.presets)
                  Text(presetNames[ref.preset] ?? 'Missing preset', style: Sx.sub.copyWith(color: presetNames.containsKey(ref.preset) ? Sx.blue : Sx.amber)),
              ],
            ),
          ),
          if (onJump != null)
            SizedBox(
              height: 40,
              child: OutlinedButton(onPressed: onJump, child: const Text('Go to')),
            ),
        ],
      ),
    );
  }
}

/// A labelled field in the editors.
Widget _field(String label, Widget child, {double? width, ControlTip? tip}) => SizedBox(
  width: width,
  child: Column(
    crossAxisAlignment: CrossAxisAlignment.start,
    mainAxisSize: MainAxisSize.min,
    children: [
      Text(label, style: TextStyle(color: Sx.text2, fontSize: 12.5)),
      const SizedBox(height: 4),
      tip?.wrap(child) ?? child,
    ],
  ),
);

InputDecoration _box() => InputDecoration(
  isDense: true,
  counterText: '',
  filled: true,
  fillColor: Sx.well,
  contentPadding: const EdgeInsets.symmetric(horizontal: 10, vertical: 11),
  border: OutlineInputBorder(
    borderRadius: BorderRadius.circular(8),
    borderSide: BorderSide(color: Sx.line),
  ),
  enabledBorder: OutlineInputBorder(
    borderRadius: BorderRadius.circular(8),
    borderSide: BorderSide(color: Sx.line),
  ),
  focusedBorder: OutlineInputBorder(
    borderRadius: BorderRadius.circular(8),
    borderSide: BorderSide(color: Sx.accent),
  ),
);

/// Buttons a cue or hotkey turns on: the tags, Pick and Use what is playing.
class _LooksField extends StatelessWidget {
  const _LooksField({required this.looks, required this.info, required this.onChanged});

  final List<String> looks;
  final CuesInfo info;
  final ValueChanged<List<String>> onChanged;

  @override
  Widget build(BuildContext context) => Column(
    crossAxisAlignment: CrossAxisAlignment.start,
    children: [
      LookTags(looks: looks, missing: _missing(looks, info), onRemove: (t) => onChanged([...looks]..remove(t))),
      const SizedBox(height: 8),
      Wrap(
        spacing: 8,
        runSpacing: 8,
        children: [
          MiniButton(
            'Pick buttons',
            icon: Icons.checklist,
            onPressed: () async {
              final p = await pickButtons(context, info.pages, looks);
              if (p != null) onChanged(p);
            },
          ),
          MiniButton('Use what is playing', icon: Icons.download, onPressed: info.on.isEmpty ? null : () => onChanged([...info.on])),
        ],
      ),
    ],
  );
}

/// Small icon buttons for move up, move down and delete.
Widget _iconBtn(IconData icon, String tip, VoidCallback? onTap) => IconButton(
  icon: Icon(icon, size: 20),
  tooltip: tip,
  onPressed: onTap,
  constraints: const BoxConstraints(minWidth: 40, minHeight: 40),
  color: sxDangerous(tip) ? Sx.redText : Sx.text2,
  disabledColor: Sx.mute,
);

/// One cue list being edited.
class _EditListCard extends StatelessWidget {
  const _EditListCard({super.key, required this.list, required this.info, required this.newUid, required this.onChanged, required this.onDelete});

  final _DList list;
  final CuesInfo info;
  final int Function() newUid;
  final VoidCallback onChanged;
  final VoidCallback onDelete;

  @override
  Widget build(BuildContext context) {
    final cues = list.cues;
    void move(int from, int to) {
      cues.insert(to, cues.removeAt(from));
      onChanged();
    }

    return SxCard(
      padding: const EdgeInsets.fromLTRB(18, 14, 18, 16),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Wrap(
            spacing: 12,
            runSpacing: 10,
            crossAxisAlignment: WrapCrossAlignment.end,
            children: [
              _field(
                'Cue list name',
                TextFormField(
                  initialValue: list.name,
                  maxLength: 60,
                  style: const TextStyle(fontSize: 14),
                  decoration: _box(),
                  onChanged: (v) {
                    list.name = v;
                    onChanged();
                  },
                ),
                width: 260,
              ),
              _field(
                'After the last cue',
                Seg<bool>(
                  value: list.loop,
                  options: const {false: 'Stop', true: 'Loop'},
                  onChanged: (v) {
                    list.loop = v;
                    onChanged();
                  },
                ),
              ),
              MiniButton('Delete list', icon: Icons.delete_outline, danger: true, onPressed: onDelete),
            ],
          ),
          if (list.name.trim().isEmpty)
            Padding(
              padding: const EdgeInsets.only(top: 6),
              child: Text('Give it a name.', style: TextStyle(color: Sx.amber, fontSize: 12.5)),
            ),
          for (var k = 0; k < cues.length; k++)
            Container(
              key: ValueKey(cues[k].uid),
              margin: const EdgeInsets.only(top: 12),
              padding: const EdgeInsets.fromLTRB(12, 10, 6, 12),
              decoration: BoxDecoration(
                color: Sx.well,
                borderRadius: BorderRadius.circular(10),
                border: Border.all(color: Sx.line),
              ),
              child: _CueEditor(
                n: k,
                cue: cues[k].cue,
                info: info,
                onChanged: (c) {
                  cues[k].cue = c;
                  onChanged();
                },
                onUp: k > 0 ? () => move(k, k - 1) : null,
                onDown: k < cues.length - 1 ? () => move(k, k + 1) : null,
                onDelete: () {
                  cues.removeAt(k);
                  onChanged();
                },
              ),
            ),
          const SizedBox(height: 12),
          MiniButton(
            info.on.isEmpty ? 'Add cue' : (sxPhone(context) ? 'Add playing cue' : 'Add cue from what is playing'),
            icon: Icons.add,
            onPressed: () {
              cues.add(_DCue(newUid(), Cue(name: 'Cue ${cues.length + 1}', looks: [...info.on])));
              onChanged();
            },
          ),
        ],
      ),
    );
  }
}

/// One cue's fields.
class _CueEditor extends StatelessWidget {
  const _CueEditor({required this.n, required this.cue, required this.info, required this.onChanged, this.onUp, this.onDown, required this.onDelete});

  final int n;
  final Cue cue;
  final CuesInfo info;
  final ValueChanged<Cue> onChanged;
  final VoidCallback? onUp, onDown;
  final VoidCallback onDelete;

  @override
  Widget build(BuildContext context) => Column(
    crossAxisAlignment: CrossAxisAlignment.start,
    children: [
      Row(
        children: [
          SizedBox(
            width: 28,
            child: Text(
              '${n + 1}',
              style: TextStyle(fontFamily: Sx.display, color: Sx.dim, fontWeight: FontWeight.w700),
            ),
          ),
          Expanded(
            child: TextFormField(
              initialValue: cue.name,
              maxLength: 60,
              style: const TextStyle(fontSize: 14),
              decoration: _box().copyWith(hintText: 'Cue ${n + 1}'),
              onChanged: (v) => onChanged(cue.copyWith(name: v)),
            ),
          ),
          _iconBtn(Icons.arrow_upward, 'Move up', onUp),
          _iconBtn(Icons.arrow_downward, 'Move down', onDown),
          _iconBtn(Icons.delete_outline, 'Delete cue', onDelete),
        ],
      ),
      Padding(
        padding: const EdgeInsets.fromLTRB(28, 10, 6, 0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            _LooksField(
              looks: cue.looks,
              info: info,
              onChanged: (l) => onChanged(cue.copyWith(looks: l)),
            ),
            CuePresetChips(
              refs: cue.presets,
              info: info,
              onChanged: (refs) => onChanged(cue.copyWith(presets: refs)),
            ),
            const SizedBox(height: 10),
            Wrap(
              spacing: 12,
              runSpacing: 10,
              children: [
                _field(
                  'Fade in',
                  tip: _snapTip,
                  SxMenu<double>(
                    items: fadeItems(cue.fade),
                    value: cue.fade,
                    onPick: (v) => onChanged(cue.copyWith(fade: v)),
                  ),
                  width: 130,
                ),
                _field(
                  'Next cue',
                  tip: _nextCueTip,
                  SxMenu<double>(
                    items: waitItems(cue.wait),
                    value: cue.wait,
                    onPick: (v) => onChanged(cue.copyWith(wait: v)),
                  ),
                  width: 160,
                ),
                _field(
                  'Other buttons',
                  tip: _otherButtonsTip,
                  Seg<bool>(
                    value: cue.only,
                    options: const {true: 'Turn off', false: 'Leave on'},
                    onChanged: (v) => onChanged(cue.copyWith(only: v)),
                  ),
                ),
              ],
            ),
          ],
        ),
      ),
    ],
  );
}

/// The hotkeys being edited.
class _EditKeysCard extends StatelessWidget {
  const _EditKeysCard({required this.keys, required this.lists, required this.info, required this.onAdd, required this.onChanged});

  final List<_HDraft> keys;
  final List<_DList> lists;
  final CuesInfo info;
  final VoidCallback onAdd;
  final VoidCallback onChanged;

  @override
  Widget build(BuildContext context) => SxCard(
    child: Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        SxHeader(
          'Hotkeys',
          sub:
              'A key on the laptop, or a pad on the screen, that turns several buttons on together and off again. '
              'Or one that runs a cue list: Space for GO is handy. They work on this tab and the SX Player tab.',
          actions: [MiniButton('Add hotkey', icon: Icons.add, onPressed: keys.length < 60 ? onAdd : null)],
        ),
        for (var k = 0; k < keys.length; k++)
          Container(
            key: ValueKey(keys[k].uid),
            margin: const EdgeInsets.only(top: 12),
            padding: const EdgeInsets.fromLTRB(12, 10, 6, 12),
            decoration: BoxDecoration(
              color: Sx.well,
              borderRadius: BorderRadius.circular(10),
              border: Border.all(color: Sx.line),
            ),
            child: _KeyEditor(
              hotkey: keys[k].key,
              taken: {
                for (final o in keys)
                  if (!identical(o, keys[k])) o.key.key,
              },
              lists: lists,
              info: info,
              onChanged: (h) {
                keys[k].key = h;
                onChanged();
              },
              onDelete: () {
                keys.removeAt(k);
                onChanged();
              },
            ),
          ),
      ],
    ),
  );
}

/// One hotkey's fields.
class _KeyEditor extends StatelessWidget {
  const _KeyEditor({required this.hotkey, required this.taken, required this.lists, required this.info, required this.onChanged, required this.onDelete});

  final Hotkey hotkey;
  final Set<String> taken;
  final List<_DList> lists;
  final CuesInfo info;
  final ValueChanged<Hotkey> onChanged;
  final VoidCallback onDelete;

  @override
  Widget build(BuildContext context) {
    final h = hotkey;
    final needsList = h.does == 'go' || h.does == 'back';
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Wrap(
          spacing: 12,
          runSpacing: 10,
          crossAxisAlignment: WrapCrossAlignment.end,
          children: [
            _field(
              'Key',
              SxMenu<String>(
                items: {
                  for (final k in hotkeyKeys)
                    if (!taken.contains(k)) k: hotkeyText(k),
                },
                value: h.key,
                onPick: (k) => onChanged(h.copyWith(key: k)),
              ),
              width: 130,
            ),
            _iconBtn(Icons.keyboard_outlined, 'Press your pedal or key to set it', () async {
              final k = await learnHotkey(context, taken);
              if (k != null) onChanged(h.copyWith(key: k));
            }),
            _field(
              'Does',
              SxMenu<String>(
                items: hotkeyDoes,
                value: h.does,
                onPick: (d) => onChanged(h.copyWith(does: d)),
              ),
              width: 190,
            ),
            if (needsList)
              _field(
                'Cue list',
                SxMenu<String>(
                  items: {for (final l in lists) l.id: l.name.trim().isEmpty ? 'Cue list' : l.name.trim()},
                  value: h.list,
                  hint: 'Pick the cue list',
                  hintColor: Sx.amber,
                  onPick: (id) => onChanged(h.copyWith(list: id)),
                ),
                width: 200,
              ),
            if (h.does == 'effect')
              _field(
                'Effect',
                SxMenu<String>(
                  items: {for (final s in info.effects) s.id: '${fxKinds[s.kind]} ${s.id}'},
                  value: h.effectId,
                  hint: h.effectId.isEmpty ? 'Pick the effect' : 'Unassigned effect',
                  hintColor: Sx.amber,
                  onPick: (id) => onChanged(h.copyWith(effectId: id)),
                ),
                width: 200,
              ),
            _field(
              'Name on the pad (optional)',
              TextFormField(
                initialValue: h.name,
                maxLength: 40,
                style: const TextStyle(fontSize: 14),
                decoration: _box().copyWith(hintText: hotkeyLabel(h.copyWith(name: ''), [for (final l in lists) l.value], info.effects, info.presetNames)),
                onChanged: (v) => onChanged(h.copyWith(name: v)),
              ),
              width: 220,
            ),
            _iconBtn(Icons.delete_outline, 'Delete hotkey', onDelete),
          ],
        ),
        if (h.does == 'looks') ...[
          const SizedBox(height: 10),
          _LooksField(
            looks: h.looks,
            info: info,
            onChanged: (l) => onChanged(h.copyWith(looks: l)),
          ),
          CuePresetChips(
            refs: h.presets,
            info: info,
            onChanged: (refs) => onChanged(h.copyWith(presets: refs)),
          ),
          const SizedBox(height: 10),
          Wrap(
            spacing: 12,
            runSpacing: 10,
            children: [
              _field(
                'Fade',
                tip: _snapTip,
                SxMenu<double>(
                  items: fadeItems(h.fade),
                  value: h.fade,
                  onPick: (v) => onChanged(h.copyWith(fade: v)),
                ),
                width: 130,
              ),
              _field(
                'Other buttons',
                tip: _otherButtonsTip,
                Seg<bool>(
                  value: h.only,
                  options: const {false: 'Leave on', true: 'Turn off'},
                  onChanged: (v) => onChanged(h.copyWith(only: v)),
                ),
              ),
            ],
          ),
        ],
      ],
    );
  }
}

List<EditDifference> _cueDifferences(List<CueList> lists, List<Hotkey> keys, CuesInfo latest) {
  final changes = <EditDifference>[];
  void field(String name, Object? draft, Object? saved) {
    String text(Object? value) => switch (value) {
      null => 'None',
      bool flag => flag ? 'On' : 'Off',
      List items => items.isEmpty ? 'None' : items.join(', '),
      _ => value.toString().isEmpty ? 'None' : value.toString(),
    };
    final a = text(draft), b = text(saved);
    if (a != b) changes.add((name, a, b));
  }

  final draftLists = {for (final list in lists) list.id: list};
  final savedLists = {for (final list in latest.lists) list.id: list};
  for (final id in {...draftLists.keys, ...savedLists.keys}) {
    final a = draftLists[id], b = savedLists[id];
    final label = a?.name ?? b!.name;
    if (a == null || b == null) {
      field('Cue list', a?.name, b?.name);
      continue;
    }
    field('$label name', a.name, b.name);
    field('$label loop', a.loop, b.loop);
    field('$label cue count', a.cues.length, b.cues.length);
    for (var i = 0; i < a.cues.length && i < b.cues.length; i++) {
      final left = a.cues[i], right = b.cues[i];
      final cue = '$label cue ${i + 1}';
      field('$cue name', left.name, right.name);
      field('$cue buttons', left.looks, right.looks);
      field('$cue presets', left.presets.map((ref) => ref.preset).toList(), right.presets.map((ref) => ref.preset).toList());
      field('$cue fade', left.fade, right.fade);
      field('$cue wait', left.wait, right.wait);
      field('$cue turns other buttons off', left.only, right.only);
    }
  }

  final draftKeys = {for (final key in keys) key.key: key};
  final savedKeys = {for (final key in latest.keys) key.key: key};
  for (final key in {...draftKeys.keys, ...savedKeys.keys}) {
    final a = draftKeys[key], b = savedKeys[key];
    final label = 'Hotkey ${hotkeyText(key)}';
    field('$label action', hotkeyDoes[a?.does], hotkeyDoes[b?.does]);
    if (a == null || b == null) continue;
    field('$label name', a.name, b.name);
    field('$label buttons', a.looks, b.looks);
    field('$label presets', a.presets.map((ref) => ref.preset).toList(), b.presets.map((ref) => ref.preset).toList());
    field('$label cue list', a.list, b.list);
    field('$label effect', a.effectId, b.effectId);
    field('$label fade', a.fade, b.fade);
    field('$label turns other buttons off', a.only, b.only);
  }
  return changes;
}
