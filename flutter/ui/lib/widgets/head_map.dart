import 'dart:async';
import 'dart:math' as math;

import 'package:flutter/gestures.dart';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:sx_api/sx_api.dart';

import '../page_store.dart';
import '../screens/rig/hover.dart';
import '../theme.dart';

// The 2D head picker of the Scene and Movement editors: the show's heads where
// ShowXpress's 2D view has them, so you pick "the left one on the truss" and
// not "Fixture 14". List mode is still there, one click away; the choice is
// kept on this computer for both editors.

/// 2D (true, the default) or List for the editors' head pickers, kept under
/// `sxh_headpick`.
class HeadPickMode extends ValueNotifier<bool> {
  HeadPickMode._() : super(true) {
    unawaited(_load());
  }

  static const _key = 'sxh_headpick';
  static HeadPickMode? _one;

  /// The one both editors share.
  static HeadPickMode get shared => _one ??= HeadPickMode._();

  PageStore? _store;
  var _picked = false;

  Future<void> _load() async {
    try {
      final s = await openPageStore();
      _store = s;
      if (!_picked) value = s.get(_key) != 'list';
    } catch (_) {
      // No storage (a test, storage off): 2D for this visit.
    }
  }

  /// Picks 2D or List and keeps it.
  void pick(bool twoD) {
    _picked = true;
    value = twoD;
    _store?.set(_key, twoD ? '2d' : 'list');
  }
}

/// A head the picker can pick.
class HeadMapHead {
  const HeadMapHead({required this.id, required this.name, required this.model, this.detail = '', this.label});

  final String id, name, model;

  /// After the name in its tooltip: "DMX 12".
  final String detail;

  /// On its dot. By default the number after `#` in the name, 1 without one.
  final String? label;

  String get shortLabel => label ?? RegExp(r'#\s*(\d+)\s*$').firstMatch(name)?[1] ?? '1';
}

/// The colours the picker gives each model, in the order the heads come.
List<Color> _modelColors() => [Sx.blue, Sx.amber, Sx.green, Sx.red, Sx.text2, Sx.dim];

/// About the size of a ShowXpress 2D view icon; [SceneView2dHead.x] and
/// [SceneView2dHead.y] are its top-left corner.
const _icon = 28.0;

/// Heads at their places in the 2D view. Click one to pick it, drag a box
/// around some to pick those (Shift adds to what is picked). Heads of the
/// show that [heads] leaves out are drawn faint, for where-am-I, and can't be
/// picked. [heads] the 2D view has no place for are listed under it.
class HeadMap extends StatefulWidget {
  const HeadMap({
    super.key,
    required this.view,
    required this.heads,
    required this.selected,
    required this.onTap,
    this.onBox,
    this.dimmed = const {},
    this.maxHeight = 340,
  });

  final SceneView2d view;
  final List<HeadMapHead> heads;
  final Set<String> selected;

  /// Faded: in the scene but not in the step on screen.
  final Set<String> dimmed;
  final ValueChanged<HeadMapHead> onTap;

  /// The heads a dragged box went round, and whether Shift was held. Null
  /// turns box picking off.
  final void Function(List<HeadMapHead> heads, bool add)? onBox;
  final double maxHeight;

  /// Whether the 2D view has a place for any of [heads]. Without one the
  /// editors show their list.
  static bool usable(SceneView2d? view, Iterable<String> ids) {
    if (view == null) return false;
    final set = ids.toSet();
    return view.heads.any((h) => h.placed && set.contains(h.id));
  }

  @override
  State<HeadMap> createState() => _HeadMapState();
}

class _HeadMapState extends State<HeadMap> {
  Offset? _from, _to, _down;

  /// Moves the pickable dots apart until none covers another, so every head
  /// can be clicked on a dense truss (ShowXpress puts icons 13 px apart).
  /// Each dot stays as near its place as it can; faint dots stay put.
  static List<({SceneView2dHead v, Offset c})> _spread(List<({SceneView2dHead v, Offset c})> spots, Set<String> pickable, double dot, Size size) {
    final ix = [
      for (final (i, s) in spots.indexed)
        if (pickable.contains(s.v.id)) i,
    ];
    final at = [for (final s in spots) s.c];
    final gap = dot + 2;
    for (var round = 0; round < 40; round++) {
      var moved = false;
      for (var a = 0; a < ix.length; a++) {
        for (var b = a + 1; b < ix.length; b++) {
          final i = ix[a], j = ix[b];
          var d = at[j] - at[i];
          var dist = d.distance;
          if (dist >= gap) continue;
          // Same spot: part them along a direction of their own.
          if (dist < .01) {
            final angle = b * 2.399963;
            d = Offset(math.cos(angle), math.sin(angle));
            dist = 1;
          }
          final push = d / dist * ((gap - dist) / 2 + .01);
          at[i] -= push;
          at[j] += push;
          moved = true;
        }
      }
      for (final i in ix) {
        at[i] = Offset(at[i].dx.clamp(dot / 2, math.max(dot / 2, size.width - dot / 2)), at[i].dy.clamp(dot / 2, math.max(dot / 2, size.height - dot / 2)));
      }
      if (!moved) break;
    }
    return [for (final (i, s) in spots.indexed) (v: s.v, c: at[i])];
  }

