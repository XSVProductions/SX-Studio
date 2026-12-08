import 'dart:convert';
import 'dart:io';

import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';

import '../show/file_edits.dart';
import '../show/show_env.dart';
import 'rig.dart';
import 'rig_layout.dart';
import 'skip_flash.dart';

typedef RigSceneScope = ({Set<String> selected, Set<String> allMovers});

/// The current per-show selection, shared by Tonight's Rig and 3D layout sync.
class RigSceneChoices {
  RigSceneChoices(ShowEnv env, String settings) {
    final beats = layoutSceneFiles(env);
    candidates = {
      for (final scene in rigPreview(env, leave: beats).scenes) 'scenes/${scene.file}',
      for (final file in beats) 'scenes/$file',
      ?skipSceneFile(env),
    };
    final root = Directory(env.root).resolveSymbolicLinksSync();
    _path = p.join(settings, 'rig-scope', '${env.scopeKey ?? fileEditRevision(root, const [])}.json');
    if (p.isWithin(root, p.absolute(_path))) throw ToolError('Store rig scene preferences outside the show folder.');
    _before = fileBytes(_path);
    final saved = _before == null ? null : jsonDecode(utf8.decode(_before)) as Json;
    final known = saved?.containsKey('known') == true ? saved!.strList('known').toSet() : candidates;
    newCandidates = candidates.difference(known);
    selected = saved == null ? candidates : candidates.intersection(saved.strList('scenes').toSet());
    allMovers = candidates.intersection(saved?.strList('allMovers').toSet() ?? const {});
  }

  late final Set<String> candidates, selected, allMovers, newCandidates;
  late final String _path;
  late final List<int>? _before;

  static RigSceneScope normalized(Set<String> selected, Set<String> allMovers) =>
      (selected: selected.map((path) => path.toLowerCase()).toSet(), allMovers: allMovers.map((path) => path.toLowerCase()).toSet());

  RigSceneScope get scope => normalized(selected, allMovers);

  FileEdit edit(Set<String> selected, Set<String> allMovers) {
    if (!candidates.containsAll(selected) || !candidates.containsAll(allMovers)) {
      throw ToolError('The rig scenes changed. Review the current scenes and try again.');
    }
    return FileEdit(
      _path,
      _before,
      utf8.encode(jsonEncode({'scenes': selected.toList()..sort(), 'allMovers': allMovers.toList()..sort(), 'known': candidates.toList()..sort()})),
    );
  }
}
