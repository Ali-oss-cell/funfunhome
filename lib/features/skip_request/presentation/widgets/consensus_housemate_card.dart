import 'package:flutter/material.dart';

import '../../../../app/theme/app_colors.dart';
import '../../../../app/theme/app_spacing.dart';
import '../../../../app/theme/app_text_styles.dart';
import '../../../../core/widgets/brutal_container.dart';
import '../../../../core/widgets/brutal_decoration.dart';
import '../../data/mock_skip_request_data.dart';
import '../../../dashboard/presentation/widgets/housemate_avatar.dart';

class ConsensusHousemateCard extends StatelessWidget {
  const ConsensusHousemateCard({
    super.key,
    required this.vote,
  });

  final ConsensusVote vote;

  @override
  Widget build(BuildContext context) {
    return BrutalContainer(
      padding: const EdgeInsets.all(AppSpacing.base * 2),
      child: Column(
        children: [
          _AvatarWithBadge(vote: vote),
          const SizedBox(height: AppSpacing.base),
          Text(
            vote.name.toUpperCase(),
            style: AppTextStyles.headlineMd,
          ),
          const SizedBox(height: AppSpacing.base / 2),
          _StatusRow(status: vote.status),
        ],
      ),
    );
  }
}

class _AvatarWithBadge extends StatelessWidget {
  const _AvatarWithBadge({required this.vote});

  final ConsensusVote vote;

  @override
  Widget build(BuildContext context) {
    return SizedBox(
      width: 80,
      height: vote.isCurrentUser ? 88 : 80,
      child: Stack(
        clipBehavior: Clip.none,
        alignment: Alignment.topCenter,
        children: [
          Container(
            width: 80,
            height: 80,
            decoration: BoxDecoration(
              shape: BoxShape.circle,
              color: vote.avatarBackgroundColor ?? AppColors.surfaceContainer,
              border: Border.all(color: AppColors.ink, width: AppSpacing.borderWidth),
            ),
            child: ClipOval(
              child: Padding(
                padding: const EdgeInsets.all(6),
                child: HousemateAvatar(
                  imagePath: vote.imagePath,
                  size: 68,
                ),
              ),
            ),
          ),
          if (vote.isCurrentUser)
            Positioned(
              bottom: 0,
              right: 0,
              child: Container(
                padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 2),
                decoration: BoxDecoration(
                  color: AppColors.pureWhite,
                  border: Border.all(color: AppColors.ink, width: 2),
                  boxShadow: BrutalDecoration.shadow(),
                ),
                child: Text(
                  'YOU',
                  style: AppTextStyles.labelXs.copyWith(
                    color: AppColors.primary,
                    fontSize: 10,
                  ),
                ),
              ),
            ),
        ],
      ),
    );
  }
}

class _StatusRow extends StatelessWidget {
  const _StatusRow({required this.status});

  final ConsensusStatus status;

  @override
  Widget build(BuildContext context) {
    final (icon, label, color) = switch (status) {
      ConsensusStatus.approved => (
          Icons.check_circle,
          'Approved',
          AppColors.approved,
        ),
      ConsensusStatus.pending => (
          Icons.schedule,
          'Pending',
          AppColors.pending,
        ),
      ConsensusStatus.denied => (
          Icons.cancel,
          'Denied',
          AppColors.error,
        ),
    };

    return Row(
      mainAxisSize: MainAxisSize.min,
      children: [
        Icon(icon, size: 16, color: color),
        const SizedBox(width: 4),
        Text(
          label.toUpperCase(),
          style: AppTextStyles.labelBold.copyWith(color: color, fontSize: 12),
        ),
      ],
    );
  }
}
