import 'package:flutter/material.dart';

import '../../app/theme/app_colors.dart';
import '../../app/theme/app_spacing.dart';

enum BrutalShadowSize { sm, lg }

class BrutalDecoration {
  BrutalDecoration._();

  static const border = Border.fromBorderSide(
    BorderSide(color: AppColors.ink, width: AppSpacing.borderWidth),
  );

  static List<BoxShadow> shadow([BrutalShadowSize size = BrutalShadowSize.sm]) {
    final offset = size == BrutalShadowSize.lg
        ? AppSpacing.shadowOffsetLg
        : AppSpacing.shadowOffset;
    return [
      BoxShadow(
        color: AppColors.ink,
        offset: Offset(offset, offset),
        blurRadius: 0,
      ),
    ];
  }

  static BoxDecoration box({
    Color backgroundColor = AppColors.pureWhite,
    BrutalShadowSize shadowSize = BrutalShadowSize.sm,
    Border? border,
    BorderRadius? borderRadius,
  }) {
    return BoxDecoration(
      color: backgroundColor,
      border: border ?? BrutalDecoration.border,
      borderRadius: borderRadius,
      boxShadow: shadow(shadowSize),
    );
  }
}
