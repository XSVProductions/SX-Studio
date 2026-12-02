part of 'viz_screen.dart';

extension _VizExchangeActions on _VizScreenState {
  Widget _exchangeMenu() => SizedBox(
    width: 155,
    child: SxMenu<String>(
      items: {
        'mvr-in': 'Import MVR venue',
        if (_saved != null && !_dirty) 'mvr-out': 'Export MVR venue',
        if (_scene?.models.isNotEmpty == true) 'gdtf-in': 'Import GDTF fixture',
      },
      value: null,
      hint: _exchangeBusy ? 'Working' : 'Import or export',
      hintColor: Sx.text,
      onPick: _exchangeBusy ? null : (action) => unawaited(_runExchange(action)),
    ),
  );

  Future<void> _runExchange(String action) async {
    _set(() {
      _exchangeBusy = true;
      _error = '';
    });
    try {
      switch (action) {
        case 'mvr-in':
          if (!await _okToLeave() || !mounted) return;
          final file = await _pickExchange('mvr');
          if (file == null || !mounted) return;
          final result = await _client.importMvr(file.name, await file.readAsBytes());
          if (!mounted) return;
          final venue = VizVenue.fromJson(result.obj('venue'));
          _set(() {
            _saved = _draft = venue;
            _venueId = venue.id;
            _openTruss = _openObject = null;
            _markDirty(false);
          });
          await _loadVenues();
          await _loadScene();
          if (!mounted) return;
          _restartStream();
          final warnings = result.strList('warnings');
          if (warnings.isNotEmpty) _set(() => _error = warnings.take(4).join('\n'));
        case 'mvr-out':
          final venue = _saved;
          if (venue == null || _dirty) return;
          final result = await _client.exportMvr(venue.id, rigId: _scene?.rigId);
          if (!mounted) return;
          final filename = result.str('name').replaceAll(RegExp(r'[^A-Za-z0-9._ -]'), '_');
          await _saveMedia((filename: filename, mimeType: 'application/zip', bytes: base64Decode(result.str('data'))));
        case 'gdtf-in':
          final target = await _chooseGdtfTarget();
          if (target == null || !mounted) return;
          final file = await _pickExchange('gdtf');
          if (file == null || !mounted) return;
          final imported = await _client.importGdtf(target.id, await file.readAsBytes(), mode: target.mode);
          if (!mounted) return;
          await _loadScene();
          if (!mounted) return;
          _restartStream();
          ScaffoldMessenger.maybeOf(context)?.showSnackBar(SnackBar(content: Text('Imported ${imported.str('name')} in ${imported.str('mode')} mode.')));
      }
    } on Object catch (error) {
      if (mounted) _set(() => _error = _VizScreenState._why(error, 'The file could not be exchanged.'));
    } finally {
      if (mounted) _set(() => _exchangeBusy = false);
    }
  }

  Future<XFile?> _pickExchange(String extension) async {
    final file = await openFile(
      acceptedTypeGroups: [
        XTypeGroup(label: extension.toUpperCase(), extensions: [extension], uniformTypeIdentifiers: const ['public.data']),
      ],
    );
    if (file != null && await file.length() > vizExchangeMaxBytes) throw const FormatException('The archive exceeds 16 MB.');
    return file;
  }

  Future<({String id, String? mode})?> _chooseGdtfTarget() async {
    final available = _scene?.models ?? const <String, VizSceneModel>{};
    if (available.isEmpty) return null;
    final pickedModel = _picked.isEmpty ? null : _scene?.fixture(_picked.first)?.modelId;
    var id = pickedModel ?? available.keys.first;
    final controller = TextEditingController();
    try {
      return await showDialog<({String id, String? mode})>(
        context: context,
        builder: (dialog) => StatefulBuilder(
          builder: (context, update) => AlertDialog(
            backgroundColor: Sx.card,
            title: Text('Import GDTF fixture', style: Sx.title),
            content: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                SxMenu<String>(items: {for (final model in available.values) model.id: model.name}, onPick: (value) => update(() => id = value), value: id),
                TextField(
                  controller: controller,
                  decoration: const InputDecoration(labelText: 'Mode name', hintText: 'First mode if blank'),
                  style: Sx.sub,
                ),
              ],
            ),
            actions: [
              MiniButton('Cancel', onPressed: () => Navigator.pop(dialog)),
              MiniButton(
                'Choose file',
                primary: true,
                onPressed: () {
                  final mode = controller.text.trim();
                  Navigator.pop(dialog, (id: id, mode: mode.isEmpty ? null : mode));
                },
              ),
            ],
          ),
        ),
      );
    } finally {
      controller.dispose();
    }
  }
}
