import 'package:flutter/material.dart';

import '../../../../app/theme/app_colors.dart';
import '../../../../app/theme/app_spacing.dart';
import '../../../../core/widgets/avatar_image.dart';

export '../../../../core/widgets/avatar_image.dart' show AvatarSizes;

class HousemateAvatar extends StatelessWidget {
  const HousemateAvatar({
    super.key,
    required this.imagePath,
    this.size = AvatarSizes.roomieCard,
    this.grayscale = true,
    this.circular = true,
  });

  final String imagePath;
  final double size;
  final bool grayscale;
  final bool circular;

  @override
  Widget build(BuildContext context) {
    return AvatarImage(
      imagePath: imagePath,
      size: size,
      grayscale: grayscale,
      circular: circular,
      fit: BoxFit.cover,
    );
  }
}

class HousemateAvatarThumbnail extends StatelessWidget {
  const HousemateAvatarThumbnail({
    super.key,
    required this.imagePath,
    this.size = AvatarSizes.choreThumbnail,
  });

  final String imagePath;
  final double size;

  @override
  Widget build(BuildContext context) {
    return Container(
      width: size,
      height: size,
      decoration: BoxDecoration(
        color: AppColors.background,
        border: Border.all(color: AppColors.ink, width: AppSpacing.borderWidth),
      ),
      clipBehavior: Clip.antiAlias,
      child: AvatarImage(
        imagePath: imagePath,
        size: size,
        fit: BoxFit.cover,
      ),
    );
  }
}
