import 'client.dart';
import 'json.dart';

/// The owner of the active show document and its tools.
enum WorkspaceMode {
  showXpress('ShowXpress', 'ShowXpress folder'),
  studio('SX Studio', 'Standalone .sxshow');

  const WorkspaceMode(this.label, this.document);
  final String label, document;
}

/// Current workspace identity, last locations and the output switch guard.
class WorkspaceInfo {
  const WorkspaceInfo({required this.mode, required this.revision, this.path = '', this.name = '', this.showFolder = '', this.project = '', this.output = ''});

  factory WorkspaceInfo.fromJson(Json j) => WorkspaceInfo(
    mode: WorkspaceMode.values.asNameMap()[j.str('mode')] ?? WorkspaceMode.showXpress,
    revision: j.str('revision'),
    path: j.str('path'),
    name: j.str('name'),
    showFolder: j.str('showFolder'),
    project: j.str('project'),
    output: j.str('output'),
  );

  final WorkspaceMode mode;
  final String revision, path, name, showFolder, project, output;

  Json toJson() => {'mode': mode.name, 'revision': revision, 'path': path, 'name': name, 'showFolder': showFolder, 'project': project, 'output': output};
}

extension WorkspaceApi on SxClient {
  /// Selects a mode or opens its document. Pass the confirmed output owner
  /// only after the operator accepts stopping that output.
  Future<WorkspaceInfo> switchWorkspace(WorkspaceMode mode, {String? path, String? stop}) async {
    final next = await post('/api/workspace/switch', {'mode': mode.name, 'path': ?path, 'stop': ?stop}, WorkspaceInfo.fromJson);
    workspaceRevision = next.revision;
    return next;
  }
}
