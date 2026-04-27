"use client";

import { useId } from "react";
import type { CSSProperties } from "react";

interface SliderProps {
  label?: string;
  hint?: string;
  value: number;
  onChange: (n: number) => void;
  min?: number;
  max?: number;
  step?: number;
  suffix?: string;
}

export function Slider({
  label,
  hint,
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  suffix = "%",
}: SliderProps) {
  const id = useId();
  const fillPercent = ((value - min) / (max - min)) * 100;
  const style = {
    "--rid-slider-fill": `${fillPercent}%`,
  } as CSSProperties;

  return (
    <div className="w-full">
      <div className="flex items-end justify-between mb-3">
        {label ? (
          <label
            htmlFor={id}
            className="text-[13px] font-medium text-text-muted"
          >
            {label}
          </label>
        ) : (
          <span />
        )}
        <div className="text-[24px] font-semibold tabular tracking-[-0.02em] text-text">
          {value}
          <span className="text-text-muted text-[16px] font-medium ml-0.5">
            {suffix}
          </span>
        </div>
      </div>
      <input
        id={id}
        type="range"
        className="rid-slider"
        min={min}
        max={max}
        step={step}
        value={value}
        style={style}
        onChange={(e) => onChange(Number(e.target.value))}
      />
      <div className="flex justify-between mt-2 text-[11px] text-text-dim tabular">
        <span>
          {min}
          {suffix}
        </span>
        <span>
          {max}
          {suffix}
        </span>
      </div>
      {hint ? (
        <p className="mt-2 text-[12px] text-text-dim">{hint}</p>
      ) : null}
    </div>
  );
}
