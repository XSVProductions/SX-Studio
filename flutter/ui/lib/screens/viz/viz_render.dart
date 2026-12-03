import 'dart:async';

import 'package:sx_api/sx_api.dart';

import 'viz_media_save.dart';

/// Connects one renderer to the engine job and its local save picker.
class VizRenderController {
  VizRenderController({required this.client, required this.send, required this.save, required this.onError, required this.nativeSave});

  final SxClient client;
  final void Function(Json) send;
  final Future<void> Function(VizMediaFile) save;
  final void Function(String) onError;
  final bool nativeSave;

  VizRenderJob? _job;
  Timer? _poll;
  var _starting = false, _reporting = false, _polling = false, _disposed = false;
  var _lifecycle = 0;
  Json? _latest;
  VizMediaChunks? _chunks;
  VizMediaFile? _media;
  String? _exportId;
  var _encodedChars = 0;

  /// Allocates a job before passing the requested options to the renderer.
  Future<void> start(Json request) async {
    if (_disposed || _starting || _job != null) return;
    _starting = true;
    final lifecycle = _lifecycle;
    try {
      final job = await client.startVizRender(request);
      if (_disposed || lifecycle != _lifecycle) {
        await _cancelOnEngine(job.id);
        return;
      }
      _job = job;
      if (nativeSave) _chunks = VizMediaChunks();
      _poll = Timer.periodic(const Duration(seconds: 1), (_) => unawaited(_check(job.id)));
      send({'type': 'render.start', ...job.options, 'jobId': job.id});
    } on ApiException catch (error) {
      if (!_disposed && lifecycle == _lifecycle) onError(error.message);
    } finally {
      _starting = false;
    }
  }

  /// Coalesces renderer updates so they arrive at the engine in order.
  void report(Json message) {
    if (_job?.id != message['jobId'] || _job == null) return;
    _latest = message;
    if (!_reporting) unawaited(_report());
  }

  Future<void> _report() async {
    final id = _job?.id;
    if (id == null) return;
    _reporting = true;
    try {
      while (_job?.id == id && _latest != null) {
        final progress = _latest!;
        _latest = null;
        final next = await client.updateVizRender(progress);
        if (_job?.id == next.id) _finish(next);
      }
    } on ApiException catch (error) {
      if (_job?.id == id) {
        cancel();
        onError(error.message);
      }
    } finally {
      _reporting = false;
      if (_latest != null) unawaited(_report());
    }
  }

  /// Routes the export to the current job only. No render data is sent back
  /// through the API. The browser handles its own user download.
  void media(Json message) {
    final job = _job, chunks = _chunks;
    if (job == null || chunks == null || message['jobId'] != job.id || _media != null) return;
    final export = message['exportId'];
    final mime = message.str('mimeType').split(';').first;
    final still = job.options['kind'] == 'still';
    final extension = switch (mime) {
      'image/png' when still => 'png',
      'video/mp4' when !still => 'mp4',
      'video/webm' when !still => 'webm',
      _ => null,
    };
    final bytes = message['byteLength'], data = message['dataBase64'];
    if (export is! String ||
        (_exportId != null && export != _exportId) ||
        extension == null ||
        !message.str('filename').toLowerCase().endsWith('.$extension') ||
        bytes is! int ||
        bytes < 1 ||
        bytes > 256 * 1024 * 1024 ||
        message['chunkIndex'] is! int ||
        message['chunkCount'] is! int ||
        data is! String ||
        data.length > 512 * 1024 ||
        _encodedChars + data.length > ((bytes + 4) ~/ 3) * 4) {
      return;
    }
    _exportId = export;
    _encodedChars += data.length;
    try {
      final result = chunks.add(message);
      if (result != null && (bytes - result.bytes.length).abs() <= 2 && _signature(extension, result.bytes)) _media = result;
    } on FormatException {
      // The completed job will report that the renderer sent no usable file.
    }
  }

  static bool _signature(String ext, List<int> bytes) {
    final (start, signature) = switch (ext) {
      'png' => (0, const [137, 80, 78, 71, 13, 10, 26, 10]),
      'mp4' => (4, const [102, 116, 121, 112]),
      _ => (0, const [26, 69, 223, 163]),
    };
    return bytes.length >= start + signature.length && signature.indexed.every((pair) => bytes[start + pair.$1] == pair.$2);
  }

  Future<void> _check(String id) async {
    if (_polling || _reporting || _job?.id != id) return;
    _polling = true;
    try {
      final job = await client.vizRenderStatus(id);
      if (_job?.id == id) _finish(job);
    } on ApiException {
      // Progress or the next poll will retry after a brief network interruption.
    } finally {
      _polling = false;
    }
  }

  void _finish(VizRenderJob job) {
    if (!job.status.finished) return;
    final file = _media;
    _clear();
    switch (job.status) {
      case VizRenderStatus.completed:
        if (!nativeSave) return;
        if (file == null) {
          onError('The renderer did not send a usable file.');
        } else {
          unawaited(save(file));
        }
      case VizRenderStatus.cancelled:
        send({'type': 'render.cancel', 'jobId': job.id});
      case VizRenderStatus.error:
        send({'type': 'render.cancel', 'jobId': job.id});
        onError(job.message.isEmpty ? 'The render could not finish.' : job.message);
      default:
        break;
    }
  }

  void _clear() {
    _job = null;
    _poll?.cancel();
    _poll = null;
    _latest = null;
    _chunks = null;
    _media = null;
    _exportId = null;
    _encodedChars = 0;
  }

  /// Cancels the job and releases its partial file before the view is paused.
  void cancel() {
    _lifecycle++;
    final job = _job;
    _clear();
    if (job == null) return;
    send({'type': 'render.cancel', 'jobId': job.id});
    unawaited(_cancelOnEngine(job.id));
  }

  Future<void> _cancelOnEngine(String id) async {
    try {
      await client.cancelVizRender(id);
    } on ApiException {
      // The engine expires abandoned jobs if the connection was lost.
    }
  }

  void dispose() {
    _disposed = true;
    cancel();
  }
}
