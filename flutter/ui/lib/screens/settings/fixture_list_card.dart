import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:sx_api/sx_api.dart';

import '../../theme.dart';
import '../../widgets/sx_widgets.dart';
import '../rig/control_help.dart';
import 'fixture_library_picker.dart';
import 'settings_bits.dart';

const _fixtureAddress = ControlTip('Address', 'Change the starting DMX address for this fixture.');
const _fixtureRemove = ControlTip('Take out', 'Remove this fixture from the patch.');
const _fixtureAdd = ControlTip('Add from library', 'Choose a fixture profile and a DMX address to patch it into this show.');

/// Settings > Fixture list: the show's fixtures.ini, kept in SX Studio. Move
/// a fixture to another address, add one more of a model, or take one out,
/// without ShowXpress. Each change asks first. New in the Flutter app (step 4
/// of moving off ShowXpress, phase 4). Laptop only.
class FixtureListModel extends ChangeNotifier {
  FixtureListModel(this._client);

  final SxClient _client;

  /// For the library picker, which reads the library itself.
  SxClient get client => _client;
  FixtureListInfo? info;
  var error = '';
  var busy = false;

  /// The model picked to add, or null.
  String? model;
  var _loaded = false;
  var _gone = false;

  void pick(String model) {
    this.model = model;
    notifyListeners();
  }

  /// Reads the list the first time the card shows.
  void loadOnce() {
    if (_loaded) return;
    _loaded = true;
    // not while the screen builds
    Future.microtask(() => run((c) => c.fixtureList()));
  }

  Future<void> run(Future<FixtureListInfo> Function(SxClient c) call) async {
    busy = true;
    notifyListeners();
    try {
      info = await call(_client);
      error = '';
      if (model != null && !info!.models.any((m) => m.name == model)) model = null;
    } on ApiException catch (e) {
      error = e.message;
    }
    busy = false;
    if (!_gone) notifyListeners();
  }

  @override
  void dispose() {
    _gone = true;
    super.dispose();
  }
}

/// The card: a heading with the add row, then a row per fixture.
SxListCard fixtureListCard(BuildContext context, FixtureListModel m, {bool studio = false}) {
  m.loadOnce();
  final i = m.info;
  final off = m.busy;
  Widget box(String text, Color color) => Container(
    width: double.infinity,
    margin: const EdgeInsets.only(top: 10),
    padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 10),
    decoration: Sx.tint(color),
    child: Text(text, style: TextStyle(color: Sx.text, fontSize: 13)),
  );
  return SxListCard(
    stretch: true,
    children: [
      Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const SetTitle('Fixture list'),
                const SizedBox(height: 4),
                Text(
                  studio
                      ? "Move, add or remove fixtures in this show's patch."
                      : "The show's fixtures, as ShowXpress has them. Close ShowXpress before moving, adding or removing fixtures.",
                  style: Sx.sub,
                ),
              ],
            ),
          ),
          const ControlHelp('Fixture list controls', [_fixtureAdd, _fixtureAddress, _fixtureRemove]),
          const SizedBox(width: 10),
          MiniButton('Read again', icon: Icons.refresh, onPressed: off ? null : () => m.run((c) => c.fixtureList())),
        ],
      ),
      ErrorBox(m.error),
      if (i == null && m.error.isEmpty)
        Padding(
          padding: const EdgeInsets.only(top: 12),
          child: Text('Reading the fixture list.', style: Sx.sub),
        ),
      if (i != null) ...[
        if (i.clashes.isNotEmpty) box('These share channels: ${i.clashes.join(' ')}', Sx.amber),
        if (i.message.isNotEmpty) box(i.message, Sx.blue),
        const SizedBox(height: 12),
        Wrap(
          spacing: 8,
          runSpacing: 8,
          crossAxisAlignment: WrapCrossAlignment.center,
          children: [
            ConstrainedBox(
              constraints: const BoxConstraints(maxWidth: 300),
              child: SxMenu<String>(
                items: {for (final x in i.models) x.name: '${x.name} (${x.channels} ch)'},
                value: m.model,
                hint: 'Pick a model to add',
                onPick: off ? null : m.pick,
              ),
            ),
            MiniButton(
              'Add one',
              icon: Icons.add,
              onPressed: off || m.model == null ? null : () => _add(context, m, m.model!, studio: studio),
            ),
            _fixtureAdd.wrap(MiniButton('Add from library', icon: Icons.library_add_outlined, onPressed: off ? null : () => _fromLibrary(context, m))),
          ],
        ),
        const SizedBox(height: 12),
        for (final f in i.fixtures) _row(context, m, f),
      ],
    ],
  );
}

String _span(FixtureRow f) => f.address < 1 ? 'not patched' : (f.last == f.address ? 'address ${f.address}' : 'addresses ${f.address} to ${f.last}');

String _used(int n) => n == 0 ? 'in no scenes' : (n == 1 ? 'in 1 scene or movement' : 'in $n scenes and movements');

