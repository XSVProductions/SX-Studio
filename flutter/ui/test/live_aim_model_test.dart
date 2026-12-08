import 'dart:async';

import 'package:flutter_test/flutter_test.dart';
import 'package:sx_api/sx_api.dart';
import 'package:sx_studio/screens/aim/live_aim_model.dart';

LiveHead _head(String id, int addr, {String partner = '', bool free = true, PanTilt c = (22600, 49700), PanTilt? k, List<PanTilt> more = const []}) => LiveHead(
  id: id,
  label: 'H$id',
  is140: true,
  addr: addr,
  look: const [(5, 255), (6, 200)],
  dimI: 5,
  shutI: 6,
  c: c,
  k: k ?? (19000, 53100),
  home: (22600, 49700),
  dk: (19000, 53100),
  kSet: k != null,
  free: free,
  partner: partner,
  tower: 'TOWER 1',
  side: partner.isEmpty ? '' : 'L',
  order: int.parse(id),
  hung: true,
  deg: (540, 270),
  rp: false,
  rt: false,
  more: more,
);

LiveAimModel _model(List<LiveHead> heads) => LiveAimModel(
  LiveAimInfo(show: 's', mode: 'Floor', aimTitle: 'DF AIM (ADJUST)', heads: heads),
  mode: AimMode.floor,
  flipOf: (_) => (x: false, y: false),
);

