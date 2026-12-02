import 'dart:async';

import 'package:flutter/foundation.dart' show kIsWeb;
import 'package:flutter/material.dart';
import 'package:sx_api/sx_api.dart';

import '../../app_state.dart';
import '../../theme.dart';
import '../../widgets/sx_widgets.dart';
import 'viz_host.dart';
import 'viz_popout.dart';

const _tab = 'viz';

/// The camera presets the page knows, in toolbar order.
const _cameras = {'home': 'Home', 'top': 'Top', 'front': 'Front', 'side': 'Side', 'fit': 'Fit'};

/// A fixture in the view: its patch id and, for a fixture patched with a
/// quantity above one, which of them (0 for a single fixture).
typedef VizPick = ({String fixtureId, int member});

/// The 3D View tab: fixture list on the left, the view in the middle, the
/// picked fixture on the right. The view is a three.js page from the engine
/// ([VizHostView]); everything around it is Flutter.
///
/// P0: the page draws its own mock show. The list and the inspector are the
/// frame the venue setup fills in from P1.
class VizScreen extends StatefulWidget {
  const VizScreen(BuildContext context, {super.key});

  @override
  State<VizScreen> createState() => _VizScreenState();
}

class _VizScreenState extends State<VizScreen> {
  final _host = VizHostController();
  StreamSubscription<Map<String, Object?>>? _sub;
  late final AppLifecycleListener _life;

  var _shownTab = false;
  var _appVisible = true;
  var _poppedOut = false;

  /// What the page said when it started, null until it has.
  Map<String, Object?>? _ready;
  Map<String, Object?>? _perf;
  var _contextLost = false;
  var _error = '';

  var _tier = 'auto';
  var _haze = true;
  var _labels = false;
  final _picked = <VizPick>[];

  /// The last [_active] sent, so a rebuild does not repeat it.
  bool? _sentActive;

