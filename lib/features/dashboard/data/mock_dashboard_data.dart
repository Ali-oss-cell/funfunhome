import 'package:flutter/material.dart';

import '../../../data/bunker_mock_data.dart';

export '../../../data/bunker_mock_data.dart'
    show BunkerAssets, BunkerMockData, ChoreItem, RoomieData;

/// Legacy adapter types used by dashboard widgets.
class HousemateData {
  const HousemateData({
    required this.id,
    required this.name,
    required this.points,
    required this.pointsLabel,
    required this.avatarAsset,
  });

  final String id;
  final String name;
  final int points;
  final String pointsLabel;
  final String avatarAsset;

  factory HousemateData.fromRoomie(RoomieData roomie) {
    return HousemateData(
      id: roomie.id,
      name: roomie.name,
      points: roomie.points,
      pointsLabel: roomie.pointsLabel,
      avatarAsset: roomie.avatarAsset,
    );
  }
}

class ChoreData {
  const ChoreData({
    required this.id,
    required this.metaIcon,
    required this.metaLabel,
    required this.title,
    required this.assigneeName,
    required this.rewardPoints,
    required this.assigneeAvatarAsset,
    this.isPriority = false,
    this.skipRequestId,
    this.onComplete,
    this.onSkip,
    this.onSkipRequest,
  });

  final String id;
  final IconData metaIcon;
  final String metaLabel;
  final String title;
  final String assigneeName;
  final int rewardPoints;
  final String assigneeAvatarAsset;
  final bool isPriority;
  final String? skipRequestId;
  final VoidCallback? onComplete;
  final VoidCallback? onSkip;
  final VoidCallback? onSkipRequest;

  factory ChoreData.fromItem(
    ChoreItem item, {
    VoidCallback? onComplete,
    VoidCallback? onSkip,
    VoidCallback? onSkipRequest,
  }) {
    final assignee = BunkerMockData.roomieById(item.assignedToId);
    return ChoreData(
      id: item.id,
      metaIcon: item.icon,
      metaLabel: item.dueText,
      title: item.title,
      assigneeName: assignee?.name ?? 'UNASSIGNED',
      rewardPoints: item.reward,
      assigneeAvatarAsset: assignee?.avatarAsset ?? BunkerAssets.peepAlex,
      isPriority: item.isPriority,
      skipRequestId: item.skipRequestId,
      onComplete: onComplete,
      onSkip: onSkip,
      onSkipRequest: onSkipRequest,
    );
  }
}

abstract final class DashboardAssets {
  static const peepAlex = BunkerAssets.peepAlex;
  static const peepJordan = BunkerAssets.peepJordan;
  static const peepCasey = BunkerAssets.peepCasey;
  static const peepSam = BunkerAssets.peepSam;
}

abstract final class MockDashboardData {
  static String get householdName => BunkerMockData.householdName;

  static RoomieData get currentUser => BunkerMockData.currentUser;

  static List<HousemateData> get housemates =>
      BunkerMockData.roomies.map(HousemateData.fromRoomie).toList(growable: false);

  static List<ChoreData> chores({
    VoidCallback? onSkip,
    VoidCallback? onComplete,
    void Function(String skipId)? onSkipRequest,
  }) {
    return BunkerMockData.activeChores
        .map(
          (item) => ChoreData.fromItem(
            item,
            onComplete: onComplete,
            onSkip: onSkip,
            onSkipRequest: item.skipRequestId != null && onSkipRequest != null
                ? () => onSkipRequest(item.skipRequestId!)
                : null,
          ),
        )
        .toList(growable: false);
  }

  static String get houseDebtAmount =>
      BunkerMockData.formatCurrency(BunkerMockData.unpaidDebtTotal);

  static int get activeBylaws => BunkerMockData.activeBylawsCount;

  static bool get hasUnpaidDebt => BunkerMockData.unpaidDebtTotal > 0;
}
