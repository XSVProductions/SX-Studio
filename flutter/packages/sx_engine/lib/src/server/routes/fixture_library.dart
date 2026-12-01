import 'dart:async';

import '../../library/fixture_library.dart';
import '../../show/show_env.dart';
import '../../tools/fixture_list.dart';
import '../engine.dart';

/// Settings > Fixture list's library: Open Fixture Library's profiles, to
/// add fixtures the show has no profile for yet. The app keeps the library
/// up to date by itself once a week. New in SX Studio. Laptop only.
void registerFixtureLibraryRoutes(Engine e) {
  final library = FixtureLibrary(settingsFolder: e.settingsFolder, webDir: e.config.webDir);
  e.provide(library);

  // only the real app looks online by itself, not a test engine
  if (e.config.settingsDir != null) {
    final first = Timer(const Duration(minutes: 1), library.updateIfDue);
    e.onStop(first.cancel);
  }

  e.api.get('/api/library', (req) {
    if (e.config.settingsDir != null) library.updateIfDue();
    return library.info();
  }, phone: false);

  e.api.get('/api/library/fixture', (req) {
    final key = (req.query['key'] ?? '').trim();
    if (key.isEmpty) throw ToolError('Which fixture?');
    ShowEnv? env;
    try {
      env = e.show();
    } on ToolError {
      env = null;
    }
    return libraryFixture(library.load(), key, env);
  }, phone: false);

  e.api.post('/api/library/update', (req) async {
    final message = await library.update();
    return library.info(message: message);
  }, phone: false);

  e.api.post('/api/fixtures/add-library', (req) {
    if (req.body['confirm'] != true) throw ToolError('Nothing was changed: the change was not confirmed.');
    final key = req.body['key'];
    if (key is! String || key.trim().isEmpty) throw ToolError('Which fixture? Nothing was changed.');
    final mode = fixtureInt(req.body['mode']);
    if (mode == null) throw ToolError('Which mode? Nothing was changed.');
    final raw = req.body['address'];
    final address = raw == null ? null : fixtureInt(raw);
    if (raw != null && address == null) throw ToolError('The address has to be a whole number. Nothing was changed.');
    return addLibraryFixture(e.show(), library.load(), key.trim(), mode, address: address);
  }, phone: false);
}
