import 'dart:math' as math;

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';

import '../app_state.dart';
import '../theme.dart';
import 'result_card.dart';

export 'result_card.dart';
export 'sx_menu.dart';

/// The app's two screen-size breakpoints. Every screen asks these instead of
/// picking its own width, so all tabs switch layout at the same sizes.
/// A phone held upright: up to 640 wide.
const sxPhoneWidth = 640.0;

/// A small tablet, a phone on its side or a laptop window snapped to half the
/// screen: up to 860 wide. Side-by-side panels stack below this.
const sxNarrowWidth = 860.0;

/// The window is phone sized ([sxPhoneWidth]).
bool sxPhone(BuildContext context) => MediaQuery.sizeOf(context).width <= sxPhoneWidth;

/// The window is too narrow for panels side by side ([sxNarrowWidth]).
bool sxNarrow(BuildContext context) => MediaQuery.sizeOf(context).width <= sxNarrowWidth;

/// Space left and right of a screen's content: 22 on a laptop, 10 on a phone.
double sxGutter(BuildContext context) => sxPhone(context) ? 10 : 22;

/// The gap [ScreenBody] leaves on each side of its cards: the gutter, or more
/// in a window wider than [Sx.contentWidth], where the cards sit in the middle.
double sxSide(BuildContext context) => math.max(sxGutter(context), (MediaQuery.sizeOf(context).width - Sx.contentWidth) / 2);

/// The fill, border and corners of a card.
BoxDecoration _cardBox() => BoxDecoration(
  color: Sx.card,
  border: Border.all(color: Sx.line),
  borderRadius: BorderRadius.circular(14),
  boxShadow: Sx.isLight ? const [BoxShadow(color: Color(0x0F141821), blurRadius: 3, offset: Offset(0, 1))] : null,
);

/// A card's inside padding: tighter on a phone, where every pixel of width counts.
EdgeInsets _cardPadding(BuildContext context) => sxPhone(context) ? const EdgeInsets.fromLTRB(14, 14, 14, 14) : const EdgeInsets.fromLTRB(20, 18, 20, 18);

/// A bordered section of a screen, the old app's `.card`. Most screens are
/// one or two of these. A card with a long list in it is an [SxListCard].
class SxCard extends StatelessWidget {
  const SxCard({super.key, required this.child, this.padding});

  final Widget child;

  /// Null uses the standard card padding for the screen size.
  final EdgeInsets? padding;

  @override
  Widget build(BuildContext context) => Container(padding: padding ?? _cardPadding(context), decoration: _cardBox(), child: child);
}

/// An [SxCard] for a long list. Only the [children] on screen (and a little
/// beyond) are built, laid out and painted, so a show with 300 buttons costs
/// what a screenful of them costs.
///
/// Use it directly in [ScreenBody] or in a [SliverCrossAxisGroup]. The children are laid
/// out as in a `Column`: at their own width on the left, or filling the card
/// when [stretch] is set. A child that scrolls away loses the State of its
/// widgets, so keep what the user edits in the screen's State.
class SxListCard extends StatelessWidget {
  const SxListCard({super.key, required this.children, this.padding, this.stretch = false});

  final List<Widget> children;

  /// Null uses the standard card padding for the screen size.
  final EdgeInsets? padding;

  /// The children fill the card's width (`CrossAxisAlignment.stretch`).
  /// Otherwise each keeps its own width (`CrossAxisAlignment.start`).
  final bool stretch;

  @override
  Widget build(BuildContext context) => DecoratedSliver(
    decoration: _cardBox(),
    sliver: SliverPadding(
      padding: padding ?? _cardPadding(context),
      sliver: SliverList(
        delegate: SliverChildListDelegate(stretch ? children : [for (final c in children) Align(alignment: Alignment.centerLeft, child: c)]),
      ),
    ),
  );
}

/// A card's heading row: title, optional one-line explanation, and buttons on the right.
class SxHeader extends StatelessWidget {
  const SxHeader(this.title, {super.key, this.sub, this.actions = const []});

  final String title;
  final String? sub;
  final List<Widget> actions;

