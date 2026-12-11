import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:sx_api/sx_api.dart';

import '../../theme.dart';
import '../../widgets/sx_widgets.dart';

/// What the library picker hands back: one fixture in one mode, and the
/// address to put it at (null for the first free one).
typedef LibraryPick = ({String key, String name, int mode, String model, int? address});

/// Settings > Fixture list > Add from library: pick a fixture from Open
/// Fixture Library by maker, type or search, then its mode, and see the
/// channels it will have. The Add it button is the confirm. New in SX Studio.
Future<LibraryPick?> pickFromLibrary(BuildContext context, SxClient client, {bool browseOnly = false, bool studio = false}) => showDialog<LibraryPick>(
  context: context,
  builder: (context) => _LibraryPicker(client, browseOnly: browseOnly, studio: studio),
);

class _LibraryPicker extends StatefulWidget {
  const _LibraryPicker(this.client, {required this.browseOnly, required this.studio});

  final SxClient client;
  final bool browseOnly, studio;

  @override
  State<_LibraryPicker> createState() => _LibraryPickerState();
}

const _allTypes = '';

class _LibraryPickerState extends State<_LibraryPicker> {
  LibraryInfo? _info;
  var _error = '';
  var _busy = false;

  final _search = TextEditingController();
  final _address = TextEditingController();
  var _type = _allTypes;
  String? _maker;
  String? _fixtureKey;
  LibraryFixture? _fixture;
  int? _mode;

  @override
  void initState() {
    super.initState();
    _run(() async => _info = await widget.client.library());
  }

  @override
  void dispose() {
    _search.dispose();
    _address.dispose();
    super.dispose();
  }

  Future<void> _run(Future<void> Function() call) async {
    setState(() => _busy = true);
    try {
      await call();
      _error = '';
    } on ApiException catch (e) {
      _error = e.message;
    }
    if (mounted) setState(() => _busy = false);
  }

  Future<void> _pickFixture(String maker, String key) async {
    setState(() {
      _maker = maker;
      _fixtureKey = key;
      _fixture = null;
      _mode = null;
    });
    await _run(() async {
      final f = await widget.client.libraryFixture(key);
      if (_fixtureKey != key) return;
      _fixture = f;
      _mode = f.modes.isEmpty ? null : 0;
    });
  }

  /// The words typed, each of which must be in the maker or fixture name.
  List<String> get _words => _search.text.toLowerCase().split(RegExp(r'\s+')).where((w) => w.isNotEmpty).toList();

  bool _fits(LibraryMaker m, LibraryEntry f) {
    if (_type != _allTypes && !f.categories.contains(_type)) return false;
    final words = _words;
    if (words.isEmpty) return true;
    final text = '${m.name} ${f.name}'.toLowerCase();
    return words.every(text.contains);
  }

  int? get _addressValue => _address.text.trim().isEmpty ? null : int.tryParse(_address.text.trim());

  void _done() {
    final f = _fixture, mode = _mode;
    if (f == null || mode == null) return;
    if (_address.text.trim().isNotEmpty && _addressValue == null) return;
    Navigator.pop(context, (key: f.key, name: '${f.maker} ${f.name}', mode: mode, model: f.modes[mode].model, address: _addressValue));
  }

