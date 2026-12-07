import 'dart:convert';
import 'dart:ffi';
import 'dart:io';
import 'dart:math';
import 'dart:typed_data';

import 'package:ffi/ffi.dart';
import 'package:path/path.dart' as p;
import 'package:sx_api/sx_api.dart';

import '../dmx/dmx_output.dart';
import '../player/player_files.dart';
import '../player/sx_show.dart';
import '../tools/looks.dart';
import 'file_edits.dart';
import 'find_show.dart';
import 'live_ini.dart';
import 'show_env.dart';
import 'text_files.dart';
import 'workspace_files.dart';

const _manifest = 'sx_transfer.json';
const _patch = 'fixtures.ini';
const _param = 'param.ini';
const _limit = 128 * 1024 * 1024;
const _journalDirName = 'transfer-journals';
const _maxJournals = 50;
final _journalIdPattern = RegExp(r'^\d{20}-[a-f0-9]{16}$');
final _journalRandom = Random.secure();

class _TransferEnv extends ShowEnv {
  _TransferEnv(super.root);

  @override
  String path(String relative) => super.path(relative == _patch ? 'fixture-patch.input' : relative);
}

/// Result of applying a reviewed transfer or reverting a journal.
class TransferApplyResult {
  const TransferApplyResult({required this.message, this.journalId = '', this.journalPath = '', this.created = 0, this.replaced = 0, this.unchanged = 0});

  final String message, journalId, journalPath;
  final int created, replaced, unchanged;
}

/// Exact planned files and the report the operator approves before writing them.
class ShowTransfer {
  ShowTransfer._(this.kind, this.report, this._files, this._protected, {List<FileEdit> edits = const [], List<FileEdit> relativeEdits = const []})
    : _edits = edits,
      _relativeEdits = relativeEdits;

  final TransferKind kind;
  final TransferReview report;
  final Map<String, List<int>> _files;
  final List<String> _protected;
  final List<FileEdit> _edits;
  final List<FileEdit> _relativeEdits;

  bool get isExisting => kind == TransferKind.exportShow && report.destinationMode == TransferDestination.existing;
  bool get hasChanges => !isExisting || _edits.any((edit) => edit.changed);

  /// Applies the reviewed transfer. Copy transfers create a new destination;
  /// existing-folder exports verify hashes, write an external recovery journal
  /// before touching the show folder, and update each changed file atomically.
  TransferApplyResult apply(
    String revision, {
    String? settingsFolder,
    bool sxOpen = false,
    void Function(ShowEnv target, String action, List<FileEdit> edits)? recordHistory,
  }) {
    if (report.revision != revision) {
      throw ToolError(
        isExisting
            ? 'The source or destination show files changed since review. Review the export again before writing.'
            : 'The transfer changed. Review it again before creating a copy.',
      );
    }
    if (isExisting) {
      return _applyExisting(settingsFolder: settingsFolder, sxOpen: sxOpen, recordHistory: recordHistory);
    }
    final path = _newDestination(kind, report.destination, _protected);
    if (kind == TransferKind.importShow) {
      final file = File(path);
      file.createSync(exclusive: true);
      try {
        file.writeAsBytesSync(_files.values.single, flush: true);
      } on FileSystemException {
        file.deleteSync();
        rethrow;
      }
    } else {
      _createDirectory(path);
      try {
        writeWorkspaceFiles(path, _files);
      } on FileSystemException {
        _deleteCreated(Directory(path), p.dirname(path));
        rethrow;
      }
    }
    return TransferApplyResult(message: 'Created $path');
  }

  TransferApplyResult _applyExisting({
    required String? settingsFolder,
    required bool sxOpen,
    required void Function(ShowEnv target, String action, List<FileEdit> edits)? recordHistory,
  }) {
    if (sxOpen) throw ToolError('ShowXpress is open. Close ShowXpress or queue the export to run after it closes.');
    if (settingsFolder == null || settingsFolder.trim().isEmpty) {
      throw ToolError('Exporting into an existing show folder requires an external settings folder for recovery backups.');
    }
    final dest = _existingShowDestination(report.destination, _protected);
    final changed = <FileEdit>[];
    final changedRel = <FileEdit>[];
    for (var i = 0; i < _edits.length; i++) {
      if (_edits[i].changed) {
        changed.add(_edits[i]);
        changedRel.add(_relativeEdits[i]);
      }
    }
    if (changed.isEmpty) throw ToolError('Every supported file already matches the show folder.');
    for (final rel in changedRel) {
      if (p.basename(rel.path).toLowerCase() == _param) throw ToolError('param.ini is never written by export.');
      if (p.basename(rel.path).toLowerCase() == _patch && !report.includeFixtures) {
        throw ToolError('fixtures.ini requires explicit opt-in before writing.');
      }
    }
    final journalDir = _journalFolder(settingsFolder, ensureOutside: dest);
    _assertNoInterruptedJournal(journalDir, dest);
    final now = DateTime.now().toUtc();
    final id = _newJournalId(now);
    final journalFile = File(p.join(journalDir.path, '$id.gz'));
    final journalChanges = [
      for (final relEdit in changedRel)
        {
          ...relEdit.toJson(),
          'action': relEdit.before == null ? TransferFileAction.create.name : TransferFileAction.replace.name,
          'beforeSha': fileDigest(relEdit.before),
          'afterSha': fileDigest(relEdit.after),
        },
    ];
    void writeJournal({required bool finished}) {
      journalDir.createSync(recursive: true);
      final payload = {
        'id': id,
        'at': now.toIso8601String(),
        'source': report.source,
        'destination': dest,
        'includeFixtures': report.includeFixtures,
        'finished': finished,
        'reverted': false,
        'changes': journalChanges,
      };
      writeBytesSafely(journalFile.path, gzip.encode(utf8.encode(jsonEncode(payload))));
    }

    applyFileEdits(changed, record: () => writeJournal(finished: false));
    writeJournal(finished: true);
    _pruneJournals(journalDir, keep: journalFile.path);
    recordHistory?.call(ShowEnv(dest), 'ShowXpress export', changedRel);
    final created = changedRel.where((e) => e.before == null).length;
    final replaced = changedRel.length - created;
    final unchanged = _relativeEdits.length - changedRel.length;
    return TransferApplyResult(
      message: 'Exported to $dest ($created created, $replaced replaced, $unchanged left alone). Recovery journal saved outside the show folder.',
      journalId: id,
      journalPath: journalFile.path,
      created: created,
      replaced: replaced,
      unchanged: unchanged,
    );
  }
}

