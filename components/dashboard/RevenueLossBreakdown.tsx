"use client";

import {
  Bar,
  BarChart,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card, CardHeader } from "@/components/ui/Card";
import { formatEur } from "@/lib/format";
import type { RevenueLossItem } from "@/types";

const COLORS: Record<RevenueLossItem["key"], string> = {
  pricing: "#EF4444",
  auslastung: "#F97316",
  conversion: "#F59E0B",
  zusatz: "#8B5CF6",
  powerUser: "#6366F1",
};

interface Props {
  losses: RevenueLossItem[];
  total: number;
}

export function RevenueLossBreakdown({ losses, total }: Props) {
  const data = [...losses]
    .map((l) => ({
      ...l,
      percent: total > 0 ? Math.round((l.amount / total) * 100) : 0,
    }))
    .sort((a, b) => b.amount - a.amount);

  return (
    <Card variant="default" padding="lg" className="h-full">
      <CardHeader
        title="Schwachstellenanalyse"
        description="Wo dein Umsatz versickert — sortiert nach € Impact"
      />
      <div className="h-[280px] -ml-2">
        <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
          <BarChart
            data={data}
            layout="vertical"
            margin={{ top: 4, right: 60, left: 12, bottom: 0 }}
            barSize={28}
          >
            <XAxis
              type="number"
              hide
              domain={[0, "dataMax"]}
            />
            <YAxis
              type="category"
              dataKey="label"
              tickLine={false}
              axisLine={false}
              width={140}
              tick={{ fill: "#A1A1AA", fontSize: 12 }}
            />
            <Tooltip
              cursor={{ fill: "rgba(255,255,255,0.04)" }}
              content={({ active, payload }) => {
                if (!active || !payload?.length) return null;
                const p = payload[0].payload as (typeof data)[number];
                return (
                  <div className="rounded-lg bg-[#18181C] border border-white/10 px-3 py-2 shadow-xl">
                    <div className="text-[12px] text-text-muted">{p.label}</div>
                    <div className="text-[14px] text-text font-semibold tabular">
                      {formatEur(p.amount)}{" "}
                      <span className="text-text-dim text-[12px]">
                        ({p.percent} %)
                      </span>
                    </div>
                  </div>
                );
              }}
            />
            <Bar
              dataKey="amount"
              radius={[6, 6, 6, 6]}
              animationDuration={800}
              label={({ x, y, width, height, value }) => (
                <text
                  x={Number(x) + Number(width) + 8}
                  y={Number(y) + Number(height) / 2 + 4}
                  fill="#FAFAFA"
                  fontSize={12}
                  className="tabular"
                  fontWeight={600}
                >
                  {formatEur(Number(value))}
                </text>
              )}
            >
              {data.map((entry) => (
                <Cell key={entry.key} fill={COLORS[entry.key]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-3 pt-4 border-t border-white/[0.06] flex items-center justify-between">
        <span className="text-[13px] text-text-muted">Gesamtverlust</span>
        <span className="text-[18px] font-semibold tabular text-danger">
          −{formatEur(total)}
        </span>
      </div>
    </Card>
  );
}
