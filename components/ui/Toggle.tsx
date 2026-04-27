"use client";

interface ToggleProps {
  label?: string;
  description?: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}

export function Toggle({
  label,
  description,
  checked,
  onChange,
}: ToggleProps) {
  return (
    <label className="flex items-start gap-4 cursor-pointer group select-none">
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={[
          "shrink-0 relative w-11 h-6 rounded-full transition-all duration-200 focus-ring",
          checked
            ? "bg-[linear-gradient(135deg,#6366F1_0%,#8B5CF6_100%)]"
            : "bg-white/[0.10]",
        ].join(" ")}
      >
        <span
          className={[
            "absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-md",
            "transition-transform duration-200 ease-out",
            checked ? "translate-x-5" : "translate-x-0",
          ].join(" ")}
        />
      </button>
      {label || description ? (
        <div className="min-w-0">
          {label ? (
            <div className="text-[14px] font-medium text-text">
              {label}
            </div>
          ) : null}
          {description ? (
            <div className="text-[12px] text-text-dim mt-0.5">
              {description}
            </div>
          ) : null}
        </div>
      ) : null}
    </label>
  );
}

export function Radio<T extends string>({
  options,
  value,
  onChange,
  name,
}: {
  options: { value: T; label: string; description?: string }[];
  value: T;
  onChange: (v: T) => void;
  name: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <label
            key={opt.value}
            className={[
              "flex items-start gap-3 p-4 rounded-xl cursor-pointer transition-all",
              active
                ? "bg-primary/10 border border-primary/40"
                : "bg-white/[0.03] border border-white/[0.08] hover:bg-white/[0.05] hover:border-white/[0.14]",
            ].join(" ")}
          >
            <input
              type="radio"
              name={name}
              checked={active}
              onChange={() => onChange(opt.value)}
              className="sr-only"
            />
            <span
              className={[
                "shrink-0 mt-0.5 w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all",
                active
                  ? "border-primary"
                  : "border-white/20 group-hover:border-white/40",
              ].join(" ")}
            >
              {active ? (
                <span className="w-2 h-2 rounded-full bg-primary" />
              ) : null}
            </span>
            <div className="min-w-0">
              <div className="text-[14px] font-medium text-text">
                {opt.label}
              </div>
              {opt.description ? (
                <div className="text-[12px] text-text-dim mt-0.5">
                  {opt.description}
                </div>
              ) : null}
            </div>
          </label>
        );
      })}
    </div>
  );
}

export function Checkbox<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { value: T; label: string }[];
  value: T[];
  onChange: (v: T[]) => void;
}) {
  const toggle = (v: T) => {
    if (value.includes(v)) onChange(value.filter((x) => x !== v));
    else onChange([...value, v]);
  };
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
      {options.map((opt) => {
        const active = value.includes(opt.value);
        return (
          <label
            key={opt.value}
            className={[
              "flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all",
              active
                ? "bg-primary/10 border border-primary/40"
                : "bg-white/[0.03] border border-white/[0.08] hover:bg-white/[0.05] hover:border-white/[0.14]",
            ].join(" ")}
          >
            <input
              type="checkbox"
              checked={active}
              onChange={() => toggle(opt.value)}
              className="sr-only"
            />
            <span
              className={[
                "shrink-0 w-4 h-4 rounded-[5px] border-2 flex items-center justify-center transition-all",
                active
                  ? "border-primary bg-primary"
                  : "border-white/20",
              ].join(" ")}
            >
              {active ? (
                <svg
                  className="w-3 h-3 text-white"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden
                >
                  <path
                    d="M3 8.5L6.5 12L13 5"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ) : null}
            </span>
            <span className="text-[14px] text-text">{opt.label}</span>
          </label>
        );
      })}
    </div>
  );
}
