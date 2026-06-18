import 'package:flutter/material.dart';

import '../../../../app/theme/app_colors.dart';
import '../../../../app/theme/app_spacing.dart';
import '../../../../app/theme/app_text_styles.dart';
import '../../data/mock_dashboard_data.dart';
import 'housemate_card.dart';

class RoomiesList extends StatelessWidget {
  const RoomiesList({
    super.key,
    required this.housemates,
    this.onViewAll,
    this.onInvite,
    this.onHousemateTap,
  });

  final List<HousemateData> housemates;
  final VoidCallback? onViewAll;
  final VoidCallback? onInvite;
  final ValueChanged<HousemateData>? onHousemateTap;

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Row(
          crossAxisAlignment: CrossAxisAlignment.end,
          children: [
            const _RoomiesHeading(),
            const Spacer(),
            GestureDetector(
              onTap: onViewAll,
              behavior: HitTestBehavior.opaque,
              child: Padding(
                padding: const EdgeInsets.symmetric(vertical: AppSpacing.base / 2),
                child: Row(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    Text(
                      'VIEW ALL',
                      style: AppTextStyles.labelBold.copyWith(color: AppColors.secondary),
                    ),
                    const Icon(Icons.chevron_right, color: AppColors.secondary, size: 18),
                  ],
                ),
              ),
            ),
          ],
        ),
        const SizedBox(height: AppSpacing.gutter),
        SizedBox(
          height: HousemateCard.cardHeight + AppSpacing.shadowOffset,
          child: ListView.separated(
            scrollDirection: Axis.horizontal,
            clipBehavior: Clip.none,
            physics: const BouncingScrollPhysics(
              decelerationRate: ScrollDecelerationRate.fast,
            ),
            itemCount: housemates.length + 1,
            separatorBuilder: (_, __) => const SizedBox(width: AppSpacing.gutter),
            itemBuilder: (context, index) {
              if (index == housemates.length) {
                return InviteHousemateCard(onTap: onInvite);
              }
              final housemate = housemates[index];
              return HousemateCard(
                name: housemate.name,
                pointsLabel: housemate.pointsLabel,
                avatarAsset: housemate.avatarAsset,
                onTap: onHousemateTap == null
                    ? null
                    : () => onHousemateTap!(housemate),
              );
            },
          ),
        ),
      ],
    );
  }
}

class _RoomiesHeading extends StatelessWidget {
  const _RoomiesHeading();

  @override
  Widget build(BuildContext context) {
    return DecoratedBox(
      decoration: const BoxDecoration(
        border: Border(
          bottom: BorderSide(color: AppColors.electricYellow, width: 6),
        ),
      ),
      child: Padding(
        padding: const EdgeInsets.only(bottom: 2),
        child: Text('ROOMIES', style: AppTextStyles.headlineLg),
      ),
    );
  }
}
