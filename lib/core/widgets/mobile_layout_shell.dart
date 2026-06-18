import 'package:flutter/material.dart';

import '../../app/theme/app_colors.dart';

/// Constrains dashboard content to a mobile-width column on wider screens.
class MobileLayoutShell extends StatelessWidget {
  const MobileLayoutShell({
    super.key,
    required this.child,
    this.maxWidth = 400,
  });

  final Widget child;
  final double maxWidth;

  @override
  Widget build(BuildContext context) {
    return ColoredBox(
      color: AppColors.paper,
      child: Center(
        child: ConstrainedBox(
          constraints: BoxConstraints(maxWidth: maxWidth),
          child: child,
        ),
      ),
    );
  }
}
