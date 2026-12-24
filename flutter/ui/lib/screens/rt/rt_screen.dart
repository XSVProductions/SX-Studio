import 'package:flutter/material.dart';
import 'package:sx_api/sx_api.dart';

import '../../app_state.dart';
import '../../theme.dart';
import '../../widgets/sx_widgets.dart';
import '../remote/remote_row.dart';
import '../health/issue_row.dart' show askConfirm;
import '../rig/control_help.dart';
import '../rig/rig_widgets.dart';
import '../rig/room_grid.dart';
import 'load_in_card.dart';

/// Rig Test: which 140 hangs where tonight. RIG ID lights every 140 in its
/// own look, the user taps each truss spot and picks the look seen there, or
/// drags a head anywhere on the 2D view grid, and Save writes the spots to
/// ShowXpress's 2D view.
class RtScreen extends StatefulWidget {
  const RtScreen(BuildContext _, {super.key});

  @override
  State<RtScreen> createState() => _RtScreenState();
}

const _rigId = ControlTip('RIG ID', 'Gives each 140 mover a distinct look so you can match it to its spot on the rig.');
const _extraTowers = ControlTip('Extra towers', 'Adds the middle tower positions for the front and back rows.');
const _unhung = ControlTip('Not hung', 'Clears this head from its assigned spot so you can leave it out or place it elsewhere.');
const _saveMap = ControlTip('Review map changes', 'Review the fixture positions and scene updates that will be saved.');
const _spotPick = ControlTip(
  'Pick a spot',
  'Choose a truss spot and match the look you see. For a fixture off the truss, tap the fixture and tap its place on the grid.',
);
const _syncRig = ControlTip('Also update the rig and strobe', 'Use the placed heads as tonight\'s hung rig and update the chase and SKIP FLASH steps.');

class _RtScreenState extends State<RtScreen> with ShowWatcher, RigReloads {
  RtPreview? _data;
  var _error = '';
  final _walkTransport = ValueNotifier<({bool active, VoidCallback? end})>((active: false, end: null));

  /// Slot key to head id, saved or not.
  final _assign = <String, String>{};

  /// Heads on the grid off the trusses: head id to place, saved or not.
  final _free = <String, RtPlace>{};

  /// The head picked on the grid (or in the not hung list), to place with a tap.
  String? _sel;
  var _extra = false;

  /// Also update Tonight's Rig and SKIP FLASH when saving.
  var _rig = true;

  @override
  String get tabId => 'rt';

  @override
  void initState() {
    super.initState();
    load();
  }

  @override
  void dispose() {
    _walkTransport.dispose();
    super.dispose();
  }

  @override
  Future<void> load() async {
    final app = AppScope.read(context);
    if (app.standalone) return;
    try {
      final d = await app.client.rt();
      if (!mounted) return;
      setState(() {
        _data = d;
        _error = '';
        _reset(d);
      });
    } on ApiException catch (e) {
      if (!mounted) return;
      setState(() {
        _data = null;
        _error = e.message.contains('Editor/2DView/fixtures.ini') ? 'Open the 2D view in ShowXpress once, then refresh the map.' : e.message;
      });
    }
    app.setDirty(tabId, false);
  }

  void _reset(RtPreview d) {
    _assign
      ..clear()
      ..addAll(d.assign);
    _free
      ..clear()
      ..addAll(d.free);
    _sel = null;
    _extra = d.extra;
  }

  @override
  bool get dirty {
    final d = _data;
    if (d == null) return false;
    final keys = {...d.assign.keys, ..._assign.keys};
    final ids = {...d.free.keys, ..._free.keys};
    return _extra != d.extra || keys.any((k) => (d.assign[k] ?? '') != (_assign[k] ?? '')) || ids.any((i) => d.free[i] != _free[i]);
  }

  void _edit(VoidCallback f) {
    setState(f);
    AppScope.read(context).setDirty(tabId, dirty);
  }

  bool _used(RtPreview d, String key) => _extra || !d.slots.firstWhere((s) => s.key == key).extra;

  /// The spots that count: set, and not on a middle tower unless those are in use.
  Map<String, String> _placed(RtPreview d) => {
    for (final e in _assign.entries)
      if (e.value.isNotEmpty && _used(d, e.key)) e.key: e.value,
  };

