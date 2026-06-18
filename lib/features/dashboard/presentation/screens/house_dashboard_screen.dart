import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

import '../../../../app/theme/app_spacing.dart';
import '../../data/mock_dashboard_data.dart';
import '../../../skip_request/presentation/widgets/skip_request_modal.dart';
import '../widgets/chores_section.dart';
import '../widgets/roomies_list.dart';
import '../widgets/stats_bento_section.dart';

class HouseDashboardScreen extends StatelessWidget {
  const HouseDashboardScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final chores = MockDashboardData.chores(
      onSkip: () => showSkipRequestModal(context),
      onComplete: () {},
      onSkipRequest: (_) {
        showSkipRequestModal(context);
      },
    );

    return CustomScrollView(
      slivers: [
        SliverPadding(
          padding: const EdgeInsets.fromLTRB(
            AppSpacing.marginMobile,
            AppSpacing.gutter,
            AppSpacing.marginMobile,
            AppSpacing.gutter,
          ),
          sliver: SliverList(
            delegate: SliverChildListDelegate([
              RoomiesList(
                housemates: MockDashboardData.housemates,
                onViewAll: () => context.go('/settings'),
                onInvite: () => context.go('/settings'),
              ),
              const SizedBox(height: AppSpacing.gutter * 2),
              ChoresSection(
                chores: chores,
                activeCount: chores.length,
                onCreateChore: () => context.go('/chores'),
              ),
              const SizedBox(height: AppSpacing.gutter * 2),
              StatsBentoSection(
                onPayAll: () {},
                onLedgerTap: () => context.go('/ledger'),
                onRulesTap: () => context.go('/rules'),
              ),
            ]),
          ),
        ),
      ],
    );
  }
}
