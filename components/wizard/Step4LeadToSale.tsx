"use client";

import { Slider } from "@/components/ui/Slider";
import { Checkbox, Radio, Toggle } from "@/components/ui/Toggle";
import { WizardShell } from "@/components/wizard/WizardShell";
import { useStore } from "@/lib/store";
import type { Angebot, ProbeArt } from "@/types";

const PROBE_OPTIONS: { value: ProbeArt; label: string; description: string }[] = [
  {
    value: "kostenlos",
    label: "Kostenlos",
    description: "Niedrige Hürde, oft hohe No-Show-Quote.",
  },
  {
    value: "bezahlt",
    label: "Bezahlt",
    description: "Filtert Interessenten — höhere Conversion.",
  },
];

const ANGEBOT_OPTIONS: { value: Angebot; label: string }[] = [
  { value: "10er-karte", label: "10er-Karte" },
  { value: "2-wochen-test", label: "2-Wochen-Test" },
  { value: "30-tage-money-back", label: "30 Tage Money-Back" },
  { value: "schnupperkurs", label: "Schnupperkurs" },
];

export function Step4LeadToSale() {
  const {
    probetraining,
    probeArt,
    conversion,
    followUp,
    angebote,
  } = useStore((s) => s.inputs);
  const setInput = useStore((s) => s.setInput);

  return (
    <WizardShell
      step={4}
      title="Wie verwandelst du Interessenten in Kunden?"
      subtitle="Probetraining, Conversion und Follow-up — die Stellschrauben mit dem größten Hebel."
      canProceed={true}
    >
      <div className="flex flex-col gap-6">
        <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-4">
          <Toggle
            label="Probetraining vorhanden"
            description="Lassen Interessenten dich in einer Probe-Session kennenlernen?"
            checked={probetraining}
            onChange={(v) => setInput("probetraining", v)}
          />
        </div>

        {probetraining ? (
          <div>
            <label className="block text-[13px] font-medium text-text-muted mb-2">
              Art des Probetrainings
            </label>
            <Radio
              name="probeArt"
              value={probeArt}
              onChange={(v) => setInput("probeArt", v)}
              options={PROBE_OPTIONS}
            />
          </div>
        ) : null}

        <Slider
          label="Conversion Rate (Probe → Mitglied)"
          value={conversion}
          onChange={(v) => setInput("conversion", v)}
          min={5}
          max={80}
          suffix=" %"
          hint="Wie viele Probetrainings werden zu Mitgliedern?"
        />

        <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-4">
          <Toggle
            label="Strukturierter Follow-up Prozess"
            description="Z.B. E-Mail-Sequenz nach dem Probetraining (Tag 1, 3, 7)."
            checked={followUp}
            onChange={(v) => setInput("followUp", v)}
          />
        </div>

        <div>
          <label className="block text-[13px] font-medium text-text-muted mb-2">
            Bestehende Angebote
          </label>
          <Checkbox
            value={angebote}
            onChange={(v) => setInput("angebote", v)}
            options={ANGEBOT_OPTIONS}
          />
        </div>
      </div>
    </WizardShell>
  );
}
