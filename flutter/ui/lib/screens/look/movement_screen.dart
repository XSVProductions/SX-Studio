import 'dart:math' as math;

import 'package:flutter/material.dart';
import 'package:sx_api/sx_api.dart';

import '../../app_state.dart';
import '../../theme.dart';
import '../../widgets/sx_widgets.dart';
import '../rig/control_help.dart';

const _phase = ControlTip('Phase offset', 'Choose where in the movement cycle all heads start.');
const _spread = ControlTip('Spread across heads', 'Stagger the heads along the movement cycle so they follow one another.');
const _rigOrder = ControlTip('Rig order / Around the room', 'Choose whether the stagger follows patch order or fixture positions around the room.');
const _mirror = ControlTip('Mirror right side', 'Reverse the left and right motion on fixtures on the right side.');

/// Editors, animated pan and tilt paths, and reviewed export for movement presets.
class MovementScreen extends StatefulWidget {
  const MovementScreen({super.key, required this.onBack, this.backLabel = 'One-click Looks'});
  final VoidCallback onBack;
  final String backLabel;

  @override
  State<MovementScreen> createState() => _MovementScreenState();
}

class _MovementScreenState extends State<MovementScreen> with SingleTickerProviderStateMixin {
  late final _app = AppScope.read(context);
  late final _ticker = createTicker((elapsed) => _elapsed.value = elapsed.inMicroseconds / 1000000);
  final _elapsed = ValueNotifier<double>(0);
  final _name = TextEditingController();
  MovementPreset _draft = const MovementPreset();
  MovementBook? _book;
  var _working = false, _preview = true;
  String _error = '', _message = '';

  @override
  void initState() {
    super.initState();
    _ticker.start();
    _load();
  }

  @override
  void dispose() {
    _ticker.dispose();
    _elapsed.dispose();
    _name.dispose();
    super.dispose();
  }

  Future<void> _load() => _run(() async {
    final book = await _app.client.movementsPresets();
    if (mounted) setState(() => _book = book);
  });

  Future<void> _run(Future<void> Function() work) async {
    if (_working) return;
    setState(() {
      _working = true;
      _error = '';
      _message = '';
    });
    try {
      await work();
    } on ApiException catch (error) {
      if (mounted) setState(() => _error = error.message);
    } finally {
      if (mounted) setState(() => _working = false);
    }
  }

  void _set(MovementPreset preset) => setState(() => _draft = preset);

  Future<void> _preset() => _run(() async {
    final name = _name.text.trim();
    final saved = await _app.client.movementSavePreset(_draft.copyWith(name: name));
    if (mounted) {
      setState(() {
        _book = MovementBook(saved, _book!.groups);
        _message = 'Saved SX preset $name';
      });
    }
  });

