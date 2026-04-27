"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { Card, CardHeader } from "@/components/ui/Card";
import { formatNumber } from "@/lib/format";
import type { SegmentationResult } from "@/types";

const COLORS = ["#6366F1", "#8B5CF6", "#A78BFA"];

export function SegmentationDonut({ data }: { data: SegmentationResult }) {
  const chartData = [
    { name: "Wenig-Nutzer", value: data.wenig.count, percent: data.wenig.percent },
    {
      name: "Durchschnitt",
      value: data.durchschnitt.count,
      percent: data.durchschnitt.percent,
    },
    { name: "Power User", value: data.power.count, percent: data.power.percent },
  ];
  const total = chartData.reduce((s, d) => s + d.value, 0);

  return (
    <Card variant="default" padding="lg" className="h-full">
      <CardHeader
        title="User-Segmentierung"
        description="So verteilt sich deine Mitgliederbasis auf typische Nutzungsmuster"
      />
      <div className="grid sm:grid-cols-[200px_1fr] gap-6 items-center">
        <div className="relative h-[200px] min-w-[180px]">
          <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
            <PieChart>
              <Pie
                data={chartData}
                dataKey="value"
                nameKey="name"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={2}
                stroke="none"
                animationDuration={900}
              >
                {chartData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i]} />
                ))}
              </Pie>
              <Tooltip
                content={({ active, payload }) => {
                  if (!active || !payload?.length) return null;
                  const p = payload[0].payload as (typeof chartData)[number];
                  return (
                    <div className="rounded-lg bg-[#18181C] border border-white/10 px-3 py-2 shadow-xl">
                      <div className="text-[12px] text-text-muted">{p.name}</div>
                      <div className="text-[14px] text-text font-semibold tabular">
                        {formatNumber(p.value)}
                        <span className="text-text-dim text-[12px] ml-1">
                          ({p.percent} %)
                        </span>
                      </div>
                    </div>
                  );
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 grid place-items-center pointer-events-none">
            <div className="text-center">
              <div className="text-[24px] font-semibold tabular text-text leading-none">
                {formatNumber(total)}
              </div>
              <div className="text-[11px] uppercase tracking-[0.12em] text-text-dim mt-1">
                Mitglieder
              </div>
            </div>
          </div>
        </div>

        <div>
          <ul className="flex flex-col gap-2 mb-5">
            {chartData.map((d, i) => (
              <li
                key={d.name}
                className="flex items-center justify-between text-[13px]"
              >
                <span className="flex items-center gap-2">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ background: COLORS[i] }}
                  />
                  <span className="text-text">{d.name}</span>
                </span>
                <span className="tabular text-text-muted">
                  {formatNumber(d.value)}{" "}
                  <span className="text-text-dim">({d.percent} %)</span>
                </span>
              </li>
            ))}
          </ul>

          <div className="rounded-xl bg-primary/[0.06] border border-primary/20 p-4 text-[13px] text-text-muted leading-relaxed">
            <span className="text-primary text-[11px] uppercase tracking-[0.14em] font-semibold block mb-1.5">
              Insight
            </span>
            {data.insight}
          </div>
        </div>
      </div>
    </Card>
  );
}
