import 'package:flutter/material.dart';

/// Mock household data aligned with `the-bunker_-shared-home-dashboard/src/data.ts`.
abstract final class BunkerAssets {
  static const peepAlex = 'assets/images/peeps/alex.svg';
  static const peepJordan = 'assets/images/peeps/jordan.svg';
  static const peepCasey = 'assets/images/peeps/casey.svg';
  static const peepSam = 'assets/images/peeps/sam.svg';
}

class RoomieData {
  const RoomieData({
    required this.id,
    required this.name,
    required this.points,
    required this.avatarAsset,
    this.isCurrentUser = false,
  });

  final String id;
  final String name;
  final int points;
  final String avatarAsset;
  final bool isCurrentUser;

  String get pointsLabel {
    if (points >= 1000) {
      return '${(points / 1000).toStringAsFixed(1)}K PTS';
    }
    return '$points PTS';
  }
}

class ChoreItem {
  const ChoreItem({
    required this.id,
    required this.title,
    required this.dueText,
    required this.assignedToId,
    required this.reward,
    required this.icon,
    required this.category,
    this.isPriority = false,
    this.isCompleted = false,
    this.skipRequestId,
  });

  final String id;
  final String title;
  final String dueText;
  final String assignedToId;
  final int reward;
  final IconData icon;
  final String category;
  final bool isPriority;
  final bool isCompleted;
  final String? skipRequestId;
}

class LedgerBill {
  const LedgerBill({
    required this.id,
    required this.title,
    required this.amount,
    required this.payerId,
    required this.date,
    required this.isPaid,
  });

  final String id;
  final String title;
  final double amount;
  final String payerId;
  final String date;
  final bool isPaid;
}

class BylawItem {
  const BylawItem({
    required this.id,
    required this.title,
    required this.description,
    required this.votes,
    required this.addedById,
    required this.date,
    required this.isActive,
  });

  final String id;
  final String title;
  final String description;
  final int votes;
  final String addedById;
  final String date;
  final bool isActive;
}

enum BunkerConsensusStatus { approved, pending, denied }

class BunkerSkipRequest {
  const BunkerSkipRequest({
    required this.id,
    required this.choreId,
    required this.choreTitle,
    required this.cost,
    required this.consensus,
  });

  final String id;
  final String choreId;
  final String choreTitle;
  final int cost;
  final Map<String, BunkerConsensusStatus> consensus;
}

abstract final class BunkerMockData {
  static const householdName = 'THE BUNKER';

  static const roomies = <RoomieData>[
    RoomieData(
      id: 'roomie-alex',
      name: 'ALEX',
      points: 850,
      avatarAsset: BunkerAssets.peepAlex,
      isCurrentUser: true,
    ),
    RoomieData(
      id: 'roomie-jordan',
      name: 'JORDAN',
      points: 1200,
      avatarAsset: BunkerAssets.peepJordan,
    ),
    RoomieData(
      id: 'roomie-casey',
      name: 'CASEY',
      points: 420,
      avatarAsset: BunkerAssets.peepCasey,
    ),
    RoomieData(
      id: 'roomie-sam',
      name: 'SAM',
      points: 680,
      avatarAsset: BunkerAssets.peepSam,
    ),
  ];

  static const chores = <ChoreItem>[
    ChoreItem(
      id: 'chore-1',
      title: 'CLEAN THE BATHROOM',
      dueText: 'Due in 4h',
      assignedToId: 'roomie-alex',
      reward: 150,
      icon: Icons.schedule,
      category: 'Daily routine',
      isPriority: true,
      skipRequestId: 'skip-1',
    ),
    ChoreItem(
      id: 'chore-2',
      title: 'BUY GROCERIES',
      dueText: 'Weekly Run',
      assignedToId: 'roomie-jordan',
      reward: 200,
      icon: Icons.shopping_cart_outlined,
      category: 'Weekly Run',
    ),
    ChoreItem(
      id: 'chore-3',
      title: 'TAKE OUT RECYCLING',
      dueText: 'Due in 1d',
      assignedToId: 'roomie-casey',
      reward: 80,
      icon: Icons.delete_outline,
      category: 'Daily routine',
    ),
    ChoreItem(
      id: 'chore-4',
      title: 'MOP LIVING ROOM',
      dueText: 'Due in 3d',
      assignedToId: 'roomie-sam',
      reward: 180,
      icon: Icons.cleaning_services_outlined,
      category: 'Weekly Clean',
    ),
  ];

