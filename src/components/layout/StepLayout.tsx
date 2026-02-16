"use client";

import ProgressBar from "@/components/ui/ProgressBar";
import ErrorSummary from "@/components/form/ErrorSummary";
import AutosaveIndicator from "@/components/form/AutosaveIndicator";
import Button from "@/components/ui/Button";
import { useClaimStore } from "@/lib/store";
import { LABELS, STEP_TITLES } from "@/lib/constants";

interface StepLayoutProps {
  children: React.ReactNode;
  stepNumber: number;
  onNext: () => void | boolean | Promise<void>;
  onBack?: () => void;
  showBack?: boolean;
  nextLabel?: string;
  loading?: boolean;
  isNextDisabled?: boolean;
}

const ENCOURAGEMENTS: Record<number, string> = {
  1: LABELS.step1Encouragement,
  2: LABELS.step2Encouragement,
  3: LABELS.step3Encouragement,
  4: LABELS.step4Encouragement,
};

export default function StepLayout({
  children,
  stepNumber,
  onNext,
  onBack,
  showBack = true,
  nextLabel,
  loading,
  isNextDisabled,
}: StepLayoutProps) {
  const errors = useClaimStore((s) => s.errors);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-40">
        <div className="max-w-2xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-3">
            <h1 className="text-lg font-bold text-primary-800">
              {LABELS.appTitle}
            </h1>
            <span className="text-xs text-gray-400">{LABELS.appSubtitle}</span>
          </div>
          <ProgressBar />
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 max-w-2xl mx-auto w-full px-4 py-6">
        {/* Step title */}
        <div className="mb-6">
          <h2 className="text-xl font-bold text-primary-900">
            {STEP_TITLES[stepNumber]}
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            {ENCOURAGEMENTS[stepNumber]}
          </p>
        </div>

        {/* Error summary */}
        <ErrorSummary errors={errors} />

        {/* Step content */}
        <div className="flex flex-col gap-6">{children}</div>
      </main>

      {/* Navigation footer */}
      <footer className="bg-white border-t border-gray-100 sticky bottom-0 z-40">
        <div className="max-w-2xl mx-auto px-4 py-4 flex justify-between items-center">
          {showBack && onBack ? (
            <Button variant="secondary" onClick={onBack}>
              {LABELS.back}
            </Button>
          ) : (
            <span />
          )}
          <Button variant="primary" onClick={onNext} loading={loading} disabled={isNextDisabled}>
            {nextLabel ?? LABELS.next}
          </Button>
        </div>
      </footer>

      {/* Autosave indicator */}
      <AutosaveIndicator />
    </div>
  );
}
