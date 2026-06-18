import 'package:flutter/material.dart';

import '../../../data/bunker_mock_data.dart';

enum ConsensusStatus { approved, pending, denied }

class ConsensusVote {
  const ConsensusVote({
    required this.name,
    required this.imagePath,
    required this.status,
    this.avatarBackgroundColor,
    this.isCurrentUser = false,
  });

  final String name;
  final String imagePath;
  final ConsensusStatus status;
  final Color? avatarBackgroundColor;
  final bool isCurrentUser;
}

class SkipRequestData {
  const SkipRequestData({
    required this.choreTitle,
    required this.skipCost,
    required this.approveReward,
    required this.votes,
  });

  final String choreTitle;
  final int skipCost;
  final int approveReward;
  final List<ConsensusVote> votes;
}

abstract final class MockSkipRequestData {
  static SkipRequestData fromBunkerSkip(BunkerSkipRequest skip) {
    final split = BunkerMockData.skipSplitReward(skip.cost);
    return SkipRequestData(
      choreTitle: skip.choreTitle,
      skipCost: skip.cost,
      approveReward: split,
      votes: BunkerMockData.roomies.map((roomie) {
        final status = skip.consensus[roomie.id] ?? BunkerConsensusStatus.pending;
        return ConsensusVote(
          name: roomie.name,
          imagePath: roomie.avatarAsset,
          status: _mapStatus(status),
          avatarBackgroundColor: _bgForStatus(status),
          isCurrentUser: roomie.isCurrentUser,
        );
      }).toList(growable: false),
    );
  }

  static SkipRequestData get cleanBathroomRequest {
    final skip = BunkerMockData.skipById('skip-1');
    if (skip == null) {
      return const SkipRequestData(
        choreTitle: 'CLEAN THE BATHROOM',
        skipCost: 500,
        approveReward: 166,
        votes: [],
      );
    }
    return fromBunkerSkip(skip);
  }

  static ConsensusStatus _mapStatus(BunkerConsensusStatus status) {
    return switch (status) {
      BunkerConsensusStatus.approved => ConsensusStatus.approved,
      BunkerConsensusStatus.pending => ConsensusStatus.pending,
      BunkerConsensusStatus.denied => ConsensusStatus.denied,
    };
  }

  static Color? _bgForStatus(BunkerConsensusStatus status) {
    return switch (status) {
      BunkerConsensusStatus.approved => const Color(0xFFC0EAEB),
      BunkerConsensusStatus.pending => const Color(0xFFE2E2E2),
      BunkerConsensusStatus.denied => const Color(0xFFFFDAD6),
    };
  }
}
