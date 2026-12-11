import 'dart:async';
import 'dart:ui' show AppExitResponse, PointerDeviceKind;

import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:flutter/scheduler.dart';
import 'package:flutter/services.dart';
import 'package:sx_api/sx_api.dart';

import 'app_state.dart';
import 'boot/boot.dart';
import 'boot/desktop_window.dart';
import 'quit_guard.dart';
import 'shell.dart';
import 'theme.dart';

Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();
  // In a browser `?theme=light` picks the theme for this visit, for screenshots.
  final asked = ThemeMode.values.asNameMap()[Uri.base.queryParameters['theme']];
  final SxClient client;
  try {
    client = await boot();
  } on BootFailure catch (e) {
    runApp(_BootFailed(e.message));
    return;
  }
  runApp(SxStudio(client: client, themeMode: asked ?? await loadThemeMode(), desktop: !kIsWeb));
}

/// Why the app couldn't start, in place of the app.
class _BootFailed extends StatelessWidget {
  const _BootFailed(this.message);

  final String message;

  @override
  Widget build(BuildContext context) => MaterialApp(
    title: 'SX Studio',
    debugShowCheckedModeBanner: false,
    theme: sxTheme(),
    home: Scaffold(
      body: Center(
        child: Padding(
          padding: const EdgeInsets.all(24),
          child: Text(message, style: TextStyle(color: Sx.text, fontSize: 14)),
        ),
      ),
    ),
  );
}

class SxStudio extends StatefulWidget {
  const SxStudio({super.key, required this.client, this.themeMode = ThemeMode.dark, this.desktop = false});

  final SxClient client;
  final ThemeMode themeMode;

  /// The laptop app, with a native window that closes and opens again
  /// ([windowChannel]). False in a browser and in tests.
  final bool desktop;

  @override
  State<SxStudio> createState() => _SxStudioState();
}

class _SxStudioState extends State<SxStudio> with WidgetsBindingObserver {
  /// The page's state. Null while the window is closed: the old page was
  /// gone then, so nothing polls the engine and its idle rule can run.
  AppState? _page;
  late ThemeMode _themeMode = widget.themeMode;

  /// Quitting the app (not closing its window, see [_closed]) stops the
  /// lights the engine is driving first. While the SX Player or the Auto Show
  /// runs it asks first ([_mayQuit]).
  late final _exit = AppLifecycleListener(
    onExitRequested: () async {
      if (!await _mayQuit()) return AppExitResponse.cancel;
      await shutdown();
      return AppExitResponse.exit;
    },
  );

  /// The open window's navigator, for asking before quitting.
  final _nav = GlobalKey<NavigatorState>();
  var _asking = false;

  /// True to quit. While the SX Player or the Auto Show runs, shows the window
  /// (Cmd+Q works with it closed on a Mac) and asks, as quitting would stop
  /// them. Quits as before when the engine doesn't answer or no window comes up.
  Future<bool> _mayQuit() async {
    if (!widget.desktop) return true;
    if (_asking) return false;
    _asking = true;
    try {
      final what = await quitStops(widget.client);
      if (what == null) return true;
      if (_page == null) {
        try {
          await windowChannel.invokeMethod<void>('show');
        } on MissingPluginException {
          // a runner without it: nothing to ask in
        } on PlatformException {
          // the same
        }
      }
      // the page comes back on the runner's `opened`, a frame or two later
      for (var i = 0; i < 40 && _nav.currentState?.overlay == null; i++) {
        await Future<void>.delayed(const Duration(milliseconds: 50));
      }
      final context = _nav.currentState?.overlay?.context;
      if (context == null || !context.mounted) return true;
      return await askQuit(context, what);
    } finally {
      _asking = false;
    }
  }

  @override
  void initState() {
    super.initState();
    _exit; // a late field starts listening only once it is read
    WidgetsBinding.instance.addObserver(this);
    // In a browser `?tab=speed` opens straight on a tab.
    _open(Uri.base.queryParameters['tab'] ?? 'home');
    if (widget.desktop) windowChannel.setMethodCallHandler(_onWindow);
  }

