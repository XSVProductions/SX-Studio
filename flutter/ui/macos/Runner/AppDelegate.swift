import AudioToolbox
import AVFoundation
import Cocoa
import CoreAudio
import CoreMIDI
import FlutterMacOS

@main
class AppDelegate: FlutterAppDelegate {
  // Held for as long as the app runs. Without it macOS naps the app about a
  // minute after its window is hidden or covered, for example with ShowXpress
  // in front: the engine then runs at background priority (five times slower,
  // measured) and its timers fire late, so phones, the Auto Show and the
  // lights lag. The old app's server was a plain background program, which
  // macOS never naps. The Mac may still go to sleep when nobody uses it.
  let awake = ProcessInfo.processInfo.beginActivity(
    options: [.userInitiatedAllowingIdleSystemSleep, .latencyCritical],
    reason: "The lights, the Auto Show and phones keep running while the window is hidden")

  // The MIDI client is made here, on the main thread, so CoreMIDI tells it
  // when a controller is plugged in or out, and before the Dart engine
  // starts, so it finds the MIDI calls (SxMidi below).
  let midiClient: OSStatus = SxMidi.publish()
  let audioAPI: Void = SxAudio.publish()

  // The app outlives its window, as the old server did (MainFlutterWindow).
  override func applicationShouldTerminateAfterLastWindowClosed(_ sender: NSApplication) -> Bool {
    return false
  }

  // Opening the app again (it is one copy only on the Mac) shows its window.
  override func applicationShouldHandleReopen(_ sender: NSApplication, hasVisibleWindows flag: Bool) -> Bool {
    if !flag, let window = mainFlutterWindow as? MainFlutterWindow {
      window.reopen()
    }
    return true
  }

  override func applicationSupportsSecureRestorableState(_ app: NSApplication) -> Bool {
    return true
  }
}

// MIDI for the APC mini and the APC40 on a Mac, through CoreMIDI. The engine
// is Dart and runs in this process. publish() puts the addresses of the
// sx_midi functions below in the SX_MIDI_API environment variable before
// Dart starts, and Dart calls them through those (sx_engine
// lib/src/player/midi_mac.dart). That needs no exported symbols, so
// stripping the app cannot break it. Windows uses winmm instead.
//
// A message from a controller comes on CoreMIDI's own thread. It goes to the
// Dart callback as plain numbers (status | d1 << 8 | d2 << 16, as winmm
// gives it), so nothing points into CoreMIDI's buffer after it returns.
typealias SxMidiCallback = @convention(c) (Int32, UInt32) -> Void

final class SxMidi {
  static let shared = SxMidi()

  private struct Port {
    var input: MIDIPortRef
    var output: MIDIPortRef
    var dest: MIDIEndpointRef
    var callback: SxMidiCallback?
  }

  private let lock = NSLock()
  private var client: MIDIClientRef = 0
  private var next: Int32 = 1
  private var ports: [Int32: Port] = [:]

  /// Starts the client and publishes the calls. Version 1, then the
  /// addresses of count, name, open, send, sysex and close.
  static func publish() -> OSStatus {
    let count: @convention(c) (Int32) -> Int32 = sxMidiCount
    let name: @convention(c) (Int32, Int32, UnsafeMutablePointer<UInt8>, Int32) -> Int32 = sxMidiName
    let open: @convention(c) (Int32, Int32, SxMidiCallback?, UnsafeMutablePointer<Int32>) -> Int32 = sxMidiOpen
    let send: @convention(c) (Int32, UInt32) -> Int32 = sxMidiSend
    let sysex: @convention(c) (Int32, UnsafePointer<UInt8>, Int32) -> Int32 = sxMidiSysex
    let close: @convention(c) (Int32) -> Void = sxMidiClose
    let addresses = [
      unsafeBitCast(count, to: UInt.self),
      unsafeBitCast(name, to: UInt.self),
      unsafeBitCast(open, to: UInt.self),
      unsafeBitCast(send, to: UInt.self),
      unsafeBitCast(sysex, to: UInt.self),
      unsafeBitCast(close, to: UInt.self),
    ]
    setenv("SX_MIDI_API", "1," + addresses.map { String($0) }.joined(separator: ","), 1)
    return shared.start()
  }

  func start() -> OSStatus {
    lock.lock()
    defer { lock.unlock() }
    if client != 0 { return noErr }
    var c: MIDIClientRef = 0
    let r = MIDIClientCreate("SX Studio" as CFString, nil, nil, &c)
    if r == noErr { client = c }
    return r
  }

  func count(input: Bool) -> Int {
    return input ? MIDIGetNumberOfSources() : MIDIGetNumberOfDestinations()
  }