  @override
  void initState() {
    super.initState();
    _sub = _host.messages.listen(_onPage);
    _life = AppLifecycleListener(onStateChange: (s) => _setAppVisible(s == AppLifecycleState.resumed || s == AppLifecycleState.inactive));
  }

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    _shownTab = AppScope.of(context).tab == _tab;
    _pushActive();
  }

  @override
  void dispose() {
    _life.dispose();
    _sub?.cancel();
    _host.dispose();
    super.dispose();
  }

  /// The page draws only while someone can see it here: this tab on show, the
  /// window not minimised, and the view not popped out into its own window.
  bool get _active => _shownTab && _appVisible && !_poppedOut;

  void _setAppVisible(bool v) {
    if (v == _appVisible) return;
    _appVisible = v;
    _pushActive();
  }

  void _pushActive({bool force = false}) {
    final a = _active;
    if (!force && a == _sentActive) return;
    _sentActive = a;
    _host.setActive(a);
  }

  /// Everything the page should know, sent again whenever it (re)starts.
  void _sendState() {
    _host.send({'type': 'view.options', 'tier': _tier, 'haze': _haze, 'labels': _labels});
    _host.send({
      'type': 'select.set',
      'ids': [
        for (final p in _picked) {'fixtureId': p.fixtureId, 'member': p.member},
      ],
    });
    _pushActive(force: true);
  }

  void _onPage(Map<String, Object?> m) {
    if (!mounted) return;
    switch (m['type']) {
      case 'ready':
        setState(() {
          _ready = m;
          _contextLost = false;
          _error = '';
        });
        _sendState();
      case 'perf':
        // only this tab shows it: no rebuild while hidden
        if (_active) setState(() => _perf = m);
      case 'pick.fixture':
        final id = m['fixtureId'];
        if (id is! String) return;
        final p = (fixtureId: id, member: (m['member'] as num?)?.toInt() ?? 0);
        setState(() {
          if (m['additive'] == true) {
            _picked.contains(p) ? _picked.remove(p) : _picked.add(p);
          } else {
            _picked
              ..clear()
              ..add(p);
          }
        });
        _sendSelection();
      case 'contextLost':
        setState(() => _contextLost = true);
      case 'error':
        setState(() => _error = '${m['message'] ?? 'The 3D view hit a problem.'}');
    }
  }

  void _sendSelection() => _host.send({
    'type': 'select.set',
    'ids': [
      for (final p in _picked) {'fixtureId': p.fixtureId, 'member': p.member},
    ],
  });

  void _setTier(String t) {
    setState(() => _tier = t);
    _host.send({'type': 'view.options', 'tier': t});
  }

  void _camera(String name) => _host.send({'type': 'camera.preset', 'name': name});

  Uri _pageUrl({required String host}) {
    final base = AppScope.read(context).client.base;
    return base.replace(path: '/viz/index.html', queryParameters: {'mock': '1', 'tier': _tier, 'host': host});
  }

  Future<void> _popOut() async {
    var ok = false;
    var why = "Couldn't open a new window. Your browser may have blocked it.";
    if (kIsWeb) {
      ok = await openVizWindow(_pageUrl(host: 'window'));
    } else {
      try {
        final r = await AppScope.read(context).client.vizWindow(_tier);
        ok = r.ok;
        if (!ok && r.error.isNotEmpty) why = r.error;
      } on ApiException catch (e) {
        why = e.message;
      }
    }
    if (!mounted) return;
    if (!ok) {
      setState(() => _error = why);
      return;
    }
    setState(() => _poppedOut = true);
    _pushActive();
  }

  void _bringBack() {
    setState(() => _poppedOut = false);
    _pushActive();
  }

  void _about() => showDialog<void>(
    context: context,
    builder: (c) => AlertDialog(
      backgroundColor: Sx.panel,
      title: Text('3D View', style: Sx.title),
      content: SizedBox(
        width: 420,
        child: Text(
          'This is an early test of the 3D view. It shows a sample hall with a sample rig, not your show yet. '
          'Your own venue, fixtures and live DMX come next.',
          style: Sx.sub,
        ),
      ),
      actions: [MiniButton('Close', primary: true, onPressed: () => Navigator.of(c).pop())],
    ),
  );

  @override
  Widget build(BuildContext context) {
    final wide = MediaQuery.sizeOf(context).width > 900;
    final gutter = sxGutter(context);
    final view = _view();
    return Padding(
      padding: EdgeInsets.fromLTRB(gutter, gutter < 22 ? 10 : 16, gutter, gutter < 22 ? 10 : 16),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          _toolbar(wide),
          const SizedBox(height: 10),
          if (_error.isNotEmpty) ...[ErrorBox(_error), const SizedBox(height: 10)],
          Expanded(
            child: wide
                ? Row(
                    crossAxisAlignment: CrossAxisAlignment.stretch,
                    children: [
                      SizedBox(width: 210, child: _list()),
                      const SizedBox(width: 10),
                      Expanded(child: view),
                      const SizedBox(width: 10),
                      SizedBox(width: 250, child: _inspector()),
                    ],
                  )
                : Column(
                    crossAxisAlignment: CrossAxisAlignment.stretch,
                    children: [
                      Expanded(child: view),
                      if (_picked.isNotEmpty) ...[const SizedBox(height: 10), SizedBox(height: 120, child: _inspector())],
                    ],
                  ),
          ),
        ],
      ),
    );
  }

  Widget _toolbar(bool wide) {
    final perf = _perf;
    final fps = (perf?['fps'] as num?)?.round();
    final ms = (perf?['frameMsP95'] as num?)?.toStringAsFixed(1);
    final tier = perf?['tier'] ?? _ready?['tier'];
    return Wrap(
      spacing: 8,
      runSpacing: 8,
      crossAxisAlignment: WrapCrossAlignment.center,
      children: [
        Text('3D View', style: Sx.title),
        SizedBox(
          width: 150,
          child: SxMenu<String>(
            items: const {'auto': 'Quality: Auto', 'lite': 'Quality: Lite', 'balanced': 'Quality: Balanced', 'ultra': 'Quality: Ultra'},
            value: _tier,
            onPick: _setTier,
          ),
        ),
        // a phone has no room for five buttons: one menu there
        if (wide)
          for (final MapEntry(key: id, value: label) in _cameras.entries) MiniButton(label, onPressed: _poppedOut ? null : () => _camera(id))
        else
          SizedBox(
            width: 110,
            child: SxMenu<String>(items: _cameras, value: null, hint: 'Camera', hintColor: Sx.text, onPick: _poppedOut ? null : _camera),
          ),
        MiniButton(
          'Haze',
          on: _haze,
          onPressed: () {
            setState(() => _haze = !_haze);
            _host.send({'type': 'view.options', 'haze': _haze});
          },
        ),
        MiniButton(
          'Labels',
          on: _labels,
          onPressed: () {
            setState(() => _labels = !_labels);
            _host.send({'type': 'view.options', 'labels': _labels});
          },
        ),
        if (_poppedOut) MiniButton('Bring back', onPressed: _bringBack) else MiniButton('Pop out', icon: Icons.open_in_new, onPressed: _popOut),
        MiniButton('About', onPressed: _about),
        if (fps != null && !_poppedOut) Text('$fps fps, ${ms ?? '-'} ms${tier != null ? ', $tier' : ''}', style: TextStyle(color: Sx.dim, fontSize: 12)),
      ],
    );
  }

  Widget _view() {
    if (_poppedOut) {
      return _panel(
        Center(
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              Text('The 3D view is open in its own window.', style: Sx.sub),
              const SizedBox(height: 10),
              MiniButton('Bring it back here', onPressed: _bringBack),
            ],
          ),
        ),
      );
    }
    return ClipRRect(
      borderRadius: BorderRadius.circular(12),
      child: DecoratedBox(
        decoration: BoxDecoration(
          color: Sx.well,
          border: Border.all(color: Sx.line),
        ),
        child: Stack(
          fit: StackFit.expand,
          children: [
            VizHostView(
              url: _pageUrl(host: kIsWeb ? 'iframe' : 'webview'),
              controller: _host,
            ),
            if (_contextLost)
              Positioned(
                left: 10,
                top: 10,
                child: Container(
                  padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
                  decoration: Sx.tint(Sx.amber),
                  child: Text('The graphics reset. Showing the simple view.', style: TextStyle(color: Sx.amber, fontSize: 12)),
                ),
              ),
          ],
        ),
      ),
    );
  }

  Widget _panel(Widget child) => Container(
    padding: const EdgeInsets.all(12),
    decoration: BoxDecoration(
      color: Sx.card,
      borderRadius: BorderRadius.circular(12),
      border: Border.all(color: Sx.line),
    ),
    child: child,
  );

  Widget _list() => _panel(
    Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text('FIXTURES', style: Sx.label),
        const SizedBox(height: 8),
        Text('The sample rig. Your own fixtures appear here once the venue is set up.', style: Sx.sub),
      ],
    ),
  );

  Widget _inspector() => _panel(
    Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Row(
          children: [
            Expanded(child: Text('SELECTED', style: Sx.label)),
            if (_picked.isNotEmpty)
              MiniButton(
                'Clear',
                onPressed: () {
                  setState(_picked.clear);
                  _sendSelection();
                },
              ),
          ],
        ),
        const SizedBox(height: 8),
        if (_picked.isEmpty)
          Text('Click a fixture in the view. Shift-click adds more.', style: Sx.sub)
        else
          Expanded(
            child: ListView(
              children: [
                for (final p in _picked)
                  Padding(
                    padding: const EdgeInsets.only(bottom: 4),
                    child: Text(p.member == 0 ? p.fixtureId : '${p.fixtureId} (${p.member + 1})', style: TextStyle(color: Sx.text, fontSize: 13)),
                  ),
              ],
            ),
          ),
      ],
    ),
  );
}