  static const skipRequests = <BunkerSkipRequest>[
    BunkerSkipRequest(
      id: 'skip-1',
      choreId: 'chore-1',
      choreTitle: 'CLEAN THE BATHROOM',
      cost: 500,
      consensus: {
        'roomie-alex': BunkerConsensusStatus.approved,
        'roomie-jordan': BunkerConsensusStatus.pending,
        'roomie-sam': BunkerConsensusStatus.denied,
      },
    ),
  ];

  static const ledger = <LedgerBill>[
    LedgerBill(
      id: 'bill-1',
      title: 'Internet Fiber connection',
      amount: 60,
      payerId: 'roomie-jordan',
      date: '2026-06-01',
      isPaid: false,
    ),
    LedgerBill(
      id: 'bill-2',
      title: 'Electricity & Gas bill (May)',
      amount: 880,
      payerId: 'roomie-alex',
      date: '2026-06-04',
      isPaid: false,
    ),
    LedgerBill(
      id: 'bill-3',
      title: 'Water utilities (Quarterly)',
      amount: 300,
      payerId: 'roomie-casey',
      date: '2026-06-05',
      isPaid: false,
    ),
    LedgerBill(
      id: 'bill-4',
      title: 'House Cleaning detergents',
      amount: 45,
      payerId: 'roomie-alex',
      date: '2026-05-28',
      isPaid: true,
    ),
  ];

  static const bylaws = <BylawItem>[
    BylawItem(
      id: 'rule-1',
      title: 'No loud music after 11:00 PM',
      description:
          'Keep bass levels low on weekdays and late nights to avoid neighbor complaints.',
      votes: 4,
      addedById: 'roomie-jordan',
      date: '2026-03-12',
      isActive: true,
    ),
    BylawItem(
      id: 'rule-2',
      title: 'Wash plates immediately after eating',
      description: 'Do not leave any dishes or pans in the kitchen sink overnight.',
      votes: 3,
      addedById: 'roomie-alex',
      date: '2026-04-01',
      isActive: true,
    ),
    BylawItem(
      id: 'rule-3',
      title: 'Visitor policy (Max 3 days)',
      description:
          'Guests can stay up to 3 consecutive days. Long stays require prior approval by all roomates.',
      votes: 4,
      addedById: 'roomie-casey',
      date: '2026-04-18',
      isActive: true,
    ),
    BylawItem(
      id: 'rule-4',
      title: 'Friday night house bonding party',
      description:
          'At least twice a month, do some drinks or board games to keep team chemistry high!',
      votes: 2,
      addedById: 'roomie-sam',
      date: '2026-05-02',
      isActive: true,
    ),
  ];

  static RoomieData? roomieById(String id) {
    for (final roomie in roomies) {
      if (roomie.id == id) return roomie;
    }
    return null;
  }

  static RoomieData get currentUser =>
      roomies.firstWhere((r) => r.isCurrentUser, orElse: () => roomies.first);

  static List<ChoreItem> get activeChores =>
      chores.where((c) => !c.isCompleted).toList(growable: false);

  static double get unpaidDebtTotal => ledger
      .where((bill) => !bill.isPaid)
      .fold(0.0, (sum, bill) => sum + bill.amount);

  static String formatCurrency(double amount) {
    final whole = amount.floor();
    final cents = ((amount - whole) * 100).round();
    final wholeStr = whole.toString().replaceAllMapped(
          RegExp(r'(\d{1,3})(?=(\d{3})+(?!\d))'),
          (match) => '${match[1]},',
        );
    return '\$$wholeStr.${cents.toString().padLeft(2, '0')}';
  }

  static int get activeBylawsCount =>
      bylaws.where((rule) => rule.isActive).length;

  static BunkerSkipRequest? skipById(String id) {
    for (final skip in skipRequests) {
      if (skip.id == id) return skip;
    }
    return null;
  }

  static int skipSplitReward(int cost) =>
      cost ~/ (roomies.length - 1).clamp(1, roomies.length);
}
