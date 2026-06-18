import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

import '../../../../app/theme/app_colors.dart';
import '../../../../app/theme/app_spacing.dart';
import '../../../../app/theme/app_text_styles.dart';
import '../../../../core/widgets/brutal_container.dart';

class DashboardHeader extends StatelessWidget {
  const DashboardHeader({
    super.key,
    required this.householdName,
    required this.userName,
    required this.points,
    this.onHomeTap,
    this.onWalletTap,
  });

  final String householdName;
  final String userName;
  final int points;
  final VoidCallback? onHomeTap;
  final VoidCallback? onWalletTap;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(
        horizontal: AppSpacing.marginMobile,
        vertical: AppSpacing.base,
      ),
      decoration: const BoxDecoration(
        color: AppColors.pureWhite,
        border: Border(
          bottom: BorderSide(color: AppColors.ink, width: AppSpacing.borderWidth),
        ),
        boxShadow: [
          BoxShadow(
            color: AppColors.ink,
            offset: Offset(AppSpacing.shadowOffset, AppSpacing.shadowOffset),
            blurRadius: 0,
          ),
        ],
      ),
      child: Row(
        children: [
          BrutalPressable(
            onTap: onHomeTap ?? () => context.go('/'),
            width: 40,
            height: 40,
            showShadow: false,
            padding: EdgeInsets.zero,
            child: const Icon(Icons.home, color: AppColors.ink, size: 22),
          ),
          const SizedBox(width: 12),
          Expanded(
            child: Text(
              householdName,
              style: AppTextStyles.headlineMd,
              maxLines: 1,
              overflow: TextOverflow.ellipsis,
            ),
          ),
          BrutalPressable(
            onTap: onWalletTap ?? () => context.go('/settings'),
            backgroundColor: AppColors.electricYellow,
            hoverBackgroundColor: AppColors.electricYellow.withValues(alpha: 0.85),
            padding: const EdgeInsets.symmetric(
              horizontal: AppSpacing.base,
              vertical: AppSpacing.base / 2,
            ),
            child: FittedBox(
              fit: BoxFit.scaleDown,
              child: Row(
                mainAxisSize: MainAxisSize.min,
                children: [
                  const Icon(Icons.account_balance_wallet_outlined, size: 14),
                  const SizedBox(width: AppSpacing.base / 2),
                  Text(
                    '$userName: $points PTS',
                    style: AppTextStyles.labelBold.copyWith(fontSize: 11),
                    maxLines: 1,
                  ),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}
