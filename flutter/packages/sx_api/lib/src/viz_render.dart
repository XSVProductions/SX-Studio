import 'client.dart';
import 'json.dart';

/// The on-demand renders the visualiser can produce.
enum VizRenderKind { still, turntable, flythrough }

/// How far the renderer has got, including terminal outcomes.
enum VizRenderStatus {
  starting,
  running,
  encoding,
  completed,
  cancelled,
  error;

  bool get finished => index >= completed.index;
}

/// The engine's allocation and the most recent progress for it.
class VizRenderJob {
  const VizRenderJob({required this.id, required this.options, required this.status, required this.progress, this.message = ''});

  factory VizRenderJob.fromJson(Json json) => VizRenderJob(
    id: json.str('jobId'),
    options: json.obj('options'),
    status: VizRenderStatus.values.byName(json.str('status')),
    progress: json.number('progress').toDouble(),
    message: json.str('message'),
  );

  final String id, message;
  final Json options;
  final VizRenderStatus status;
  final double progress;
}

/// Authenticated coordination of renderer jobs. Media stays on the viewer.
extension VizRenderApi on SxClient {
  Future<VizRenderJob> startVizRender(Json options) => post('/api/viz/render/start', options, VizRenderJob.fromJson);

  Future<VizRenderJob> vizRenderStatus(String id) => get('/api/viz/render/status', VizRenderJob.fromJson, query: {'jobId': id});

  Future<VizRenderJob> updateVizRender(Json progress) => post('/api/viz/render/update', progress, VizRenderJob.fromJson);

  Future<VizRenderJob> cancelVizRender(String id) => post('/api/viz/render/cancel', {'jobId': id}, VizRenderJob.fromJson);
}
