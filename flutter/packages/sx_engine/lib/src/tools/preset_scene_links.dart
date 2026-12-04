import 'dart:convert';
import 'dart:io';

import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';

import '../show/file_edits.dart';
import '../show/show_env.dart';
import '../show/text_files.dart';
import 'aim/review.dart';
import 'presets.dart';
import 'scene_edit/scene_text.dart';

/// SX Studio's per-show table of ShowXpress preset links.
const presetSceneLinksFile = 'sx_preset_links.json';

final _sceneName = RegExp(r'^[^\\/:*?"<>|\x00-\x1f]{1,120}\.scex$', caseSensitive: false);

String _localPath(ShowEnv show, String relative) {
  final root = Directory(show.root).resolveSymbolicLinksSync();
  final path = p.normalize(p.join(root, relative));
  if (!p.isWithin(root, path)) throw ToolError('Choose a file from the current show.');
  for (var at = path; !p.equals(at, root); at = p.dirname(at)) {
    if (FileSystemEntity.typeSync(at, followLinks: false) == FileSystemEntityType.link) throw ToolError('Preset links cannot change linked files.');
  }
  if (FileSystemEntity.typeSync('$path.sxtmp', followLinks: false) != FileSystemEntityType.notFound) {
    throw ToolError('A temporary save file exists for ${p.basename(path)}. Review after the other save finishes.');
  }
  return path;
}

Map<String, List<PresetSceneLink>> _readLinks(List<int>? bytes) {
  if (bytes == null) return {};
  try {
    final json = jsonDecode(utf8.decode(bytes));
    if (json is! Json || json['links'] is! Json) throw const FormatException();
    final links = json.obj('links');
    return {
      for (final MapEntry(:key, :value) in links.entries) key: [for (final item in value as List) PresetSceneLink.fromJson(item as Json)],
    };
  } on FormatException {
    throw ToolError('The ShowXpress preset links could not be read. Nothing was changed.');
  } on TypeError {
    throw ToolError('The ShowXpress preset links could not be read. Nothing was changed.');
  }
}

/// Loads the links for the editor and scene impact panel. Writes nothing.
Map<String, List<PresetSceneLink>> presetSceneLinks(ShowEnv show) => _readLinks(fileBytes(show.path(presetSceneLinksFile)));

/// One reviewed save for the preset metadata and its linked ShowXpress scenes.
class PresetSceneReview {
  PresetSceneReview(this.show, this._files, this._warnings);

  final ShowEnv show;
  final List<FileEdit> _files;
  final List<String> _warnings;

  String get revision => fileEditRevision(Directory(show.root).resolveSymbolicLinksSync(), _files);

