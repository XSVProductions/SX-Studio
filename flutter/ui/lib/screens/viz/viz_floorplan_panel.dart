part of 'viz_screen.dart';

const _planScale = ControlTip('Calibrate scale', 'Pick two points on the plan and enter the real distance between them.');
const _planPresent = ControlTip('Show in Presentation', 'Keep the floor plan visible when you present the venue.');

/// Floor-plan underlay and package tier controls for the 3D View Setup panel
/// and Presentation mode bar.
extension _VizFloorPlanPanel on _VizScreenState {
  List<VizPackageTier> get _effectiveTiers => _draft?.effectiveTiers ?? vizDefaultTiers;

  void _sendFloorPlan(VizFloorPlan? plan) {
    _host.send({'type': 'floorplan.set', 'floorPlan': plan?.sceneJson()});
  }

  void _sendPackageTier() {
    final tiers = _effectiveTiers;
    _host.send({
      'type': 'view.packageTier',
      'tierId': _activeTierId,
      'tiers': [for (final t in tiers) t.toJson()],
    });
  }

  void _selectPackageTier(String? tierId) {
    _set(() => _activeTierId = tierId);
    _sendPackageTier();
  }

  void _togglePresentation() {
    final next = !_presentation;
    if (next && _setup) {
      _set(() => _setup = false);
      _host.send({'type': 'mode.set', 'mode': 'live'});
    }
    if (next && _calibratingFloorPlan) _setCalibrateFloorPlan(false);
    _set(() => _presentation = next);
    _host.send({'type': 'view.presentation', 'enabled': next});
    if (next) _sendPackageTier();
  }

