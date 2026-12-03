part of 'viz_screen.dart';

/// The Setup side of the 3D View: the venue's name and room, its trusses,
/// hanging the picked fixtures in a row on a truss, and exact numbers for
/// one picked fixture. Every number is in feet unless Feet is off.
extension _SetupPanel on _VizScreenState {
  Widget _setupPanel() {
    final v = _draft;
    if (v == null) {
      return _panel(Text('Pick a venue, or start a new one, to set it up.', style: Sx.sub));
    }
    final room = v.room;
    final trusses = [
      for (final s in v.structures)
        if (s.kind == VizStructureKind.truss) s,
    ];
    final s = _scene;
    final picked = [
      if (s != null)
        for (final f in s.fixtures)
          if (_picked.contains(f.id)) f,
    ];
    const gap = SizedBox(height: 14);
    return _panel(
      ListView(
        children: [
          Text('VENUE', style: Sx.label),
          const SizedBox(height: 8),
          VizTextField(
            key: const ValueKey('name'),
            label: 'Name',
            text: v.name,
            onCommit: (t) => _edit((v) => vizCopy(v, name: t)),
          ),
          gap,
          Text('ROOM', style: Sx.label),
          const SizedBox(height: 8),
          _roomField('Width', room.width, (x) => VizRoom(x, room.length, room.height, room.danceFloorWidth, room.danceFloorLength)),
          _roomField('Length', room.length, (x) => VizRoom(room.width, x, room.height, room.danceFloorWidth, room.danceFloorLength)),
          _roomField('Ceiling', room.height, (x) => VizRoom(room.width, room.length, x, room.danceFloorWidth, room.danceFloorLength)),
          _roomField(
            'Dance floor width',
            room.danceFloorWidth,
            (x) => VizRoom(room.width, room.length, room.height, x, room.danceFloorLength),
            max: room.width,
          ),
          _roomField(
            'Dance floor length',
            room.danceFloorLength,
            (x) => VizRoom(room.width, room.length, room.height, room.danceFloorWidth, x),
            max: room.length,
          ),
          Text('Length runs from the back of the room to the stage.', style: TextStyle(color: Sx.dim, fontSize: 11.5)),
          gap,
          Row(
            children: [
              Expanded(child: Text('TRUSSES', style: Sx.label)),
              MiniButton('Add truss', icon: Icons.add, onPressed: () => _addTruss(v)),
            ],
          ),
          const SizedBox(height: 8),
          if (trusses.isEmpty) Text('No trusses yet.', style: Sx.sub),
          for (final t in trusses) ..._trussRows(v, t),
          gap,
          ..._objectsPanel(v),
          if (picked.isNotEmpty && trusses.isNotEmpty) ...[gap, ..._hangForm(v, trusses, picked)],
          if (picked.length == 1) ...[gap, ..._placeForm(v, picked.single)],
          if (picked.isEmpty) ...[gap, Text('Pick fixtures in the list or the view to hang them on a truss or set where they are.', style: Sx.sub)],
          if (_saved != null) ...[
            const SizedBox(height: 22),
            Align(
              alignment: Alignment.centerLeft,
              child: MiniButton('Delete venue', icon: Icons.delete_outline, onPressed: () => unawaited(_deleteVenue())),
            ),
          ],
        ],
      ),
    );
  }

  Widget _roomField(String label, double metres, VizRoom Function(double) room, {double? max}) => VizNumField.length(
    key: ValueKey('room-$label'),
    label: label,
    metres: metres,
    feet: _feet,
    min: .5,
    max: max ?? 1000,
    onCommit: (x) => _edit((v) => vizWithRoom(v, room(x))),
  );

  // ---------------------------------------------------------------- trusses

  void _addTruss(VizVenue v) {
    final id = vizFreeStructureId(v);
    final n = v.structures.where((s) => s.kind == VizStructureKind.truss).length;
    final room = v.room;
    final length = (20 * vizFootM).clamp(.5, room.width);
    final height = (12 * vizFootM).clamp(.5, room.height - .3);
    // the first over the front of the dance floor, then further back each time
    final z = (room.danceFloorLength / 2 - n * 3 * vizFootM * 2).clamp(-room.length / 2 + .5, room.length / 2 - .5);
    _edit((v) => vizPutTruss(v, vizTruss(id: id, name: 'Truss ${n + 1}', length: length, height: height, z: z)));
    _set(() {
      _openTruss = id;
      _hangTruss ??= id;
    });
  }

  void _changeTruss(VizStructure t, {String? name, double? length, double? height, double? x, double? z, double? turn}) {
    final bar = vizBar(t);
    _edit(
      (v) => vizPutTruss(
        v,
        vizTruss(
          id: t.id,
          name: name ?? t.name,
          length: length ?? bar?.length ?? t.size.x,
          height: height ?? t.pose.position.y,
          x: x ?? t.pose.position.x,
          z: z ?? t.pose.position.z,
          turnDeg: turn ?? vizTurnDeg(t.pose.rotation),
        ),
      ),
    );
  }

