"use client";

import { forwardRef } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "danger";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  fullWidth?: boolean;
}

const base =
  "inline-flex items-center justify-center gap-2 font-medium rounded-[10px] " +
  "transition-all duration-150 ease-out focus-ring select-none " +
  "disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0";

const variants: Record<Variant, string> = {
  primary:
    "text-white bg-[linear-gradient(135deg,#6366F1_0%,#8B5CF6_100%)] " +
    "shadow-[0_8px_24px_-12px_rgba(99,102,241,0.6)] " +
    "hover:shadow-[0_12px_32px_-8px_rgba(99,102,241,0.7)] hover:-translate-y-px " +
    "active:translate-y-0",
  secondary:
    "text-text bg-white/[0.04] border border-white/[0.10] " +
    "hover:bg-white/[0.07] hover:border-white/[0.18]",
  ghost:
    "text-text-muted hover:text-text hover:bg-white/[0.04]",
  danger:
    "text-white bg-[#EF4444] hover:bg-[#F05858]",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-3 text-[13px]",
  md: "h-11 px-5 text-[14px]",
  lg: "h-13 px-7 text-[15px]",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      variant = "primary",
      size = "md",
      leftIcon,
      rightIcon,
      fullWidth,
      className = "",
      children,
      ...rest
    },
    ref,
  ) {
    return (
      <button
        ref={ref}
        className={[
          base,
          variants[variant],
          sizes[size],
          fullWidth ? "w-full" : "",
          className,
        ].join(" ")}
        {...rest}
      >
        {leftIcon ? <span className="shrink-0 -ml-1">{leftIcon}</span> : null}
        <span>{children}</span>
        {rightIcon ? <span className="shrink-0 -mr-1">{rightIcon}</span> : null}
      </button>
    );
  },
);
