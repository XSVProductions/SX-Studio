import 'dart:async';

import 'package:flutter/material.dart';
import 'package:sx_api/sx_api.dart';

import '../../app_state.dart';
import '../../theme.dart';
import '../../widgets/sx_widgets.dart';
import '../rig/control_help.dart';

/// The Drop transport and inline settings used by both the Player and Music.
class DropCard extends StatefulWidget {
  const DropCard({super.key, this.compact = false});

  final bool compact;

  @override
  State<DropCard> createState() => _DropCardState();
}

const _dropOn = ControlTip('On', 'Enables drop lighting and its manual controls.');
const _armDrop = ControlTip('Arm Drop', 'Queue one drop for the next downbeat or detected drop. Disarm cancels the trigger.');
const _fireDrop = ControlTip('Fire Drop Now', 'Apply the drop look immediately.');
const _autoDrop = ControlTip('Auto', 'Fire the drop look when the music detector hears a drop.');
const _holdColour = ControlTip('Keep one colour between drops', 'Keep the first palette colour on between drops.');
const _buildDepth = ControlTip('Build depth', 'Set how strongly the build and the gap before a drop affect the lights.');
const _holdDrop = ControlTip('Hold', 'Set how many bars the drop look holds before returning to the playing scenes.');

class _DropCardState extends State<DropCard> {
  late final _app = AppScope.read(context);
  DropInfo? _info;
  List<Preset> _presets = const [];
  List<PressedOnAir> _sxButtons = const [];
  Timer? _poll;
  String _error = '';
  bool _busy = false, _loading = false;
  bool? _expanded;
  bool _sxExpanded = false;
  int? _depth, _holdBars;
  int _request = 0;

  @override
  void initState() {
    super.initState();
    _load(catalog: true);
    _poll = Timer.periodic(const Duration(milliseconds: 850), (_) {
      if (!_busy && !_loading && (_app.tab == 'lab' || _app.tab == 'skip')) _load();
    });
  }

  @override
  void dispose() {
    _poll?.cancel();
    super.dispose();
  }

  Future<void> _load({bool catalog = false}) async {
    final sequence = ++_request;
    _loading = true;
    try {
      final next = await _app.client.drop(presets: catalog);
      if (!mounted || sequence != _request) return;
      final previous = _info;
      if (catalog ||
          previous == null ||
          previous.state != next.state ||
          previous.playing != next.playing ||
          previous.blackout != next.blackout ||
          previous.showXpress != next.showXpress ||
          previous.sxError != next.sxError ||
          previous.settings != next.settings) {
        setState(() {
          _info = next;
          if (catalog) {
            _presets = next.presets;
            _sxButtons = next.sxButtons;
          }
        });
      }
    } on ApiException {
      // The status card stays quiet when this connection has no Drop route.
    } finally {
      _loading = false;
    }
  }

  Future<void> _action(Future<DropInfo> Function(SxClient) action) async {
    if (_busy) return;
    ++_request;
    setState(() {
      _busy = true;
      _error = '';
    });
    try {
      final info = await action(_app.client);
      if (mounted) setState(() => _info = info);
    } on ApiException catch (error) {
      if (mounted) setState(() => _error = error.message);
    } finally {
      if (mounted) {
        setState(() {
          _busy = false;
          _depth = _holdBars = null;
        });
      }
    }
  }

  Future<void> _patch(Json changes) => _action((client) => client.dropSave(changes));

  void _showSettings(bool show) {
    setState(() => _expanded = show);
    if (show && !_busy) _load(catalog: true);
  }

