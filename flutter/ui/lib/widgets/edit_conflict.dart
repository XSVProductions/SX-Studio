import 'package:flutter/material.dart';
import 'package:sx_api/sx_api.dart';

import '../theme.dart';
import 'sx_widgets.dart';

enum ConflictChoice { stay, reload, keep }

bool isEditConflict(ApiException error) => error.status == 409 && error.body['code'] == 'edit_conflict';

/// A list of user-facing field names and their values on each device.
typedef EditDifference = (String field, String draft, String saved);

Future<ConflictChoice?> askEditConflict(BuildContext context, ApiException error, List<EditDifference> differences) {
  final phone = sxPhone(context);
  final device = error.body.str('updatedBy');
  final time = DateTime.tryParse(error.body.str('updatedAt'))?.toLocal();
  final subtitle = [if (device.isNotEmpty) device, if (time != null) TimeOfDay.fromDateTime(time).format(context)].join(' at ');

  Widget content(BuildContext context) => Padding(
    padding: const EdgeInsets.all(20),
    child: Column(
      mainAxisSize: MainAxisSize.min,
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text('Changed on another device', style: Sx.title),
        if (subtitle.isNotEmpty) Text(subtitle, style: Sx.sub),
        const SizedBox(height: 10),
        if (differences.isEmpty) Text('The latest settings already match this draft.', style: Sx.sub),
        Flexible(
          child: ListView(
            shrinkWrap: true,
            children: [
              for (final (field, draft, saved) in differences)
                Padding(
                  padding: const EdgeInsets.symmetric(vertical: 6),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(field, style: Sx.title.copyWith(fontSize: 14)),
                      if (phone) ...[
                        Text('Your draft: $draft', style: Sx.sub),
                        Text('Saved elsewhere: $saved', style: Sx.sub),
                      ] else
                        Row(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Expanded(child: Text('Your draft: $draft', style: Sx.sub)),
                            const SizedBox(width: 16),
                            Expanded(child: Text('Saved elsewhere: $saved', style: Sx.sub)),
                          ],
                        ),
                    ],
                  ),
                ),
            ],
          ),
        ),
        const SizedBox(height: 12),
        Wrap(
          spacing: 8,
          runSpacing: 6,
          children: [
            OutlinedButton(onPressed: () => Navigator.pop(context, ConflictChoice.stay), child: const Text('Stay in draft')),
            OutlinedButton(onPressed: () => Navigator.pop(context, ConflictChoice.reload), child: const Text('Reload latest')),
            FilledButton(onPressed: () => Navigator.pop(context, ConflictChoice.keep), child: const Text('Keep mine')),
          ],
        ),
      ],
    ),
  );

  return phone
      ? showModalBottomSheet<ConflictChoice>(
          context: context,
          isScrollControlled: true,
          useSafeArea: true,
          backgroundColor: Sx.card,
          builder: (context) => ConstrainedBox(
            constraints: BoxConstraints(maxHeight: MediaQuery.sizeOf(context).height * 0.8),
            child: content(context),
          ),
        )
      : showDialog<ConflictChoice>(
          context: context,
          builder: (context) => Dialog(
            backgroundColor: Sx.card,
            child: ConstrainedBox(constraints: const BoxConstraints(maxWidth: 680, maxHeight: 570), child: content(context)),
          ),
        );
}
