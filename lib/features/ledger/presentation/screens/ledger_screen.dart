import 'package:flutter/material.dart';

import '../../../../app/theme/app_colors.dart';
import '../../../../app/theme/app_spacing.dart';
import '../../../../app/theme/app_text_styles.dart';
import '../../../../core/widgets/brutal_container.dart';
import '../../../../core/widgets/brutal_decoration.dart';
import '../../../../core/widgets/primary_brutal_button.dart';
import '../../../../data/bunker_mock_data.dart';

class LedgerScreen extends StatelessWidget {
  const LedgerScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final unpaidTotal = BunkerMockData.unpaidDebtTotal;
    final sharePerPerson = unpaidTotal / BunkerMockData.roomies.length;

    return ListView(
      padding: const EdgeInsets.fromLTRB(
        AppSpacing.marginMobile,
        AppSpacing.gutter,
        AppSpacing.marginMobile,
        AppSpacing.gutter * 2,
      ),
      children: [
        const _LedgerHeader(),
        const SizedBox(height: AppSpacing.gutter),
        Container(
          padding: const EdgeInsets.all(AppSpacing.gutter),
          decoration: BrutalDecoration.box(backgroundColor: AppColors.ink),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                'OUTSTANDING HOUSEHOLD BILLS',
                style: AppTextStyles.labelBold.copyWith(color: AppColors.electricYellow),
              ),
              const SizedBox(height: AppSpacing.base),
              Text(
                BunkerMockData.formatCurrency(unpaidTotal),
                style: AppTextStyles.displayLgMobile.copyWith(color: AppColors.pureWhite),
              ),
              const SizedBox(height: AppSpacing.base),
              Text(
                'Split equally: ${BunkerMockData.formatCurrency(sharePerPerson)} per housemate.',
                style: AppTextStyles.bodyMd.copyWith(
                  color: AppColors.pureWhite.withValues(alpha: 0.8),
                ),
              ),
              if (unpaidTotal > 0) ...[
                const SizedBox(height: AppSpacing.gutter),
                Align(
                  alignment: Alignment.centerRight,
                  child: SecondaryBrutalButton(
                    label: 'Settle All Bills',
                    onTap: () {},
                    showShadow: false,
                  ),
                ),
              ],
            ],
          ),
        ),
        const SizedBox(height: AppSpacing.gutter),
        ...BunkerMockData.ledger.map((bill) {
          final payer = BunkerMockData.roomieById(bill.payerId);
          return Padding(
            padding: const EdgeInsets.only(bottom: AppSpacing.gutter),
            child: BrutalContainer(
              padding: const EdgeInsets.all(AppSpacing.gutter),
              child: Row(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          bill.title.toUpperCase(),
                          style: AppTextStyles.headlineMdCompact,
                        ),
                        const SizedBox(height: AppSpacing.base / 2),
                        Text(
                          'Paid by ${payer?.name ?? 'UNKNOWN'} · ${bill.date}',
                          style: AppTextStyles.bodyMd.copyWith(color: AppColors.secondary),
                        ),
                      ],
                    ),
                  ),
                  Column(
                    crossAxisAlignment: CrossAxisAlignment.end,
                    children: [
                      Text(
                        BunkerMockData.formatCurrency(bill.amount),
                        style: AppTextStyles.headlineMd,
                      ),
                      const SizedBox(height: AppSpacing.base / 2),
                      Text(
                        bill.isPaid ? 'PAID' : 'UNPAID',
                        style: AppTextStyles.labelBold.copyWith(
                          color: bill.isPaid ? AppColors.approved : AppColors.error,
                          fontSize: 11,
                        ),
                      ),
                    ],
                  ),
                ],
              ),
            ),
          );
        }),
      ],
    );
  }
}

class _LedgerHeader extends StatelessWidget {
  const _LedgerHeader();

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text('HOUSE LEDGER', style: AppTextStyles.headlineLg),
        const SizedBox(height: AppSpacing.base / 2),
        Text(
          'Track shared house utilities, grocery bills, and split balances.',
          style: AppTextStyles.labelBold.copyWith(color: AppColors.secondary),
        ),
        const SizedBox(height: AppSpacing.gutter),
        Container(height: 3, color: AppColors.ink),
      ],
    );
  }
}