  List<Widget> _trussRows(VizVenue v, VizStructure t) {
    final open = _openTruss == t.id;
    final bar = vizBar(t);
    final hung = _rigFor(v)?.placements.values.where((p) => p.attachment?.structureId == t.id).length ?? 0;
    return [
      InkWell(
        borderRadius: BorderRadius.circular(8),
        onTap: () => _set(() => _openTruss = open ? null : t.id),
        child: Padding(
          padding: const EdgeInsets.symmetric(vertical: 6),
          child: Row(
            children: [
              Icon(open ? Icons.expand_less : Icons.expand_more, size: 18, color: Sx.dim),
              const SizedBox(width: 4),
              Expanded(
                child: Text(t.name, style: TextStyle(color: Sx.text, fontSize: 13)),
              ),
              Text(
                '${_len(bar?.length ?? t.size.x)} at ${_len(t.pose.position.y)}${hung > 0 ? ', $hung hung' : ''}',
                style: TextStyle(color: Sx.dim, fontSize: 12),
              ),
            ],
          ),
        ),
      ),
      if (open)
        Container(
          margin: const EdgeInsets.only(left: 8, bottom: 8),
          padding: const EdgeInsets.only(left: 10),
          decoration: BoxDecoration(
            border: Border(left: BorderSide(color: Sx.line)),
          ),
          child: Column(
            children: [
              VizTextField(
                key: ValueKey('${t.id}-name'),
                label: 'Name',
                text: t.name,
                onCommit: (n) => _changeTruss(t, name: n),
              ),
              VizNumField.length(
                key: ValueKey('${t.id}-len'),
                label: 'Length',
                metres: bar?.length ?? t.size.x,
                feet: _feet,
                min: .1,
                onCommit: (x) => _changeTruss(t, length: x),
              ),
              VizNumField.length(
                key: ValueKey('${t.id}-h'),
                label: 'Height',
                metres: t.pose.position.y,
                feet: _feet,
                max: v.room.height,
                onCommit: (x) => _changeTruss(t, height: x),
              ),
              VizNumField.length(
                key: ValueKey('${t.id}-z'),
                label: 'Towards stage',
                metres: t.pose.position.z,
                feet: _feet,
                min: -v.room.length / 2,
                max: v.room.length / 2,
                onCommit: (x) => _changeTruss(t, z: x),
              ),
              VizNumField.length(
                key: ValueKey('${t.id}-x'),
                label: 'Left, right',
                metres: t.pose.position.x,
                feet: _feet,
                min: -v.room.width / 2,
                max: v.room.width / 2,
                onCommit: (x) => _changeTruss(t, x: x),
              ),
              VizNumField.degrees(
                key: ValueKey('${t.id}-turn'),
                label: 'Turn',
                deg: vizTurnDeg(t.pose.rotation),
                onCommit: (d) => _changeTruss(t, turn: d),
              ),
              Text('Measured to the middle of the truss from the dance floor centre.', style: TextStyle(color: Sx.dim, fontSize: 11.5)),
              const SizedBox(height: 6),
              Align(
                alignment: Alignment.centerLeft,
                child: MiniButton(
                  'Remove truss',
                  onPressed: () {
                    _edit((v) => vizRemoveStructure(v, t.id));
                    _set(() {
                      if (_hangTruss == t.id) _hangTruss = null;
                      _openTruss = null;
                    });
                  },
                ),
              ),
            ],
          ),
        ),
    ];
  }

  // -------------------------------------------------------------- hang a row

  List<Widget> _hangForm(VizVenue v, List<VizStructure> trusses, List<VizSceneFixture> picked) {
    final target = trusses.any((t) => t.id == _hangTruss) ? _hangTruss! : trusses.first.id;
    final n = picked.length;
    return [
      Text(n == 1 ? 'HANG THE PICKED FIXTURE' : 'HANG $n PICKED IN A ROW', style: Sx.label),
      const SizedBox(height: 8),
      SxMenu<String>(items: {for (final t in trusses) t.id: t.name}, value: target, onPick: (id) => _set(() => _hangTruss = id)),
      const SizedBox(height: 8),
      if (n > 1)
        VizNumField.length(
          key: const ValueKey('hang-spacing'),
          label: 'Spacing, 0 spreads evenly',
          metres: _hangSpacing ?? 0,
          feet: _feet,
          onCommit: (x) => _set(() => _hangSpacing = x <= 0 ? null : x),
        ),
      VizNumField.length(
        key: const ValueKey('hang-drop'),
        label: 'Below the truss',
        metres: _hangDrop,
        feet: _feet,
        max: 10,
        onCommit: (x) => _set(() => _hangDrop = x),
      ),
      Wrap(
        spacing: 8,
        runSpacing: 6,
        crossAxisAlignment: WrapCrossAlignment.center,
        children: [
          Seg<bool>(value: _hangBack, options: const {false: 'Face stage', true: 'Face back'}, onChanged: (b) => _set(() => _hangBack = b)),
          if (n > 1) MiniButton('Right to left', on: _hangReverse, onPressed: () => _set(() => _hangReverse = !_hangReverse)),
        ],
      ),
      const SizedBox(height: 8),
      Align(
        alignment: Alignment.centerLeft,
        child: MiniButton(
          n == 1 ? 'Hang it' : 'Hang $n',
          primary: true,
          onPressed: () => _editRig(
            (v, r) =>
                vizHangRow(v, r, [for (final f in picked) f.id], target, spacing: _hangSpacing, drop: _hangDrop, faceBack: _hangBack, reverse: _hangReverse),
          ),
        ),
      ),
    ];
  }

