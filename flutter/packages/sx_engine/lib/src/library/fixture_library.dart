import 'dart:convert';
import 'dart:io';
import 'dart:typed_data';

import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';

import '../show/show_env.dart';
import '../show/text_files.dart';
import '../tools/fixture_list.dart';
import 'ofl_library.dart';
import 'ofl_profile.dart';

// The fixture library: Open Fixture Library's profiles, built into the app
// and kept up to date from open-fixture-library.org. Settings > Fixture list
// adds fixtures from it. New in SX Studio.

/// Where Open Fixture Library's whole library is, as one zip.
const oflDownloadUrl = 'https://open-fixture-library.org/download.ofl';

/// Downloads the library zip. Throws when it can't.
typedef OflFetch = Future<Uint8List> Function();

/// Downloads [oflDownloadUrl] with a generic User-Agent and nothing about
/// this computer. Gives up past 100 MB or after two minutes.
Future<Uint8List> fetchOflZip() async {
  final http = HttpClient()..connectionTimeout = const Duration(seconds: 15);
  try {
    final req = await http.getUrl(Uri.parse(oflDownloadUrl));
    req.headers.set('User-Agent', 'SX-Studio');
    final res = await req.close().timeout(const Duration(seconds: 30));
    if (res.statusCode != 200) throw HttpException('Open Fixture Library answered ${res.statusCode}');
    final out = BytesBuilder(copy: false);
    await for (final chunk in res.timeout(const Duration(minutes: 2))) {
      out.add(chunk);
      if (out.length > 100 * 1024 * 1024) throw const HttpException('the download is far bigger than the library should be');
    }
    return out.takeBytes();
  } finally {
    http.close(force: true);
  }
}

/// The library on this computer: the downloaded copy in the settings folder
/// when there is a good one, else the copy built into the app. Read once and
/// kept until the file changes.
class FixtureLibrary {
  FixtureLibrary({required this.settingsFolder, this.webDir, OflFetch? fetch, DateTime Function()? now})
    : _fetch = fetch ?? fetchOflZip,
      _now = now ?? DateTime.now;

  final String settingsFolder;

  /// The app's web folder, which holds the built-in copy at library/ofl.zip.
  final String? webDir;
  final OflFetch _fetch;
  final DateTime Function() _now;

  /// How long a downloaded copy counts as fresh.
  static const checkEvery = Duration(days: 7);

  String get _folder => p.join(settingsFolder, 'ofl');
  String get downloadedPath => p.join(_folder, 'ofl.zip');
  String get _statePath => p.join(_folder, 'ofl.json');
  String? get builtInPath => webDir == null ? null : p.join(webDir!, 'library', 'ofl.zip');

  OflLibrary? _lib;
  String _libPath = '';
  DateTime? _libStamp;
  String _source = '';

  bool _updating = false;
  String _error = '';

  /// The library, read from disk the first time and when the file changed.
  /// Throws [ToolError] when there is none.
  OflLibrary load() {
    for (final (path, source) in [(downloadedPath, 'downloaded'), if (builtInPath case final b?) (b, 'built in')]) {
      final f = File(path);
      if (!f.existsSync()) continue;
      final stamp = f.lastModifiedSync();
      if (_lib != null && _libPath == path && _libStamp == stamp) return _lib!;
      try {
        _lib = OflLibrary.fromZip(f.readAsBytesSync());
      } on Object {
        continue; // a damaged download falls back to the built-in copy
      }
      _libPath = path;
      _libStamp = stamp;
      _source = source;
      return _lib!;
    }
    _lib = null;
    throw ToolError('The fixture library is not on this computer yet. Press Update now to download it.');
  }

  Json _state() {
    try {
      final j = jsonDecode(readText(_statePath));
      if (j is Map<String, Object?>) return j;
    } on Object {
      // none yet
    }
    return const {};
  }

  /// When the library was last fetched, or null when never.
  DateTime? get lastChecked => DateTime.tryParse(_state().str('checked'));

  /// What the Fixture list card shows: the library and where it came from.
  LibraryInfo info({String message = ''}) {
    OflLibrary? lib;
    try {
      lib = load();
    } on ToolError {
      lib = null;
    }
    final fetched = _state().str('fetched');
    final makers = <String, LibraryMaker>{};
    if (lib != null) {
      final byMaker = <String, List<LibraryEntry>>{};
      for (final e in lib.entries) {
        byMaker.putIfAbsent(e.makerKey, () => []).add(LibraryEntry(key: e.key, name: e.name, categories: e.categories));
      }
      for (final e in lib.entries) {
        makers.putIfAbsent(e.makerKey, () => LibraryMaker(key: e.makerKey, name: e.maker, fixtures: byMaker[e.makerKey]!));
      }
    }
    return LibraryInfo(
      ready: lib != null,
      source: lib == null ? '' : _source,
      updated: lib != null && _source == 'downloaded' ? _day(fetched) : '',
      newest: lib?.newest ?? '',
      count: lib?.entries.length ?? 0,
      makers: makers.values.toList(),
      updating: _updating,
      error: _error,
      message: message,
    );
  }

