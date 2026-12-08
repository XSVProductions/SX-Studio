part of 'viz_screen.dart';

extension _VizPaperworkActions on _VizScreenState {
  Future<void> _paperwork() async {
    final scene = _scene;
    if (scene == null) return;
    final trusses = [
      for (final s in scene.envelope.obj('scene').list('structures', (j) => j))
        if (s.str('kind') == 'truss') (id: s.str('id'), name: s.str('name')),
    ];
    final picked = await showDialog<_PaperworkChoice>(
      context: context,
      builder: (context) => _PaperworkDialog(models: scene.models.values.toList(), trusses: trusses),
    );
    if (!mounted || picked == null) return;
    final (:ratings, :power) = picked;
    _set(() {
      _paperworkBusy = true;
      _error = '';
    });
    try {
      final file = await _client.vizPaperwork(venueId: scene.venueId, rigId: scene.rigId, ratings: ratings, power: power);
      if (mounted) await _saveMedia((filename: file.filename, mimeType: 'application/pdf', bytes: file.bytes));
    } on Object catch (error) {
      if (mounted) _set(() => _error = _VizScreenState._why(error, 'The paperwork could not be read.'));
    } finally {
      if (mounted) _set(() => _paperworkBusy = false);
    }
  }
}

typedef _PaperworkChoice = ({Map<String, VizPaperRating> ratings, VizPaperPower power});

class _PaperworkDialog extends StatefulWidget {
  const _PaperworkDialog({required this.models, this.trusses = const []});

  final List<VizSceneModel> models;
  final List<({String id, String name})> trusses;

  @override
  State<_PaperworkDialog> createState() => _PaperworkDialogState();
}

class _PaperworkDialogState extends State<_PaperworkDialog> {
  final _values = <(String, String), String>{};
  final _circuits = <String, String>{};
  var _volts = vizPaperVolts.first;
  var _breaker = 20;
  var _error = '';

  double? _read(String model, String key, int max) {
    final raw = _values[(model, key)]?.trim() ?? '';
    if (raw.isEmpty) return null;
    final number = double.tryParse(raw.replaceAll(',', '.'));
    if (number == null || !number.isFinite || number < 0 || number > max) throw const FormatException('Enter valid weight and power ratings.');
    return number;
  }

  void _accept() {
    try {
      final ratings = <String, VizPaperRating>{};
      for (final model in widget.models) {
        final kg = _read(model.id, 'kg', 10000), watts = _read(model.id, 'watts', 100000);
        if (kg != null || watts != null) ratings[model.id] = (weightKg: kg, powerWatts: watts);
      }
      final power = (
        volts: _volts,
        breakerAmps: _breaker,
        circuits: {
          for (final MapEntry(:key, :value) in _circuits.entries)
            if (value.trim().isNotEmpty) key: value.trim(),
        },
      );
      if (power.circuits.values.any((name) => name.length > 24)) throw const FormatException('A circuit name can be 24 letters at most.');
      Navigator.of(context).pop((ratings: ratings, power: power));
    } on FormatException catch (error) {
      setState(() => _error = error.message);
    }
  }

  Widget _input(String model, String key, String label) => TextFormField(
    initialValue: _values[(model, key)] ?? '',
    keyboardType: const TextInputType.numberWithOptions(decimal: true),
    decoration: InputDecoration(labelText: label),
    onChanged: (value) => _values[(model, key)] = value,
    style: TextStyle(color: Sx.text),
  );

  Widget _circuit(String id, String name) => TextFormField(
    key: ValueKey('circuit-$id'),
    initialValue: _circuits[id] ?? '',
    decoration: InputDecoration(labelText: name, hintText: id == vizPaperFloor ? 'Floor' : name),
    onChanged: (value) => _circuits[id] = value,
    style: TextStyle(color: Sx.text),
  );

  @override
  Widget build(BuildContext context) => AlertDialog(
    backgroundColor: Sx.card,
    title: Text('3D View paperwork', style: Sx.title),
    content: SizedBox(
      width: 440,
      child: ConstrainedBox(
        constraints: const BoxConstraints(maxHeight: 390),
        child: ListView(
          shrinkWrap: true,
          children: [
            Text('The PDF includes the top view plot, DMX patch sheet, truss weight and power, and amps on each circuit.', style: Sx.sub),
            if (widget.models.isNotEmpty) ...[
              const SizedBox(height: 12),
              Text('Leave a rating blank to use the fixture profile when available.', style: Sx.sub),
            ],
            for (final model in widget.models) ...[
              const SizedBox(height: 16),
              Text(model.name, style: Sx.label),
              Row(
                children: [
                  Expanded(child: _input(model.id, 'kg', 'Weight kg')),
                  const SizedBox(width: 14),
                  Expanded(child: _input(model.id, 'watts', 'Power W')),
                ],
              ),
            ],
            const SizedBox(height: 20),
            Text('Power', style: Sx.label),
            const SizedBox(height: 8),
            Wrap(
              spacing: 12,
              runSpacing: 8,
              crossAxisAlignment: WrapCrossAlignment.center,
              children: [
                Text('Mains', style: Sx.sub),
                Seg<int>(options: {for (final v in vizPaperVolts) v: '$v V'}, value: _volts, onChanged: (v) => setState(() => _volts = v)),
                Text('Breaker', style: Sx.sub),
                Seg<int>(options: {for (final a in vizPaperBreakers) a: '$a A'}, value: _breaker, onChanged: (v) => setState(() => _breaker = v)),
              ],
            ),
            const SizedBox(height: 8),
            Text('Each truss is its own circuit. Type the same circuit name on trusses that share one.', style: Sx.sub),
            for (final t in widget.trusses) _circuit(t.id, t.name),
            _circuit(vizPaperFloor, 'Fixtures on no truss'),
            if (_error.isNotEmpty) ErrorBox(_error),
          ],
        ),
      ),
    ),
    actions: [
      MiniButton('Cancel', onPressed: () => Navigator.of(context).pop()),
      MiniButton('Save PDF', primary: true, onPressed: _accept),
    ],
  );
}
