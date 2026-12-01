import 'client.dart';
import 'fixture_list.dart';
import 'json.dart';

/// One fixture in the library's list.
class LibraryEntry {
  const LibraryEntry({required this.key, required this.name, this.categories = const []});

  factory LibraryEntry.fromJson(Json j) => LibraryEntry(key: j.str('key'), name: j.str('name'), categories: j.strList('categories'));

  /// "maker-key/fixture-key".
  final String key;
  final String name;

  /// OFL's categories ("Moving Head", "Color Changer"...).
  final List<String> categories;

  Json toJson() => {'key': key, 'name': name, 'categories': categories};
}

/// One maker and its fixtures, A to Z.
class LibraryMaker {
  const LibraryMaker({required this.key, required this.name, this.fixtures = const []});

  factory LibraryMaker.fromJson(Json j) => LibraryMaker(key: j.str('key'), name: j.str('name'), fixtures: j.list('fixtures', LibraryEntry.fromJson));

  final String key, name;
  final List<LibraryEntry> fixtures;

  Json toJson() => {
    'key': key,
    'name': name,
    'fixtures': [for (final f in fixtures) f.toJson()],
  };
}

/// Settings > Fixture list's library of fixture profiles (Open Fixture
/// Library): where the copy came from, how new it is, and its fixtures by
/// maker.
class LibraryInfo {
  const LibraryInfo({
    this.ready = false,
    this.source = '',
    this.updated = '',
    this.newest = '',
    this.count = 0,
    this.makers = const [],
    this.updating = false,
    this.error = '',
    this.message = '',
  });

  factory LibraryInfo.fromJson(Json j) => LibraryInfo(
    ready: j.boolean('ready'),
    source: j.str('source'),
    updated: j.str('updated'),
    newest: j.str('newest'),
    count: j.integer('count'),
    makers: j.list('makers', LibraryMaker.fromJson),
    updating: j.boolean('updating'),
    error: j.str('error'),
    message: j.str('message'),
  );

  /// True when there is a library to pick from.
  final bool ready;

  /// "downloaded" or "built in", or '' when there is none.
  final String source;

  /// When the downloaded copy was fetched, "2026-11-30", or ''.
  final String updated;

  /// The newest change to any fixture in it, "2026-11-12", or ''.
  final String newest;

  /// How many fixtures.
  final int count;
  final List<LibraryMaker> makers;

  /// True while a download runs.
  final bool updating;

  /// Why the last update failed, or ''.
  final String error;

  /// What an update did, or ''.
  final String message;

  Json toJson() => {
    'ok': true,
    'ready': ready,
    'source': source,
    'updated': updated,
    'newest': newest,
    'count': count,
    'makers': [for (final m in makers) m.toJson()],
    'updating': updating,
    'error': error,
    'message': message,
  };
}

/// One channel of a library mode, as it will be in the profile.
class LibraryChannel {
  const LibraryChannel({required this.name, required this.sx, this.ranges = 0});

  factory LibraryChannel.fromJson(Json j) => LibraryChannel(name: j.str('name'), sx: j.str('sx'), ranges: j.integer('ranges'));

  /// The library's name for it ("Pan fine"), or '' for an unused channel.
  final String name;

  /// The name the ShowXpress profile gives it ("upan").
  final String sx;

  /// How many named ranges it has.
  final int ranges;

  Json toJson() => {'name': name, 'sx': sx, 'ranges': ranges};
}

/// One mode of a library fixture.
class LibraryMode {
  const LibraryMode({required this.name, required this.model, this.channels = const [], this.exists = false});

  factory LibraryMode.fromJson(Json j) =>
      LibraryMode(name: j.str('name'), model: j.str('model'), channels: j.list('channels', LibraryChannel.fromJson), exists: j.boolean('exists'));

  final String name;

  /// The model name it gets in the show ("Chauvet DJ Intimidator Spot 260 (14ch)").
  final String model;
  final List<LibraryChannel> channels;

  /// True when the show already has a profile with that name, which is used
  /// as it is.
  final bool exists;

  Json toJson() => {
    'name': name,
    'model': model,
    'channels': [for (final c in channels) c.toJson()],
    'exists': exists,
  };
}

/// One library fixture in full: its modes and their channels.
class LibraryFixture {
  const LibraryFixture({required this.key, required this.maker, required this.name, this.categories = const [], this.manual = '', this.modes = const []});

  factory LibraryFixture.fromJson(Json j) => LibraryFixture(
    key: j.str('key'),
    maker: j.str('maker'),
    name: j.str('name'),
    categories: j.strList('categories'),
    manual: j.str('manual'),
    modes: j.list('modes', LibraryMode.fromJson),
  );

  final String key, maker, name;
  final List<String> categories;

  /// A link to the maker's manual, or ''.
  final String manual;
  final List<LibraryMode> modes;

  Json toJson() => {
    'ok': true,
    'key': key,
    'maker': maker,
    'name': name,
    'categories': categories,
    'manual': manual,
    'modes': [for (final m in modes) m.toJson()],
  };
}

/// The fixture library's calls. Laptop only.
extension FixtureLibraryApi on SxClient {
  Future<LibraryInfo> library() => get('/api/library', LibraryInfo.fromJson);

  Future<LibraryFixture> libraryFixture(String key) => get('/api/library/fixture', LibraryFixture.fromJson, query: {'key': key});

  /// Downloads the newest library from Open Fixture Library.
  Future<LibraryInfo> libraryUpdate() => post('/api/library/update', const {}, LibraryInfo.fromJson);

  /// Adds one fixture in [mode] (its place in [LibraryFixture.modes]),
  /// writing its profile into the show first when the show has none.
  Future<FixtureListInfo> fixtureAddFromLibrary(String key, int mode, {int? address}) =>
      post('/api/fixtures/add-library', {'key': key, 'mode': mode, 'address': ?address, 'confirm': true}, FixtureListInfo.fromJson);
}
