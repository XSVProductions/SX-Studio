import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:sx_api/sx_api.dart';

import '../../app_state.dart';
import '../../theme.dart';
import '../health/issue_row.dart' show askConfirm;
import '../../widgets/sx_widgets.dart';
import '../aim/aim_scope_dialog.dart';
import '../viz/viz_fields.dart';
import '../viz/viz_units.dart';
import 'control_help.dart';
import 'hover.dart';
import 'rig_widgets.dart';
import 'room_grid.dart';
import 'room_tidy.dart';

/// Tonight's Rig: which movers are hung tonight, and which heads SX Studio
/// reverses. Both are saved together.
class RigScreen extends StatefulWidget {
  const RigScreen(BuildContext _, {super.key});

  @override
  State<RigScreen> createState() => _RigScreenState();
}

const _allHeads = ControlTip('All heads', 'Mark every mover as hung. Save to restore the complete chase scenes.');
const _reversePan = ControlTip('Pan', 'Reverse left and right for this head throughout the show when you save.');
const _reverseTilt = ControlTip('Tilt', 'Reverse up and down for this head throughout the show when you save.');
const _tidy = ControlTip('Tidy up', 'Arrange crowded and unplaced heads into rows in the 3D room layout.');

class _RigScreenState extends State<RigScreen> with ShowWatcher, RigReloads {
  RigPreview? _data;
  var _error = '';
  var _editVersion = 0;

  /// Heads ticked as hung, saved or not.
  final _hung = <String>{};

  /// Reversed axes per head, saved or not. Always the full list.
  final _flip = <String, Flip>{};

  /// Where each mover is on the Room layout grid, as saved.
  var _places = <String, RigPlace>{};
  RigLayoutSource? _layout;
  var _placesError = '';

  /// Heads moved or raised on the grid, not saved yet.
  final _moved = <String, RigPlace>{};
  String? _sel;
  var _tidyNote = '';

  @override
  String get tabId => 'rig';

  @override
  void initState() {
    super.initState();
    load();
  }

  @override
  Future<void> load({bool replaceDraft = false}) async {
    if (dirty && !replaceDraft) return;
    final version = _editVersion;
    final app = AppScope.read(context);
    try {
      final d = await app.client.rig();
      var places = <String, RigPlace>{};
      RigLayoutSource? layout;
      var placesError = '';
      try {
        var response = await app.client.rigRoomLayout();
        final selected = app.vizScene;
        if (response['unlinked'] == true ||
            (selected.venueId != null &&
                (selected.venueId != response.objOrNull('layout')?['venueId'] || selected.rigId != response.objOrNull('layout')?['rigId']))) {
          response = await app.client.connectRigLayout(venueId: selected.venueId, rigId: selected.rigId);
        }
        places = {for (final p in response.list('heads', RigPlace.fromJson)) p.id: p};
        if (response.objOrNull('layout') case final source?) layout = RigLayoutSource.fromJson(source);
      } on ApiException catch (e) {
        placesError = e.message;
      }
      if (!mounted || version != _editVersion) return;
      setState(() {
        _data = d;
        _places = places;
        _layout = layout;
        _placesError = placesError;
        _error = '';
        _reset(d);
      });
      if (layout != null) app.setVizScene(venueId: layout.venueId, rigId: layout.rigId);
    } on ApiException catch (e) {
      if (!mounted) return;
      setState(() {
        _error = e.message;
      });
      return;
    }
    app.setDirty(tabId, false);
  }

  Future<void> _refresh() async {
    if (dirty &&
        !await askConfirm(
          context,
          "Refresh Tonight's Rig?",
          const Text('Refreshing replaces your unsaved fixture changes with the saved rig.'),
          'Discard and refresh',
        )) {
      return;
    }
    if (mounted) await load(replaceDraft: true);
  }

  void _reset(RigPreview d) {
    _hung
      ..clear()
      ..addAll([
        for (final h in d.heads)
          if (h.on) h.id,
      ]);
    _flip
      ..clear()
      ..addAll({for (final h in d.heads) h.id: (pan: h.rp, tilt: h.rt)});
    _moved.clear();
    _tidyNote = '';
  }

  RigPlace? _place(String id) => _moved[id] ?? _places[id];

