import 'dart:async';
import 'dart:collection';
import 'dart:convert';

import 'package:flutter/foundation.dart';
import 'package:flutter/widgets.dart';
import 'package:webview_flutter/webview_flutter.dart' as wk;
import 'package:webview_flutter_windows/webview_flutter_windows.dart' as win;

import '../../widgets/sx_widgets.dart';

/// Exchanges control and status messages with one desktop visualiser view.
class VizHostController {
  final _messages = StreamController<Map<String, Object?>>.broadcast();
  final _pending = Queue<String>();
  _VizHostSession? _session;
  bool _active = true;
  bool _disposed = false;

  /// Renderer status and input messages, including host errors.
  Stream<Map<String, Object?>> get messages => _messages.stream;

  /// Sends a JSON message once the renderer is ready and active.
  void send(Map<String, Object?> msg) {
    if (_disposed) return;
    _pending.add(jsonEncode(msg));
    _flush();
  }

  /// Pauses or resumes rendering, including native suspension on Windows.
  void setActive(bool active) {
    if (_disposed) return;
    _active = active;
    _session?.setActive(active);
    _flush();
  }

  void _flush() {
    final session = _session;
    if (!_active || session == null || !session.ready) return;
    while (_pending.isNotEmpty) {
      session.send(_pending.removeFirst());
    }
  }

  /// Releases the bridge. The widget owns disposal of the native view.
  void dispose() {
    if (_disposed) return;
    _disposed = true;
    _session?.setActive(false);
    _session = null;
    _pending.clear();
    unawaited(_messages.close());
  }
}

/// Hosts the local visualiser using a Windows texture or macOS WKWebView.
class VizHostView extends StatefulWidget {
  const VizHostView({super.key, required this.url, required this.controller});

  final Uri url;
  final VizHostController controller;

  @override
  State<VizHostView> createState() => _VizHostViewState();
}

class _VizHostViewState extends State<VizHostView> {
  late _VizHostSession _session;

  @override
  void initState() {
    super.initState();
    _open();
  }

  @override
  void didUpdateWidget(VizHostView oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (oldWidget.url != widget.url || oldWidget.controller != widget.controller) {
      _session.close();
      _open();
    }
  }

  void _open() {
    _session = _VizHostSession(widget.url, widget.controller, () {
      if (mounted) setState(() {});
    });
    unawaited(_session.open());
  }

  @override
  void dispose() {
    _session.close();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    if (_session.error case final message?) return Center(child: ErrorBox(message));
    if (_session.view case final view?) return view;
    return const Center(child: Text('Opening the 3D view...'));
  }
}

class _VizHostSession {
  _VizHostSession(this.url, this.bridge, this.changed);

  final Uri url;
  final VizHostController bridge;
  final VoidCallback changed;
  final _subscriptions = <StreamSubscription<Object?>>[];
  Widget? view;
  String? error;
  win.WebviewController? _windows;
  wk.WebViewController? _mac;
  Future<void> _operations = Future.value();
  Timer? _timeout;
  bool _ownsWindowsPage = false;
  bool _pageReady = false;
  bool? _sentActivity;
  bool _closed = false;

  bool get ready => _pageReady && !_closed && error == null;

  Future<void> open() async {
    bridge._session = this;
    _timeout = Timer(const Duration(seconds: 15), () => _fail('The 3D view did not start. Try opening it in a separate window.'));
    try {
      if (!const {'http', 'https'}.contains(url.scheme) || url.host.isEmpty) {
        _fail('The 3D view URL is invalid.');
        return;
      }
      switch (defaultTargetPlatform) {
        case TargetPlatform.windows:
          await _openWindows();
        case TargetPlatform.macOS:
          await _openMac();
        default:
          _fail('The desktop 3D view requires Windows or macOS.');
      }
    } on Object {
      _fail('Could not open the 3D view. Try opening it in a separate window.');
    }
  }

  Future<void> _openWindows() async {
    if (await win.WebviewController.getWebViewVersion() == null) {
      _fail('The Microsoft Edge WebView2 Runtime is required for the 3D view.');
      return;
    }
    if (_closed) return;
    final controller = _windows = win.WebviewController();
    await controller.initialize();
    if (_closed) return;
    _subscriptions.addAll([
      controller.url.listen((next) {
        _ownsWindowsPage = _isPage(next);
        if (!_ownsWindowsPage && next != 'about:blank') _fail('The 3D view tried to leave its page.');
      }),
      controller.onLoadError.listen((_) => _fail('Could not load the 3D view. Try opening it in a separate window.')),
      controller.webMessage.listen((Object? message) {
        if (_ownsWindowsPage) {
          _receive(message);
        } else if (message is String) {
          unawaited(_receiveBeforeWindowsUrl(controller, message));
        }
      }, onError: (Object _) {}),
    ]);
    await controller.setPopupWindowPolicy(win.WebviewPopupWindowPolicy.deny);
    await controller.setDefaultContextMenusEnabled(false);
    await controller.setZoomControlEnabled(false);
    if (_closed) return;
    _show(win.Webview(controller, key: ObjectKey(controller)));
    await controller.loadUrl(url.toString());
  }

