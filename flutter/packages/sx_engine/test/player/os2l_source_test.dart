import 'dart:async';
import 'dart:io';

import 'package:sx_engine/src/player/os2l.dart';
import 'package:test/test.dart';

/// The first address of this computer that is not loopback, as another
/// computer on the Wi-Fi would reach it, or null when there is none.
Future<InternetAddress?> lanAddress() async {
  for (final i in await NetworkInterface.list(type: InternetAddressType.IPv4)) {
    for (final a in i.addresses) {
      if (!a.isLoopback && !a.isLinkLocal) return a;
    }
  }
  return null;
}

Future<void> settle() => Future<void>.delayed(const Duration(milliseconds: 150));

void main() {
  test('the detector alone sends the beat', () async {
    final got = <String>[];
    final l = await Os2lListener.start(47361, announce: false, onMessage: got.add);
    addTearDown(l.stop);
    final det = await Socket.connect(InternetAddress.loopbackIPv4, 47361);
    addTearDown(det.destroy);
    det.write('{"evt":"beat","bpm":120}');
    await settle();
    expect(got, hasLength(1));
    expect(l.peer, '127.0.0.1');
  });

  test('VirtualDJ on another computer wins over the detector', () async {
    final lan = await lanAddress();
    if (lan == null) {
      markTestSkipped('no network address on this computer');
      return;
    }
    final got = <String>[];
    final l = await Os2lListener.start(47362, announce: false, onMessage: got.add);
    addTearDown(l.stop);
    final det = await Socket.connect(InternetAddress.loopbackIPv4, 47362);
    addTearDown(det.destroy);
    final vdj = await Socket.connect(lan, 47362, sourceAddress: lan);
    addTearDown(vdj.destroy);
    await settle();
    expect(l.peer, lan.address);
    det.write('{"evt":"beat","bpm":120}');
    vdj.write('{"evt":"beat","change":false,"pos":12,"bpm":128.0,"strength":10}');
    det.write('{"evt":"btn","name":"STROBE","state":"on"}');
    await settle();
    // two sockets: either may arrive first. The detector's beat is dropped,
    // its button is not.
    expect(got, hasLength(2));
    expect(got.where((m) => m.contains('128.0')), hasLength(1));
    expect(got.where((m) => m.contains('btn')), hasLength(1));
    // VirtualDJ leaves: the detector has the beat again
    vdj.destroy();
    await settle();
    expect(l.peer, '127.0.0.1');
    det.write('{"evt":"beat","bpm":121}');
    await settle();
    expect(got.last, contains('121'));
  });
}
