import 'dart:typed_data';

import 'package:flutter/foundation.dart' show kIsWeb;
import 'package:flutter/material.dart';
import 'package:flutter/rendering.dart';
import 'package:sx_api/sx_api.dart';

import '../../app_state.dart';
import '../../tabs.dart';
import '../../theme.dart';
import '../../widgets/sx_widgets.dart';
import '../rig/hover.dart';
import '../settings/settings_model.dart';
import '../settings/update_card.dart';

/// The line under each tile's name, the old app's wording.
const _tileText = {
  'rt': "Which mover hangs where, for the 2D view, Tonight's Rig and Strobe",
  'aim': "Fit the dance floor and AROUND ROOM to tonight's venue",
  'color': 'The decor colour on the movers and uplights',
  'pre': 'Check the show, lighting output and laptop before the gig',
  'lab': "Play your show's buttons straight to the lights",
  'auto': 'Your looks change every few bars while you mix',
  'fx': 'Run effects over the playing scenes',
  'cues': 'Step through cues and trigger looks with hotkeys',
  'presets': 'Save reusable colours, positions and beams',
  'viz': 'Set up the venue and see what the lights are doing',
  'rig': 'Which heads are hung tonight',
  'skip': 'The heads the SKIP FLASH button uses',
  'apc': 'Move pads and pick their colours',
  'apc40': 'Your own pages of pads for the APC40',
  'speed': 'Which fader drives which button',
  'fixtures': 'Manage fixture profiles and the patch',
  'scene': 'Change a scene and see it on the lights',
  'move': "Change a movement's shape and speed",
  'look': 'Make a new scene from a template',
  'health': 'Find and fix problems in the show',
  'settings': 'Google Drive, phone & iPad, tabs, light mode, export & import',
};

/// SX Studio mode words a few tiles for its own kind of show.
const _studioText = {'pre': 'Check this show and its DMX output', 'settings': 'Workspace, tabs, output and show transfer'};

/// Home's sections are the header menus: the same groups, tabs, order and
/// names (Settings decides those), so what you learn on one works on the
/// other. Settings closes the last section.
List<(String, List<TabDef>)> homeSections(SettingsModel m) {
  final shown = m.visible();
  return [
    for (final g in TabGroup.values)
      if ([
            for (final t in shown)
              if (t.group == g) t,
          ]
          case final inGroup when inGroup.isNotEmpty || g == TabGroup.values.last)
        (g.title, inGroup),
  ];
}

/// The start screen: the brand banner, the two things a gig night starts
/// with, then a tile per tab grouped as the header menus are.
class HomeScreen extends StatelessWidget {
  const HomeScreen({super.key, this.phone = kIsWeb});

  final bool phone;

  @override
  Widget build(BuildContext context) {
    final app = AppScope.of(context);
    final m = SettingsModel.of(app);
    return ListenableBuilder(listenable: Listenable.merge([m, app]), builder: (context, _) => _body(context, m));
  }

