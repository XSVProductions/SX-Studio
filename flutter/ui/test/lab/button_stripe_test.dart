import 'package:flutter/painting.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:sx_studio/screens/lab/lab_live.dart';

void main() {
  test('plain ShowXpress white buttons get the plain stripe, white scenes stay white', () {
    expect(buttonStripe(-1, 'RED', 'RED.scex'), isNull);
    expect(buttonStripe(16777215, 'FAN', 'BEAM FAN.scex'), isNull, reason: 'ShowXpress default white');
    expect(buttonStripe(16777215, 'WHITE', 'WHITE.scex'), const Color(0xFFFFFFFF));
    expect(buttonStripe(16777215, 'B WHITE', 'BLINDER COLD WHITE.scex'), const Color(0xFFFFFFFF));
    expect(buttonStripe(0xfafafa, 'MOVER', 'MOVER WHITE.scex'), const Color(0xFFFAFAFA));
    expect(buttonStripe(16738816, 'AMBER', 'AMBER.scex'), const Color(0xFFFF6A00));
  });
}