/// Stages an import, copy export, or existing-folder ShowXpress export entirely
/// off the source and destination. Re-running this plan at apply detects any
/// intervening source or destination hash changes.
ShowTransfer reviewShowTransfer(
  TransferKind kind,
  String pickedSource,
  String pickedDestination, {
  String previous = '',
  List<String> protected = const [],
  bool bakeMovements = false,
  TransferDestination destinationMode = TransferDestination.copy,
  bool includeFixtures = false,
  bool sxOpen = false,
}) {
  final incoming = kind == TransferKind.importShow;
  final existing = !incoming && destinationMode == TransferDestination.existing;
  if (incoming && destinationMode == TransferDestination.existing) {
    throw ToolError('Import always creates a new standalone .sxshow file.');
  }
  if (!existing && includeFixtures) {
    throw ToolError('Include fixtures.ini is only available when exporting into an existing show folder.');
  }
  final source = _existing(pickedSource, folder: incoming);
  final compare = existing || previous.isEmpty ? '' : _existing(previous, folder: !incoming);
  final showHome = Directory(p.join(homeDir, 'TheLightingController'));
  final blocked = [
    ...protected,
    if (!existing && showHome.existsSync()) showHome.resolveSymbolicLinksSync(),
    if (incoming) source,
    if (!incoming && compare.isNotEmpty) compare,
  ];
  final destination = existing ? _existingShowDestination(pickedDestination, blocked) : _newDestination(kind, pickedDestination, blocked);
  final items = <TransferItem>[];
  final temp = Directory.systemTemp.resolveSymbolicLinksSync();
  final staged = Directory(temp).createTempSync('sx_transfer_');
  try {
    final archive = incoming ? null : _readArchive(source);
    final bytes = incoming ? snapshotWorkspace(source) : workspaceBytes(archive!);
    final sourceHashes = {for (final key in bytes.keys.toList()..sort()) key: fileDigest(bytes[key])};
    final paths = incoming ? _inventory(source) : {...archive!.raw.keys, ...archive.sources.keys.where((key) => key.startsWith('@settings/'))};
    final copy = <String, List<int>>{};
    for (final rel in paths.toList()..sort()) {
      final payload = bytes[rel];
      if (payload != null && _maps(rel)) {
        copy[rel] = payload;
      } else {
        items.add(
          TransferItem(
            rel,
            !incoming && !_protectedFile(rel) && _native(rel) ? TransferDisposition.native : TransferDisposition.skipped,
            _skipReason(rel),
            action: existing ? TransferFileAction.skipped : TransferFileAction.none,
          ),
        );
      }
    }
    for (final rel in const [_patch, 'Live/live.ini']) {
      if (!copy.containsKey(rel)) throw ToolError('The source is missing $rel.');
    }
    validateWorkspaceModels(copy[_patch]!);
    final seen = <String>{};
    for (final rel in copy.keys) {
      if (!seen.add(rel.toLowerCase())) throw ToolError('The show contains two files with the same name.');
    }
    final env = _TransferEnv(staged.path);
    writeWorkspaceFiles(staged.path, {for (final entry in copy.entries) p.relative(env.path(entry.key), from: staged.path): entry.value});
    Directory(p.join(staged.path, 'scenes')).createSync();
    // Filter unsupported references before asking the existing player parser
    // to resolve them from the temporary folder.
    final board = LiveInfo.read(env);
    final unsupported = <String>{};
    final accepted = <String, String>{};
    final names = {for (final file in copy.keys) file.toLowerCase(): file};
    for (final b in board.buttons) {
      final name = b.name.trim();
      final ext = p.extension(name).toLowerCase();
      final candidates = switch (ext) {
        '.scex' => ['scenes/$name'],
        '.gpj' => ['Editor/Generator/projects/$name', 'scenes/$name'],
        _ => const <String>[],
      };
      final found = workspaceName(name) ? candidates.map((rel) => names[rel.toLowerCase()]).nonNulls.firstOrNull : null;
      if (found == null) {
        unsupported.add(b.sec.toLowerCase());
        items.add(TransferItem('Live: ${b.pageName}, ${b.title}', TransferDisposition.skipped, 'Unsupported or missing scene or movement reference.'));
      } else {
        accepted[b.sec.toLowerCase()] = found;
      }
    }
    _rewriteBoard(board, unsupported, {for (final entry in accepted.entries) entry.key: p.basename(entry.value)}, copy);
    final checked = importSxShow(env, now: DateTime.utc(2000));
    final broken = <String, String>{};
    final baked = <String, String>{};
    for (final file in checked.files.values) {
      if (file.error case final reason?) {
        broken[file.rel.toLowerCase()] = reason;
      } else if (file.move case final move?) {
        try {
          final playable = buildMove(file.rel, checked.builtAt, move, checked.patch);
          final rel = names[file.rel.toLowerCase()];
          if (incoming && bakeMovements && rel != null) {
            final scene = _bakeMovement(env, rel, playable, checked.patch);
            if (scene != null) {
              final target = 'scenes/${scene.name}';
              final bytes = utf8.encode(scene.text);
              env.file(target).writeAsBytesSync(bytes);
              copy.remove(rel);
              env.file(rel).deleteSync();
              copy[target] = bytes;
              baked[rel] = target;
            }
          }
        } on PlayerError catch (failure) {
          broken[file.rel.toLowerCase()] = failure.message;
        }
      }
    }
    for (final f in broken.entries) {
      final rel = names[f.key];
      if (rel != null) {
        copy.remove(rel);
        env.file(rel).deleteSync();
        items.add(TransferItem(rel, TransferDisposition.skipped, f.value, action: existing ? TransferFileAction.skipped : TransferFileAction.none));
      }
    }
    final reflected = <String, String>{};
    for (final b in board.buttons) {
      final found = accepted[b.sec.toLowerCase()];
      if (found == null) continue;
      if (broken.containsKey(found.toLowerCase())) {
        unsupported.add(b.sec.toLowerCase());
        items.add(TransferItem('Live: ${b.pageName}, ${b.title}', TransferDisposition.skipped, 'The referenced file could not be read.'));
      } else {
        final target = baked[found] ?? found;
        reflected[b.sec.toLowerCase()] = p.basename(target);
        if (!existing) items.add(TransferItem('Live: ${b.pageName}, ${b.title}', TransferDisposition.mapped, target));
      }
    }
    _rewriteBoard(board, unsupported, reflected, copy);
    final patchNotes = _checkPatch(checked);

    if (existing) {
      return _finishExistingExport(
        source: source,
        destination: destination,
        sourceBoard: LiveInfo.read(env),
        copy: copy,
        items: items,
        sourceHashes: sourceHashes,
        patchNotes: patchNotes,
        includeFixtures: includeFixtures,
        sxOpen: sxOpen,
        blocked: blocked,
      );
    }

    if (!incoming) {
      copy.remove(_patch);
      items.add(
        TransferItem(
          _patch,
          TransferDisposition.skipped,
          'Set up the matching fixture IDs and addresses in ShowXpress before using these files. ${patchNotes.join(' ')}'.trim(),
        ),
      );
    }
    final bakedSources = {for (final entry in baked.entries) entry.value: entry.key};
    final old = compare.isEmpty ? null : _comparison(compare, folder: !incoming);
    for (final entry in copy.entries) {
      final key = entry.key;
      final current = fileDigest(entry.value);
      final prior = old?.hashes[key], base = old?.base[key];
      final conflict = prior != null && prior != current && (base == null || prior != base && current != base);
      final bakedSource = bakedSources[key];
      final detail = switch (key) {
        _patch => 'Patch and fixture IDs in the standalone project. ${patchNotes.join(' ')}'.trim(),
        'Live/live.ini' => 'Supported Live buttons and page settings. Device triggers and remote access settings are omitted.',
        _ when bakedSource != null => '$bakedSource sampled into 50 ms steps. The scene has no generator parameters.',
        _ when incoming && bakeMovements && key.toLowerCase().endsWith('.gpj') =>
          'Kept editable because a short complete cycle could not be baked with this patch.',
        _ when key.toLowerCase().endsWith('.gpj') => 'Supported movement, with its editable parameters.',
        _ => 'Copied byte for byte.',
      };
      items.add(
        TransferItem(
          key,
          conflict ? TransferDisposition.conflict : (bakedSource != null ? TransferDisposition.baked : TransferDisposition.mapped),
          conflict ? 'The previous version stays at $compare. This transfer uses the current source. $detail' : detail,
        ),
      );
    }
    if (old != null) {
      for (final key in old.hashes.keys) {
        if (_maps(key) && (incoming || key != _patch) && !copy.containsKey(key) && !sourceHashes.containsKey(key)) {
          items.add(TransferItem(key, TransferDisposition.conflict, 'Only in the previous transfer, which keeps its copy.'));
        }
      }
    }
    items.add(
      TransferItem(
        incoming ? p.basename(destination) : _manifest,
        TransferDisposition.mapped,
        incoming ? 'New standalone project.' : 'Records the base hashes for the next comparison.',
      ),
    );
    if (!incoming) {
      for (final title in ['Effects, cues and hotkeys', 'Player grid and APC banks', '3D models, venue and calibration', 'DMX output and device settings']) {
        items.add(TransferItem(title, TransferDisposition.native, 'Kept with the SX Studio workspace.'));
      }
    }
    items.sort((a, b) => a.path.toLowerCase().compareTo(b.path.toLowerCase()));
    final payload = incoming
        ? {
            p.basename(destination): utf8.encode(
              jsonEncode(
                buildWorkspaceArchive(
                  env,
                  copy,
                  name: p.basenameWithoutExtension(destination),
                  projectId: fileEditRevision(jsonEncode(['sx-project', destination, sourceHashes]), const []).substring(0, 32),
                  transferBase: {for (final e in copy.entries) e.key: fileDigest(e.value)},
                  now: File(p.join(source, 'Live', 'live.ini')).lastModifiedSync(),
                ).withSources(sourceHashes).toJson(),
              ),
            ),
          }
        : {
            ...copy,
            _manifest: utf8.encode(
              jsonEncode({
                'base': {for (final e in copy.entries) e.key: fileDigest(e.value)},
              }),
            ),
          };
    if (incoming && payload.values.single.length > _limit) throw ToolError('The converted show exceeds 128 MB.');
    final rev = fileEditRevision(jsonEncode([kind.name, source, destination, compare, bakeMovements, items, sourceHashes, old?.hashes, old?.base]), [
      for (final e in payload.entries) FileEdit(e.key, null, e.value),
    ]);
    return ShowTransfer._(
      kind,
      TransferReview(revision: rev, source: source, destination: destination, previous: compare, items: items, bakeMovements: incoming && bakeMovements),
      payload,
      blocked,
    );
  } on PlayerError catch (error) {
    throw ToolError(error.message);
  } on FormatException {
    throw ToolError('The source show contains unreadable data.');
  } on FileSystemException {
    throw ToolError('The source or destination show could not be read.');
  } finally {
    _deleteCreated(staged, temp);
  }
}

