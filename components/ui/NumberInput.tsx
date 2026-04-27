"use client";

import { Minus, Plus } from "lucide-react";
import { useId } from "react";

interface NumberInputProps {
  label?: string;
  hint?: string;
  value: number;
  onChange: (n: number) => void;
  min?: number;
  max?: number;
  step?: number;
  prefix?: string;
  suffix?: string;
  valid?: boolean;
}

export function NumberInput({
  label,
  hint,
  value,
  onChange,
  min = 0,
  max = Number.MAX_SAFE_INTEGER,
  step = 1,
  prefix,
  suffix,
  valid,
}: NumberInputProps) {
  const id = useId();
  const clamp = (n: number) => Math.min(max, Math.max(min, n));

  const dec = () => onChange(clamp(value - step));
  const inc = () => onChange(clamp(value + step));

  return (
    <div className="w-full">
      {label ? (
        <label
          htmlFor={id}
          className="block text-[13px] font-medium text-text-muted mb-2"
        >
          {label}
        </label>
      ) : null}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={dec}
          aria-label="Verringern"
          disabled={value <= min}
          className="h-12 w-12 rounded-xl bg-white/[0.03] border border-white/[0.08] text-text-muted flex items-center justify-center hover:bg-white/[0.07] hover:text-text disabled:opacity-40 disabled:cursor-not-allowed transition-all"
        >
          <Minus className="w-4 h-4" />
        </button>
        <div
          className={[
            "flex-1 flex items-center gap-2 h-12 px-4 rounded-xl",
            "bg-white/[0.03] border border-white/[0.08]",
            "focus-within:border-primary/60 focus-within:ring-2 focus-within:ring-primary/25",
            "transition-all duration-150",
          ].join(" ")}
        >
          {prefix ? (
            <span className="text-text-muted text-[15px] shrink-0 tabular">
              {prefix}
            </span>
          ) : null}
          <input
            id={id}
            type="number"
            inputMode="numeric"
            className="rid-num flex-1 bg-transparent outline-none text-[15px] text-text tabular text-center"
            value={Number.isFinite(value) ? value : 0}
            min={min}
            max={max}
            step={step}
            onChange={(e) => {
              const n = Number(e.target.value);
              onChange(Number.isFinite(n) ? clamp(n) : min);
            }}
          />
          {suffix ? (
            <span className="text-text-muted text-[14px] shrink-0">
              {suffix}
            </span>
          ) : null}
          {valid ? (
            <svg
              className="w-4 h-4 text-success shrink-0"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden
            >
              <path
                d="M3 8.5L6.5 12L13 5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          ) : null}
        </div>
        <button
          type="button"
          onClick={inc}
          aria-label="Erhöhen"
          disabled={value >= max}
          className="h-12 w-12 rounded-xl bg-white/[0.03] border border-white/[0.08] text-text-muted flex items-center justify-center hover:bg-white/[0.07] hover:text-text disabled:opacity-40 disabled:cursor-not-allowed transition-all"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>
      {hint ? (
        <p className="mt-1.5 text-[12px] text-text-dim">{hint}</p>
      ) : null}
    </div>
  );
}
