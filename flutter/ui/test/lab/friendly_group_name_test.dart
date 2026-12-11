import 'package:flutter_test/flutter_test.dart';
import 'package:sx_studio/screens/lab/busking_strip.dart';

void main() {
  test('group dimmers read fixture models the way people say them', () {
    expect(friendlyGroupName('IntimidatorHybrid251Sr(19ch)'), 'Intimidator Hybrid 251SR');
    expect(friendlyGroupName('Intimidator Hybrid 140SR (16ch)'), 'Intimidator Hybrid 140SR');
    expect(friendlyGroupName('StrykerWash(13ch)'), 'Stryker Wash');
    expect(friendlyGroupName('Moving heads'), 'Moving heads');
    expect(friendlyGroupName('Uplights'), 'Uplights');
    expect(friendlyGroupName('(x)'), '(x)');
  });

  test('short labels drop the words two groups share', () {
    expect(shortGroupLabels(['Intimidator Hybrid 140SR (19ch)', 'IntimidatorHybrid251Sr(19ch)', 'UPLIGHT']), ['140SR', '251SR', 'UPLIGHT']);
    expect(shortGroupLabels(['Spot 1', 'Spot 2']), ['Spot 1', 'Spot 2']);
    expect(shortGroupLabels(['Wash']), ['Wash']);
  });
}
