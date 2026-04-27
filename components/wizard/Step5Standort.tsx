"use client";

import { Input } from "@/components/ui/Input";
import { NumberInput } from "@/components/ui/NumberInput";
import { Radio } from "@/components/ui/Toggle";
import { WizardShell } from "@/components/wizard/WizardShell";
import { useStore } from "@/lib/store";
import type { Positionierung } from "@/types";

const POSITION_OPTIONS: {
  value: Positionierung;
  label: string;
  description: string;
}[] = [
  {
    value: "premium",
    label: "Premium",
    description: "Hochwertiges Studio, exklusiver Service, höhere Preise.",
  },
  {
    value: "mittel",
    label: "Mittel",
    description: "Solide Ausstattung, faire Preise, breite Zielgruppe.",
  },
  {
    value: "budget",
    label: "Budget",
    description: "Günstig & funktional — Volumen über Marge.",
  },
];

export function Step5Standort() {
  const { ort, positionierung, wettbewerber } = useStore((s) => s.inputs);
  const setInput = useStore((s) => s.setInput);

  return (
    <WizardShell
      step={5}
      title="Zum Schluss: Wo bist du zu Hause?"
      subtitle="Standort und Positionierung wählen den richtigen Branchen-Benchmark für dich."
      canProceed={true}
    >
      <div className="flex flex-col gap-6">
        <Input
          label="Stadt oder PLZ"
          value={ort}
          onChange={(e) => setInput("ort", e.target.value)}
          placeholder="z.B. Berlin oder 10115"
        />

        <div>
          <label className="block text-[13px] font-medium text-text-muted mb-2">
            Positionierung
          </label>
          <Radio
            name="positionierung"
            value={positionierung}
            onChange={(v) => setInput("positionierung", v)}
            options={POSITION_OPTIONS}
          />
        </div>

        <NumberInput
          label="Wettbewerber im Umkreis (optional)"
          value={wettbewerber}
          onChange={(v) => setInput("wettbewerber", v)}
          min={0}
          max={20}
          step={1}
          suffix="Studios"
          hint="Andere Tanzschulen / Studios in 5 km Umkreis."
        />

        <div className="rounded-xl bg-primary/[0.05] border border-primary/20 px-4 py-3 text-[13px] text-text-muted">
          <span className="text-primary font-medium">Bereit?</span>{" "}
          Klick auf <span className="text-text font-medium">„Analyse anzeigen"</span>,
          um deinen Verlustbericht zu erstellen.
        </div>
      </div>
    </WizardShell>
  );
}