  bool _flipChanged(RigHead h) {
    final f = _flip[h.id];
    return (f?.pan ?? false) != h.rp || (f?.tilt ?? false) != h.rt;
  }

  bool get _hungDirty => _data != null && _data!.heads.any((h) => h.on != _hung.contains(h.id));
  bool get _flipDirty => _data != null && _data!.heads.any(_flipChanged);

  @override
  bool get dirty => _hungDirty || _flipDirty || _moved.isNotEmpty;

  void _edit(VoidCallback f) {
    _editVersion++;
    setState(f);
    AppScope.read(context).setDirty(tabId, dirty);
  }

  void _undo() => _edit(() => _reset(_data!));

  Future<void> _save() async {
    final app = AppScope.read(context);
    final heads = [
      for (final head in _data!.heads)
        if (_hung.contains(head.id)) head.id,
    ];
    final flip = Map<String, Flip>.of(_flip), places = _moved.values.toList(), layout = _layout;
    Future<Json> review([List<String>? scenes, List<String>? all]) =>
        app.client.rigReview(heads, flip, places: places, layout: layout, scenes: scenes, allMovers: all);
    try {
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
        () => app.client.rigApply(
          heads,
          flip,
          places: places,
          layout: layout,
          review: scope.revision,
          reviewedAt: scope.reviewedAt,
          scenes: scope.scenes,
          allMovers: scope.allMovers,
        ),
        what: 'rig',
        busy: "Saving tonight's rig.",
        after: () async {
          await load(replaceDraft: true);
          if (mounted) AppScope.read(context).showEdited();
        },
      );
    } on ApiException catch (error) {
      if (mounted) await showReport(context, 'Rig review', '', error: error.message);
    }
  }

  String _hint(AppState app) {
    if (_data == null) return '';
    if (app.sxBlocks) return 'ShowXpress is open. A save waits until it closes.';
    if (_hung.isEmpty) return 'Tick at least one head.';
    if (!dirty) return 'The show already matches these heads.';
    return [
      if (_flipDirty) 'Reversed heads: every scene and movement flips for those heads.',
      if (_moved.isNotEmpty) 'Moved heads: saved to the linked 3D venue.',
      if (_hungDirty)
        'Chase scenes change for the hung heads, and the BEAT scenes follow where they hang in the 2D view. The full scenes are kept, so ticking every head puts them back.',
    ].join(' ');
  }

  @override
  Widget build(BuildContext context) {
    final app = AppScope.of(context);
    final d = _data;
    final b = TextStyle(color: Sx.text, fontWeight: FontWeight.w700);
    return ScreenBody(
      bar: SaveBar(
        hint: _hint(app),
        actions: [
          TextButton(onPressed: d != null && dirty ? _undo : null, child: const Text('Undo')),
          _allHeads.wrap(
            OutlinedButton(
              onPressed: d == null || d.heads.every((h) => _hung.contains(h.id)) ? null : () => _edit(() => _hung.addAll(d.heads.map((h) => h.id))),
              child: const Text('All heads'),
            ),
          ),
          FilledButton(onPressed: d != null && dirty && _hung.isNotEmpty ? _save : null, child: const Text('Save')),
        ],
      ),
      children: [
        SxListCard(
          stretch: true,
          children: [
            RigHeader(
              "Tonight's rig",
              help: const ControlHelp('Rig controls', [_allHeads, _reversePan, _reverseTilt, _tidy]),
              sub:
                  'Tap the movers that are hung tonight. Chase scenes (CHASE, SKIP AROUND, SKIP FLASH...) drop the steps that would be dark without them, so nothing stutters. The BEAT scenes keep their style but are made again from where the hung heads are in the 2D view. Heads not hung are hidden in the 2D and 3D views, and the 3D view puts the hung heads where the 2D view has them. Tick them all again to put every scene back.',
              dirty: d == null ? null : dirty,
              onRefresh: _refresh,
            ),
            ErrorBox(_error),
            if (d == null && _error.isEmpty)
              Padding(
                padding: const EdgeInsets.only(top: 14),
                child: Text('Reading the show.', style: Sx.sub),
              ),
            if (d != null) ...[..._group(d, true), ..._group(d, false)],
          ],
        ),
        if (d != null) ...[
          SxListCard(
            stretch: true,
            children: [
              Text('Reversed heads', style: Sx.title),
              const SizedBox(height: 4),
              Text.rich(
                TextSpan(
                  style: Sx.sub,
                  children: [
                    const TextSpan(
                      text: "Use this instead of Pan / Tilt Reverse in a fixture's own menu. A head hung so it moves the same way as its partner? Tap ",
                    ),
                    TextSpan(text: 'pan', style: b),
                    const TextSpan(text: ' (or '),
                    TextSpan(text: 'tilt', style: b),
                    const TextSpan(
                      text:
                          ') on it: every scene and movement in the show is flipped for that head, exactly what the fixture\'s menu does. Tap again to put it back. Leave the fixture\'s own menu as it is, and set this ',
                    ),
                    TextSpan(text: 'before', style: b),
                    const TextSpan(text: ' you aim the movers.'),
                  ],
                ),
              ),
              ..._flipGroup(d, true),
              ..._flipGroup(d, false),
            ],
          ),
          SxCard(child: _room(d)),
          SxListCard(stretch: true, children: _scenes(d, b)),
        ],
      ],
    );
  }

  /// The Room layout card: the hung heads on a grid of the room, to drag where
  /// they really hang (towers, the stage, a video wall), each with a height.
  /// SX Studio's own 3D reference, saved to the linked venue. ShowXpress's 2D
  /// view is set in Rig Test, never from here.
  Widget _room(RigPreview d) {
    final hung = [
      for (final h in d.heads)
        if (_hung.contains(h.id)) h,
    ];
    final on = <GridHead>[];
    final off = <RigHead>[];
    for (final h in hung) {
      final p = _place(h.id);
      if (p?.x case final x?) {
        on.add((id: h.id, label: '${h.num}', x: x, y: p!.y ?? 0, h: p.h));
      } else {
        off.add(h);
      }
    }
    final sel = _sel != null && _hung.contains(_sel) ? _place(_sel!) : null;
    final selNum = sel == null ? 0 : d.heads.firstWhere((h) => h.id == sel.id).num;
    final layout = _layout;
    final room = layout?.room;
    // without a linked venue the grid only shows where the heads are
    void applyMove(String id, {int? x, int? y, double? h, double? xFt, double? zFt}) {
      final was = _places[id];
      final old = _place(id) ?? RigPlace(id: id, label: id);
      final oldFeet = old.positionFeet;
      final feet = room == null
          ? null
          : (
              x: xFt ?? (x == null ? oldFeet?.x ?? 0 : (x / roomW - .5) * room.width / vizFootM),
              y: h ?? old.h,
              z: zFt ?? (y == null ? oldFeet?.z ?? 0 : (y / roomD - .5) * room.length / vizFootM),
            );
      final px = xFt != null && room != null ? ((xFt * vizFootM / room.width + .5) * roomW).round().clamp(0, roomW) : x;
      final py = zFt != null && room != null ? ((zFt * vizFootM / room.length + .5) * roomD).round().clamp(0, roomD) : y;
      final p = old.copyWith(x: px, y: py, h: h, positionFeet: feet);
      if (was != null && was.x == p.x && was.y == p.y && was.h == p.h && was.positionFeet == p.positionFeet) {
        _moved.remove(id);
      } else {
        _moved[id] = p;
      }
    }

    void move(String id, {int? x, int? y, double? h, double? xFt, double? zFt}) {
      if (layout == null) return;
      _edit(() => applyMove(id, x: x, y: y, h: h, xFt: xFt, zFt: zFt));
    }

    void tidy() {
      if (layout == null || room == null || hung.isEmpty) return;
      final arranged = tidyRoomLayout(
        [for (final h in hung) (id: h.id, num: h.num, is140: h.is140, positionFeet: _place(h.id)?.positionFeet)],
        widthFt: room.width / vizFootM,
        lengthFt: room.length / vizFootM,
      );
      _edit(() {
        for (final MapEntry(:key, :value) in arranged.entries) {
          applyMove(key, xFt: value.x, zFt: value.z);
        }
        final n = arranged.length;
        _tidyNote = n == 0
            ? 'All heads are already spaced out.'
            : 'Arranged $n ${n == 1 ? 'head' : 'heads'} in rows. Drag them to where they really hang, then Save.';
      });
    }

    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Wrap(
          spacing: 8,
          runSpacing: 6,
          crossAxisAlignment: WrapCrossAlignment.center,
          children: [
            Text('Room layout (SX Studio 3D)', style: Sx.title),
            if (layout != null && hung.isNotEmpty) _tidy.wrap(MiniButton('Tidy up', onPressed: tidy)),
          ],
        ),
        const SizedBox(height: 4),
        Text(
          layout == null
              ? "Where the heads are in SX Studio's 3D View. Link a venue in 3D View to place them here."
              : "${layout.venueName}, ${vizLength(layout.room.width)} wide and ${vizLength(layout.room.length)} deep. Where the heads are in SX Studio's 3D View: drag a head or enter its position in feet. The top is the back of the room.",
          style: Sx.sub,
        ),
        const SizedBox(height: 12),
        if (_placesError.isNotEmpty)
          ErrorBox(_placesError)
        else ...[
          RoomGrid(
            heads: on,
            selected: sel?.id,
            onSelect: (id) => setState(() => _sel = id),
            onMove: (id, x, y) => move(id, x: x, y: y),
          ),
          if (_tidyNote.isNotEmpty) ...[const SizedBox(height: 8), Text(_tidyNote, style: Sx.sub)],
          if (off.isNotEmpty && layout != null) ...[
            const SizedBox(height: 10),
            Wrap(
              spacing: 6,
              runSpacing: 6,
              crossAxisAlignment: WrapCrossAlignment.center,
              children: [
                Text('Not on the grid yet:', style: Sx.sub),
                for (final h in off)
                  MiniButton(
                    '#${h.num}',
                    onPressed: () {
                      move(h.id, x: roomW ~/ 2, y: roomD ~/ 2);
                      setState(() => _sel = h.id);
                    },
                  ),
              ],
            ),
          ],
          const SizedBox(height: 10),
          if (sel == null)
            Text('Tap a head to set its height.', style: Sx.sub)
          else if (sel.positionFeet case final at? when room != null)
            Align(
              alignment: Alignment.centerLeft,
              child: SizedBox(
                width: 330,
                child: Column(
                  children: [
                    VizNumField.length(
                      key: ValueKey('${sel.id}-x'),
                      label: 'Left to right, minus is left',
                      metres: at.x * vizFootM,
                      feet: true,
                      min: -room.width / 2,
                      max: room.width / 2,
                      onCommit: (x) => move(sel.id, xFt: x / vizFootM),
                    ),
                    VizNumField.length(
                      key: ValueKey('${sel.id}-z'),
                      label: 'Front to back, minus is towards the back',
                      metres: at.z * vizFootM,
                      feet: true,
                      min: -room.length / 2,
                      max: room.length / 2,
                      onCommit: (z) => move(sel.id, zFt: z / vizFootM),
                    ),
                    VizNumField.length(
                      key: ValueKey('${sel.id}-height'),
                      label: 'Height above floor',
                      metres: at.y * vizFootM,
                      feet: true,
                      max: room.height,
                      onCommit: (h) => move(sel.id, h: h / vizFootM),
                    ),
                  ],
                ),
              ),
            )
          else
            Row(
              children: [
                Text('#$selNum height', style: Sx.title),
                const SizedBox(width: 12),
                SizedBox(
                  width: 180,
                  child: SxMenu<double>(
                    items: roomHeights(sel.h),
                    value: sel.h,
                    onPick: (h) => move(sel.id, h: h),
                  ),
                ),
              ],
            ),
        ],
      ],
    );
  }

  /// [tiles] cut into rows of equal columns, the old `.heads` grid: 8 across,
  /// 4 on a narrow screen. One child per row, so the card builds only the
  /// rows on screen.
  List<Widget> _rows(List<Widget> tiles) {
    final cols = rigNarrow(context) ? 4 : 8;
    final g = sxPhone(context) ? 6.0 : 8.0;
    return [
      for (var i = 0; i < tiles.length; i += cols)
        Padding(
          padding: EdgeInsets.only(top: i == 0 ? 0 : g),
          child: Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              for (var k = 0; k < cols; k++) ...[if (k > 0) SizedBox(width: g), Expanded(child: i + k < tiles.length ? tiles[i + k] : const SizedBox())],
            ],
          ),
        ),
    ];
  }

  List<Widget> _group(RigPreview d, bool is140) {
    final hs = d.heads.where((h) => h.is140 == is140).toList();
    if (hs.isEmpty) return const [];
    return [
      HeadGroupHeader(
        is140 ? '140SR' : '251SR',
        '${hs.where((h) => _hung.contains(h.id)).length} of ${hs.length} hung',
        onAll: () => _edit(() => _hung.addAll(hs.map((h) => h.id))),
        onNone: () => _edit(() => _hung.removeAll(hs.map((h) => h.id))),
      ),
      ..._rows([
        for (final h in hs)
          HeadTile(
            title: '#${h.num}',
            sub: _hung.contains(h.id) ? 'hung' : 'not here',
            on: _hung.contains(h.id),
            changed: _hung.contains(h.id) != h.on,
            onTap: () => _edit(() => _hung.contains(h.id) ? _hung.remove(h.id) : _hung.add(h.id)),
          ),
      ]),
    ];
  }

  List<Widget> _flipGroup(RigPreview d, bool is140) {
    final hs = d.heads.where((h) => h.is140 == is140).toList();
    if (hs.isEmpty) return const [];
    final n = hs.where((h) => (_flip[h.id]?.pan ?? false) || (_flip[h.id]?.tilt ?? false)).length;
    void toggle(String id, bool pan) => _edit(() {
      final f = _flip[id] ?? (pan: false, tilt: false);
      _flip[id] = pan ? (pan: !f.pan, tilt: f.tilt) : (pan: f.pan, tilt: !f.tilt);
    });
    return [
      HeadGroupHeader(is140 ? '140SR' : '251SR', n > 0 ? '$n reversed' : 'none reversed'),
      ..._rows([
        for (final h in hs)
          () {
            final f = _flip[h.id] ?? (pan: false, tilt: false);
            return HeadTile(
              title: '#${h.num}',
              on: f.pan || f.tilt,
              changed: _flipChanged(h),
              blue: true,
              extra: Wrap(
                alignment: WrapAlignment.center,
                children: [
                  _Axis('pan', Icons.swap_horiz, _reversePan.message, f.pan, () => toggle(h.id, true)),
                  _Axis('tilt', Icons.swap_vert, _reverseTilt.message, f.tilt, () => toggle(h.id, false)),
                ],
              ),
            );
          }(),
      ]),
    ];
  }

  /// The chase scenes card's rows: the heading, one row per scene, the legend.
  List<Widget> _scenes(RigPreview d, TextStyle b) {
    final drops = [for (final s in d.scenes) s.dropFor(_hung)];
    final trimmed = drops.where((x) => x != null && x.isNotEmpty).length;
    WidgetSpan sw(Widget box) => WidgetSpan(
      alignment: PlaceholderAlignment.middle,
      child: Padding(padding: const EdgeInsets.only(right: 4), child: box),
    );
    return [
      Wrap(
        alignment: WrapAlignment.spaceBetween,
        crossAxisAlignment: WrapCrossAlignment.center,
        runSpacing: 4,
        children: [
          Text('Chase scenes', style: Sx.title),
          Text.rich(
            TextSpan(
              style: TextStyle(color: Sx.dim, fontSize: 13),
              children: [
                TextSpan(text: '${d.scenes.length}', style: b),
                const TextSpan(text: ' chase scenes · '),
                TextSpan(text: '$trimmed', style: b),
                const TextSpan(text: ' trimmed for this rig'),
              ],
            ),
          ),
        ],
      ),
      const SizedBox(height: 10),
      if (d.scenes.isEmpty) Text('No chase scenes found on your live buttons.', style: Sx.sub),
      for (final (i, s) in d.scenes.indexed) Padding(padding: const EdgeInsets.only(bottom: 6), child: _SceneRow(s, drops[i])),
      const SizedBox(height: 4),
      Text.rich(
        TextSpan(
          style: Sx.sub,
          children: [
            sw(_Swatch(Sx.accent)),
            const TextSpan(text: 'movers lit   '),
            sw(_Swatch(Sx.blue)),
            const TextSpan(text: 'blinder / uplight only   '),
            sw(_Swatch(Sx.tabOn)),
            const TextSpan(text: 'dark   '),
            sw(DashedBox(color: Sx.red, child: const SizedBox(width: 12, height: 12))),
            const TextSpan(
              text:
                  'taken out tonight. Only whole steps are taken out. Colors and timing stay as they are. A step that also lights a blinder or uplight is always kept.',
            ),
          ],
        ),
      ),
    ];
  }
}

