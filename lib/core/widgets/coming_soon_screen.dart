import 'package:flutter/material.dart';

import '../../../../app/theme/app_colors.dart';
import '../../../../app/theme/app_spacing.dart';
import '../../../../app/theme/app_text_styles.dart';
import '../../../../core/widgets/brutal_container.dart';

/// Shared placeholder shell for screens not yet in Stitch exports.
class ComingSoonScreen extends StatelessWidget {
  const ComingSoonScreen({
    super.key,
    required this.title,
    this.message,
    this.icon = Icons.construction_outlined,
  });

  final String title;
  final String? message;
  final IconData icon;

  @override
  Widget build(BuildContext context) {
    return Center(
      child: Padding(
        padding: const EdgeInsets.all(AppSpacing.gutter),
        child: BrutalContainer(
          padding: const EdgeInsets.all(AppSpacing.gutter * 1.5),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              Icon(icon, size: 48, color: AppColors.ink),
              const SizedBox(height: AppSpacing.gutter),
              Text(title.toUpperCase(), style: AppTextStyles.headlineMd),
              const SizedBox(height: AppSpacing.base),
              Text(
                message ?? 'Coming soon — awaiting Stitch export.',
                style: AppTextStyles.bodyMd.copyWith(color: AppColors.secondary),
                textAlign: TextAlign.center,
              ),
            ],
          ),
        ),
      ),
    );
  }
}
