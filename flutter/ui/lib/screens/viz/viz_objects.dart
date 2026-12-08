part of 'viz_screen.dart';

const _objectModels = {
  'dj_booth': 'DJ booth',
  'banquet_table_round': 'Round table',
  'table_long': 'Long table',
  'cocktail_table': 'Cocktail table',
  'chiavari_chair': 'Chair',
  'led_wall': 'LED wall',
  'pillar': 'Pillar',
  'mirror_ball': 'Mirror ball',
  'stage': 'Stage',
  'person_standing_man': 'Standing man',
  'person_standing_woman': 'Standing woman',
  'person_guest_seated': 'Seated guest',
  'pa_sub_stack': 'Subwoofer stack',
  'pa_column_array': 'Column speaker',
  'stage_monitor': 'Stage monitor',
  'mic_stand': 'Microphone stand',
  'floral_centerpiece': 'Floral centerpiece',
  'chandelier_8arm': 'Chandelier',
  'ceremony_arch': 'Ceremony arch',
};

const _objectTints = {
  '': 'Model colours',
  '#ffffff': 'White',
  '#303840': 'Charcoal',
  '#865b3d': 'Wood',
  '#b78950': 'Gold',
  '#7d344f': 'Burgundy',
  '#375a81': 'Blue',
};

extension _VizObjects on _VizScreenState {
  List<Widget> _objectsPanel(VizVenue venue) => [
    Text('OBJECTS', style: Sx.label),
    const SizedBox(height: 8),
    Wrap(
      spacing: 8,
      runSpacing: 6,
      children: [
        MiniButton('Add object', onPressed: _importingObject ? null : () => unawaited(_pickObjectModel(venue.id))),
        MiniButton(_importingObject ? 'Importing model' : 'Import model', onPressed: _importingObject ? null : () => unawaited(_importObjectModel(venue.id))),
      ],
    ),
    const SizedBox(height: 8),
    if (venue.objects.isEmpty) Text('No objects yet.', style: Sx.sub),
    for (final object in venue.objects)
      if (object.id == _openObject)
        ..._objectFields(object, venue)
      else
        Align(
          alignment: Alignment.centerLeft,
          child: MiniButton(object.name, onPressed: () => _pickObject(object.id)),
        ),
  ];

  Future<void> _pickObjectModel(String venueId) async {
    final future = _client.vizModels();
    final chosen = await showDialog<VizModelFile>(
      context: context,
      builder: (dialog) => AlertDialog(
        backgroundColor: Sx.card,
        title: Text('Add venue object', style: Sx.title),
        content: SizedBox(
          width: 340,
          child: FutureBuilder<List<VizModelFile>>(
            future: future,
            builder: (context, state) => ListView(
              shrinkWrap: true,
              children: [
                for (final MapEntry(:key, :value) in _objectModels.entries)
                  ListTile(
                    title: Text(value, style: Sx.sub),
                    onTap: () => Navigator.pop(dialog, VizModelFile(key, value)),
                  ),
                if (state.connectionState == ConnectionState.waiting) Text('Reading imported models.', style: Sx.sub),
                if (state.hasError) Text('The imported models could not be read.', style: Sx.sub),
                for (final model in state.data ?? const [])
                  ListTile(
                    title: Text(model.name, style: Sx.sub),
                    onTap: () => Navigator.pop(dialog, model),
                  ),
              ],
            ),
          ),
        ),
        actions: [MiniButton('Cancel', onPressed: () => Navigator.pop(dialog))],
      ),
    );
    if (mounted && chosen != null) _addObject(venueId, chosen);
  }

  Future<void> _importObjectModel(String venueId) async {
    _set(() => _importingObject = true);
    try {
      final file = await openFile(
        acceptedTypeGroups: const [
          XTypeGroup(label: '3D models', extensions: ['glb', 'gltf', 'obj'], uniformTypeIdentifiers: ['public.data']),
        ],
      );
      if (file == null || !mounted) return;
      if (await file.length() > vizModelMaxBytes) throw const FormatException('The model exceeds 2.75 MB.');
      final bytes = await file.readAsBytes();
      if (!mounted) return;
      final model = await _client.importVizModel(file.name, bytes);
      if (mounted) _addObject(venueId, model);
    } on Object catch (error) {
      if (mounted) {
        _set(
          () => _error = switch (error) {
            ApiException(:final message) || FormatException(:final message) => message,
            _ => 'The model could not be imported.',
          },
        );
      }
    } finally {
      if (mounted) _set(() => _importingObject = false);
    }
  }