  @override
  Widget build(BuildContext context) {
    final i = _info;
    final makers = i?.makers ?? const <LibraryMaker>[];
    final types = <String>{
      for (final m in makers)
        for (final f in m.fixtures) ...f.categories,
    }.toList()..sort();
    final shown = [
      for (final m in makers)
        if (m.fixtures.any((f) => _fits(m, f))) m,
    ];
    final maker = makers.where((m) => m.key == _maker).firstOrNull;
    final searching = _words.isNotEmpty;
    final found = searching
        ? [
            for (final m in shown)
              for (final f in m.fixtures)
                if (_fits(m, f)) (m, f),
          ]
        : const <(LibraryMaker, LibraryEntry)>[];
    final f = _fixture;
    final mode = f == null || _mode == null ? null : f.modes[_mode!];

    Widget label(String text) => Padding(
      padding: const EdgeInsets.only(top: 12, bottom: 6),
      child: Text(text, style: TextStyle(color: Sx.text2, fontSize: 13)),
    );

    return AlertDialog(
      title: Text('Fixture Library', style: Sx.title.copyWith(fontSize: 16)),
      content: SizedBox(
        width: 520,
        child: SingleChildScrollView(
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Wrap(
                spacing: 10,
                runSpacing: 6,
                crossAxisAlignment: WrapCrossAlignment.center,
                children: [
                  Text(_status(i), style: Sx.sub),
                  MiniButton(
                    i?.updating == true ? 'Updating' : 'Update now',
                    icon: Icons.download,
                    onPressed: _busy || i?.updating == true ? null : () => _run(() async => _info = await widget.client.libraryUpdate()),
                  ),
                ],
              ),
              ErrorBox(_error),
              if (i != null && i.message.isNotEmpty)
                Padding(
                  padding: const EdgeInsets.only(top: 6),
                  child: Text(i.message, style: Sx.sub),
                ),
              if (i != null && i.error.isNotEmpty && _error.isEmpty) ErrorBox(i.error),
              if (i == null && _error.isEmpty)
                Padding(
                  padding: const EdgeInsets.only(top: 12),
                  child: Text('Reading the library.', style: Sx.sub),
                ),
              if (i != null && i.ready) ...[
                label('Search'),
                TextField(
                  controller: _search,
                  decoration: const InputDecoration(hintText: 'Maker or fixture name', isDense: true),
                  onChanged: (_) => setState(() {}),
                ),
                label('Type'),
                SxMenu<String>(items: {_allTypes: 'All types', for (final t in types) t: t}, value: _type, onPick: (t) => setState(() => _type = t)),
                if (searching) ...[
                  label(found.isEmpty ? 'Nothing matches.' : '${found.length} ${found.length == 1 ? 'fixture matches' : 'fixtures match'}'),
                  for (final (m, e) in found.take(30)) _Found(maker: m.name, entry: e, picked: e.key == _fixtureKey, onTap: () => _pickFixture(m.key, e.key)),
                  if (found.length > 30) Text('Type more to see the rest.', style: Sx.sub),
                ] else ...[
                  label('Maker'),
                  SxMenu<String>(
                    items: {for (final m in shown) m.key: '${m.name} (${m.fixtures.where((x) => _fits(m, x)).length})'},
                    value: _maker,
                    hint: 'Pick a maker',
                    onPick: (k) => setState(() {
                      _maker = k;
                      _fixtureKey = null;
                      _fixture = null;
                      _mode = null;
                    }),
                  ),
                  if (maker != null) ...[
                    label('Fixture'),
                    SxMenu<String>(
                      items: {
                        for (final x in maker.fixtures)
                          if (_fits(maker, x)) x.key: x.name,
                      },
                      value: _fixtureKey,
                      hint: 'Pick a fixture',
                      onPick: (k) => _pickFixture(maker.key, k),
                    ),
                  ],
                ],
                if (f != null) ...[
                  label('Mode'),
                  SxMenu<int>(
                    items: {for (var n = 0; n < f.modes.length; n++) n: '${f.modes[n].name} (${f.modes[n].channels.length} ch)'},
                    value: _mode,
                    hint: 'Pick a mode',
                    onPick: (n) => setState(() => _mode = n),
                  ),
                  if (f.categories.isNotEmpty)
                    Padding(
                      padding: const EdgeInsets.only(top: 6),
                      child: Text(f.categories.join(', '), style: Sx.sub),
                    ),
                ],
                if (mode != null) ...[
                  label(mode.exists ? 'The show already has the profile ${mode.model}. It is used as it is.' : 'New profile: ${mode.model}'),
                  _Channels(mode),
                  if (!widget.browseOnly) ...[
                    label('Address (leave it empty for the first free one)'),
                    SizedBox(
                      width: 140,
                      child: TextField(
                        controller: _address,
                        keyboardType: TextInputType.number,
                        inputFormatters: [FilteringTextInputFormatter.digitsOnly, LengthLimitingTextInputFormatter(4)],
                        decoration: const InputDecoration(isDense: true, hintText: 'First free'),
                        onChanged: (_) => setState(() {}),
                        onSubmitted: (_) => _done(),
                      ),
                    ),
                    const SizedBox(height: 10),
                    Text(
                      "${mode.exists ? '' : "This writes the profile into the show's fixtures folder. "}"
                      "The fixture goes into this show's patch. ${widget.studio ? '' : 'Close ShowXpress first. '}"
                      'Check the channels against the manual: the library is written by its users.',
                      style: TextStyle(color: Sx.text2, fontSize: 13, height: 1.4),
                    ),
                  ],
                ],
              ],
            ],
          ),
        ),
      ),
      actions: [
        OutlinedButton(onPressed: () => Navigator.pop(context), child: Text(widget.browseOnly ? 'Close' : 'Cancel')),
        if (!widget.browseOnly) FilledButton(onPressed: mode == null || _busy ? null : _done, child: const Text('Add to this show')),
      ],
    );
  }

  String _status(LibraryInfo? i) {
    if (i == null) return 'Open Fixture Library';
    if (!i.ready) return 'Open Fixture Library: not on this computer yet.';
    final from = i.source == 'downloaded' ? 'updated ${i.updated}' : 'the copy built into SX Studio';
    return 'Open Fixture Library: ${i.count} fixtures, $from, newest change ${i.newest}.';
  }
}

