import 'package:flutter/material.dart';
import 'package:sx_api/sx_api.dart';

import '../../app_state.dart';
import '../../theme.dart';
import '../../widgets/sx_widgets.dart';

/// Settings > MIDI and OS2L (SX Studio mode, laptop only): picks the project's
/// APC mini MIDI input/output devices and OS2L port in `player_devices.json`.
/// The APC40 needs no setting (it is found by its name); its state shows here.
class StudioDevicesCard extends StatefulWidget {
  const StudioDevicesCard({super.key});

  @override
  State<StudioDevicesCard> createState() => _StudioDevicesCardState();
}

class _StudioDevicesCardState extends State<StudioDevicesCard> {
  StudioDevicesInfo? _info;
  StudioDevices _edit = const StudioDevices();
  var _error = '';
  var _busy = false;
  var _workspaceRev = '';
  final _port = TextEditingController();

  /// The APC40 bridge's last state, or null before it was asked or when it isn't running.
  Apc40Status? _apc40;

  @override
  void initState() {
    super.initState();
    _run((c) => c.studioDevices());
  }

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    final rev = AppScope.of(context).workspace?.revision ?? '';
    if (_workspaceRev.isNotEmpty && rev != _workspaceRev) {
      _workspaceRev = rev;
      _run((c) => c.studioDevices());
    } else if (_workspaceRev.isEmpty) {
      _workspaceRev = rev;
    }
  }

  @override
  void dispose() {
    _port.dispose();
    super.dispose();
  }

  void _fill(StudioDevices s) {
    _edit = s;
    _port.text = '${s.os2lPort}';
  }

  int? get _parsedPort {
    final text = _port.text.trim();
    if (text.isEmpty) return 0;
    final v = int.tryParse(text);
    if (v == null || v < 0 || v > 65535) return null;
    return v;
  }

  StudioDevices get _fromFields => _edit.copyWith(os2lPort: _parsedPort ?? _edit.os2lPort);

  bool get _changed => _info != null && (_parsedPort == null || _fromFields != _info!.settings);

  Future<void> _run(Future<StudioDevicesInfo> Function(SxClient c) call) async {
    setState(() => _busy = true);
    try {
      final i = await call(AppScope.read(context).client);
      if (!mounted) return;
      setState(() {
        _info = i;
        _error = '';
        _fill(i.settings);
      });
      try {
        final a = await AppScope.read(context).client.apc40Status();
        if (mounted) setState(() => _apc40 = a);
      } on ApiException {
        // the APC40 line just says it is found by itself
      }
    } on ApiException catch (e) {
      if (mounted) setState(() => _error = e.message);
    }
    if (mounted) setState(() => _busy = false);
  }

  Map<String, String> _deviceItems(List<String> available, String current) => {
    '': 'None',
    for (final name in available) name: name,
    if (current.isNotEmpty && !available.contains(current)) current: '$current (not connected)',
  };

  @override
  Widget build(BuildContext context) {
    final i = _info;
    final portValid = _parsedPort != null;
    return SxCard(
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const SxHeader(
            'MIDI and OS2L',
            sub: 'APC mini and APC40 MIDI controllers and the OS2L port for this SX Studio project. ShowXpress settings are never changed.',
          ),
          ErrorBox(_error),
          if (i == null && _error.isEmpty)
            Padding(
              padding: const EdgeInsets.only(top: 14),
              child: Text('Reading project devices.', style: Sx.sub),
            ),
          if (i != null) ...[
            if (i.canMidi) ...[
              GroupLabel('APC mini'),
              Wrap(
                spacing: 14,
                runSpacing: 10,
                crossAxisAlignment: WrapCrossAlignment.center,
                children: [
                  _labelled(
                    'MIDI in',
                    ConstrainedBox(
                      constraints: const BoxConstraints(maxWidth: 260),
                      child: SxMenu<String>(
                        items: _deviceItems(i.midiInputs, _edit.midiIn),
                        value: _edit.midiIn,
                        onPick: _busy ? null : (v) => setState(() => _edit = _edit.copyWith(midiIn: v)),
                      ),
                    ),
                  ),
                  _labelled(
                    'MIDI out',
                    ConstrainedBox(
                      constraints: const BoxConstraints(maxWidth: 260),
                      child: SxMenu<String>(
                        items: _deviceItems(i.midiOutputs, _edit.midiOut),
                        value: _edit.midiOut,
                        onPick: _busy ? null : (v) => setState(() => _edit = _edit.copyWith(midiOut: v)),
                      ),
                    ),
                  ),
                  MiniButton('Refresh', icon: Icons.refresh, onPressed: _busy ? null : () => _run((c) => c.studioDevices())),
                ],
              ),
              if (i.midiInputs.isEmpty && i.midiOutputs.isEmpty)
                Padding(
                  padding: const EdgeInsets.only(top: 8),
                  child: Text('No MIDI devices found right now. Plug in your controller and press Refresh.', style: Sx.sub),
                ),
              GroupLabel('APC40'),
              Text(switch (_apc40?.apc) {
                'ok' => 'Connected. Nothing to pick, SX Studio finds the APC40 by its name.',
                'busy' => 'Plugged in, but another program is using it. Close that program and it connects by itself.',
                _ => 'Nothing to pick: plug the APC40 in and SX Studio finds it by its name and connects by itself.',
              }, style: Sx.sub),
            ] else ...[
              GroupLabel('MIDI controller'),
              Text('MIDI controllers are not available on this computer. OS2L still works here.', style: Sx.sub),
            ],
            GroupLabel('OS2L (VirtualDJ and Music Detector)'),
            Wrap(
              spacing: 14,
              runSpacing: 8,
              crossAxisAlignment: WrapCrossAlignment.center,
              children: [
                _labelled(
                  'OS2L port',
                  ConstrainedBox(
                    constraints: const BoxConstraints(maxWidth: 100),
                    child: TextField(
                      controller: _port,
                      keyboardType: TextInputType.number,
                      textAlign: TextAlign.right,
                      onChanged: (_) => setState(() {}),
                      decoration: const InputDecoration(hintText: '7350', isDense: true),
                    ),
                  ),
                ),
                Text('Default 7350, or 0 to turn off.', style: Sx.sub),
              ],
            ),
            if (!portValid)
              Padding(
                padding: const EdgeInsets.only(top: 6),
                child: Text('Enter a port from 0 to 65535.', style: TextStyle(color: Sx.red, fontSize: 12)),
              ),
            if (i.message.isNotEmpty)
              Container(
                width: double.infinity,
                margin: const EdgeInsets.only(top: 12),
                padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 10),
                decoration: Sx.tint(Sx.blue),
                child: Text(i.message, style: TextStyle(color: Sx.text, fontSize: 13)),
              ),
            const SizedBox(height: 14),
            LayoutBuilder(
              builder: (context, box) {
                final hint = Text(
                  _changed
                      ? 'Not saved yet. Changes apply on the next SX Player start.'
                      : i.playerRunning
                      ? 'SX Player is running now. Changes apply on the next SX Player start.'
                      : 'Saved for this project. Changes apply on the next SX Player start.',
                  style: Sx.sub,
                );
                final buttons = [
                  OutlinedButton(onPressed: _busy || !_changed ? null : () => setState(() => _fill(i.settings)), child: const Text('Undo')),
                  const SizedBox(width: 8),
                  FilledButton(
                    onPressed: _busy || !_changed || !portValid ? null : () => _run((c) => c.studioDevicesSave(_fromFields)),
                    child: const Text('Save'),
                  ),
                ];
                if (box.maxWidth < 520) {
                  return Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      hint,
                      const SizedBox(height: 8),
                      Row(children: [for (final b in buttons) b is SizedBox ? b : Expanded(child: b)]),
                    ],
                  );
                }
                return Row(
                  children: [
                    Expanded(child: hint),
                    ...buttons,
                  ],
                );
              },
            ),
          ],
        ],
      ),
    );
  }

  Widget _labelled(String label, Widget field) => Row(
    mainAxisSize: MainAxisSize.min,
    children: [
      Text(label, style: TextStyle(color: Sx.text, fontSize: 13)),
      const SizedBox(width: 8),
      Flexible(child: field),
    ],
  );
}
