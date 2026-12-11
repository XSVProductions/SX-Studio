import 'package:flutter/foundation.dart' show kIsWeb;
import 'package:flutter/material.dart';
import 'package:sx_api/sx_api.dart';

import 'app_state.dart';
import 'queue_bar.dart';
import 'screens/settings/settings_model.dart';
import 'screens/settings/update_card.dart';
import 'sx_control.dart';
import 'tabs.dart';
import 'theme.dart';
import 'widgets/sx_widgets.dart';
import 'workspace_switch.dart';

/// The frame around every screen, laid out like the old app's page: brand and
/// ShowXpress status on top, the tab bar under them, the queue bar, then the
/// tab on show.
class Shell extends StatefulWidget {
  const Shell({super.key});

  @override
  State<Shell> createState() => _ShellState();
}

class _ShellState extends State<Shell> {
  /// The screens of the tabs opened so far, in the order they were opened.
  /// They stay alive so unsaved edits survive a trip to another tab. Each is
  /// made once: handing Flutter the same widget on every build of the shell
  /// is what lets it skip the hidden tabs (see [AppScope]).
  final _screens = <String, Widget>{};
  String? _workspaceRevision;

  @override
  Widget build(BuildContext context) {
    final app = AppScope.of(context);
    if (_workspaceRevision != app.workspace?.revision) {
      _workspaceRevision = app.workspace?.revision;
      _screens.clear();
    }
    final tab = app.tab;
    _screens.putIfAbsent(
      tab,
      () => TabScope(
        id: tab,
        child: Builder(builder: (c) => buildTab(c, tab)),
      ),
    );
    final gutter = sxGutter(context);
    // The laptop app lost its engine: the old page's "SX Studio has closed".
    // A phone keeps trying instead (the strip under the header).
    if (!app.connected && !kIsWeb) return const _Gone();
    return Scaffold(
      body: Stack(
        children: [
          SafeArea(
            child: Column(
              children: [
                const _Header(),
                if (!app.connected)
                  Container(
                    width: double.infinity,
                    margin: EdgeInsets.fromLTRB(gutter, 14, gutter, 0),
                    padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 10),
                    decoration: Sx.tint(Sx.amber, radius: 12),
                    child: Text("Can't reach the laptop. Trying again. (Same Wi-Fi? SX Studio still open?)", style: TextStyle(color: Sx.amber, fontSize: 13)),
                  ),
                const QueueBar(),
                Expanded(
                  child: IndexedStack(
                    index: _screens.keys.toList().indexOf(tab),
                    children: [
                      for (final MapEntry(key: id, value: screen) in _screens.entries)
                        AppScope(key: ValueKey((_workspaceRevision, id)), state: app, live: id == tab, child: screen),
                    ],
                  ),
                ),
              ],
            ),
          ),
          if (app.busy.isNotEmpty) BusyVeil(app.busy),
        ],
      ),
    );
  }
}

/// The old page's `.gone`: the window is still open but SX Studio behind it
/// is not.
class _Gone extends StatelessWidget {
  const _Gone();

  @override
  Widget build(BuildContext context) => Scaffold(
    backgroundColor: Sx.bg,
    body: Center(
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          Text('SX Studio has closed', style: Sx.title.copyWith(fontSize: 16)),
          const SizedBox(height: 12),
          Text('Open it again from its icon.', style: TextStyle(color: Sx.dim)),
        ],
      ),
    ),
  );
}

/// The logo shown in the light theme. It is chrome on transparent, made for a
/// dark page, so the old app darkens it (`brightness(.62) contrast(1.25)`).
const _darkenMark = ColorFilter.matrix([.775, 0, 0, 0, -31.875, 0, .775, 0, 0, -31.875, 0, 0, .775, 0, -31.875, 0, 0, 0, 1, 0]);

class _Header extends StatelessWidget {
  const _Header();

