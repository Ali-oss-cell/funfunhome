import 'package:flutter/material.dart';

import '../../../../app/theme/app_spacing.dart';
import '../../data/mock_dashboard_data.dart';
import 'stats_cards.dart';

/// House Debt + Rules layout matching reference `md:grid-cols-3` bento.
class StatsBentoSection extends StatelessWidget {
  const StatsBentoSection({
    super.key,
    this.debtAmount,
    this.activeBylaws,
    this.showPayAll,
    this.onPayAll,
    this.onLedgerTap,
    this.onRulesTap,
  });

  final String? debtAmount;
  final int? activeBylaws;
  final bool? showPayAll;
  final VoidCallback? onPayAll;
  final VoidCallback? onLedgerTap;
  final VoidCallback? onRulesTap;

  static const breakpoint = 360.0;

  @override
  Widget build(BuildContext context) {
    final debt = debtAmount ?? MockDashboardData.houseDebtAmount;
    final bylaws = activeBylaws ?? MockDashboardData.activeBylaws;
    final payAll = showPayAll ?? MockDashboardData.hasUnpaidDebt;

    return LayoutBuilder(
      builder: (context, constraints) {
        final sideBySide = constraints.maxWidth >= breakpoint;

        if (!sideBySide) {
          return Column(
            children: [
              HouseDebtCard(
                amount: debt,
                showPayAll: payAll,
                onPayAll: onPayAll,
                onLedgerTap: onLedgerTap,
              ),
              const SizedBox(height: AppSpacing.gutter),
              RulesCard(activeBylaws: bylaws, onTap: onRulesTap),
            ],
          );
        }

        return IntrinsicHeight(
          child: Row(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              Expanded(
                flex: 2,
                child: HouseDebtCard(
                  amount: debt,
                  showPayAll: payAll,
                  onPayAll: onPayAll,
                  onLedgerTap: onLedgerTap,
                ),
              ),
              const SizedBox(width: AppSpacing.gutter),
              Expanded(
                child: RulesCard(activeBylaws: bylaws, onTap: onRulesTap),
              ),
            ],
          ),
        );
      },
    );
  }
}