  func name(input: Bool, index: Int) -> String? {
    if index < 0 || index >= count(input: input) { return nil }
    let e = input ? MIDIGetSource(index) : MIDIGetDestination(index)
    if e == 0 { return nil }
    var s: Unmanaged<CFString>?
    if MIDIObjectGetStringProperty(e, kMIDIPropertyDisplayName, &s) == noErr, let v = s {
      return v.takeRetainedValue() as String
    }
    return nil
  }

  /// A handle above 0, or 0 and why: -1 no such input, -2 no such output,
  /// else CoreMIDI's error.
  func open(source: Int, destination: Int, callback: SxMidiCallback?) -> (Int32, OSStatus) {
    var r = start()
    if r != noErr { return (0, r) }
    lock.lock()
    let h = next
    next += 1
    let c = client
    lock.unlock()
    var input: MIDIPortRef = 0
    var output: MIDIPortRef = 0
    var dest: MIDIEndpointRef = 0
    if source >= 0 {
      if source >= count(input: true) { return (0, -1) }
      let src = MIDIGetSource(source)
      if src == 0 { return (0, -1) }
      r = MIDIInputPortCreateWithProtocol(c, "SX Studio in" as CFString, ._1_0, &input) { [weak self] list, _ in
        self?.receive(h, list)
      }
      if r != noErr { return (0, r) }
      r = MIDIPortConnectSource(input, src, nil)
      if r != noErr {
        MIDIPortDispose(input)
        return (0, r)
      }
    }
    if destination >= 0 {
      if destination < count(input: false) { dest = MIDIGetDestination(destination) }
      if dest == 0 {
        if input != 0 { MIDIPortDispose(input) }
        return (0, -2)
      }
      r = MIDIOutputPortCreate(c, "SX Studio out" as CFString, &output)
      if r != noErr {
        if input != 0 { MIDIPortDispose(input) }
        return (0, r)
      }
    }
    lock.lock()
    ports[h] = Port(input: input, output: output, dest: dest, callback: callback)
    lock.unlock()
    return (h, noErr)
  }

  /// MIDI 1.0 channel messages (UMP type 2) go to the handle's callback.
  /// Clock, sysex and the rest are left out, as winmm's MIM_DATA does.
  private func receive(_ h: Int32, _ list: UnsafePointer<MIDIEventList>) {
    var msgs: [UInt32] = []
    let packets = Int(list.pointee.numPackets)
    let countAt = MemoryLayout<MIDIEventPacket>.offset(of: \MIDIEventPacket.wordCount)!
    let wordsAt = MemoryLayout<MIDIEventPacket>.offset(of: \MIDIEventPacket.words)!
    var p = UnsafeRawPointer(list) + MemoryLayout<MIDIEventList>.offset(of: \MIDIEventList.packet)!
    for _ in 0..<packets {
      let n = Int(p.loadUnaligned(fromByteOffset: countAt, as: UInt32.self))
      let words = p + wordsAt
      var i = 0
      while i < n {
        let w = words.loadUnaligned(fromByteOffset: i * 4, as: UInt32.self)
        let type = w >> 28
        if type == 0x2 {
          let status = (w >> 16) & 0xFF
          let d1 = (w >> 8) & 0x7F
          let d2 = w & 0x7F
          msgs.append(status | (d1 << 8) | (d2 << 16))
        }
        // UMP sizes in 32-bit words by message type
        switch type {
        case 0x3, 0x4, 0x8, 0x9, 0xA: i += 2
        case 0xB, 0xC: i += 3
        case 0x5, 0xD, 0xE, 0xF: i += 4
        default: i += 1
        }
      }
      p = words + n * 4
    }
    if msgs.isEmpty { return }
    // under the lock, so a closed handle never calls back
    lock.lock()
    defer { lock.unlock() }
    guard let cb = ports[h]?.callback else { return }
    for m in msgs { cb(h, m) }
  }

  func send(_ h: Int32, _ bytes: [UInt8]) -> OSStatus {
    lock.lock()
    let port = ports[h]
    lock.unlock()
    guard let port = port, port.output != 0 else { return -2 }
    let size = 1024 + bytes.count
    let raw = UnsafeMutableRawPointer.allocate(byteCount: size, alignment: 8)
    defer { raw.deallocate() }
    let list = raw.bindMemory(to: MIDIPacketList.self, capacity: 1)
    let first = MIDIPacketListInit(list)
    let added: UnsafeMutablePointer<MIDIPacket>? = bytes.withUnsafeBufferPointer { b in
      MIDIPacketListAdd(list, size, first, 0, bytes.count, b.baseAddress!)
    }
    if added == nil { return -3 }
    return MIDISend(port.output, port.dest, list)
  }

