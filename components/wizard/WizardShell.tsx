"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { useStore } from "@/lib/store";

interface WizardShellProps {
  step: number;
  title: string;
  subtitle: string;
  children: ReactNode;
  canProceed: boolean;
}

export function WizardShell({
  step,
  title,
  subtitle,
  children,
  canProceed,
}: WizardShellProps) {
  const router = useRouter();
  const setStep = useStore((s) => s.setStep);
  const markCompleted = useStore((s) => s.markCompleted);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    setStep(step);
  }, [step, setStep]);

  const handleBack = () => {
    if (step === 1) {
      router.push("/");
      return;
    }
    setDirection(-1);
    router.push(`/wizard/${step - 1}`);
  };

  const handleNext = () => {
    setDirection(1);
    if (step === 5) {
      markCompleted();
      router.push("/dashboard");
      return;
    }
    router.push(`/wizard/${step + 1}`);
  };

  return (
    <div className="w-full max-w-[640px] mx-auto pt-4 pb-12">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={step}
          initial={{ opacity: 0, x: direction * 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -direction * 24 }}
          transition={{ duration: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <div className="text-center mb-8">
            <h1 className="text-[32px] sm:text-[36px] font-semibold tracking-[-0.025em] text-text">
              {title}
            </h1>
            <p className="mt-2 text-[15px] text-text-muted max-w-[480px] mx-auto">
              {subtitle}
            </p>
          </div>

          <div className="rounded-2xl bg-white/[0.03] border border-white/[0.08] backdrop-blur-xl p-6 sm:p-8 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.6)]">
            {children}
          </div>

          <div className="flex items-center justify-between gap-3 mt-6">
            <Button
              variant="ghost"
              size="md"
              onClick={handleBack}
              leftIcon={<ArrowLeft className="w-4 h-4" />}
            >
              {step === 1 ? "Zurück zur Startseite" : "Zurück"}
            </Button>

            <Button
              variant="primary"
              size="md"
              onClick={handleNext}
              disabled={!canProceed}
              rightIcon={
                step === 5 ? (
                  <Sparkles className="w-4 h-4" />
                ) : (
                  <ArrowRight className="w-4 h-4" />
                )
              }
            >
              {step === 5 ? "Analyse anzeigen" : "Weiter"}
            </Button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
