import 'dart:async';

import 'package:sx_api/sx_api.dart';

import '../show/show_env.dart';
import '../sx/sx_remote.dart';
import 'drop_engine.dart';
import 'music_detector.dart';

/// Sends only the palette, look and white hit to the ShowXpress board.
/// Music Actions still plays the detector's build, gap and AUTO DROP titles.
class ShowXpressDrop {
  ShowXpressDrop({required this.connect, required this.canSend, required this.now});

  final Future<Connection> Function() connect;
  final bool Function() canSend;
  final double Function() now;
  final _drop = DropEngine(const DropSettings());
  final _owned = <String, String>{};
  Future<void>? _send;
  Map<String, String> _sent = const {};
  double _retryAt = 0;
  bool _closed = false;
  String error = '';

  DropState get state => _drop.state;

  /// Refreshes per-show settings without resetting an active drop.
  void configure(DropSettings settings) => _drop.settings = settings;

  /// Feeds the same detector events as Music Actions.
  void event(MusicEvent event) => _drop.event(event, now());

  /// Arms the next bar or disarms it immediately.
  void arm(bool? on) => _drop.arm(on ?? !state.armed);

  /// Fires a drop immediately, with the last tempo heard by the detector.
  void fire() => _drop.fire(now());

  Map<String, String> _wanted() {
    final settings = _drop.settings, sx = settings.sx;
    if (!settings.on) return const {};
    final palette = state.colour.isEmpty
        ? const <String, String>{}
        : settings.colour2 != settings.colour1 && state.colour == settings.colour2
        ? sx.colour2
        : sx.colour1;
    return {
      for (final e in palette.entries) e.value: e.key,
      if (state.phase == 'drop' && sx.look.isNotEmpty) sx.look: '',
      if (state.white && sx.flash.isNotEmpty) sx.flash: '',
    };
  }

  bool _matches(Map<String, String> a, Map<String, String> b) => a.length == b.length && a.entries.every((e) => b[e.key] == e.value);

  /// Ends timed hits and coalesces events into a single short remote session.
  /// Nothing queued can write once ShowXpress loses the DMX interface.
  Future<void> step() {
    _drop.tick(now());
    if (_closed || now() < _retryAt) return Future.value();
    if (_send case final sending?) return sending;
    final wanted = _wanted();
    if (_matches(wanted, _sent) && (wanted.isNotEmpty || _owned.isEmpty) || !canSend()) return Future.value();
    return _send = _apply().whenComplete(() => _send = null);
  }

  Future<void> _apply() async {
    ButtonSession? session;
    try {
      final connection = await connect();
      session = connection.session;
      if (_closed || !canSend()) return;
      if (session == null) throw ToolError(connection.error);
      _drop.tick(now());
      final wanted = _wanted();
      // External App only addresses by title. A duplicate at runtime or a
      // title on the wrong page must never address some other button.
      final grouped = <String, List<ButtonOnAir>>{};
      for (final button in session.list) {
        grouped.putIfAbsent(button.title.toLowerCase(), () => []).add(button);
      }
      ButtonOnAir? find(String title, String page) {
        final matches = grouped[title.toLowerCase()];
        if (matches == null || matches.length != 1 || title.contains(RegExp(r'[\r\n|]'))) return null;
        final b = matches.single;
        return !isSetupPage(b.page) && (page.isEmpty || page.toLowerCase() == b.page.toLowerCase()) ? b : null;
      }

      final cmds = <String>[];
      final owned = Map.of(_owned);
      for (final entry in _owned.entries) {
        final button = find(entry.key, entry.value);
        if (button == null || !button.pressed || !wanted.keys.any((t) => t.toLowerCase() == entry.key.toLowerCase())) {
          if (button != null && button.pressed) cmds.add('BUTTON_RELEASE|${button.title}');
          owned.remove(entry.key);
        }
      }
      // Having the app open at a blank board must not start a look by itself.
      final playing = session.list.any((button) => button.pressed && !isSetupPage(button.page));
      final missing = <String>[];
      if (playing) {
        for (final entry in wanted.entries) {
          final button = find(entry.key, entry.value);
          if (button == null) {
            missing.add(entry.key);
          } else if (!button.pressed) {
            cmds.add('BUTTON_PRESS|${button.title}');
            owned[button.title] = button.page;
          }
        }
      }
      if (!canSend()) return;
      // Track commands before awaiting a status response. If the reply fails
      // after a press went out, the next session can still release the button.
      _owned
        ..clear()
        ..addAll(owned);
      await session.send(cmds);
      if ((playing && missing.isEmpty) || wanted.isEmpty) {
        _sent = wanted;
        error = '';
      } else {
        error = missing.isEmpty ? 'Start a look in ShowXpress.' : 'ShowXpress buttons unavailable: ${missing.join(', ')}';
        _retryAt = now() + 2;
      }
    } on Exception catch (e) {
      error = e is ToolError ? e.message : 'The ShowXpress remote did not answer.';
      _retryAt = now() + 2;
    } finally {
      await session?.close();
    }
  }

  /// Lets go of buttons it owns when leaving ShowXpress Drop mode.
  Future<void> stop() async {
    if (_closed) return;
    _drop.settings = const DropSettings();
    await _send;
    _retryAt = 0;
    await step();
    _closed = true;
  }
}
