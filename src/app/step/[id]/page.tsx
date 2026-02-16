"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useClaimStore } from "@/lib/store";
import Step1Identification from "@/components/steps/Step1Identification";
import Step2Event from "@/components/steps/Step2Event";
import Step3Damage from "@/components/steps/Step3Damage";
import Step4Declaration from "@/components/steps/Step4Declaration";

const STEP_COMPONENTS: Record<number, React.ComponentType> = {
  1: Step1Identification,
  2: Step2Event,
  3: Step3Damage,
  4: Step4Declaration,
};

export default function StepPage() {
  const params = useParams();
  const router = useRouter();
  const setCurrentStep = useClaimStore((s) => s.setCurrentStep);
  const [mounted, setMounted] = useState(false);

  const stepId = Number(params.id);

  useEffect(() => {
    setMounted(true);
    if (stepId >= 1 && stepId <= 4) {
      setCurrentStep(stepId);
    } else {
      router.replace("/step/1");
    }
  }, [stepId, setCurrentStep, router]);

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-primary-500">טוען...</div>
      </div>
    );
  }

  const StepComponent = STEP_COMPONENTS[stepId];
  if (!StepComponent) return null;

  return <StepComponent />;
}
