import 'package:flutter/material.dart';

import '../../app_state.dart';
import '../../widgets/sx_widgets.dart';
import 'fixture_library_picker.dart';
import 'fixture_list_card.dart';
import 'settings_model.dart';

/// Shared fixture browsing and the current workspace's fixture patch.
class WorkspaceFixtures extends StatefulWidget {
  const WorkspaceFixtures(BuildContext _, {super.key});

  @override
  State<WorkspaceFixtures> createState() => _WorkspaceFixturesState();
}

class _WorkspaceFixturesState extends State<WorkspaceFixtures> {
  late final _fixtures = FixtureListModel(AppScope.read(context).client);

  @override
  void dispose() {
    _fixtures.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final app = AppScope.of(context), settings = SettingsModel.of(AppScope.read(context));
    return ListenableBuilder(
      listenable: Listenable.merge([settings, _fixtures]),
      builder: (context, _) => ScreenBody(
        children: [
          if (settings.loaded)
            if (!settings.phone && app.workspace?.path != '')
              fixtureListCard(context, _fixtures, studio: app.standalone, show: app.workspace?.name ?? '')
            else
              SxCard(
                child: SxHeader(
                  'Fixture Library',
                  sub: 'On the laptop, open a show to add fixtures and edit its patch.',
                  actions: [OutlinedButton(onPressed: () => pickFromLibrary(context, app.client, browseOnly: true), child: const Text('Browse fixtures'))],
                ),
              ),
        ],
      ),
    );
  }
}
