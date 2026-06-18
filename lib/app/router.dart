import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

import '../core/widgets/brutal_container.dart';
import '../core/widgets/mobile_layout_shell.dart';
import '../features/chores/presentation/screens/chores_screen.dart';
import '../features/dashboard/data/mock_dashboard_data.dart';
import '../features/dashboard/presentation/screens/house_dashboard_screen.dart';
import '../features/dashboard/presentation/widgets/dashboard_header.dart';
import '../features/dashboard/presentation/widgets/neo_bottom_nav.dart';
import '../features/ledger/presentation/screens/ledger_screen.dart';
import '../features/rules/presentation/screens/rules_screen.dart';
import '../features/settings/presentation/screens/settings_screen.dart';
import 'theme/app_colors.dart';
import 'theme/app_spacing.dart';
import 'theme/app_text_styles.dart';

final _rootNavigatorKey = GlobalKey<NavigatorState>();

GoRouter createAppRouter() {
  return GoRouter(
    navigatorKey: _rootNavigatorKey,
    initialLocation: '/',
    routes: [
      ShellRoute(
        builder: (context, state, child) => MainShell(
          location: state.uri.path,
          child: child,
        ),
        routes: [
          GoRoute(
            path: '/',
            pageBuilder: (context, state) => const NoTransitionPage(
              child: HouseDashboardScreen(),
            ),
          ),
          GoRoute(
            path: '/chores',
            pageBuilder: (context, state) => const NoTransitionPage(
              child: ChoresScreen(),
            ),
          ),
          GoRoute(
            path: '/ledger',
            pageBuilder: (context, state) => const NoTransitionPage(
              child: LedgerScreen(),
            ),
          ),
          GoRoute(
            path: '/rules',
            pageBuilder: (context, state) => const NoTransitionPage(
              child: RulesScreen(),
            ),
          ),
          GoRoute(
            path: '/settings',
            pageBuilder: (context, state) => const NoTransitionPage(
              child: SettingsScreen(),
            ),
          ),
        ],
      ),
    ],
  );
}

class MainShell extends StatelessWidget {
  const MainShell({
    super.key,
    required this.location,
    required this.child,
  });

  final String location;
  final Widget child;

  @override
  Widget build(BuildContext context) {
    final activeTab = bunkerTabFromPath(location);
    final currentUser = MockDashboardData.currentUser;

    return Scaffold(
      backgroundColor: AppColors.paper,
      body: MobileLayoutShell(
        child: SafeArea(
          bottom: false,
          child: Column(
            children: [
              DashboardHeader(
                householdName: MockDashboardData.householdName,
                userName: currentUser.name,
                points: currentUser.points,
              ),
              Expanded(
                child: Stack(
                  clipBehavior: Clip.none,
                  children: [
                    Padding(
                      padding: const EdgeInsets.only(bottom: NeoBottomNav.barHeight),
                      child: child,
                    ),
                    Positioned(
                      right: AppSpacing.marginMobile,
                      bottom: NeoBottomNav.barHeight + AppSpacing.gutter,
                      child: NeoFab(
                        onTap: () => context.go('/chores'),
                      ),
                    ),
                    Align(
                      alignment: Alignment.bottomCenter,
                      child: NeoBottomNav(activeTab: activeTab),
                    ),
                  ],
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

void showAddChoreDialog(BuildContext context) {
  showDialog<void>(
    context: context,
    builder: (dialogContext) => Dialog(
      backgroundColor: Colors.transparent,
      insetPadding: const EdgeInsets.all(AppSpacing.gutter),
      child: MobileLayoutShell(
        child: BrutalContainer(
          backgroundColor: AppColors.paper,
          padding: const EdgeInsets.all(AppSpacing.gutter),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              Text('PROPOSE NEW CHORE', style: AppTextStyles.headlineMd),
              const SizedBox(height: AppSpacing.base),
              Text(
                'Use the Chores tab to propose a new household duty.',
                style: AppTextStyles.bodyMd.copyWith(color: AppColors.secondary),
              ),
              const SizedBox(height: AppSpacing.gutter),
              TextButton(
                onPressed: () {
                  Navigator.of(dialogContext).pop();
                  context.go('/chores');
                },
                child: Text('GO TO CHORES', style: AppTextStyles.labelBold),
              ),
            ],
          ),
        ),
      ),
    ),
  );
}
