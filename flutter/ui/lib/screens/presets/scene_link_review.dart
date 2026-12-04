import 'package:flutter/material.dart';
import 'package:sx_api/sx_api.dart';

import '../../theme.dart';
import '../../widgets/sx_widgets.dart';

/// Confirms the staged files before a linked preset can go into the save queue.
Future<bool?> confirmPresetSceneReview(BuildContext context, Json review) {
  final changes = review.list('changes', (item) => item);
  final warnings = review.strList('warnings');
  final queue = review.boolean('sxOpen');
  return showDialog<bool>(
    context: context,
    builder: (context) => AlertDialog(
      insetPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 20),
      title: const Text('Review linked scene changes'),
      content: SizedBox(
        width: 600,
        height: (MediaQuery.sizeOf(context).height * .58).clamp(150.0, 430.0).toDouble(),
        child: CustomScrollView(
          slivers: [
            SliverToBoxAdapter(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  SelectableText(review.str('show'), style: Sx.sub),
                  const SizedBox(height: 6),
                  Text(queue ? 'ShowXpress is open. This save waits for it to close.' : 'Review the files before applying this preset.', style: Sx.sub),
                  const SizedBox(height: 6),
                  Text('${changes.length} ${changes.length == 1 ? 'file' : 'files'} will change.', style: Sx.title),
                  for (final warning in warnings) Text(warning, style: Sx.sub.copyWith(color: Sx.amber)),
                  const SizedBox(height: 8),
                ],
              ),
            ),
            if (changes.isNotEmpty)
              SxListCard(
                stretch: true,
                children: [
                  for (final change in changes)
                    ListTile(
                      contentPadding: EdgeInsets.zero,
                      dense: true,
                      title: Text(change.str('file')),
                      subtitle: Text(change.str('detail'), style: Sx.sub),
                      trailing: change.list('diff', (item) => item).isEmpty
                          ? null
                          : MiniButton('View differences', onPressed: () => _differences(context, change)),
                    ),
                ],
              ),
          ],
        ),
      ),
      actions: [
        OutlinedButton(onPressed: () => Navigator.pop(context, false), child: const Text('Cancel')),
        MiniButton(queue ? 'Queue save' : 'Save reviewed changes', primary: true, onPressed: () => Navigator.pop(context, true)),
      ],
    ),
  );
}

Future<void> _differences(BuildContext context, Json file) {
  final rows = file.list('diff', (item) => item);
  return showDialog<void>(
    context: context,
    builder: (context) => AlertDialog(
      insetPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 20),
      title: Text(file.str('file')),
      content: SizedBox(
        width: 540,
        height: (MediaQuery.sizeOf(context).height * .56).clamp(140.0, 390.0).toDouble(),
        child: ListView.builder(
          itemCount: rows.length,
          itemBuilder: (context, i) {
            final row = rows[i];
            return ListTile(
              dense: true,
              contentPadding: EdgeInsets.zero,
              title: Text('Step ${row.integer('step')}, head ${row.str('head')}, ${row.str('channel')}'),
              subtitle: Text('${row.strOrNull('before') ?? 'Absent'} becomes ${row.strOrNull('after') ?? 'Absent'}', style: Sx.sub),
            );
          },
        ),
      ),
      actions: [OutlinedButton(onPressed: () => Navigator.pop(context), child: const Text('Close differences'))],
    ),
  );
}
