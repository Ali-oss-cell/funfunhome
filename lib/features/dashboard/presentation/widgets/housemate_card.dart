import 'package:flutter/material.dart';

import '../../../../app/theme/app_colors.dart';
import '../../../../app/theme/app_spacing.dart';
import '../../../../app/theme/app_text_styles.dart';
import '../../../../core/widgets/brutal_container.dart';
import 'housemate_avatar.dart';

class InviteHousemateCard extends StatelessWidget {
  const InviteHousemateCard({super.key, this.onTap});

  final VoidCallback? onTap;

  @override
  Widget build(BuildContext context) {
    return SizedBox(
      width: HousemateCard.cardWidth,
      height: HousemateCard.cardHeight,
      child: CustomPaint(
        painter: _DashedBorderPainter(
          color: AppColors.ink,
          strokeWidth: AppSpacing.borderWidth,
          dashLength: 8,
          gapLength: 6,
        ),
        child: BrutalPressable(
          onTap: onTap,
          width: HousemateCard.cardWidth,
          height: HousemateCard.cardHeight,
          backgroundColor: AppColors.paper,
          hoverBackgroundColor: AppColors.electricYellow.withValues(alpha: 0.25),
          showShadow: false,
          border: Border.all(
            color: Colors.transparent,
            width: AppSpacing.borderWidth,
          ),
          padding: const EdgeInsets.all(AppSpacing.gutter),
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              Container(
                width: 48,
                height: 48,
                decoration: BoxDecoration(
                  shape: BoxShape.circle,
                  border: Border.all(color: AppColors.ink, width: 2),
                ),
                child: const Icon(Icons.add, color: AppColors.ink),
              ),
              const SizedBox(height: AppSpacing.base),
              Text(
                'INVITE',
                style: AppTextStyles.labelBold.copyWith(color: AppColors.secondary),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

class _DashedBorderPainter extends CustomPainter {
  _DashedBorderPainter({
    required this.color,
    required this.strokeWidth,
    required this.dashLength,
    required this.gapLength,
  });

  final Color color;
  final double strokeWidth;
  final double dashLength;
  final double gapLength;

  @override
  void paint(Canvas canvas, Size size) {
    final paint = Paint()
      ..color = color
      ..strokeWidth = strokeWidth
      ..style = PaintingStyle.stroke;

    final path = Path()
      ..addRRect(
        RRect.fromRectAndRadius(
          Rect.fromLTWH(
            strokeWidth / 2,
            strokeWidth / 2,
            size.width - strokeWidth,
            size.height - strokeWidth,
          ),
          Radius.zero,
        ),
      );

    for (final metric in path.computeMetrics()) {
      var distance = 0.0;
      while (distance < metric.length) {
        final next = distance + dashLength;
        canvas.drawPath(
          metric.extractPath(distance, next.clamp(0, metric.length)),
          paint,
        );
        distance = next + gapLength;
      }
    }
  }

  @override
  bool shouldRepaint(covariant _DashedBorderPainter oldDelegate) => false;
}

class HousemateCard extends StatelessWidget {
  const HousemateCard({
    super.key,
    required this.name,
    required this.pointsLabel,
    required this.avatarAsset,
    this.onTap,
  });

  final String name;
  final String pointsLabel;
  final String avatarAsset;
  final VoidCallback? onTap;

  static const cardWidth = 160.0;
  static const cardHeight = 192.0;

  @override
  Widget build(BuildContext context) {
    return SizedBox(
      width: cardWidth,
      child: BrutalPressable(
        onTap: onTap,
        width: cardWidth,
        height: cardHeight,
        pressedBackgroundColor: AppColors.electricYellow,
        hoverBackgroundColor: AppColors.electricYellow.withValues(alpha: 0.35),
        padding: const EdgeInsets.symmetric(
          horizontal: AppSpacing.base * 2,
          vertical: AppSpacing.base * 2,
        ),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          mainAxisSize: MainAxisSize.min,
          children: [
            HousemateAvatar(
              imagePath: avatarAsset,
              size: 72,
            ),
            const SizedBox(height: AppSpacing.base * 1.5),
            Text(
              name.toUpperCase(),
              style: AppTextStyles.labelBold.copyWith(fontSize: 13),
              textAlign: TextAlign.center,
              maxLines: 1,
              overflow: TextOverflow.ellipsis,
            ),
            const SizedBox(height: AppSpacing.base / 2),
            Text(
              pointsLabel,
              style: AppTextStyles.labelBold.copyWith(
                color: AppColors.secondary,
                fontSize: 11,
              ),
              maxLines: 1,
            ),
          ],
        ),
      ),
    );
  }
}
