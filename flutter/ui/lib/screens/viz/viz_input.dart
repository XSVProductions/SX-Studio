import 'package:flutter/material.dart';
import 'package:sx_api/sx_api.dart';

import '../../theme.dart';
import '../../widgets/sx_widgets.dart';

/// Edits the laptop's visualiser source and ordered universe mapping.
class VizInputDialog extends StatefulWidget {
  const VizInputDialog({super.key, required this.settings, required this.save});

  final VizInputSettings settings;
  final Future<VizInputSettings> Function(VizInputSettings) save;

  @override
  State<VizInputDialog> createState() => _VizInputDialogState();
}

class _VizInputDialogState extends State<VizInputDialog> {
  late final _artnet = TextEditingController(text: widget.settings.artnetUniverses.join(', '));
  late final _sacn = TextEditingController(text: widget.settings.sacnUniverses.join(', '));
  late var _mode = widget.settings.mode;
  late var _merge = widget.settings.merge;
  var _saving = false;
  var _error = '';

  @override
  void dispose() {
    _artnet.dispose();
    _sacn.dispose();
    super.dispose();
  }

  Future<void> _save() async {
    setState(() {
      _saving = true;
      _error = '';
    });
    List<int?> read(TextEditingController field) => field.text.trim().split(RegExp(r'[,\s]+')).map(int.tryParse).toList();
    try {
      final settings = VizInputSettings.fromJson({
        'mode': _mode.name,
        'artnetUniverses': _mode == VizInputMode.artnet || _mode == VizInputMode.auto ? read(_artnet) : widget.settings.artnetUniverses,
        'sacnUniverses': _mode == VizInputMode.sacn || _mode == VizInputMode.auto ? read(_sacn) : widget.settings.sacnUniverses,
        'merge': _merge,
      });
      await widget.save(settings);
      if (mounted) Navigator.of(context).pop();
    } on FormatException catch (error) {
      if (mounted) setState(() => _error = error.message);
    } on ApiException catch (error) {
      if (mounted) setState(() => _error = error.message);
    } finally {
      if (mounted) setState(() => _saving = false);
    }
  }

  @override
  Widget build(BuildContext context) => AlertDialog(
    scrollable: true,
    backgroundColor: Sx.panel,
    title: Text('Viz input', style: Sx.title),
    content: SizedBox(
      width: 390,
      child: Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          SxMenu<VizInputMode>(
            items: const {VizInputMode.player: 'SX Player', VizInputMode.artnet: 'Art-Net', VizInputMode.sacn: 'sACN', VizInputMode.auto: 'Auto'},
            value: _mode,
            onPick: _saving ? null : (mode) => setState(() => _mode = mode),
          ),
          if (_mode != VizInputMode.player) ...[
            const SizedBox(height: 12),
            Text('Enter universes in patch order, separated by commas.', style: Sx.sub),
            if (_mode != VizInputMode.sacn)
              TextField(
                controller: _artnet,
                enabled: !_saving,
                decoration: const InputDecoration(labelText: 'Art-Net universes'),
              ),
            if (_mode != VizInputMode.artnet)
              TextField(
                controller: _sacn,
                enabled: !_saving,
                decoration: const InputDecoration(labelText: 'sACN universes'),
              ),
            CheckboxListTile(
              contentPadding: EdgeInsets.zero,
              title: const Text('Merge senders'),
              value: _merge,
              onChanged: _saving ? null : (value) => setState(() => _merge = value ?? false),
            ),
          ],
          if (_error.isNotEmpty) Text(_error, style: TextStyle(color: Sx.amber)),
        ],
      ),
    ),
    actions: [
      MiniButton('Cancel', onPressed: _saving ? null : () => Navigator.of(context).pop()),
      MiniButton('Save', primary: true, onPressed: _saving ? null : _save),
    ],
  );
}
