"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { CountUp } from "@/components/ui/CountUp";
import { formatEur } from "@/lib/format";

type Tone = "neutral" | "danger" | "success" | "warning" | "yellow";

const toneText: Record<Tone, string> = {
  neutral: "text-text",
  danger: "text-danger",
  success: "text-success",
  warning: "text-warning",
  yellow: "text-[#FBBF24]",
};

const toneAccent: Record<Tone, string> = {
  neutral: "from-white/[0.10] to-white/[0.02]",
  danger: "from-[#EF4444]/30 to-transparent",
  success: "from-[#10B981]/30 to-transparent",
  warning: "from-[#F59E0B]/30 to-transparent",
  yellow: "from-[#FBBF24]/30 to-transparent",
};

interface KPICardProps {
  label: string;
  value: number;
  tone?: Tone;
  icon?: ReactNode;
  delay?: number;
  format?: (n: number) => string;
  suffix?: string;
  prefix?: string;
  hint?: string;
}

export function KPICard({
  label,
  value,
  tone = "neutral",
  icon,
  delay = 0,
  format = formatEur,
  suffix,
  prefix,
  hint,
}: KPICardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.4,
        delay,
        ease: [0.2, 0.8, 0.2, 1],
      }}
      className="relative rounded-2xl bg-[#111114] border border-white/[0.06] p-6 overflow-hidden group hover:border-white/[0.14] hover:-translate-y-px transition-all duration-200 print-card"
    >
      <div
        className={`absolute -top-12 -right-12 w-40 h-40 rounded-full bg-gradient-to-br ${toneAccent[tone]} blur-2xl opacity-70 pointer-events-none`}
        aria-hidden
      />
      <div className="relative">
        <div className="flex items-center justify-between mb-4">
          <span className="text-[11px] uppercase tracking-[0.14em] font-medium text-text-dim">
            {label}
          </span>
          {icon ? (
            <span className="w-8 h-8 rounded-lg bg-white/[0.04] grid place-items-center text-text-muted">
              {icon}
            </span>
          ) : null}
        </div>
        <div
          className={`text-[40px] sm:text-[44px] font-semibold tracking-[-0.03em] leading-none tabular ${toneText[tone]}`}
        >
          {prefix}
          <CountUp end={value} format={format} duration={1300} />
          {suffix ? (
            <span className="text-text-muted text-[20px] font-medium ml-1">
              {suffix}
            </span>
          ) : null}
        </div>
        {hint ? (
          <div className="mt-2 text-[12px] text-text-dim">{hint}</div>
        ) : null}
      </div>
    </motion.div>
  );
}
