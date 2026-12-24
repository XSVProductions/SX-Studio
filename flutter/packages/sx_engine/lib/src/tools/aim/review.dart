import 'dart:convert';
import 'dart:io';

import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';
import 'package:xml/xml.dart';

import '../../player/sx_show.dart';
import '../../show/file_edits.dart';
import '../../show/show_env.dart';
import 'aim.dart';
import '../../ps_compat.dart';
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
        {'file': p.relative(edit.path, from: show.root).replaceAll(r'\', '/'), 'detail': edit.changedRange(), ...affectedShowChannels(edit)},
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

({Set<String> scenes, Set<String> selected, Set<String> newCandidates, FileEdit scope, AimShow aim}) _selection(
  ShowEnv show,
  String settings,
  AimMode mode, {
  required bool home,
  Set<String>? choose,
  Set<String>? extra,
}) {
  final canonical = Directory(show.root).resolveSymbolicLinksSync();
  final scopePath = p.join(settings, 'aim-scope', '${show.scopeKey ?? fileEditRevision(canonical, const [])}-${mode.name}.json');
  if (p.isWithin(canonical, p.absolute(scopePath))) throw ToolError('Store aim preferences outside the show folder.');
  final scopeBefore = fileBytes(scopePath);
  final found = scopeBefore == null ? null : jsonDecode(utf8.decode(scopeBefore)) as Json;
  final added = extra ?? found?.strList('extra').toSet() ?? const <String>{};
  final bad = RegExp(r'[/\\:]|^\.');
  for (final f in added) {
    if (extra != null && (bad.hasMatch(f) || !f.toLowerCase().endsWith('.gpj'))) throw ToolError('Not a movement file name: $f');
  }
  final aim = AimShow(show, mode, extra: added);
  final candidates = aim.selectableScenes(home: home);
  final full = aim.selectableScenes();
  final saved = found?.strList('scenes').toSet();
  final known = found?.containsKey('known') == true ? found!.strList('known').toSet() : full;
  final requested = choose ?? saved ?? candidates;
  if (choose != null) aim.checkedSelection(choose, home: home);
  final keys = requested.map((path) => path.toLowerCase()).toSet();
  final selected = candidates.where((path) => keys.contains(path.toLowerCase())).toSet();
  // Reset does not offer Center Spot. Preserve that saved preference.
  final remembered = {...selected, if (home) ...full.difference(candidates).intersection(saved ?? full)};
  final ordered = remembered.toList()..sort();
  final keptExtra = aim.extra.where((f) => File('${aim.gdir}/$f').existsSync()).toList()..sort();
  final scope = FileEdit(
    scopePath,
    scopeBefore,
    utf8.encode(jsonEncode({'scenes': ordered, 'known': (known.union(candidates).toList()..sort()), if (keptExtra.isNotEmpty) 'extra': keptExtra})),
  );
  return (scenes: candidates, selected: selected, newCandidates: candidates.difference(known), scope: scope, aim: aim);
}

/// The restriction used by apply entry points that already have a save flow.
/// Existing shows without preferences still use the complete legacy set.
Set<String>? savedAimScenes(ShowEnv show, String settings, AimMode mode, {bool home = false}) {
  final choice = _selection(show, settings, mode, home: home);
  return choice.scope.before == null ? null : choice.selected;
}

/// The movements the user added to the list for this show and mode.
Set<String> savedAimExtras(ShowEnv show, String settings, AimMode mode) => _selection(show, settings, mode, home: false).aim.extra;

/// Stages the per-scene Room Aim switch without writing any show files.
FileEdit roomAimChoice(ShowEnv show, String settings, String file, bool enabled) {
  final initial = _selection(show, settings, AimMode.room, home: false);
  final candidate = initial.scenes.where((path) => path.toLowerCase() == file.toLowerCase()).firstOrNull;
  if (candidate == null) throw ToolError('Room Aim does not manage this scene.');
  final selected = {...initial.selected};
  if (enabled) {
    selected.add(candidate);
  } else {
    selected.remove(candidate);
  }
  return _selection(show, settings, AimMode.room, home: false, choose: selected).scope;
}

/// Reads the saved scene choices without running the tool.
Json aimSelection(ShowEnv show, String settings, AimMode mode, {required bool home}) {
  final choices = _selection(show, settings, mode, home: home);
  return {
    'ok': true,
    'show': show.root,
    'scenes': choices.scenes.toList(),
    'selected': choices.selected.toList(),
    'newCandidates': choices.newCandidates.toList(),
    'extra': [
      for (final f in psSorted<String>(choices.aim.extra, [(k) => k])) 'Editor/Generator/projects/$f',
    ],
    'addable': [for (final f in choices.aim.addableMovements()) 'Editor/Generator/projects/$f'],
  };
}

/// Prepares the exact changes on a temporary copy. The selected files are
/// remembered separately for each show and each Aim mode.
AimReview reviewAim(
  ShowEnv show,
  String settings,
  AimMode mode, {
  required bool home,
  required String size,
  required bool force,
  Set<String>? choose,
  Set<String>? extra,
}) {
  final (:scenes, :selected, :scope, :aim, newCandidates: _) = _selection(show, settings, mode, home: home, choose: choose, extra: extra);
  final temp = Directory.systemTemp.createTempSync('sx_aim_review_');
  try {
    final draft = ShowEnv(temp.path, now: show.now);
    final before = <String, List<int>>{};
    for (final path in _aimInputs(show)) {
      final bytes = show.file(path).readAsBytesSync();
      before[path] = bytes;
      (draft.file(path)..parent.createSync(recursive: true)).writeAsBytesSync(bytes);
    }
    final out = home
        ? aimHome(draft, mode, scenes: selected, clearOthers: true, extra: aim.extra)
        : aimApply(draft, mode, size: size, force: force, scenes: selected, clearOthers: true, extra: aim.extra);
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
    for (final f in Directory(show.path('fixtures')).listSync(followLinks: false).whereType<File>().where(isShowInput)) p.relative(f.path, from: show.root),
};

/// Reports which fixture and channel entries change in a staged scene file.
Json affectedShowChannels(FileEdit edit) {
  final ext = p.extension(edit.path).toLowerCase();
  String text(List<int>? bytes) => utf8.decode(bytes ?? const [], allowMalformed: true);
  if (ext == '.gpj') return _affectedMovement(text(edit.before), text(edit.after));
  if (ext != '.scex') return {};
  Map<(String, String, int), String> channels(List<int>? bytes) {
    if (bytes == null) return {};
    final values = <(String, String, int), String>{};
    try {
      for (final (i, step) in XmlDocument.parse(text(bytes)).findAllElements('Step').indexed) {
        for (final fixture in step.findElements('Fixture')) {
          final id = fixture.getAttribute('id');
          if (id == null) continue;
          for (final channel in fixture.findElements('Channel')) {
            final index = channel.getAttribute('index');
            if (index == null) continue;
            final name = channel.getAttribute('name');
            final label = name == null ? 'Channel $index' : '$name, channel $index';
            values[(id, label, i + 1)] = '${channel.getAttribute('value') ?? ''}${channel.getAttribute('fade') == '1' ? ' with fade' : ''}';
          }
        }
      }
    } on XmlParserException {
      return {};
    }
    return values;
  }

  final a = channels(edit.before), b = channels(edit.after);
  final changed = {...a.keys, ...b.keys}.where((key) => a[key] != b[key]).toList();
  return {
    'heads': changed.map((key) => key.$1).toSet().toList(),
    'channels': changed.map((key) => key.$2).toSet().toList(),
    'diff': [
      for (final key in changed) {'head': key.$1, 'channel': key.$2, 'step': key.$3, 'before': a[key], 'after': b[key]},
    ],
  };
}

Json _affectedMovement(String before, String after) {
  final id = RegExp(r'^ID = (\d+)$', multiLine: true, caseSensitive: false);
  final parameter = RegExp(r'^(?:Offset|Zoom|Reverse)(Pan|Tilt) = (.*)$', caseSensitive: false);
  final point = RegExp(r'^(Point_\d+) = (-?\d+),(-?\d+)$', caseSensitive: false);
  Map<(String, String), List<String>> axes(String source) {
    final out = <(String, String), List<String>>{};
    final ids = id.allMatches(source.replaceAll('\r', '')).map((match) => match[1]!).toSet();
    String? fixture;
    var shape = false;
    for (final line in const LineSplitter().convert(source)) {
      if (line.startsWith('[')) {
        fixture = null;
        shape = line.toLowerCase() == '[pan/tilt/upan/utilt]';
      }
      if (id.firstMatch(line) case final match?) fixture = match[1];
      if (parameter.firstMatch(line) case final match? when fixture != null) {
        (out[(fixture, match[1]!.toLowerCase())] ??= []).add(line);
      }
      if (point.firstMatch(line) case final match? when shape) {
        for (final head in ids) {
          (out[(head, 'pan')] ??= []).add('${match[1]}:${match[2]}');
          (out[(head, 'tilt')] ??= []).add('${match[1]}:${match[3]}');
        }
      }
    }
    return out;
  }

  final a = axes(before), b = axes(after);
  final changed = {...a.keys, ...b.keys}.where((key) => a[key]?.join('\n') != b[key]?.join('\n')).toList();
  final axesChanged = changed.map((key) => key.$2).toSet();
  return {
    'heads': changed.map((key) => key.$1).toSet().toList(),
    'channels': [
      if (axesChanged.contains('pan')) ...['Pan', 'Fine pan'],
      if (axesChanged.contains('tilt')) ...['Tilt', 'Fine tilt'],
    ],
    'diff': [
      for (final key in changed)
        {'head': key.$1, 'channel': key.$2 == 'pan' ? 'Pan and fine pan' : 'Tilt and fine tilt', 'before': a[key]?.join(', '), 'after': b[key]?.join(', ')},
    ],
  };
}
