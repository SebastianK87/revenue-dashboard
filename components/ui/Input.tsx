"use client";

import { forwardRef } from "react";
import type { InputHTMLAttributes, ReactNode } from "react";

type NativeInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "prefix">;

interface InputProps extends NativeInputProps {
  label?: string;
  hint?: string;
  error?: string;
  prefix?: ReactNode;
  suffix?: ReactNode;
  valid?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    label,
    hint,
    error,
    prefix,
    suffix,
    valid,
    className = "",
    id,
    ...rest
  },
  ref,
) {
  const inputId = id ?? rest.name ?? `input-${Math.random().toString(36).slice(2, 9)}`;

  return (
    <div className="w-full">
      {label ? (
        <label
          htmlFor={inputId}
          className="block text-[13px] font-medium text-text-muted mb-2"
        >
          {label}
        </label>
      ) : null}
      <div
        className={[
          "flex items-center gap-2 h-12 px-4 rounded-xl",
          "bg-white/[0.03] border border-white/[0.08]",
          "transition-all duration-150",
          "focus-within:border-primary/60 focus-within:ring-2 focus-within:ring-primary/25",
          error ? "border-danger/60" : "",
        ].join(" ")}
      >
        {prefix ? (
          <span className="text-text-muted text-[15px] tabular shrink-0">
            {prefix}
          </span>
        ) : null}
        <input
          ref={ref}
          id={inputId}
          className={[
            "flex-1 bg-transparent outline-none",
            "text-[15px] text-text placeholder:text-text-dim tabular",
            className,
          ].join(" ")}
          {...rest}
        />
        {suffix ? (
          <span className="text-text-muted text-[14px] shrink-0">{suffix}</span>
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
      {error ? (
        <p className="mt-1.5 text-[12px] text-danger">{error}</p>
      ) : hint ? (
        <p className="mt-1.5 text-[12px] text-text-dim">{hint}</p>
      ) : null}
    </div>
  );
});