ShowTransfer _finishExistingExport({
  required String source,
  required String destination,
  required LiveInfo sourceBoard,
  required Map<String, List<int>> copy,
  required List<TransferItem> items,
  required Map<String, String> sourceHashes,
  required List<String> patchNotes,
  required bool includeFixtures,
  required bool sxOpen,
  required List<String> blocked,
}) {
  // param.ini is never written under any circumstances.
  copy.removeWhere((key, _) => p.basename(key).toLowerCase() == _param);
  final paramPath = p.join(destination, _param);
  final paramSha = fileDigest(fileBytes(paramPath));
  items.removeWhere((item) => item.path.toLowerCase() == _param);
  items.add(
    TransferItem(
      _param,
      TransferDisposition.skipped,
      'Protected application preferences file. Never written by export.',
      action: TransferFileAction.skipped,
      beforeSha: paramSha,
      afterSha: paramSha,
    ),
  );

  // fixtures.ini is excluded unless explicitly opted in.
  final patchTarget = _safeTargetPath(destination, _patch);
  final existingPatchSha = fileDigest(fileBytes(patchTarget));
  if (!includeFixtures) {
    copy.remove(_patch);
    items.add(
      TransferItem(
        _patch,
        TransferDisposition.skipped,
        'Excluded by default to protect the ShowXpress patch. Tick Include fixtures.ini to replace it. ${patchNotes.join(' ')}'.trim(),
        action: TransferFileAction.skipped,
        beforeSha: existingPatchSha,
        afterSha: existingPatchSha,
      ),
    );
  }

  // Merge Live/live.ini in place instead of replacing it with _rewriteBoard output,
  // preserving destination MIDI/OS2L/mobile triggers, page settings, section names,
  // and any destination buttons not present in the source.
  final liveTarget = _safeTargetPath(destination, 'Live/live.ini');
  final liveBeforeBytes = fileBytes(liveTarget);
  final liveBeforeSha = fileDigest(liveBeforeBytes);
  _LiveMergeResult? liveMerge;
  if (copy.containsKey('Live/live.ini') && liveBeforeBytes != null) {
    final destBoard = LiveInfo.read(ShowEnv(destination));
    liveMerge = _mergeExistingLiveIni(sourceBoard, destBoard, destination, liveBeforeBytes);
    items.addAll(liveMerge.buttonItems);
    if (liveMerge.skippedReason != null) {
      copy.remove('Live/live.ini');
      items.add(
        TransferItem(
          'Live/live.ini',
          TransferDisposition.skipped,
          liveMerge.skippedReason!,
          action: TransferFileAction.skipped,
          beforeSha: liveBeforeSha,
          afterSha: liveBeforeSha,
        ),
      );
    } else {
      copy['Live/live.ini'] = liveMerge.mergedBytes!;
    }
  }

  final edits = <FileEdit>[];
  final relativeEdits = <FileEdit>[];
  final baseTargetHashes = <String, String>{_param: paramSha, _patch: existingPatchSha, 'Live/live.ini': liveBeforeSha};
  for (final key in copy.keys.toList()..sort()) {
    final targetPath = _safeTargetPath(destination, key);
    final beforeBytes = fileBytes(targetPath);
    final afterBytes = copy[key]!;
    final beforeSha = fileDigest(beforeBytes);
    final afterSha = fileDigest(afterBytes);
    baseTargetHashes[key] = beforeSha;
    final action = beforeBytes == null
        ? TransferFileAction.create
        : beforeSha == afterSha
        ? TransferFileAction.unchanged
        : TransferFileAction.replace;
    edits.add(FileEdit(targetPath, beforeBytes, afterBytes));
    relativeEdits.add(FileEdit(key, beforeBytes, afterBytes));
    final String detail;
    if (key == 'Live/live.ini' && liveMerge != null) {
      final summary = '${liveMerge.added} added, ${liveMerge.changed} changed, ${liveMerge.unchanged} unchanged, ${liveMerge.leftAlone} left alone';
      detail = action == TransferFileAction.unchanged
          ? 'Already identical on disk after merge ($summary); left alone. Destination device triggers, MIDI, OS2L, mobile settings and section names kept.'
          : 'Merged Live/live.ini ($summary). Destination device triggers, MIDI, OS2L, mobile settings and section names kept.';
    } else {
      final baseDetail = switch (key) {
        _patch => 'Included by explicit opt-in. Replaces fixtures.ini in the show folder. ${patchNotes.join(' ')}'.trim(),
        'Live/live.ini' => 'Supported Live buttons and page settings.',
        _ when key.toLowerCase().endsWith('.gpj') => 'Supported movement, with its editable parameters.',
        _ => 'Static scene, group or fixture profile file.',
      };
      detail = switch (action) {
        TransferFileAction.create => 'New file to create. $baseDetail',
        TransferFileAction.replace => 'Existing file to replace. $baseDetail',
        TransferFileAction.unchanged => 'Already identical on disk; left alone.',
        _ => baseDetail,
      };
    }
    items.add(TransferItem(key, TransferDisposition.mapped, detail, action: action, beforeSha: beforeSha, afterSha: afterSha));
  }
  for (final title in ['Effects, cues and hotkeys', 'Player grid and APC banks', '3D models, venue and calibration', 'DMX output and device settings']) {
    items.add(TransferItem(title, TransferDisposition.native, 'Kept with the SX Studio workspace.'));
  }
  int rank(TransferItem item) {
    if (item.action == TransferFileAction.replace) return 0;
    if (item.action == TransferFileAction.create) return 1;
    if (item.action == TransferFileAction.none &&
        (item.detail.startsWith('Changed file:') || item.detail.startsWith('Updated button') || item.detail.startsWith('Added button'))) {
      return 2;
    }
    if (item.action == TransferFileAction.skipped) return 3;
    if (item.action == TransferFileAction.none && item.detail.startsWith('Left alone, not in the source')) return 4;
    if (item.action == TransferFileAction.unchanged) return 5;
    return 6;
  }

  items.sort((a, b) {
    final byAction = rank(a).compareTo(rank(b));
    return byAction != 0 ? byAction : a.path.toLowerCase().compareTo(b.path.toLowerCase());
  });
  final rev = fileEditRevision(
    jsonEncode([TransferKind.exportShow.name, TransferDestination.existing.name, source, destination, includeFixtures, sourceHashes, baseTargetHashes]),
    edits,
  );
  return ShowTransfer._(
    TransferKind.exportShow,
    TransferReview(
      revision: rev,
      source: source,
      destination: destination,
      items: items,
      destinationMode: TransferDestination.existing,
      includeFixtures: includeFixtures,
      sxOpen: sxOpen,
    ),
    copy,
    blocked,
    edits: edits,
    relativeEdits: relativeEdits,
  );
}

