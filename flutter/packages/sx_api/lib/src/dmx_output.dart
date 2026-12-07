import 'client.dart';
import 'json.dart';

/// Which interface SX Studio itself sends DMX through, when the SX Player,
/// Live Aim or a preview drives the lights. ShowXpress is not affected.
/// Kept in SX Studio's own settings (`dmx_output.json`). New in the Flutter
/// app: the PowerShell app always used the Chauvet box.
enum DmxOutputKind {
  /// The Chauvet box, through the driver in the ShowXpress install (as before).
  chauvet('chauvet', 'Chauvet box (ShowXpress driver)'),

  /// An Enttec DMX USB Pro, or a box that speaks its protocol.
  enttec('enttec', 'Enttec DMX USB Pro'),

  /// Art-Net on the network, to a node or Art-Net lights.
  artnet('artnet', 'Art-Net'),

  /// sACN (E1.31) on the network, to a node or sACN lights. New in SX Studio.
  sacn('sacn', 'sACN (E1.31)'),

  /// The Chauvet box and Art-Net together.
  chauvetArtnet('chauvet+artnet', 'Chauvet box and Art-Net'),

  /// The Chauvet box and sACN together.
  chauvetSacn('chauvet+sacn', 'Chauvet box and sACN'),

  /// An Enttec Pro and Art-Net together.
  enttecArtnet('enttec+artnet', 'Enttec Pro and Art-Net'),

  /// An Enttec Pro and sACN together.
  enttecSacn('enttec+sacn', 'Enttec Pro and sACN');

  const DmxOutputKind(this.id, this.label);

  /// The name in the settings file.
  final String id;

  /// What the Settings card shows.
  final String label;

  /// True when this choice sends through the Chauvet box.
  bool get usesChauvet => this == DmxOutputKind.chauvet || this == DmxOutputKind.chauvetArtnet || this == DmxOutputKind.chauvetSacn;

  /// True when this choice sends through an Enttec Pro.
  bool get usesEnttec => this == DmxOutputKind.enttec || this == DmxOutputKind.enttecArtnet || this == DmxOutputKind.enttecSacn;

  /// True when this choice sends Art-Net.
  bool get usesArtnet => this == DmxOutputKind.artnet || this == DmxOutputKind.chauvetArtnet || this == DmxOutputKind.enttecArtnet;

  /// True when this choice sends sACN.
  bool get usesSacn => this == DmxOutputKind.sacn || this == DmxOutputKind.chauvetSacn || this == DmxOutputKind.enttecSacn;

  static DmxOutputKind byId(String id) => DmxOutputKind.values.firstWhere((k) => k.id == id, orElse: () => DmxOutputKind.chauvet);
}

/// One IPv4 network interface on the laptop, for Art-Net / sACN adapter selection.
class NetworkAdapter {
  const NetworkAdapter({required this.name, required this.address, this.netmask = ''});

  factory NetworkAdapter.fromJson(Json j) => NetworkAdapter(name: j.str('name').trim(), address: j.str('address').trim(), netmask: j.str('netmask').trim());

  final String name;
  final String address;
  final String netmask;

  String get label => name.isEmpty ? address : '$name ($address)';

  Json toJson() => {'name': name, 'address': address, if (netmask.isNotEmpty) 'netmask': netmask};

  @override
  bool operator ==(Object other) => other is NetworkAdapter && name == other.name && address == other.address && netmask == other.netmask;

  @override
  int get hashCode => Object.hash(name, address, netmask);
}

class DmxOutputSettings {
  const DmxOutputSettings({
    this.kind = DmxOutputKind.chauvet,
    this.enttecPort = '',
    this.artnetHost = '',
    this.artnetFirst = 0,
    this.artnetCount = 1,
    this.sacnHost = '',
    this.sacnFirst = 1,
    this.sacnCount = 1,
    this.netInterface = '',
  });

  factory DmxOutputSettings.fromJson(Json j) => DmxOutputSettings(
    kind: DmxOutputKind.byId(j.str('kind')),
    enttecPort: j.str('enttecPort').trim(),
    artnetHost: j.str('artnetHost').trim(),
    artnetFirst: j.integer('artnetFirst').clamp(0, 32767).toInt(),
    artnetCount: j.containsKey('artnetCount') ? j.integer('artnetCount').clamp(1, 16).toInt() : 1,
    sacnHost: j.str('sacnHost').trim(),
    sacnFirst: j.containsKey('sacnFirst') ? j.integer('sacnFirst').clamp(1, 63999).toInt() : 1,
    sacnCount: j.containsKey('sacnCount') ? j.integer('sacnCount').clamp(1, 16).toInt() : 1,
    netInterface: j.str('netInterface').trim(),
  );

  final DmxOutputKind kind;

  /// The Enttec's serial port (COM5, /dev/cu.usbserial-EN123456). '' = find it each time.
  final String enttecPort;

