import 'package:test/test.dart';

import '../tool/viz_dmx_timing.dart';

void main() {
  test('reports nearest-rank frame intervals and estimates gaps', () {
    final result = summarizeTiming([0, 25000, 27000, 76000, 101000, 176000]);
    expect(result, (p50: 25.0, p95: 75.0, p99: 75.0, max: 75.0, missedTicks: 3));
  });

  test('rejects inadequate or unordered samples', () {
    expect(() => summarizeTiming([0]), throwsArgumentError);
    expect(() => summarizeTiming([20, 10]), throwsArgumentError);
  });
}
