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
        if (s.isTruss) s,
    ];
    final bars = trusses.where((t) => !t.upright && vizBar(t) != null).toList();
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
          ..._floorPlanPanel(v),
          gap,
          Wrap(
            spacing: 6,
            crossAxisAlignment: WrapCrossAlignment.center,
            children: [
              Text('TRUSSES', style: Sx.label),
              MiniButton('Add truss', icon: Icons.add, onPressed: () => _addTruss(v)),
              MiniButton('Add upright truss', icon: Icons.add, onPressed: () => _addTruss(v, upright: true)),
            ],
          ),
          const SizedBox(height: 8),
          if (trusses.isEmpty) Text('No trusses yet.', style: Sx.sub),
          for (final t in trusses) ..._trussRows(v, t),
          gap,
          ..._objectsPanel(v),
          gap,
          ..._tiersPanel(v),
          if (picked.isNotEmpty && bars.isNotEmpty) ...[gap, ..._hangForm(v, bars, picked)],
          if (picked.length == 1) ...[gap, ..._placeForm(v, picked.single)],
          if (picked.isEmpty) ...[gap, Text('Pick fixtures in the list or the view to hang them on a truss or set where they are.', style: Sx.sub)],
          if (_saved != null) ...[
            const SizedBox(height: 22),
            Align(
              alignment: Alignment.centerLeft,
              child: MiniButton('Delete venue', icon: Icons.delete_outline, danger: true, onPressed: () => unawaited(_deleteVenue())),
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

  Widget _positionField(Key key, String axis, double value, VizRoom room, ValueChanged<double> set, {String? heightLabel, double? heightMax}) =>
      VizNumField.length(
        key: key,
        label: switch (axis) {
          'x' => 'Left to right, minus is left',
          'z' => 'Front to back, minus is towards the back',
          _ => heightLabel ?? 'Height above floor',
        },
        metres: value,
        feet: _feet,
        min: switch (axis) {
          'x' => -room.width / 2,
          'z' => -room.length / 2,
          _ => 0,
        },
        max: switch (axis) {
          'x' => room.width / 2,
          'z' => room.length / 2,
          _ => heightMax ?? room.height,
        },
        showRange: true,
        onCommit: set,
      );

  // ---------------------------------------------------------------- trusses

  void _addTruss(VizVenue v, {bool upright = false}) {
    final id = vizFreeStructureId(v);
    final n = v.structures.where((s) => s.isTruss).length;
    final room = v.room;
    final length = upright ? math.min(8 * vizFootM, room.height) : math.min(20 * vizFootM, room.width);
    final height = upright ? 0.0 : math.min(12 * vizFootM, room.height);
    // the first over the front of the dance floor, then further back each time
    final z = (room.danceFloorLength / 2 - n * 6 * vizFootM).clamp(-room.length / 2, room.length / 2);
    final name = upright ? 'Upright truss ${n + 1}' : 'Truss ${n + 1}';
    _edit((v) => vizPutTruss(v, vizTruss(id: id, name: name, length: length, height: height, z: z, upright: upright)));
    _pickStructure(id);
    if (!upright) _set(() => _hangTruss ??= id);
  }

  void _changeTruss(
    VizStructure t, {
    String? name,
    double? length,
    double? height,
    double? x,
    double? z,
    double? turn,
    double? tilt,
    bool? upright,
    String? tier,
    bool clearTier = false,
  }) {
    _edit(
      (v) => vizPutTruss(
        v,
        vizEditTruss(
          v,
          vizStructure(v, t.id) ?? t,
          name: name,
          length: length,
          height: height,
          x: x,
          z: z,
          turn: turn,
          tilt: tilt,
          upright: upright,
          tier: tier,
          clearTier: clearTier,
        ),
      ),
    );
  }

  List<Widget> _trussRows(VizVenue v, VizStructure t) {
    final open = _openTruss == t.id;
    final pose = vizStructureWorld(v, t.id) ?? t.pose;
    final halfHeight = vizTrussHalfHeight(t.size, pose.rotation);
    final height = pose.position.y - (t.upright ? halfHeight : 0);
    final angles = vizTrussAngles(t, pose.rotation);
    final lengthLimit = t.upright ? math.max(.1, v.room.height - height) : 1000.0;
    final hung = _rigFor(v)?.placements.values.where((p) => p.attachment?.structureId == t.id).length ?? 0;
    return [
      InkWell(
        borderRadius: BorderRadius.circular(8),
        onTap: () => _pickStructure(open ? null : t.id),
        child: Padding(
          padding: const EdgeInsets.symmetric(vertical: 6),
          child: Row(
            children: [
              Icon(open ? Icons.expand_less : Icons.expand_more, size: 18, color: Sx.dim),
              const SizedBox(width: 4),
              Expanded(
                child: Text(t.name, style: TextStyle(color: Sx.text, fontSize: 13)),
              ),
              Flexible(
                child: Text(
                  '${_len(t.span)} at ${_len(height)}${hung > 0 ? ', $hung mounted' : ''}',
                  textAlign: TextAlign.end,
                  style: TextStyle(color: Sx.dim, fontSize: 12),
                ),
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
              Align(
                alignment: Alignment.centerLeft,
                child: Seg<bool>(
                  value: t.upright,
                  options: const {false: 'Horizontal', true: 'Upright'},
                  onChanged: (value) => _changeTruss(t, upright: value),
                ),
              ),
              VizNumField.length(
                key: ValueKey('${t.id}-len'),
                label: 'Length',
                metres: t.span,
                feet: _feet,
                min: .1,
                max: lengthLimit,
                showRange: t.upright,
                onCommit: (x) => _changeTruss(t, length: x),
              ),
              _positionField(
                ValueKey('${t.id}-h'),
                'y',
                height,
                v.room,
                (x) => _changeTruss(t, height: x),
                heightLabel: t.upright ? 'Base height above floor' : 'Centre height above floor',
                heightMax: t.upright ? math.max(0, v.room.height - 2 * halfHeight) : v.room.height,
              ),
              _positionField(ValueKey('${t.id}-z'), 'z', pose.position.z, v.room, (x) => _changeTruss(t, z: x)),
              _positionField(ValueKey('${t.id}-x'), 'x', pose.position.x, v.room, (x) => _changeTruss(t, x: x)),
              VizNumField.degrees(
                key: ValueKey('${t.id}-turn'),
                label: 'Turn',
                deg: angles.heading,
                onCommit: (d) => _changeTruss(t, turn: d),
              ),
              VizNumField.degrees(
                key: ValueKey('${t.id}-tilt'),
                label: 'Tilt',
                deg: angles.tilt,
                limit: 89,
                onCommit: (d) => _changeTruss(t, tilt: d),
              ),
              _tierPicker(
                v,
                value: t.tier,
                onPick: (tier) => _changeTruss(t, tier: tier, clearTier: tier == null),
              ),
              Text('Left and front positions are measured from the room centre.', style: TextStyle(color: Sx.dim, fontSize: 11.5)),
              const SizedBox(height: 6),
              Align(
                alignment: Alignment.centerLeft,
                child: MiniButton(
                  'Remove truss',
                  danger: true,
                  onPressed: () {
                    _edit((v) => vizRemoveStructure(v, t.id));
                    _set(() {
                      if (_hangTruss == t.id) _hangTruss = null;
                    });
                    _pickStructure(null);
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
          if (n > 1)
            const ControlTip(
              'Right to left',
              'Reverse the order of the fixtures along this truss.',
            ).wrap(MiniButton('Right to left', on: _hangReverse, onPressed: () => _set(() => _hangReverse = !_hangReverse)), touch: true),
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
    final forget = const ControlTip(
      'Back to rough spot',
      'Clear the saved placement so the fixture returns to its default spot.',
    ).wrap(MiniButton('Back to rough spot', onPressed: () => _editRig((v, r) => vizUnplace(r, f.id))), touch: true);
    if (a != null) {
      final t = vizStructure(v, a.structureId);
      final mount = t?.mounts.where((m) => m.id == a.mountId).firstOrNull;
      final onTop = t?.upright == true && mount?.length == 0;
      final drop = -p.pose.position.y;
      final turn = vizTurnDeg(p.pose.rotation);
      void hung({double? along, double? below, double? deg}) =>
          _editRig((v, r) => vizSetHung(r, f.id, distance: along ?? a.distance, drop: below ?? drop, turnDeg: deg ?? turn));
      return [
        ...head,
        VizFact('On truss', t?.name ?? a.structureId),
        if (!onTop)
          VizNumField.length(
            key: ValueKey('${f.fixtureId}-${f.member}-along'),
            label: t?.upright == true ? 'From the base' : 'From its left end',
            metres: a.distance,
            feet: _feet,
            max: mount?.length ?? 1000,
            showRange: true,
            onCommit: (x) => hung(along: x),
          ),
        VizNumField.length(
          key: ValueKey('${f.fixtureId}-${f.member}-drop'),
          label: onTop ? 'Above the top' : 'Below the truss',
          metres: onTop ? -drop : drop,
          feet: _feet,
          min: -10,
          max: 10,
          showRange: true,
          onCommit: (x) => hung(below: onTop ? -x : x),
        ),
        VizNumField.degrees(
          key: ValueKey('${f.fixtureId}-${f.member}-turn'),
          label: 'Turn',
          deg: turn,
          onCommit: (d) => hung(deg: d),
        ),
        _tierPicker(v, value: p.tier, onPick: (tier) => _editRig((v, r) => vizSetPlacementTier(r, f.id, tier))),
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
      _positionField(ValueKey('${f.fixtureId}-${f.member}-x'), 'x', pos.x, v.room, (x) => at(x: x)),
      _positionField(ValueKey('${f.fixtureId}-${f.member}-y'), 'y', pos.y, v.room, (y) => at(y: y)),
      _positionField(ValueKey('${f.fixtureId}-${f.member}-z'), 'z', pos.z, v.room, (z) => at(z: z)),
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
      _tierPicker(v, value: p.tier, onPick: (tier) => _editRig((v, r) => vizSetPlacementTier(r, f.id, tier))),
      Align(alignment: Alignment.centerLeft, child: forget),
    ];
  }
}
