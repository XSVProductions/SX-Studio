part of 'cues_screen.dart';

const _momentNext = ControlTip('Next', 'Ends the current moment and starts the next one in the list.');
const _momentBack = ControlTip('Back', 'Ends the current moment and starts the one before it.');
const _momentEnd = ControlTip('End the moment', 'Releases the current moment without starting another.');
const _momentCapture = ControlTip('Capture this moment', 'Make a new moment from the show buttons, presets and effects playing now.');

// RUN THE NIGHT: the moments of the event on a rail with one big Next, on
// the SX Player tab and the Cues tab. The laptop edits the moments, captures
// one from what plays now, and hands out the kiosk link. New in SX Studio.

/// The Next moment rail. Reads the night every 2 s while [tab] is on show.
class NightRail extends StatefulWidget {
  const NightRail({super.key, required this.tab});

  final String tab;

  @override
  State<NightRail> createState() => _NightRailState();
}

class _NightRailState extends State<NightRail> {
  late final AppState _app = AppScope.read(context);
  NightInfo? _night;
  var _error = '';
  var _busy = false;
  var _command = 0;
  Timer? _poll;
  var _visible = false;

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
    final v = _app.tab == widget.tab;
    if (v == _visible) return;
    _visible = v;
    _poll?.cancel();
    _poll = null;
    if (v) {
      _load();
      _poll = Timer.periodic(const Duration(seconds: 2), (_) => _load());
    }
  }

  Future<void> _load() async {
    if (_busy) return;
    final command = _command;
    try {
      final n = await _app.client.night();
      if (mounted && command == _command) setState(() => (_night = n, _error = ''));
    } on ApiException catch (e) {
      if (mounted) setState(() => _error = e.message);
    }
  }

  Future<void> _do(Future<NightInfo> Function(SxClient c) f) async {
    if (_busy) return;
    _command++;
    setState(() => _busy = true);
    try {
      final n = await f(_app.client);
      if (mounted) setState(() => (_night = n, _error = ''));
    } on ApiException catch (e) {
      if (mounted) setState(() => _error = e.message);
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  Future<void> _edit() async {
    final saved = await showDialog<NightInfo>(context: context, builder: (_) => const _NightEditor());
    if (saved != null && mounted) setState(() => _night = saved);
  }

  Future<void> _capture() async {
    final n = _night;
    if (n == null) return;
    final NightStep step;
    try {
      step = await _app.client.nightCapture();
    } on ApiException catch (e) {
      if (mounted) setState(() => _error = e.message);
      return;
    }
    if (!mounted) return;
    final saved = await showDialog<NightInfo>(
      context: context,
      builder: (_) => _CaptureDialog(step: step, night: n),
    );
    if (saved != null && mounted) setState(() => _night = saved);
  }

  @override
  Widget build(BuildContext context) {
    final n = _night;
    final cur = n?.current, next = n?.next;
    final playerReady = _app.connected && n?.playing == true;
    final laptop = !kIsWeb;
    return SxCard(
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          SxHeader(
            'Run the night',
            actions: [
              ControlHelp('Run the night controls', [_momentNext, _momentBack, _momentEnd, if (laptop) _momentCapture]),
            ],
            sub: n == null
                ? null
                : cur == null
                ? 'Not started. Next starts the first moment.'
                : 'Now: ${cur.name}',
          ),
          if (n != null && !playerReady)
            Wrap(
              spacing: 8,
              crossAxisAlignment: WrapCrossAlignment.center,
              children: [
                Text(_app.connected ? 'Start SX Player to run event moments.' : 'Player status is unavailable.', style: Sx.sub),
                if (widget.tab != 'lab') OutlinedButton(onPressed: () => _app.go('lab'), child: const Text('Open Player')),
              ],
            ),
          if (laptop && n != null) ...[
            const SizedBox(height: 10),
            Wrap(
              spacing: 8,
              runSpacing: 8,
              children: [
                _momentCapture.wrap(MiniButton('Capture this moment', icon: Icons.add_a_photo_outlined, onPressed: playerReady ? _capture : null)),
                MiniButton('Edit moments', icon: Icons.edit, onPressed: _edit),
              ],
            ),
          ],
          if (n == null && _error.isEmpty) Text('Loading.', style: Sx.sub),
          if (n != null && n.steps.isEmpty) Text('No moments yet. Tap Edit moments to add them.', style: Sx.sub),
          if (n != null && n.steps.isNotEmpty) ...[
            const SizedBox(height: 12),
            SingleChildScrollView(
              scrollDirection: Axis.horizontal,
              child: Row(
                children: [
                  for (final (i, s) in n.steps.indexed)
                    Padding(
                      padding: const EdgeInsets.only(right: 8),
                      child: _MomentChip(
                        name: s.empty ? '${s.name} (marker)' : s.name,
                        on: i == n.at,
                        done: i < n.at,
                        onTap: _busy || !playerReady ? null : () => _do((c) => c.nightGo(i)),
                      ),
                    ),
                ],
              ),
            ),
            const SizedBox(height: 12),
            Wrap(
              spacing: 10,
              runSpacing: 10,
              crossAxisAlignment: WrapCrossAlignment.center,
              children: [
                SizedBox(
                  height: 52,
                  child: _momentNext.wrap(
                    FilledButton.icon(
                      icon: const Icon(Icons.skip_next),
                      label: Text(next == null ? 'Last moment' : 'Next: ${next.name}', style: const TextStyle(fontSize: 16)),
                      onPressed: _busy || !playerReady || next == null ? null : () => _do((c) => c.nightNext()),
                    ),
                  ),
                ),
                _momentBack.wrap(
                  OutlinedButton(onPressed: _busy || !playerReady || n.at <= 0 ? null : () => _do((c) => c.nightBack()), child: const Text('Back')),
                ),
                if (cur != null) _momentEnd.wrap(OutlinedButton(onPressed: _busy ? null : () => _do((c) => c.nightEnd()), child: const Text('End the moment'))),
              ],
            ),
          ],
          ErrorBox(_error),
          if (n != null && n.error.isNotEmpty)
            Padding(
              padding: const EdgeInsets.only(top: 8),
              child: Text(n.error, style: TextStyle(color: Sx.amberText, fontSize: 13)),
            ),
        ],
      ),
    );
  }
}

