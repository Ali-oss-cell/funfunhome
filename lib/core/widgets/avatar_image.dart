import 'package:flutter/material.dart';
import 'package:flutter_svg/flutter_svg.dart';

import '../../app/theme/app_colors.dart';
import '../../app/theme/app_spacing.dart';

/// Shared avatar renderer — asset SVG/PNG or network URL.
class AvatarImage extends StatelessWidget {
  const AvatarImage({
    super.key,
    required this.imagePath,
    this.size = 96,
    this.grayscale = true,
    this.fit = BoxFit.cover,
    this.circular = false,
  });

  final String imagePath;
  final double size;
  final bool grayscale;
  final BoxFit fit;
  final bool circular;

  static const _grayscaleMatrix = ColorFilter.matrix(<double>[
    0.2126, 0.7152, 0.0722, 0, 0,
    0.2126, 0.7152, 0.0722, 0, 0,
    0.2126, 0.7152, 0.0722, 0, 0,
    0, 0, 0, 1, 0,
  ]);

  bool get _isNetwork =>
      imagePath.startsWith('http://') || imagePath.startsWith('https://');

  @override
  Widget build(BuildContext context) {
    final image = _buildImage();
    final filtered = grayscale
        ? ColorFiltered(colorFilter: _grayscaleMatrix, child: image)
        : image;

    if (!circular) return filtered;

    return Container(
      width: size,
      height: size,
      decoration: BoxDecoration(
        shape: BoxShape.circle,
        color: AppColors.background,
        border: Border.all(
          color: AppColors.ink,
          width: circular ? 2 : AppSpacing.borderWidth,
        ),
      ),
      clipBehavior: Clip.antiAlias,
      child: filtered,
    );
  }

  Widget _buildImage() {
    if (_isNetwork) {
      return Image.network(
        imagePath,
        width: size,
        height: size,
        fit: fit,
        errorBuilder: (_, __, ___) => _fallbackIcon(),
      );
    }

    if (imagePath.toLowerCase().endsWith('.svg')) {
      return SvgPicture.asset(
        imagePath,
        width: size,
        height: size,
        fit: fit,
      );
    }

    return Image.asset(
      imagePath,
      width: size,
      height: size,
      fit: fit,
      errorBuilder: (_, __, ___) => _fallbackIcon(),
    );
  }

  Widget _fallbackIcon() {
    return Container(
      width: size,
      height: size,
      color: AppColors.surfaceContainer,
      child: Icon(Icons.person, size: size * 0.45, color: AppColors.secondary),
    );
  }
}

/// Reference avatar sizes from the-bunker_-shared-home-dashboard.
abstract final class AvatarSizes {
  static const roomieCard = 96.0;
  static const choreThumbnail = 56.0;
  static const consensus = 80.0;
}