/// A pan or tilt toggle inside a reversed-heads tile, the old app's `.fx`.
class _Axis extends StatelessWidget {
  const _Axis(this.text, this.icon, this.tip, this.on, this.onTap);

  final String text;
  final IconData icon;
  final String tip;
  final bool on;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) => Padding(
    padding: const EdgeInsets.fromLTRB(2, 7, 2, 0),
    child: HoverTip(
      message: tip,
      touch: false,
      child: HoverTap(
        onTap: onTap,
        builder: (context, _) => Container(
          padding: const EdgeInsets.symmetric(horizontal: 7, vertical: 3),
          decoration: BoxDecoration(
            color: on ? Sx.blue.withValues(alpha: .25) : null,
            border: Border.all(color: on ? Sx.blue : Sx.line),
            borderRadius: BorderRadius.circular(8),
          ),
          child: Row(
            mainAxisSize: MainAxisSize.min,
            children: [
              Icon(icon, size: 13, color: on ? Sx.text : Sx.mute),
              const SizedBox(width: 3),
              Text(
                text,
                style: TextStyle(fontSize: 11.5, fontWeight: FontWeight.w600, color: on ? Sx.text : Sx.mute),
              ),
            ],
          ),
        ),
      ),
    ),
  );
}

/// One chase scene, the old app's `.sc`: name, a square per step, and how many steps stay.
class _SceneRow extends StatelessWidget {
  const _SceneRow(this.s, this.drop);