Widget _row(BuildContext context, FixtureListModel m, FixtureRow f) => Container(
  margin: const EdgeInsets.only(bottom: 6),
  padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 8),
  decoration: BoxDecoration(
    color: Sx.panel,
    borderRadius: BorderRadius.circular(8),
    border: Border.all(color: Sx.line),
  ),
  child: Wrap(
    spacing: 10,
    runSpacing: 6,
    crossAxisAlignment: WrapCrossAlignment.center,
    alignment: WrapAlignment.spaceBetween,
    children: [
      ConstrainedBox(
        constraints: const BoxConstraints(maxWidth: 520),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              f.name,
              style: TextStyle(color: Sx.text, fontWeight: FontWeight.w600, fontSize: 13.5),
            ),
            Text(
              '${_span(f)}, ${f.channels > 0 ? '${f.channels} ch' : 'no profile'}${f.groups.isEmpty ? '' : ', groups ${f.groups}'}, ${_used(f.uses)}',
              style: TextStyle(color: Sx.text2, fontSize: 12.5),
            ),
          ],
        ),
      ),
      Wrap(
        spacing: 6,
        children: [
          _fixtureAddress.wrap(MiniButton('Address', icon: Icons.tag, onPressed: m.busy ? null : () => _move(context, m, f))),
          _fixtureRemove.wrap(MiniButton('Take out', icon: Icons.delete_outline, onPressed: m.busy ? null : () => _remove(context, m, f))),
        ],
      ),
    ],
  ),
);

Future<void> _add(BuildContext context, FixtureListModel m, String model, {required bool studio}) async {
  final ok = await settingsAsk(
    context,
    'Add one more $model?',
    studio
        ? 'Adds the fixture at the first free address. Place it in 3D View after adding.'
        : "Adds the fixture at the first free address. Place it in the 2D and 3D views in ShowXpress and add it to scenes.",
    'Add it',
  );
  if (ok) await m.run((c) => c.fixtureAdd(model));
}

Future<void> _fromLibrary(BuildContext context, FixtureListModel m) async {
  final pick = await pickFromLibrary(context, m.client);
  if (pick != null) await m.run((c) => c.fixtureAddFromLibrary(pick.key, pick.mode, address: pick.address));
}

Future<void> _remove(BuildContext context, FixtureListModel m, FixtureRow f) async {
  final ok = await settingsAsk(
    context,
    'Take ${f.name} out?',
    "It comes out of the show's fixtures.ini. ${f.uses == 0 ? '' : 'It is used ${_used(f.uses)}; those keep their lines for it, which do nothing then. '}"
        'Its place in the 2D and 3D views stays.',
    'Take it out',
  );
  if (ok) await m.run((c) => c.fixtureRemove(f));
}

Future<void> _move(BuildContext context, FixtureListModel m, FixtureRow f) async {
  final at = await showDialog<int>(context: context, builder: (context) => _AddressForm(f));
  if (at != null) await m.run((c) => c.fixtureAddress(f, at));
}

/// Asks for a fixture's new address. The Move button is the confirm.
class _AddressForm extends StatefulWidget {
  const _AddressForm(this.f);

  final FixtureRow f;

  @override
  State<_AddressForm> createState() => _AddressFormState();
}

class _AddressFormState extends State<_AddressForm> {
  late final _at = TextEditingController(text: '${widget.f.address}');

  @override
  void dispose() {
    _at.dispose();
    super.dispose();
  }

  int? get _value => int.tryParse(_at.text.trim());

  void _done() {
    final v = _value;
    if (v != null) Navigator.pop(context, v);
  }

  @override
  Widget build(BuildContext context) {
    final f = widget.f;
    final width = (f.channels < 1 ? 1 : f.channels) * (f.quantity < 1 ? 1 : f.quantity);
    return AlertDialog(
      title: Text('Move ${f.name}?', style: Sx.title.copyWith(fontSize: 16)),
      content: ConstrainedBox(
        constraints: const BoxConstraints(maxWidth: 440),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              "It is at ${_span(f)} now and takes $width channels. This changes the show's fixtures.ini. "
              'Set the same address on the fixture itself.',
              style: TextStyle(color: Sx.text2, fontSize: 14, height: 1.45),
            ),
            const SizedBox(height: 10),
            Text('New address', style: TextStyle(color: Sx.text2)),
            const SizedBox(height: 6),
            TextField(
              controller: _at,
              autofocus: true,
              keyboardType: TextInputType.number,
              inputFormatters: [FilteringTextInputFormatter.digitsOnly, LengthLimitingTextInputFormatter(4)],
              onChanged: (_) => setState(() {}),
              onSubmitted: (_) => _done(),
            ),
          ],
        ),
      ),
      actions: [
        OutlinedButton(onPressed: () => Navigator.pop(context), child: const Text('Cancel')),
        FilledButton(onPressed: _value == null ? null : _done, child: const Text('Move it')),
      ],
    );
  }
}
