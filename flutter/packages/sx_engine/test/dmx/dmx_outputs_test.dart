import 'dart:async';
import 'dart:io';
import 'dart:typed_data';

import 'package:sx_api/sx_api.dart';
import 'package:sx_engine/src/dmx/artnet.dart';
import 'package:sx_engine/src/dmx/dmx_hub.dart';
import 'package:sx_engine/src/dmx/dmx_output.dart';
import 'package:sx_engine/src/dmx/enttec_pro.dart';
import 'package:sx_engine/src/dmx/live_dmx.dart';
import 'package:sx_engine/src/dmx/net_adapters.dart';
import 'package:sx_engine/src/dmx/output_settings.dart';
import 'package:sx_engine/src/dmx/sacn.dart';
import 'package:test/test.dart';

Uint8List frameWith(Map<int, int> ch) {
  final f = Uint8List(dmxFrameSize);
  ch.forEach((c, v) => f[c - 1] = v);
  return f;
}

void main() {
  group('Enttec DMX USB Pro', () {
    test('the DMX message: 0x7E, label 6, length 513, start code 0, 512 channels, 0xE7', () {
      final m = enttecDmxPacket(frameWith({1: 255, 2: 10, 512: 7}));
      expect(m.length, 518);
      expect(m.sublist(0, 5), [0x7E, 6, 0x01, 0x02, 0]);
      expect(m[5], 255);
      expect(m[6], 10);
      expect(m[5 + 511], 7);
      expect(m.last, 0xE7);
    });

    test('fewer channels make a shorter message', () {
      final m = enttecDmxPacket(frameWith({1: 1}), channels: 24);
      expect(m.length, 24 + 6);
      expect(m.sublist(0, 4), [0x7E, 6, 25, 0]);
      expect(m.last, 0xE7);
    });

    test("a Pro's answer to the serial number question is recognized, other bytes are not", () {
      expect(enttecSerialRequest, [0x7E, 10, 0, 0, 0xE7]);
      expect(isEnttecSerialReply([0x7E, 10, 4, 0, 1, 2, 3, 4, 0xE7]), isTrue);
      expect(isEnttecSerialReply([0, 0, 0x7E, 10, 4, 0, 1, 2, 3, 4, 0xE7]), isTrue);
      expect(isEnttecSerialReply([0x7E, 10, 0, 0, 0xE7]), isFalse); // our own question echoed back
      expect(isEnttecSerialReply(const []), isFalse);
    });
  });

  group('finding the Enttec', () {
    test('on Windows the first port that answers as a Pro', () {
      final asked = <String>[];
      final p = pickEnttecPort(['COM3', 'COM5', 'COM7'], probe: (x) => (asked..add(x)).last == 'COM5');
      expect(p, 'COM5');
      expect(asked, ['COM3', 'COM5']); // stops at the Pro
      expect(pickEnttecPort(['COM3'], probe: (_) => false), isNull);
    });

    test('Mac probes a lone USB device, and trusts an Enttec name when nothing answers', () {
      const other = '/dev/cu.usbmodem1', likely = '/dev/cu.usbserial-EN123456';
      expect(pickMacEnttecPort([other], (_) => false), isNull);
      expect(pickMacEnttecPort([other, likely], (_) => false), likely);
      final asked = <String>[];
      expect(pickMacEnttecPort([other, likely], (path) => (asked..add(path)).last == other), other);
      expect(asked, [likely, other]);
      expect(enttecPortToOpen(other, const [], null).port, other);
    });

    test('a set port is used as it is', () {
      expect(enttecPortToOpen(' COM9 ', const [], 'COM5'), (port: 'COM9', gone: false));
    });

    test('found once, it is opened again without asking the other ports', () {
      expect(enttecPortToOpen('', ['COM3', 'COM5'], 'COM5'), (port: 'COM5', gone: false));
      expect(enttecPortToOpen('', ['COM3', 'COM5'], null), (port: null, gone: false)); // never found: search
    });

    test('unplugged after it was found: wait briefly for its port, then search on new COM port or after 2 retries', () {
      expect(enttecPortToOpen('', ['COM3'], 'COM5'), (port: null, gone: true));
      expect(enttecPortToOpen('', ['COM3'], 'COM4', knownPorts: const {'COM3', 'COM4'}, goneTries: 1), (port: null, gone: true));
      // Windows re-enumerated the Enttec Pro on COM5: search immediately.
      expect(enttecPortToOpen('', ['COM3', 'COM5'], 'COM4', knownPorts: const {'COM3', 'COM4'}, goneTries: 0), (port: null, gone: false));
      // Even without a new port name, after 2 failed retries fall back to probing.
      expect(enttecPortToOpen('', ['COM3'], 'COM4', knownPorts: const {'COM3', 'COM4'}, goneTries: 2), (port: null, gone: false));
    });

    test('DmxHub.startLive retries busy Enttec COM port errors and stops immediately on permanent errors', () async {
      var attempts = 0;
      final hub = DmxHub(
        const FakeDmxSpec(),
        retryDelay: Duration.zero,
        starter: (spec) async {
          attempts++;
          if (attempts < 3) throw DmxError('The Enttec DMX USB Pro on COM5 would not open: access denied');
          return LiveDmx.start(spec);
        },
      );
      final live = await hub.startLive();
      expect(attempts, 3);
      expect(live.running, isTrue);
      await hub.stopLive();

      var permanentAttempts = 0;
      final failHub = DmxHub(
        const FakeDmxSpec(),
        retryDelay: Duration.zero,
        starter: (_) async {
          permanentAttempts++;
          throw DmxError('The Enttec DMX USB Pro was not found.');
        },
      );
      await expectLater(failHub.startLive(), throwsA(isA<DmxError>()));
      expect(permanentAttempts, 1);
    });
  });

  group('Art-Net', () {
    test('an ArtDmx packet', () {
      final data = Uint8List(512)
        ..[0] = 255
        ..[511] = 9;
      final m = artDmxPacket(data, universe: 0x1234, sequence: 7);
      expect(String.fromCharCodes(m.sublist(0, 7)), 'Art-Net');
      expect(m.sublist(7, 18), [0, 0x00, 0x50, 0, 14, 7, 0, 0x34, 0x12, 0x02, 0x00]);
      expect(m.length, 18 + 512);
      expect(m[18], 255);
      expect(m.last, 9);
    });

    test('an odd channel count is padded to even', () {
      expect(artDmxPacket(Uint8List(3), universe: 0).length, 18 + 4);
    });

    test('sends each universe that changed, and nothing again until it changes or a second passes', () async {
      final rx = await RawDatagramSocket.bind(InternetAddress.loopbackIPv4, 0);
      final got = <Uint8List>[];
      rx.listen((ev) {
        if (ev == RawSocketEvent.read) {
          final d = rx.receive();
          if (d != null) got.add(d.data);
        }
      });
      final out = await ArtNetDmx.open(host: '127.0.0.1', first: 3, count: 2, port: rx.port);
      expect(out.name, 'Art-Net to 127.0.0.1, universe 3 to 4');
      final f = frameWith({1: 200, 513: 50});
      out.send(f);
      await Future<void>.delayed(const Duration(milliseconds: 100));
      expect(got, hasLength(2));
      expect(got[0][14], 3); // universe 3
      expect(got[0][18], 200);
      expect(got[1][14], 4);
      expect(got[1][18], 50);
      expect((got[0][12], got[1][12]), (1, 1), reason: 'each universe keeps its own sequence counter');
      out.send(f);
      await Future<void>.delayed(const Duration(milliseconds: 100));
      expect(got, hasLength(2));
      out.send(frameWith({1: 200, 513: 51}));
      await Future<void>.delayed(const Duration(milliseconds: 100));
      expect(got, hasLength(3));
      expect(got[2][14], 4);
      expect(got[2][12], 2);

      // Forced stop-dark frames bypass the 1 s deduplicator so all 3 rounds transmit.
      final dark = Uint8List(dmxFrameSize);
      for (var i = 0; i < 3; i++) {
        out.send(dark, force: true);
      }
      await Future<void>.delayed(const Duration(milliseconds: 100));
      expect(got, hasLength(9));
      final darkPackets = got.skip(3).toList();
      expect(darkPackets.where((p) => p[14] == 3).map((p) => p[12]).toList(), [2, 3, 4]);
      expect(darkPackets.where((p) => p[14] == 4).map((p) => p[12]).toList(), [3, 4, 5]);
      expect(darkPackets.every((p) => p[18] == 0), isTrue);
      await out.close();
      rx.close();
    });

    test('a host that is not an IP address is refused with a message', () async {
      expect(() => ArtNetDmx.open(host: 'my node', first: 0, count: 1), throwsA(isA<DmxError>()));
    });
  });

  group('sACN', () {
    final cid = List<int>.generate(16, (i) => i + 1);

    test('an E1.31 data packet, byte for byte', () {
      final data = Uint8List(512)
        ..[0] = 255
        ..[511] = 9;
      final m = sacnPacket(data, universe: 0x0102, cid: cid, sequence: 7);
      expect(m.length, 638);
      final b = ByteData.sublistView(m);
      expect(m.sublist(0, 16), [0x00, 0x10, 0x00, 0x00, 0x41, 0x53, 0x43, 0x2D, 0x45, 0x31, 0x2E, 0x31, 0x37, 0, 0, 0]);
      expect(b.getUint16(16), 0x7000 | 622); // root layer: flags and length
      expect(b.getUint32(18), 4);
      expect(m.sublist(22, 38), cid);
      expect(b.getUint16(38), 0x7000 | 600); // framing layer
      expect(b.getUint32(40), 2);
      expect(String.fromCharCodes(m.sublist(44, 53)), 'SX Studio');
      expect(m[53], 0);
      expect(m[108], 100); // priority
      expect((m[111], m[112]), (7, 0)); // sequence, options
      expect(b.getUint16(113), 0x0102);
      expect(b.getUint16(115), 0x7000 | 523); // DMP layer
      expect(m.sublist(117, 126), [0x02, 0xA1, 0, 0, 0, 1, 0x02, 0x01, 0]); // 513 values: start code and 512 channels
      expect(m[126], 255);
      expect(m.last, 9);
    });

    test('read back, with the stopped flag', () {
      final p = parseSacn(sacnPacket(Uint8List(24)..[3] = 40, universe: 9, cid: cid, terminated: true))!;
      expect((p.universe, p.data.length, p.data[3], p.terminated), (9, 512, 40, true));
      expect(parseSacn(artDmxPacket(Uint8List(512), universe: 0)), isNull);
    });

    test('multicast addresses and a source id that stays the same', () {
      expect(sacnMulticast(1).address, '239.255.0.1');
      expect(sacnMulticast(0x0105).address, '239.255.1.5');
      expect(sacnCid('laptop'), sacnCid('laptop'));
      expect(sacnCid('laptop'), isNot(sacnCid('other')));
      expect(sacnCid('laptop'), hasLength(16));
    });

    test('sends each universe that changed, counts per universe, and says stopped three times on close', () async {
      final rx = await RawDatagramSocket.bind(InternetAddress.loopbackIPv4, 0);
      final got = <({int universe, Uint8List data, bool terminated})>[];
      final seq = <int>[];
      rx.listen((ev) {
        if (ev == RawSocketEvent.read) {
          final d = rx.receive();
          if (d != null) {
            got.add(parseSacn(d.data)!);
            seq.add(d.data[111]);
          }
        }
      });
      // waits until [n] packets came in, or 2 s (a slow computer is slow)
      Future<void> arrived(int n) async {
        for (var i = 0; i < 40 && got.length < n; i++) {
          await Future<void>.delayed(const Duration(milliseconds: 50));
        }
      }

      final out = await SacnDmx.open(host: '127.0.0.1', first: 3, count: 2, port: rx.port, cid: cid);
      expect(out.name, 'sACN to 127.0.0.1, universe 3 to 4');
      final f = frameWith({1: 200, 513: 50});
      out.send(f);
      await arrived(2);
      expect([for (final p in got) (p.universe, p.data[0])], [(3, 200), (4, 50)]);
      expect(seq, [0, 0], reason: 'each universe has its own count');
      out.send(f);
      await Future<void>.delayed(const Duration(milliseconds: 100));
      expect(got, hasLength(2));
      out.send(frameWith({1: 200, 513: 51}));
      await arrived(3);
      expect((got.last.universe, got.last.data[0], seq.last), (4, 51, 1));
      final dark = Uint8List(dmxFrameSize);
      for (var i = 0; i < 3; i++) {
        out.send(dark, force: true);
      }
      await arrived(9);
      final forcedDark = got.skip(3).take(6).toList();
      expect(forcedDark, hasLength(6));
      expect(forcedDark.every((p) => p.data[0] == 0 && !p.terminated), isTrue);
      await out.close();
      await arrived(15);
      // three each, as E1.31 asks; UDP can lose one, so each universe needs one to arrive
      final stop = got.skip(9).toList();
      expect(stop.length, inInclusiveRange(2, 6));
      expect(stop.every((p) => p.terminated), isTrue);
      expect({for (final p in stop) p.universe}, {3, 4});
      expect(stop.where((p) => p.universe == 4).every((p) => p.data[0] == 0), isTrue, reason: 'the last look, marked stopped');
      rx.close();
    });

    test('multicast by default, and a host that is not an IP address is refused', () async {
      final out = await SacnDmx.open(host: '', first: 0, count: 1);
      expect(out.name, 'sACN to the network (multicast), universe 1');
      await out.close();
      expect(() => SacnDmx.open(host: 'my node', first: 1, count: 1), throwsA(isA<DmxError>()));
    });
  });

  group('several outputs at once', () {
    test('every frame goes to each, and the name names both', () async {
      final dir = Directory.systemTemp.createTempSync('sx_multi');
      final a = '${dir.path}/a.txt', b = '${dir.path}/b.txt';
      final out = await openDmx(MultiDmxSpec([FakeDmxSpec(a), FakeDmxSpec(b)]));
      expect(out.name, 'test interface + test interface');
      out.send(frameWith({5: 99}));
      expect(File(a).readAsStringSync(), contains('5=99'));
      expect(File(b).readAsStringSync(), contains('5=99'));
      expect(dmxEnded(out), isFalse);
      await out.close();
      dir.deleteSync(recursive: true);
    });

    test('the Chauvet part is found inside a combination', () {
      const efk = EfkDmxSpec('C:/ShowXpress');
      expect(efkPart(const MultiDmxSpec([efk, ArtNetSpec()])), same(efk));
      expect(efkPart(const ArtNetSpec()), isNull);
      expect(isRealDmx(const MultiDmxSpec([FakeDmxSpec(), ArtNetSpec()])), isTrue);
      expect(isRealDmx(const FakeDmxSpec()), isFalse);
    });
  });

  group('the setting', () {
    const chauvet = EfkDmxSpec('C:/ShowXpress');

    test('the default is the Chauvet box, as before', () {
      final dir = Directory.systemTemp.createTempSync('sx_out');
      final f = dmxOutputFile(dir.path);
      expect(readDmxOutput(f).kind, DmxOutputKind.chauvet);
      f.writeAsStringSync('not json');
      expect(readDmxOutput(f).kind, DmxOutputKind.chauvet);
      expect(dmxSpecFor(readDmxOutput(f), chauvet), same(chauvet));
      dir.deleteSync(recursive: true);
    });

    test('saved and read back, and each kind gives its outputs', () {
      final dir = Directory.systemTemp.createTempSync('sx_out');
      final f = dmxOutputFile(dir.path);
      const s = DmxOutputSettings(kind: DmxOutputKind.chauvetArtnet, artnetHost: '2.0.0.10', artnetFirst: 1, artnetCount: 2);
      writeDmxOutput(f, s);
      expect(readDmxOutput(f), s);
      final spec = dmxSpecFor(s, chauvet) as MultiDmxSpec;
      expect(spec.parts.first, same(chauvet));
      final art = spec.parts.last as ArtNetSpec;
      expect((art.host, art.first, art.count), ('2.0.0.10', 1, 2));
      expect(
        dmxSpecFor(const DmxOutputSettings(kind: DmxOutputKind.enttec, enttecPort: 'COM5'), chauvet),
        isA<EnttecProSpec>().having((e) => e.port, 'port', 'COM5'),
      );
      expect(dmxSpecFor(const DmxOutputSettings(kind: DmxOutputKind.enttecArtnet), chauvet), isA<MultiDmxSpec>());
      const sa = DmxOutputSettings(kind: DmxOutputKind.chauvetSacn, sacnHost: '10.0.0.20', sacnFirst: 5, sacnCount: 3);
      writeDmxOutput(f, sa);
      expect(readDmxOutput(f), sa);
      final both = dmxSpecFor(sa, chauvet) as MultiDmxSpec;
      expect(both.parts.first, same(chauvet));
      final sacn = both.parts.last as SacnSpec;
      expect((sacn.host, sacn.first, sacn.count), ('10.0.0.20', 5, 3));
      expect(dmxSpecFor(const DmxOutputSettings(kind: DmxOutputKind.sacn), chauvet), isA<SacnSpec>().having((x) => x.first, 'first', 1));
      expect((dmxSpecFor(const DmxOutputSettings(kind: DmxOutputKind.enttecSacn), chauvet) as MultiDmxSpec).parts.first, isA<EnttecProSpec>());
      dir.deleteSync(recursive: true);
    });

    test('out-of-range numbers from a hand-edited file are brought back in range', () {
      final s = DmxOutputSettings.fromJson({'kind': 'artnet', 'artnetFirst': -5, 'artnetCount': 99});
      expect((s.artnetFirst, s.artnetCount), (0, 16));
      final sa = DmxOutputSettings.fromJson({'kind': 'sacn', 'sacnFirst': 0, 'sacnCount': 99});
      expect((sa.kind, sa.sacnFirst, sa.sacnCount), (DmxOutputKind.sacn, 1, 16));
      expect(DmxOutputSettings.fromJson({'kind': 'artnet'}).sacnFirst, 1, reason: 'an older file has no sACN keys');
      expect(DmxOutputSettings.fromJson({'kind': 'nonsense'}).kind, DmxOutputKind.chauvet);
      final withNic = DmxOutputSettings.fromJson({'kind': 'artnet', 'netInterface': '192.168.10.5'});
      expect(withNic.netInterface, '192.168.10.5');
      expect((dmxSpecFor(withNic, chauvet) as ArtNetSpec).localAddress, '192.168.10.5');
      final sacnNic = DmxOutputSettings.fromJson({'kind': 'sacn', 'netInterface': '10.0.0.5'});
      expect((dmxSpecFor(sacnNic, chauvet) as SacnSpec).localAddress, '10.0.0.5');
    });
  });

  group('network adapter selection', () {
    test('subnetBroadcast computes directed broadcast for dotted and hex netmasks and falls back when unknown', () {
      expect(subnetBroadcast(InternetAddress('192.168.10.25'), '255.255.255.0').address, '192.168.10.255');
      expect(subnetBroadcast(InternetAddress('10.20.30.40'), '255.255.0.0').address, '10.20.255.255');
      expect(subnetBroadcast(InternetAddress('2.0.0.15'), '0xff000000').address, '2.255.255.255');
      expect(subnetBroadcast(InternetAddress('192.168.1.50'), '0xffffff00').address, '192.168.1.255');
      expect(subnetBroadcast(InternetAddress('192.168.1.50'), '').address, '255.255.255.255');
      expect(subnetBroadcast(InternetAddress('192.168.1.50'), 'invalid').address, '255.255.255.255');
    });

    test('parses Windows ipconfig and macOS/Linux ifconfig subnet masks', () {
      const winOut = '''
Ethernet adapter Ethernet:

   IPv4 Address. . . . . . . . . . . : 192.168.50.10(Preferred)
   Subnet Mask . . . . . . . . . . . : 255.255.255.0

Wireless LAN adapter Wi-Fi:

   IPv4 Address. . . . . . . . . . . : 10.0.0.42
   Subnet Mask . . . . . . . . . . . : 255.255.0.0
''';
      expect(parseIpconfigMasks(winOut), {'192.168.50.10': '255.255.255.0', '10.0.0.42': '255.255.0.0'});

      const macOut = '''
en0: flags=8863<UP,BROADCAST,SMART,RUNNING,SIMPLEX,MULTICAST> mtu 1500
	inet 192.168.1.88 netmask 0xffffff00 broadcast 192.168.1.255
en5: flags=8863<UP,BROADCAST,RUNNING> mtu 1500
	inet 2.0.0.5 netmask 0xff000000 broadcast 2.255.255.255
''';
      expect(parseIfconfigMasks(macOut), {'192.168.1.88': '0xffffff00', '2.0.0.5': '0xff000000'});
    });

    test('Art-Net and sACN bind explicit local adapter, keep Automatic identical, and warn on missing adapter fallback', () async {
      // Explicit loopback bind works cleanly with zero warning and directed broadcast on Art-Net.
      final artBound = await ArtNetDmx.open(host: '', first: 0, count: 1, localAddress: '127.0.0.1');
      expect(artBound.boundAddress.address, '127.0.0.1');
      expect(artBound.targetAddress.address, '127.255.255.255');
      expect(artBound.warning, isEmpty);
      expect(dmxWarning(artBound), isEmpty);
      await artBound.close();

      // Missing saved adapter falls back to Automatic (0.0.0.0 / 255.255.255.255) with a clear one-line warning.
      final artMissing = await ArtNetDmx.open(
        host: '',
        first: 0,
        count: 1,
        localAddress: '198.51.100.42',
        listAdapters: () async => const [NetworkAdapter(name: 'Wi-Fi', address: '192.168.1.20', netmask: '255.255.255.0')],
      );
      expect(artMissing.boundAddress, InternetAddress.anyIPv4);
      expect(artMissing.targetAddress.address, '255.255.255.255');
      expect(artMissing.warning, 'Saved network adapter 198.51.100.42 was not found; using Automatic.');
      expect(dmxWarning(artMissing), artMissing.warning);
      await artMissing.close();

      // sACN explicit loopback bind and missing adapter fallback.
      final sacnBound = await SacnDmx.open(host: '', first: 1, count: 1, localAddress: '127.0.0.1');
      expect(sacnBound.boundAddress.address, '127.0.0.1');
      expect(sacnBound.warning, isEmpty);
      await sacnBound.close();

      final sacnMissing = await SacnDmx.open(host: '', first: 1, count: 1, localAddress: '198.51.100.42', listAdapters: () async => const []);
      expect(sacnMissing.boundAddress, InternetAddress.anyIPv4);
      expect(sacnMissing.warning, 'Saved network adapter 198.51.100.42 was not found; using Automatic.');
      expect(dmxWarning(sacnMissing), sacnMissing.warning);
      await sacnMissing.close();
    });
  });
}
