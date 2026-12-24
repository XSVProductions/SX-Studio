import 'dart:async';
import 'dart:ffi';
import 'dart:ui' show AppExitResponse;

import 'package:flutter/foundation.dart';
import 'package:flutter/gestures.dart';
import 'package:flutter/services.dart';
import 'package:flutter/widgets.dart';

import 'pointer_lock.dart';

PointerLock createPointerLock(LockedMove onMove, void Function() onLost) => switch (defaultTargetPlatform) {
  TargetPlatform.windows => WarpLock(_Win32.cursor, _Win32.setCursor),
  TargetPlatform.macOS => MacPointerLock(onMove, onLost),
  _ => const NoPointerLock(),
};

/// The Mac window handles the cursor on the AppKit thread, including
/// restoring it if the window closes before Dart sees the button go up.
class MacPointerLock with WidgetsBindingObserver implements PointerLock {
  MacPointerLock(this.onMove, this.onLost);

  static const _channel = MethodChannel('sx/aim');
  static int _next = 0;
  final LockedMove onMove;
  final VoidCallback onLost;
  int? _drag;
  bool _locked = false;

  @override
  void start(PointerDownEvent e) {
    if (e.kind != PointerDeviceKind.mouse || e.buttons != kPrimaryMouseButton) return;
    stop();
    final id = ++_next;
    _drag = id;
    WidgetsBinding.instance.addObserver(this);
    _channel.setMethodCallHandler(_event);
    unawaited(_lock(id));
  }

  Future<void> _lock(int id) async {
    try {
      final locked = await _channel.invokeMethod<bool>('lock', id);
      if (_drag == id) _locked = locked == true;
    } on MissingPluginException {
      // A runner without this channel still has ordinary drags.
    } on PlatformException {
      // Keep using the pad's own deltas.
    }
  }

  Future<void> _event(MethodCall call) async {
    if (call.method == 'lost' && call.arguments == _drag) {
      _lost();
    } else if (call.method == 'move') {
      final args = call.arguments as List;
      if (args[0] == _drag) onMove(args[1] as double, args[2] as double, shift: args[3] as bool, ctrl: args[4] as bool);
    }
  }

  @override
  Offset delta(PointerMoveEvent e) => _locked ? Offset.zero : e.delta;

  @override
  void didChangeAppLifecycleState(AppLifecycleState state) {
    if (state != AppLifecycleState.resumed) _lost();
  }

  @override
  Future<AppExitResponse> didRequestAppExit() async {
    _lost();
    return AppExitResponse.exit;
  }

  void _lost() {
    if (_drag == null) return;
    stop();
    onLost();
  }

  @override
  void stop() {
    final id = _drag;
    if (id == null) return;
    _drag = null;
    _locked = false;
    WidgetsBinding.instance.removeObserver(this);
    _channel.setMethodCallHandler(null);
    // Queue the release even if the lock reply has not arrived yet.
    _channel.invokeMethod<void>('unlock', id).ignore();
  }
}

/// Holds the cursor where the drag started: each move is measured from there,
/// then the cursor goes back. The pad hides the cursor while dragging. The
/// move Windows reports for the jump back lands on the start, so it counts
/// as nothing. Stands in for the browser's pointer lock on the laptop.
class WarpLock implements PointerLock {
  /// A lock that reads the cursor with [getCursor] and puts it back with
  /// [setCursor], both in screen pixels.
  WarpLock(this.getCursor, this.setCursor);

  final ({int x, int y})? Function() getCursor;
  final void Function(int x, int y) setCursor;

  Offset? _at;
  ({int x, int y})? _screen;

  @override
  void start(PointerDownEvent e) {
    if (e.kind != PointerDeviceKind.mouse) return;
    _screen = getCursor();
    _at = _screen == null ? null : e.position;
  }

  @override
  Offset delta(PointerMoveEvent e) {
    final at = _at, s = _screen;
    if (at == null || s == null) return e.delta;
    final d = e.position - at;
    if (d != Offset.zero) setCursor(s.x, s.y);
    return d;
  }

  @override
  void stop() {
    _at = null;
    _screen = null;
  }
}

final class _Point extends Struct {
  @Int32()
  external int x;

  @Int32()
  external int y;
}

/// `GetCursorPos` and `SetCursorPos` from user32.
abstract final class _Win32 {
  static final _user32 = DynamicLibrary.open('user32.dll');
  static final _kernel32 = DynamicLibrary.open('kernel32.dll');
  static final _get = _user32.lookupFunction<Int32 Function(Pointer<_Point>), int Function(Pointer<_Point>)>('GetCursorPos');
  static final _set = _user32.lookupFunction<Int32 Function(Int32, Int32), int Function(int, int)>('SetCursorPos');

  /// One POINT, kept for the life of the app.
  static final Pointer<_Point> _pt = () {
    final heap = _kernel32.lookupFunction<IntPtr Function(), int Function()>('GetProcessHeap')();
    final alloc = _kernel32.lookupFunction<Pointer<Void> Function(IntPtr, Uint32, IntPtr), Pointer<Void> Function(int, int, int)>('HeapAlloc');
    return alloc(heap, 8, sizeOf<_Point>()).cast<_Point>();
  }();

  static ({int x, int y})? cursor() {
    try {
      if (_pt == nullptr || _get(_pt) == 0) return null;
      return (x: _pt.ref.x, y: _pt.ref.y);
    } on Object {
      return null;
    }
  }

  static void setCursor(int x, int y) {
    try {
      _set(x, y);
    } on Object {
      // the cursor just moves on
    }
  }
}
