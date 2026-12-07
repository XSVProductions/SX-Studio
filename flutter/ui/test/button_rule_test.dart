import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:sx_studio/theme.dart';
import 'package:sx_studio/widgets/sx_widgets.dart';

void main() {
  test('deleting, removing, stopping and discarding count as red actions', () {
    for (final label in [
      'Delete',
      'Delete the page',
      'Remove truss',
      ' delete venue',
      'Forget this phone',
      'Unpair',
      'Stop output and switch',
      'Stop the player',
      'Discard changes and switch',
    ]) {
      expect(sxDangerous(label), isTrue, reason: label);
    }
    for (final label in ['Save', 'Quit anyway', 'Close ShowXpress', 'Deleted', 'Keep', 'Reset to normal']) {
      expect(sxDangerous(label), isFalse, reason: label);
    }
  });

  testWidgets('a confirm box that deletes has a red yes, a plain one keeps the main colour', (tester) async {
    await tester.pumpWidget(
      MaterialApp(
        theme: sxTheme(),
        home: Scaffold(
          body: Column(
            children: [
              SxYes('Delete', onPressed: () {}),
              SxYes('Save', onPressed: () {}),
            ],
          ),
        ),
      ),
    );
    final red = tester.widget<FilledButton>(find.widgetWithText(FilledButton, 'Delete'));
    final main = tester.widget<FilledButton>(find.widgetWithText(FilledButton, 'Save'));
    expect(red.style, isNotNull);
    expect(red.style!.foregroundColor!.resolve({}), Sx.redText);
    expect(main.style, isNull);
  });
}
