"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Wraps a Recharts ResponsiveContainer so that it only mounts once
 * the parent has measurable dimensions. This avoids Recharts v3
 * warnings about width/height(-1) during hydration.
 */
export function ChartShell({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const el = ref.current;
    const check = () => {
      if (el.clientWidth > 0 && el.clientHeight > 0) {
        setReady(true);
        return true;
      }
      return false;
    };
    if (check()) return;
    const ro = new ResizeObserver(() => {
      if (check()) ro.disconnect();
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={ref} className={className}>
      {ready ? children : null}
    </div>
  );
}
