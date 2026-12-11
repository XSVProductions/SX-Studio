import '../rig/control_help.dart';

const editLayoutTip = ControlTip('Edit layout', 'Move, resize, hide or add sections and buttons. The phone and desktop can have separate layouts.');
const show3dTip = ControlTip('Show 3D', 'Show or hide the live 3D view of the rig on the player page.');
const dock3dTip = ControlTip('Dock 3D', 'Close the separate 3D window and bring the view back into the player.');
const autoShowTip = ControlTip('Auto Show', 'Cycles through your saved looks every few bars. Set it up and start it from the Auto Show tab.');
const showKeysTip = ControlTip('Show keys', 'A letter or number in brackets is a keyboard shortcut for that button while the player runs.');
const blackoutTip = ControlTip('Blackout', 'Darkens the lights while scenes keep running. Press again to show the current look.');
const releaseAllTip = ControlTip('Release all', 'Turns off every playing show button and clears the active cue, preset and drop layers.');
const tapTempoTip = ControlTip('Tap tempo', 'Tap a few times in time with the music to set the tempo.');
const beatOneTip = ControlTip('Beat 1 now', 'Press on the first beat of a bar to restart beat-timed chases from their first step.');
const speedFadersTip = ControlTip('Speed faders', 'Change how fast the scenes or chases assigned to each fader play. The middle is normal speed.');
const masterFaderTip = ControlTip('Master dimmer', 'Turns down the brightness of the lights assigned to this fader.');
const handOverTip = ControlTip(
  'Hand over to ShowXpress',
  'Stops the player and opens ShowXpress now. ShowXpress carries on with the matching buttons or the Auto Show.',
);
const handLaterTip = ControlTip('Hand over later', 'Schedule the switch to ShowXpress after a delay or at a time you pick.');
const handAtTip = ControlTip('Hands over at', 'Shows when the switch to ShowXpress is scheduled. Cancel clears the schedule.');
const reopenTip = ControlTip(
  'Open ShowXpress again when I stop',
  'Opens ShowXpress after stopping the player. Use Hand over to carry the playing look across.',
);
const startWithSxTip = ControlTip('Start the player', 'If ShowXpress is open, asks to close it and tries to carry over the playing buttons or Auto Show.');
const nightRailTip = ControlTip('Run the night', 'Organizes the event into moments. Tap Next or pick a moment to run its setup.');
const playerAboutTip = ControlTip(
  'What the player does',
  "Plays your show's scenes and movements straight to the DMX interface. Tap a button to start it, tap again to stop. "
      "On a MOVEMENTS page one replaces the other. A movement only moves what it's set to (usually pan/tilt), so tap a colour scene as well. "
      'The APC mini, keyboard, tempo and Auto Show all work while it plays.',
);
const atGigStudioTip = ControlTip(
  'At a gig',
  "If a USB DMX interface is unplugged, the player waits and resumes when it's plugged back in. The laptop stays awake while the player runs.",
);
const atGigSxTip = ControlTip(
  'At a gig',
  'Hand over to ShowXpress stops the player and opens ShowXpress straight away, and ShowXpress carries on with what was playing '
      '(starting the player does the same the other way round). If the DMX interface gets unplugged the player waits and carries on '
      "when it's plugged back in. If the player itself stops, SX Studio starts it again. If someone opens ShowXpress, the player hands over to it. "
      "The laptop doesn't sleep while the player runs.",
);
const editButtonTip = ControlTip('Edit a button', 'Hold a button (or right-click it) to open its scene or movement in the editor.');