  Widget _body(BuildContext context, SettingsModel m) {
    final studio = m.mode == WorkspaceMode.studio;
    final sections = homeSections(m);
    final last = sections.length - 1;
    final shown = {for (final t in m.visible()) t.id};
    return ScreenBody(
      bar: const SaveBar(hint: 'Pick a tab above to start. Tabs that edit the show say so and have their own Save.'),
      children: [
        const _Hero(),
        if (shown.contains('lab') || shown.contains('pre'))
          Wrap(
            spacing: 10,
            runSpacing: 8,
            children: [
              if (shown.contains('lab'))
                FilledButton.icon(
                  key: const ValueKey('home-open-player'),
                  onPressed: () => AppScope.read(context).go('lab'),
                  icon: const Icon(Icons.play_arrow, size: 18),
                  label: const Text('Open SX Player'),
                ),
              if (shown.contains('pre'))
                OutlinedButton.icon(
                  key: const ValueKey('home-open-pre'),
                  onPressed: () => AppScope.read(context).go('pre'),
                  icon: const Icon(Icons.checklist, size: 18),
                  label: const Text('Pre-show Check'),
                ),
            ],
          ),
        for (final (k, (title, inGroup)) in sections.indexed)
          Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Padding(
                padding: const EdgeInsets.fromLTRB(2, 0, 2, 10),
                child: Text(title.toUpperCase(), style: Sx.label.copyWith(letterSpacing: 1.6, fontWeight: FontWeight.w600)),
              ),
              LayoutBuilder(
                builder: (context, box) {
                  final tiles = [
                    for (final t in inGroup) (id: t.id, name: m.nameOf(t), text: (studio ? _studioText[t.id] : null) ?? _tileText[t.id] ?? ''),
                    if (k == last) (id: 'settings', name: 'Settings', text: (studio ? _studioText['settings'] : null) ?? _tileText['settings']!),
                  ];
                  // Rows of equal-height tiles, four across, or two on a narrow screen.
                  final columns = box.maxWidth > 820 ? 4 : 2;
                  return Column(
                    children: [
                      for (var i = 0; i < tiles.length; i += columns)
                        Padding(
                          padding: EdgeInsets.only(top: i == 0 ? 0 : 10),
                          child: IntrinsicHeight(
                            child: Row(
                              crossAxisAlignment: CrossAxisAlignment.stretch,
                              children: [
                                for (var c = 0; c < columns; c++) ...[
                                  if (c > 0) const SizedBox(width: 10),
                                  Expanded(child: i + c < tiles.length ? _Tile(tiles[i + c]) : const SizedBox.shrink()),
                                ],
                              ],
                            ),
                          ),
                        ),
                    ],
                  );
                },
              ),
            ],
          ),
      ],
    );
  }
}

/// One Home tile: the tab it opens, its name as the menus show it, and a line.
typedef _TileDef = ({String id, String name, String text});

/// The banner. It keeps its dark colors in the light theme, as the old one did.
class _Hero extends StatelessWidget {
  const _Hero();

  String _showLabel(WorkspaceInfo? ws) {
    if (ws == null) return '';
    if (ws.mode == WorkspaceMode.studio) {
      final path = ws.path.trim();
      if (path.isNotEmpty) {
        final sep = path.lastIndexOf(RegExp(r'[/\\]'));
        return sep >= 0 ? path.substring(sep + 1) : path;
      }
      return ws.name.trim().isEmpty ? 'No standalone show open' : ws.name.trim();
    }
    return ws.name.trim().isEmpty ? 'No show selected' : ws.name.trim();
  }

