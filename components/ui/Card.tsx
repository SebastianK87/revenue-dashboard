"use client";

import type { HTMLAttributes, ReactNode } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  variant?: "default" | "glass" | "outline";
  padding?: "none" | "sm" | "md" | "lg";
  hover?: boolean;
}

const variants = {
  default:
    "bg-[#111114] border border-white/[0.06] shadow-[0_1px_0_rgba(255,255,255,0.04)_inset,0_8px_24px_-12px_rgba(0,0,0,0.6)]",
  glass:
    "bg-white/[0.03] border border-white/[0.08] backdrop-blur-xl",
  outline:
    "bg-transparent border border-white/[0.08]",
};

const paddings = {
  none: "p-0",
  sm: "p-4",
  md: "p-6",
  lg: "p-8",
};

export function Card({
  children,
  className = "",
  variant = "default",
  padding = "md",
  hover = false,
  ...rest
}: CardProps) {
  return (
    <div
      className={[
        "rounded-2xl transition-all duration-200",
        variants[variant],
        paddings[padding],
        hover
          ? "hover:border-white/[0.16] hover:-translate-y-[2px] hover:shadow-[0_24px_48px_-20px_rgba(0,0,0,0.7)]"
          : "",
        "print-card",
        className,
      ].join(" ")}
      {...rest}
    >
      {children}
    </div>
  );
}

export function CardHeader({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-4 mb-5">
      <div>
        <h3 className="text-[20px] font-semibold tracking-[-0.01em] text-text">
          {title}
        </h3>
        {description ? (
          <p className="mt-1 text-[13px] text-text-muted">{description}</p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
