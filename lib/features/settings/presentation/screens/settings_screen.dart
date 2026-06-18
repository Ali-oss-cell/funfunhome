import 'package:flutter/material.dart';

import '../../../../app/theme/app_colors.dart';
import '../../../../app/theme/app_spacing.dart';
import '../../../../app/theme/app_text_styles.dart';
import '../../../../core/widgets/brutal_container.dart';
import '../../../dashboard/data/mock_dashboard_data.dart';
import '../../../dashboard/presentation/widgets/housemate_avatar.dart';

class SettingsScreen extends StatelessWidget {
  const SettingsScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return ListView(
      padding: const EdgeInsets.fromLTRB(
        AppSpacing.marginMobile,
        AppSpacing.gutter,
        AppSpacing.marginMobile,
        AppSpacing.gutter * 2,
      ),
      children: [
        const _SettingsHeader(),
        const SizedBox(height: AppSpacing.gutter),
        BrutalContainer(
          padding: const EdgeInsets.all(AppSpacing.gutter),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text('HOUSE BRANDING', style: AppTextStyles.labelBold),
              const SizedBox(height: AppSpacing.gutter),
              Text(
                MockDashboardData.householdName,
                style: AppTextStyles.headlineMd,
              ),
              const SizedBox(height: AppSpacing.base),
              Text(
                'Household title shown in the app header.',
                style: AppTextStyles.bodyMd.copyWith(color: AppColors.secondary),
              ),
            ],
          ),
        ),
        const SizedBox(height: AppSpacing.gutter),
        Text('HOUSEMATES', style: AppTextStyles.headlineMd),
        const SizedBox(height: AppSpacing.gutter),
        ...MockDashboardData.housemates.map((roomie) {
          return Padding(
            padding: const EdgeInsets.only(bottom: AppSpacing.gutter),
            child: BrutalContainer(
              padding: const EdgeInsets.all(AppSpacing.gutter),
              child: Row(
                children: [
                  HousemateAvatar(
                    imagePath: roomie.avatarAsset,
                    size: 56,
                  ),
                  const SizedBox(width: AppSpacing.gutter),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(roomie.name, style: AppTextStyles.headlineMdCompact),
                        Text(
                          roomie.pointsLabel,
                          style: AppTextStyles.labelBold.copyWith(
                            color: AppColors.secondary,
                          ),
                        ),
                      ],
                    ),
                  ),
                  if (roomie.id == MockDashboardData.currentUser.id)
                    Container(
                      padding: const EdgeInsets.symmetric(
                        horizontal: AppSpacing.base,
                        vertical: AppSpacing.base / 2,
                      ),
                      color: AppColors.tertiaryFixed,
                      child: Text(
                        'YOU',
                        style: AppTextStyles.labelBold.copyWith(fontSize: 10),
                      ),
                    ),
                ],
              ),
            ),
          );
        }),
      ],
    );
  }
}

class _SettingsHeader extends StatelessWidget {
  const _SettingsHeader();

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text('HOUSE SETTINGS', style: AppTextStyles.headlineLg),
        const SizedBox(height: AppSpacing.base / 2),
        Text(
          'Configure the shared environment properties, members list, and active context.',
          style: AppTextStyles.labelBold.copyWith(color: AppColors.secondary),
        ),
        const SizedBox(height: AppSpacing.gutter),
        Container(height: 3, color: AppColors.ink),
      ],
    );
  }
}