class _MomentChip extends StatelessWidget {
  const _MomentChip({required this.name, required this.on, required this.done, required this.onTap});

  final String name;
  final bool on, done;
  final VoidCallback? onTap;

  @override
  Widget build(BuildContext context) => Material(
    color: Colors.transparent,
    child: InkWell(
      borderRadius: BorderRadius.circular(8),
      onTap: onTap,
      child: Container(
        constraints: const BoxConstraints(minHeight: 40),
        padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 9),
        decoration: on
            ? Sx.tint(Sx.accent, radius: 8)
            : BoxDecoration(
                color: Sx.well,
                borderRadius: BorderRadius.circular(8),
                border: Border.all(color: Sx.line),
              ),
        child: Text(
          name,
          style: TextStyle(color: on ? Sx.text : (done ? Sx.mute : Sx.text2), fontSize: 13, fontWeight: on ? FontWeight.w600 : FontWeight.w400),
        ),
      ),
    ),
  );
}

/// Shows a captured moment before it goes on the rail: its name, and what it
/// turns on. Adds it after the current moment.
class _CaptureDialog extends StatefulWidget {
  const _CaptureDialog({required this.step, required this.night});

  final NightStep step;
  final NightInfo night;

  @override
  State<_CaptureDialog> createState() => _CaptureDialogState();
}

class _CaptureDialogState extends State<_CaptureDialog> {
  late var _name = widget.step.name;
  var _saving = false;
  var _error = '';

