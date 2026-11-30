import 'package:sx_api/sx_api.dart';

import '../../show/show_env.dart';
import '../../tools/fixture_list.dart';
import '../engine.dart';

/// Settings > Fixture list: move, add or take out fixtures in the show's
/// fixtures.ini without ShowXpress. Every change needs `confirm: true` (the
/// screen asks first each time) and refuses while ShowXpress is open. New in
/// the Flutter app (step 4 of moving off ShowXpress, phase 4). Laptop only.
void registerFixtureListRoutes(Engine e) {
  void confirmed(Json body) {
    if (body['confirm'] != true) throw ToolError('Nothing was changed: the change was not confirmed.');
  }

  String text(Object? v, String what) {
    if (v is! String || v.trim().isEmpty) throw ToolError('Which $what? Nothing was changed.');
    return v.trim();
  }

  e.api.get('/api/fixtures', (req) => readFixtureList(e.show()), phone: false);

  e.api.post('/api/fixtures/address', (req) {
    confirmed(req.body);
    final address = fixtureInt(req.body['address']);
    if (address == null) throw ToolError('The address has to be a whole number. Nothing was changed.');
    return setFixtureAddress(e.show(), text(req.body['section'], 'fixture'), text(req.body['id'], 'fixture'), address);
  }, phone: false);

  e.api.post('/api/fixtures/add', (req) {
    confirmed(req.body);
    final raw = req.body['address'];
    final address = raw == null ? null : fixtureInt(raw);
    if (raw != null && address == null) throw ToolError('The address has to be a whole number. Nothing was changed.');
    return addFixture(e.show(), text(req.body['model'], 'model'), address: address);
  }, phone: false);

  e.api.post('/api/fixtures/remove', (req) {
    confirmed(req.body);
    return removeFixture(e.show(), text(req.body['section'], 'fixture'), text(req.body['id'], 'fixture'));
  }, phone: false);
}
