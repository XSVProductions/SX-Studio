import 'dart:async';

import 'package:flutter/foundation.dart' show kIsWeb;
import 'package:flutter/material.dart';
import 'package:sx_api/sx_api.dart';

import '../../theme.dart';
import '../../widgets/sx_widgets.dart';
import '../viz/viz_host.dart';
import '../viz/viz_stream.dart';

const _origin = (x: 0.0, y: 0.0, z: 0.0);

/// Captures one aim scene step. The renderer provides only world positions.
class AimPointEditor extends StatefulWidget {
  const AimPointEditor({super.key, required this.client, required this.mode, this.venueId, this.rigId, this.rendererMessages, this.renderer});

  final SxClient client;
  final AimMode mode;
  final String? venueId, rigId;
  final Stream<Json>? rendererMessages;
  final Widget? renderer;

  @override
  State<AimPointEditor> createState() => _AimPointEditorState();
}

class _AimPointEditorState extends State<AimPointEditor> {
  final _host = VizHostController();
  late final StreamSubscription<Json> _messages;
  late final _ticketer = VizTicketer(
    fetch: () async {
      final ticket = await widget.client.vizTicket(venueId: _venue, rigId: _rig);
      return ticket.str('streamPath');
    },
    open: (path) => _host.send({'type': 'stream.open', 'version': 1, 'streamPath': path}),
    onError: (error) {
      if (mounted) setState(() => _error = error);
    },
  );
  final _fixtures = <VizMemberId>{};
  List<({VizMemberId id, String name})> _heads = [];
  List<({String id, String name})> _venues = [];
  String? _venue, _rig;
  var _show = '';
  var _revision = 0;
  var _generation = 0;
  var _loading = true;
  var _busy = false;
  var _corner = false;
  var _valid = false;
  var _live = false;
  var _error = '';
  VizVec? _mark, _target, _calibration;
  VizVec _nudge = _origin;

  bool get _calibrating => _calibration == null;

  @override
  void initState() {
    super.initState();
    _ticketer.setActive(true);
    _messages = (widget.rendererMessages ?? _host.messages).listen(_onPage);
    unawaited(_load());
  }

  @override
  void dispose() {
    if (_live) unawaited(widget.client.releaseVizAim().then<void>((_) {}, onError: (Object _) {}));
    _ticketer.dispose();
    unawaited(_messages.cancel());
    _host.dispose();
    super.dispose();
  }

  Future<void> _load() async {
    try {
      final response = await widget.client.vizVenues();
      if (!mounted) return;
      _venues = response.list('venues', (j) => (id: j.str('id'), name: j.str('name')));
      final preferred = _venues.any((v) => v.id == widget.venueId) ? widget.venueId : _venues.firstOrNull?.id;
      if (preferred != null) {
        await _open(preferred, rigId: preferred == widget.venueId ? widget.rigId : null);
      } else {
        setState(() {
          _loading = false;
          _error = 'Save a venue and place its fixtures in 3D View first.';
        });
      }
    } on Object catch (error) {
      if (mounted) {
        setState(() {
          _loading = false;
          _error = _why(error);
        });
      }
    }
  }

  Future<void> _open(String venue, {String? rigId}) async {
    setState(() {
      _loading = true;
      _error = '';
      _venue = venue;
      _rig = null;
      _heads = [];
      _fixtures.clear();
      _reset();
    });
    _host.send({'type': 'stream.close'});
    _ticketer.reset();
    try {
      await _release();
      final result = await widget.client.aimPointFixtures(widget.mode, venue, rigId: rigId);
      if (!mounted) return;
      setState(() {
        _show = result.str('show');
        _rig = result.str('rigId');
        _revision = result.integer('revision');
        _heads = result.list('fixtures', (j) => (id: vizMemberId(j), name: j.str('name')));
        _fixtures.addAll(_heads.map((head) => head.id));
        if (_heads.isEmpty) _error = 'Place at least one compatible moving head in this venue.';
      });
      _sendMode();
      _ticketer.request();
    } on Object catch (error) {
      if (mounted) setState(() => _error = _why(error));
    } finally {
      if (mounted) setState(() => _loading = false);
    }
  }

  void _reset() {
    _generation++;
    _mark = _target = _calibration = null;
    _nudge = _origin;
    _valid = false;
  }