  @override
  Widget build(BuildContext context) => LayoutBuilder(
    builder: (context, constraints) {
      final heading = Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(title, style: Sx.title),
          if (sub != null)
            Padding(
              padding: const EdgeInsets.only(top: 4),
              child: Text(sub!, style: Sx.sub),
            ),
        ],
      );
      if (constraints.maxWidth < 420 && actions.length > 1) {
        return Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            heading,
            const SizedBox(height: 6),
            Wrap(spacing: 8, runSpacing: 4, crossAxisAlignment: WrapCrossAlignment.center, children: actions),
          ],
        );
      }
      return Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Expanded(child: heading),
          for (final action in actions) Padding(padding: const EdgeInsets.only(left: 8), child: action),
        ],
      );
    },
  );
}

/// A compact switch with a tappable label for card headers and inline controls.
class SxLabeledSwitch extends StatelessWidget {
  const SxLabeledSwitch(this.label, {super.key, required this.value, this.onChanged});

  final String label;
  final bool value;
  final ValueChanged<bool>? onChanged;

  @override
  Widget build(BuildContext context) => Row(
    mainAxisSize: MainAxisSize.min,
    children: [
      Flexible(
        child: GestureDetector(
          onTap: onChanged == null ? null : () => onChanged!(!value),
          child: Text(label, style: Sx.sub.copyWith(color: onChanged == null ? Sx.mute : Sx.text2)),
        ),
      ),
      const SizedBox(width: 4),
      Semantics(
        label: label,
        child: Switch(value: value, onChanged: onChanged, materialTapTargetSize: MaterialTapTargetSize.shrinkWrap),
      ),
    ],
  );
}

/// The scrolling body every screen uses: centered, capped at [Sx.contentWidth],
/// with room at the bottom for the [SaveBar]. The last save's [ResultCard]
/// comes after the screen's own cards, as the old `#result` did.
///
/// An [SxListCard] or [SliverCrossAxisGroup] can lay out just the visible rows.
/// Other children are built whole.
class ScreenBody extends StatelessWidget {
  const ScreenBody({super.key, required this.children, this.bar});

  final List<Widget> children;

  /// Pinned to the bottom of the screen, usually a [SaveBar].
  final Widget? bar;

  @override
  Widget build(BuildContext context) {
    final gutter = sxGutter(context);
    final app = AppScope.maybeOf(context);
    final shown = app?.result;
    final tab = TabScope.of(context);
    final children = [...this.children, if (shown != null && (tab == null || tab == app!.resultTab)) ResultCard(shown, key: ValueKey(app!.resultSeq))];
    final side = sxSide(context);
    final gap = gutter < 22 ? 12.0 : 18.0;
    return Column(
      children: [
        Expanded(
          child: CustomScrollView(
            slivers: [
              for (final (i, c) in children.indexed)
                SliverPadding(
                  padding: EdgeInsets.fromLTRB(side, i == 0 ? (gutter < 22 ? 12 : 20) : gap, side, i == children.length - 1 ? 28 : 0),
                  // its own layer, so a change in one card redraws that card only
                  sliver: c is SxListCard || c is SliverCrossAxisGroup ? c : SliverToBoxAdapter(child: RepaintBoundary(child: c)),
                ),
            ],
          ),
        ),
        ?bar,
      ],
    );
  }
}

/// The bar under a screen with its hint and buttons, the old app's `.bar`.
/// On a phone the hint gets its own line and the buttons share the row under
/// it, as the old phone rule did.
class SaveBar extends StatelessWidget {
  const SaveBar({super.key, required this.hint, this.failed = false, this.actions = const []});

  final String hint;

  /// The hint reports a save that failed, so it is red.
  final bool failed;
  final List<Widget> actions;