  void _addObject(String venueId, VizModelFile model) {
    final venue = _draft;
    if (!_setup || venue == null || venue.id != venueId) return;
    final id = vizNewId();
    final y = model.modelRef == 'mirror_ball' ? (venue.room.height - .5).clamp(0.0, 1000.0) : 0.0;
    final object = VizObject(id, model.name, model.modelRef, VizPose((x: 0, y: y, z: 0), vizIdentity.rotation), (x: 1, y: 1, z: 1));
    _edit((v) => vizCopy(v, objects: [...v.objects, object]));
    _pickObject(id);
  }

  void _changeObject(String id, Json fields, {bool preview = true}) {
    _edit(
      (venue) => vizCopy(
        venue,
        objects: [
          for (final object in venue.objects) object.id == id ? VizObject.fromJson({...object.toJson(), ...fields}) : object,
        ],
      ),
      preview: preview,
    );
  }

  void _objectTransform(Json message) {
    final id = message['objectId'];
    if (!_setup || id is! String || message['commit'] == false || _draft?.objects.any((object) => object.id == id) != true) return;
    _changeObject(id, {
      for (final key in ['position', 'rotation', 'scale'])
        if (message.containsKey(key)) key: message[key],
    }, preview: false);
  }

  List<Widget> _objectFields(VizObject object, VizVenue venue) {
    final room = venue.room;
    final id = object.id, position = vizVectorJson(object.pose.position), scale = vizVectorJson(object.scale);
    const axes = ['X', 'Y', 'Z'];
    final forward = vizRotate(object.pose.rotation, (x: 0, y: 0, z: 1));
    final yaw = forward.y.abs() < .999999 ? math.atan2(forward.x, forward.z) * 180 / math.pi : 0.0;
    return [
      MiniButton(object.name, on: true, onPressed: () => _pickObject(null)),
      VizTextField(key: ValueKey('$id-name'), label: 'Object name', text: object.name, onCommit: (name) => _changeObject(id, {'name': name})),
      for (var i = 0; i < axes.length; i++)
        _positionField(
          ValueKey('$id-position-$i'),
          axes[i].toLowerCase(),
          position[i],
          room,
          (value) => _changeObject(id, {
            'position': [...position]..[i] = value,
          }),
        ),
      VizNumField.degrees(
        key: ValueKey('$id-turn'),
        label: 'Turn',
        deg: yaw,
        onCommit: (value) {
          final turn = VizPose(vizIdentity.position, vizYaw(value - yaw)).compose(VizPose(vizIdentity.position, object.pose.rotation));
          _changeObject(id, {'rotation': turn.toJson()['rotation']});
        },
      ),
      for (var i = 0; i < axes.length; i++)
        VizNumField(
          key: ValueKey('$id-scale-$i'),
          label: 'Scale ${axes[i]}',
          text: scale[i].toString(),
          parse: (text) {
            final value = double.tryParse(text);
            return value != null && value >= .001 && value <= 1000 ? value : null;
          },
          onCommit: (value) => _changeObject(id, {
            'scale': [...scale]..[i] = value,
          }),
        ),
      SxMenu<String>(
        items: {..._objectTints, if (object.color case final color? when !_objectTints.containsKey(color)) color: 'Custom colour'},
        value: object.color ?? '',
        onPick: (color) => _changeObject(id, {'color': color.isEmpty ? null : color}),
      ),
      const SizedBox(height: 6),
      _tierPicker(venue, value: object.tier, onPick: (tier) => _changeObject(id, {'tier': tier})),
      const SizedBox(height: 8),
      Wrap(
        spacing: 8,
        children: [
          MiniButton('Visible', on: object.visible, onPressed: () => _changeObject(id, {'visible': !object.visible})),
          MiniButton(
            'Remove object',
            danger: true,
            onPressed: () => _edit((v) => vizCopy(v, objects: v.objects.where((candidate) => candidate.id != id).toList())),
          ),
        ],
      ),
      const SizedBox(height: 8),
    ];
  }
}
