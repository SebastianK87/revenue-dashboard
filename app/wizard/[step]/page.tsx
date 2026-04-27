import { notFound } from "next/navigation";
import { Step1Basis } from "@/components/wizard/Step1Basis";
import { Step2Auslastung } from "@/components/wizard/Step2Auslastung";
import { Step3Finanzen } from "@/components/wizard/Step3Finanzen";
import { Step4LeadToSale } from "@/components/wizard/Step4LeadToSale";
import { Step5Standort } from "@/components/wizard/Step5Standort";

export function generateStaticParams() {
  return [{ step: "1" }, { step: "2" }, { step: "3" }, { step: "4" }, { step: "5" }];
}

export default async function WizardStepPage({
  params,
}: {
  params: Promise<{ step: string }>;
}) {
  const { step } = await params;
  const n = Number(step);

  switch (n) {
    case 1:
      return <Step1Basis />;
    case 2:
      return <Step2Auslastung />;
    case 3:
      return <Step3Finanzen />;
    case 4:
      return <Step4LeadToSale />;
    case 5:
      return <Step5Standort />;
    default:
      notFound();
  }
}
