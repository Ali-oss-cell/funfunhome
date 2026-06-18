import 'package:flutter/material.dart';

import '../../../../app/theme/app_colors.dart';
import '../../../../app/theme/app_spacing.dart';
import '../../../../app/theme/app_text_styles.dart';
import '../../../../core/widgets/brutal_container.dart';
import '../../../../data/bunker_mock_data.dart';

class RulesScreen extends StatelessWidget {
  const RulesScreen({super.key});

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
        const _RulesHeader(),
        const SizedBox(height: AppSpacing.gutter),
        ...BunkerMockData.bylaws.map((rule) {
          final author = BunkerMockData.roomieById(rule.addedById);
          return Padding(
            padding: const EdgeInsets.only(bottom: AppSpacing.gutter),
            child: BrutalContainer(
              padding: const EdgeInsets.all(AppSpacing.gutter),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    children: [
                      Expanded(
                        child: Text(
                          rule.title.toUpperCase(),
                          style: AppTextStyles.headlineMdCompact,
                        ),
                      ),
                      Container(
                        padding: const EdgeInsets.symmetric(
                          horizontal: AppSpacing.base,
                          vertical: AppSpacing.base / 2,
                        ),
                        color: rule.isActive
                            ? AppColors.tertiaryFixed
                            : AppColors.surfaceContainer,
                        child: Text(
                          rule.isActive ? 'ACTIVE' : 'SUSPENDED',
                          style: AppTextStyles.labelBold.copyWith(fontSize: 10),
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: AppSpacing.base),
                  Text(
                    rule.description,
                    style: AppTextStyles.bodyMd.copyWith(color: AppColors.secondary),
                  ),
                  const SizedBox(height: AppSpacing.gutter),
                  Text(
                    '${rule.votes} votes · Proposed by ${author?.name ?? 'UNKNOWN'} · ${rule.date}',
                    style: AppTextStyles.labelBold.copyWith(
                      color: AppColors.secondary,
                      fontSize: 11,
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

class _RulesHeader extends StatelessWidget {
  const _RulesHeader();

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text('HOUSE BYLAWS', style: AppTextStyles.headlineLg),
        const SizedBox(height: AppSpacing.base / 2),
        Text(
          'Establish the household constitution and vote on dynamic rules.',
          style: AppTextStyles.labelBold.copyWith(color: AppColors.secondary),
        ),
        const SizedBox(height: AppSpacing.gutter),
        Container(height: 3, color: AppColors.ink),
      ],
    );
  }
}