/// Lists recovery journals stored outside the ShowXpress show folder, newest first.
List<TransferJournalInfo> listTransferJournals(String settingsFolder, {String destination = ''}) {
  final dir = _journalFolder(settingsFolder);
  if (!dir.existsSync()) return const [];
  final filterDest = destination.trim().isEmpty
      ? ''
      : (Directory(destination.trim()).existsSync() ? Directory(destination.trim()).resolveSymbolicLinksSync() : p.normalize(p.absolute(destination.trim())));
  final files = _journalFiles(dir).toList()..sort((a, b) => b.path.compareTo(a.path));
  final out = <TransferJournalInfo>[];
  for (final file in files) {
    final Json raw;
    try {
      raw = _readJournal(file);
    } on Object {
      continue;
    }
    final dest = raw.str('destination');
    if (filterDest.isNotEmpty && !p.equals(dest, filterDest)) continue;
    out.add(
      TransferJournalInfo(
        id: raw.str('id'),
        at: raw.str('at'),
        source: raw.str('source'),
        destination: dest,
        finished: raw.boolean('finished'),
        reverted: raw.boolean('reverted'),
        includeFixtures: raw.boolean('includeFixtures'),
        files: [
          for (final c in raw.list('changes', (j) => j))
            TransferJournalFile(
              path: c.str('path'),
              action: TransferFileAction.values.asNameMap()[c.str('action')] ?? TransferFileAction.replace,
              beforeSha: c.str('beforeSha'),
              afterSha: c.str('afterSha'),
            ),
        ],
        journalPath: file.path,
      ),
    );
  }
  return out;
}

/// Validates and builds the reverse file plan for a saved recovery journal.
({File journalFile, Json raw, String destination, List<FileEdit> edits, List<FileEdit> relativeEdits}) _prepareRevert(String settingsFolder, String id) {
  if (!_journalIdPattern.hasMatch(id)) throw ToolError('Unknown transfer recovery journal.');
  final dir = _journalFolder(settingsFolder);
  final journalFile = File(p.join(dir.path, '$id.gz'));
  if (FileSystemEntity.typeSync(journalFile.path, followLinks: false) != FileSystemEntityType.file) {
    throw ToolError('Unknown transfer recovery journal.');
  }
  final raw = _readJournal(journalFile);
  if (raw.boolean('reverted')) throw ToolError('This export was already reverted.');
  final dest = raw.str('destination');
  if (dest.isEmpty || FileSystemEntity.typeSync(dest, followLinks: false) != FileSystemEntityType.directory) {
    throw ToolError('The exported show folder could not be found.');
  }
  final canonicalDest = Directory(dest).resolveSymbolicLinksSync();
  if (p.equals(canonicalDest, dir.path) || p.isWithin(canonicalDest, dir.path)) {
    throw ToolError('Recovery journal must stay outside the show folder.');
  }
  final edits = <FileEdit>[];
  final relativeEdits = <FileEdit>[];
  for (final change in raw.list('changes', FileEdit.fromJson)) {
    final targetPath = _safeTargetPath(canonicalDest, change.path);
    final forward = FileEdit(targetPath, change.before, change.after);
    if (forward.current) continue; // Already at pre-export bytes (e.g. partial write).
    final reverse = forward.reverse();
    if (!reverse.current) {
      throw ToolError('${p.basename(change.path)} changed after this export. Review the show folder before reverting.');
    }
    edits.add(reverse);
    relativeEdits.add(change.reverse());
  }
  return (journalFile: journalFile, raw: raw, destination: canonicalDest, edits: edits, relativeEdits: relativeEdits);
}

/// Checks whether a queued revert still matches disk before draining.
String? checkTransferRevert(String settingsFolder, String id) {
  try {
    _prepareRevert(settingsFolder, id);
    return null;
  } on ToolError catch (error) {
    return error.message;
  } on FileSystemException {
    return 'The exported show folder could not be checked. Review the recovery journal again.';
  }
}

/// Reverts an existing-folder export from its external recovery journal.
TransferApplyResult revertTransferJournal(
  String settingsFolder,
  String id, {
  bool sxOpen = false,
  void Function(ShowEnv target, String action, List<FileEdit> edits)? recordHistory,
}) {
  if (sxOpen) throw ToolError('ShowXpress is open. Close ShowXpress or queue the revert to run after it closes.');
  final plan = _prepareRevert(settingsFolder, id);
  applyFileEdits(plan.edits);
  final updated = {...plan.raw, 'reverted': true, 'revertedAt': DateTime.now().toUtc().toIso8601String()};
  writeBytesSafely(plan.journalFile.path, gzip.encode(utf8.encode(jsonEncode(updated))));
  if (plan.relativeEdits.isNotEmpty) {
    recordHistory?.call(ShowEnv(plan.destination), 'Revert ShowXpress export', plan.relativeEdits);
  }
  return TransferApplyResult(message: 'Reverted ${plan.edits.length} file(s) in ${plan.destination}.', journalId: id, journalPath: plan.journalFile.path);
}

String _resolvedDir(String path) {
  final dir = Directory(path);
  if (dir.existsSync()) return dir.resolveSymbolicLinksSync();
  final parent = p.dirname(path);
  if (p.equals(parent, path)) return path;
  return p.join(_resolvedDir(parent), p.basename(path));
}

Directory _journalFolder(String settingsFolder, {String? ensureOutside}) {
  final base = _resolvedDir(p.normalize(p.absolute(settingsFolder)));
  final folder = _resolvedDir(p.join(base, _journalDirName));
  if (!p.isWithin(base, folder)) throw ToolError('The recovery journal folder points outside SX Studio settings.');
  if (ensureOutside != null && (p.equals(ensureOutside, folder) || p.isWithin(ensureOutside, folder))) {
    throw ToolError('Recovery backups must be stored outside the show folder.');
  }
  return Directory(folder);
}

Iterable<File> _journalFiles(Directory folder) => folder
    .listSync(followLinks: false)
    .whereType<File>()
    .where((file) => p.extension(file.path) == '.gz' && _journalIdPattern.hasMatch(p.basenameWithoutExtension(file.path)));

Json _readJournal(File file) => jsonDecode(utf8.decode(gzip.decode(file.readAsBytesSync()))) as Json;

String _newJournalId(DateTime at) {
  final micros = at.microsecondsSinceEpoch.toString().padLeft(20, '0');
  final salt = [for (var i = 0; i < 8; i++) _journalRandom.nextInt(256).toRadixString(16).padLeft(2, '0')].join();
  return '$micros-$salt';
}

void _assertNoInterruptedJournal(Directory journalDir, String dest) {
  if (!journalDir.existsSync()) return;
  for (final file in _journalFiles(journalDir)) {
    final Json raw;
    try {
      raw = _readJournal(file);
    } on Object {
      continue;
    }
    if (raw.boolean('finished') || raw.boolean('reverted') || !p.equals(raw.str('destination'), dest)) continue;
    final changes = raw.list('changes', FileEdit.fromJson).map((c) => FileEdit(_safeTargetPath(dest, c.path), c.before, c.after)).toList();
    if (changes.any((e) => !e.current) && changes.any((e) => !e.reverse().current)) {
      throw ToolError('An earlier export to this show folder did not finish. Inspect or revert recovery journal ${raw.str('id')} before exporting again.');
    }
  }
}

void _pruneJournals(Directory folder, {required String keep}) {
  final files = _journalFiles(folder).toList()..sort((a, b) => a.path.compareTo(b.path));
  var count = files.length;
  for (final file in files) {
    if (count <= _maxJournals) break;
    if (file.path == keep) continue;
    try {
      file.deleteSync();
      count--;
    } on FileSystemException {
      // Leave pruning retry for the next transfer.
    }
  }
}