  void _sendMode() {
    _host.send({'type': 'select.set', 'ids': _fixtures.map(vizMemberJson).toList()});
    _host.send({
      'type': 'aim.set',
      'enabled': _fixtures.isNotEmpty,
      'mode': _calibrating ? 'calibrate' : 'point',
      'calibrationActions': 'host',
      'label': _calibrating ? 'Calibration mark' : (_corner ? 'Corner' : 'Center'),
      'nudgeStepM': .15,
      'target': null,
    });
  }

  void _onPage(Json message) {
    if (!mounted) return;
    switch (message['type']) {
      case 'ready':
        _sendMode();
        _ticketer.reset();
        if (_rig != null) _ticketer.request();
      case 'stream.ticketNeeded':
        if (_rig != null) _ticketer.request();
      case 'stream.status' when const {'connected', 'live', 'idle'}.contains(message['state']):
        _ticketer.connected();
      case 'aim.target' when !_loading && !_busy && message['commit'] == true:
        // Calibration also sends an event with the nudge relative to the mark.
        if (_calibrating && message['nudge'] == true) return;
        try {
          final target = vizVector(message, 'target');
          if (_calibrating && (message['surface'] != 'floor' || target.y.abs() > .05)) {
            setState(() => _error = 'Choose a mark on the floor.');
            return;
          }
          if (_calibrating) {
            _mark = target;
            _nudge = _origin;
          } else {
            _target = target;
          }
          unawaited(_check());
        } on FormatException catch (error) {
          setState(() => _error = error.message);
        }
      case 'aim.calibration' when _calibrating && !_loading && !_busy:
        switch (message['action']) {
          case 'nudge':
            if (_mark == null) return;
            try {
              _nudge = vizVector(message, 'offsetM');
              unawaited(_check());
            } on FormatException catch (error) {
              setState(() => _error = error.message);
            }
          case 'reset':
          case 'cancel':
            unawaited(_restartCalibration());
        }
    }
  }

  AimPoint _point(VizVec target, VizVec? offset) => AimPoint(
    mode: widget.mode,
    show: _show,
    venueId: _venue!,
    rigId: _rig!,
    revision: _revision,
    fixtures: _fixtures.toList(),
    target: target,
    corner: _corner,
    offsetM: offset,
  );

  Future<void> _check() async {
    final target = _calibrating ? _mark : _target;
    if (_rig == null || target == null || _fixtures.isEmpty) return;
    final generation = ++_generation;
    setState(() {
      _valid = false;
      _error = '';
    });
    try {
      await widget.client.previewAimPoint(_point(target, _calibrating ? _nudge : _calibration));
      if (mounted && _generation == generation) setState(() => _valid = true);
    } on Object catch (error) {
      if (mounted && _generation == generation) setState(() => _error = _why(error));
    }
  }

  Future<void> _previewFixtures() async {
    final mark = _mark;
    if (!_calibrating || !_valid || mark == null) return;
    await _run(() async {
      final point = _point(mark, _nudge);
      await widget.client.previewAimPoint(point);
      final result = await widget.client.vizAim(
        venueId: point.venueId,
        rigId: point.rigId,
        target: (x: mark.x + _nudge.x, y: mark.y, z: mark.z + _nudge.z),
        fixtures: point.fixtures,
        commit: true,
      );
      _live = result.boolean('applied');
    });
  }

  Future<void> _release() async {
    if (!_live) return;
    await widget.client.releaseVizAim();
    _live = false;
  }

  void _confirm() {
    if (!_calibrating || !_valid || _busy) return;
    unawaited(
      _run(() async {
        await _release();
        if (!mounted) return;
        setState(() {
          _calibration = _nudge;
          _valid = false;
        });
        _sendMode();
      }),
    );
  }

  Future<void> _restartCalibration() => _run(() async {
    await _release();
    if (!mounted) return;
    setState(_reset);
    _sendMode();
  });

  Future<void> _select(VizMemberId id, bool selected) => _run(() async {
    await _release();
    if (!mounted) return;
    setState(() {
      selected ? _fixtures.add(id) : _fixtures.remove(id);
      _reset();
    });
    _sendMode();
  });

