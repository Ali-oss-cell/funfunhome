import 'package:flutter/material.dart';

import '../../../../app/theme/app_colors.dart';
import '../../../../app/theme/app_spacing.dart';
import '../../../../app/theme/app_text_styles.dart';
import '../../../../core/widgets/brutal_container.dart';
import '../../../../core/widgets/primary_brutal_button.dart';
import 'housemate_avatar.dart';

class ChoreCard extends StatelessWidget {
  const ChoreCard({
    super.key,
    required this.metaIcon,
    required this.metaLabel,
    required this.title,
    required this.assigneeName,
    required this.rewardPoints,
    required this.assigneeAvatarAsset,
    this.isPriority = false,
    this.skipRequestId,
    this.onComplete,
    this.onSkip,
    this.onSkipRequest,
  });

  final IconData metaIcon;
  final String metaLabel;
  final String title;
  final String assigneeName;
  final int rewardPoints;
  final String assigneeAvatarAsset;
  final bool isPriority;
  final String? skipRequestId;
  final VoidCallback? onComplete;
  final VoidCallback? onSkip;
  final VoidCallback? onSkipRequest;

  bool get _hasPendingSkip => skipRequestId != null;

  @override
  Widget build(BuildContext context) {
    return BrutalContainer(
      padding: const EdgeInsets.all(AppSpacing.gutter),
      child: Stack(
        clipBehavior: Clip.none,
        children: [
          Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              Row(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Row(
                          children: [
                            Icon(metaIcon, size: 16, color: AppColors.secondary),
                            const SizedBox(width: AppSpacing.base / 2),
                            Flexible(
                              child: Text(
                                metaLabel.toUpperCase(),
                                style: AppTextStyles.labelBold.copyWith(
                                  color: AppColors.secondary,
                                  fontSize: 12,
                                ),
                                maxLines: 1,
                                overflow: TextOverflow.ellipsis,
                              ),
                            ),
                          ],
                        ),
                        const SizedBox(height: AppSpacing.base / 2),
                        Text(
                          title.toUpperCase(),
                          style: AppTextStyles.headlineMd,
                        ),
                      ],
                    ),
                  ),
                  const SizedBox(width: AppSpacing.base),
                  HousemateAvatarThumbnail(imagePath: assigneeAvatarAsset),
                ],
              ),
              const SizedBox(height: AppSpacing.gutter),
              RichText(
                text: TextSpan(
                  style: AppTextStyles.bodyMd.copyWith(color: AppColors.secondary),
                  children: [
                    const TextSpan(text: 'Assigned to '),
                    TextSpan(
                      text: assigneeName.toUpperCase(),
                      style: AppTextStyles.bodyMd.copyWith(
                        color: AppColors.ink,
                        fontWeight: FontWeight.w700,
                      ),
                    ),
                    TextSpan(text: '. Reward: $rewardPoints PTS.'),
                  ],
                ),
              ),
              const SizedBox(height: AppSpacing.gutter),
              _ActionArea(
                hasPendingSkip: _hasPendingSkip,
                onComplete: onComplete,
                onSkip: onSkip,
                onSkipRequest: onSkipRequest,
              ),
            ],
          ),
          if (isPriority)
            Positioned(
              top: -12,
              right: -12,
              child: Transform.rotate(
                angle: 0.105,
                child: Container(
                  padding: const EdgeInsets.symmetric(
                    horizontal: AppSpacing.base,
                    vertical: AppSpacing.base / 2,
                  ),
                  color: AppColors.ink,
                  child: Text(
                    'PRIORITY',
                    style: AppTextStyles.labelSm.copyWith(
                      color: AppColors.pureWhite,
                      fontWeight: FontWeight.w700,
                      fontSize: 10,
                    ),
                  ),
                ),
              ),
            ),
        ],
      ),
    );
  }
}

class _ActionArea extends StatelessWidget {
  const _ActionArea({
    required this.hasPendingSkip,
    this.onComplete,
    this.onSkip,
    this.onSkipRequest,
  });

  final bool hasPendingSkip;
  final VoidCallback? onComplete;
  final VoidCallback? onSkip;
  final VoidCallback? onSkipRequest;

  @override
  Widget build(BuildContext context) {
    if (hasPendingSkip) {
      return PrimaryBrutalButton(
        label: 'Skip Request',
        subtitle: '(AWAITING CONSENSUS)',
        onTap: onSkipRequest,
        compact: true,
      );
    }

    return LayoutBuilder(
      builder: (context, constraints) {
        final stackButtons = constraints.maxWidth < 360;

        if (stackButtons) {
          return Column(
            children: [
              _CompleteButton(onTap: onComplete),
              const SizedBox(height: AppSpacing.base),
              _SkipButton(onTap: onSkip),
            ],
          );
        }

        return Row(
          children: [
            Expanded(child: _CompleteButton(onTap: onComplete)),
            const SizedBox(width: AppSpacing.base),
            Expanded(child: _SkipButton(onTap: onSkip)),
          ],
        );
      },
    );
  }
}

class _CompleteButton extends StatelessWidget {
  const _CompleteButton({this.onTap});

  final VoidCallback? onTap;

  @override
  Widget build(BuildContext context) {
    return BrutalPressable(
      onTap: onTap,
      backgroundColor: AppColors.tertiaryFixed,
      hoverBackgroundColor: const Color(0xFF99D5CF),
      padding: const EdgeInsets.symmetric(
        vertical: AppSpacing.base * 1.5,
        horizontal: AppSpacing.base,
      ),
      child: Text(
        'COMPLETE TASK',
        style: AppTextStyles.labelBold.copyWith(fontSize: 11),
        textAlign: TextAlign.center,
        maxLines: 2,
      ),
    );
  }
}

class _SkipButton extends StatelessWidget {
  const _SkipButton({this.onTap});

  final VoidCallback? onTap;

  @override
  Widget build(BuildContext context) {
    return BrutalPressable(
      onTap: onTap,
      backgroundColor: AppColors.pureWhite,
      hoverBackgroundColor: AppColors.errorContainer.withValues(alpha: 0.35),
      padding: const EdgeInsets.symmetric(
        vertical: AppSpacing.base * 1.5,
        horizontal: AppSpacing.base,
      ),
      child: Text(
        'SKIP TASK\n(COSTS 500 PTS)',
        style: AppTextStyles.labelBold.copyWith(
          color: AppColors.primary,
          fontSize: 11,
          height: 1.2,
        ),
        textAlign: TextAlign.center,
        maxLines: 2,
      ),
    );
  }
}