  RtHead? _head(RtPreview d, String? id) => d.heads.where((h) => h.id == id).firstOrNull;

  String _hint(AppState app, RtPreview? d) {
    if (d == null) return '';
    if (d.install.old) {
      return 'Update RIG ID first: its colors can point to the wrong movers.'
          '${app.sxBlocks ? ' The update waits until ShowXpress closes.' : ' Then play it again and check every spot.'}';
    }
    if (app.sxBlocks) return 'ShowXpress is open. A save waits until it closes (it rewrites the 2D view when it closes).';
    final n = _placed(d).length, f = _free.length;
    if (n == 0 && f == 0) return 'Put at least one mover on a truss or the grid.';
    final where = [if (n > 0) '$n on trusses', if (f > 0) '$f elsewhere on the grid'].join(', ');
    return '$where. The 140 positions in the 2D view change${_rig ? ", plus Tonight's Rig and SKIP FLASH" : ''}. The BEAT scenes and the ${app.standalone ? '' : 'ShowXpress '}3D view follow where the heads are.';
  }

  Future<void> _pick(RtPreview d, RtSlot slot) async {
    final cur = _assign[slot.key];
    final picked = await showDialog<String>(
      context: context,
      builder: (context) => _PickDialog(d: d, slot: slot, current: cur, assign: _assign, free: _free, used: (k) => _used(d, k)),
    );
    if (picked == null) return;
    _edit(() {
      if (picked.isEmpty) {
        _assign.remove(slot.key);
      } else {
        _assign.removeWhere((_, v) => v == picked);
        _free.remove(picked);
        _assign[slot.key] = picked;
      }
    });
  }

  /// A head dragged or tapped to [x], [y] on the grid. Close to an empty truss
  /// spot it goes on that truss, anywhere else it is a free spot.
  void _gridMove(RtPreview d, String id, int x, int y) {
    _edit(() {
      _assign.removeWhere((_, v) => v == id);
      _free.remove(id);
      final spot = d.slots.where((s) => _used(d, s.key) && (_assign[s.key] ?? '').isEmpty && (s.x - x).abs() <= 24 && (s.y - y).abs() <= 24).firstOrNull;
      if (spot != null) {
        _assign[spot.key] = id;
      } else {
        _free[id] = RtPlace(x, y);
      }
      _sel = id;
    });
  }

  /// Takes the picked head off the grid and its truss: not hung tonight.
  void _unhang(String id) => _edit(() {
    _assign.removeWhere((_, v) => v == id);
    _free.remove(id);
    _sel = null;
  });

  Future<void> _reviewMap(Map<String, String> placed, Map<String, RtPlace> free) async {
    final app = AppScope.read(context);
    final updateRig = _rig, extra = _extra;
    final ok = await askConfirm(
      context,
      'Review map changes',
      Text(
        'Save ${placed.length + free.length} fixture placements to the ShowXpress 2D view. The BEAT scenes and ShowXpress 3D view use this map.'
        '${updateRig ? "\n\nUpdate Tonight's Rig and the SKIP FLASH scene to match the hung fixtures." : ""}'
        '${app.sxBlocks ? "\n\nThis saves after ShowXpress closes." : ""}',
      ),
      'Save to 2D view',
    );
    if (!mounted || !ok) return;
    await runSave(
      context,
      () => app.client.rtApply(placed, extra: extra, rig: updateRig, free: free),
      what: 'rt',
      busy: 'Saving the 2D view.',
      after: () async {
        await load();
        app.showEdited();
      },
    );
  }

