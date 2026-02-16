"use client";

import { useRouter } from "next/navigation";
import { useCallback } from "react";
import { useClaimStore } from "@/lib/store";
import { validateStep } from "@/lib/validation";

export function useFormNavigation(stepNumber: number) {
  const router = useRouter();
  const formData = useClaimStore((s) => s.formData);
  const setCurrentStep = useClaimStore((s) => s.setCurrentStep);
  const markStepComplete = useClaimStore((s) => s.markStepComplete);
  const setErrors = useClaimStore((s) => s.setErrors);
  const clearErrors = useClaimStore((s) => s.clearErrors);

  const goToStep = useCallback(
    (step: number) => {
      setCurrentStep(step);
      router.push(`/step/${step}`);
    },
    [router, setCurrentStep]
  );

  const goNext = useCallback(() => {
    const stepErrors = validateStep(stepNumber, formData);

    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      setTimeout(() => {
        document
          .getElementById("error-summary")
          ?.scrollIntoView({ behavior: "smooth" });
      }, 100);
      return false;
    }

    clearErrors();
    markStepComplete(stepNumber);

    if (stepNumber < 4) {
      goToStep(stepNumber + 1);
    }
    return true;
  }, [stepNumber, formData, setErrors, clearErrors, markStepComplete, goToStep]);

  const goBack = useCallback(() => {
    if (stepNumber > 1) {
      clearErrors();
      goToStep(stepNumber - 1);
    }
  }, [stepNumber, clearErrors, goToStep]);

  return { goToStep, goNext, goBack, currentStep: stepNumber };
}