  func close(_ h: Int32) {
    lock.lock()
    let port = ports.removeValue(forKey: h)
    lock.unlock()
    guard let port = port else { return }
    if port.input != 0 { MIDIPortDispose(port.input) }
    if port.output != 0 { MIDIPortDispose(port.output) }
  }
}

/// How many MIDI inputs (input != 0) or outputs there are.
func sxMidiCount(_ input: Int32) -> Int32 {
  return Int32(SxMidi.shared.count(input: input != 0))
}

/// The name of input or output [index] as UTF-8 into [buf]. Its length in
/// bytes, or -1 when there is no such port.
func sxMidiName(_ input: Int32, _ index: Int32, _ buf: UnsafeMutablePointer<UInt8>, _ size: Int32) -> Int32 {
  guard let name = SxMidi.shared.name(input: input != 0, index: Int(index)) else { return -1 }
  let bytes = Array(name.utf8.prefix(Int(max(size, 0))))
  for (i, b) in bytes.enumerated() { buf[i] = b }
  return Int32(bytes.count)
}

/// Opens input [source] and output [destination] (-1 for none). Returns a
/// handle above 0, or 0 with the reason in [status].
func sxMidiOpen(_ source: Int32, _ destination: Int32, _ callback: SxMidiCallback?, _ status: UnsafeMutablePointer<Int32>) -> Int32 {
  let (h, r) = SxMidi.shared.open(source: Int(source), destination: Int(destination), callback: callback)
  status.pointee = r
  return h
}

/// A short message: status | d1 << 8 | d2 << 16. One data byte for program
/// change and channel pressure.
func sxMidiSend(_ h: Int32, _ msg: UInt32) -> Int32 {
  let status = UInt8(msg & 0xFF)
  var bytes = [status, UInt8((msg >> 8) & 0x7F)]
  let kind = status & 0xF0
  if kind != 0xC0 && kind != 0xD0 { bytes.append(UInt8((msg >> 16) & 0x7F)) }
  return SxMidi.shared.send(h, bytes)
}

/// A system exclusive message, F0 to F7.
func sxMidiSysex(_ h: Int32, _ data: UnsafePointer<UInt8>, _ length: Int32) -> Int32 {
  return SxMidi.shared.send(h, Array(UnsafeBufferPointer(start: data, count: Int(max(length, 0)))))
}

/// Closes [h]. Its callback is never called once this returns.
func sxMidiClose(_ h: Int32) {
  SxMidi.shared.close(h)
}

// Audio input for sx_engine's music isolate. Only discovery runs on the
// engine. No capture device or permission prompt is opened at startup.
final class SxAudio {
  static func publish() {
    let ids: @convention(c) (UnsafeMutablePointer<UInt32>?, Int32) -> Int32 = sxAudioIDs
    let name: @convention(c) (UInt32, UnsafeMutablePointer<UInt8>, Int32) -> Int32 = sxAudioName
    let access: @convention(c) (Int32) -> Int32 = sxAudioAccess
    let open: @convention(c) (UInt32, UnsafeMutablePointer<Int32>) -> UnsafeMutableRawPointer? = sxAudioOpen
    let read: @convention(c) (UnsafeMutableRawPointer, UnsafeMutablePointer<Float>, Int32) -> Int32 = sxAudioRead
    let close: @convention(c) (UnsafeMutableRawPointer) -> Void = sxAudioClose
    let addresses = [
      unsafeBitCast(ids, to: UInt.self), unsafeBitCast(name, to: UInt.self),
      unsafeBitCast(access, to: UInt.self), unsafeBitCast(open, to: UInt.self),
      unsafeBitCast(read, to: UInt.self), unsafeBitCast(close, to: UInt.self),
    ]
    setenv("SX_AUDIO_API", "1," + addresses.map { String($0) }.joined(separator: ","), 1)
  }

  private let device: AudioDeviceID
  private let rate: Double
  private let channels: Int
  private var queue: AudioQueueRef?
  private let lock = NSLock()
  private static let capacity = 65536
  private let ring = UnsafeMutablePointer<Float>.allocate(capacity: SxAudio.capacity)
  private var head = 0
  private var count = 0
  private var nextCheck: UInt64 = 0
  private var lastData = DispatchTime.now().uptimeNanoseconds

  init(_ device: AudioDeviceID, _ rate: Double, _ channels: Int) {
    self.device = device
    self.rate = rate
    self.channels = channels
  }

