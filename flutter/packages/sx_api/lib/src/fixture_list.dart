import 'client.dart';
import 'json.dart';

/// One fixture in the show's fixtures.ini, for Settings > Fixture list.
class FixtureRow {
  const FixtureRow({
    required this.section,
    required this.id,
    required this.name,
    required this.model,
    required this.address,
    this.quantity = 1,
    this.channels = 0,
    this.groups = '',
    this.uses = 0,
  });

  factory FixtureRow.fromJson(Json j) => FixtureRow(
    section: j.str('section'),
    id: j.str('id'),
    name: j.str('name'),
    model: j.str('model'),
    address: j.integer('address'),
    quantity: j.integer('quantity'),
    channels: j.integer('channels'),
    groups: j.str('groups'),
    uses: j.integer('uses'),
  );

  /// Its section in fixtures.ini (`Fixture3`) and its own id.
  final String section, id;

  final String name, model;

  /// Its first DMX channel. 0 or less is not patched.
  final int address;

  /// How many of it share the section, one after another.
  final int quantity;

  /// Channels each from its profile, 0 when the profile is missing.
  final int channels;

  /// Its group letters (`ad`).
  final String groups;

  /// Scenes and movements that use its id.
  final int uses;

  /// The last DMX channel it takes, or [address] when it takes none known.
  int get last => address + (channels < 1 ? 1 : channels) * (quantity < 1 ? 1 : quantity) - 1;

  Json toJson() => {
    'section': section,
    'id': id,
    'name': name,
    'model': model,
    'address': address,
    'quantity': quantity,
    'channels': channels,
    'groups': groups,
    'uses': uses,
  };
}

/// A fixture model with a profile in the show's `fixtures` folder.
class FixtureModel {
  const FixtureModel(this.name, this.channels);

  factory FixtureModel.fromJson(Json j) => FixtureModel(j.str('name'), j.integer('channels'));

  final String name;
  final int channels;

  Json toJson() => {'name': name, 'channels': channels};
}

/// What `/api/fixtures` answers: the show's fixture list and the models it
/// can add. New in the Flutter app (step 4 of moving off ShowXpress). Laptop only.
class FixtureListInfo {
  const FixtureListInfo({this.fixtures = const [], this.models = const [], this.clashes = const [], this.message = ''});

  factory FixtureListInfo.fromJson(Json j) => FixtureListInfo(
    fixtures: j.list('fixtures', FixtureRow.fromJson),
    models: j.list('models', FixtureModel.fromJson),
    clashes: j.strList('clashes'),
    message: j.str('message'),
  );

  final List<FixtureRow> fixtures;
  final List<FixtureModel> models;

  /// Fixtures whose channels overlap, said in words.
  final List<String> clashes;

  /// What the last change did, for the screen.
  final String message;

  Json toJson() => {
    'ok': true,
    'fixtures': [for (final f in fixtures) f.toJson()],
    'models': [for (final m in models) m.toJson()],
    'clashes': clashes,
    'message': message,
  };
}

extension FixtureListApi on SxClient {
  Future<FixtureListInfo> fixtureList() => get('/api/fixtures', FixtureListInfo.fromJson);

  /// Moves a fixture to another DMX address. [f] is the row as the screen has it, so a list that changed since is refused.
  Future<FixtureListInfo> fixtureAddress(FixtureRow f, int address) =>
      post('/api/fixtures/address', {'section': f.section, 'id': f.id, 'address': address, 'confirm': true}, FixtureListInfo.fromJson);

  /// Adds one more fixture of [model], at [address] or the first free one when null.
  Future<FixtureListInfo> fixtureAdd(String model, {int? address}) =>
      post('/api/fixtures/add', {'model': model, 'address': ?address, 'confirm': true}, FixtureListInfo.fromJson);

  /// Takes a fixture out of the show's fixture list.
  Future<FixtureListInfo> fixtureRemove(FixtureRow f) =>
      post('/api/fixtures/remove', {'section': f.section, 'id': f.id, 'confirm': true}, FixtureListInfo.fromJson);
}
