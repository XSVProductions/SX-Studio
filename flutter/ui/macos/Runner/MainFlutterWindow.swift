import Cocoa
import CoreGraphics
import FlutterMacOS

class MainFlutterWindow: NSWindow, NSWindowDelegate {
  /// "sx/window": tells Dart the window was closed or opened again (main.dart).
  var channel: FlutterMethodChannel?
  private var aim: FlutterMethodChannel?
  private var drag: Int?
  private var reconnectPending = false

  override func awakeFromNib() {
    let flutterViewController = FlutterViewController()
    let windowFrame = self.frame
    self.contentViewController = flutterViewController
    self.setFrame(windowFrame, display: true)

    RegisterGeneratedPlugins(registry: flutterViewController)
    channel = FlutterMethodChannel(name: "sx/window", binaryMessenger: flutterViewController.engine.binaryMessenger)
    // show: Cmd+Q with the window closed while the lights play brings it up to ask (main.dart)
    channel?.setMethodCallHandler { [weak self] call, result in
      if call.method == "show" {
        self?.reopen()
        result(true)
      } else {
        result(FlutterMethodNotImplemented)
      }
    }
    aim = FlutterMethodChannel(name: "sx/aim", binaryMessenger: flutterViewController.engine.binaryMessenger)
    aim?.setMethodCallHandler { [weak self] call, result in
      guard let window = self, let id = call.arguments as? Int else {
        result(false)
        return
      }
      switch call.method {
      case "lock":
        result(window.lockAim(id))
      case "unlock":
        if window.drag == id { window.releaseAim(notify: false) }
        result(nil)
      default:
        result(FlutterMethodNotImplemented)
      }
    }
    let center = NotificationCenter.default
    center.addObserver(self, selector: #selector(endAim(_:)), name: NSApplication.willResignActiveNotification, object: nil)
    center.addObserver(self, selector: #selector(retryCursor(_:)), name: NSApplication.didBecomeActiveNotification, object: nil)
    center.addObserver(self, selector: #selector(endAim(_:)), name: NSApplication.willTerminateNotification, object: nil)
    self.delegate = self

    super.awakeFromNib()
  }

  // AppKit owns the lock on the main thread. A quick click can finish
  // before Dart's request arrives, so check the button and focus again.
  private func lockAim(_ id: Int) -> Bool {
    releaseAim()
    guard isKeyWindow, NSApp.isActive, NSEvent.pressedMouseButtons & 1 != 0,
          CGAssociateMouseAndMouseCursorPosition(0) == .success else { return false }
    drag = id
    reconnectPending = false
    NSCursor.hide()
    return true
  }

  private func releaseAim(notify: Bool = true) {
    guard let id = drag else { return }
    drag = nil
    reconnectPending = CGAssociateMouseAndMouseCursorPosition(1) != .success
    NSCursor.unhide()
    if notify { aim?.invokeMethod("lost", arguments: id) }
  }

  @objc private func endAim(_ note: Notification) { releaseAim() }

  // Core Graphics can refuse a request after the app has lost focus.
  // Retry just the association, never a second unhide.
  @objc private func retryCursor(_ note: Notification) {
    if reconnectPending { reconnectPending = CGAssociateMouseAndMouseCursorPosition(1) != .success }
  }

  func windowDidResignKey(_ notification: Notification) { releaseAim() }
  func windowWillClose(_ notification: Notification) { releaseAim() }

  override func sendEvent(_ event: NSEvent) {
    if let id = drag {
      if event.type == .leftMouseDragged {
        // Flutter sees a fixed location. Send the relative movement once,
        // in points, with the modifiers that were down for this event.
        let flags = event.modifierFlags
        let move: [Any] = [id, Double(event.deltaX), Double(event.deltaY), flags.contains(.shift), flags.contains(.control)]
        aim?.invokeMethod("move", arguments: move)
        return
      }
      if event.type == .leftMouseUp || event.type == .leftMouseDown { releaseAim() }
    }
    super.sendEvent(event)
  }

  /// Closing the window only hides it, as closing the old app's browser window
  /// left its server running: the lights, the player, the Auto Show and the
  /// phones carry on, and the app quits by itself later (lifetime.dart).
  func windowShouldClose(_ sender: NSWindow) -> Bool {
    releaseAim()
    orderOut(nil)
    channel?.invokeMethod("closed", arguments: nil)
    return false
  }

  /// Opened again from the Dock or Finder: show the window.
  func reopen() {
    makeKeyAndOrderFront(nil)
    NSApp.activate(ignoringOtherApps: true)
    channel?.invokeMethod("opened", arguments: nil)
  }
}
