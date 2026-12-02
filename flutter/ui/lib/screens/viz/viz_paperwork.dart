part of 'viz_screen.dart';

extension _VizPaperworkActions on _VizScreenState {
  Future<void> _paperwork() async {
    final scene = _scene;
    if (scene == null) return;
    final ratings = await showDialog<Map<String, VizPaperRating>>(
      context: context,
      builder: (context) => _PaperworkDialog(models: scene.models.values.toList()),
    );
    if (!mounted || ratings == null) return;
    _set(() {
      _paperworkBusy = true;
      _error = '';
    });
    try {
      final file = await _client.vizPaperwork(venueId: scene.venueId, rigId: scene.rigId, ratings: ratings);
      if (mounted) await _saveMedia((filename: file.filename, mimeType: 'application/pdf', bytes: file.bytes));
    } on Object catch (error) {
      if (mounted) _set(() => _error = _VizScreenState._why(error, 'The paperwork could not be read.'));
    } finally {
      if (mounted) _set(() => _paperworkBusy = false);
    }
  }
}

class _PaperworkDialog extends StatefulWidget {
  const _PaperworkDialog({required this.models});

  final List<VizSceneModel> models;

  @override
  State<_PaperworkDialog> createState() => _PaperworkDialogState();
}

class _PaperworkDialogState extends State<_PaperworkDialog> {
  final _values = <(String, String), String>{};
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
      Navigator.of(context).pop(ratings);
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
            Text('The PDF includes the top view plot, DMX patch sheet, and truss weight and power.', style: Sx.sub),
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