  String _relative(String path) => p.relative(path, from: Directory(show.root).resolveSymbolicLinksSync()).replaceAll(r'\', '/');

  /// Scene file names and channel-level differences for the review dialog.
  Json toJson() => {
    'ok': true,
    'show': show.root,
    'sxOpen': show.sxRunning(),
    'revision': revision,
    'warnings': _warnings,
    'changes': [
      for (final edit in _files.where((file) => file.changed)) {'file': _relative(edit.path), 'detail': edit.changedRange(), ...affectedShowChannels(edit)},
    ],
  };

  /// Rechecks the reviewed inputs and applies the exact bytes together.
  String apply(String accepted) {
    show.requireSxClosed();
    if (accepted != revision) throw ToolError('The preset or linked scenes changed. Review the files again before saving.');
    final changed = _files.where((file) => file.changed).map((file) => _relative(file.path));
    applyFileEdits(_files);
    return ['Saved preset links.', ...changed].join('\n');
  }
}

typedef _FixtureChannels = Map<(String, int), int>;

_FixtureChannels _channels(PresetRig rig, Preset preset, String group) {
  final ids = group.isEmpty ? null : rig.groups[group]?.toSet();
  if (group.isNotEmpty && ids == null) throw ToolError('The fixture group $group is unavailable.');
  final out = <(String, int), int>{};
  final localPreset = preset.copyWith(group: '');
  for (final h in rig.heads) {
    if (ids != null && !ids.contains(h.id)) continue;
    // Give the single head address 1 so the result is an offset within it.
    final values = presetOutput((heads: [(id: h.id, model: h.model, addr: 1, caps: h.caps)], groups: const {}), localPreset).channels;
    for (final e in values.entries) {
      out[(h.id, e.key - 1)] = e.value;
    }
  }
  return out;
}

({FileEdit edit, int matches}) _sceneEdit(String path, _FixtureChannels values) {
  final before = fileBytes(path);
  final name = p.basename(path);
  if (before == null) throw ToolError('The linked scene $name is missing. Unlink it or restore the scene.');
  final bom = hasBom(before);
  final String text;
  try {
    text = utf8.decode(bom ? before.sublist(3) : before);
  } on FormatException {
    throw ToolError('The linked scene $name is not UTF-8. Nothing was changed.');
  }
  final scene = SxsScene.read(text);
  if (!scene.ok) throw ToolError('Cannot update $name because ${scene.why}.');
  final patches = <(int, int, String)>[];
  var matches = 0;
  for (final step in scene.steps) {
    for (final head in step.fx) {
      for (final channel in head.ch) {
        final newValue = values[(head.id, channel.ix)];
        if (newValue == null || channel.val == null || channel.v < 0) continue;
        matches++;
        if (channel.v != newValue) patches.add((channel.val!.vs, channel.val!.ve, '$newValue'));
      }
    }
  }
  final out = StringBuffer();
  var at = 0;
  for (final (start, end, value) in patches) {
    out
      ..write(text.substring(at, start))
      ..write(value);
    at = end;
  }
  out.write(text.substring(at));
  return (edit: FileEdit(path, before, [if (bom) ...before.take(3), ...utf8.encode(out.toString())]), matches: matches);
}

/// Stages a preset and its requested linked scenes from read-only inputs.
/// Only authored numeric channel values change; fades and timing remain intact.
PresetSceneReview reviewPresetScenes(ShowEnv show, int rev, Preset draft, List<PresetSceneLink> links, {String? settingsFolder}) {
  if (draft.id.isEmpty) throw ToolError('Save the preset before linking ShowXpress scenes.');
  final bookPath = _localPath(show, presetBookFile);
  final linksPath = _localPath(show, presetSceneLinksFile);
  final canonical = ShowEnv(p.dirname(bookPath), sxRunning: show.sxRunning, now: show.now);
  final staged = presetSaveDraft(canonical, rev, draft);
  final saved = presetsById(canonical);
  final before = fileBytes(linksPath);
  final table = _readLinks(before);
  final rig = links.isEmpty ? null : presetRig(canonical, settingsFolder: settingsFolder);
  final byScene = <String, (String, _FixtureChannels)>{};
  final warnings = <String>[];
  final unique = <(String, String)>{};
  for (final link in links) {
    final lower = link.scene.toLowerCase();
    if (!_sceneName.hasMatch(link.scene) || !unique.add((lower, link.group))) throw ToolError('Choose each scene and group once.');
    final (_, combined) = byScene.putIfAbsent(lower, () => (link.scene, {}));
    final values = _channels(rig!, staged.preset, link.group);
    if (values.isEmpty) warnings.add('${link.scene} has no values for the selected preset and group.');
    if (values.keys.any(combined.containsKey)) throw ToolError('Two groups would change the same channels in ${link.scene}.');
    combined.addAll(values);
  }

  for (final entry in table.entries) {
    final other = saved[entry.key];
    if (entry.key == staged.preset.id || other == null || other.kind != staged.preset.kind) continue;
    for (final link in entry.value) {
      final pending = byScene[link.scene.toLowerCase()];
      if (pending == null) continue;
      if (_channels(rig!, other, link.group).keys.any(pending.$2.containsKey)) {
        throw ToolError('${link.scene} already follows ${other.name} on one or more of those channels.');
      }
    }
  }

  final changes = <FileEdit>[];
  for (final (name, values) in byScene.values) {
    final edit = _sceneEdit(_localPath(canonical, 'scenes/$name'), values);
    if (edit.matches == 0) warnings.add('$name has no authored channels that match this link.');
    changes.add(edit.edit);
  }
  if (links.isEmpty) {
    table.remove(staged.preset.id);
  } else {
    table[staged.preset.id] = links;
  }
  final after = before == null && table.isEmpty
      ? null
      : utf8.encode(
          const JsonEncoder.withIndent('  ').convert({
            'links': {
              for (final e in table.entries) e.key: [for (final link in e.value) link.toJson()],
            },
          }),
        );
  return PresetSceneReview(show, [...changes, FileEdit(linksPath, before, after), staged.edit], warnings);
}
