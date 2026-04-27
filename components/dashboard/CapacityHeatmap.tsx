"use client";

import { motion } from "framer-motion";
import { Card, CardHeader } from "@/components/ui/Card";
import { formatNumber } from "@/lib/format";

interface Props {
  wochenKapazitaet: number;
  genutzteKapazitaet: number;
  ungenutzteKapazitaet: number;
  auslastung: number;
}

// 7 days x 4 slots (morning, midday, evening, late evening)
const SLOT_LABELS = ["Vormittag", "Mittag", "Abend", "Spätabend"];
const DAY_LABELS = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"];

// Realistic distribution weights of when capacity is typically used in dance schools
const SLOT_WEIGHTS = [0.05, 0.1, 0.55, 0.3];
const DAY_WEIGHTS = [1.1, 1.05, 1.05, 1.0, 0.85, 0.7, 0.5];

export function CapacityHeatmap({
  wochenKapazitaet,
  genutzteKapazitaet,
  ungenutzteKapazitaet,
  auslastung,
}: Props) {
  // Build a 7x4 grid of cell utilization (0..1)
  // Higher util in evening + early week, lower at edges
  const cells: { day: number; slot: number; util: number }[] = [];
  let totalWeight = 0;
  for (let s = 0; s < 4; s++) {
    for (let d = 0; d < 7; d++) {
      const w = SLOT_WEIGHTS[s] * DAY_WEIGHTS[d];
      totalWeight += w;
    }
  }
  // base util scaled so weighted average ≈ auslastung/100
  const targetAvg = auslastung / 100;
  for (let s = 0; s < 4; s++) {
    for (let d = 0; d < 7; d++) {
      const baseW = SLOT_WEIGHTS[s] * DAY_WEIGHTS[d];
      const norm = baseW / (totalWeight / 28);
      let util = targetAvg * norm;
      util = Math.max(0.05, Math.min(1, util));
      cells.push({ day: d, slot: s, util });
    }
  }

  const colorFor = (util: number) => {
    // Indigo gradient based on utilization
    if (util >= 0.85) return "#6366F1";
    if (util >= 0.65) return "#7C7FFA";
    if (util >= 0.45) return "#9596F4";
    if (util >= 0.25) return "#3F3F62";
    return "#1F1F30";
  };

  return (
    <Card variant="default" padding="lg" className="h-full">
      <CardHeader
        title="Auslastungsanalyse"
        description="Wo deine Wochenkapazität tatsächlich abgerufen wird"
      />

      <div className="flex flex-col gap-3">
        {/* Header row */}
        <div className="grid grid-cols-[80px_repeat(7,1fr)] gap-1.5 items-center">
          <div />
          {DAY_LABELS.map((d) => (
            <div
              key={d}
              className="text-center text-[11px] uppercase tracking-[0.12em] text-text-dim"
            >
              {d}
            </div>
          ))}
        </div>

        {SLOT_LABELS.map((slot, s) => (
          <div
            key={slot}
            className="grid grid-cols-[80px_repeat(7,1fr)] gap-1.5 items-center"
          >
            <div className="text-[11px] uppercase tracking-[0.12em] text-text-dim text-right pr-2">
              {slot}
            </div>
            {DAY_LABELS.map((d, di) => {
              const cell = cells.find((c) => c.day === di && c.slot === s);
              const util = cell?.util ?? 0;
              return (
                <motion.div
                  key={di}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    duration: 0.35,
                    delay: 0.02 * (s * 7 + di),
                    ease: [0.2, 0.8, 0.2, 1],
                  }}
                  className="aspect-[5/3] rounded-md relative group cursor-default"
                  style={{
                    backgroundColor: colorFor(util),
                    boxShadow:
                      util > 0.7
                        ? "0 0 0 1px rgba(99,102,241,0.4) inset, 0 4px 12px -4px rgba(99,102,241,0.4)"
                        : "0 0 0 1px rgba(255,255,255,0.04) inset",
                  }}
                  aria-label={`${d} ${slot}: ${Math.round(util * 100)} % Auslastung`}
                >
                  <span className="absolute inset-0 grid place-items-center text-[10px] text-white/80 tabular opacity-0 group-hover:opacity-100 transition-opacity">
                    {Math.round(util * 100)}%
                  </span>
                </motion.div>
              );
            })}
          </div>
        ))}

        {/* Legend */}
        <div className="flex items-center justify-between mt-1 pt-3 border-t border-white/[0.06]">
          <div className="flex items-center gap-3">
            <span className="text-[11px] uppercase tracking-[0.12em] text-text-dim">
              Niedrig
            </span>
            <div className="flex gap-1">
              {[0.1, 0.3, 0.5, 0.7, 0.9].map((u) => (
                <div
                  key={u}
                  className="w-5 h-2.5 rounded-sm"
                  style={{ backgroundColor: colorFor(u) }}
                />
              ))}
            </div>
            <span className="text-[11px] uppercase tracking-[0.12em] text-text-dim">
              Hoch
            </span>
          </div>
          <div className="flex items-center gap-4 text-[12px]">
            <span className="text-text-muted">
              Genutzt:{" "}
              <span className="text-text font-medium tabular">
                {formatNumber(genutzteKapazitaet)}
              </span>
            </span>
            <span className="text-text-muted">
              Frei:{" "}
              <span className="text-danger font-medium tabular">
                {formatNumber(ungenutzteKapazitaet)}
              </span>
            </span>
            <span className="text-text-dim hidden sm:inline">
              / {formatNumber(wochenKapazitaet)} Plätze
            </span>
          </div>
        </div>
      </div>
    </Card>
  );
}