  Future<void> _add() async {
    final n = widget.night;
    final steps = [...n.steps]..insert(n.at + 1, widget.step.copyWith(name: _name.trim()));
    setState(() => (_saving = true, _error = ''));
    try {
      final saved = await AppScope.read(context).client.nightSave(steps, kiosk: n.kiosk, kioskNext: n.kioskNext, baseRevision: n.revision);
      if (mounted) Navigator.pop(context, saved);
    } on ApiException catch (e) {
      if (mounted) {
        setState(() => (_saving = false, _error = isEditConflict(e) ? 'The night was changed on another device. Close this and capture again.' : e.message));
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    final a = widget.step.action;
    final what = [
      if (a.looks.isNotEmpty) 'Buttons: ${a.looks.join(', ')}',
      if (a.presets.isNotEmpty) '${a.presets.length} preset${a.presets.length == 1 ? '' : 's'}',
      if (widget.step.effects.isNotEmpty) '${widget.step.effects.length} effect${widget.step.effects.length == 1 ? '' : 's'}',
    ];
    final at = widget.night.current;
    return AlertDialog(
      title: Text('Capture this moment', style: Sx.title),
      content: SizedBox(
        width: 440,
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text('What plays now becomes a moment of the night.', style: Sx.sub),
            const SizedBox(height: 12),
            _field('Name', TextFormField(initialValue: _name, maxLength: 60, decoration: _box(), onChanged: (v) => setState(() => _name = v))),
            const SizedBox(height: 10),
            for (final w in what) Text(w, style: TextStyle(color: Sx.text2, fontSize: 13)),
            const SizedBox(height: 10),
            Text(at == null ? 'It goes first on the rail.' : 'It goes after ${at.name}.', style: Sx.sub),
            ErrorBox(_error),
          ],
        ),
      ),
      actions: [
        TextButton(onPressed: () => Navigator.pop(context), child: const Text('Cancel')),
        FilledButton(onPressed: _saving || _name.trim().isEmpty ? null : _add, child: Text(_saving ? 'Adding' : 'Add to the night')),
      ],
    );
  }
}

class _DStep {
  _DStep(this.step);

  NightStep step;
}

/// Edits the moments, which of them the kiosk shows, and the kiosk link.
class _NightEditor extends StatefulWidget {
  const _NightEditor();

  @override
  State<_NightEditor> createState() => _NightEditorState();
}

class _NightEditorState extends State<_NightEditor> {
  late final AppState _app = AppScope.read(context);
  NightInfo? _base;
  CuesInfo? _cues;
  KioskLink? _link;
  List<_DStep> _steps = [];
  List<String> _kiosk = [];
  var _kioskNext = true;
  var _error = '';
  var _saving = false;

  @override
  void initState() {
    super.initState();
    _open();
  }

  Future<void> _open() async {
    try {
      final (n, c, l) = (await _app.client.night(), await _app.client.cues(), await _app.client.kioskLink());
      if (!mounted) return;
      setState(() {
        _base = n;
        _cues = c;
        _link = l;
        _steps = [for (final s in n.steps) _DStep(s)];
        _kiosk = [...n.kiosk];
        _kioskNext = n.kioskNext;
      });
    } on ApiException catch (e) {
      if (mounted) setState(() => _error = e.message);
    }
  }

  void _add() {
    final used = {for (final s in _steps) s.step.id};
    var n = 1;
    while (used.contains('n$n')) {
      n++;
    }
    setState(() => _steps.add(_DStep(NightStep(id: 'n$n', name: 'Moment ${_steps.length + 1}'))));
  }

  Future<void> _save() async {
    final base = _base;
    if (base == null || _saving) return;
    setState(() => (_saving = true, _error = ''));
    try {
      final saved = await _app.client.nightSave(
        [for (final s in _steps) s.step.copyWith(name: s.step.name.trim())],
        kiosk: _kiosk,
        kioskNext: _kioskNext,
        baseRevision: base.revision,
      );
      if (mounted) Navigator.pop(context, saved);
    } on ApiException catch (e) {
      if (mounted) {
        setState(() => (_saving = false, _error = isEditConflict(e) ? 'The night was changed on another device. Cancel and open Edit again.' : e.message));
      }
    }
  }

  Future<void> _newLink() async {
    final ok = await showDialog<bool>(
      context: context,
      builder: (context) => AlertDialog(
        title: Text('New kiosk link?', style: Sx.title),
        content: Text('Every kiosk link given out so far stops working.', style: Sx.sub),
        actions: [
          TextButton(onPressed: () => Navigator.pop(context, false), child: const Text('Cancel')),
          FilledButton(style: sxDangerStyle(), onPressed: () => Navigator.pop(context, true), child: const Text('Make a new link')),
        ],
      ),
    );
    if (ok != true) return;
    try {
      final l = await _app.client.kioskNewKey();
      if (mounted) setState(() => _link = l);
    } on ApiException catch (e) {
      if (mounted) setState(() => _error = e.message);
    }
  }