  Future<void> _receiveBeforeWindowsUrl(win.WebviewController controller, String message) async {
    // Navigation and bridge events can reach Dart in either order.
    if (_closed) return;
    try {
      final Object? current = await controller.executeScript('window.location.href');
      if (current is String && _isPage(current)) _receive(message);
    } on Exception {
      // A navigation or disposal can invalidate the document in flight.
    }
  }

  Future<void> _openMac() async {
    final controller = _mac = wk.WebViewController();
    await controller.setJavaScriptMode(wk.JavaScriptMode.unrestricted);
    if (_closed) return;
    await controller.setNavigationDelegate(
      wk.NavigationDelegate(
        onNavigationRequest: (request) => request.isMainFrame && _isPage(request.url) ? wk.NavigationDecision.navigate : wk.NavigationDecision.prevent,
        onWebResourceError: (failure) {
          if (failure.isForMainFrame != false) _fail('Could not load the 3D view. Try opening it in a separate window.');
        },
      ),
    );
    if (_closed) return;
    await controller.addJavaScriptChannel('sx', onMessageReceived: (message) => _receive(message.message));
    if (_closed) {
      await controller.removeJavaScriptChannel('sx');
      return;
    }
    _show(wk.WebViewWidget(controller: controller, key: ObjectKey(controller)));
    await controller.loadRequest(url);
  }

  bool _isPage(String value) {
    final next = Uri.tryParse(value);
    return next != null && next.scheme == url.scheme && next.host == url.host && next.port == url.port && next.path == url.path;
  }

  void _show(Widget widget) {
    view = widget;
    changed();
  }

  void _receive(Object? value) {
    if (_closed || error != null || value is! String) return;
    final Object? decoded;
    try {
      decoded = jsonDecode(value);
    } on FormatException {
      return;
    }
    if (decoded is! Map<String, Object?> || decoded['type'] is! String) return;
    if (decoded['type'] == 'ready' && !_pageReady) {
      _timeout?.cancel();
      _pageReady = true;
      setActive(!bridge._disposed && bridge._active);
      bridge._flush();
    }
    if (!bridge._disposed) bridge._messages.add(decoded);
  }

  void _fail(String message) {
    if (_closed || error != null) return;
    error = message;
    _timeout?.cancel();
    if (!bridge._disposed) bridge._messages.add({'type': 'error', 'message': message});
    changed();
    close();
  }

  void _enqueue(Future<void> Function() operation) {
    _operations = _operations.then((_) async {
      if (!ready) return;
      try {
        await operation();
      } on Object {
        _fail('The 3D view stopped responding. Try opening it in a separate window.');
      }
    });
  }

  void send(String json) => _enqueue(() => _execute(json));

  void setActive(bool active) {
    if (!ready) return;
    _enqueue(() async {
      if (_sentActivity == active) return;
      final windows = _windows;
      if (active && _sentActivity == false && windows != null) await _nativeActivity(windows, true);
      if (!ready) return;
      await _execute(jsonEncode({'type': 'active.set', 'active': active}));
      _sentActivity = active;
      if (!active && ready && windows != null) await _nativeActivity(windows, false);
    });
  }

  Future<void> _nativeActivity(win.WebviewController controller, bool active) async {
    try {
      if (active) {
        await controller.resume();
      } else {
        if (controller.hasNativeFocus) await win.WebviewController.releaseFocus();
        await controller.suspend();
      }
    } on Exception catch (error) {
      debugPrint('Visualiser native visibility could not be updated: ${error.runtimeType}');
    }
  }

  Future<void> _execute(String json) async {
    final script = 'window.sxViz.receive(${jsonEncode(json)});';
    if (_windows case final controller?) {
      await controller.executeScript(script);
    } else {
      await _mac?.runJavaScript(script);
    }
  }

  void close() {
    if (_closed) return;
    _closed = true;
    _timeout?.cancel();
    if (identical(bridge._session, this)) bridge._session = null;
    for (final subscription in _subscriptions) {
      unawaited(subscription.cancel());
    }
    if (_windows case final controller?) unawaited(controller.dispose());
    if (_mac case final controller?) unawaited(_removeMacChannel(controller));
  }

  Future<void> _removeMacChannel(wk.WebViewController controller) async {
    try {
      await controller.removeJavaScriptChannel('sx');
    } on Exception {
      // The platform view may already have released the controller.
    }
  }
}