  /// Where Art-Net goes: a node's IP address, or '' for everyone on the network (broadcast).
  final String artnetHost;

  /// The Art-Net universe (port-address, 0 = the first) SX Studio's universe 1 goes to.
  final int artnetFirst;

  /// How many universes go out on Art-Net, from SX Studio's universe 1.
  final int artnetCount;

  /// Where sACN goes: a node's IP address, or '' for multicast (every node
  /// listening to the universe, the usual way).
  final String sacnHost;

  /// The sACN universe (1 is the first) SX Studio's universe 1 goes to.
  final int sacnFirst;

  /// How many universes go out on sACN, from SX Studio's universe 1.
  final int sacnCount;

  /// Local IPv4 interface address for Art-Net and sACN, or '' for Automatic.
  final String netInterface;

  DmxOutputSettings copyWith({
    DmxOutputKind? kind,
    String? enttecPort,
    String? artnetHost,
    int? artnetFirst,
    int? artnetCount,
    String? sacnHost,
    int? sacnFirst,
    int? sacnCount,
    String? netInterface,
  }) => DmxOutputSettings(
    kind: kind ?? this.kind,
    enttecPort: enttecPort ?? this.enttecPort,
    artnetHost: artnetHost ?? this.artnetHost,
    artnetFirst: artnetFirst ?? this.artnetFirst,
    artnetCount: artnetCount ?? this.artnetCount,
    sacnHost: sacnHost ?? this.sacnHost,
    sacnFirst: sacnFirst ?? this.sacnFirst,
    sacnCount: sacnCount ?? this.sacnCount,
    netInterface: netInterface ?? this.netInterface,
  );

  Json toJson() => {
    'kind': kind.id,
    'enttecPort': enttecPort,
    'artnetHost': artnetHost,
    'artnetFirst': artnetFirst,
    'artnetCount': artnetCount,
    'sacnHost': sacnHost,
    'sacnFirst': sacnFirst,
    'sacnCount': sacnCount,
    if (netInterface.isNotEmpty) 'netInterface': netInterface,
  };

  @override
  bool operator ==(Object other) => other is DmxOutputSettings && '${other.toJson()}' == '${toJson()}';

  @override
  int get hashCode => '${toJson()}'.hashCode;
}

/// What the DMX output card shows.
class DmxOutputInfo {
  const DmxOutputInfo({
    required this.settings,
    required this.ports,
    required this.busy,
    required this.test,
    this.adapters = const [],
    this.warning = '',
    this.message = '',
    this.found = '',
  });

  factory DmxOutputInfo.fromJson(Json j) => DmxOutputInfo(
    settings: DmxOutputSettings.fromJson(j.obj('settings')),
    ports: j.strList('ports'),
    busy: j.boolean('busy'),
    test: j.boolean('test'),
    adapters: j.list('adapters', NetworkAdapter.fromJson),
    warning: j.str('warning'),
    message: j.str('message'),
    found: j.str('found'),
  );

  final DmxOutputSettings settings;

  /// The serial ports on this computer, for the Enttec.
  final List<String> ports;

  /// Active IPv4 network adapters on this computer, for Art-Net and sACN.
  final List<NetworkAdapter> adapters;

  /// True while the SX Player or Live Aim sends DMX: a change applies the next time one starts.
  final bool busy;

  /// The engine runs with its test output, so the setting is saved but not used.
  final bool test;

  /// Non-empty when the saved network adapter is missing or fell back to Automatic.
  final String warning;

  /// The answer to the last action (a found port, a check), '' for none.
  final String message;

  /// The port "Find it" found an Enttec Pro on, '' for none.
  final String found;

  Json toJson() => {
    'ok': true,
    'settings': settings.toJson(),
    'ports': ports,
    'adapters': [for (final a in adapters) a.toJson()],
    'busy': busy,
    'test': test,
    'warning': warning,
    'message': message,
    'found': found,
  };
}

extension DmxOutputApi on SxClient {
  Future<DmxOutputInfo> dmxOutput() => get('/api/dmx-output', DmxOutputInfo.fromJson);

  /// Saves the setting. It applies the next time the SX Player, Live Aim or a preview starts.
  Future<DmxOutputInfo> dmxOutputSave(DmxOutputSettings s) => post('/api/dmx-output/save', {'settings': s.toJson()}, DmxOutputInfo.fromJson);

  /// Looks for an Enttec Pro. The answer's message says where, or that none was found.
  Future<DmxOutputInfo> dmxOutputFind() => post('/api/dmx-output/find', const <String, Object?>{}, DmxOutputInfo.fromJson);

  /// Opens the saved output for a moment and closes it again. The message says what happened.
  Future<DmxOutputInfo> dmxOutputCheck() => post('/api/dmx-output/check', const <String, Object?>{}, DmxOutputInfo.fromJson);
}
