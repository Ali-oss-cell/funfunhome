import 'package:flutter/material.dart';

import '../../app/theme/app_colors.dart';
import '../../app/theme/app_spacing.dart';
import 'brutal_decoration.dart';

class BrutalContainer extends StatelessWidget {
  const BrutalContainer({
    super.key,
    required this.child,
    this.backgroundColor = AppColors.pureWhite,
    this.shadowSize = BrutalShadowSize.sm,
    this.padding,
    this.border,
    this.borderRadius,
    this.width,
    this.height,
  });

  final Widget child;
  final Color backgroundColor;
  final BrutalShadowSize shadowSize;
  final EdgeInsetsGeometry? padding;
  final Border? border;
  final BorderRadius? borderRadius;
  final double? width;
  final double? height;

  @override
  Widget build(BuildContext context) {
    return Container(
      width: width,
      height: height,
      padding: padding,
      decoration: BrutalDecoration.box(
        backgroundColor: backgroundColor,
        shadowSize: shadowSize,
        border: border,
        borderRadius: borderRadius,
      ),
      child: child,
    );
  }
}

class BrutalPressable extends StatefulWidget {
  const BrutalPressable({
    super.key,
    required this.child,
    required this.onTap,
    this.backgroundColor = AppColors.pureWhite,
    this.pressedBackgroundColor,
    this.hoverBackgroundColor,
    this.shadowSize = BrutalShadowSize.sm,
    this.pressOffsetOverride,
    this.padding,
    this.border,
    this.borderRadius,
    this.width,
    this.height,
    this.showShadow = true,
  });

  final Widget child;
  final VoidCallback? onTap;
  final Color backgroundColor;
  final Color? pressedBackgroundColor;
  final Color? hoverBackgroundColor;
  final BrutalShadowSize shadowSize;
  final double? pressOffsetOverride;
  final EdgeInsetsGeometry? padding;
  final Border? border;
  final BorderRadius? borderRadius;
  final double? width;
  final double? height;
  final bool showShadow;

  @override
  State<BrutalPressable> createState() => _BrutalPressableState();
}

class _BrutalPressableState extends State<BrutalPressable> {
  bool _pressed = false;
  bool _hovered = false;

  double get _pressOffset {
    if (widget.pressOffsetOverride != null) return widget.pressOffsetOverride!;
    return widget.shadowSize == BrutalShadowSize.lg
        ? AppSpacing.shadowOffsetLg
        : AppSpacing.shadowOffset;
  }

  Color get _backgroundColor {
    if (_pressed && widget.pressedBackgroundColor != null) {
      return widget.pressedBackgroundColor!;
    }
    if (_hovered && widget.hoverBackgroundColor != null) {
      return widget.hoverBackgroundColor!;
    }
    return widget.backgroundColor;
  }

  @override
  Widget build(BuildContext context) {
    final hasShadow = widget.showShadow && !_pressed;

    return MouseRegion(
      onEnter: widget.hoverBackgroundColor == null
          ? null
          : (_) => setState(() => _hovered = true),
      onExit: widget.hoverBackgroundColor == null
          ? null
          : (_) => setState(() => _hovered = false),
      child: GestureDetector(
        onTapDown: widget.onTap == null ? null : (_) => setState(() => _pressed = true),
        onTapUp: widget.onTap == null
            ? null
            : (_) {
                setState(() => _pressed = false);
                widget.onTap?.call();
              },
        onTapCancel: widget.onTap == null ? null : () => setState(() => _pressed = false),
        child: AnimatedContainer(
          duration: const Duration(milliseconds: 80),
          width: widget.width,
          height: widget.height,
          padding: widget.padding,
          transform: _pressed ? Matrix4.translationValues(_pressOffset, _pressOffset, 0) : null,
          decoration: BoxDecoration(
            color: _backgroundColor,
            border: widget.border ?? BrutalDecoration.border,
            borderRadius: widget.borderRadius,
            boxShadow: hasShadow ? BrutalDecoration.shadow(widget.shadowSize) : null,
          ),
          child: widget.child,
        ),
      ),
    );
  }
}
