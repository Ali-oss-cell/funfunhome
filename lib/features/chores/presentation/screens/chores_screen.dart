import 'package:flutter/material.dart';

import '../../../../app/theme/app_colors.dart';
import '../../../../app/theme/app_spacing.dart';
import '../../../../app/theme/app_text_styles.dart';
import '../../../../core/widgets/primary_brutal_button.dart';
import '../../../dashboard/data/mock_dashboard_data.dart';
import '../../../dashboard/presentation/widgets/chore_card.dart';
import '../../../skip_request/presentation/widgets/skip_request_modal.dart';

class ChoresScreen extends StatelessWidget {
  const ChoresScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final chores = MockDashboardData.chores(
      onSkip: () => showSkipRequestModal(context),
      onComplete: () {},
      onSkipRequest: (_) {
        showSkipRequestModal(context);
      },
    );

    return ListView(
      padding: const EdgeInsets.fromLTRB(
        AppSpacing.marginMobile,
        AppSpacing.gutter,
        AppSpacing.marginMobile,
        AppSpacing.gutter * 2,
      ),
      children: [
        const _FeatureHeader(
          title: 'HOUSE CHORES',
          subtitle:
              'Simulate your shared household duties and consensus skip requests.',
        ),
        const SizedBox(height: AppSpacing.gutter),
        PrimaryBrutalButton(
          label: 'Propose New Chore',
          icon: Icons.add,
          onTap: () {},
          compact: true,
        ),
        const SizedBox(height: AppSpacing.gutter),
        ...chores.map(
          (chore) => Padding(
            padding: const EdgeInsets.only(bottom: AppSpacing.gutter),
            child: ChoreCard(
              metaIcon: chore.metaIcon,
              metaLabel: chore.metaLabel,
              title: chore.title,
              assigneeName: chore.assigneeName,
              rewardPoints: chore.rewardPoints,
              assigneeAvatarAsset: chore.assigneeAvatarAsset,
              isPriority: chore.isPriority,
              skipRequestId: chore.skipRequestId,
              onComplete: chore.onComplete,
              onSkip: chore.onSkip,
              onSkipRequest: chore.onSkipRequest,
            ),
          ),
        ),
      ],
    );
  }
}

class _FeatureHeader extends StatelessWidget {
  const _FeatureHeader({
    required this.title,
    required this.subtitle,
  });

  final String title;
  final String subtitle;

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(title, style: AppTextStyles.headlineLg),
        const SizedBox(height: AppSpacing.base / 2),
        Text(
          subtitle,
          style: AppTextStyles.labelBold.copyWith(color: AppColors.secondary),
        ),
        const SizedBox(height: AppSpacing.gutter),
        Container(height: 3, color: AppColors.ink),
      ],
    );
  }
}
