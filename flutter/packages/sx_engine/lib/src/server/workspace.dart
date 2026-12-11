import 'dart:convert';
import 'dart:io';

import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';

import '../apc40/runner.dart';
import '../audio/music_runner.dart';
import '../dmx/default_dmx.dart';
import '../dmx/output_settings.dart';
import '../player/gig_safety_control.dart';
import '../player/sx_show.dart';
import '../show/file_edits.dart';
import '../show/find_show.dart';
import '../show/show_env.dart';
import '../show/text_files.dart';
import '../show/workspace_files.dart';
import '../sx/auto_player.dart';
import '../sx/pending_presses.dart';
import '../tools/cues.dart';
import '../tools/drop_control.dart';
import '../tools/effects.dart';
import '../tools/load_in.dart';
import '../tools/night.dart';
import '../viz/stream.dart';
import 'engine.dart';
import 'setup_copy.dart';

/// The two document identities. Legacy tools use the real folder only in
/// ShowXpress mode. Native tools work from a private copy of an SX document.
class WorkspaceHub {
  WorkspaceHub(this.engine) {
    try {
      final raw = jsonDecode(readText(_prefs)) as Json;
      mode = WorkspaceMode.values.asNameMap()[raw.str('mode')] ?? WorkspaceMode.showXpress;
      _legacy = raw.str('showFolder');
      _project = raw.str('project');
      scoped = true;
    } on Object {
      // An older install has no saved workspace choice.
    }
  }

  final Engine engine;
  WorkspaceMode mode = WorkspaceMode.showXpress;
  var revision = DateTime.now().microsecondsSinceEpoch.toString();
  var _generation = 0;
  var _legacy = '', _project = '', _error = '';
  WorkspaceProject? _active;
  bool switching = false;
  bool scoped = false;

  String get _prefs => p.join(engine.settingsFolder, 'workspaces.json');
  bool get studio => mode == WorkspaceMode.studio;
  WorkspaceProject? get project => studio ? _active : null;

  /// Each project has its own device-local preferences and controller maps,
  /// keyed by the stable project ID stored inside `.sxshow` (falling back to
  /// the path hash for older or read-only files without an embedded ID).
  String get preferences => studio ? p.join(engine.settingsFolder, 'projects', _projectKey) : engine.settingsFolder;

  String get _projectKey {
    final id = _active?.projectId ?? '';
    return id.isNotEmpty ? id : fileEditRevision(_project, const []);
  }

  /// The legacy location, also available for read-only transfers from Studio.
  String legacyRoot() => _legacy.isEmpty ? engine.config.showPath ?? findShow() : _legacy;

  ShowEnv show() {
    if (!studio) return ShowEnv(legacyRoot(), sxRunning: () => engine.sx.running);
    final project = _active;
    if (project == null) throw ToolError(_error.isEmpty ? 'Open a standalone show in Settings.' : _error);
    return ShowEnv(project.root.path, scopeKey: 'project');
  }

  String documentIdentity(ShowEnv env) => _active?.root.path == env.root ? _active!.path : env.root;

  String get output => [
    if (engine.sx.running) 'ShowXpress',
    if (engine.dmx.playerOn()) 'SX Player',
    if (engine.dmx.liveOn) 'Live output',
    if (engine.find<AutoShow>()?.running == true) 'Auto Show',
  ].join(' and ');

  WorkspaceInfo info() {
    String legacy = '';
    try {
      legacy = legacyRoot();
    } on ToolError {
      // The switch is usable even without an installed ShowXpress show.
    }
    final path = studio ? (_active?.path ?? '') : legacy;
    return WorkspaceInfo(
      mode: mode,
      revision: revision,
      path: path,
      name: path.isEmpty
          ? ''
          : studio
          ? p.basenameWithoutExtension(path)
          : p.basename(path),
      showFolder: legacy,
      project: _project,
      output: output,
    );
  }

  /// Loads the remembered project on startup, without falling back to a folder.
  void restore() {
    if (!studio || _project.isEmpty) return;
    try {
      final opened = WorkspaceProject.open(_project);
      _active = opened;
      _migrateProjectPrefs(opened);
      _seedSetup();
    } on ToolError catch (error) {
      _error = error.message;
    }
    _reloadControllers();
  }