  final RigScene s;

  /// Steps taken out for the ticked heads, or null when none of its heads are hung.
  final Set<int>? drop;

  @override
  Widget build(BuildContext context) {
    final out = drop ?? const <int>{};
    final n = s.steps.length;
    final others = s.titles.where((t) => t != s.name).toList();
    final b = TextStyle(color: Sx.text, fontWeight: FontWeight.w700);
    final name = Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Wrap(
          spacing: 6,
          runSpacing: 2,
          crossAxisAlignment: WrapCrossAlignment.center,
          children: [
            Text(
              s.name,
              style: TextStyle(fontWeight: FontWeight.w600, fontSize: 13, color: Sx.text),
            ),
            if (s.trimmed) _Tag('trimmed now', Sx.amber, .4, 'trimmed for the rig saved last time'),
            if (s.edited) _Tag('edited', Sx.red, .45, 'Changed on disk while it was trimmed. That version now counts as the full scene.'),
          ],
        ),
        if (others.isNotEmpty) Text('button: ${others.join(', ')}', style: TextStyle(color: Sx.dim, fontSize: 11.5)),
      ],
    );
    final dots = _Dots(s, out);
    final status = drop == null
        ? Text('none of its heads hung, kept complete', style: TextStyle(color: Sx.amber, fontSize: 12))
        : Text.rich(
            TextSpan(
              style: TextStyle(color: Sx.dim, fontSize: 12),
              children: out.isNotEmpty ? [TextSpan(text: '${n - out.length}', style: b), TextSpan(text: ' of $n steps')] : [TextSpan(text: 'all $n steps')],
            ),
          );
    final wide = !sxNarrow(context);
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
      decoration: BoxDecoration(
        color: Sx.panel,
        border: Border.all(color: out.isNotEmpty ? Sx.blue.withValues(alpha: .45) : Sx.line),
        borderRadius: BorderRadius.circular(10),
      ),
      child: wide
          ? Row(
              children: [
                SizedBox(width: 250, child: name),
                const SizedBox(width: 12),
                Expanded(child: dots),
                const SizedBox(width: 12),
                status,
              ],
            )
          : Column(crossAxisAlignment: CrossAxisAlignment.start, children: [name, const SizedBox(height: 12), dots, const SizedBox(height: 12), status]),
    );
  }
}

