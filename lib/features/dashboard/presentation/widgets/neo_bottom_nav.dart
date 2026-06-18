import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

import '../../../../app/theme/app_colors.dart';
import '../../../../app/theme/app_spacing.dart';
import '../../../../app/theme/app_text_styles.dart';
import '../../../../core/widgets/brutal_container.dart';
import '../../../../core/widgets/brutal_decoration.dart';

enum BunkerTab { dashboard, chores, ledger, rules, settings }

BunkerTab bunkerTabFromPath(String path) {
  if (path.startsWith('/chores')) return BunkerTab.chores;
  if (path.startsWith('/ledger')) return BunkerTab.ledger;
  if (path.startsWith('/rules')) return BunkerTab.rules;
  if (path.startsWith('/settings')) return BunkerTab.settings;
  return BunkerTab.dashboard;
}

String pathFromBunkerTab(BunkerTab tab) {
  return switch (tab) {
    BunkerTab.dashboard => '/',
    BunkerTab.chores => '/chores',
    BunkerTab.ledger => '/ledger',
    BunkerTab.rules => '/rules',
    BunkerTab.settings => '/settings',
  };
}

class NeoBottomNav extends StatelessWidget {
  const NeoBottomNav({
    super.key,
    required this.activeTab,
    this.onTabSelected,
  });

  final BunkerTab activeTab;
  final ValueChanged<BunkerTab>? onTabSelected;

  static const barHeight = 80.0;

  @override
  Widget build(BuildContext context) {
    return Container(
      width: double.infinity,
      decoration: const BoxDecoration(
        color: AppColors.paper,
        border: Border(
          top: BorderSide(color: AppColors.ink, width: AppSpacing.borderWidth),
        ),
      ),
      child: SafeArea(
        top: false,
        child: SizedBox(
          height: barHeight,
          child: Row(
            children: [
              Expanded(
                child: _NavItem(
                  icon: activeTab == BunkerTab.dashboard
                      ? Icons.dashboard
                      : Icons.dashboard_outlined,
                  label: 'DASHBOARD',
                  selected: activeTab == BunkerTab.dashboard,
                  onTap: () => _select(context, BunkerTab.dashboard),
                ),
              ),
              Expanded(
                child: _NavItem(
                  icon: activeTab == BunkerTab.chores
                      ? Icons.checklist
                      : Icons.checklist_outlined,
                  label: 'CHORES',
                  selected: activeTab == BunkerTab.chores,
                  onTap: () => _select(context, BunkerTab.chores),
                ),
              ),
              Expanded(
                child: _NavItem(
                  icon: activeTab == BunkerTab.ledger
                      ? Icons.payments
                      : Icons.payments_outlined,
                  label: 'WALLETS',
                  selected: activeTab == BunkerTab.ledger,
                  onTap: () => _select(context, BunkerTab.ledger),
                ),
              ),
              Expanded(
                child: _NavItem(
                  icon: activeTab == BunkerTab.rules
                      ? Icons.gavel
                      : Icons.gavel_outlined,
                  label: 'RULES',
                  selected: activeTab == BunkerTab.rules,
                  onTap: () => _select(context, BunkerTab.rules),
                ),
              ),
              Expanded(
                child: _NavItem(
                  icon: activeTab == BunkerTab.settings
                      ? Icons.settings
                      : Icons.settings_outlined,
                  label: 'SETTINGS',
                  selected: activeTab == BunkerTab.settings,
                  onTap: () => _select(context, BunkerTab.settings),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }

  void _select(BuildContext context, BunkerTab tab) {
    if (onTabSelected != null) {
      onTabSelected!(tab);
    } else {
      context.go(pathFromBunkerTab(tab));
    }
  }
}

class _NavItem extends StatelessWidget {
  const _NavItem({
    required this.icon,
    required this.label,
    required this.selected,
    this.onTap,
  });

  final IconData icon;
  final String label;
  final bool selected;
  final VoidCallback? onTap;

  @override
  Widget build(BuildContext context) {
    final color = selected ? AppColors.ink : AppColors.secondary;

    return GestureDetector(
      onTap: onTap,
      child: AnimatedContainer(
        duration: const Duration(milliseconds: 150),
        padding: const EdgeInsets.symmetric(horizontal: 2, vertical: 4),
        decoration: selected
            ? BoxDecoration(
                color: AppColors.electricYellow,
                border: Border.all(color: AppColors.ink, width: 2),
                borderRadius: BorderRadius.circular(8),
                boxShadow: BrutalDecoration.shadow(),
              )
            : null,
        child: Column(
          mainAxisSize: MainAxisSize.min,
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Icon(icon, color: color, size: 18),
            const SizedBox(height: 2),
            FittedBox(
              fit: BoxFit.scaleDown,
              child: Text(
                label,
                style: AppTextStyles.labelXs.copyWith(
                  color: color,
                  fontSize: 8,
                  letterSpacing: 0.3,
                ),
                maxLines: 1,
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class NeoFab extends StatelessWidget {
  const NeoFab({super.key, this.onTap});

  final VoidCallback? onTap;

  @override
  Widget build(BuildContext context) {
    return BrutalPressable(
      onTap: onTap,
      width: 56,
      height: 56,
      backgroundColor: AppColors.electricYellow,
      shadowSize: BrutalShadowSize.sm,
      borderRadius: BorderRadius.circular(999),
      child: const Icon(Icons.add, size: 28, color: AppColors.ink),
    );
  }
}
