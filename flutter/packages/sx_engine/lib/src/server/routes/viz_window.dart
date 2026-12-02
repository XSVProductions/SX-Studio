import 'dart:io';

import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';

import '../../settings/open_on_computer.dart';
import '../../show/show_env.dart';
import '../engine.dart';
import '../ps_body.dart';

/// The 3D View's own window on the laptop. Laptop only.
void registerVizWindowRoutes(Engine e) {
  e.api.post('/api/viz/window', phone: false, (req) => openVizWindow(e, bodyText(req.body['tier'])));
}

/// The quality levels the 3D page knows. Anything else opens at `auto`.
const vizTiers = {'auto', 'lite', 'balanced', 'ultra'};

/// The address of the 3D page on this laptop, for a window of its own.
String vizWindowUrl(int port, String tier) => 'http://127.0.0.1:$port/viz/index.html?mock=1&tier=${vizTiers.contains(tier) ? tier : 'auto'}&host=window';

/// Opens the 3D page in a window of its own: Edge in app mode on Windows (no
/// address bar or tabs), the default browser elsewhere. A test's [Opener]
/// gets the address instead.
Future<ToolResult> openVizWindow(Engine e, String tier) async {
  final url = vizWindowUrl(e.port, tier);
  try {
    if (e.find<Opener>() case final o?) {
      await o.open(url);
    } else if (Platform.isWindows) {
      // straight to the exe: through `cmd /c start` the `&` in the address would split the command
      final edge = _edge();
      if (edge != null) {
        await Process.start(edge, ['--app=$url', '--window-size=1280,800'], mode: ProcessStartMode.detached);
      } else {
        await Process.start('rundll32', ['url.dll,FileProtocolHandler', url], mode: ProcessStartMode.detached);
      }
    } else {
      await Process.start(Platform.isMacOS ? 'open' : 'xdg-open', [url], mode: ProcessStartMode.detached);
    }
  } on ProcessException catch (x) {
    throw ToolError("Couldn't open the 3D window (${x.message})");
  }
  return const ToolResult(ok: true);
}

/// Edge's exe in its usual places, or null.
String? _edge() {
  final env = Platform.environment;
  for (final root in [env['ProgramFiles(x86)'], env['ProgramFiles'], env['LOCALAPPDATA']]) {
    if (root == null) continue;
    final f = File(p.join(root, 'Microsoft', 'Edge', 'Application', 'msedge.exe'));
    if (f.existsSync()) return f.path;
  }
  return null;
}