  @override
  Widget build(BuildContext context) {
    final phone = sxPhone(context);
    final text = Text(
      hint,
      style: TextStyle(color: failed ? Sx.red : Sx.dim, fontSize: phone ? 12 : 13),
    );
    return Container(
      decoration: BoxDecoration(
        color: Sx.bg,
        border: Border(top: BorderSide(color: Sx.line)),
      ),
      padding: phone ? const EdgeInsets.all(10) : EdgeInsets.symmetric(horizontal: sxGutter(context), vertical: 14),
      child: phone
          ? Column(
              mainAxisSize: MainAxisSize.min,
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                if (hint.isNotEmpty)
                  Padding(
                    padding: EdgeInsets.only(bottom: actions.isEmpty ? 0 : 8),
                    child: text,
                  ),
                if (actions.isNotEmpty)
                  Row(
                    children: [
                      for (final (i, a) in actions.indexed) ...[if (i > 0) const SizedBox(width: 8), Expanded(child: a)],
                    ],
                  ),
              ],
            )
          : Center(
              child: ConstrainedBox(
                constraints: const BoxConstraints(maxWidth: Sx.contentWidth),
                child: Row(
                  children: [
                    Expanded(child: text),
                    for (final a in actions) Padding(padding: const EdgeInsets.only(left: 12), child: a),
                  ],
                ),
              ),
            ),
    );
  }
}

/// A red box with a problem in it, the old app's `.warnbox`. Renders nothing
/// when [message] is empty.
class ErrorBox extends StatelessWidget {
  const ErrorBox(this.message, {super.key});

  final String message;

  @override
  Widget build(BuildContext context) => message.isEmpty
      ? const SizedBox.shrink()
      : Container(
          width: double.infinity,
          margin: const EdgeInsets.only(top: 12),
          padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 10),
          decoration: Sx.tint(Sx.red),
          child: Text(message, style: TextStyle(color: Sx.redText, fontSize: 13)),
        );
}

/// A small caps label with an optional count, over a group of rows.
class GroupLabel extends StatelessWidget {
  const GroupLabel(this.text, {super.key, this.count, this.trailing});

  final String text;
  final int? count;
  final Widget? trailing;

  @override
  Widget build(BuildContext context) => Padding(
    padding: const EdgeInsets.only(top: 18, bottom: 8),
    child: Row(
      children: [
        Text(text.toUpperCase(), style: Sx.label),
        if (count != null)
          Padding(
            padding: const EdgeInsets.only(left: 8),
            child: Text('$count', style: TextStyle(color: Sx.mute, fontSize: 12)),
          ),
        const Spacer(),
        ?trailing,
      ],
    ),
  );
}

/// A small pill button, the old app's `.mini`. [primary] makes it lime, [on]
/// marks something that is running (green).
///
/// It is drawn with plain boxes, a dozen widgets where Material's
/// `OutlinedButton` is about 45. Lists hold several per row, so that was a
/// large share of what those screens cost to build.
/// The one button rule across tabs (B7):
/// - main action: [FilledButton] (lime), one per card or dialog;
/// - everything else: [OutlinedButton] or [MiniButton];
/// - anything that deletes or removes, and Stop or Blackout on the Player: red,
///   through [sxDangerStyle] or `MiniButton(danger: true)`. Never lime.
bool sxDangerous(String label) => RegExp(r'^(delete|remove|erase|forget|unpair|stop|discard)\b', caseSensitive: false).hasMatch(label.trim());

/// A [FilledButton] style for a red action, matching `MiniButton(danger: true)`.
ButtonStyle sxDangerStyle() => FilledButton.styleFrom(
  foregroundColor: Sx.redText,
  backgroundBuilder: (context, states, child) => DecoratedBox(
    decoration: BoxDecoration(
      color: Sx.red.withValues(alpha: states.contains(WidgetState.hovered) ? .26 : .16),
      border: Border.all(color: Sx.red),
      borderRadius: BorderRadius.circular(10),
    ),
    child: child,
  ),
);

/// The yes button of a confirm box. A yes that deletes or removes is red.
class SxYes extends StatelessWidget {
  const SxYes(this.text, {super.key, required this.onPressed});

  final String text;
  final VoidCallback onPressed;

  @override
  Widget build(BuildContext context) => FilledButton(style: sxDangerous(text) ? sxDangerStyle() : null, onPressed: onPressed, child: Text(text));
}

class MiniButton extends StatefulWidget {
  const MiniButton(this.text, {super.key, required this.onPressed, this.icon, this.primary = false, this.on = false, this.danger = false, this.roomy = false});

  final String text;
  final IconData? icon;

