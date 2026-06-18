import 'package:flutter/material.dart';

import '../../../../app/theme/app_colors.dart';
import '../../../../app/theme/app_spacing.dart';
import '../../../../app/theme/app_text_styles.dart';
import '../../../../core/widgets/brutal_container.dart';
import '../../../../core/widgets/brutal_decoration.dart';
import '../../../../core/widgets/primary_brutal_button.dart';

class HouseDebtCard extends StatelessWidget {
  const HouseDebtCard({
    super.key,
    required this.amount,
    this.showPayAll = true,
    this.onPayAll,
    this.onLedgerTap,
  });

  final String amount;
  final bool showPayAll;
  final VoidCallback? onPayAll;
  final VoidCallback? onLedgerTap;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(AppSpacing.gutter * 1.33),
      decoration: BrutalDecoration.box(
        backgroundColor: AppColors.ink,
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            'HOUSE DEBT',
            style: AppTextStyles.headlineMd.copyWith(
              color: AppColors.electricYellow,
            ),
          ),
          const SizedBox(height: AppSpacing.base),
          Text(
            amount,
            style: AppTextStyles.displayLgMobile.copyWith(
              color: AppColors.pureWhite,
            ),
          ),
          const SizedBox(height: AppSpacing.base),
          Text(
            'Total outstanding shared bills that need tracking and split payment in the household.',
            style: AppTextStyles.bodyMd.copyWith(
              color: AppColors.pureWhite.withValues(alpha: 0.75),
            ),
          ),
          const SizedBox(height: AppSpacing.gutter),
          Wrap(
            spacing: AppSpacing.base,
            runSpacing: AppSpacing.base,
            alignment: WrapAlignment.end,
            children: [
              BrutalPressable(
                onTap: onLedgerTap,
                showShadow: false,
                backgroundColor: Colors.transparent,
                hoverBackgroundColor: AppColors.pureWhite.withValues(alpha: 0.12),
                padding: const EdgeInsets.symmetric(
                  horizontal: AppSpacing.base * 1.5,
                  vertical: AppSpacing.base,
                ),
                border: Border.all(color: AppColors.pureWhite, width: AppSpacing.borderWidth),
                child: Text(
                  'LEDGER',
                  style: AppTextStyles.labelBold.copyWith(
                    color: AppColors.pureWhite,
                    fontSize: 11,
                  ),
                ),
              ),
              if (showPayAll)
                SecondaryBrutalButton(
                  label: 'Pay All',
                  onTap: onPayAll,
                  showShadow: false,
                ),
            ],
          ),
        ],
      ),
    );
  }
}

class RulesCard extends StatelessWidget {
  const RulesCard({
    super.key,
    this.activeBylaws = 4,
    this.onTap,
  });

  final int activeBylaws;
  final VoidCallback? onTap;

  @override
  Widget build(BuildContext context) {
    return SizedBox(
      width: double.infinity,
      child: BrutalPressable(
        onTap: onTap,
        backgroundColor: AppColors.primaryContainer,
        hoverBackgroundColor: AppColors.electricYellow.withValues(alpha: 0.85),
        padding: const EdgeInsets.all(AppSpacing.gutter * 1.33),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          mainAxisSize: MainAxisSize.max,
          children: [
            const Icon(
              Icons.gavel,
              size: 48,
              color: AppColors.ink,
            ),
            const SizedBox(height: AppSpacing.gutter),
            Text(
              'RULES',
              style: AppTextStyles.headlineMd,
            ),
            const SizedBox(height: AppSpacing.base / 2),
            Text(
              '$activeBylaws Active Bylaws',
              style: AppTextStyles.labelBold.copyWith(color: AppColors.secondary),
            ),
          ],
        ),
      ),
    );
  }
}