/// A small outlined pill after a scene name, the old app's `.tag`.
class _Tag extends StatelessWidget {
  const _Tag(this.text, this.color, this.edge, this.tip);

  final String text;
  final Color color;
  final double edge;
  final String tip;

  @override
  Widget build(BuildContext context) => HoverTip(
    message: tip,
    child: Container(
      padding: const EdgeInsets.symmetric(horizontal: 7, vertical: 1),
      decoration: BoxDecoration(
        border: Border.all(color: color.withValues(alpha: edge)),
        borderRadius: BorderRadius.circular(99),
      ),
      child: Text(
        text,
        style: TextStyle(color: color, fontSize: 11, fontWeight: FontWeight.w600),
      ),
    ),
  );
}

/// A legend swatch, the old `.sw`: a filled square with a faint outline.
class _Swatch extends StatelessWidget {
  const _Swatch(this.color);

  final Color color;

  @override
  Widget build(BuildContext context) => Container(
    width: 12,
    height: 12,
    decoration: BoxDecoration(
      color: color,
      border: Border.all(color: Sx.text.withValues(alpha: .2)),
      borderRadius: BorderRadius.circular(3),
    ),
  );
}

/// A scene's steps as a row of squares that wraps, the old `.sc` dots: lit
/// movers, a blinder or uplight only, dark, or dashed red when taken out
/// tonight. One painter for the whole row, with the step's tip under the
/// mouse, where a widget and a tooltip per step was 15 widgets a step.
class _Dots extends StatelessWidget {
  const _Dots(this.s, this.out);

