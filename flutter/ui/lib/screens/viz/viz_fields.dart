import 'package:flutter/material.dart';

import '../../theme.dart';
import 'viz_units.dart';

/// A labelled number box for the 3D View setup. Commits on Enter and when it
/// loses focus, keeping invalid text visible with an explanation. Shared by the
/// setup panel only, so it lives in this folder.
class VizNumField extends StatefulWidget {
  const VizNumField({
    super.key,
    required this.label,
    required this.text,
    required this.parse,
    required this.onCommit,
    this.unit = '',
    this.width = 84,
    this.range = '',
  });

  /// A length in metres, shown and typed in feet or metres.
  factory VizNumField.length({
    Key? key,
    required String label,
    required double metres,
    required bool feet,
    required ValueChanged<double> onCommit,
    double min = 0,
    double max = 1000,
    bool showRange = false,
  }) => VizNumField(
    key: key,
    label: label,
    text: vizLengthField(metres, feet: feet),
    unit: feet ? 'ft' : 'm',
    range: showRange ? '${vizLengthField(min, feet: feet)} to ${vizLengthField(max, feet: feet)} ${feet ? 'ft' : 'm'}' : '',
    parse: (t) {
      final v = vizParseLength(t, feet: feet);
      return v == null || v < min || v > max ? null : v;
    },
    onCommit: onCommit,
  );

  /// An angle in degrees.
  factory VizNumField.degrees({Key? key, required String label, required double deg, required ValueChanged<double> onCommit, double? limit}) => VizNumField(
    key: key,
    label: label,
    text: _deg(deg),
    unit: 'deg',
    range: limit == null ? '' : '${_deg(-limit)} to ${_deg(limit)} degrees',
    parse: (t) {
      final v = double.tryParse(t.trim());
      if (v == null || !v.isFinite) return null;
      if (limit != null) return v.abs() <= limit ? v : null;
      final r = v % 360;
      return r > 180 ? r - 360 : r;
    },
    onCommit: onCommit,
  );

  static String _deg(double d) {
    final s = d.toStringAsFixed(1);
    return s.endsWith('.0') ? s.substring(0, s.length - 2) : s;
  }

  final String label, text, unit, range;
  final double? Function(String text) parse;
  final ValueChanged<double> onCommit;
  final double width;

  @override
  State<VizNumField> createState() => _VizNumFieldState();
}

class _VizNumFieldState extends State<VizNumField> {
  late final _c = TextEditingController(text: widget.text);
  final _f = FocusNode();
  String? _error, _committedText;

  @override
  void initState() {
    super.initState();
    _f.addListener(() {
      if (!_f.hasFocus) _commit();
    });
  }

  @override
  void didUpdateWidget(VizNumField old) {
    super.didUpdateWidget(old);
    if (!_f.hasFocus && (old.text != widget.text || old.unit != widget.unit)) {
      _c.text = widget.text;
      _error = _committedText = null;
    }
  }

  @override
  void dispose() {
    _c.dispose();
    _f.dispose();
    super.dispose();
  }

  void _commit() {
    if (_c.text == widget.text || _c.text == _committedText) return;
    final v = widget.parse(_c.text);
    if (v == null) {
      setState(() => _error = widget.range.isEmpty ? 'Enter a valid number.' : 'Enter a value in the shown range.');
      return;
    }
    setState(() {
      _committedText = _c.text;
      _error = null;
    });
    widget.onCommit(v);
  }

  @override
  Widget build(BuildContext context) => Padding(
    padding: const EdgeInsets.only(bottom: 6),
    child: Column(
      crossAxisAlignment: CrossAxisAlignment.end,
      children: [
        Row(
          children: [
            Expanded(
              child: Text(widget.label, style: TextStyle(color: Sx.text2, fontSize: 13)),
            ),
            SizedBox(
              width: widget.width,
              child: TextField(
                controller: _c,
                focusNode: _f,
                textAlign: TextAlign.right,
                keyboardType: const TextInputType.numberWithOptions(decimal: true, signed: true),
                style: TextStyle(fontSize: 14, color: Sx.text),
                onChanged: (_) {
                  _committedText = null;
                  if (_error != null) setState(() => _error = null);
                },
                onSubmitted: (_) => _commit(),
              ),
            ),
            SizedBox(
              width: 30,
              child: Text(' ${widget.unit}', style: TextStyle(color: Sx.dim, fontSize: 12)),
            ),
          ],
        ),
        if (widget.range.isNotEmpty) Text(widget.range, style: TextStyle(color: Sx.dim, fontSize: 11)),
        if (_error case final error?) Text(error, style: TextStyle(color: Sx.redText, fontSize: 12)),
      ],
    ),
  );
}

/// A labelled line of text in the setup panel.
class VizTextField extends StatefulWidget {
  const VizTextField({super.key, required this.label, required this.text, required this.onCommit});

  final String label, text;
  final ValueChanged<String> onCommit;

  @override
  State<VizTextField> createState() => _VizTextFieldState();
}

class _VizTextFieldState extends State<VizTextField> {
  late final _c = TextEditingController(text: widget.text);
  final _f = FocusNode();

  @override
  void initState() {
    super.initState();
    _f.addListener(() {
      if (!_f.hasFocus) _commit();
    });
  }

  @override
  void didUpdateWidget(VizTextField old) {
    super.didUpdateWidget(old);
    if (!_f.hasFocus && _c.text != widget.text) _c.text = widget.text;
  }

  @override
  void dispose() {
    _c.dispose();
    _f.dispose();
    super.dispose();
  }

  void _commit() {
    final t = _c.text.trim();
    if (t == widget.text) return;
    if (t.isEmpty || t.length > 160) {
      _c.text = widget.text;
      return;
    }
    widget.onCommit(t);
  }

  @override
  Widget build(BuildContext context) => Padding(
    padding: const EdgeInsets.only(bottom: 6),
    child: Row(
      children: [
        SizedBox(
          width: 70,
          child: Text(widget.label, style: TextStyle(color: Sx.text2, fontSize: 13)),
        ),
        Expanded(
          child: TextField(
            controller: _c,
            focusNode: _f,
            style: TextStyle(fontSize: 14, color: Sx.text),
            onSubmitted: (_) => _commit(),
          ),
        ),
      ],
    ),
  );
}

/// A label and a value on one line, for exact numbers that aren't edited here.
class VizFact extends StatelessWidget {
  const VizFact(this.label, this.value, {super.key});

  final String label, value;

  @override
  Widget build(BuildContext context) => Padding(
    padding: const EdgeInsets.only(bottom: 4),
    child: Row(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        SizedBox(
          width: 92,
          child: Text(label, style: TextStyle(color: Sx.dim, fontSize: 12.5)),
        ),
        Expanded(
          child: Text(value, style: TextStyle(color: Sx.text, fontSize: 13)),
        ),
      ],
    ),
  );
}