  @override
  Widget build(BuildContext context) {
    final app = AppScope.of(context);
    final open = app.sxOpen;
    final gutter = sxGutter(context);
    final phone = sxPhone(context);
    final narrow = MediaQuery.sizeOf(context).width < 1100;
    final phoneWorkspace = phone && app.workspace != null;
    final mark = Image.asset('assets/img/sx_mark.png', height: phone ? 26 : 38, filterQuality: FilterQuality.medium);
    final state = open ? Sx.amber : Sx.green;
    final stateText = open ? Sx.amberText : Sx.green;
    final modeColor = app.workspace != null && !app.standalone ? Sx.amberText : Sx.accent;
    final auto = app.status?.auto;
    final photoLock = app.status?.photoLock ?? false;
    final waiting = app.status?.queue.items.length ?? 0;
    Widget photoBadge({bool compact = false}) => Tooltip(
      message: 'Photographer-safe lock is ON (clean white, no strobe). Tap to open SX Player.',
      child: InkWell(
        borderRadius: BorderRadius.circular(99),
        onTap: () => app.go('lab'),
        child: Container(
          height: compact ? 32 : null,
          padding: EdgeInsets.symmetric(horizontal: compact ? 8 : 11, vertical: compact ? 0 : 6),
          decoration: BoxDecoration(
            color: Sx.amber.withValues(alpha: .16),
            borderRadius: BorderRadius.circular(99),
            border: Border.all(color: Sx.amber, width: 1.5),
          ),
          alignment: Alignment.center,
          child: Text(
            'PHOTO LOCK',
            style: TextStyle(color: Sx.amberText, fontSize: compact ? 10.5 : 12, fontWeight: FontWeight.w700, letterSpacing: .4),
          ),
        ),
      ),
    );
    // Who drives the lights right now, one tap from the player. ShowXpress mode
    // already shows ShowXpress open/closed, so there only a running player
    // or live aim needs saying.
    Widget? output({bool compact = false}) {
      final s = app.status;
      if (s == null) return null;
      final on = s.play || s.live;
      if (!on && !app.standalone) return null;
      final text = s.play
          ? (compact ? 'Player on' : 'SX Player running')
          : s.live
          ? (compact ? 'Aim on' : 'Live aim running')
          : (compact ? 'Player off' : 'SX Player stopped');
      final tone = on ? Sx.green : Sx.dim;
      return Tooltip(
        message: on
            ? 'SX Studio is sending to its DMX output now. Pre-show Check says where that goes. Tap to open SX Player.'
            : 'Nothing is sending light. Tap to open SX Player.',
        child: InkWell(
          key: const ValueKey('output-status'),
          borderRadius: BorderRadius.circular(99),
          onTap: () => app.go('lab'),
          child: Container(
            height: compact ? 32 : null,
            padding: EdgeInsets.symmetric(horizontal: compact ? 8 : 12, vertical: compact ? 0 : 6),
            decoration: Sx.tint(tone, radius: 99),
            child: Row(
              mainAxisSize: MainAxisSize.min,
              spacing: 5,
              children: [
                Icon(on ? Icons.circle : Icons.circle_outlined, size: compact ? 9 : 10, color: tone),
                Text(
                  text,
                  style: TextStyle(color: tone, fontSize: compact ? 10.5 : 12.5, fontWeight: FontWeight.w600),
                ),
              ],
            ),
          ),
        ),
      );
    }

    Widget settings() => Tooltip(
      message: 'Settings',
      child: InkWell(
        onTap: () => app.go('settings'),
        customBorder: const CircleBorder(),
        child: Container(
          padding: const EdgeInsets.all(6),
          decoration: BoxDecoration(
            color: Sx.hover,
            shape: BoxShape.circle,
            border: Border.all(color: app.tab == 'settings' ? modeColor : Sx.line),
          ),
          child: Icon(Icons.settings, size: 17, color: app.tab == 'settings' ? modeColor : Sx.text),
        ),
      ),
    );
    return Container(
      decoration: BoxDecoration(
        color: Sx.bg,
        border: Border(bottom: BorderSide(color: Sx.line)),
      ),
      // A phone keeps the header slim so the tab's own controls start higher up.
      padding: phone ? EdgeInsets.fromLTRB(gutter, 8, gutter, 8) : EdgeInsets.fromLTRB(gutter, 16, gutter, 12),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          if (phoneWorkspace)
            Row(
              spacing: 5,
              children: [
                Expanded(child: WorkspaceSwitch(app.workspace!)),
                if (photoLock) photoBadge(compact: true) else ?output(compact: true),
                if (!app.standalone)
                  Tooltip(
                    message: open ? 'Close ShowXpress' : 'Launch ShowXpress',
                    child: InkWell(
                      borderRadius: BorderRadius.circular(99),
                      onTap: () => open ? closeSx(context) : launchSx(context),
                      child: Container(
                        height: 32,
                        padding: const EdgeInsets.symmetric(horizontal: 6),
                        decoration: Sx.tint(state, radius: 99),
                        child: Row(
                          children: [
                            Icon(open ? Icons.stop : Icons.play_arrow, color: stateText, size: 13),
                            const SizedBox(width: 2),
                            Text(
                              open ? 'SX on' : 'SX off',
                              style: Sx.sub.copyWith(color: stateText, fontSize: 10.5, fontWeight: FontWeight.w600),
                            ),
                          ],
                        ),
                      ),
                    ),
                  ),
                settings(),
              ],
            )
          else
            Wrap(
              alignment: WrapAlignment.spaceBetween,
              crossAxisAlignment: WrapCrossAlignment.center,
              spacing: 12,
              runSpacing: 10,
              children: [
                Row(
                  mainAxisSize: MainAxisSize.min,
                  spacing: 12,
                  children: [
                    InkWell(
                      onTap: () => app.go('home'),
                      hoverColor: Colors.transparent,
                      child: Row(
                        mainAxisSize: MainAxisSize.min,
                        children: [
                          Sx.isLight ? ColorFiltered(colorFilter: _darkenMark, child: mark) : mark,
                          if (!phone) ...[
                            const SizedBox(width: 10),
                            Text(
                              'STUDIO',
                              style: TextStyle(fontFamily: Sx.display, fontSize: 14, fontWeight: FontWeight.w600, letterSpacing: 4, color: Sx.text2),
                            ),
                          ],
                        ],
                      ),
                    ),
                    if (app.workspace != null) WorkspaceSwitch(app.workspace!),
                  ],
                ),
                Wrap(
                  crossAxisAlignment: WrapCrossAlignment.center,
                  spacing: 8,
                  runSpacing: 8,
                  children: [
                    ?output(compact: phone),
                    if (photoLock) photoBadge(compact: phone),
                    if (auto != null && auto.running)
                      Tooltip(
                        message: 'Auto Show is playing',
                        child: MiniButton('AUTO  ·  ${auto.name}', icon: Icons.circle, on: true, onPressed: () => app.go('auto')),
                      ),
                    if (app.status != null && !app.standalone) ...[
                      Container(
                        padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                        decoration: Sx.tint(state, radius: 99),
                        child: Row(
                          mainAxisSize: MainAxisSize.min,
                          children: [
                            Text(
                              // A phone says the same in fewer letters, so the row stays on one line.
                              '${phone || narrow ? 'SX' : 'ShowXpress'} ${open ? 'open' : 'closed'}${open && waiting > 0 ? '  ·  $waiting waiting' : ''}',
                              style: TextStyle(color: stateText, fontSize: 12.5, fontWeight: FontWeight.w600),
                            ),
                            if (!open)
                              Padding(
                                padding: const EdgeInsets.only(left: 4),
                                child: Icon(Icons.check, size: 14, color: state),
                              ),
                          ],
                        ),
                      ),
                      open
                          ? MiniButton(phone ? 'Close' : 'Close ShowXpress', icon: Icons.stop, onPressed: () => closeSx(context))
                          : MiniButton(phone ? 'Launch' : 'Launch ShowXpress', icon: Icons.play_arrow, onPressed: () => launchSx(context)),
                    ],
                    UpdateButton(compact: phone || narrow),
                    settings(),
                  ],
                ),
              ],
            ),
          SizedBox(height: phone ? 6 : 10),
          if (phoneWorkspace)
            const Row(
              children: [
                Expanded(child: _TabBar()),
                UpdateButton(compact: true, margin: EdgeInsets.only(left: 5)),
              ],
            )
          else
            const _TabBar(),
        ],
      ),
    );
  }
}