  Future<void> _run(Future<void> Function() action) async {
    if (_busy) return;
    setState(() {
      _busy = true;
      _error = '';
    });
    try {
      await action();
    } on Object catch (error) {
      if (mounted) setState(() => _error = _why(error));
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  Future<void> _save() => _run(() async {
    final point = _point(_target!, _calibration);
    await widget.client.status();
    final result = await widget.client.saveAimPoint(point);
    if (!result.ok) throw ApiException(result.error);
    if (mounted) Navigator.of(context).pop(result);
  });

  String _why(Object error) => switch (error) {
    ApiException(:final message) => message,
    FormatException(:final message) => message,
    _ => 'The aim point could not be checked.',
  };

  @override
  Widget build(BuildContext context) {
    final size = MediaQuery.sizeOf(context);
    final narrow = size.width < 600;
    return PopScope(
      canPop: !_busy && !_live,
      child: Dialog(
        backgroundColor: Sx.card,
        insetPadding: EdgeInsets.symmetric(horizontal: narrow ? 10 : 40, vertical: narrow ? 10 : 24),
        child: SizedBox(
          width: 1000,
          height: size.height * (narrow ? .94 : .87),
          child: Padding(
            padding: EdgeInsets.all(narrow ? 12 : 16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                Text('Aim from 3D', style: Sx.title),
                const SizedBox(height: 8),
                Flexible(
                  child: SingleChildScrollView(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        if (_venues.isNotEmpty)
                          SxMenu<String>(
                            value: _venue,
                            onPick: _loading || _busy
                                ? null
                                : (id) {
                                    if (id != _venue) unawaited(_open(id));
                                  },
                            items: {for (final venue in _venues) venue.id: venue.name},
                          ),
                        Wrap(
                          spacing: 6,
                          runSpacing: 6,
                          children: [
                            for (final head in _heads)
                              Semantics(
                                selected: _fixtures.contains(head.id),
                                child: MiniButton(
                                  head.name,
                                  on: _fixtures.contains(head.id),
                                  onPressed: _busy ? null : () => _select(head.id, !_fixtures.contains(head.id)),
                                ),
                              ),
                          ],
                        ),
                        const SizedBox(height: 8),
                        Text(
                          _calibrating
                              ? 'Choose one floor mark for all selected heads. Check where they land and nudge before confirming. Use a lit look in SX Player to check the real fixtures.'
                              : 'Click the surface where the selected heads should aim. Save the point, then use Apply in Aim Movers.',
                          style: TextStyle(color: Sx.text2),
                        ),
                        if (_error.isNotEmpty) ErrorBox(_error),
                      ],
                    ),
                  ),
                ),
                const SizedBox(height: 8),
                Expanded(
                  flex: 2,
                  child: _rig == null
                      ? Center(child: Text(_loading ? 'Loading the venue' : 'No venue loaded'))
                      : widget.renderer ??
                            VizHostView(
                              url: widget.client.base.replace(
                                path: '/viz/index.html',
                                queryParameters: {'host': kIsWeb ? 'iframe' : 'webview', 'tier': 'lite'},
                              ),
                              controller: _host,
                            ),
                ),
                const SizedBox(height: 8),
                Wrap(
                  spacing: 8,
                  runSpacing: 8,
                  crossAxisAlignment: WrapCrossAlignment.center,
                  children: [
                    TextButton(
                      onPressed: _busy
                          ? null
                          : () => _run(() async {
                              await _release();
                              if (context.mounted) Navigator.of(context).pop();
                            }),
                      child: const Text('Close'),
                    ),
                    if (_calibrating) ...[
                      OutlinedButton(onPressed: _valid && !_busy ? _previewFixtures : null, child: const Text('Check on fixtures')),
                      if (_live) OutlinedButton(onPressed: _busy ? null : () => _run(_release), child: const Text('Release fixtures')),
                      if (_mark != null) OutlinedButton(onPressed: _busy ? null : _restartCalibration, child: const Text('Reset mark')),
                      FilledButton(onPressed: _valid && !_busy ? _confirm : null, child: const Text('Confirm mark')),
                    ] else ...[
                      OutlinedButton(onPressed: _busy ? null : _restartCalibration, child: const Text('Calibrate again')),
                      Seg<bool>(
                        value: _corner,
                        options: const {false: 'Center', true: 'Corner'},
                        onChanged: (value) {
                          if (_busy || value == _corner) return;
                          setState(() {
                            _generation++;
                            _corner = value;
                            _target = null;
                            _valid = false;
                          });
                          _sendMode();
                        },
                      ),
                      FilledButton(onPressed: _valid && !_busy ? _save : null, child: const Text('Save aim point')),
                    ],
                  ],
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}