  Future<void> _scene() => _run(() async {
    final draft = _draft.copyWith(name: _name.text.trim());
    final review = await _app.client.movementReview(draft);
    if (!mounted) return;
    FocusScope.of(context).unfocus();
    final approved = await showModalBottomSheet<bool>(
      context: context,
      useSafeArea: true,
      isScrollControlled: true,
      backgroundColor: Sx.card,
      constraints: const BoxConstraints(maxWidth: 700),
      builder: (context) => Padding(
        padding: const EdgeInsets.all(20),
        child: SizedBox(
          height: MediaQuery.sizeOf(context).height * .65,
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text('Review new ShowXpress scene', style: Sx.title),
              const SizedBox(height: 8),
              Text(review.file, style: Sx.title),
              Text('${review.steps} steps for ${review.heads} moving heads', style: Sx.sub),
              const SizedBox(height: 8),
              Text('This adds one file. If ShowXpress is open, the save waits until it closes.', style: Sx.sub),
              const SizedBox(height: 8),
              Expanded(
                child: SizedBox(
                  width: double.infinity,
                  child: DecoratedBox(
                    decoration: Sx.tint(Sx.green),
                    child: SingleChildScrollView(
                      padding: const EdgeInsets.all(8),
                      child: Text(
                        review.text,
                        style: TextStyle(fontFamily: 'monospace', color: Sx.text2, fontSize: 11),
                      ),
                    ),
                  ),
                ),
              ),
              const SizedBox(height: 8),
              Wrap(
                spacing: 8,
                children: [
                  OutlinedButton(onPressed: () => Navigator.pop(context, false), child: const Text('Back')),
                  FilledButton(onPressed: () => Navigator.pop(context, true), child: const Text('Confirm save')),
                ],
              ),
            ],
          ),
        ),
      ),
    );
    if (!mounted || approved != true) return;
    await _app.client.status();
    final result = await _app.client.movementSaveScene(draft, review);
    if (!mounted) return;
    if (!result.ok) throw ApiException(result.error);
    final queued = result.extra.boolean('queued');
    if (!queued) _app.sceneMade(review.file.split('/').last);
    setState(() => _message = queued ? 'Scene queued until ShowXpress closes' : 'Saved ${review.file}');
  });

  @override
  Widget build(BuildContext context) {
    final book = _book;
    final group = book?.groups.where((item) => item.key == _draft.group).firstOrNull;
    final right = (_draft.around ? group?.aroundRight : group?.right) ?? const <bool>[];
    final canSave = !_working && book != null && _name.text.trim().isNotEmpty;
    Widget slider(String name, double value, ValueChanged<double> onChange, {bool hz = false}) => Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(hz ? '$name ${value.toStringAsFixed(2)} Hz' : '$name ${(value * 100).round()} percent', style: Sx.sub),
        Slider(value: value, min: hz ? .125 : 0, max: hz ? 2 : 1, onChanged: onChange),
      ],
    );

    return ScreenBody(
      bar: SaveBar(
        hint: _message,
        actions: [
          OutlinedButton(onPressed: canSave ? _preset : null, child: const Text('Save as SX preset')),
          FilledButton(onPressed: canSave && right.isNotEmpty ? _scene : null, child: const Text('Save as ShowXpress scene')),
        ],
      ),
      children: [
        SxCard(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              SxHeader(
                'Movement presets',
                sub: 'Build a repeating movement for moving heads. Save the settings to reuse, or review a scene to add to ShowXpress.',
                actions: [
                  const ControlHelp('Movement preset controls', [_phase, _spread, _rigOrder, _mirror]),
                  MiniButton(widget.backLabel, onPressed: widget.onBack),
                ],
              ),
              ErrorBox(_error),
              if (_working && book == null) Text('Reading moving heads', style: Sx.sub),
              if (book != null) ...[
                if (book.presets.isNotEmpty)
                  SxMenu<String>(
                    items: {for (final preset in book.presets) preset.name: preset.name},
                    hint: 'Load an SX preset',
                    value: null,
                    onPick: (name) {
                      final preset = book.presets.firstWhere((item) => item.name == name);
                      _name.text = preset.name;
                      _set(preset);
                    },
                  ),
                TextField(
                  controller: _name,
                  maxLength: 80,
                  decoration: const InputDecoration(labelText: 'Movement name'),
                  onChanged: (_) => setState(() {}),
                ),
                Wrap(
                  spacing: 12,
                  runSpacing: 8,
                  children: [
                    SizedBox(
                      width: 220,
                      child: SxMenu<String>(
                        items: movementShapes,
                        value: _draft.shape,
                        onPick: (shape) => _set(_draft.copyWith(shape: shape)),
                      ),
                    ),
                    SizedBox(
                      width: 220,
                      child: SxMenu<String>(
                        items: {for (final g in book.groups) g.key: '${g.name} (${g.right.length})'},
                        value: group?.key,
                        hint: 'Choose moving heads',
                        onPick: (key) => _set(_draft.copyWith(group: key)),
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 12),
                LayoutBuilder(
                  builder: (context, constraints) {
                    final narrow = constraints.maxWidth < 660;
                    final controls = Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        slider('Size X', _draft.sizeX, (v) => _set(_draft.copyWith(sizeX: v))),
                        slider('Size Y', _draft.sizeY, (v) => _set(_draft.copyWith(sizeY: v))),
                        slider('Centre X', _draft.centerX, (v) => _set(_draft.copyWith(centerX: v))),
                        slider('Centre Y', _draft.centerY, (v) => _set(_draft.copyWith(centerY: v))),
                        slider('Speed', _draft.speedHz, (v) => _set(_draft.copyWith(speedHz: v)), hz: true),
                        _phase.wrap(slider('Phase offset', _draft.phase, (v) => _set(_draft.copyWith(phase: v)))),
                        _spread.wrap(slider('Spread across heads', _draft.spread, (v) => _set(_draft.copyWith(spread: v)))),
                        _rigOrder.wrap(
                          SxMenu<bool>(
                            items: const {false: 'Rig order', true: 'Around the room'},
                            value: _draft.around,
                            onPick: (value) => _set(_draft.copyWith(around: value)),
                          ),
                        ),
                        _mirror.wrap(
                          MiniButton(
                            'Mirror right side',
                            on: _draft.mirror,
                            onPressed: _working ? null : () => _set(_draft.copyWith(mirror: !_draft.mirror)),
                          ),
                        ),
                      ],
                    );
                    final preview = Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        SxHeader(
                          'Pan and tilt preview',
                          actions: [
                            MiniButton(
                              _preview ? 'Pause' : 'Play',
                              onPressed: () => setState(() {
                                _preview = !_preview;
                                if (_preview) {
                                  _ticker.start();
                                } else {
                                  _ticker.stop();
                                }
                              }),
                            ),
                          ],
                        ),
                        RepaintBoundary(
                          child: AspectRatio(
                            aspectRatio: 1.5,
                            child: CustomPaint(painter: _MovementPainter(_draft, right, _elapsed, Sx.well, Sx.line, Sx.accent, Sx.blue)),
                          ),
                        ),
                        Text('Pan left to right. Tilt bottom to top.', style: Sx.sub),
                      ],
                    );
                    return narrow
                        ? Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [preview, const SizedBox(height: 14), controls])
                        : Row(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Expanded(child: controls),
                              const SizedBox(width: 24),
                              Expanded(child: preview),
                            ],
                          );
                  },
                ),
              ],
            ],
          ),
        ),
      ],
    );
  }
}