/// Home, then one menu per group. A group that holds the tab on show says
/// which one ("Rig & Control · Speed Faders"). Settings decides the tabs'
/// order and names and which are hidden.
class _TabBar extends StatelessWidget {
  const _TabBar();

  @override
  Widget build(BuildContext context) {
    final app = AppScope.of(context);
    final width = MediaQuery.sizeOf(context).width;
    final phone = sxPhone(context);
    final pad = EdgeInsets.symmetric(horizontal: width >= 1300 ? 14 : 10, vertical: phone ? 6 : 7);
    final m = SettingsModel.of(app);
    return ListenableBuilder(listenable: m, builder: (context, _) => _bar(app, m, phone, pad));
  }

  Widget _bar(AppState app, SettingsModel m, bool phone, EdgeInsets pad) {
    final shown = m.visible();
    final amber = m.mode == WorkspaceMode.showXpress;
    // A phone keeps every menu on one line that scrolls sideways, instead of
    // wrapping the bar onto a second and third row.
    Widget line(List<Widget> children) => phone
        ? SingleChildScrollView(
            scrollDirection: Axis.horizontal,
            child: Row(spacing: 3, children: children),
          )
        : Wrap(spacing: 3, runSpacing: 3, children: children);
    return Container(
      padding: const EdgeInsets.all(3),
      decoration: BoxDecoration(
        color: Sx.panel,
        border: Border.all(color: Sx.line),
        borderRadius: BorderRadius.circular(11),
      ),
      child: line([
        SegButton(on: app.tab == 'home', onTap: () => app.go('home'), padding: pad, amberIndicator: amber, child: const Text('Home')),
        for (final g in TabGroup.values)
          if (shown.where((t) => t.group == g).toList() case final inGroup when inGroup.isNotEmpty)
            // A group with one tab left (the others hidden in Settings) is a plain button.
            if (inGroup.length == 1)
              _Reveal(
                active: phone && app.tab == inGroup.single.id,
                child: SegButton(
                  on: app.tab == inGroup.single.id,
                  onTap: () => app.go(inGroup.single.id),
                  padding: pad,
                  amberIndicator: amber,
                  child: Row(
                    mainAxisSize: MainAxisSize.min,
                    children: [Text(m.nameOf(inGroup.single)), if (app.dirtyTabs.contains(inGroup.single.id)) const _UnsavedDot()],
                  ),
                ),
              )
            else
              MenuAnchor(
                alignmentOffset: const Offset(0, 7),
                menuChildren: [
                  for (final t in inGroup)
                    MenuItemButton(
                      onPressed: () => app.go(t.id),
                      style: MenuItemButton.styleFrom(
                        foregroundColor: app.tab == t.id ? (amber ? Sx.amberText : Sx.accent) : Sx.dim,
                        overlayColor: Sx.tabOn,
                        minimumSize: const Size(200, 38),
                        padding: const EdgeInsets.symmetric(horizontal: 13),
                        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(8)),
                        textStyle: const TextStyle(fontFamily: Sx.body, fontSize: 13.5, fontWeight: FontWeight.w600, letterSpacing: .3),
                      ),
                      child: Row(mainAxisSize: MainAxisSize.min, children: [Text(m.nameOf(t)), if (app.dirtyTabs.contains(t.id)) const _UnsavedDot()]),
                    ),
                ],
                builder: (context, menu, _) {
                  final current = tabs.where((t) => t.group == g && t.id == app.tab).firstOrNull;
                  return _Reveal(
                    active: phone && current != null,
                    child: SegButton(
                      on: current != null,
                      onTap: () => menu.isOpen ? menu.close() : menu.open(),
                      padding: pad,
                      amberIndicator: amber,
                      child: Row(
                        mainAxisSize: MainAxisSize.min,
                        children: [
                          // A phone has no room for both, so it shows the tab's name only.
                          if (current == null || !phone) Text(g.title, style: current == null ? null : TextStyle(color: Sx.dim)),
                          if (current != null && !phone) Text('  ·  ', style: TextStyle(color: Sx.mute)),
                          if (current != null) Text(m.nameOf(current)),
                          if (inGroup.any((t) => app.dirtyTabs.contains(t.id))) const _UnsavedDot(),
                          Icon(Icons.arrow_drop_down, size: 16, color: Sx.mute),
                        ],
                      ),
                    ),
                  );
                },
              ),
      ]),
    );
  }
}

