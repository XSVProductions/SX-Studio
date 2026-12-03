import 'package:sx_api/sx_api.dart';
import 'package:sx_engine/sx_engine.dart';
import 'package:test/test.dart';

void main() {
  test('render routes allocate one job, expose progress and ignore completion after cancel', () async {
    final engine = Engine(
      EngineConfig(port: 0, token: 'render', dmx: const FakeDmxSpec()),
      sx: NoSxApp(),
    );
    await engine.start();
    final client = SxClient(Uri.parse('http://127.0.0.1:${engine.port}'), token: 'render');
    final other = SxClient(client.base, token: 'bad');
    addTearDown(() async {
      client.close();
      other.close();
      await engine.stop();
    });
    await expectLater(other.startVizRender({}), throwsA(isA<ApiException>()));
    await expectLater(client.startVizRender({'kind': 'still', 'format': 'mp4'}), throwsA(isA<ApiException>()));
    await expectLater(client.startVizRender({'width': 3841}), throwsA(isA<ApiException>()));
    final job = await client.startVizRender({'kind': 'flythrough', 'width': 640, 'height': 360, 'fps': 12, 'durationSec': 1.5, 'samples': 16});
    expect(job.status, VizRenderStatus.starting);
    expect(job.options['format'], 'mp4');
    await expectLater(client.startVizRender({}), throwsA(isA<ApiException>()));
    Json update(String status, num progress, {int frame = 2, int sample = 8}) => {
      'jobId': job.id,
      'kind': 'flythrough',
      'status': status,
      'progress': progress,
      'sample': sample,
      'totalSamples': 16,
      'frame': frame,
      'totalFrames': 18,
    };
    expect((await client.updateVizRender(update('running', .3))).progress, .3);
    expect((await client.updateVizRender(update('running', .2))).progress, .3);
    await expectLater(client.updateVizRender(update('running', .4, frame: 19)), throwsA(isA<ApiException>()));
    expect((await client.vizRenderStatus(job.id)).status, VizRenderStatus.running);
    expect((await client.cancelVizRender(job.id)).status, VizRenderStatus.cancelled);
    expect((await client.updateVizRender(update('completed', 1))).status, VizRenderStatus.cancelled);
    final next = await client.startVizRender({});
    expect(next.id, isNot(job.id));
    expect(next.options, containsPair('width', 1920));
    expect(next.options, containsPair('format', 'png'));
    final completed = await client.updateVizRender({
      'jobId': next.id,
      'kind': 'still',
      'status': 'completed',
      'sample': 48,
      'totalSamples': 48,
      'frame': 1,
      'totalFrames': 1,
      'progress': 1,
    });
    expect(completed.status, VizRenderStatus.completed);
    expect((await client.vizRenderStatus(next.id)).progress, 1);
    expect((await client.cancelVizRender(next.id)).status, VizRenderStatus.completed);
  });
}