  @override
  Widget build(BuildContext context) {
    final c = _cues;
    return AlertDialog(
      title: Text('Run the night', style: Sx.title),
      contentPadding: const EdgeInsets.fromLTRB(16, 12, 16, 0),
      content: SizedBox(
        width: 760,
        height: MediaQuery.sizeOf(context).height * .75,
        child: c == null
            ? Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  if (_error.isEmpty) Text('Loading.', style: Sx.sub),
                  ErrorBox(_error),
                ],
              )
            : ListView(
                children: [
                  Text(
                    'Each moment does one thing while it is the current one, and stops when the night moves on. '
                    'A moment with nothing picked just marks the time.',
                    style: Sx.sub,
                  ),
                  const SizedBox(height: 12),
                  for (final (i, d) in _steps.indexed) ...[
                    _StepEditor(
                      key: ValueKey(d.step.id),
                      step: d.step,
                      info: c,
                      onKiosk: _kiosk.contains(d.step.id),
                      kioskFull: _kiosk.length >= kioskButtonMax,
                      onChanged: (s) => setState(() => d.step = s),
                      onKioskChanged: (v) => setState(() => v ? _kiosk.add(d.step.id) : _kiosk.remove(d.step.id)),
                      onUp: i == 0 ? null : () => setState(() => _steps.insert(i - 1, _steps.removeAt(i))),
                      onDown: i == _steps.length - 1 ? null : () => setState(() => _steps.insert(i + 1, _steps.removeAt(i))),
                      onDelete: () => setState(() {
                        _steps.removeAt(i);
                        _kiosk.remove(d.step.id);
                      }),
                    ),
                    Divider(color: Sx.line, height: 24),
                  ],
                  Align(
                    alignment: Alignment.centerLeft,
                    child: MiniButton('New moment', icon: Icons.add, onPressed: _steps.length >= nightStepMax ? null : _add),
                  ),
                  const SizedBox(height: 20),
                  _KioskPanel(link: _link, kioskNext: _kioskNext, count: _kiosk.length, onNext: (v) => setState(() => _kioskNext = v), onNewLink: _newLink),
                  const SizedBox(height: 12),
                ],
              ),
      ),
      actions: [
        if (_error.isNotEmpty && c != null) SizedBox(width: 360, child: ErrorBox(_error)),
        TextButton(onPressed: () => Navigator.pop(context), child: const Text('Cancel')),
        FilledButton(onPressed: _saving || c == null ? null : _save, child: Text(_saving ? 'Saving' : 'Save')),
      ],
    );
  }
}

/// One moment's fields.
class _StepEditor extends StatelessWidget {
  const _StepEditor({
    super.key,
    required this.step,
    required this.info,
    required this.onKiosk,
    required this.kioskFull,
    required this.onChanged,
    required this.onKioskChanged,
    required this.onUp,
    required this.onDown,
    required this.onDelete,
  });

  final NightStep step;
  final CuesInfo info;
  final bool onKiosk, kioskFull;
  final ValueChanged<NightStep> onChanged;
  final ValueChanged<bool> onKioskChanged;
  final VoidCallback? onUp, onDown;
  final VoidCallback onDelete;