/// The amber dot on a menu, or a menu item, whose tab holds unsaved edits.
class _UnsavedDot extends StatelessWidget {
  const _UnsavedDot();

  @override
  Widget build(BuildContext context) => Tooltip(
    message: 'Unsaved changes',
    child: Container(
      key: const ValueKey('unsaved-dot'),
      margin: const EdgeInsets.only(left: 6),
      width: 7,
      height: 7,
      decoration: BoxDecoration(color: Sx.amber, shape: BoxShape.circle),
    ),
  );
}

/// Scrolls its child into view when it becomes [active]: on a phone the
/// menu strip scrolls sideways, and the tab on show must not sit off screen.
class _Reveal extends StatefulWidget {
  const _Reveal({required this.active, required this.child});

  final bool active;
  final Widget child;

  @override
  State<_Reveal> createState() => _RevealState();
}

class _RevealState extends State<_Reveal> {
  @override
  void initState() {
    super.initState();
    _show();
  }

  @override
  void didUpdateWidget(_Reveal old) {
    super.didUpdateWidget(old);
    if (widget.active && !old.active) _show();
  }

  void _show() {
    if (!widget.active) return;
    WidgetsBinding.instance.addPostFrameCallback((_) {
      if (mounted) Scrollable.ensureVisible(context, alignment: .5, duration: const Duration(milliseconds: 200));
    });
  }

  @override
  Widget build(BuildContext context) => widget.child;
}