  /// Null turns the button off.
  final VoidCallback? onPressed;
  final bool primary;
  final bool on;

  /// Red, for Stop, Blackout and Delete: never the lime of a main button.
  final bool danger;

  /// Use the full touch target for navigation and live actions that have room.
  final bool roomy;

  @override
  State<MiniButton> createState() => _MiniButtonState();
}

class _MiniButtonState extends State<MiniButton> {
  var _hover = false;
  var _down = false;
  var _focused = false;

  @override
  Widget build(BuildContext context) {
    final w = widget;
    final enabled = w.onPressed != null;
    final fg = !enabled
        ? Sx.mute
        : w.primary
        ? Sx.onPrimary
        : w.danger
        ? Sx.redText
        : w.on
        ? Sx.green
        : Sx.text;
    final fill = !enabled
        ? Colors.transparent
        : w.primary
        ? Sx.primaryBottom
        : w.danger
        ? Sx.red.withValues(alpha: w.on ? .22 : .08)
        : w.on
        ? Sx.green.withValues(alpha: .1)
        : Sx.hover;
    // Material's tint under the pointer and under a press
    final tint = enabled && (_down || _hover || _focused) ? fg.withValues(alpha: _down ? .1 : .08) : null;
    // a laptop packs buttons tighter than a phone, as Material's did
    final dense = Theme.of(context).visualDensity.baseSizeAdjustment;
    return Semantics(
      button: true,
      enabled: enabled,
      child: FocusableActionDetector(
        enabled: enabled,
        onShowFocusHighlight: (focused) => setState(() => _focused = focused),
        shortcuts: const {SingleActivator(LogicalKeyboardKey.enter): ActivateIntent(), SingleActivator(LogicalKeyboardKey.space): ActivateIntent()},
        actions: {
          ActivateIntent: CallbackAction<ActivateIntent>(
            onInvoke: (_) {
              w.onPressed?.call();
              return null;
            },
          ),
        },
        child: MouseRegion(
          cursor: enabled ? SystemMouseCursors.click : MouseCursor.defer,
          onEnter: (_) => setState(() => _hover = true),
          onExit: (_) => setState(() => _hover = false),
          child: GestureDetector(
            behavior: HitTestBehavior.opaque,
            onTap: w.onPressed,
            onTapDown: enabled ? (_) => setState(() => _down = true) : null,
            onTapUp: enabled ? (_) => setState(() => _down = false) : null,
            onTapCancel: enabled ? () => setState(() => _down = false) : null,
            child: ConstrainedBox(
              constraints: BoxConstraints(minHeight: w.roomy && sxPhone(context) ? 44 : math.max(0, 28 + dense.dy)),
              child: DecoratedBox(
                decoration: ShapeDecoration(
                  color: tint == null ? fill : Color.alphaBlend(tint, fill),
                  shape: StadiumBorder(
                    side: _focused && enabled
                        ? BorderSide(color: w.primary ? Sx.onPrimary : Sx.accent, width: 2)
                        : w.primary
                        ? BorderSide.none
                        : BorderSide(
                            color: w.danger && enabled
                                ? Sx.red
                                : w.on
                                ? Sx.green
                                : Sx.line,
                          ),
                  ),
                ),
                child: Padding(
                  padding: EdgeInsets.symmetric(horizontal: 11 + math.max(0, dense.dx), vertical: math.max(0, 3 + dense.dy)),
                  child: Align(
                    widthFactor: 1,
                    heightFactor: 1,
                    child: Row(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        if (w.icon != null)
                          Padding(
                            padding: const EdgeInsets.only(right: 4),
                            child: Icon(w.icon, size: 14, color: fg),
                          ),
                        Text(
                          w.text,
                          // the whole style, as Material's button gave its label: nothing comes from the text around it
                          style: TextStyle(
                            inherit: false,
                            fontFamily: Sx.body,
                            fontSize: 12,
                            fontWeight: FontWeight.w600,
                            color: fg,
                            textBaseline: TextBaseline.alphabetic,
                          ),
                        ),
                      ],
                    ),
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
    );
  }
}

/// One button of the tab bar or of a [Seg]. The one that is [on] gets the
/// lighter fill and a line under it.
class SegButton extends StatefulWidget {
  const SegButton({
    super.key,
    required this.child,
    required this.on,
    required this.onTap,
    this.padding = const EdgeInsets.symmetric(horizontal: 14, vertical: 7),
    this.amberIndicator = false,
  });

  final Widget child;
  final bool on;
  final VoidCallback onTap;
  final EdgeInsets padding;
  final bool amberIndicator;

  @override
  State<SegButton> createState() => _SegButtonState();
}

class _SegButtonState extends State<SegButton> {
  var _hover = false;

  @override
  Widget build(BuildContext context) => ClipRRect(
    borderRadius: BorderRadius.circular(8),
    child: InkWell(
      onTap: widget.onTap,
      onHover: (h) => setState(() => _hover = h),
      hoverColor: Colors.transparent,
      child: Container(
        padding: widget.padding,
        decoration: BoxDecoration(
          color: widget.on ? Sx.tabOn : null,
          border: Border(bottom: BorderSide(color: widget.on ? (widget.amberIndicator ? Sx.amber : Sx.accent) : Colors.transparent, width: 2)),
        ),
        child: DefaultTextStyle.merge(
          style: TextStyle(fontSize: 13.5, fontWeight: FontWeight.w600, letterSpacing: .3, color: widget.on || _hover ? Sx.text : Sx.dim),
          child: widget.child,
        ),
      ),
    ),
  );
}

/// Pick one of a few options, the old app's `.seg`. [options] maps each value
/// to its label, in order.
class Seg<T> extends StatelessWidget {
  const Seg({super.key, required this.value, required this.options, required this.onChanged});

  final T value;
  final Map<T, String> options;
  final ValueChanged<T> onChanged;

  @override
  Widget build(BuildContext context) => Container(
    padding: const EdgeInsets.all(3),
    decoration: BoxDecoration(
      color: Sx.panel,
      border: Border.all(color: Sx.line),
      borderRadius: BorderRadius.circular(11),
    ),
    child: Wrap(
      spacing: 3,
      runSpacing: 3,
      children: [
        for (final o in options.entries)
          SegButton(
            on: o.key == value,
            onTap: () => onChanged(o.key),
            padding: EdgeInsets.symmetric(horizontal: sxGutter(context) < 22 ? 14 : 24, vertical: 8),
            child: Text(o.value),
          ),
      ],
    ),
  );
}

/// A dialog with a tool's text report, and the reason on top when it failed.
Future<void> showReport(BuildContext context, String title, String report, {String error = ''}) => showDialog<void>(
  context: context,
  builder: (context) => AlertDialog(
    title: Text(title, style: Sx.title),
    content: SingleChildScrollView(
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        mainAxisSize: MainAxisSize.min,
        children: [
          if (error.isNotEmpty) Text(error, style: TextStyle(color: Sx.redText)),
          if (report.trim().isNotEmpty)
            Padding(
              padding: EdgeInsets.only(top: error.isEmpty ? 0 : 12),
              child: SelectableText(
                report,
                style: TextStyle(fontFamily: 'monospace', fontSize: 12, color: Sx.text2),
              ),
            ),
        ],
      ),
    ),
    actions: [TextButton(onPressed: () => Navigator.pop(context), child: const Text('OK'))],
  ),
);

/// For a screen that shows show files: says when its copy went stale. The
/// old page's poll did this for every tab (`reloadAll`, and the reloads
/// after `was&&!sxOpen`).
mixin ShowWatcher<T extends StatefulWidget> on State<T> {
  int? _runs, _closes;

  /// The queue just saved into the show. Read everything again. Edits that
  /// were waiting in the queue are saved now.
  void onQueueRan();

  /// ShowXpress just closed. Read again, unless the screen holds unsaved
  /// edits.
  void onSxClosed() {}

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    final app = AppScope.of(context);
    final (runs, closes) = (_runs, _closes);
    _runs = app.queueRuns;
    _closes = app.sxCloses;
    if (runs != null && runs != app.queueRuns) {
      onQueueRan();
    } else if (closes != null && closes != app.sxCloses) {
      onSxClosed();
    }
  }
}