  @override
  Widget build(BuildContext context) {
    final info = _info;
    if (info == null) return const SizedBox.shrink();
    final body = LayoutBuilder(
      builder: (context, box) {
        final phone = sxPhone(context);
        final wide = box.maxWidth >= 860;
        final expanded = _expanded ?? (!widget.compact && info.settings.on && (!phone || info.playing));
        final transport = _transport(info, hero: wide && expanded);
        final settingsButton = MiniButton(expanded ? 'Hide drop settings' : 'Drop settings', onPressed: () => _showSettings(!expanded));
        // Off and not being set up: one line, so it doesn't push the show down.
        if (!info.settings.on && !expanded) {
          return Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              SxHeader(
                'Drop engine',
                actions: [
                  const ControlHelp('Drop controls', [_dropOn, _armDrop, _fireDrop, _autoDrop, _holdColour, _buildDepth, _holdDrop]),
                  settingsButton,
                  _dropOn.wrap(SxLabeledSwitch('On', value: false, onChanged: _busy ? null : (on) => _patch({'on': on}))),
                ],
              ),
              Text('Off. Turn it on to arm and fire drops.', key: const ValueKey('drop-off-line'), style: Sx.sub),
              ErrorBox(_error),
            ],
          );
        }
        return Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            SxHeader(
              'Drop engine',
              actions: [
                const ControlHelp('Drop controls', [_dropOn, _armDrop, _fireDrop, _autoDrop, _holdColour, _buildDepth, _holdDrop]),
                _dropOn.wrap(SxLabeledSwitch('On', value: info.settings.on, onChanged: _busy ? null : (on) => _patch({'on': on}))),
              ],
            ),
            if (phone) ...[const SizedBox(height: 8), transport],
            const SizedBox(height: 10),
            _DropStatus(state: info.state, wide: box.maxWidth >= 620),
            const SizedBox(height: 8),
            if (!phone && (!wide || !expanded)) ...[transport, const SizedBox(height: 8)],
            Align(alignment: Alignment.centerLeft, child: settingsButton),
            if (expanded) ...[
              const SizedBox(height: 9),
              if (wide)
                Row(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Expanded(flex: 4, child: _palette(info.settings)),
                    const SizedBox(width: 10),
                    Expanded(flex: 4, child: _look(info.settings)),
                    const SizedBox(width: 10),
                    Expanded(
                      flex: 3,
                      child: _DropPanel(title: 'Trigger', child: transport),
                    ),
                  ],
                )
              else ...[
                _palette(info.settings),
                const SizedBox(height: 10),
                _look(info.settings),
              ],
              if (!_app.standalone) const SizedBox(height: 9),
              if (!_app.standalone)
                Align(
                  alignment: Alignment.centerLeft,
                  child: MiniButton(
                    _sxExpanded ? 'Hide ShowXpress buttons' : 'On ShowXpress',
                    onPressed: () {
                      setState(() => _sxExpanded = !_sxExpanded);
                      if (_sxExpanded && !_busy) _load(catalog: true);
                    },
                  ),
                ),
              if (_sxExpanded) ...[const SizedBox(height: 9), _showXpress(info.settings.sx)],
            ],
            ErrorBox(_error),
          ],
        );
      },
    );
    return widget.compact ? body : SxCard(child: body);
  }

  Widget _transport(DropInfo info, {required bool hero}) {
    final reason = info.showXpress && !info.settings.on
        ? 'Turn on the Drop engine to arm or fire.'
        : info.showXpress && info.sxError.isNotEmpty
        ? info.sxError
        : !info.playing && info.settings.sx.configured
        ? 'Start the SX Player or ShowXpress to arm or fire a drop.'
        : !info.playing
        ? 'Start the SX Player to arm or fire a drop.'
        : !info.settings.on
        ? 'Turn on the Drop engine to arm or fire.'
        : info.blackout
        ? 'Release Blackout to arm or fire a drop.'
        : '';
    final ready = reason.isEmpty && !_busy;
    final armed = info.state.armed;
    final arm = _armDrop.wrap(
      OutlinedButton(
        style: armed
            ? OutlinedButton.styleFrom(
                foregroundColor: Sx.amber,
                side: BorderSide(color: Sx.amber),
              )
            : null,
        onPressed: ready ? () => _action((client) => client.dropArm(!armed)) : null,
        child: Text(armed ? 'Disarm Drop' : 'Arm Drop'),
      ),
    );
    final fire = _fireDrop.wrap(
      FilledButton(
        style: hero ? FilledButton.styleFrom(minimumSize: const Size(0, 62)) : null,
        onPressed: ready ? () => _action((client) => client.dropFire()) : null,
        child: const Text('Fire Drop Now'),
      ),
    );
    return Column(
      crossAxisAlignment: hero ? CrossAxisAlignment.stretch : CrossAxisAlignment.start,
      children: [
        if (hero) ...[arm, const SizedBox(height: 8), fire] else Wrap(spacing: 8, runSpacing: 5, children: [arm, fire]),
        if (reason.isNotEmpty)
          Padding(
            padding: const EdgeInsets.only(top: 4),
            child: Text(reason, style: Sx.sub),
          ),
      ],
    );
  }

  Widget _showXpress(DropSxSettings settings) {
    final pages = <String, List<PressedOnAir>>{};
    for (final b in _sxButtons) {
      pages.putIfAbsent(b.page, () => []).add(b);
    }
    Future<void> save(Json choices) => _patch({'sx': choices});
    Widget picker(String label, String value, Iterable<PressedOnAir> buttons, ValueChanged<String> onPick, {bool showPage = false}) => Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Text(label, style: Sx.sub),
        const SizedBox(height: 3),
        SxMenu<String>(
          items: {'': 'No button', for (final b in buttons) b.title: showPage ? '${b.page}, ${b.title}' : b.title},
          value: value,
          hint: value.isEmpty ? 'No button' : '$value unavailable',
          onPick: _busy ? null : onPick,
        ),
      ],
    );
    return _DropPanel(
      title: 'On ShowXpress',
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Text('Pick buttons from the ShowXpress live board. Use separate pages for buttons that must play together.', style: Sx.sub),
          if (pages.isEmpty) Text('No eligible live buttons found. Buttons need unique titles.', style: Sx.sub),
          const SizedBox(height: 8),
          picker('Drop look', settings.look, _sxButtons, (value) => save({'look': value}), showPage: true),
          const SizedBox(height: 8),
          picker('White flash', settings.flash, _sxButtons, (value) => save({'flash': value}), showPage: true),
          for (final page in {...pages.keys, ...settings.colour1.keys, ...settings.colour2.keys}) ...[
            const SizedBox(height: 10),
            Text(page, style: Sx.title),
            const SizedBox(height: 4),
            Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Expanded(
                  child: picker(
                    'Colour 1',
                    settings.colour1[page] ?? '',
                    pages[page] ?? const [],
                    (value) => save({
                      'colour1': {page: value},
                    }),
                  ),
                ),
                const SizedBox(width: 8),
                Expanded(
                  child: picker(
                    'Colour 2',
                    settings.colour2[page] ?? '',
                    pages[page] ?? const [],
                    (value) => save({
                      'colour2': {page: value},
                    }),
                  ),
                ),
              ],
            ),
          ],
        ],
      ),
    );
  }

  Widget _palette(DropSettings settings) {
    final choices = _presets.where((preset) => preset.kind == 'color').toList();
    Widget colours(String label, String key, String selected) => Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(label, style: Sx.sub),
        const SizedBox(height: 4),
        _TileGrid(
          maxColumns: 2,
          widthPerTile: 140,
          children: [
            for (final preset in choices) _tile(preset.name, preset.id == selected, () => _patch({key: preset.id}), swatch: preset.hex),
            if (selected.isEmpty || !choices.any((preset) => preset.id == selected))
              _tile(selected.isEmpty ? 'Scene colour' : 'Missing colour', true, () => _patch({key: ''})),
          ],
        ),
      ],
    );
    return _DropPanel(
      title: 'Palette',
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Seg<String>(value: settings.palette, options: _paletteShort, onChanged: (palette) => _patch({'palette': palette})),
          const SizedBox(height: 9),
          colours('Primary colour', 'colour1', settings.colour1),
          if (settings.palette == 'couple') ...[const SizedBox(height: 9), colours('Second colour', 'colour2', settings.colour2)],
          const SizedBox(height: 9),
          Wrap(
            spacing: 12,
            runSpacing: 4,
            children: [
              _autoDrop.wrap(SxLabeledSwitch('Auto', value: settings.auto, onChanged: _busy ? null : (on) => _patch({'auto': on}))),
              _holdColour.wrap(SxLabeledSwitch('Keep one colour between drops', value: settings.hold, onChanged: _busy ? null : (on) => _patch({'hold': on}))),
            ],
          ),
        ],
      ),
    );
  }

  Widget _look(DropSettings settings) {
    final positions = _presets.where((preset) => preset.kind == 'position');
    final depth = _depth ?? settings.depth, hold = _holdBars ?? settings.holdBars;
    return _DropPanel(
      title: 'Drop look',
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          _TileGrid(
            maxColumns: 2,
            widthPerTile: 120,
            children: [
              for (final preset in positions)
                _tile(preset.name, preset.id == settings.position, () => _patch({'position': preset.id}), detail: '${preset.heads.length} heads'),
              _tile('Scene position', settings.position.isEmpty, () => _patch({'position': ''})),
            ],
          ),
          if (settings.position.isNotEmpty && !positions.any((preset) => preset.id == settings.position))
            Text('Position preset missing', style: Sx.sub.copyWith(color: Sx.amber)),
          const SizedBox(height: 8),
          Text('Beam preset', style: Sx.sub),
          SxMenu<String>(
            items: {'': 'Scene beam', for (final preset in _presets.where((preset) => preset.kind == 'beam')) preset.id: preset.name},
            value: settings.beam,
            hint: 'Beam preset missing',
            onPick: _busy ? null : (beam) => _patch({'beam': beam}),
          ),
          const SizedBox(height: 9),
          Text('Build depth $depth%', style: Sx.sub),
          _buildDepth.wrap(
            Slider(
              label: 'Build depth $depth%',
              value: depth.toDouble(),
              max: 100,
              onChanged: _busy ? null : (value) => setState(() => _depth = value.round()),
              onChangeEnd: (value) => _patch({'depth': value.round()}),
            ),
          ),
          Text('Hold $hold ${hold == 1 ? 'bar' : 'bars'}', style: Sx.sub),
          _holdDrop.wrap(
            Slider(
              label: 'Hold $hold ${hold == 1 ? 'bar' : 'bars'}',
              value: hold.toDouble(),
              min: 1,
              max: 64,
              divisions: 63,
              onChanged: _busy ? null : (value) => setState(() => _holdBars = value.round()),
              onChangeEnd: (value) => _patch({'holdBars': value.round()}),
            ),
          ),
        ],
      ),
    );
  }

  Widget _tile(String title, bool selected, VoidCallback onTap, {String? swatch, String? detail}) {
    final hex = swatch == null ? null : int.tryParse(swatch, radix: 16);
    return Semantics(
      button: true,
      selected: selected,
      child: Material(
        color: selected ? Sx.accent.withValues(alpha: .09) : Sx.well,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(8),
          side: BorderSide(color: selected ? Sx.accent : Sx.line),
        ),
        clipBehavior: Clip.antiAlias,
        child: InkWell(
          onTap: _busy ? null : onTap,
          child: Padding(
            padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 7),
            child: Row(
              children: [
                if (hex != null) ...[
                  Container(
                    width: 15,
                    height: 15,
                    decoration: BoxDecoration(
                      shape: BoxShape.circle,
                      color: Color(0xff000000 | hex),
                      border: Border.all(color: Sx.line2),
                    ),
                  ),
                  const SizedBox(width: 6),
                ],
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        title,
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                        style: Sx.sub.copyWith(color: Sx.text, fontWeight: FontWeight.w600),
                      ),
                      if (detail != null) Text(detail, style: Sx.sub.copyWith(fontSize: 11)),
                    ],
                  ),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}

/// [dropPalettes] in words short enough for one row of the palette panel.
const _paletteShort = {'single': 'One colour', 'accent': 'With white', 'couple': 'Two colours'};

class _DropPanel extends StatelessWidget {
  const _DropPanel({required this.title, required this.child});
  final String title;
  final Widget child;

  @override
  Widget build(BuildContext context) => Container(
    padding: const EdgeInsets.all(11),
    decoration: BoxDecoration(
      color: Sx.panel,
      border: Border.all(color: Sx.line),
      borderRadius: BorderRadius.circular(10),
    ),
    child: Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Text(title, style: Sx.title),
        const SizedBox(height: 8),
        child,
      ],
    ),
  );
}

