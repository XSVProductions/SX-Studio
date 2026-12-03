part of 'viz_screen.dart';

extension _VizAimActions on _VizScreenState {
  void _publishSelection() {
    final client = _client, selected = List<VizPick>.of(_picked);
    final edit = ++_selectionEdit;
    _selectionWrite = _selectionWrite.then((_) async {
      if (!mounted || edit != _selectionEdit) return;
      try {
        await client.setVizSelection(selected);
      } on ApiException catch (error) {
        if (mounted && edit == _selectionEdit) _set(() => _error = error.message);
      }
    });
  }

  Future<void> _readSelection() async {
    if (!_active || _scene == null || _readingSelection) return;
    final edit = _selectionEdit;
    _readingSelection = true;
    try {
      await _selectionWrite;
      if (!mounted || !_active || edit != _selectionEdit) return;
      final response = await _client.vizSelection();
      if (!mounted || !_active || edit != _selectionEdit) return;
      final selected = response.list('fixtures', vizMemberId).where((id) => _scene?.fixture(id) != null).toList();
      if (listEquals(_picked, selected)) return;
      _set(() {
        _picked
          ..clear()
          ..addAll(selected);
      });
      _sendSelection();
    } on ApiException {
      // Keep the local selection when the laptop briefly goes away.
    } on FormatException {
      // A malformed response cannot replace the current selection.
    } finally {
      _readingSelection = false;
    }
  }

  void _setAim(bool enabled) {
    _set(() {
      _tool = enabled ? 'aim' : 'select';
      _aimStatus = enabled ? 'Select the fixtures and click a surface to aim live.' : '';
    });
    _host.send({'type': 'tool.set', 'tool': _tool});
  }

  Future<void> _aimTarget(Json message) async {
    if (!_active || _setup || _dirty || _tool != 'aim' || _aimBusy) return;
    final venue = _saved;
    if (venue == null || _picked.isEmpty) {
      _set(() => _aimStatus = 'Select placed fixtures in a saved venue.');
      return;
    }
    _set(() => _aimBusy = true);
    try {
      final result = await _client.vizAim(
        venueId: venue.id,
        rigId: _rigFor(venue)?.id,
        target: vizVector(message, 'target'),
        fixtures: List.of(_picked),
        commit: message['commit'] == true,
      );
      if (!mounted) return;
      final applied = result.boolean('applied');
      _set(() {
        if (applied) _aimApplied = true;
        _aimStatus = applied ? 'Aim applied. Release to restore the show.' : 'Aim target checked.';
      });
    } on Object catch (error) {
      if (mounted) _set(() => _aimStatus = _VizScreenState._why(error, 'The aim could not be checked.'));
    } finally {
      if (mounted) _set(() => _aimBusy = false);
    }
  }

  Future<void> _releaseAim() async {
    _set(() => _aimBusy = true);
    try {
      await _client.releaseVizAim();
      if (!mounted) return;
      _set(() {
        _aimApplied = false;
        _aimStatus = 'Aim released.';
      });
      _host.send({'type': 'aim.set', 'enabled': _tool == 'aim', 'target': null});
    } on ApiException catch (error) {
      if (mounted) _set(() => _aimStatus = error.message);
    } finally {
      if (mounted) _set(() => _aimBusy = false);
    }
  }
}