  @override
  Widget build(BuildContext context) {
    final a = step.action;
    void act(Hotkey h) => onChanged(step.copyWith(action: h));
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Wrap(
          spacing: 12,
          runSpacing: 10,
          crossAxisAlignment: WrapCrossAlignment.end,
          children: [
            _field(
              'Moment',
              TextFormField(
                initialValue: step.name,
                maxLength: 60,
                style: const TextStyle(fontSize: 14),
                decoration: _box(),
                onChanged: (v) => onChanged(step.copyWith(name: v)),
              ),
              width: 200,
            ),
            _field(
              'Does',
              SxMenu<String>(
                items: nightDoes,
                value: a.does,
                onPick: (d) => act(a.copyWith(does: d)),
              ),
              width: 190,
            ),
            if (a.does == 'go')
              _field(
                'Cue list',
                SxMenu<String>(
                  items: {for (final l in info.lists) l.id: l.name},
                  value: a.list,
                  hint: 'Pick the cue list',
                  hintColor: Sx.amber,
                  onPick: (id) => act(a.copyWith(list: id)),
                ),
                width: 200,
              ),
            if (a.does == 'effect')
              _field(
                'Effect',
                SxMenu<String>(
                  items: {for (final s in info.effects) s.id: '${fxKinds[s.kind]} ${s.id}'},
                  value: a.effectId,
                  hint: 'Pick the effect',
                  hintColor: Sx.amber,
                  onPick: (id) => act(a.copyWith(effectId: id)),
                ),
                width: 200,
              ),
            SxLabeledSwitch('On the kiosk', value: onKiosk, onChanged: onKiosk || !kioskFull ? onKioskChanged : null),
            _iconBtn(Icons.arrow_upward, 'Move up', onUp),
            _iconBtn(Icons.arrow_downward, 'Move down', onDown),
            _iconBtn(Icons.delete_outline, 'Delete moment', onDelete),
          ],
        ),
        if (a.does == 'looks') ...[
          const SizedBox(height: 10),
          _LooksField(
            looks: a.looks,
            info: info,
            onChanged: (l) => act(a.copyWith(looks: l)),
          ),
          CuePresetChips(
            refs: a.presets,
            info: info,
            onChanged: (refs) => act(a.copyWith(presets: refs)),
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
                  items: fadeItems(a.fade),
                  value: a.fade,
                  onPick: (v) => act(a.copyWith(fade: v)),
                ),
                width: 130,
              ),
              _field(
                'Other buttons',
                tip: _otherButtonsTip,
                Seg<bool>(
                  value: a.only,
                  options: const {false: 'Leave on', true: 'Turn off'},
                  onChanged: (v) => act(a.copyWith(only: v)),
                ),
              ),
            ],
          ),
        ],
        if (step.effects.isNotEmpty) ...[
          const SizedBox(height: 8),
          Row(
            children: [
              Text('Also turns on ${step.effects.length} effect${step.effects.length == 1 ? '' : 's'}', style: TextStyle(color: Sx.text2, fontSize: 13)),
              const SizedBox(width: 8),
              MiniButton('Clear', onPressed: () => onChanged(step.copyWith(effects: const []))),
            ],
          ),
        ],
      ],
    );
  }
}

/// The kiosk link for a tablet, and whether it shows a Next button.
class _KioskPanel extends StatelessWidget {
  const _KioskPanel({required this.link, required this.kioskNext, required this.count, required this.onNext, required this.onNewLink});

  final KioskLink? link;
  final bool kioskNext;
  final int count;
  final ValueChanged<bool> onNext;
  final VoidCallback onNewLink;

  @override
  Widget build(BuildContext context) {
    final l = link;
    return Container(
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(
        color: Sx.well,
        borderRadius: BorderRadius.circular(10),
        border: Border.all(color: Sx.line),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text('KIOSK', style: Sx.label),
          const SizedBox(height: 6),
          Text(
            'A tablet for the venue coordinator: up to $kioskButtonMax moments as big buttons, no pairing. '
            'The link only reaches the kiosk buttons. $count of $kioskButtonMax picked.',
            style: Sx.sub,
          ),
          const SizedBox(height: 8),
          SxLabeledSwitch('Show a Next moment button', value: kioskNext, onChanged: onNext),
          const SizedBox(height: 8),
          if (l != null && !l.phoneOn)
            Text('Turn on phone access in Settings for the kiosk link to work.', style: TextStyle(color: Sx.amberText, fontSize: 13)),
          if (l != null)
            for (final u in l.urls.take(2))
              Padding(
                padding: const EdgeInsets.only(top: 6),
                child: Row(
                  children: [
                    Expanded(
                      child: SelectableText(u, style: TextStyle(color: Sx.text2, fontSize: 12.5)),
                    ),
                    _iconBtn(Icons.copy, 'Copy the link', () => Clipboard.setData(ClipboardData(text: u))),
                  ],
                ),
              ),
          const SizedBox(height: 8),
          MiniButton('New kiosk link', icon: Icons.refresh, onPressed: onNewLink),
        ],
      ),
    );
  }
}
