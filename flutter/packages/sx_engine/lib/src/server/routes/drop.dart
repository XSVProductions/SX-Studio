import 'package:sx_api/sx_api.dart';

import '../../show/show_env.dart';
import '../../tools/drop_control.dart';
import '../engine.dart';

/// Registers the same controls for the laptop and paired phones.
void registerDropRoutes(Engine engine) {
  final drop = DropControl(engine);
  engine.provide<DropControl>(drop);
  engine.onStop(drop.stop);
  engine.api.get('/api/drop', (req) => drop.info(includePresets: req.query['presets'] == '1'));
  engine.api.post('/api/drop/save', (req) => drop.save(req.body.obj('settings')));
  engine.api.post('/api/drop/arm', (req) {
    if (req.body['on'] is! bool) throw ToolError('Choose whether to arm the drop.');
    return drop.arm(req.body.boolean('on'));
  });
  engine.api.post('/api/drop/fire', (req) => drop.fire());
}