class _TileGrid extends StatelessWidget {
  const _TileGrid({required this.maxColumns, required this.widthPerTile, required this.children});
  final int maxColumns;
  final double widthPerTile;
  final List<Widget> children;

  @override
  Widget build(BuildContext context) => LayoutBuilder(
    builder: (context, box) {
      const gap = 6.0;
      final columns = ((box.maxWidth + gap) / (widthPerTile + gap)).floor().clamp(1, maxColumns);
      final width = (box.maxWidth - gap * (columns - 1)) / columns;
      return Wrap(
        spacing: gap,
        runSpacing: gap,
        children: [for (final child in children) SizedBox(width: width, child: child)],
      );
    },
  );
}

class _DropStatus extends StatelessWidget {
  const _DropStatus({required this.state, required this.wide});
  final DropState state;
  final bool wide;

  @override
  Widget build(BuildContext context) {
    Widget label(String value, {Color? tone}) => Text(value, style: Sx.title.copyWith(color: tone ?? Sx.text, fontSize: 13));
    final phaseTone = switch (state.phase) {
      'build' || 'gap' => Sx.amber,
      'drop' => Sx.accent,
      _ => Sx.text,
    };
    final cells = <(String, Widget, Color?)>[
      ('Phase', label(dropPhases[state.phase] ?? 'Waiting', tone: phaseTone), state.idle ? null : phaseTone),
      (
        'Build level',
        Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            label('Level ${state.stage} of 3'),
            const SizedBox(height: 5),
            Row(
              children: [
                for (var i = 0; i < 3; i++) ...[
                  if (i > 0) const SizedBox(width: 3),
                  Expanded(
                    child: Container(
                      height: 5,
                      decoration: BoxDecoration(color: i < state.stage ? Sx.amber : Sx.line2, borderRadius: BorderRadius.circular(3)),
                    ),
                  ),
                ],
              ],
            ),
          ],
        ),
        null,
      ),
      ('Trigger', label(state.armed ? 'Armed' : 'Disarmed', tone: state.armed ? Sx.accent : null), state.armed ? Sx.accent : null),
      (
        'Hold',
        label(
          state.barsLeft > 0
              ? 'Holds ${state.barsLeft} ${state.barsLeft == 1 ? 'bar' : 'bars'}'
              : state.armed
              ? 'Waits for bar 1'
              : 'Standing by',
        ),
        null,
      ),
    ];
    return _TileGrid(
      maxColumns: wide ? 4 : 2,
      widthPerTile: wide ? 135 : 100,
      children: [
        for (final (title, body, tone) in cells)
          Container(
            constraints: const BoxConstraints(minHeight: 62),
            padding: const EdgeInsets.all(8),
            decoration: tone != null
                ? Sx.tint(tone, radius: 8)
                : BoxDecoration(
                    color: Sx.well,
                    border: Border.all(color: Sx.line),
                    borderRadius: BorderRadius.circular(8),
                  ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(title, style: Sx.sub.copyWith(fontSize: 11)),
                const SizedBox(height: 2),
                body,
              ],
            ),
          ),
      ],
    );
  }
}