  @override
  Widget build(BuildContext context) {
    final byId = {for (final h in widget.heads) h.id: h};
    final placed = [
      for (final v in widget.view.heads)
        if (v.placed) v,
    ];
    final models = <String, Color>{}, palette = _modelColors();
    for (final h in widget.heads) {
      models.putIfAbsent(h.model, () => palette[models.length % palette.length]);
    }
    final missing = [
      for (final h in widget.heads)
        if (!placed.any((v) => v.id == h.id)) h,
    ];
    if (placed.isEmpty) return const SizedBox.shrink();
    final x0 = placed.map((v) => v.x!).reduce(math.min).toDouble(), y0 = placed.map((v) => v.y!).reduce(math.min).toDouble();
    final x1 = placed.map((v) => v.x!).reduce(math.max) + _icon, y1 = placed.map((v) => v.y!).reduce(math.max) + _icon;
    const pad = 14.0;
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      mainAxisSize: MainAxisSize.min,
      children: [
        LayoutBuilder(
          builder: (context, box) {
            final w = box.maxWidth.isFinite ? box.maxWidth : 600.0;
            final ew = math.max(x1 - x0, _icon), eh = math.max(y1 - y0, _icon);
            final scale = math.min(math.min((w - pad * 2) / ew, (widget.maxHeight - pad * 2) / eh), 1.6);
            final h = eh * scale + pad * 2;
            final dot = (_icon * scale).clamp(18.0, 30.0);
            // Centred across the width when the view is taller than wide.
            final left = (w - ew * scale) / 2;
            Offset at(SceneView2dHead v) => Offset(left + (v.x! - x0 + _icon / 2) * scale, pad + (v.y! - y0 + _icon / 2) * scale);
            final spots = _spread([for (final v in placed) (v: v, c: at(v))], byId.keys.toSet(), dot, Size(w, h));
            return GestureDetector(
              behavior: HitTestBehavior.opaque,
              // A box is for the mouse. On a touch screen a drag over the map
              // scrolls the page, and heads are picked one tap at a time.
              supportedDevices: const {PointerDeviceKind.mouse},
              onPanDown: (d) => _down = d.localPosition,
              onPanStart: widget.onBox == null
                  ? null
                  : (d) => setState(() {
                      _from = _down ?? d.localPosition;
                      _to = d.localPosition;
                    }),
              onPanUpdate: widget.onBox == null ? null : (d) => setState(() => _to = d.localPosition),
              onPanCancel: () => setState(() => _from = _to = null),
              onPanEnd: widget.onBox == null
                  ? null
                  : (_) {
                      final r = Rect.fromPoints(_from!, _to!);
                      setState(() => _from = _to = null);
                      final got = [
                        for (final s in spots)
                          if (byId[s.v.id] != null && r.inflate(dot / 3).contains(s.c)) byId[s.v.id]!,
                      ];
                      if (got.isNotEmpty) widget.onBox!(got, HardwareKeyboard.instance.isShiftPressed);
                    },
              child: Container(
                key: const ValueKey('head-map'),
                height: h,
                decoration: BoxDecoration(
                  color: Sx.well,
                  border: Border.all(color: Sx.line),
                  borderRadius: BorderRadius.circular(10),
                ),
                child: Stack(
                  clipBehavior: Clip.hardEdge,
                  children: [
                    for (final s in spots)
                      if (byId[s.v.id] == null)
                        Positioned(
                          left: s.c.dx - dot * .22,
                          top: s.c.dy - dot * .22,
                          child: HoverTip(
                            message: '${s.v.name} (not in here)',
                            child: Container(
                              width: dot * .44,
                              height: dot * .44,
                              decoration: BoxDecoration(color: Sx.mute.withValues(alpha: .35), shape: BoxShape.circle),
                            ),
                          ),
                        ),
                    for (final s in spots)
                      if (byId[s.v.id] case final head?)
                        Positioned(
                          left: s.c.dx - dot / 2,
                          top: s.c.dy - dot / 2,
                          child: _Dot(
                            key: ValueKey('head-map-${head.id}'),
                            head: head,
                            size: dot,
                            color: models[head.model]!,
                            on: widget.selected.contains(head.id),
                            dim: widget.dimmed.contains(head.id),
                            onTap: () => widget.onTap(head),
                          ),
                        ),
                    if (_from != null && _to != null)
                      Positioned.fromRect(
                        rect: Rect.fromPoints(_from!, _to!),
                        child: IgnorePointer(
                          child: Container(
                            decoration: BoxDecoration(
                              color: Sx.accent.withValues(alpha: .10),
                              border: Border.all(color: Sx.accent),
                            ),
                          ),
                        ),
                      ),
                  ],
                ),
              ),
            );
          },
        ),
        const SizedBox(height: 6),
        Wrap(
          spacing: 12,
          runSpacing: 4,
          crossAxisAlignment: WrapCrossAlignment.center,
          children: [
            if (models.length > 1)
              for (final m in models.entries)
                Row(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    Container(
                      width: 9,
                      height: 9,
                      decoration: BoxDecoration(color: m.value, shape: BoxShape.circle),
                    ),
                    const SizedBox(width: 5),
                    Text(m.key, style: TextStyle(fontSize: 11.5, color: Sx.dim)),
                  ],
                ),
            if (widget.onBox != null) Text('click a head · drag a box to pick several · Shift adds', style: TextStyle(fontSize: 11.5, color: Sx.mute)),
          ],
        ),
        if (missing.isNotEmpty) ...[
          const SizedBox(height: 8),
          Text('Not in the 2D view', style: TextStyle(fontSize: 11.5, color: Sx.mute)),
          const SizedBox(height: 4),
          Wrap(
            spacing: 6,
            runSpacing: 6,
            children: [
              for (final h in missing)
                HoverTap(
                  key: ValueKey('head-map-${h.id}'),
                  onTap: () => widget.onTap(h),
                  builder: (context, hover) {
                    final on = widget.selected.contains(h.id), a = widget.dimmed.contains(h.id) ? .45 : 1.0;
                    return Container(
                      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                      decoration: BoxDecoration(
                        color: on ? Sx.accent.withValues(alpha: .18 * a) : (hover ? Sx.hover : null),
                        border: Border.all(color: on ? Sx.accent : Sx.line),
                        borderRadius: BorderRadius.circular(7),
                      ),
                      child: Text(
                        h.detail.isEmpty ? h.name : '${h.name} · ${h.detail}',
                        style: TextStyle(fontSize: 12, color: Sx.text.withValues(alpha: a)),
                      ),
                    );
                  },
                ),
            ],
          ),
        ],
      ],
    );
  }
}