  @override
  Widget build(BuildContext context) {
    final app = AppScope.of(context);
    final d = _data;
    final placed = d == null ? const <String, String>{} : _placed(d);
    final free = Map<String, RtPlace>.of(_free);
    final b = TextStyle(color: Sx.text, fontWeight: FontWeight.w700);
    return ScreenBody(
      bar: ValueListenableBuilder(
        valueListenable: _walkTransport,
        builder: (context, walk, _) {
          if (app.standalone && !walk.active) return const SizedBox.shrink();
          return SaveBar(
            hint: walk.active ? 'Load-in walk is active.' : _hint(app, d),
            actions: [
              if (walk.active) OutlinedButton(style: sxDangerStyle(), onPressed: walk.end, child: const Text('End walk')),
              if (!app.standalone) ...[
                OutlinedButton(
                  onPressed: d != null && (_assign.isNotEmpty || _free.isNotEmpty)
                      ? () => _edit(() {
                          _assign.clear();
                          _free.clear();
                          _sel = null;
                        })
                      : null,
                  child: const Text('Clear placements'),
                ),
                OutlinedButton(onPressed: d != null && dirty ? () => _edit(() => _reset(d)) : null, child: const Text('Undo')),
                _saveMap.wrap(
                  FilledButton(
                    onPressed: d != null && !d.install.old && (placed.isNotEmpty || free.isNotEmpty) ? () => _reviewMap(placed, free) : null,
                    style: sxPhone(context) ? FilledButton.styleFrom(padding: const EdgeInsets.symmetric(horizontal: 8)) : null,
                    child: Text(sxPhone(context) ? 'Review map' : 'Review map changes'),
                  ),
                ),
              ],
            ],
          );
        },
      ),
      children: [
        LoadInCard(transport: _walkTransport),
        SxCard(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              RigHeader(
                'Rig test: which mover is where',
                help: const ControlHelp('Rig Test controls', [_rigId, _spotPick, _extraTowers, _unhung, _saveMap, _syncRig]),
                dirty: d == null ? null : dirty,
                onRefresh: app.standalone ? null : load,
                refreshTip: 'Read the saved 2D placements and RIG ID setup',
                sub: app.standalone
                    ? "Spot picking needs a 2D fixture map. Use Tonight's Rig to choose which fixtures are hung, or 3D View to place them."
                    : 'Play RIG ID, then match each mover to its spot on the 2D fixture map.',
              ),
              if (app.standalone)
                Wrap(
                  spacing: 8,
                  children: [
                    OutlinedButton(onPressed: () => app.go('rig'), child: const Text("Open Tonight's Rig")),
                    OutlinedButton(onPressed: () => app.go('viz'), child: const Text('Open 3D View')),
                  ],
                ),
              // The old `#rtrem`, under the header (`margin: 12px 0 0`).
              const RemoteRow(
                tab: 'rt',
                large: true,
                margin: EdgeInsets.only(top: 12),
                sets: [
                  RemoteSet('RIG ID', ['RIG ID'], tip: _rigId),
                ],
              ),
              ErrorBox(_error),
              if (!app.standalone && d == null && _error.isEmpty)
                Padding(
                  padding: const EdgeInsets.only(top: 14),
                  child: Text('Reading the show.', style: Sx.sub),
                ),
              if (d != null) ...[
                _install(d, b),
                const SizedBox(height: 12),
                HeadGrid(gap: 6, children: [for (final h in d.heads) _LegendTile(h)]),
                const SizedBox(height: 14),
                _map(d, placed),
                const SizedBox(height: 14),
                _grid(d),
                const SizedBox(height: 12),
                Wrap(
                  alignment: WrapAlignment.spaceBetween,
                  runSpacing: 6,
                  spacing: 12,
                  children: [
                    _extraTowers.wrap(_Check('Bigger event: 2 extra towers (top middle and bottom middle)', _extra, (v) => _edit(() => _extra = v))),
                    _syncRig.wrap(
                      _Check("Also update Tonight's Rig and Strobe (heads not on a truss or the grid = not hung)", _rig, (v) => setState(() => _rig = v)),
                    ),
                  ],
                ),
                if (d.saved case final s? when s.isNotEmpty)
                  Padding(
                    padding: const EdgeInsets.only(top: 10),
                    child: Text('Rig Test last saved ${s.replaceFirst('T', ' ')}', style: Sx.sub),
                  ),
              ],
            ],
          ),
        ),
      ],
    );
  }

  /// The old `#rtinst` warning box: RIG ID missing or out of date, with the button that fixes it.
  Widget _install(RtPreview d, TextStyle b) {
    final i = d.install;
    final String before, after, button;
    if (i.old) {
      (before, after, button) = (
        'The ',
        " scene in the show is out of date. Its colors don't match the ones below, so you could pick the wrong movers. "
            'Update it, play it again and check every spot. Saving is off until then.',
        'Update RIG ID',
      );
    } else if (!i.scene || !i.button) {
      (before, after, button) = ('The ', " button isn't in the show yet.", 'Add RIG ID to the SETUP page');
    } else {
      return const SizedBox.shrink();
    }
    return Container(
      width: double.infinity,
      margin: const EdgeInsets.only(top: 12),
      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 10),
      decoration: Sx.tint(Sx.red),
      child: Wrap(
        spacing: 8,
        runSpacing: 8,
        crossAxisAlignment: WrapCrossAlignment.center,
        children: [
          Text.rich(
            TextSpan(
              style: TextStyle(color: Sx.redText, fontSize: 13),
              children: [
                TextSpan(text: before),
                const TextSpan(
                  text: 'RIG ID',
                  style: TextStyle(fontWeight: FontWeight.w700),
                ),
                TextSpan(text: after),
              ],
            ),
          ),
          MiniButton(
            button,
            primary: true,
            onPressed: () => runSave(
              context,
              () => AppScope.read(context).client.rtInstall(),
              what: 'install',
              busy: i.scene && i.button ? 'Updating RIG ID.' : 'Adding RIG ID.',
              after: load,
            ),
          ),
        ],
      ),
    );
  }

  /// The 2D view grid: every hung head where it goes in ShowXpress's 2D view,
  /// the truss spots marked. Drag a head anywhere, or tap it and tap where it
  /// goes. A head not hung yet is picked from the list under the grid.
  Widget _grid(RtPreview d) {
    final heads = <GridHead>[
      for (final s in d.slots)
        if (_used(d, s.key))
          if (_head(d, _assign[s.key]) case final h?) (id: h.id, label: '#${h.num}', x: s.x, y: s.y, h: 9),
      for (final e in _free.entries)
        if (_head(d, e.key) case final h?) (id: h.id, label: '#${h.num}', x: e.value.x, y: e.value.y, h: 9),
    ];
    final hung = {for (final g in heads) g.id};
    final spare = d.heads.where((h) => !hung.contains(h.id)).toList();
    final sel = _head(d, _sel);
    return Container(
      padding: EdgeInsets.all(sxPhone(context) ? 8 : 14),
      decoration: BoxDecoration(
        color: Sx.well,
        border: Border.all(color: Sx.line),
        borderRadius: BorderRadius.circular(14),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text('2D VIEW GRID', style: Sx.label),
          const SizedBox(height: 4),
          Text('Tap or drag a fixture to place it on the 2D map.', style: Sx.sub),
          const SizedBox(height: 10),
          RoomGrid(
            heads: heads,
            selected: _sel,
            marks: [
              for (final s in d.slots)
                if (_used(d, s.key)) (x: s.x, y: s.y),
            ],
            onSelect: (id) => setState(() => _sel = id),
            onMove: (id, x, y) => _gridMove(d, id, x, y),
          ),
          const SizedBox(height: 10),
          if (sel != null)
            Wrap(
              spacing: 8,
              runSpacing: 6,
              crossAxisAlignment: WrapCrossAlignment.center,
              children: [
                Text(
                  hung.contains(sel.id)
                      ? '#${sel.num} (${sel.lookText}) picked. Tap where it hangs.'
                      : '#${sel.num} (${sel.lookText}) picked. Tap the grid where it hangs.',
                  style: TextStyle(color: Sx.text, fontSize: 13),
                ),
                if (hung.contains(sel.id)) _unhung.wrap(MiniButton('Not hung', onPressed: () => _unhang(sel.id))),
                MiniButton('Done', onPressed: () => setState(() => _sel = null)),
              ],
            )
          else if (spare.isNotEmpty)
            Text('Not hung yet: tap one, then tap the grid where it hangs.', style: TextStyle(color: Sx.dim, fontSize: 12)),
          if (spare.isNotEmpty) ...[
            const SizedBox(height: 6),
            Wrap(
              spacing: 4,
              runSpacing: 4,
              children: [
                for (final h in spare)
                  InkWell(
                    onTap: () => setState(() => _sel = _sel == h.id ? null : h.id),
                    borderRadius: BorderRadius.circular(6),
                    child: Container(
                      padding: const EdgeInsets.symmetric(horizontal: 7, vertical: 3),
                      decoration: BoxDecoration(
                        color: h.id == _sel ? Sx.accent.withValues(alpha: .08) : Sx.panel,
                        border: Border.all(color: h.id == _sel ? Sx.accent : Sx.line),
                        borderRadius: BorderRadius.circular(6),
                      ),
                      child: Row(
                        mainAxisSize: MainAxisSize.min,
                        children: [
                          _Dot(h, size: 12),
                          Text('#${h.num}', style: TextStyle(color: Sx.text, fontSize: 12)),
                        ],
                      ),
                    ),
                  ),
              ],
            ),
          ],
        ],
      ),
    );
  }

  /// The truss plan, the old app's `.rtmap`: three towers over the spare
  /// heads, three under, and the DJ booth at the bottom.
  Widget _map(RtPreview d, Map<String, String> placed) {
    final phone = sxPhone(context);
    final gap = phone ? 6.0 : 12.0;
    Widget tower(String key) {
      final slots = d.slots.where((s) => s.tower == key).toList();
      final t = Container(
        padding: phone ? const EdgeInsets.all(6) : const EdgeInsets.fromLTRB(10, 8, 10, 10),
        decoration: BoxDecoration(
          color: Sx.panel,
          border: Border.all(color: Sx.line),
          borderRadius: BorderRadius.circular(12),
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text('${slots.first.towerName} tower'.toUpperCase(), style: Sx.label),
            const SizedBox(height: 6),
            IntrinsicHeight(
              child: Row(
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [
                  for (final (i, s) in slots.indexed) ...[
                    if (i > 0) SizedBox(width: phone ? 4 : 6),
                    Expanded(
                      child: _SlotTile(
                        slot: s,
                        head: _head(d, _assign[s.key]),
                        changed: (d.assign[s.key] ?? '') != (_assign[s.key] ?? ''),
                        onTap: () => _pick(d, s),
                      ),
                    ),
                  ],
                ],
              ),
            ),
          ],
        ),
      );
      return Expanded(
        child: slots.first.extra && !_extra ? Visibility(visible: false, maintainSize: true, maintainAnimation: true, maintainState: true, child: t) : t,
      );
    }

    Widget row(List<String> keys) => Row(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        for (final (i, k) in keys.indexed) ...[if (i > 0) SizedBox(width: gap), tower(k)],
      ],
    );

    final spare = d.heads.where((h) => !placed.containsValue(h.id) && !_free.containsKey(h.id)).toList();
    final elsewhere = d.heads.where((h) => _free.containsKey(h.id)).toList();
    return Container(
      padding: EdgeInsets.all(phone ? 8 : 14),
      decoration: BoxDecoration(
        color: Sx.well,
        border: Border.all(color: Sx.line),
        borderRadius: BorderRadius.circular(14),
      ),
      child: Column(
        children: [
          row(['tl', 'tm', 'tr']),
          SizedBox(height: gap),
          DashedBox(
            color: Sx.line,
            radius: 12,
            padding: const EdgeInsets.all(10),
            child: SizedBox(
              width: double.infinity,
              child: Column(
                children: [
                  Text(
                    spare.isEmpty ? 'Every 140 is hung' : 'Not hung, grouped in the middle of the 2D page',
                    style: TextStyle(color: Sx.dim, fontSize: 12),
                    textAlign: TextAlign.center,
                  ),
                  if (elsewhere.isNotEmpty)
                    Padding(
                      padding: const EdgeInsets.only(top: 4),
                      child: Text(
                        'Elsewhere on the grid: ${elsewhere.map((h) => '#${h.num}').join(', ')}',
                        style: TextStyle(color: Sx.dim, fontSize: 12),
                        textAlign: TextAlign.center,
                      ),
                    ),
                  if (spare.isNotEmpty) ...[
                    const SizedBox(height: 6),
                    Wrap(
                      spacing: 4,
                      runSpacing: 4,
                      alignment: WrapAlignment.center,
                      children: [
                        for (final h in spare)
                          Container(
                            padding: const EdgeInsets.symmetric(horizontal: 7, vertical: 2),
                            decoration: BoxDecoration(
                              color: Sx.panel,
                              border: Border.all(color: Sx.line),
                              borderRadius: BorderRadius.circular(6),
                            ),
                            child: Text('#${h.num}', style: TextStyle(color: Sx.text, fontSize: 12)),
                          ),
                      ],
                    ),
                  ],
                ],
              ),
            ),
          ),
          SizedBox(height: gap),
          row(['bl', 'bm', 'br']),
          SizedBox(height: gap),
          Container(
            width: double.infinity,
            padding: const EdgeInsets.only(top: 6),
            decoration: BoxDecoration(
              border: Border(top: BorderSide(color: Sx.accent.withValues(alpha: .5), width: 2)),
            ),
            child: Row(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                Icon(Icons.arrow_drop_up, size: 18, color: Sx.accent),
                Text(
                  'DJ BOOTH (you)',
                  style: TextStyle(color: Sx.accent, fontSize: 12, fontWeight: FontWeight.w600, letterSpacing: 1),
                ),
                Icon(Icons.arrow_drop_up, size: 18, color: Sx.accent),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

/// A head's look, the old app's `.dot`: a circle in the head's RIG ID color.
/// The old page blinked it for a flashing look. This app never animates, so
/// the word "flashing" next to it carries that.
class _Dot extends StatelessWidget {
  const _Dot(this.h, {this.size = 18});

  final RtHead h;
  final double size;

  @override
  Widget build(BuildContext context) => Container(
    width: size,
    height: size,
    margin: const EdgeInsets.only(right: 5),
    decoration: BoxDecoration(
      // The head's real color from the scene, not a theme color.
      color: Color(0xFF000000 | (int.tryParse(h.hex, radix: 16) ?? 0)),
      shape: BoxShape.circle,
      border: Border.all(color: Sx.text.withValues(alpha: .25), width: 2),
    ),
  );
}

/// One entry of the key, the old app's `.legend2 div`: dot, number, look.
class _LegendTile extends StatelessWidget {
  const _LegendTile(this.h);

  final RtHead h;

  @override
  Widget build(BuildContext context) => Container(
    padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 5),
    decoration: BoxDecoration(
      color: Sx.panel,
      border: Border.all(color: Sx.line),
      borderRadius: BorderRadius.circular(8),
    ),
    child: Column(
      children: [
        Padding(padding: const EdgeInsets.only(left: 5), child: _Dot(h)),
        Text(
          '#${h.num}',
          style: TextStyle(fontWeight: FontWeight.w700, fontSize: 13, color: Sx.text),
        ),
        Text(
          h.lookText,
          style: TextStyle(fontSize: 11.5, color: Sx.text),
          textAlign: TextAlign.center,
          maxLines: 2,
        ),
      ],
    ),
  );
}

/// One mover spot on a tower, the old app's `.slot`: dashed when empty,
/// solid once a head is picked, an inner blue line when not saved yet.
class _SlotTile extends StatelessWidget {
  const _SlotTile({required this.slot, required this.head, required this.changed, required this.onTap});

  final RtSlot slot;
  final RtHead? head;
  final bool changed;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    final h = head;
    final phone = sxPhone(context);
    final body = Container(
      constraints: BoxConstraints(minHeight: phone ? 58 : 64),
      padding: phone ? const EdgeInsets.symmetric(horizontal: 2, vertical: 5) : const EdgeInsets.symmetric(horizontal: 5, vertical: 7),
      decoration: changed
          ? BoxDecoration(
              border: Border.all(color: Sx.blue),
              borderRadius: BorderRadius.circular(9),
            )
          : null,
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          Text(
            '${slot.side} mover',
            style: TextStyle(color: Sx.mute, fontSize: 10.5),
            textAlign: TextAlign.center,
          ),
          if (h == null)
            Text(
              'tap to set',
              style: TextStyle(color: Sx.dim, fontSize: 11),
              textAlign: TextAlign.center,
            )
          else ...[
            Wrap(
              alignment: WrapAlignment.center,
              crossAxisAlignment: WrapCrossAlignment.center,
              children: [
                _Dot(h),
                Text(
                  '#${h.num}',
                  style: TextStyle(fontSize: phone ? 14 : 15, fontWeight: FontWeight.w700, color: Sx.text),
                ),
              ],
            ),
            Text(
              h.lookText,
              style: TextStyle(color: Sx.dim, fontSize: 11),
              textAlign: TextAlign.center,
            ),
          ],
        ],
      ),
    );
    return Semantics(
      button: true,
      label: '${slot.towerName} tower, ${slot.side} mover',
      child: InkWell(
        onTap: onTap,
        borderRadius: BorderRadius.circular(10),
        child: h == null
            ? DashedBox(color: Sx.line2, radius: 10, fill: Sx.well, padding: const EdgeInsets.all(1), child: body)
            : Container(
                decoration: BoxDecoration(
                  color: Sx.well,
                  border: Border.all(color: Sx.line2),
                  borderRadius: BorderRadius.circular(10),
                ),
                child: body,
              ),
      ),
    );
  }
}

/// "Pick the look you see on this head." Pops the head's id, '' for
/// nothing hung here, or null for cancel.
class _PickDialog extends StatelessWidget {
  const _PickDialog({required this.d, required this.slot, required this.current, required this.assign, required this.free, required this.used});

  final RtPreview d;
  final RtSlot slot;
  final String? current;
  final Map<String, String> assign;
  final Map<String, RtPlace> free;
  final bool Function(String key) used;

  /// Where a head sits now, if somewhere else ("now top right left").
  String _where(String id) {
    if (free.containsKey(id)) return 'now on the grid';
    final e = assign.entries.where((e) => e.value == id && e.key != slot.key && used(e.key)).firstOrNull;
    if (e == null) return '';
    final o = d.slots.firstWhere((s) => s.key == e.key);
    return 'now ${o.towerName.toLowerCase()} ${o.side}';
  }

  @override
  Widget build(BuildContext context) {
    final phone = sxPhone(context);
    Widget grid(bool Function(RtHead h) which) => Padding(
      padding: const EdgeInsets.only(bottom: 6),
      child: HeadGrid(
        wideCols: phone ? 2 : 4,
        narrowCols: phone ? 2 : 4,
        gap: 6,
        children: [
          for (final h in d.heads.where(which))
            InkWell(
              onTap: () => Navigator.pop(context, h.id),
              borderRadius: BorderRadius.circular(9),
              child: Container(
                padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 7),
                decoration: BoxDecoration(
                  color: h.id == current ? Sx.accent.withValues(alpha: .08) : Sx.panel,
                  border: Border.all(color: h.id == current ? Sx.accent : Sx.line),
                  borderRadius: BorderRadius.circular(9),
                ),
                child: Column(
                  children: [
                    Row(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: [
                        _Dot(h),
                        Text('#${h.num}', style: TextStyle(fontSize: 12, color: Sx.text)),
                      ],
                    ),
                    Text(
                      h.look,
                      style: TextStyle(color: Sx.mute, fontSize: 10.5),
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                    ),
                    Text(
                      _where(h.id),
                      style: TextStyle(color: Sx.mute, fontSize: 10.5),
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                    ),
                  ],
                ),
              ),
            ),
        ],
      ),
    );

    return AlertDialog(
      title: Text('${slot.towerName} tower, ${slot.side} mover', style: Sx.title),
      content: SizedBox(
        width: 540,
        child: SingleChildScrollView(
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text('Pick the look you see on this head.', style: Sx.sub),
              const GroupLabel('Solid'),
              grid((h) => !h.flash && !h.prism),
              const GroupLabel('Flashing'),
              grid((h) => h.flash),
              if (d.heads.any((h) => h.prism)) ...[const GroupLabel('Prism (the beam split in 8)'), grid((h) => h.prism)],
            ],
          ),
        ),
      ),
      actions: [
        OutlinedButton(onPressed: () => Navigator.pop(context, ''), child: const Text('Nothing hung here')),
        OutlinedButton(onPressed: () => Navigator.pop(context), child: const Text('Cancel')),
      ],
    );
  }
}

/// A ticked option under the map, the old app's `label.link`.
class _Check extends StatelessWidget {
  const _Check(this.text, this.value, this.onChanged);

  final String text;
  final bool value;
  final ValueChanged<bool> onChanged;

  @override
  Widget build(BuildContext context) => InkWell(
    onTap: () => onChanged(!value),
    child: Row(
      mainAxisSize: MainAxisSize.min,
      children: [
        SizedBox(
          width: 18,
          height: 18,
          child: Checkbox(value: value, onChanged: (v) => onChanged(v ?? false), materialTapTargetSize: MaterialTapTargetSize.shrinkWrap),
        ),
        const SizedBox(width: 8),
        Flexible(
          child: Text(text, style: TextStyle(color: Sx.dim, fontSize: 13)),
        ),
      ],
    ),
  );
}