  Widget _presentationBar() {
    final tiers = _effectiveTiers;
    final activeId = _activeTierId != null && tiers.any((t) => t.id == _activeTierId) ? _activeTierId! : tiers.last.id;
    final fp = _draft?.floorPlan;
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
      decoration: BoxDecoration(
        color: Sx.panel,
        borderRadius: BorderRadius.circular(10),
        border: Border.all(color: Sx.line),
      ),
      child: Wrap(
        spacing: 8,
        runSpacing: 6,
        crossAxisAlignment: WrapCrossAlignment.center,
        children: [
          Text('PRESENTATION', style: Sx.label),
          Text('Package:', style: Sx.sub),
          for (final t in tiers) MiniButton(t.name, on: activeId == t.id, primary: activeId == t.id, onPressed: () => _selectPackageTier(t.id)),
          if (fp != null)
            MiniButton(
              'Floor plan',
              on: fp.showInPresentation,
              onPressed: () => _editFloorPlan((p) => p.copyWith(showInPresentation: !p.showInPresentation)),
            ),
          MiniButton('Exit', onPressed: _togglePresentation),
        ],
      ),
    );
  }

  // ------------------------------------------------------------- floor plan

  List<Widget> _floorPlanPanel(VizVenue v) {
    final fp = v.floorPlan;
    return [
      Wrap(
        spacing: 6,
        runSpacing: 6,
        crossAxisAlignment: WrapCrossAlignment.center,
        children: [
          Text('FLOOR PLAN', style: Sx.label),
          if (fp != null) const ControlHelp('Floor plan controls', [_planScale, _planPresent]),
          MiniButton(
            _importingFloorPlan ? 'Importing plan' : (fp == null ? 'Import floor plan' : 'Replace plan'),
            icon: Icons.map_outlined,
            onPressed: _importingFloorPlan ? null : () => unawaited(_importFloorPlan(v.id)),
          ),
        ],
      ),
      const SizedBox(height: 8),
      if (fp == null)
        Text('Drop a PNG, JPG, or WebP ballroom plan under the 3D floor.', style: Sx.sub)
      else ...[
        Text('${fp.name} (${_len(fp.widthM)} x ${_len(fp.lengthM)})', style: Sx.sub),
        const SizedBox(height: 6),
        Wrap(
          spacing: 6,
          runSpacing: 6,
          children: [
            MiniButton(
              'Show plan',
              on: fp.visible,
              onPressed: () => _editFloorPlan((p) => p.copyWith(visible: !p.visible)),
            ),
            _planPresent.wrap(
              MiniButton(
                'Show in Presentation',
                on: fp.showInPresentation,
                onPressed: () => _editFloorPlan((p) => p.copyWith(showInPresentation: !p.showInPresentation)),
              ),
            ),
            MiniButton('Remove plan', danger: true, onPressed: _removeFloorPlan),
          ],
        ),
        const SizedBox(height: 8),
        Wrap(
          spacing: 6,
          runSpacing: 6,
          children: [
            _planScale.wrap(
              MiniButton(
                _calibratingFloorPlan ? 'Cancel calibrate' : 'Calibrate scale',
                on: _calibratingFloorPlan,
                onPressed: () => _setCalibrateFloorPlan(!_calibratingFloorPlan),
              ),
            ),
          ],
        ),
        if (_calibratingFloorPlan) ...[
          const SizedBox(height: 6),
          Text('Tap or click two points on the floor plan in 3D, then enter the real distance.', style: TextStyle(color: Sx.amber, fontSize: 12)),
        ],
        if (_calibMeasuredM case final measured?) ...[
          const SizedBox(height: 6),
          Text('Measured span: ${_len(measured)}. Enter the real length:', style: TextStyle(color: Sx.amber, fontSize: 12)),
          const SizedBox(height: 4),
          VizNumField.length(
            key: ValueKey('fp-calib-${measured.toStringAsFixed(3)}'),
            label: 'Real distance',
            metres: _calibTargetM ?? measured,
            feet: _feet,
            min: 0.1,
            max: 500,
            onCommit: (m) => _set(() => _calibTargetM = m),
          ),
          Wrap(
            spacing: 6,
            runSpacing: 6,
            children: [
              MiniButton('Apply scale', primary: true, onPressed: () => _applyFloorPlanScale(measured, _calibTargetM ?? measured)),
              MiniButton('Cancel', onPressed: () => _setCalibrateFloorPlan(false)),
            ],
          ),
        ],
        const SizedBox(height: 8),
        VizNumField.length(
          key: const ValueKey('fp-offset-x'),
          label: 'Move left or right',
          metres: fp.offsetX,
          feet: _feet,
          min: -500,
          max: 500,
          onCommit: (x) => _editFloorPlan((p) => p.copyWith(offsetX: x)),
        ),
        VizNumField.length(
          key: const ValueKey('fp-offset-z'),
          label: 'Move front or back',
          metres: fp.offsetZ,
          feet: _feet,
          min: -500,
          max: 500,
          onCommit: (z) => _editFloorPlan((p) => p.copyWith(offsetZ: z)),
        ),
        VizNumField.length(
          key: const ValueKey('fp-width'),
          label: 'Plan width',
          metres: fp.widthM,
          feet: _feet,
          min: 0.1,
          max: 500,
          onCommit: (w) => _editFloorPlan((p) => p.copyWith(widthM: w)),
        ),
        VizNumField.length(
          key: const ValueKey('fp-length'),
          label: 'Plan length',
          metres: fp.lengthM,
          feet: _feet,
          min: 0.1,
          max: 500,
          onCommit: (l) => _editFloorPlan((p) => p.copyWith(lengthM: l)),
        ),
        Wrap(
          spacing: 6,
          runSpacing: 6,
          children: [
            MiniButton('-90 deg', onPressed: () => _rotateFloorPlanStep(-90)),
            MiniButton('+90 deg', onPressed: () => _rotateFloorPlanStep(90)),
            MiniButton('Reset angle', onPressed: () => _editFloorPlan((p) => p.copyWith(rotationDeg: 0))),
          ],
        ),
        const SizedBox(height: 6),
        VizNumField.degrees(
          key: const ValueKey('fp-rot'),
          label: 'Fine rotation',
          deg: fp.rotationDeg,
          onCommit: (d) => _editFloorPlan((p) => p.copyWith(rotationDeg: d)),
        ),
        Row(
          children: [
            Text('Opacity ${(fp.opacity * 100).round()} percent', style: TextStyle(color: Sx.text2, fontSize: 13)),
            Expanded(
              child: Slider(
                value: fp.opacity.clamp(0.05, 1.0),
                min: 0.05,
                max: 1.0,
                onChanged: (o) => _editFloorPlan((p) => p.copyWith(opacity: o), liveOnly: true),
                onChangeEnd: (o) => _editFloorPlan((p) => p.copyWith(opacity: o)),
              ),
            ),
          ],
        ),
      ],
    ];
  }

  Future<void> _importFloorPlan(String venueId) async {
    _set(() => _importingFloorPlan = true);
    try {
      final file = await openFile(
        acceptedTypeGroups: const [
          XTypeGroup(label: 'Floor plan images', extensions: ['png', 'jpg', 'jpeg', 'webp'], uniformTypeIdentifiers: ['public.image']),
        ],
      );
      if (file == null || !mounted) return;
      if (await file.length() > vizFloorPlanMaxBytes) {
        throw const FormatException('The floor plan image exceeds 2.75 MB.');
      }
      final bytes = await file.readAsBytes();
      if (!mounted) return;
      final imported = await _client.importVizFloorPlan(file.name, bytes);
      if (!mounted) return;
      final venue = _draft;
      if (venue == null || venue.id != venueId) return;
      final widthM = venue.room.width.clamp(0.5, 500.0);
      final aspect = imported.imageWidth > 0 && imported.imageHeight > 0 ? imported.imageHeight / imported.imageWidth : venue.room.length / widthM;
      final lengthM = (widthM * aspect).clamp(0.5, 500.0);
      final plan = VizFloorPlan(
        imageRef: imported.imageRef,
        name: imported.name,
        imageWidth: imported.imageWidth,
        imageHeight: imported.imageHeight,
        widthM: widthM,
        lengthM: lengthM,
        offsetX: 0,
        offsetZ: 0,
        rotationDeg: 0,
        opacity: 0.6,
        visible: true,
        showInPresentation: false,
      );
      _set(() {
        _calibratingFloorPlan = false;
        _calibMeasuredM = null;
        _calibTargetM = null;
      });
      _edit((v) => vizCopy(v, floorPlan: plan), preview: false);
      _sendFloorPlan(plan);
    } on Object catch (error) {
      if (mounted) {
        _set(
          () => _error = switch (error) {
            ApiException(:final message) || FormatException(:final message) => message,
            _ => 'The floor plan could not be imported.',
          },
        );
      }
    } finally {
      if (mounted) _set(() => _importingFloorPlan = false);
    }
  }

  void _editFloorPlan(VizFloorPlan Function(VizFloorPlan plan) change, {bool liveOnly = false}) {
    final current = _draft?.floorPlan;
    if (current == null) return;
    final next = change(current);
    _edit((v) => vizCopy(v, floorPlan: next), preview: false);
    _sendFloorPlan(next);
    if (!liveOnly) _previewSoon();
  }

  void _rotateFloorPlanStep(double deltaDeg) {
    _editFloorPlan((p) {
      var deg = (p.rotationDeg + deltaDeg) % 360;
      if (deg > 180) deg -= 360;
      if (deg <= -180) deg += 360;
      return p.copyWith(rotationDeg: deg);
    });
  }

  void _removeFloorPlan() {
    _set(() {
      _calibratingFloorPlan = false;
      _calibMeasuredM = null;
      _calibTargetM = null;
    });
    _host.send({'type': 'floorplan.calibrate', 'active': false});
    _edit((v) => vizCopy(v, clearFloorPlan: true), preview: false);
    _sendFloorPlan(null);
    _previewSoon();
  }

  void _setCalibrateFloorPlan(bool active) {
    _set(() {
      _calibratingFloorPlan = active;
      _calibMeasuredM = null;
      _calibTargetM = null;
    });
    _host.send({'type': 'floorplan.calibrate', 'active': active});
  }

  void _applyFloorPlanScale(double measuredM, double realDistanceM) {
    final current = _draft?.floorPlan;
    if (current == null) return;
    final scaled = vizScaleFloorPlan(current, measuredM: measuredM, realDistanceM: realDistanceM);
    _set(() {
      _calibratingFloorPlan = false;
      _calibMeasuredM = null;
      _calibTargetM = null;
    });
    _host.send({'type': 'floorplan.calibrate', 'active': false});
    _edit((v) => vizCopy(v, floorPlan: scaled), preview: false);
    _sendFloorPlan(scaled);
    _previewSoon();
  }

  // ---------------------------------------------------------- package tiers

  List<Widget> _tiersPanel(VizVenue v) {
    final tiers = v.effectiveTiers;
    return [
      Wrap(
        spacing: 6,
        runSpacing: 6,
        crossAxisAlignment: WrapCrossAlignment.center,
        children: [
          Text('PACKAGE TIERS', style: Sx.label),
          MiniButton('Add tier', icon: Icons.add, onPressed: tiers.length >= 12 ? null : () => _addTier(v)),
        ],
      ),
      const SizedBox(height: 6),
      Text('Each tier includes everything in lower tiers. Switch tiers in Presentation mode.', style: TextStyle(color: Sx.dim, fontSize: 11.5)),
      const SizedBox(height: 8),
      for (var i = 0; i < tiers.length; i++)
        Padding(
          padding: const EdgeInsets.only(bottom: 4),
          child: Row(
            crossAxisAlignment: CrossAxisAlignment.end,
            children: [
              Expanded(
                child: VizTextField(
                  key: ValueKey('tier-${tiers[i].id}'),
                  label: i == 0 ? 'Tier 1 (base)' : 'Tier ${i + 1}',
                  text: tiers[i].name,
                  onCommit: (name) => _renameTier(tiers[i].id, name),
                ),
              ),
              if (tiers.length > 1) ...[
                const SizedBox(width: 6),
                Padding(
                  padding: const EdgeInsets.only(bottom: 6),
                  child: MiniButton('Remove', danger: true, onPressed: () => _removeTier(tiers[i].id)),
                ),
              ],
            ],
          ),
        ),
    ];
  }

  void _addTier(VizVenue v) {
    final current = v.effectiveTiers;
    if (current.length >= 12) return;
    final used = {for (final t in current) t.id};
    var n = current.length + 1;
    var id = 'tier_$n';
    while (used.contains(id)) {
      n++;
      id = 'tier_$n';
    }
    final next = [...current, VizPackageTier(id, 'Package $n')];
    _edit((venue) => vizCopy(venue, tiers: next));
    _sendPackageTier();
  }

  void _renameTier(String tierId, String name) {
    final clean = name.trim();
    if (clean.isEmpty) return;
    _edit((venue) {
      final next = [for (final t in venue.effectiveTiers) t.id == tierId ? VizPackageTier(t.id, clean) : t];
      return vizCopy(venue, tiers: next);
    });
    _sendPackageTier();
  }

  void _removeTier(String tierId) {
    _edit((venue) => vizRemoveTier(venue, tierId));
    if (_activeTierId == tierId) _set(() => _activeTierId = null);
    _sendPackageTier();
  }

  Widget _tierPicker(VizVenue v, {required String? value, required ValueChanged<String?> onPick}) {
    final tiers = v.effectiveTiers;
    final baseId = tiers.first.id;
    final current = value != null && tiers.any((t) => t.id == value) ? value : baseId;
    return Padding(
      padding: const EdgeInsets.only(bottom: 6),
      child: SxMenu<String>(
        items: {for (final t in tiers) t.id: 'Package tier: ${t.name}'},
        value: current,
        onPick: (picked) => onPick(picked == baseId ? null : picked),
      ),
    );
  }
}