  @override
  Widget build(BuildContext context) {
    final small = sxGutter(context) < 22;
    final app = AppScope.of(context);
    final ws = app.workspace;
    final studio = app.standalone;
    final brand = ws != null && !studio ? Sx.bannerAmber : Sx.bannerAccent;
    final modeName = ws?.mode.label ?? (studio ? 'SX Studio' : 'ShowXpress');
    final showLabel = _showLabel(ws);
    final hasShow = ws != null && (ws.path.trim().isNotEmpty || ws.name.trim().isNotEmpty);
    const round = BorderRadius.all(Radius.circular(16));
    // Drawn once and kept: hovering a tile or any other change under the
    // banner doesn't draw its gradients and blend again. The gradients carry
    // the rounded corners themselves, so the banner needs no clip.
    return RepaintBoundary(
      child: Container(
        foregroundDecoration: BoxDecoration(
          border: Border.all(color: Sx.line),
          borderRadius: round,
        ),
        decoration: const BoxDecoration(
          borderRadius: round,
          gradient: LinearGradient(begin: Alignment(-.4, -1), end: Alignment(.4, 1), colors: [Color(0xFF10131A), Color(0xFF07080B)]),
        ),
        child: DecoratedBox(
          decoration: BoxDecoration(
            borderRadius: round,
            gradient: RadialGradient(
              center: const Alignment(-.84, -1.2),
              radius: .9,
              colors: [brand.withValues(alpha: .22), brand.withValues(alpha: 0)],
              stops: const [0, .6],
              transform: const _Ellipse(.08, .6 / .9),
            ),
          ),
          child: DecoratedBox(
            decoration: const BoxDecoration(
              borderRadius: round,
              gradient: RadialGradient(
                center: Alignment(1, 1.4),
                radius: .8,
                colors: [Color(0x1A5AA9FF), Color(0x005AA9FF)],
                stops: [0, .6],
                transform: _Ellipse(1, .5 / .8),
              ),
            ),
            child: CustomPaint(
              painter: const _Grid(),
              child: Padding(
                padding: small ? const EdgeInsets.symmetric(horizontal: 16, vertical: 14) : const EdgeInsets.fromLTRB(26, 18, 26, 16),
                child: Row(
                  children: [
                    Image.asset('assets/img/sx_logo.png', height: small ? 72 : 96, filterQuality: FilterQuality.medium),
                    SizedBox(width: small ? 16 : 26),
                    Expanded(
                      child: Column(
                        mainAxisSize: MainAxisSize.min,
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Wrap(
                            spacing: 10,
                            runSpacing: 6,
                            crossAxisAlignment: WrapCrossAlignment.center,
                            children: [
                              HoverTip(
                                message: studio
                                    ? 'SX Studio controls the lights directly from this project.'
                                    : 'This workspace uses a ShowXpress show. The SX Player can play it while ShowXpress is closed.',
                                child: Container(
                                  padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 3),
                                  decoration: Sx.tint(brand, radius: 999),
                                  child: Text(
                                    modeName,
                                    style: TextStyle(fontFamily: Sx.display, fontSize: 11, fontWeight: FontWeight.w600, letterSpacing: .8, color: brand),
                                  ),
                                ),
                              ),
                              if (showLabel.isNotEmpty)
                                Text(
                                  showLabel,
                                  maxLines: 1,
                                  overflow: TextOverflow.ellipsis,
                                  style: TextStyle(
                                    fontFamily: Sx.display,
                                    fontSize: small ? 14 : 17,
                                    fontWeight: FontWeight.w600,
                                    color: hasShow ? Sx.bannerText : Sx.bannerDim,
                                  ),
                                ),
                            ],
                          ),
                          const SizedBox(height: 6),
                          Text(
                            studio ? 'STANDALONE LIGHTING CONTROL' : 'LIGHTING CONTROL FOR SHOWXPRESS',
                            style: TextStyle(fontSize: 12, letterSpacing: 3, fontWeight: FontWeight.w600, color: brand),
                          ),
                          const SizedBox(height: 6),
                          UpdateLine(color: Sx.bannerDim),
                        ],
                      ),
                    ),
                    if (!small)
                      ConstrainedBox(
                        constraints: const BoxConstraints(maxHeight: 74, maxWidth: 300),
                        child: const _Screen(child: _Brand()),
                      ),
                  ],
                ),
              ),
            ),
          ),
        ),
      ),
    );
  }
}

/// Stretches a circular gradient into CSS's `ellipse W% H%`: [ratio] is the
/// width share over the height share, and [x] is where the center sits
/// across the box (0 left, 1 right).
class _Ellipse extends GradientTransform {
  const _Ellipse(this.x, this.ratio);

  final double x;
  final double ratio;

  @override
  Matrix4 transform(Rect bounds, {TextDirection? textDirection}) {
    final cx = bounds.left + bounds.width * x;
    final stretch = ratio * bounds.width / bounds.shortestSide;
    return Matrix4.identity()
      ..translateByDouble(cx, 0, 0, 1)
      ..scaleByDouble(stretch, 1, 1, 1)
      ..translateByDouble(-cx, 0, 0, 1);
  }
}

/// The faint 26 px grid on the banner's left, fading out to the right.
class _Grid extends CustomPainter {
  const _Grid();

  @override
  void paint(Canvas canvas, Size size) {
    // the banner's rounded corners, the only clip on the page
    canvas.clipRRect(RRect.fromRectAndRadius(Offset.zero & size, const Radius.circular(16)));
    final paint = Paint()
      ..strokeWidth = 1
      ..shader = const LinearGradient(colors: [Color(0x05FFFFFF), Color(0x00FFFFFF)], stops: [0, .75]).createShader(Offset.zero & size);
    for (var x = .5; x < size.width * .75; x += 26) {
      canvas.drawLine(Offset(x, 0), Offset(x, size.height), paint);
    }
    for (var y = .5; y < size.height; y += 26) {
      canvas.drawLine(Offset(0, y), Offset(size.width * .75, y), paint);
    }
  }

