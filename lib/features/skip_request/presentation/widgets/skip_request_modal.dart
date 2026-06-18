import 'dart:ui' show ImageFilter;

import 'package:flutter/material.dart';

import '../../../../app/theme/app_colors.dart';
import '../../../../app/theme/app_spacing.dart';
import '../../../../app/theme/app_text_styles.dart';
import '../../../../core/widgets/brutal_container.dart';
import '../../../../core/widgets/brutal_decoration.dart';
import '../../../../core/widgets/mobile_layout_shell.dart';
import '../../../../core/widgets/primary_brutal_button.dart';
import '../../../dashboard/data/mock_dashboard_data.dart';
import '../../data/mock_skip_request_data.dart';
import 'consensus_housemate_card.dart';

Future<void> showSkipRequestModal(
  BuildContext context, {
  SkipRequestData? data,
  VoidCallback? onApprove,
  VoidCallback? onDeny,
}) {
  final request = data ?? MockSkipRequestData.cleanBathroomRequest;

  return showGeneralDialog<void>(
    context: context,
    barrierDismissible: true,
    barrierLabel: 'Skip Request',
    barrierColor: AppColors.ink.withValues(alpha: 0.4),
    pageBuilder: (context, animation, secondaryAnimation) {
      return SkipRequestModal(
        data: request,
        onClose: () => Navigator.of(context).pop(),
        onApprove: () {
          Navigator.of(context).pop();
          onApprove?.call();
        },
        onDeny: () {
          Navigator.of(context).pop();
          onDeny?.call();
        },
      );
    },
    transitionBuilder: (context, animation, secondaryAnimation, child) {
      return FadeTransition(
        opacity: CurvedAnimation(parent: animation, curve: Curves.easeOut),
        child: child,
      );
    },
  );
}

class SkipRequestModal extends StatelessWidget {
  const SkipRequestModal({
    super.key,
    required this.data,
    this.onClose,
    this.onApprove,
    this.onDeny,
  });

  final SkipRequestData data;
  final VoidCallback? onClose;
  final VoidCallback? onApprove;
  final VoidCallback? onDeny;

  @override
  Widget build(BuildContext context) {
    return Material(
      color: Colors.transparent,
      child: Stack(
        children: [
          BackdropFilter(
            filter: ImageFilter.blur(sigmaX: 4, sigmaY: 4),
            child: const SizedBox.expand(),
          ),
          Center(
            child: MobileLayoutShell(
              maxWidth: 400,
              child: SingleChildScrollView(
                padding: const EdgeInsets.all(AppSpacing.gutter),
                child: BrutalContainer(
                  backgroundColor: AppColors.paper,
                  shadowSize: BrutalShadowSize.lg,
                  padding: EdgeInsets.zero,
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.stretch,
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      _ModalHeader(
                        choreTitle: data.choreTitle,
                        skipCost: data.skipCost,
                        onClose: onClose,
                      ),
                      _ConsensusSection(votes: data.votes),
                      _ModalActions(
                        skipCost: data.skipCost,
                        approveReward: data.approveReward,
                        onApprove: onApprove,
                        onDeny: onDeny,
                      ),
                    ],
                  ),
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }
}

class _ModalHeader extends StatelessWidget {
  const _ModalHeader({
    required this.choreTitle,
    required this.skipCost,
    this.onClose,
  });

  final String choreTitle;
  final int skipCost;
  final VoidCallback? onClose;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(AppSpacing.gutter),
      decoration: const BoxDecoration(
        color: AppColors.pureWhite,
        border: Border(
          bottom: BorderSide(color: AppColors.ink, width: AppSpacing.borderWidth),
        ),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Expanded(
                child: Text(
                  'Skip Request: $choreTitle'.toUpperCase(),
                  style: AppTextStyles.headlineLg,
                ),
              ),
              BrutalCloseButton(onTap: onClose),
            ],
          ),
          const SizedBox(height: AppSpacing.base),
          RichText(
            text: TextSpan(
              style: AppTextStyles.headlineMd.copyWith(color: AppColors.secondary),
              children: [
                TextSpan(text: 'Cost: $skipCost Points. '.toUpperCase()),
                TextSpan(
                  text: 'Awaiting housemate consensus.'.toUpperCase(),
                  style: AppTextStyles.headlineMd.copyWith(color: AppColors.ink),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _ConsensusSection extends StatelessWidget {
  const _ConsensusSection({required this.votes});

  final List<ConsensusVote> votes;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(AppSpacing.gutter),
      color: AppColors.pureWhite.withValues(alpha: 0.5),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text('CURRENT CONSENSUS', style: AppTextStyles.labelBold),
          const SizedBox(height: AppSpacing.gutter),
          LayoutBuilder(
            builder: (context, constraints) {
              final isWide = constraints.maxWidth >= 320;
              if (isWide) {
                return Row(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    for (var i = 0; i < votes.length; i++) ...[
                      if (i > 0) const SizedBox(width: AppSpacing.base),
                      Expanded(child: ConsensusHousemateCard(vote: votes[i])),
                    ],
                  ],
                );
              }
              return Column(
                children: [
                  for (var i = 0; i < votes.length; i++) ...[
                    if (i > 0) const SizedBox(height: AppSpacing.gutter),
                    ConsensusHousemateCard(vote: votes[i]),
                  ],
                ],
              );
            },
          ),
        ],
      ),
    );
  }
}

class _ModalActions extends StatelessWidget {
  const _ModalActions({
    required this.skipCost,
    required this.approveReward,
    this.onApprove,
    this.onDeny,
  });

  final int skipCost;
  final int approveReward;
  final VoidCallback? onApprove;
  final VoidCallback? onDeny;

  @override
  Widget build(BuildContext context) {
    final payer = MockDashboardData.currentUser.name;
    return Container(
      padding: const EdgeInsets.all(AppSpacing.gutter),
      decoration: const BoxDecoration(
        color: AppColors.paper,
        border: Border(
          top: BorderSide(color: AppColors.ink, width: AppSpacing.borderWidth),
        ),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          StackedPrimaryBrutalButton(
            title: 'Approve & Share Point Tax',
            subtitle:
                'Take +$approveReward PTS ($payer transfers $skipCost PTS to roommates)',
            onTap: onApprove,
          ),
          const SizedBox(height: AppSpacing.gutter),
          IconSecondaryBrutalButton(
            label: 'Deny & Force Completion',
            icon: Icons.gavel,
            onTap: onDeny,
          ),
        ],
      ),
    );
  }
}

class BrutalCloseButton extends StatelessWidget {
  const BrutalCloseButton({super.key, this.onTap});

  final VoidCallback? onTap;

  @override
  Widget build(BuildContext context) {
    return BrutalPressable(
      onTap: onTap,
      width: 40,
      height: 40,
      showShadow: false,
      hoverBackgroundColor: AppColors.errorContainer,
      pressedBackgroundColor: AppColors.errorContainer,
      padding: EdgeInsets.zero,
      child: const Icon(Icons.close, color: AppColors.ink, size: 22),
    );
  }
}
