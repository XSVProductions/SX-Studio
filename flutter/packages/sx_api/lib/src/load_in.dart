import 'client.dart';
import 'json.dart';
import 'rig.dart';

/// How a head did on the load-in walk.
const loadInMarks = {'ok', 'dead'};

/// One head on the load-in walk: lit white in turn, its address shown.
class LoadInHead {
  const LoadInHead({required this.id, required this.name, required this.address, this.moves = false, this.canFlip = false, this.mark = '', this.flip = noFlip});

  factory LoadInHead.fromJson(Json j) => LoadInHead(
    id: j.str('id'),
    name: j.str('name'),
    address: j.integer('address'),
    moves: j.boolean('moves'),
    canFlip: j.boolean('canFlip'),
    mark: loadInMarks.contains(j.str('mark')) ? j.str('mark') : '',
    flip: (pan: j.boolean('flipPan'), tilt: j.boolean('flipTilt')),
  );

  final String id, name;

  /// DMX address counted across universes from 1; 0 when it has none.
  final int address;

  /// It has pan and tilt, so it sweeps while lit.
  final bool moves;

  /// SX Studio can reverse its pan and tilt (140SR and 251SR heads).
  final bool canFlip;

  /// 'ok', 'dead' or '' (not checked yet).
  final String mark;

  /// The axes to switch from how the show has them now.
  final Flip flip;

  /// Universe and address, for example "Universe 2, address 25".
  String get where => address <= 0 ? 'No address' : 'Universe ${(address - 1) ~/ 512 + 1}, address ${(address - 1) % 512 + 1}';

  Json toJson() => {'id': id, 'name': name, 'address': address, 'moves': moves, 'canFlip': canFlip, 'mark': mark, 'flipPan': flip.pan, 'flipTilt': flip.tilt};
}

const Flip noFlip = (pan: false, tilt: false);

/// The load-in walk: one head at a time, white, everything else dark.
class LoadInInfo {
  const LoadInInfo({this.on = false, this.at = -1, this.heads = const [], this.error = ''});

  factory LoadInInfo.fromJson(Json j) =>
      LoadInInfo(on: j.boolean('on'), at: j['at'] == null ? -1 : j.integer('at'), heads: j.list('heads', LoadInHead.fromJson), error: j.str('error'));

  /// The walk is lighting a head now.
  final bool on;
  final int at;
  final List<LoadInHead> heads;
  final String error;

  LoadInHead? get current => at >= 0 && at < heads.length ? heads[at] : null;
  List<LoadInHead> get dead => [
    for (final h in heads)
      if (h.mark == 'dead') h,
  ];
  List<LoadInHead> get flips => [
    for (final h in heads)
      if (h.flip.pan || h.flip.tilt) h,
  ];
  int get checked => heads.where((h) => h.mark.isNotEmpty).length;

  Json toJson() => {
    'ok': true,
    'on': on,
    'at': at,
    'heads': [for (final h in heads) h.toJson()],
    'error': error,
  };
}

extension LoadInApi on SxClient {
  Future<LoadInInfo> loadIn() => get('/api/loadin', LoadInInfo.fromJson);
  Future<LoadInInfo> loadInStart() => post('/api/loadin/start', const {}, LoadInInfo.fromJson);

  /// Marks the lit head 'ok' or 'dead' and lights the next one.
  Future<LoadInInfo> loadInMark(String mark) => post('/api/loadin/mark', {'mark': mark}, LoadInInfo.fromJson);

  /// Switches 'pan' or 'tilt' on the lit head, live, to save later.
  Future<LoadInInfo> loadInFlip(String axis) => post('/api/loadin/flip', {'axis': axis}, LoadInInfo.fromJson);
  Future<LoadInInfo> loadInGo(int i) => post('/api/loadin/go', {'i': i}, LoadInInfo.fromJson);

  /// Stops lighting heads. The marks and flips stay until the next start.
  Future<LoadInInfo> loadInEnd() => post('/api/loadin/end', const {}, LoadInInfo.fromJson);
}