  deinit { ring.deallocate() }

  func start(_ uid: CFString) -> Bool {
    let bytes = UInt32(channels * MemoryLayout<Float>.size)
    var format = AudioStreamBasicDescription(
      mSampleRate: rate, mFormatID: kAudioFormatLinearPCM,
      mFormatFlags: kAudioFormatFlagIsFloat | kAudioFormatFlagIsPacked,
      mBytesPerPacket: bytes, mFramesPerPacket: 1, mBytesPerFrame: bytes,
      mChannelsPerFrame: UInt32(channels), mBitsPerChannel: 32, mReserved: 0)
    let context = Unmanaged.passUnretained(self).toOpaque()
    var created: AudioQueueRef?
    guard AudioQueueNewInput(&format, sxAudioReceive, context, nil, nil, 0, &created) == noErr,
          let q = created else { return false }
    queue = q
    var deviceUID = uid
    let status = withUnsafePointer(to: &deviceUID) {
      AudioQueueSetProperty(q, kAudioQueueProperty_CurrentDevice, $0, UInt32(MemoryLayout<CFString>.size))
    }
    guard status == noErr else { return false }
    for _ in 0..<6 {
      var buffer: AudioQueueBufferRef?
      guard AudioQueueAllocateBuffer(q, UInt32(rate / 100) * bytes, &buffer) == noErr,
            let b = buffer, AudioQueueEnqueueBuffer(q, b, 0, nil) == noErr else { return false }
    }
    guard AudioQueueStart(q, nil) == noErr else { return false }
    lastData = DispatchTime.now().uptimeNanoseconds
    return true
  }

  // The queue thread never waits for Dart. Take USB 1 and 2 (the DJ feed
  // on a DM3), or the one channel of a mono input. Keep the newest frames.
  func receive(_ buffer: AudioQueueBufferRef) {
    guard lock.try() else { return }
    defer { lock.unlock() }
    let samples = buffer.pointee.mAudioData.assumingMemoryBound(to: Float.self)
    let frames = Int(buffer.pointee.mAudioDataByteSize) / (channels * MemoryLayout<Float>.size)
    var at = (head + count) % Self.capacity
    for i in 0..<frames {
      let j = i * channels
      let sample = channels == 1 ? samples[j] : (samples[j] + samples[j + 1]) * 0.5
      ring[at] = sample.isFinite ? min(1, max(-1, sample)) : 0
      at = (at + 1) % Self.capacity
    }
    count += frames
    if count > Self.capacity {
      head = at
      count = Self.capacity
    }
  }

  // Poll the hardware on the reader's thread, even when callbacks dry up.
  func read(_ out: UnsafeMutablePointer<Float>, _ size: Int) -> Int32 {
    let now = DispatchTime.now().uptimeNanoseconds
    if now >= nextCheck {
      nextCheck = now + 200_000_000
      var alive: UInt32 = 0
      var current = 0.0
      guard audioProperty(device, kAudioDevicePropertyDeviceIsAlive, &alive), alive != 0,
            audioProperty(device, kAudioDevicePropertyNominalSampleRate, &current) else { return -1 }
      if current != rate { return -2 }
    }
    lock.lock()
    defer { lock.unlock() }
    let n = min(count, size)
    if n == 0 { return now - lastData > 2_000_000_000 ? -1 : 0 }
    lastData = now
    let first = min(n, Self.capacity - head)
    out.update(from: ring + head, count: first)
    if n > first { (out + first).update(from: ring, count: n - first) }
    head = (head + n) % Self.capacity
    count -= n
    return Int32(n)
  }

  func close() {
    if let q = queue {
      // Synchronous disposal ends callbacks before their context goes away.
      AudioQueueStop(q, true)
      AudioQueueDispose(q, true)
      queue = nil
    }
  }
}

private let audioSystem = AudioObjectID(kAudioObjectSystemObject)

private func audioAddress(_ selector: AudioObjectPropertySelector,
                          _ scope: AudioObjectPropertyScope = kAudioObjectPropertyScopeGlobal) -> AudioObjectPropertyAddress {
  return AudioObjectPropertyAddress(mSelector: selector, mScope: scope, mElement: kAudioObjectPropertyElementMain)
}

private func audioProperty<T>(_ id: AudioObjectID, _ selector: AudioObjectPropertySelector, _ value: inout T) -> Bool {
  var address = audioAddress(selector)
  var size = UInt32(MemoryLayout<T>.size)
  return withUnsafeMutablePointer(to: &value) {
    AudioObjectGetPropertyData(id, &address, 0, nil, &size, $0) == noErr
  }
}