class _Dot extends StatelessWidget {
  const _Dot({super.key, required this.head, required this.size, required this.color, required this.on, required this.dim, required this.onTap});

  final HeadMapHead head;
  final double size;
  final Color color;
  final bool on, dim;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    final a = dim ? .4 : 1.0;
    return HoverTip(
      message: [head.name, if (head.detail.isNotEmpty) head.detail, if (dim) 'not in this step'].join(' · '),
      child: HoverTap(
        onTap: onTap,
        builder: (context, hover) => Container(
          width: size,
          height: size,
          alignment: Alignment.center,
          decoration: BoxDecoration(
            shape: BoxShape.circle,
            color: on ? Sx.accent.withValues(alpha: a) : color.withValues(alpha: (hover ? .45 : .22) * a),
            border: Border.all(
              color: on ? Sx.text.withValues(alpha: a) : color.withValues(alpha: a),
              width: on ? 2.5 : 1.5,
            ),
            boxShadow: on ? [BoxShadow(color: Sx.accent.withValues(alpha: .55), blurRadius: 8)] : null,
          ),
          child: FittedBox(
            child: Padding(
              padding: const EdgeInsets.all(3),
              child: Text(
                head.shortLabel,
                style: TextStyle(
                  fontSize: 12,
                  fontWeight: FontWeight.w800,
                  color: (on ? Sx.onPrimary : Sx.text).withValues(alpha: a),
                ),
              ),
            ),
          ),
        ),
      ),
    );
  }
}

/// List / 2D switch for a heads panel's header.
class HeadPickSwitch extends StatelessWidget {
  const HeadPickSwitch({super.key});

  @override
  Widget build(BuildContext context) => ValueListenableBuilder(
    valueListenable: HeadPickMode.shared,
    builder: (context, twoD, _) => Container(
      padding: const EdgeInsets.all(2),
      decoration: BoxDecoration(
        border: Border.all(color: Sx.line),
        borderRadius: BorderRadius.circular(8),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          for (final (v, label, icon) in [(true, '2D', Icons.grid_view_rounded), (false, 'List', Icons.view_list_rounded)])
            HoverTap(
              key: ValueKey('head-pick-${v ? '2d' : 'list'}'),
              onTap: () => HeadPickMode.shared.pick(v),
              builder: (context, hover) => Container(
                padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                decoration: BoxDecoration(color: twoD == v ? Sx.tabOn : (hover ? Sx.hover : null), borderRadius: BorderRadius.circular(6)),
                child: Row(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    Icon(icon, size: 14, color: twoD == v ? Sx.accent : Sx.dim),
                    const SizedBox(width: 4),
                    Text(
                      label,
                      style: TextStyle(fontSize: 12, fontWeight: FontWeight.w600, color: twoD == v ? Sx.text : Sx.dim),
                    ),
                  ],
                ),
              ),
            ),
        ],
      ),
    ),
  );
}