  @override
  void dispose() {
    if (widget.desktop) windowChannel.setMethodCallHandler(null);
    _exit.dispose();
    WidgetsBinding.instance.removeObserver(this);
    _page?.dispose();
    super.dispose();
  }

  void _open(String tab) {
    final page = _page = AppState(widget.client, tab: tab, themeMode: _themeMode)..addListener(_applyTheme);
    _themeMode = page.themeMode;
    Sx.use(light: _isLight(page.themeMode));
  }

  Future<Object?> _onWindow(MethodCall call) async {
    switch (call.method) {
      case 'closed':
        await _closed();
      case 'opened':
        if (_page == null) setState(() => _open('home'));
    }
    return null;
  }

  /// The window was closed (the runner hid it). Like the old page going
  /// away: live output this window started stops (the old `beforeunload`),
  /// the screens go, and their polling with them. The engine carries on.
  Future<void> _closed() async {
    final page = _page;
    if (page == null) return;
    if (LiveWatch.mine) {
      try {
        await widget.client.liveStop();
      } on ApiException {
        // the engine's own timeout puts the lights out
      }
    }
    if (!mounted) return;
    setState(() => _page = null);
    // a hidden window draws no frames by itself
    SchedulerBinding.instance.scheduleForcedFrame();
    await SchedulerBinding.instance.endOfFrame.timeout(const Duration(seconds: 1), onTimeout: () {});
    page.dispose();
  }

  @override
  void didChangePlatformBrightness() => _applyTheme();

  bool _isLight(ThemeMode mode) => switch (mode) {
    ThemeMode.light => true,
    ThemeMode.dark => false,
    ThemeMode.system => WidgetsBinding.instance.platformDispatcher.platformBrightness == Brightness.light,
  };

  /// Points [Sx] at the dark or the light colors. Widgets read those colors
  /// as plain getters, so nothing depends on them and a normal rebuild would
  /// skip most of the tree. This marks every widget to rebuild and repaint
  /// instead, which keeps each screen's state and its unsaved edits.
  void _applyTheme() {
    final page = _page;
    if (page == null) return;
    _themeMode = page.themeMode;
    final light = _isLight(page.themeMode);
    if (light == Sx.isLight) return;
    Sx.use(light: light);
    if (!mounted) return;
    void visit(Element e) {
      e.markNeedsBuild();
      e.renderObject?.markNeedsPaint();
      e.visitChildren(visit);
    }

    setState(() {});
    context.visitChildElements(visit);
  }

  @override
  Widget build(BuildContext context) {
    final page = _page;
    if (page == null) return const SizedBox.shrink();
    return AppScope(
      // a new page each time the window opens again, as the old one was
      key: ObjectKey(page),
      state: page,
      // a finger on the screen makes every button roomier, a mouse makes them small again
      child: Listener(
        behavior: HitTestBehavior.translucent,
        onPointerDown: (e) => _input(e.kind),
        onPointerHover: (e) => _input(e.kind),
        child: MaterialApp(
          navigatorKey: _nav,
          title: 'SX Studio',
          debugShowCheckedModeBanner: false,
          theme: sxTheme(touch: _touch),
          builder: (context, child) => ValueListenableBuilder(
            valueListenable: page.showTooltips,
            builder: (context, show, child) => TooltipVisibility(visible: show, child: child!),
            child: child,
          ),
          home: const Shell(),
        ),
      ),
    );
  }

  /// The laptop's touch screen is in use: the last pointer was a finger or a pen.
  var _touch = false;

  void _input(PointerDeviceKind kind) {
    final touch = switch (kind) {
      PointerDeviceKind.touch || PointerDeviceKind.stylus || PointerDeviceKind.invertedStylus => true,
      PointerDeviceKind.mouse || PointerDeviceKind.trackpad => false,
      _ => _touch,
    };
    if (touch != _touch) setState(() => _touch = touch);
  }
}