  // ------------------------------------------------------------ one fixture

  List<Widget> _placeForm(VizVenue v, VizSceneFixture f) {
    final p = _placement(f.id);
    final a = p?.attachment;
    final label = _scene?.label(f) ?? f.name;
    final head = [Text('PLACE ${label.toUpperCase()}', style: Sx.label, maxLines: 2, overflow: TextOverflow.ellipsis), const SizedBox(height: 8)];
    if (p == null) {
      return [
        ...head,
        Text('This fixture stands in a rough spot. Hang it on a truss above, or set its spot by numbers.', style: Sx.sub),
        const SizedBox(height: 8),
        Align(
          alignment: Alignment.centerLeft,
          child: MiniButton('Set by numbers', onPressed: () => _editRig((v, r) => vizPlaceAt(r, f.id, f.pose.position, f.pose.rotation))),
        ),
      ];
    }
    final forget = MiniButton('Back to rough spot', onPressed: () => _editRig((v, r) => vizUnplace(r, f.id)));
    if (a != null) {
      final t = vizStructure(v, a.structureId);
      final bar = t == null ? null : vizBar(t);
      final drop = -p.pose.position.y;
      final turn = vizTurnDeg(p.pose.rotation);
      void hung({double? along, double? below, double? deg}) =>
          _editRig((v, r) => vizSetHung(r, f.id, distance: along ?? a.distance, drop: below ?? drop, turnDeg: deg ?? turn));
      return [
        ...head,
        VizFact('On truss', t?.name ?? a.structureId),
        VizNumField.length(
          key: ValueKey('${f.fixtureId}-${f.member}-along'),
          label: 'From its left end',
          metres: a.distance,
          feet: _feet,
          max: bar?.length ?? 1000,
          onCommit: (x) => hung(along: x),
        ),
        VizNumField.length(
          key: ValueKey('${f.fixtureId}-${f.member}-drop'),
          label: 'Below the truss',
          metres: drop,
          feet: _feet,
          min: -10,
          max: 10,
          onCommit: (x) => hung(below: x),
        ),
        VizNumField.degrees(
          key: ValueKey('${f.fixtureId}-${f.member}-turn'),
          label: 'Turn',
          deg: turn,
          onCommit: (d) => hung(deg: d),
        ),
        const SizedBox(height: 6),
        Wrap(
          spacing: 8,
          runSpacing: 6,
          children: [
            MiniButton(
              'Take off truss',
              onPressed: () => _editRig((v, r) {
                final w = vizPlacementWorld(v, p);
                return w == null ? r : vizPlaceAt(r, f.id, w.position, w.rotation);
              }),
            ),
            forget,
          ],
        ),
      ];
    }
    final pos = p.pose.position;
    final standing = vizIsStanding(p.pose.rotation);
    final turn = vizTurnDeg(p.pose.rotation);
    void at({double? x, double? y, double? z, double? deg, bool? stand}) =>
        _editRig((v, r) => vizPlaceAt(r, f.id, (x: x ?? pos.x, y: y ?? pos.y, z: z ?? pos.z), vizFixtureRotation(deg ?? turn, standing: stand ?? standing)));
    return [
      ...head,
      VizNumField.length(
        key: ValueKey('${f.fixtureId}-${f.member}-x'),
        label: 'Left, right',
        metres: pos.x,
        feet: _feet,
        min: -v.room.width / 2,
        max: v.room.width / 2,
        onCommit: (x) => at(x: x),
      ),
      VizNumField.length(
        key: ValueKey('${f.fixtureId}-${f.member}-y'),
        label: 'Height',
        metres: pos.y,
        feet: _feet,
        max: v.room.height,
        onCommit: (y) => at(y: y),
      ),
      VizNumField.length(
        key: ValueKey('${f.fixtureId}-${f.member}-z'),
        label: 'Towards stage',
        metres: pos.z,
        feet: _feet,
        min: -v.room.length / 2,
        max: v.room.length / 2,
        onCommit: (z) => at(z: z),
      ),
      VizNumField.degrees(
        key: ValueKey('${f.fixtureId}-${f.member}-turn'),
        label: 'Turn',
        deg: turn,
        onCommit: (d) => at(deg: d),
      ),
      Padding(
        padding: const EdgeInsets.only(bottom: 8),
        child: Seg<bool>(
          value: standing,
          options: const {false: 'Hung', true: 'Standing'},
          onChanged: (b) => at(stand: b),
        ),
      ),
      Align(alignment: Alignment.centerLeft, child: forget),
    ];
  }
}
