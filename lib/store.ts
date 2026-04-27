"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { WizardInputs } from "@/types";

export const DEFAULT_INPUTS: WizardInputs = {
  // Step 1
  mitglieder: 200,
  monatsbeitrag: 79,
  tarifstruktur: "1",

  // Step 2
  kurseProWoche: 30,
  plaetzeProKurs: 18,
  auslastung: 60,

  // Step 3
  trainerkosten: 35,
  fixkosten: 10000,
  zusatzumsatz: 1000,

  // Step 4
  probetraining: true,
  probeArt: "kostenlos",
  conversion: 28,
  followUp: false,
  angebote: [],

  // Step 5
  ort: "",
  positionierung: "mittel",
  wettbewerber: 3,
};

export const DEMO_INPUTS: WizardInputs = {
  mitglieder: 250,
  monatsbeitrag: 69,
  tarifstruktur: "1",

  kurseProWoche: 32,
  plaetzeProKurs: 18,
  auslastung: 58,

  trainerkosten: 38,
  fixkosten: 11000,
  zusatzumsatz: 800,

  probetraining: true,
  probeArt: "kostenlos",
  conversion: 26,
  followUp: false,
  angebote: ["10er-karte"],

  ort: "Berlin",
  positionierung: "mittel",
  wettbewerber: 6,
};

interface StoreState {
  inputs: WizardInputs;
  currentStep: number; // 1..5
  hasCompleted: boolean;
  setInput: <K extends keyof WizardInputs>(key: K, value: WizardInputs[K]) => void;
  loadDemoData: () => void;
  reset: () => void;
  setStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  markCompleted: () => void;
}

export const useStore = create<StoreState>()(
  persist(
    (set) => ({
      inputs: DEFAULT_INPUTS,
      currentStep: 1,
      hasCompleted: false,
      setInput: (key, value) =>
        set((s) => ({ inputs: { ...s.inputs, [key]: value } })),
      loadDemoData: () =>
        set({ inputs: DEMO_INPUTS, currentStep: 5, hasCompleted: true }),
      reset: () =>
        set({ inputs: DEFAULT_INPUTS, currentStep: 1, hasCompleted: false }),
      setStep: (step) =>
        set({ currentStep: Math.max(1, Math.min(5, step)) }),
      nextStep: () =>
        set((s) => ({ currentStep: Math.min(5, s.currentStep + 1) })),
      prevStep: () =>
        set((s) => ({ currentStep: Math.max(1, s.currentStep - 1) })),
      markCompleted: () => set({ hasCompleted: true }),
    }),
    {
      name: "rid-store",
      storage: createJSONStorage(() => localStorage),
      version: 1,
    },
  ),
);