/// One search result: maker and fixture, tap to pick it.
class _Found extends StatelessWidget {
  const _Found({required this.maker, required this.entry, required this.picked, required this.onTap});

  final String maker;
  final LibraryEntry entry;
  final bool picked;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) => InkWell(
    onTap: onTap,
    borderRadius: BorderRadius.circular(8),
    child: Container(
      width: double.infinity,
      margin: const EdgeInsets.only(bottom: 4),
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 7),
      decoration: picked
          ? Sx.tint(Sx.blue)
          : BoxDecoration(
              color: Sx.panel,
              borderRadius: BorderRadius.circular(8),
              border: Border.all(color: Sx.line),
            ),
      child: Text.rich(
        TextSpan(
          children: [
            TextSpan(
              text: '$maker  ',
              style: TextStyle(color: Sx.text2, fontSize: 12.5),
            ),
            TextSpan(
              text: entry.name,
              style: TextStyle(color: Sx.text, fontSize: 13.5, fontWeight: FontWeight.w600),
            ),
          ],
        ),
      ),
    ),
  );
}

/// The mode's channels as the profile will name them, in DMX order.
class _Channels extends StatelessWidget {
  const _Channels(this.mode);

  final LibraryMode mode;

  @override
  Widget build(BuildContext context) => Container(
    width: double.infinity,
    padding: const EdgeInsets.all(8),
    decoration: BoxDecoration(
      color: Sx.well,
      borderRadius: BorderRadius.circular(8),
      border: Border.all(color: Sx.line),
    ),
    child: Wrap(
      spacing: 6,
      runSpacing: 4,
      children: [
        for (var n = 0; n < mode.channels.length; n++)
          Tooltip(
            message: mode.channels[n].name.isEmpty ? 'Not used' : mode.channels[n].name,
            child: Text(
              '${n + 1} ${mode.channels[n].sx}',
              style: TextStyle(color: Sx.text, fontSize: 12.5, fontFeatures: const [FontFeature.tabularFigures()]),
            ),
          ),
      ],
    ),
  );
}
