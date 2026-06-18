import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

import 'app_colors.dart';

abstract final class AppTextStyles {
  static TextStyle get displayLg => GoogleFonts.spaceMono(
        fontSize: 48,
        fontWeight: FontWeight.w700,
        height: 1.1,
        letterSpacing: -0.02 * 48,
        color: AppColors.ink,
      );

  static TextStyle get displayLgMobile => GoogleFonts.spaceMono(
        fontSize: 32,
        fontWeight: FontWeight.w700,
        height: 1.1,
        color: AppColors.ink,
      );

  static TextStyle get headlineLg => GoogleFonts.spaceMono(
        fontSize: 32,
        fontWeight: FontWeight.w700,
        height: 1.2,
        color: AppColors.ink,
      );

  static TextStyle get headlineMd => GoogleFonts.spaceMono(
        fontSize: 24,
        fontWeight: FontWeight.w700,
        height: 1.2,
        color: AppColors.ink,
      );

  static TextStyle get headlineMdCompact => GoogleFonts.spaceMono(
        fontSize: 18,
        fontWeight: FontWeight.w700,
        height: 1.2,
        color: AppColors.ink,
      );

  static TextStyle get bodyMd => GoogleFonts.dmSans(
        fontSize: 16,
        fontWeight: FontWeight.w400,
        height: 1.6,
        color: AppColors.ink,
      );

  static TextStyle get labelBold => GoogleFonts.spaceMono(
        fontSize: 14,
        fontWeight: FontWeight.w700,
        height: 1.4,
        color: AppColors.ink,
      );

  static TextStyle get labelSm => GoogleFonts.spaceMono(
        fontSize: 12,
        fontWeight: FontWeight.w400,
        height: 1.4,
        color: AppColors.ink,
      );

  static TextStyle get labelXs => GoogleFonts.spaceMono(
        fontSize: 10,
        fontWeight: FontWeight.w700,
        height: 1.4,
        color: AppColors.ink,
      );
}