  @override
  bool shouldRepaint(_Grid old) => false;
}

/// Paints its child with the "screen" blend, so a logo on a black background
/// shows without the black. The old app's `mix-blend-mode:screen`.
class _Screen extends SingleChildRenderObjectWidget {
  const _Screen({super.child});

  @override
  RenderObject createRenderObject(BuildContext context) => _RenderScreen();
}

class _RenderScreen extends RenderProxyBox {
  @override
  void paint(PaintingContext context, Offset offset) {
    final child = this.child;
    if (child == null) return;
    context.canvas.saveLayer(offset & size, Paint()..blendMode = BlendMode.screen);
    context.paintChild(child, offset);
    context.canvas.restore();
  }
}

/// The banner's image on the right: the user's own `brand.png` from the
/// settings folder when there is one, otherwise the built-in one.
class _Brand extends StatefulWidget {
  const _Brand();

  @override
  State<_Brand> createState() => _BrandState();
}

class _BrandState extends State<_Brand> {
  Uint8List? _own;

  @override
  void initState() {
    super.initState();
    AppScope.read(context).client.bytes('/brand.png').then((b) {
      if (b != null && mounted) setState(() => _own = b);
    });
  }

  @override
  Widget build(BuildContext context) {
    final builtIn = Image.asset('assets/img/brand.png', filterQuality: FilterQuality.medium);
    // a file that isn't a picture falls back to the built-in one
    return switch (_own) {
      final own? => Image.memory(own, filterQuality: FilterQuality.medium, errorBuilder: (_, _, _) => builtIn),
      null => builtIn,
    };
  }
}

class _Tile extends StatefulWidget {
  const _Tile(this.def);

  final _TileDef def;

  @override
  State<_Tile> createState() => _TileState();
}

class _TileState extends State<_Tile> {
  var _hover = false;

  @override
  Widget build(BuildContext context) {
    final def = widget.def;
    final tile = InkWell(
      onTap: () => AppScope.read(context).go(def.id),
      onHover: (h) => setState(() => _hover = h),
      hoverColor: Colors.transparent,
      borderRadius: BorderRadius.circular(12),
      child: CustomPaint(
        foregroundPainter: _TileEdge(hover: _hover),
        child: Container(
          decoration: BoxDecoration(color: _hover ? Sx.hover : Sx.card, borderRadius: BorderRadius.circular(12)),
          padding: const EdgeInsets.fromLTRB(16, 14, 16, 15),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(def.name, style: const TextStyle(fontSize: 15, fontWeight: FontWeight.w600, letterSpacing: .2)),
              const SizedBox(height: 2),
              Text(def.text, style: TextStyle(fontSize: 12.5, color: Sx.dim, height: 1.4)),
            ],
          ),
        ),
      ),
    );
    return def.id == 'auto'
        ? HoverTip(message: 'Cycles through looks on the SX Player, or through the ShowXpress remote while ShowXpress is running.', touch: false, child: tile)
        : tile;
  }
}

/// A tile's thin outline, and while [hover] the lime bar along its left
/// edge, cut to the rounded corners. Painted here so the tile needs no clip.
class _TileEdge extends CustomPainter {
  _TileEdge({required this.hover});

  final bool hover;

  /// So a theme switch repaints.
  final light = Sx.isLight;

  @override
  void paint(Canvas canvas, Size size) {
    final r = RRect.fromRectAndRadius(Offset.zero & size, const Radius.circular(12));
    if (hover) {
      canvas
        ..save()
        ..clipRRect(r)
        ..drawRect(Rect.fromLTWH(0, 0, 3, size.height), Paint()..color = Sx.accent)
        ..restore();
    }
    canvas.drawDRRect(r, r.deflate(1), Paint()..color = Sx.line);
  }

  @override
  bool shouldRepaint(_TileEdge old) => old.hover != hover || old.light != light;
}
