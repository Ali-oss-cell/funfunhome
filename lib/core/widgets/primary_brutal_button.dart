import 'package:flutter/material.dart';

import '../../app/theme/app_colors.dart';
import '../../app/theme/app_spacing.dart';
import '../../app/theme/app_text_styles.dart';
import 'brutal_container.dart';
import 'brutal_decoration.dart';

class PrimaryBrutalButton extends StatelessWidget {
  const PrimaryBrutalButton({
    super.key,
    required this.label,
    this.onTap,
    this.subtitle,
    this.icon,
    this.expand = true,
    this.compact = false,
  });

  final String label;
  final String? subtitle;
  final IconData? icon;
  final VoidCallback? onTap;
  final bool expand;
  final bool compact;

  @override
  Widget build(BuildContext context) {
    final content = Row(
      mainAxisAlignment: MainAxisAlignment.center,
      mainAxisSize: expand ? MainAxisSize.max : MainAxisSize.min,
      children: [
        if (icon != null) ...[
          Icon(icon, color: AppColors.ink, size: 20),
          const SizedBox(width: AppSpacing.base),
        ],
        Flexible(
          child: RichText(
            textAlign: TextAlign.center,
            text: TextSpan(
              style: AppTextStyles.headlineMdCompact.copyWith(
                letterSpacing: 0,
              ),
              children: [
                TextSpan(text: label.toUpperCase()),
                if (subtitle != null)
                  TextSpan(
                    text: ' $subtitle',
                    style: AppTextStyles.labelBold.copyWith(
                      color: AppColors.secondary,
                      fontSize: 14,
                    ),
                  ),
              ],
            ),
          ),
        ),
      ],
    );

    return BrutalPressable(
      onTap: onTap,
      backgroundColor: AppColors.electricYellow,
      shadowSize: BrutalShadowSize.sm,
      pressOffsetOverride: compact ? AppSpacing.shadowOffsetLg : null,
      padding: const EdgeInsets.symmetric(
        vertical: AppSpacing.base * 2,
        horizontal: AppSpacing.gutter,
      ),
      child: content,
    );
  }
}

class SecondaryBrutalButton extends StatelessWidget {
  const SecondaryBrutalButton({
    super.key,
    required this.label,
    this.onTap,
    this.backgroundColor = AppColors.pureWhite,
    this.foregroundColor = AppColors.ink,
    this.showShadow = true,
    this.hoverBackgroundColor,
  });

  final String label;
  final VoidCallback? onTap;
  final Color backgroundColor;
  final Color foregroundColor;
  final bool showShadow;
  final Color? hoverBackgroundColor;

  @override
  Widget build(BuildContext context) {
    return BrutalPressable(
      onTap: onTap,
      backgroundColor: backgroundColor,
      hoverBackgroundColor: hoverBackgroundColor,
      showShadow: showShadow,
      padding: const EdgeInsets.symmetric(
        horizontal: AppSpacing.gutter,
        vertical: AppSpacing.base,
      ),
      child: Text(
        label.toUpperCase(),
        style: AppTextStyles.labelBold.copyWith(color: foregroundColor),
      ),
    );
  }
}

class StackedPrimaryBrutalButton extends StatelessWidget {
  const StackedPrimaryBrutalButton({
    super.key,
    required this.title,
    required this.subtitle,
    this.onTap,
  });

  final String title;
  final String subtitle;
  final VoidCallback? onTap;

  @override
  Widget build(BuildContext context) {
    return BrutalPressable(
      onTap: onTap,
      backgroundColor: AppColors.electricYellow,
      shadowSize: BrutalShadowSize.lg,
      padding: const EdgeInsets.symmetric(
        vertical: AppSpacing.gutter,
        horizontal: AppSpacing.gutter,
      ),
      child: Column(
        children: [
          Text(
            title.toUpperCase(),
            style: AppTextStyles.headlineLg,
            textAlign: TextAlign.center,
          ),
          const SizedBox(height: AppSpacing.base / 2),
          Text(
            subtitle,
            style: AppTextStyles.labelBold.copyWith(
              color: AppColors.onPrimaryContainer.withValues(alpha: 0.7),
            ),
            textAlign: TextAlign.center,
          ),
        ],
      ),
    );
  }
}

class IconSecondaryBrutalButton extends StatelessWidget {
  const IconSecondaryBrutalButton({
    super.key,
    required this.label,
    required this.icon,
    this.onTap,
    this.hoverBackgroundColor,
  });

  final String label;
  final IconData icon;
  final VoidCallback? onTap;
  final Color? hoverBackgroundColor;

  @override
  Widget build(BuildContext context) {
    return BrutalPressable(
      onTap: onTap,
      backgroundColor: AppColors.pureWhite,
      hoverBackgroundColor:
          hoverBackgroundColor ?? AppColors.errorContainer.withValues(alpha: 0.35),
      padding: const EdgeInsets.symmetric(vertical: AppSpacing.base * 2),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          Icon(icon, color: AppColors.ink, size: 22),
          const SizedBox(width: AppSpacing.base),
          Text(
            label.toUpperCase(),
            style: AppTextStyles.headlineMd,
          ),
        ],
      ),
    );
  }
}
