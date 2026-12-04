import 'dart:convert';
import 'dart:io';

import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';
import 'package:xml/xml.dart';

import '../../player/sx_show.dart';
import '../../show/file_edits.dart';
import '../../show/show_env.dart';
import '../../show/text_files.dart';
import 'aim.dart';
import 'aim_show.dart';

/// A reviewed Aim apply or reset. Generated adjustments and check files are
/// shown alongside the selected output scenes.
class AimReview {
  AimReview._(this.show, this.mode, this.home, this.scenes, this.selected, this.files, this.report, this._scope);

  final ShowEnv show;
  final AimMode mode;
  final bool home;
  final Set<String> scenes, selected;
  final List<FileEdit> files;
  final String report;
  final FileEdit _scope;

  String get revision => fileEditRevision(show.root, [...files, _scope]);

  /// The staged files, including a review of fixtures and channels they use.
  Json toJson() => {
    'ok': true,
    'show': show.root,
    'revision': revision,
    'scenes': scenes.toList(),
    'selected': selected.toList(),
    'changes': [
      for (final edit in files.where((edit) => edit.changed))
        {'file': p.relative(edit.path, from: show.root).replaceAll(r'\', '/'), 'detail': edit.changedRange(), ..._affected(edit)},
    ],
  };

  /// Checks the reviewed revision and saves the scoped changes together.
  String apply(String accepted) {
    show.requireSxClosed();
    if (accepted != revision || files.any((edit) => !edit.current)) {
      throw ToolError('The aim preview changed. Review the files again before applying.');
    }
    applyFileEdits([...files, _scope]);
    return report;
  }
}

({Set<String> scenes, Set<String> selected, FileEdit scope}) _selection(
  ShowEnv show,
  String settings,
  AimMode mode, {
  required bool home,
  Set<String>? choose,
}) {
  final canonical = Directory(show.root).resolveSymbolicLinksSync();
  final scopePath = p.join(settings, 'aim-scope', '${fileEditRevision(canonical, const [])}-${mode.name}.json');
  if (p.isWithin(canonical, p.absolute(scopePath))) throw ToolError('Store aim preferences outside the show folder.');
  final scopeBefore = fileBytes(scopePath);
  final aim = AimShow(show, mode);
  final candidates = aim.selectableScenes(home: home);
  final full = aim.selectableScenes();
  final String? savedText = scopeBefore == null ? null : utf8.decode(scopeBefore);
  final saved = savedText == null ? null : (jsonDecode(savedText) as Json).strList('scenes').toSet();
  final selected = choose ?? (saved == null ? candidates : candidates.intersection(saved));
  aim.checkedSelection(selected, home: home);
  // Reset does not offer Center Spot. Preserve that saved preference.
  final remembered = {...selected, if (home) ...full.difference(candidates).intersection(saved ?? full)};
  final ordered = remembered.toList()..sort();
  final scope = FileEdit(scopePath, scopeBefore, utf8.encode(jsonEncode({'scenes': ordered})));
  return (scenes: candidates, selected: selected, scope: scope);
}

/// Reads the saved scene choices without running the tool.
Json aimSelection(ShowEnv show, String settings, AimMode mode, {required bool home}) {
  final choices = _selection(show, settings, mode, home: home);
  return {'ok': true, 'show': show.root, 'scenes': choices.scenes.toList(), 'selected': choices.selected.toList()};
}

/// Prepares the exact changes on a temporary copy. The selected files are
/// remembered separately for each show and each Aim mode.
AimReview reviewAim(ShowEnv show, String settings, AimMode mode, {required bool home, required String size, required bool force, Set<String>? choose}) {
  final (:scenes, :selected, :scope) = _selection(show, settings, mode, home: home, choose: choose);
  final temp = Directory.systemTemp.createTempSync('sx_aim_review_');
  try {
    final draft = ShowEnv(temp.path, now: show.now);
    final before = <String, List<int>>{};
    for (final path in _aimInputs(show)) {
      final bytes = show.file(path).readAsBytesSync();
      before[path] = bytes;
      (draft.file(path)..parent.createSync(recursive: true)).writeAsBytesSync(bytes);
    }
    final out = home ? aimHome(draft, mode, scenes: selected) : aimApply(draft, mode, size: size, force: force, scenes: selected);
    final paths = {...before.keys, ..._aimInputs(draft)}.toList()..sort();
    final edits = [for (final path in paths) FileEdit(show.path(path), before[path], path == 'fixtures.ini' ? before[path] : fileBytes(draft.path(path)))];
    return AimReview._(show, mode, home, scenes, selected, edits, out, scope);
  } finally {
    temp.deleteSync(recursive: true);
  }
}

Set<String> _aimInputs(ShowEnv show) => {
  ...sxListed(show.root),
  for (final rel in [
    'fixtures.ini',
    'Live/live.ini',
    'Editor/groups.ini',
    'Editor/2DView/fixtures.ini',
    '3DView/fixtures.ini',
    'rig_state.json',
    'rig_layout.json',
    'rig_test.json',
    'flip_state.json',
    'df_aim_state.json',
    'room_aim_state.json',
  ])
    if (show.file(rel).existsSync()) rel,
  if (Directory(show.path('fixtures')).existsSync())
    for (final f in Directory(show.path('fixtures')).listSync(followLinks: false).whereType<File>()) p.relative(f.path, from: show.root),
};

Json _affected(FileEdit edit) {
  final ext = p.extension(edit.path).toLowerCase();
  String text(List<int>? bytes) => utf8.decode(bytes ?? const [], allowMalformed: true);
  if (ext == '.gpj') {
    final data = text(edit.after);
    final ids = RegExp(r'^ID = (\d+)\s*$', multiLine: true, caseSensitive: false).allMatches(data).map((m) => m[1]!).toSet();
    return {
      'heads': ids.toList(),
      'channels': ['Pan', 'Tilt', 'Fine pan', 'Fine tilt'],
    };
  }
  if (ext != '.scex') return {};
  Map<(String, String), List<String>> channels(List<int>? bytes) {
    if (bytes == null) return {};
    final values = <(String, String), List<String>>{};
    try {
      for (final step in XmlDocument.parse(text(bytes)).findAllElements('Step')) {
        for (final fixture in step.findElements('Fixture')) {
          final id = fixture.getAttribute('id');
          if (id == null) continue;
          for (final channel in fixture.findElements('Channel')) {
            final index = channel.getAttribute('name') ?? channel.getAttribute('index');
            if (index == null) continue;
            (values[(id, index)] ??= []).add('${channel.getAttribute('value')}:${channel.getAttribute('fade')}');
          }
        }
      }
    } on XmlParserException {
      return {};
    }
    return values;
  }

  final a = channels(edit.before), b = channels(edit.after);
  final changed = {...a.keys, ...b.keys}.where((key) => a[key]?.join(',') != b[key]?.join(',')).toList();
  return {'heads': changed.map((key) => key.$1).toSet().toList(), 'channels': changed.map((key) => key.$2).toSet().toList()};
}