  Future<WorkspaceInfo> change(WorkspaceMode next, {String? selected, String? stop}) async {
    if (switching || engine.saving > 1) throw ToolError('Wait for the current save before switching workspaces.');
    if (engine.queue.hasWork || engine.find<PendingPresses>()?.pending == true) throw ToolError('Finish or cancel the pending ShowXpress work first.');
    if (next == mode && selected == null) return info();
    final wasPlaying = output;
    if (wasPlaying.isNotEmpty && stop != wasPlaying) throw ToolError('$wasPlaying is active. Confirm Stop output and switch.');
    switching = true;
    WorkspaceProject? opened;
    try {
      var legacy = _legacy, project = _project;
      if (next == WorkspaceMode.studio) {
        if (selected != null) project = selected.trim();
        if (project.isNotEmpty && (selected != null || File(project).existsSync())) {
          opened = WorkspaceProject.open(project);
          project = opened.path;
        }
      } else if (selected != null) {
        final directory = Directory(p.normalize(p.absolute(selected.trim())));
        if (selected.trim().isEmpty || !File(p.join(directory.path, 'Live', 'live.ini')).existsSync()) throw ToolError('Choose a ShowXpress show folder.');
        legacy = directory.resolveSymbolicLinksSync();
      }

      if (wasPlaying.isNotEmpty) {
        await engine.find<AutoShow>()?.stop();
        await engine.dmx.stopAll();
        if (engine.sx.running) {
          final response = await engine.sx.close();
          if (!response.ok) throw ToolError(response.error);
          final limit = Stopwatch()..start();
          while (engine.sx.running && limit.elapsed < const Duration(seconds: 8)) {
            await Future<void>.delayed(const Duration(milliseconds: 200));
          }
        }
        if (output.isNotEmpty) throw ToolError('$output is still active. Finish closing it, then switch again.');
      }
      await engine.find<MusicRunner>()?.stop();
      await engine.find<DropControl>()?.stop();
      engine.liveHold.clear();
      engine.find<VizStream>()?.stop();
      File(_prefs).parent.createSync(recursive: true);
      writeTextSafely(_prefs, jsonEncode({'mode': next.name, 'showFolder': legacy, 'project': project}), bom: false);
      final previous = _active;
      _active = opened;
      if (opened != null) _migrateProjectPrefs(opened);
      opened = null;
      _legacy = legacy;
      _project = project;
      _error = '';
      mode = next;
      if (studio && _active != null) _seedSetup();
      scoped = true;
      revision = '${DateTime.now().microsecondsSinceEpoch}-${++_generation}';
      await _reloadControllers();
      previous?.close();
      return info();
    } finally {
      opened?.close();
      switching = false;
    }
  }

  /// The first time a project opens, it starts from the ShowXpress side's
  /// hotkeys, APC40 layout, tabs and the rest (see [seedSetup]).
  void _seedSetup() {
    try {
      seedSetup(engine.settingsFolder, preferences);
    } on FileSystemException {
      // The project still opens. Settings can copy the setup by hand.
    }
  }

  /// Copies the ShowXpress side's setup into this project again, replacing
  /// the project's own (kept in a before-copy folder), and reloads it.
  Future<List<String>> copySetupFromShowXpress() async {
    if (!studio || _active == null) throw ToolError('Open an SX Studio project first.');
    if (switching || engine.saving > 1) throw ToolError('Wait for the current save, then copy again.');
    final List<String> copied;
    try {
      copied = copySetup(engine.settingsFolder, preferences, replace: true);
      markSetupCopied(preferences, copied);
    } on FileSystemException {
      throw ToolError('The setup could not be copied. Nothing in ShowXpress was changed.');
    }
    revision = '${DateTime.now().microsecondsSinceEpoch}-${++_generation}';
    await _reloadControllers();
    return copied;
  }

  Future<void> _reloadControllers() async {
    if (engine.config.dmx == null) engine.dmx.spec = dmxSpecFor(readDmxOutput(dmxOutputFile(preferences)), defaultDmxSpec());
    engine.find<CueControl>()?.reloadWorkspace();
    engine.find<NightControl>()?.reloadWorkspace();
    await engine.find<LoadInWalk>()?.end();
    engine.find<EffectsControl>()?.reloadWorkspace();
    engine.find<GigSafetyControl>()?.reloadWorkspace();
    await engine.find<Apc40Runner>()?.reloadWorkspace();
  }

  /// Called right after [WorkspaceProject.save] stamps a brand-new `projectId`
  /// onto an older `.sxshow` for the first time: moves existing path-hash
  /// preferences to the new ID folder and reloads APC40's layout path without
  /// stopping DMX or SX Player.
  Future<void> onProjectIdStamped(WorkspaceProject saved) async {
    _migrateProjectPrefs(saved);
    await engine.find<Apc40Runner>()?.reloadWorkspace();
  }

  /// Migrates legacy path-hash project preferences to the project's stable ID
  /// folder on first open (when the file already carries an ID) or on the first
  /// save that stamps an ID. Skips if the target folder already exists.
  void _migrateProjectPrefs(WorkspaceProject opened) {
    final id = opened.projectId;
    if (id.isEmpty) return;
    final legacyKey = fileEditRevision(opened.path, const []);
    if (legacyKey == id) return;
    final from = Directory(p.join(engine.settingsFolder, 'projects', legacyKey));
    final to = Directory(p.join(engine.settingsFolder, 'projects', id));
    if (!from.existsSync() || to.existsSync()) return;
    try {
      to.parent.createSync(recursive: true);
      from.renameSync(to.path);
    } on FileSystemException {
      try {
        _copyDir(from, to);
      } on FileSystemException {
        // Leave existing files intact if migration cannot write.
      }
    }
  }