void main() {
  test('a head on a T-bar shows its partner aim until it is aimed itself', () {
    final m = _model([_head('1', 1, partner: '2', free: false, c: (30000, 40000)), _head('2', 17, partner: '1')]);
    final a = m.heads[0], b = m.heads[1];
    expect(m.copies(b), isTrue);
    expect(m.pos(b, AimStep.center), (30000.0, 40000.0));
    expect(m.nav(), [a, b], reason: 'Next walks every head, the one that copies too');

    m.stepTo(1);
    expect(m.sel, b, reason: 'Next goes to the next head in the list');
    expect(m.copies(b), isTrue, reason: 'just landing on it keeps the copied aim');
    m.move(10, 0);
    expect(m.copies(b), isFalse);
    expect(m.pos(b, AimStep.center), (30100.0, 40000.0), reason: "starts from the partner's aim, 10 steps a pixel");
    expect(m.aimsToSave().keys, ['2']);
  });

  test('tilt moves the same angle as pan, up is up, Shift is finer', () {
    final m = _model([_head('1', 1)]);
    m.move(0, -4, fine: true);
    // 4 px x 10 x 0.25 x (540 / 270)
    expect(m.pos(m.sel, AimStep.center), (22600.0, 49720.0));
  });

  test('back to normal on an aimed head saves the normal center and the default corner', () {
    final m = _model([_head('1', 1, free: false, c: (30000, 40000))]);
    m.backToNormal();
    final saved = m.aimsToSave()['1']!;
    expect((saved.c, saved.k), ((22600, 49700), (19000, 53100)));
  });

  test('stepping past the last head goes to the corners', () {
    final m = _model([_head('1', 1), _head('2', 17)]);
    m.stepTo(1);
    expect(m.sel.id, '2');
    m.stepTo(1);
    expect((m.step, m.sel.id), (AimStep.corner, '1'));
  });

  group('four corners', () {
    test('the other corners start on a guess from the center and the front-left corner', () {
      final m = _model([_head('1', 1, free: false, c: (30000, 50000), k: (27000, 52000))])..four = true;
      final h = m.sel;
      expect([for (final st in extraSteps) m.pos(h, st)], [(33000.0, 52000.0), (33000.0, 48000.0), (27000.0, 48000.0)]);
      m
        ..step = AimStep.frontRight
        ..move(10, 0);
      expect(m.pos(h, AimStep.frontRight), (33100.0, 52000.0));
      expect(m.pos(h, AimStep.backLeft), (26900.0, 48000.0), reason: 'once front-right is aimed, back-left goes through the center from it');
      final saved = m.aimsToSave()['1']!;
      expect((saved.k, saved.oneCorner), ((27000, 52000), false));
      expect(saved.more, [(33100, 52000), (33000, 48000), (26900, 48000)]);
    });

    test('a corner in line with the center needs four, and the extra steps walk only those heads', () {
      // head 2's corner is almost level with its center: one corner can't size it
      final m = _model([
        _head('1', 1, free: false, c: (30000, 50000), k: (26400, 53400)),
        _head('2', 17, free: false, c: (30000, 50000), k: (29800, 53400)),
        _head('3', 33, free: false, c: (30000, 50000), k: (26400, 53400)),
      ])..four = true;
      expect([for (final h in m.heads) m.needsFour(h)], [false, true, false]);
      m.step = AimStep.corner;
      m.select(m.heads[2]);
      m.stepTo(1);
      expect((m.step, m.sel.id), (AimStep.frontRight, '2'));
      expect(m.nav().map((h) => h.id), ['2']);
      expect(m.atEnd, isFalse);
      m.stepTo(1);
      m.stepTo(1);
      expect((m.step, m.sel.id, m.atEnd), (AimStep.backLeft, '2', true));
    });

    test('one corner mode stops after step 2', () {
      final m = _model([_head('1', 1)]);
      m.stepTo(1);
      expect((m.step, m.atEnd), (AimStep.corner, true));
      m.stepTo(1);
      expect(m.step, AimStep.corner);
    });

    test('four corners saved before stay until the head is aimed again', () {
      const more = [(33000, 52000), (33000, 48000), (27000, 48000)];
      final m = _model([_head('1', 1, free: false, c: (30000, 50000), k: (27000, 52000), more: more)]);
      final h = m.sel;
      expect(m.hasFour(h), isTrue);
      expect(m.aimsToSave(), isEmpty, reason: 'nothing touched, nothing sent, the engine keeps them');
      m.move(10, 0);
      expect(m.hasFour(h), isFalse, reason: 'a new center means a new venue');
      final saved = m.aimsToSave()['1']!;
      expect((saved.more, saved.oneCorner), (null, false));
    });

    test('use one corner forgets the four corners', () {
      const more = [(33000, 52000), (33000, 48000), (27000, 48000)];
      final m = _model([_head('1', 1, free: false, c: (30000, 50000), k: (27000, 52000), more: more)]);
      m.oneCorner();
      expect(m.hasFour(m.sel), isFalse);
      final saved = m.aimsToSave()['1']!;
      expect((saved.k, saved.more, saved.oneCorner), (null, null, true));
      expect(saved.toJson()['one'], isTrue);
    });

    test('same as partner copies the four corners', () {
      const more = [(33000, 52000), (33000, 48000), (27000, 48000)];
      final m = _model([_head('1', 1, partner: '2', free: false, c: (30000, 50000), k: (27000, 52000), more: more), _head('2', 17, partner: '1')]);
      m.select(m.heads[1]);
      expect(m.hasFour(m.sel), isTrue, reason: 'while it copies its partner');
      m.sameAsPartner();
      final saved = m.aimsToSave()['2']!;
      expect((saved.c, saved.k), ((30000, 50000), (27000, 52000)));
      expect(saved.more, more);
    });
  });

  test('the output sends only what changed, and the first send clears and jumps', () {
    final m = _model([_head('1', 1), _head('2', 17)]);
    final b = LiveOutputBuffer()..push(m, snap: true);
    expect(b.take(), 'z s:1:2:22600 s:3:4:49700 b:6:255 b:7:200 s:17:18:22600 s:19:20:49700 b:22:0 b:23:0');
    b.push(m);
    expect(b.take(), '', reason: 'nothing changed');
    m.move(1, 0);
    b.push(m);
    expect(b.take(), 'p:1:2:22610');
  });

  test('one request at a time, the rest goes together after it', () async {
    final m = _model([_head('1', 1)]);
    final b = LiveOutputBuffer()..push(m, snap: true);
    final sent = <String>[];
    var reply = Completer<ToolResult>();
    final pump = LiveOutputPump(
      b,
      send: (l) {
        sent.add(l);
        return reply.future;
      },
      onGone: (_) {},
    );
    addTearDown(pump.close);
    pump.kick();
    for (var i = 0; i < 5; i++) {
      m.move(1, 0);
      b.push(m);
      pump.kick();
    }
    expect(sent.length, 1);
    final first = reply;
    reply = Completer<ToolResult>();
    first.complete(const ToolResult(ok: true));
    await Future<void>.delayed(const Duration(milliseconds: 60));
    expect(sent, hasLength(2));
    expect(sent[1], 'p:1:2:22650');
  });
}