class _MovementPainter extends CustomPainter {
  _MovementPainter(this.preset, this.right, this.elapsed, this.background, this.grid, this.leftColor, this.rightColor) : super(repaint: elapsed);
  final MovementPreset preset;
  final List<bool> right;
  final ValueNotifier<double> elapsed;
  final Color background, grid, leftColor, rightColor;

  @override
  void paint(Canvas canvas, Size size) {
    canvas.drawRRect(RRect.fromRectAndRadius(Offset.zero & size, const Radius.circular(10)), Paint()..color = background);
    final rect = (Offset.zero & size).deflate(12);
    for (var i = 0; i <= 8; i++) {
      final x = rect.left + rect.width * i / 8, y = rect.top + rect.height * i / 8;
      final paint = Paint()..color = grid;
      canvas.drawLine(Offset(x, rect.top), Offset(x, rect.bottom), paint);
      canvas.drawLine(Offset(rect.left, y), Offset(rect.right, y), paint);
    }
    Offset point(double turns, int index, bool mirrored) {
      final (x, y) = preset.point(turns, index, right.length, right: mirrored);
      return Offset(rect.left + x * rect.width, rect.bottom - y * rect.height);
    }

    for (final b in [false, if (preset.mirror && right.contains(true)) true]) {
      final path = Path()..addPolygon([for (var i = 0; i < 96; i++) point(i / 96, 0, b)], true);
      canvas.drawPath(
        path,
        Paint()
          ..color = (b ? rightColor : leftColor).withValues(alpha: .65)
          ..strokeWidth = 1.5
          ..style = PaintingStyle.stroke,
      );
    }
    final count = math.max(right.length, 1);
    for (var i = 0; i < count; i++) {
      final b = preset.mirror && right.isNotEmpty && right[i];
      final dot = point(elapsed.value * preset.speedHz, i, b);
      canvas.drawCircle(dot, 4, Paint()..color = b ? rightColor : leftColor);
    }
  }

  @override
  bool shouldRepaint(covariant _MovementPainter oldDelegate) => true;
}