  static void _copyDir(Directory from, Directory to) {
    to.createSync(recursive: true);
    for (final entity in from.listSync(followLinks: false)) {
      final dest = p.join(to.path, p.basename(entity.path));
      if (entity is File) {
        entity.copySync(dest);
      } else if (entity is Directory) {
        _copyDir(entity, Directory(dest));
      }
    }
  }

  void close() => _active?.close();
}

/// A session-private working copy of a standalone project. Its writable
/// show paths are all inside [root]; a save updates the standalone document.
class WorkspaceProject {
  WorkspaceProject._(this.path, this.root, this._digest, this._transferBase, this._projectId);

  factory WorkspaceProject.open(String chosen) {
    final file = File(p.normalize(p.absolute(chosen)));
    if (p.extension(file.path).toLowerCase() != '.sxshow' || FileSystemEntity.typeSync(file.path, followLinks: false) != FileSystemEntityType.file) {
      throw ToolError('Choose an existing standalone .sxshow file.');
    }
    final path = file.resolveSymbolicLinksSync();
    if (enclosingShowFolder(path) != null)
      throw ToolError('Move the .sxshow file outside the ShowXpress folder, for example to Studio Projects, then open it again.');
    final root = Directory.systemTemp.createTempSync('sx_workspace_');
    try {
      if (file.lengthSync() > 128 * 1024 * 1024) throw ToolError('The standalone show exceeds 128 MB.');
      final digest = fileDigest(fileBytes(path));
      final archive = SxShow.read(path);
      final files = workspaceBytes(archive);
      if (fileDigest(fileBytes(path)) != digest) throw ToolError('The standalone show changed while opening it. Try again.');
      for (final e in files.entries) {
        final out = File(p.join(root.path, e.key));
        out.parent.createSync(recursive: true);
        out.writeAsBytesSync(e.value);
      }
      Directory(p.join(root.path, 'scenes')).createSync();
      validateWorkspaceReferences(ShowEnv(root.path));
      return WorkspaceProject._(path, root, digest, archive.transferBase, archive.projectId);
    } on Object catch (error) {
      _clean(root);
      if (error is ToolError) rethrow;
      throw ToolError('The standalone show could not be opened.');
    }
  }

  final String path;
  final Directory root;
  String _digest;
  final Map<String, String> _transferBase;
  String _projectId;

  /// Stable ID embedded in the `.sxshow`, or '' until the file's first save.
  String get projectId => _projectId;

  /// Checks the file before a save and captures the editable managed inputs.
  Map<String, List<int>> beforeSave() {
    if (fileDigest(fileBytes(path)) != _digest) throw ToolError('The standalone show changed on disk. Reopen it before saving.');
    return snapshotWorkspace(root.path);
  }

  /// Saves the project atomically and restores the private working copy if a
  /// concurrent replacement or a filesystem failure prevents committing it.
  /// Returns true when this save stamped a new [projectId] on an older file.
  bool save(Map<String, List<int>> before) {
    final after = snapshotWorkspace(root.path);
    final edits = [
      for (final rel in {...before.keys, ...after.keys}) FileEdit(p.join(root.path, rel), before[rel], after[rel]),
    ];
    if (!edits.any((edit) => edit.changed)) return false;
    try {
      final wasEmpty = _projectId.isEmpty;
      final id = wasEmpty ? newProjectId() : _projectId;
      final archive = buildWorkspaceArchive(ShowEnv(root.path), after, name: p.basenameWithoutExtension(path), projectId: id, transferBase: _transferBase);
      if (fileDigest(fileBytes(path)) != _digest) throw ToolError('The standalone show changed on disk. Reopen it before saving.');
      if (FileSystemEntity.typeSync('$path.sxtmp', followLinks: false) != FileSystemEntityType.notFound) throw ToolError('Another save is using this file.');
      archive.write(path);
      _digest = fileDigest(fileBytes(path));
      _projectId = id;
      return wasEmpty;
    } on Object catch (error) {
      applyFileEdits(edits.map((edit) => edit.reverse()));
      if (error is ToolError) rethrow;
      throw ToolError('The standalone show could not be saved.');
    }
  }

  void close() => _clean(root);

  static void _clean(Directory folder) {
    if (!folder.existsSync() || FileSystemEntity.typeSync(folder.path, followLinks: false) != FileSystemEntityType.directory) return;
    final base = Directory.systemTemp.resolveSymbolicLinksSync();
    final path = folder.resolveSymbolicLinksSync();
    if (p.equals(p.dirname(path), base) && p.basename(path).startsWith('sx_workspace_')) folder.deleteSync(recursive: true);
  }
}