  /// Downloads the newest library and keeps it when it reads as one. The copy
  /// already here stays when anything goes wrong. Returns what it did.
  Future<String> update() async {
    if (_updating) return 'The fixture library is already being updated.';
    _updating = true;
    try {
      final Uint8List bytes;
      try {
        bytes = await _fetch();
      } on Object {
        throw ToolError('Could not reach open-fixture-library.org. The library on this computer stays as it is.');
      }
      final OflLibrary lib;
      try {
        lib = OflLibrary.fromZip(bytes);
      } on FormatException catch (e) {
        throw ToolError("The download from open-fixture-library.org isn't a fixture library ($e). The library on this computer stays as it is.");
      }
      Directory(_folder).createSync(recursive: true);
      final old = File(downloadedPath);
      final same = old.existsSync() && _sameBytes(old.readAsBytesSync(), bytes);
      if (!same) writeBytesSafely(downloadedPath, bytes);
      final now = _now().toUtc().toIso8601String();
      writeTextSafely(_statePath, jsonEncode({'checked': now, 'fetched': now}), bom: false);
      _error = '';
      final what = '${lib.entries.length} fixtures from ${lib.makers.length} makers, newest change ${lib.newest}';
      return same ? 'The fixture library is up to date: $what.' : 'Updated the fixture library: $what.';
    } on ToolError catch (e) {
      _error = e.message;
      rethrow;
    } finally {
      _updating = false;
    }
  }

  /// Updates in the background when the last download is more than a week
  /// old. A failure is kept for the card and tried again next time.
  void updateIfDue() {
    if (_updating) return;
    final last = lastChecked;
    if (last != null && _now().difference(last) < checkEvery) return;
    update().ignore();
  }
}

/// The local day of a UTC time written by [FixtureLibrary.update], or ''.
String _day(String utc) {
  final t = DateTime.tryParse(utc)?.toLocal();
  if (t == null) return '';
  String two(int n) => n.toString().padLeft(2, '0');
  return '${t.year}-${two(t.month)}-${two(t.day)}';
}

bool _sameBytes(List<int> a, List<int> b) {
  if (a.length != b.length) return false;
  for (var i = 0; i < a.length; i++) {
    if (a[i] != b[i]) return false;
  }
  return true;
}

/// The profile file in the show's fixtures folder named [model], matched
/// without case as Windows does, or null.
File? _profileFile(ShowEnv env, String model) {
  final d = Directory(env.path('fixtures'));
  if (!d.existsSync()) return null;
  final want = '$model.txt'.toLowerCase();
  for (final f in d.listSync().whereType<File>()) {
    if (p.basename(f.path).toLowerCase() == want) return f;
  }
  return null;
}

/// A library fixture with its modes, as the picker shows them. [env] is null
/// when there is no show, and then no mode counts as already there.
LibraryFixture libraryFixture(OflLibrary lib, String key, ShowEnv? env) {
  final OflFixture? f;
  try {
    f = lib.fixture(key);
  } on FormatException catch (e) {
    throw ToolError("The library's file for $key can't be read ($e).");
  }
  if (f == null) throw ToolError('There is no $key in the fixture library.');
  return LibraryFixture(
    key: f.key,
    maker: f.maker,
    name: f.name,
    categories: f.categories,
    manual: f.manual,
    modes: [
      for (final m in f.modes)
        () {
          final names = sxChannelNames(f!, m);
          final model = sxModelName(f, m);
          return LibraryMode(
            name: m.name,
            model: model,
            exists: env != null && _profileFile(env, model) != null,
            channels: [
              for (var i = 0; i < m.channels.length; i++)
                LibraryChannel(name: m.channels[i]?.name ?? '', sx: names[i], ranges: m.channels[i]?.caps.length ?? 0),
            ],
          );
        }(),
    ],
  );
}

/// Adds one fixture from the library. Writes its ShowXpress profile into
/// the show's fixtures folder first when the show has none by that name (one
/// that is there is used as it is, never overwritten), then adds it to
/// fixtures.ini as [addFixture] does. A new profile is taken out again when
/// the fixture can't be added. ShowXpress must be closed.
FixtureListInfo addLibraryFixture(ShowEnv env, OflLibrary lib, String key, int mode, {int? address}) {
  env.requireSxClosed();
  final OflFixture? f;
  try {
    f = lib.fixture(key);
  } on FormatException catch (e) {
    throw ToolError("The library's file for $key can't be read ($e). Nothing was changed.");
  }
  if (f == null) throw ToolError('There is no $key in the fixture library. Nothing was changed.');
  if (mode < 0 || mode >= f.modes.length) throw ToolError('${f.name} has no mode ${mode + 1}. Nothing was changed.');
  final m = f.modes[mode];
  if (m.channels.isEmpty) throw ToolError('${f.name} (${m.name}) has no channels in the library. Nothing was changed.');
  final model = sxModelName(f, m);
  final had = _profileFile(env, model);
  final File? made;
  if (had == null) {
    Directory(env.path('fixtures')).createSync(recursive: true);
    made = File(env.path('fixtures/$model.txt'));
    writeTextSafely(made.path, sxProfileText(f, m), bom: true);
  } else {
    made = null;
  }
  final FixtureListInfo out;
  try {
    out = addFixture(env, had == null ? model : p.basenameWithoutExtension(had.path), address: address);
  } on Object {
    if (made != null && made.existsSync()) made.deleteSync();
    rethrow;
  }
  final note = had == null ? 'Wrote the profile $model from the fixture library.' : 'Used the profile $model that was already in the show.';
  return FixtureListInfo(fixtures: out.fixtures, models: out.models, clashes: out.clashes, message: '$note ${out.message}');
}