String _safeTargetPath(String destination, String relative) {
  if (p.isAbsolute(relative) || relative.split('/').any((part) => part.isEmpty || part == '.' || part == '..')) {
    throw ToolError('Export contains an invalid target path: $relative');
  }
  if (p.basename(relative).toLowerCase() == _param) throw ToolError('param.ini is never written by export.');
  final target = p.normalize(p.join(destination, relative));
  if (!p.isWithin(destination, target)) throw ToolError('Export path escapes the destination show folder.');
  for (var current = target; !p.equals(current, destination); current = p.dirname(current)) {
    if (FileSystemEntity.typeSync(current, followLinks: false) == FileSystemEntityType.link) {
      throw ToolError('Export will not write through a symbolic link: $relative');
    }
  }
  return target;
}

String _existingShowDestination(String path, List<String> protected) {
  if (!p.isAbsolute(path.trim())) throw ToolError('Enter a full destination show folder path on the laptop.');
  final selected = p.normalize(path.trim());
  if (FileSystemEntity.typeSync(selected, followLinks: false) != FileSystemEntityType.directory) {
    throw ToolError('Choose an existing ShowXpress show folder.');
  }
  final dest = Directory(selected).resolveSymbolicLinksSync();
  if (!File(p.join(dest, 'Live', 'live.ini')).existsSync()) {
    throw ToolError('Choose an existing ShowXpress show folder (Live/live.ini not found).');
  }
  if (protected.any((root) => p.equals(root, dest) || p.isWithin(root, dest) || p.isWithin(dest, root))) {
    throw ToolError('Choose a ShowXpress show folder outside SX Studio settings and internal workspace files.');
  }
  return dest;
}

PreparedLook? _bakeMovement(ShowEnv env, String path, Move move, Map<String, int> patch) {
  const tick = 50;
  const maxSteps = 256; // The existing .scex writer's limit.
  if (move.unpatched > 0) return null;
  final sections = [?move.pt, ...move.vals];
  var period = tick;
  for (final section in sections) {
    final duration = section.dur;
    if (!duration.isFinite || duration > tick * maxSteps || duration % tick != 0) return null;
    final ms = duration.toInt();
    period = period ~/ period.gcd(ms) * ms;
    if (period > tick * maxSteps) return null;
  }
  final ids = {for (final entry in patch.entries) entry.value - 1: entry.key};
  final names = [
    if (move.pt != null) ...['pan', 'upan', 'tilt', 'utilt'],
    for (final value in move.vals) value.name,
  ];
  final channels = <String, (int, Set<int>)>{};
  final used = <int>{};
  for (final head in move.heads) {
    final indices = names.map((name) => head.ix[name]).nonNulls.toSet();
    if (indices.isEmpty) continue;
    if (indices.any((index) => head.a0 + index >= dmxFrameSize || !used.add(head.a0 + index))) return null;
    channels[ids[head.a0]!] = (head.a0, indices);
  }
  if (channels.isEmpty || used.length * (period ~/ tick) > 65536) return null;
  final stem = p.basenameWithoutExtension(path);
  final frame = Uint8List(dmxFrameSize);
  try {
    return prepareLook(
      env,
      LookDraft(
        name: '$stem baked.scex',
        steps: [
          for (var elapsed = 0; elapsed < period; elapsed += tick)
            () {
              evalMove(move, elapsed.toDouble(), frame);
              return LookStep(
                len: tick ~/ 10,
                f: {
                  for (final MapEntry(key: id, value: (address, indices)) in channels.entries)
                    id: [
                      for (final index in indices) [index, frame[address + index]],
                    ],
                },
              );
            }(),
        ],
      ),
    );
  } on ToolError {
    return null;
  } on UnsupportedError {
    return null;
  }
}

bool _maps(String key) =>
    ['fixtures.ini', 'Live/live.ini', 'Editor/groups.ini'].contains(key) ||
    (workspaceFile(key) && (key.startsWith('fixtures/') || key.startsWith('scenes/') || key.startsWith('Editor/Generator/projects/')));

bool _native(String key) => workspaceFile(key) || key.startsWith('@settings/') || key.toLowerCase().contains('gdtf') || key.toLowerCase().endsWith('.mvr');

bool _protectedFile(String rel) => const {_param, _patch}.contains(p.basename(rel).toLowerCase());

String _skipReason(String path) => switch (p.basename(path).toLowerCase()) {
  _param => 'Application preferences and remote settings are outside the transfer.',
  _patch => 'ShowXpress patch or placement settings stay with the source.',
  _ when _native(path) => 'Project-specific metadata stays in the source.',
  _ => 'Timeline, media, device mapping or another format outside the supported show files.',
};

