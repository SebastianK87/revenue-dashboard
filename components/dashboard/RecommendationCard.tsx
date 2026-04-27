"use client";

import { motion } from "framer-motion";
import {
  Clock,
  Layers,
  PieChart,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import { CountUp } from "@/components/ui/CountUp";
import { formatEur } from "@/lib/format";
import type { Recommendation, RecommendationCategory } from "@/types";

const CATEGORY_META: Record<
  RecommendationCategory,
  { label: string; color: string; bg: string; Icon: typeof TrendingUp }
> = {
  pricing: {
    label: "Pricing",
    color: "text-[#A78BFA]",
    bg: "bg-[#8B5CF6]/12 border-[#8B5CF6]/30",
    Icon: TrendingUp,
  },
  capacity: {
    label: "Kapazität",
    color: "text-[#F59E0B]",
    bg: "bg-[#F59E0B]/12 border-[#F59E0B]/30",
    Icon: Layers,
  },
  conversion: {
    label: "Conversion",
    color: "text-[#10B981]",
    bg: "bg-[#10B981]/12 border-[#10B981]/30",
    Icon: Zap,
  },
  upsell: {
    label: "Upsell",
    color: "text-[#818CF8]",
    bg: "bg-[#6366F1]/12 border-[#6366F1]/30",
    Icon: PieChart,
  },
  segmentation: {
    label: "Segmentierung",
    color: "text-[#FBBF24]",
    bg: "bg-[#FBBF24]/12 border-[#FBBF24]/30",
    Icon: Users,
  },
};

const DIFFICULTY_LABEL: Record<Recommendation["difficulty"], string> = {
  easy: "Einfach",
  medium: "Mittel",
  hard: "Anspruchsvoll",
};
const DIFFICULTY_COLOR: Record<Recommendation["difficulty"], string> = {
  easy: "bg-success/10 text-success border-success/30",
  medium: "bg-warning/10 text-warning border-warning/30",
  hard: "bg-danger/10 text-danger border-danger/30",
};

export function RecommendationCard({
  rec,
  rank,
  delay = 0,
}: {
  rec: Recommendation;
  rank: number;
  delay?: number;
}) {
  const meta = CATEGORY_META[rec.category];
  const Icon = meta.Icon;

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay, ease: [0.2, 0.8, 0.2, 1] }}
      className="group rounded-2xl bg-[#111114] border border-white/[0.06] p-6 flex flex-col h-full transition-all duration-200 hover:-translate-y-[2px] hover:border-white/[0.16] hover:shadow-[0_24px_48px_-20px_rgba(0,0,0,0.7)] print-card"
    >
      <div className="flex items-center justify-between mb-4">
        <div
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] font-semibold uppercase tracking-[0.10em] ${meta.bg} ${meta.color}`}
        >
          <Icon className="w-3 h-3" />
          {meta.label}
        </div>
        <span className="text-[11px] tabular text-text-dim font-mono">
          #{rank.toString().padStart(2, "0")}
        </span>
      </div>

      <h4 className="text-[18px] font-semibold tracking-[-0.01em] text-text mb-2 leading-snug">
        {rec.title}
      </h4>
      <p className="text-[13px] text-text-muted leading-relaxed mb-5 flex-1">
        {rec.description}
      </p>

      <div className="flex items-baseline gap-1.5 mb-4">
        <span className="text-success text-[16px] font-semibold tabular leading-none">
          +
        </span>
        <CountUp
          end={rec.impactEur}
          format={formatEur}
          duration={1300}
          className="text-success text-[28px] sm:text-[32px] font-semibold tracking-[-0.02em] tabular leading-none"
        />
        <span className="text-text-dim text-[13px] ml-1">/ Jahr</span>
      </div>

      <div className="flex items-center gap-2 flex-wrap pt-4 border-t border-white/[0.06]">
        <span
          className={`inline-flex items-center px-2.5 py-1 rounded-full border text-[11px] font-medium ${DIFFICULTY_COLOR[rec.difficulty]}`}
        >
          {DIFFICULTY_LABEL[rec.difficulty]}
        </span>
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-[11px] text-text-muted">
          <Clock className="w-3 h-3" />
          {rec.timeframe}
        </span>
      </div>
    </motion.article>
  );
}
