import 'dart:convert';

import 'package:sx_api/sx_api.dart';

import '../show/show_env.dart';
import '../show/text_files.dart';

const dropSettingsFile = 'sx_drop.json';

/// Reads the drop settings for this show. A missing file uses the default.
DropSettings readDropSettings(ShowEnv env) {
  final file = env.file(dropSettingsFile);
  if (!file.existsSync()) return const DropSettings();
  try {
    final decoded = jsonDecode(readText(file.path));
    if (decoded is! Json) throw const FormatException();
    return DropSettings.fromJson(decoded);
  } on Exception {
    throw ToolError('The drop settings could not be read.');
  }
}

/// Writes metadata used only by SX Studio.
void writeDropSettings(ShowEnv env, DropSettings settings) {
  writeTextSafely(env.path(dropSettingsFile), const JsonEncoder.withIndent('  ').convert(settings.toJson()), bom: false);
}
