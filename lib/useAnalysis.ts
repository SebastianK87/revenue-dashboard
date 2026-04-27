"use client";

import { useMemo } from "react";
import { analyze } from "@/lib/calculations";
import { useStore } from "@/lib/store";
import type { AnalysisResult } from "@/types";

export function useAnalysis(): AnalysisResult {
  const inputs = useStore((s) => s.inputs);
  return useMemo(() => analyze(inputs), [inputs]);
}
