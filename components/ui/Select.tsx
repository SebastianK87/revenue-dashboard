"use client";

import { ChevronDown } from "lucide-react";
import { useId } from "react";

interface SelectProps<T extends string> {
  label?: string;
  hint?: string;
  value: T;
  onChange: (v: T) => void;
  options: { value: T; label: string }[];
}

export function Select<T extends string>({
  label,
  hint,
  value,
  onChange,
  options,
}: SelectProps<T>) {
  const id = useId();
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
      <div
        className={[
          "relative h-12 rounded-xl",
          "bg-white/[0.03] border border-white/[0.08]",
          "focus-within:border-primary/60 focus-within:ring-2 focus-within:ring-primary/25",
          "transition-all",
        ].join(" ")}
      >
        <select
          id={id}
          className="appearance-none w-full h-full bg-transparent outline-none px-4 pr-10 text-[15px] text-text cursor-pointer"
          value={value}
          onChange={(e) => onChange(e.target.value as T)}
        >
          {options.map((opt) => (
            <option
              key={opt.value}
              value={opt.value}
              className="bg-[#18181C] text-text"
            >
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted"
          aria-hidden
        />
      </div>
      {hint ? (
        <p className="mt-1.5 text-[12px] text-text-dim">{hint}</p>
      ) : null}
    </div>
  );
}