  final RigScene s;
  final Set<int> out;

  static const _size = 14.0, _gap = 3.0;

  @override
  Widget build(BuildContext context) => LayoutBuilder(
    builder: (context, c) {
      final n = s.steps.length;
      final per = c.maxWidth.isFinite ? ((c.maxWidth + _gap) / (_size + _gap)).floor().clamp(1, n == 0 ? 1 : n) : n;
      final rows = n == 0 ? 0 : (n / per).ceil();
      final size = Size(n == 0 ? 0 : per * (_size + _gap) - _gap, rows == 0 ? 0 : rows * (_size + _gap) - _gap);
      String? tip(Offset p) {
        final col = (p.dx / (_size + _gap)).floor(), row = (p.dy / (_size + _gap)).floor();
        // the gaps between squares say nothing
        if (col < 0 || col >= per || row < 0 || p.dx - col * (_size + _gap) > _size || p.dy - row * (_size + _gap) > _size) return null;
        final i = row * per + col;
        if (i >= n) return null;
        final st = s.steps[i];
        return 'step ${i + 1}: ${out.contains(i)
            ? 'taken out tonight'
            : st.lit.isNotEmpty
            ? '${st.lit.length} mover(s) lit'
            : st.other
            ? 'blinder / uplight only'
            : 'dark'}';
      }

      return HoverTip.at(
        messageAt: tip,
        child: CustomPaint(size: size, painter: _DotsPainter(s, out, per, Sx.isLight)),
      );
    },
  );
}

class _DotsPainter extends CustomPainter {
  _DotsPainter(this.s, this.out, this.per, this.light);

  final RigScene s;
  final Set<int> out;
  final int per;

  /// The theme it was painted in, so a theme switch repaints.
  final bool light;

  @override
  void paint(Canvas canvas, Size size) {
    const step = _Dots._size + _Dots._gap;
    final fill = Paint();
    for (final (i, st) in s.steps.indexed) {
      final r = RRect.fromRectAndRadius(Rect.fromLTWH(i % per * step, i ~/ per * step, _Dots._size, _Dots._size), const Radius.circular(3));
      if (out.contains(i)) {
        paintDashes(canvas, r.deflate(.5), Sx.red);
        continue;
      }
      fill.color = st.lit.isNotEmpty
          ? Sx.accent
          : st.other
          ? Sx.blue
          : Sx.tabOn;
      canvas.drawRRect(r, fill);
    }
  }

  @override
  bool shouldRepaint(_DotsPainter o) => !identical(o.s, s) || o.per != per || o.light != light || !setEquals(o.out, out);
}