Set<String> _inventory(String path) => {
  for (final e in Directory(path).listSync(recursive: true, followLinks: false))
    if (e is! Directory) p.relative(e.path, from: path).replaceAll(r'\', '/'),
};

SxShow _readArchive(String path) {
  if (p.extension(path).toLowerCase() != '.sxshow') throw ToolError('Choose a standalone .sxshow file.');
  if (File(path).lengthSync() > _limit) throw ToolError('The standalone show exceeds 128 MB.');
  return SxShow.read(path);
}

({Map<String, String> hashes, Map<String, String> base}) _comparison(String path, {required bool folder}) {
  if (!folder) {
    final old = _readArchive(path);
    return (hashes: {for (final e in workspaceBytes(old).entries) e.key: fileDigest(e.value)}, base: old.transferBase);
  }
  final meta = File(p.join(path, _manifest));
  final Object? manifest = meta.existsSync() ? jsonDecode(readText(meta.path)) : const <String, Object?>{};
  if (manifest is! Json) throw const FormatException('Invalid transfer manifest');
  final body = manifest.obj('base');
  return (
    hashes: {for (final entry in snapshotWorkspace(path).entries) entry.key: fileDigest(entry.value)},
    base: {for (final e in body.entries) e.key: '${e.value}'},
  );
}

String _existing(String path, {required bool folder}) {
  if (!p.isAbsolute(path.trim())) throw ToolError('Enter a full source path on the laptop.');
  final selected = p.normalize(path.trim());
  if (FileSystemEntity.typeSync(selected, followLinks: false) != (folder ? FileSystemEntityType.directory : FileSystemEntityType.file)) {
    throw ToolError(folder ? 'Choose an existing show folder.' : 'Choose an existing .sxshow file.');
  }
  return folder ? Directory(selected).resolveSymbolicLinksSync() : File(selected).resolveSymbolicLinksSync();
}

String _newDestination(TransferKind kind, String path, List<String> protected) {
  if (!p.isAbsolute(path.trim())) throw ToolError('Enter a full destination path on the laptop.');
  final wanted = p.normalize(path.trim());
  final name = p.basename(wanted);
  if (!workspaceName(name)) throw ToolError('Choose a valid file or folder name.');
  if (kind == TransferKind.importShow && p.extension(name).toLowerCase() != '.sxshow') throw ToolError('The new file name must end in .sxshow.');
  final parent = Directory(p.dirname(wanted));
  if (!parent.existsSync()) throw ToolError('Choose an existing parent folder and a new name.');
  final dest = p.join(parent.resolveSymbolicLinksSync(), name);
  if (_protectedFile(name)) throw ToolError('Choose a different destination name.');
  if (FileSystemEntity.typeSync(dest, followLinks: false) != FileSystemEntityType.notFound) {
    throw ToolError('Choose a new destination. That file or folder already exists.');
  }
  if (enclosingShowFolder(dest) != null || protected.any((root) => p.equals(root, dest) || p.isWithin(root, dest))) {
    throw ToolError('Choose a new destination outside the ShowXpress show and previous transfer.');
  }
  return dest;
}

List<String> _checkPatch(SxShow show) {
  final notes = [...show.rig.notes];
  final channels = <int>{};
  final ids = <String>{};
  for (final f in show.rig.fixtures) {
    if (f.address == 0) continue;
    if (f.id.isNotEmpty && !ids.add(f.id)) throw ToolError('The patch has more than one fixture with ID ${f.id}.');
    final length = (show.rig.profiles[f.model]?.channels.length ?? 1) * f.quantity.clamp(1, 8192);
    final end = f.address + length - 1;
    if (f.address < 1 || end > dmxFrameSize) throw ToolError('${f.name} exceeds the supported DMX address range.');
    var overlap = false;
    for (var channel = f.address; channel <= end; channel++) {
      if (!channels.add(channel)) overlap = true;
    }
    if (overlap) notes.add('${f.name} overlaps another fixture on DMX.');
  }
  return notes.toSet().toList();
}

/// Exact set of ShowXpress device, MIDI, OS2L, and remote-access lines stripped
/// by [_rewriteBoard] and preserved in place during existing-folder merges.
final _localLineRx = RegExp(r'^\s*(?:trigger_(?!keyboard\s*=)[^=]+|[^=]*(?:midi|os2l)[^=]*|live_mobile[^=]*|allow_live_mobile)\s*=', caseSensitive: false);

const _portableButtonKeys = ['masterspeedfader', 'speed', 'bpm_trigger', 'beats', 'trigger_keyboard'];

typedef _LiveMergeResult = ({
  List<int>? mergedBytes,
  String? skippedReason,
  List<TransferItem> buttonItems,
  int added,
  int changed,
  int unchanged,
  int leftAlone,
});

_LiveMergeResult _mergeExistingLiveIni(LiveInfo source, LiveInfo dest, String destination, List<int> destBeforeBytes) {
  _LiveMergeResult skip(String reason) => (mergedBytes: null, skippedReason: reason, buttonItems: const [], added: 0, changed: 0, unchanged: 0, leftAlone: 0);

  // 1. Validate destination live.ini integrity (no duplicate sections, every button has a page header).
  final seenDestSecs = <String>{};
  for (final (secName, _) in dest.sections) {
    final key = secName.trim().toLowerCase();
    if (!seenDestSecs.add(key)) {
      return skip('Live/live.ini could not be merged cleanly: duplicate section [$secName] in destination.');
    }
  }
  for (final b in dest.buttons) {
    if (!dest.pages.containsKey(b.page)) {
      return skip('Live/live.ini could not be merged cleanly: page ${b.page} header is missing in destination.');
    }
  }

  // 2. Map source pages to destination pages (by page number + compatible name, fallback unique name).
  final sourcePages = <int>{...source.pages.keys, for (final b in source.buttons) b.page}.toList()..sort();
  final destByName = <String, List<int>>{};
  for (final entry in dest.pages.entries) {
    final name = entry.value.trim().toLowerCase();
    if (name.isNotEmpty) destByName.putIfAbsent(name, () => []).add(entry.key);
  }
  final pageMap = <int, int?>{};
  final usedDestPages = <int>{};
  for (final sp in sourcePages) {
    final sName = (source.pages[sp] ?? '').trim();
    int? target;
    if (dest.pages.containsKey(sp)) {
      final dName = (dest.pages[sp] ?? '').trim();
      if (sName.isEmpty || dName.isEmpty || sName.toLowerCase() == dName.toLowerCase()) {
        target = sp;
      } else {
        final byName = destByName[sName.toLowerCase()] ?? const [];
        if (byName.length == 1) {
          target = byName.single;
        } else {
          return skip('Live/live.ini could not be merged cleanly: source page $sp ($sName) does not match destination page $sp ($dName).');
        }
      }
    } else if (sName.isNotEmpty) {
      final byName = destByName[sName.toLowerCase()] ?? const [];
      if (byName.length == 1) {
        target = byName.single;
      } else if (byName.length > 1) {
        return skip('Live/live.ini could not be merged cleanly: multiple destination pages match $sName.');
      }
    }
    if (target != null && !usedDestPages.add(target)) {
      return skip('Live/live.ini could not be merged cleanly: multiple source pages map to destination page $target.');
    }
    pageMap[sp] = target;
  }

  // Mutable copy of destination live.ini lines (preserving BOM, line endings, and all non-button sections).
  final mergedIni = LiveIni.read(ShowEnv(destination));
  final buttonItems = <TransferItem>[];
  var added = 0, changed = 0, unchanged = 0, leftAlone = 0;

  String pageLabel(int pageNum, Map<int, String> pages) {
    final name = (pages[pageNum] ?? '').trim();
    return name.isNotEmpty ? name : 'Page $pageNum';
  }

  (int, int)? buttonCell(LiveButton b) {
    final line = int.tryParse((b.keys['line'] ?? '').trim());
    final col = int.tryParse((b.keys['column'] ?? '').trim());
    if (line == null || col == null || line < 1 || col < 1) return null;
    return (line, col);
  }

  // Track every keyboard trigger in use across all pages (case-insensitive)
  // so matched and appended buttons never steal another button's shortcut.
  final usedKeys = <String, ({String page, String sec})>{};
  for (final d in dest.buttons) {
    final key = (d.keys['trigger_keyboard'] ?? '').trim();
    if (key.isEmpty) continue;
    usedKeys.putIfAbsent(key.toLowerCase(), () => (page: pageLabel(d.page, dest.pages), sec: d.sec));
  }

  final keyboardKeyRx = RegExp(r'^\s*trigger_keyboard\s*=', caseSensitive: false);

  List<String> cleanSourceButtonLines(LiveButton s, {bool omitKeyboard = false}) {
    final se = source.ini.findSection(s.sec);
    final out = <String>[];
    var hasName = false;
    if (se != null) {
      for (var i = se.$1 + 1; i < se.$2; i++) {
        final line = source.ini.lines[i];
        if (line.trim().isEmpty || _localLineRx.hasMatch(line)) continue;
        if (omitKeyboard && keyboardKeyRx.hasMatch(line)) continue;
        if (RegExp(r'^name\s*=', caseSensitive: false).hasMatch(line)) {
          out.add('name = ${s.name.trim()}');
          hasName = true;
        } else {
          out.add(line);
        }
      }
    }
    if (!hasName && s.name.trim().isNotEmpty) out.insert(0, 'name = ${s.name.trim()}');
    return out;
  }

  String withNote(String detail, String? note) {
    if (note == null || note.isEmpty) return detail;
    final stem = detail.endsWith('.') ? detail.substring(0, detail.length - 1) : detail;
    return '$stem; $note.';
  }

  int pageInsertEnd(int dp) {
    String? lastSec;
    final btnRx = RegExp('^page${dp}_button(\\d+)\$', caseSensitive: false);
    final hdrRx = RegExp(r'^\[(.+)\]\s*$');
    for (final line in mergedIni.lines) {
      final m = hdrRx.firstMatch(line);
      if (m == null) continue;
      final name = m[1]!;
      if (name.toLowerCase() == 'page$dp' || btnRx.hasMatch(name)) lastSec = name;
    }
    if (lastSec != null) {
      final se = mergedIni.findSection(lastSec);
      if (se != null) return se.$2;
    }
    var end = mergedIni.lines.length;
    while (end > 0 && mergedIni.lines[end - 1].trim().isEmpty) {
      end--;
    }
    return end;
  }

  // 3. Merge buttons on each matched page.
  for (final sp in sourcePages) {
    final dp = pageMap[sp];
    if (dp == null) continue;
    final srcBtns = source.buttons.where((b) => b.page == sp).toList();
    final destBtns = dest.buttons.where((b) => b.page == dp).toList();
    final destPageName = (dest.pages[dp] ?? '').trim().isNotEmpty ? dest.pages[dp]!.trim() : 'Page $dp';

    // Reject duplicate source buttons with identical (file, title) on the same page.
    final seenSrcKeys = <String>{};
    for (final s in srcBtns) {
      final sig = '${s.name.trim().toLowerCase()}|${s.title.trim().toLowerCase()}';
      if (!seenSrcKeys.add(sig)) {
        return skip('Live/live.ini could not be merged cleanly: source page $sp has duplicate buttons for ${s.name.isNotEmpty ? s.name : s.title}.');
      }
    }

    final matchedDest = <String>{};
    final matchedSrc = <int>{};
    final pairs = <(LiveButton src, LiveButton dest)>[];

    // Pass 1: Match by scene/movement file name on the page (disambiguate by title if needed).
    for (var i = 0; i < srcBtns.length; i++) {
      final s = srcBtns[i];
      final sFile = s.name.trim().toLowerCase();
      if (sFile.isEmpty) continue;
      final cands = [
        for (final d in destBtns)
          if (!matchedDest.contains(d.sec.toLowerCase()) && d.name.trim().toLowerCase() == sFile) d,
      ];
      if (cands.length == 1) {
        matchedSrc.add(i);
        matchedDest.add(cands.single.sec.toLowerCase());
        pairs.add((s, cands.single));
      } else if (cands.length > 1) {
        final sTitle = s.title.trim().toLowerCase();
        final byTitle = [
          for (final d in cands)
            if (d.title.trim().toLowerCase() == sTitle) d,
        ];
        if (byTitle.length == 1) {
          matchedSrc.add(i);
          matchedDest.add(byTitle.single.sec.toLowerCase());
          pairs.add((s, byTitle.single));
        } else {
          return skip('Live/live.ini could not be merged cleanly: page $dp ($destPageName) has multiple buttons matching ${s.name}.');
        }
      }
    }

    // Pass 2: Fallback match by title for remaining unmatched source buttons (catches changed file).
    for (var i = 0; i < srcBtns.length; i++) {
      if (matchedSrc.contains(i)) continue;
      final s = srcBtns[i];
      final sTitle = s.title.trim().toLowerCase();
      if (sTitle.isEmpty) continue;
      final cands = [
        for (final d in destBtns)
          if (!matchedDest.contains(d.sec.toLowerCase()) && d.title.trim().toLowerCase() == sTitle) d,
      ];
      if (cands.length == 1) {
        matchedSrc.add(i);
        matchedDest.add(cands.single.sec.toLowerCase());
        pairs.add((s, cands.single));
      } else if (cands.length > 1) {
        return skip('Live/live.ini could not be merged cleanly: page $dp ($destPageName) has multiple buttons titled ${s.title}.');
      }
    }

    // Update matched buttons in place (keeping destination section name and all device/remote/layout keys).
    for (final (s, d) in pairs) {
      var fileChanged = false;
      var otherChanged = false;
      String? keyNote;
      final sFile = s.name.trim(), dFile = d.name.trim();
      if (sFile.isNotEmpty && sFile.toLowerCase() != dFile.toLowerCase()) {
        mergedIni.setKey(d.sec, 'name', sFile, after: const ['column', 'line']);
        fileChanged = true;
      }
      final sTitle = s.title.trim(), dTitle = d.title.trim();
      if (sTitle.isNotEmpty && sTitle != dTitle) {
        mergedIni.setKey(d.sec, 'title', sTitle, after: const ['name']);
        otherChanged = true;
      }
      for (final k in _portableButtonKeys) {
        final sv = (s.keys[k] ?? '').trim();
        final dv = (d.keys[k] ?? '').trim();
        if (k == 'trigger_keyboard') {
          if (sv == dv) continue;
          if (sv.isNotEmpty) {
            final owner = usedKeys[sv.toLowerCase()];
            if (owner != null && owner.sec.toLowerCase() != d.sec.toLowerCase()) {
              keyNote = 'keyboard key $sv left off, already used by ${owner.page}, ${owner.sec}';
              continue;
            }
            if (dv.isNotEmpty && dv.toLowerCase() != sv.toLowerCase() && usedKeys[dv.toLowerCase()]?.sec.toLowerCase() == d.sec.toLowerCase()) {
              usedKeys.remove(dv.toLowerCase());
            }
            usedKeys[sv.toLowerCase()] = (page: destPageName, sec: d.sec);
            mergedIni.setKey(d.sec, k, sv, after: const ['masterspeedfader', 'beats', 'bpm_trigger', 'speed', 'color', 'title', 'name']);
          } else {
            if (dv.isNotEmpty && usedKeys[dv.toLowerCase()]?.sec.toLowerCase() == d.sec.toLowerCase()) {
              usedKeys.remove(dv.toLowerCase());
            }
            mergedIni.removeKeys(d.sec, '^${RegExp.escape(k)}\$');
          }
          otherChanged = true;
          continue;
        }
        if (sv == dv) continue;
        if (sv.isNotEmpty) {
          mergedIni.setKey(d.sec, k, sv, after: const ['masterspeedfader', 'beats', 'bpm_trigger', 'speed', 'color', 'title', 'name']);
        } else {
          mergedIni.removeKeys(d.sec, '^${RegExp.escape(k)}\$');
        }
        otherChanged = true;
      }
      final labelTitle = sTitle.isNotEmpty ? sTitle : (dTitle.isNotEmpty ? dTitle : d.sec);
      final label = 'Live: $destPageName, ${d.sec} ($labelTitle)';
      if (fileChanged) {
        changed++;
        buttonItems.add(
          TransferItem(label, TransferDisposition.mapped, withNote('Changed file: $dFile to $sFile (kept ${d.sec} and device triggers).', keyNote)),
        );
      } else if (otherChanged) {
        changed++;
        buttonItems.add(TransferItem(label, TransferDisposition.mapped, withNote('Updated button settings (kept ${d.sec} and device triggers).', keyNote)));
      } else {
        unchanged++;
        buttonItems.add(TransferItem(label, TransferDisposition.mapped, withNote('Unchanged button ($dFile).', keyNote)));
      }
    }

    // Append unmatched new source buttons at the end of destination page dp,
    // avoiding grid cell collisions and duplicate keyboard triggers.
    final occupied = <(int, int)>{};
    var maxDestLine = 0;
    var rowWidth = 1;
    for (final d in destBtns) {
      final cell = buttonCell(d);
      if (cell == null) continue;
      occupied.add(cell);
      if (cell.$1 > maxDestLine) maxDestLine = cell.$1;
      if (cell.$2 > rowWidth) rowWidth = cell.$2;
    }

    (int, int) nextFreeCell() {
      var row = maxDestLine + 1;
      while (true) {
        for (var col = 1; col <= rowWidth; col++) {
          if (!occupied.contains((row, col))) return (row, col);
        }
        row++;
      }
    }

    var maxBtn = destBtns.fold(0, (m, b) => b.btn > m ? b.btn : m);
    final oldNb = int.tryParse((mergedIni.keys('page$dp')['nb_buttons'] ?? '').trim()) ?? 0;
    if (oldNb > maxBtn) maxBtn = oldNb;
    var addedOnPage = 0;
    for (var i = 0; i < srcBtns.length; i++) {
      if (matchedSrc.contains(i)) continue;
      final s = srcBtns[i];
      final nextBtn = ++maxBtn;
      final newSec = 'page${dp}_button$nextBtn';
      final sk = (s.keys['trigger_keyboard'] ?? '').trim();
      var omitKeyboard = false;
      String? keyNote;
      if (sk.isNotEmpty) {
        final owner = usedKeys[sk.toLowerCase()];
        if (owner != null) {
          omitKeyboard = true;
          keyNote = 'keyboard key $sk left off, already used by ${owner.page}, ${owner.sec}';
        } else {
          usedKeys[sk.toLowerCase()] = (page: destPageName, sec: newSec);
        }
      }
      final insertAt = pageInsertEnd(dp);
      mergedIni.lines.insertAll(insertAt, ['[$newSec]', ...cleanSourceButtonLines(s, omitKeyboard: omitKeyboard)]);
      final srcCell = buttonCell(s);
      String detail;
      if (srcCell != null && !occupied.contains(srcCell)) {
        occupied.add(srcCell);
        detail = 'Added button for ${s.name.trim()}.';
      } else {
        final (placedLine, placedCol) = nextFreeCell();
        occupied.add((placedLine, placedCol));
        mergedIni.setKey(newSec, 'line', '$placedLine');
        mergedIni.setKey(newSec, 'column', '$placedCol', after: const ['line']);
        detail = srcCell != null
            ? 'Added button for ${s.name.trim()} (moved to line $placedLine, column $placedCol, its spot was taken).'
            : 'Added button for ${s.name.trim()} (placed at line $placedLine, column $placedCol).';
      }
      added++;
      addedOnPage++;
      final labelTitle = s.title.trim().isNotEmpty ? s.title.trim() : newSec;
      buttonItems.add(TransferItem('Live: $destPageName, $newSec ($labelTitle)', TransferDisposition.mapped, withNote(detail, keyNote)));
    }
    if (addedOnPage > 0) {
      mergedIni.setKey('page$dp', 'nb_buttons', '$maxBtn', after: const ['live_mobile', 'swap', 'name']);
    }

    // Never delete unmatched destination buttons; report them clearly as left alone.
    for (final d in destBtns) {
      if (matchedDest.contains(d.sec.toLowerCase())) continue;
      leftAlone++;
      final labelTitle = d.title.trim().isNotEmpty ? d.title.trim() : d.sec;
      buttonItems.add(TransferItem('Live: $destPageName, ${d.sec} ($labelTitle)', TransferDisposition.mapped, 'Left alone, not in the source.'));
    }
  }

  // 4. Destination pages absent from the source stay untouched; list their buttons as left alone.
  final destPagesSorted = dest.pages.keys.toList()..sort();
  for (final dp in destPagesSorted) {
    if (usedDestPages.contains(dp)) continue;
    final destPageName = (dest.pages[dp] ?? '').trim().isNotEmpty ? dest.pages[dp]!.trim() : 'Page $dp';
    for (final d in dest.buttons.where((b) => b.page == dp)) {
      leftAlone++;
      final labelTitle = d.title.trim().isNotEmpty ? d.title.trim() : d.sec;
      buttonItems.add(TransferItem('Live: $destPageName, ${d.sec} ($labelTitle)', TransferDisposition.mapped, 'Left alone, not in the source.'));
    }
  }

  // 5. Append brand-new source pages at the end of destination live.ini.
  var maxPage = dest.pages.keys.fold(0, (m, pageNum) => pageNum > m ? pageNum : m);
  final oldPageCount = int.tryParse((mergedIni.keys('page')['number'] ?? '').trim()) ?? 0;
  if (oldPageCount > maxPage) maxPage = oldPageCount;
  var addedPages = 0;
  for (final sp in sourcePages) {
    if (pageMap[sp] != null) continue;
    final srcBtns = source.buttons.where((b) => b.page == sp).toList();
    if (srcBtns.isEmpty) continue;
    final newPage = ++maxPage;
    addedPages++;
    final pageName = (source.pages[sp] ?? '').trim().isNotEmpty ? source.pages[sp]!.trim() : 'Page $newPage';
    final srcPageKeys = source.ini.keys('page$sp');
    var insertAt = mergedIni.lines.length;
    while (insertAt > 0 && mergedIni.lines[insertAt - 1].trim().isEmpty) {
      insertAt--;
    }
    final newBlock = <String>[
      '[page$newPage]',
      'name = $pageName',
      if ((srcPageKeys['swap'] ?? '').trim().isNotEmpty) 'swap = ${srcPageKeys['swap']!.trim()}',
      'nb_buttons = ${srcBtns.length}',
    ];
    for (var i = 0; i < srcBtns.length; i++) {
      final s = srcBtns[i];
      final newSec = 'page${newPage}_button${i + 1}';
      final sk = (s.keys['trigger_keyboard'] ?? '').trim();
      var omitKeyboard = false;
      String? keyNote;
      if (sk.isNotEmpty) {
        final owner = usedKeys[sk.toLowerCase()];
        if (owner != null) {
          omitKeyboard = true;
          keyNote = 'keyboard key $sk left off, already used by ${owner.page}, ${owner.sec}';
        } else {
          usedKeys[sk.toLowerCase()] = (page: pageName, sec: newSec);
        }
      }
      newBlock.add('[$newSec]');
      newBlock.addAll(cleanSourceButtonLines(s, omitKeyboard: omitKeyboard));
      added++;
      final labelTitle = s.title.trim().isNotEmpty ? s.title.trim() : newSec;
      buttonItems.add(
        TransferItem('Live: $pageName, $newSec ($labelTitle)', TransferDisposition.mapped, withNote('Added button for ${s.name.trim()}.', keyNote)),
      );
    }
    mergedIni.lines.insertAll(insertAt, newBlock);
  }
  if (addedPages > 0) {
    if (mergedIni.findSection('page') != null) {
      mergedIni.setKey('page', 'number', '$maxPage');
    } else {
      var insertAt = mergedIni.lines.length;
      while (insertAt > 0 && mergedIni.lines[insertAt - 1].trim().isEmpty) {
        insertAt--;
      }
      mergedIni.lines.insertAll(insertAt, ['[page]', 'number = $maxPage']);
    }
  }

  final mergedBytes = added == 0 && changed == 0
      ? destBeforeBytes
      : <int>[
          if (mergedIni.bom) ...[0xef, 0xbb, 0xbf],
          ...utf8.encode(mergedIni.lines.join(mergedIni.nl)),
        ];
  return (mergedBytes: mergedBytes, skippedReason: null, buttonItems: buttonItems, added: added, changed: changed, unchanged: unchanged, leftAlone: leftAlone);
}

void _rewriteBoard(LiveInfo source, Set<String> remove, Map<String, String> keep, Map<String, List<int>> copy) {
  final live = source.ini;
  final sections = {for (final s in source.sections) s.$1.toLowerCase(): s.$2};
  final slots = <int, int>{};
  final renamed = <String, String>{};
  for (final b in source.buttons) {
    if (remove.contains(b.sec.toLowerCase())) continue;
    final n = (slots[b.page] ?? 0) + 1;
    slots[b.page] = n;
    renamed[b.sec.toLowerCase()] = 'page${b.page}_button$n';
  }
  final lines = <String>[];
  var current = '';
  final header = RegExp(r'^\[(.+)\]\s*$');
  final page = RegExp(r'^page(\d+)$');
  for (final line in live.lines) {
    if (header.firstMatch(line) case final m?) {
      current = m[1]!.toLowerCase();
      if (remove.contains(current)) continue;
      lines.add(renamed.containsKey(current) ? '[${renamed[current]}]' : line);
      if (page.firstMatch(current) case final pageMatch? when !sections[current]!.containsKey('nb_buttons')) {
        lines.add('nb_buttons = ${slots[int.parse(pageMatch[1]!)] ?? 0}');
      }
      continue;
    }
    if (remove.contains(current) || _localLineRx.hasMatch(line)) continue;
    if (page.firstMatch(current) case final pageMatch? when line.startsWith('nb_buttons =')) {
      lines.add('nb_buttons = ${slots[int.parse(pageMatch[1]!)] ?? 0}');
    } else if (keep[current] case final name? when line.startsWith('name =')) {
      lines.add('name = $name');
    } else {
      lines.add(line);
    }
  }
  final bytes = [
    if (live.bom) ...[0xef, 0xbb, 0xbf],
    ...utf8.encode(lines.join(live.nl)),
  ];
  copy['Live/live.ini'] = bytes;
  File(live.path).writeAsBytesSync(bytes);
}

void _createDirectory(String path) {
  final int rc;
  if (Platform.isWindows) {
    final create = DynamicLibrary.open(
      'kernel32.dll',
    ).lookupFunction<Int32 Function(Pointer<Utf16>, Pointer<Void>), int Function(Pointer<Utf16>, Pointer<Void>)>('CreateDirectoryW');
    final target = path.toNativeUtf16();
    try {
      rc = create(target, nullptr) == 0 ? -1 : 0;
    } finally {
      malloc.free(target);
    }
  } else {
    final create = DynamicLibrary.process().lookupFunction<Int32 Function(Pointer<Utf8>, Uint32), int Function(Pointer<Utf8>, int)>('mkdir');
    final target = path.toNativeUtf8();
    try {
      rc = create(target, 448);
    } finally {
      malloc.free(target);
    }
  }
  if (rc != 0) throw ToolError('Could not create the new destination folder. Choose a new writable location.');
}

void _deleteCreated(Directory dir, String parent) {
  if (FileSystemEntity.typeSync(dir.path, followLinks: false) != FileSystemEntityType.directory) return;
  final actual = dir.resolveSymbolicLinksSync();
  if (p.equals(actual, dir.path) && p.equals(p.dirname(actual), parent)) dir.deleteSync(recursive: true);
}
