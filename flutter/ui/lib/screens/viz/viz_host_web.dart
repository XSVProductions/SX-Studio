import 'dart:async';
import 'dart:convert';
import 'dart:js_interop';

import 'package:flutter/widgets.dart';

// In the web build the page sits in an iframe from the same engine. It posts
// JSON strings to this window; this window posts JSON strings into it.

extension type _Frame._(JSObject _) implements JSObject {
  external set src(String value);
  external _Style get style;
  external _Win? get contentWindow;
  external void setAttribute(String name, String value);
}

extension type _Style._(JSObject _) implements JSObject {
  external set border(String value);
  external set width(String value);
  external set height(String value);
  external set display(String value);
  external set pointerEvents(String value);
}

extension type _Win._(JSObject _) implements JSObject {
  external void postMessage(JSAny? message, String targetOrigin);
}

extension type _MessageEvent._(JSObject _) implements JSObject {
  external JSAny? get data;
  external JSAny? get source;
}

@JS('window.addEventListener')
external void _listen(String type, JSFunction f);

@JS('window.removeEventListener')
external void _unlisten(String type, JSFunction f);

@JS('window.location.origin')
external String get _origin;

/// Talks to the page in the iframe of a [VizHostView].
class VizHostController {
  VizHostController() {
    _listen('message', _onMessage);
  }

  final _messages = StreamController<Map<String, Object?>>.broadcast();
  _Frame? _frame;
  String _pointerEvents = 'auto';

  late final JSFunction _onMessage = ((JSObject e) {
    final ev = e as _MessageEvent;
    final frame = _frame;
    // only our own iframe, not another window or a browser extension
    if (frame == null || ev.source == null || !ev.source!.strictEquals(frame.contentWindow).toDart) return;
    final data = ev.data;
    if (data == null || !data.isA<JSString>()) return;
    try {
      final msg = jsonDecode((data as JSString).toDart);
      if (msg is Map<String, Object?> && msg['type'] is String) _messages.add(msg);
    } on FormatException {
      // not one of ours
    }
  }).toJS;

  /// What the page sends: `ready`, `perf`, `pick.fixture`, `contextLost`, `error`.
  Stream<Map<String, Object?>> get messages => _messages.stream;

  /// Sends [msg] to the page. Dropped while the page is still loading: the
  /// screen sends its state again when the page says `ready`.
  void send(Map<String, Object?> msg) {
    try {
      _frame?.contentWindow?.postMessage(jsonEncode(msg).toJS, _origin);
    } on Object {
      // the frame is gone
    }
  }

  /// Stops or restarts the page's drawing.
  void setActive(bool active) => send({'type': 'active.set', 'active': active});

  void _setPointerEnabled(bool enabled) {
    _pointerEvents = enabled ? 'auto' : 'none';
    _frame?.style.pointerEvents = _pointerEvents;
  }

  void dispose() {
    _unlisten('message', _onMessage);
    _frame = null;
    _messages.close();
  }
}

/// The page at [url] in an iframe.
class VizHostView extends StatelessWidget {
  const VizHostView({super.key, required this.url, required this.controller});

  final Uri url;
  final VizHostController controller;

  @override
  Widget build(BuildContext context) {
    // Flutter paints menus and dialogs over the iframe. Let those routes
    // receive taps throughout the area covered by the native HTML element.
    controller._setPointerEnabled(ModalRoute.isCurrentOf(context) ?? true);
    return HtmlElementView.fromTagName(
      tagName: 'iframe',
      onElementCreated: (Object el) {
        final f = el as _Frame;
        f.style
          ..border = 'none'
          ..width = '100%'
          ..height = '100%'
          ..display = 'block'
          ..pointerEvents = controller._pointerEvents;
        f.setAttribute('allow', 'fullscreen');
        f.src = url.toString();
        controller._frame = f;
      },
    );
  }
}
