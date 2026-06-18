import 'package:flutter/material.dart';

import '../../../../app/theme/app_colors.dart';
import '../../../../app/theme/app_spacing.dart';
import '../../../../app/theme/app_text_styles.dart';
import '../../../../core/widgets/brutal_container.dart';
import '../../../../core/widgets/primary_brutal_button.dart';
import '../../data/mock_dashboard_data.dart';
import 'chore_card.dart';

class ChoresSection extends StatelessWidget {
  const ChoresSection({
    super.key,
    required this.chores,
    this.activeCount,
    this.onCreateChore,
  });

  final List<ChoreData> chores;
  final int? activeCount;
  final VoidCallback? onCreateChore;

  @override
  Widget build(BuildContext context) {
    final count = activeCount ?? chores.length;

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Row(
          crossAxisAlignment: CrossAxisAlignment.center,
          children: [
            Flexible(
              child: Text(
                'TODAY\'S CHORES',
                style: AppTextStyles.headlineLg,
                maxLines: 2,
              ),
            ),
            const SizedBox(width: AppSpacing.base),
            Expanded(
              child: Container(
                height: 3,
                color: AppColors.ink,
              ),
            ),
            const SizedBox(width: AppSpacing.base),
            Container(
              padding: const EdgeInsets.symmetric(
                horizontal: 10,
                vertical: AppSpacing.base / 2,
              ),
              color: AppColors.ink,
              child: Text(
                '$count ACTIVE',
                style: AppTextStyles.labelBold.copyWith(
                  color: AppColors.pureWhite,
                  fontSize: 12,
                ),
              ),
            ),
          ],
        ),
        const SizedBox(height: AppSpacing.gutter),
        if (chores.isEmpty)
          _EmptyChores(onCreateChore: onCreateChore)
        else
          LayoutBuilder(
            builder: (context, constraints) {
              final twoColumn = constraints.maxWidth >= 360;
              if (!twoColumn) {
                return Column(
                  children: [
                    for (var i = 0; i < chores.length; i++) ...[
                      if (i > 0) const SizedBox(height: AppSpacing.gutter),
                      _ChoreCardFromData(chore: chores[i]),
                    ],
                  ],
                );
              }

              return Wrap(
                spacing: AppSpacing.gutter,
                runSpacing: AppSpacing.gutter,
                children: chores
                    .map(
                      (chore) => SizedBox(
                        width: (constraints.maxWidth - AppSpacing.gutter) / 2,
                        child: _ChoreCardFromData(chore: chore),
                      ),
                    )
                    .toList(growable: false),
              );
            },
          ),
      ],
    );
  }
}

class _ChoreCardFromData extends StatelessWidget {
  const _ChoreCardFromData({required this.chore});

  final ChoreData chore;

  @override
  Widget build(BuildContext context) {
    return ChoreCard(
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
    );
  }
}

class _EmptyChores extends StatelessWidget {
  const _EmptyChores({this.onCreateChore});

  final VoidCallback? onCreateChore;

  @override
  Widget build(BuildContext context) {
    return BrutalContainer(
      padding: const EdgeInsets.all(AppSpacing.gutter * 2),
      child: Column(
        children: [
          const Icon(Icons.task_alt, size: 40, color: AppColors.secondary),
          const SizedBox(height: AppSpacing.base),
          Text(
            'ALL CLEAN! NO ACTIVE TASKS FOR TODAY.',
            style: AppTextStyles.headlineMdCompact,
            textAlign: TextAlign.center,
          ),
          const SizedBox(height: AppSpacing.gutter),
          PrimaryBrutalButton(
            label: 'Create A Chore',
            onTap: onCreateChore,
            compact: true,
          ),
        ],
      ),
    );
  }
}