private func audioString(_ id: AudioDeviceID, _ selector: AudioObjectPropertySelector) -> CFString? {
  var value: Unmanaged<CFString>?
  guard audioProperty(id, selector, &value) else { return nil }
  return value?.takeRetainedValue()
}

private func audioChannels(_ id: AudioDeviceID) -> Int {
  var address = audioAddress(kAudioDevicePropertyStreamConfiguration, kAudioDevicePropertyScopeInput)
  var size: UInt32 = 0
  guard AudioObjectGetPropertyDataSize(id, &address, 0, nil, &size) == noErr, size > 0 else { return 0 }
  let raw = UnsafeMutableRawPointer.allocate(byteCount: Int(size), alignment: MemoryLayout<AudioBufferList>.alignment)
  defer { raw.deallocate() }
  guard AudioObjectGetPropertyData(id, &address, 0, nil, &size, raw) == noErr else { return 0 }
  let buffers = UnsafeMutableAudioBufferListPointer(raw.assumingMemoryBound(to: AudioBufferList.self))
  return buffers.reduce(0) { $0 + Int($1.mNumberChannels) }
}

// Query the count first. Use stable device IDs, not list positions, when
// getting the names and opening a device. Output-only devices have no name here.
func sxAudioIDs(_ ids: UnsafeMutablePointer<UInt32>?, _ capacity: Int32) -> Int32 {
  var address = audioAddress(kAudioHardwarePropertyDevices)
  let stride = UInt32(MemoryLayout<AudioDeviceID>.stride)
  var size: UInt32 = 0
  guard AudioObjectGetPropertyDataSize(audioSystem, &address, 0, nil, &size) == noErr else { return 0 }
  if let ids = ids {
    size = min(size, UInt32(capacity) * stride)
    guard AudioObjectGetPropertyData(audioSystem, &address, 0, nil, &size, ids) == noErr else { return 0 }
  }
  return Int32(size / stride)
}

func sxAudioName(_ id: UInt32, _ buf: UnsafeMutablePointer<UInt8>, _ size: Int32) -> Int32 {
  guard audioChannels(id) > 0, let name = audioString(id, kAudioObjectPropertyName) else { return 0 }
  let bytes = (name as String).utf8.prefix(Int(size))
  for (i, byte) in bytes.enumerated() { buf[i] = byte }
  return Int32(bytes.count)
}

func sxAudioAccess(_ request: Int32) -> Int32 {
  switch AVCaptureDevice.authorizationStatus(for: .audio) {
  case .authorized: return 1
  case .notDetermined:
    if request != 0 { AVCaptureDevice.requestAccess(for: .audio) { _ in } }
    return 0
  default: return -1
  }
}

func sxAudioOpen(_ id: UInt32, _ fs: UnsafeMutablePointer<Int32>) -> UnsafeMutableRawPointer? {
  var device = id
  if device == 0 && !audioProperty(audioSystem, kAudioHardwarePropertyDefaultInputDevice, &device) { return nil }
  var rate = 0.0
  let channels = audioChannels(device)
  guard channels > 0, let uid = audioString(device, kAudioDevicePropertyDeviceUID),
        audioProperty(device, kAudioDevicePropertyNominalSampleRate, &rate),
        rate >= 100, rate <= Double(Int32.max),
        rate / 100 * Double(channels) * 4 <= Double(UInt32.max) else { return nil }
  let input = SxAudio(device, rate, channels)
  guard input.start(uid) else {
    input.close()
    return nil
  }
  fs.pointee = Int32(rate.rounded())
  return Unmanaged.passRetained(input).toOpaque()
}

private func sxAudioReceive(_ context: UnsafeMutableRawPointer?, _ queue: AudioQueueRef, _ buffer: AudioQueueBufferRef,
                            _ time: UnsafePointer<AudioTimeStamp>, _ packets: UInt32, _ descriptions: UnsafePointer<AudioStreamPacketDescription>?) {
  guard let context = context else { return }
  Unmanaged<SxAudio>.fromOpaque(context).takeUnretainedValue().receive(buffer)
  AudioQueueEnqueueBuffer(queue, buffer, 0, nil)
}

func sxAudioRead(_ handle: UnsafeMutableRawPointer, _ out: UnsafeMutablePointer<Float>, _ size: Int32) -> Int32 {
  return Unmanaged<SxAudio>.fromOpaque(handle).takeUnretainedValue().read(out, Int(size))
}

func sxAudioClose(_ handle: UnsafeMutableRawPointer) {
  let input = Unmanaged<SxAudio>.fromOpaque(handle).takeRetainedValue()
  input.close()
}
