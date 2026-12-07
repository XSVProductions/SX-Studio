/// The SX Player's MIDI controller (the APC mini, or whatever MIDI device
/// ShowXpress uses): winmm on Windows (`WinMidi`), CoreMIDI on a Mac
/// (`MacMidi`). Notes and fader moves arrive through the callback given when
/// it is opened.
abstract interface class PlayerMidi {
  /// The input's name, '' when none is open.
  String get name;

  /// What went wrong with the input, '' when nothing did.
  String get why;

  /// A short message (status | d1 << 8 | d2 << 16) to the pads.
  void send(int msg);

  void close();
}
