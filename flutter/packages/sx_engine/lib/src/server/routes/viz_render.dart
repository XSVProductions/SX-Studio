import 'package:sx_api/sx_api.dart';

import '../../show/show_env.dart';
import '../../viz/exchange_archive.dart';
import '../engine.dart';

/// Manages render lifetimes for the embedded renderer. Frames and media
/// travel through its local bridge, so this API never takes file data.
void registerVizRenderRoutes(Engine engine) {
  final jobs = <String, _RenderJob>{};

  void expire() {
    final now = DateTime.now();
    for (final job in jobs.values) {
      if (!job.status.finished && now.difference(job.updated) > const Duration(minutes: 3)) {
        job.finish(VizRenderStatus.error, 'The renderer stopped responding.');
      }
    }
    jobs.removeWhere((_, job) => job.status.finished && now.difference(job.updated) > const Duration(minutes: 15));
  }

  _RenderJob find(String id) {
    expire();
    final job = jobs[id];
    if (job == null) throw ToolError('Render job not found.');
    return job;
  }

  engine.api.post('/api/viz/render/start', (req) {
    expire();
    if (jobs.values.any((job) => !job.status.finished)) throw ToolError('A render is already running.');
    if (jobs.length >= 32) jobs.remove(jobs.keys.first);
    final job = _RenderJob(vizExchangeId(), _renderOptions(req.body));
    jobs[job.id] = job;
    return job.json;
  });
  engine.api.get('/api/viz/render/status', (req) => find(req.query['jobId'] ?? '').json);
  engine.api.post('/api/viz/render/cancel', (req) {
    final job = find(req.body.str('jobId'));
    if (!job.status.finished) job.finish(VizRenderStatus.cancelled, 'Render cancelled.');
    return job.json;
  });
  engine.api.post('/api/viz/render/update', (req) {
    final job = find(req.body.str('jobId'));
    job.update(req.body);
    return job.json;
  });
}

Json _renderOptions(Json body) {
  final kind = body['kind'] ?? 'still';
  if (!VizRenderKind.values.any((value) => value.name == kind)) throw ToolError('Choose a still, turntable or flythrough render.');
  final clip = kind != 'still';
  final format = body['format'] ?? (clip ? 'mp4' : 'png');
  if (!(clip ? const {'mp4', 'webm'} : const {'png'}).contains(format)) throw ToolError('Choose a supported render format.');

  num bounded(String key, num fallback, num min, num max, {bool whole = true}) {
    final value = body[key] ?? fallback;
    if (value is! num || !value.isFinite || value < min || value > max || (whole && value != value.round())) {
      throw ToolError('Render $key must be between $min and $max.');
    }
    return whole ? value.toInt() : value;
  }

  return {
    'kind': kind,
    'format': format,
    'width': bounded('width', clip ? 1280 : 1920, 320, 3840),
    'height': bounded('height', clip ? 720 : 1080, 240, 2160),
    'samples': bounded('samples', clip ? 16 : 48, 4, 256),
    'durationSec': bounded('durationSec', 5, 1, 30, whole: false),
    'fps': bounded('fps', 24, 12, 60),
  };
}

class _RenderJob {
  _RenderJob(this.id, this.options);

  final String id;
  final Json options;
  DateTime updated = DateTime.now();
  var status = VizRenderStatus.starting;
  var progress = 0.0;
  var sample = 0, frame = 1;
  var message = '';

  int get samples => options.integer('samples');
  int get frames => options['kind'] == 'still' ? 1 : (options.number('durationSec') * options.integer('fps')).round();

  Json get json => {
    'ok': true,
    'jobId': id,
    'options': options,
    'kind': options['kind'],
    'status': status.name,
    'progress': progress,
    'sample': sample,
    'totalSamples': samples,
    'frame': frame,
    'totalFrames': frames,
    'message': message,
  };

  void finish(VizRenderStatus status, String message) {
    this.status = status;
    this.message = message;
    updated = DateTime.now();
  }

  void update(Json body) {
    if (status.finished) return;
    final next = VizRenderStatus.values.where((s) => s.name == body['status']).firstOrNull;
    final fraction = body['progress'], nextSample = body['sample'], nextFrame = body['frame'];
    if (next == null ||
        body['kind'] != options['kind'] ||
        fraction is! num ||
        !fraction.isFinite ||
        fraction < 0 ||
        fraction > 1 ||
        nextSample is! int ||
        nextSample < 0 ||
        nextSample > samples ||
        nextFrame is! int ||
        nextFrame < 0 ||
        nextFrame > frames ||
        body['totalSamples'] != samples ||
        body['totalFrames'] != frames) {
      throw ToolError('Invalid render progress.');
    }
    if (next.index < status.index || (!next.finished && fraction < progress)) return;
    if (next == VizRenderStatus.completed) {
      progress = 1;
      sample = samples;
      frame = frames;
    } else if (fraction >= progress) {
      progress = fraction.toDouble();
      sample = nextSample;
      frame = nextFrame;
    }
    final detail = body.str('message');
    finish(next, detail.length <= 240 ? detail : detail.substring(0, 240));
  }
}
