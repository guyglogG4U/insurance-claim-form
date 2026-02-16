"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useClaimStore } from "@/lib/store";
import Button from "@/components/ui/Button";
import { LABELS } from "@/lib/constants";

export default function DonePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="animate-pulse text-primary-500">טוען...</div>
        </div>
      }
    >
      <DonePageContent />
    </Suspense>
  );
}

function DonePageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const resetForm = useClaimStore((s) => s.resetForm);
  const confettiFired = useRef(false);
  const [mounted, setMounted] = useState(false);

  // Read claim ID from URL params (set by Step4Declaration after successful submission)
  const claimId = searchParams.get("claimId");
  const uploadFailed = searchParams.get("uploadFailed");

  useEffect(() => {
    setMounted(true);

    if (!confettiFired.current) {
      confettiFired.current = true;
      import("canvas-confetti").then((confettiModule) => {
        const confetti = confettiModule.default;
        const end = Date.now() + 2500;
        const frame = () => {
          confetti({
            particleCount: 3,
            angle: 60,
            spread: 55,
            origin: { x: 0 },
            colors: ["#1e3a5f", "#22c55e", "#f59e0b"],
            disableForReducedMotion: true,
          });
          confetti({
            particleCount: 3,
            angle: 120,
            spread: 55,
            origin: { x: 1 },
            colors: ["#1e3a5f", "#22c55e", "#f59e0b"],
            disableForReducedMotion: true,
          });
          if (Date.now() < end) requestAnimationFrame(frame);
        };
        frame();
      });
    }
  }, []);

  const handleNewClaim = () => {
    resetForm();
    router.push("/step/1");
  };

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-primary-500">טוען...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-success-light to-gray-50">
      {/* Success icon */}
      <div className="w-20 h-20 rounded-full bg-success/20 flex items-center justify-center mb-6">
        <svg
          className="w-10 h-10 text-success"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fillRule="evenodd"
            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
            clipRule="evenodd"
          />
        </svg>
      </div>

      <h1 className="text-2xl font-bold text-primary-800 mb-2">
        {LABELS.doneTitle}
      </h1>

      {claimId && (
        <div className="bg-white rounded-xl px-6 py-4 mb-4 shadow-sm border border-gray-100">
          <p className="text-sm text-gray-500">{LABELS.doneClaimNumber}</p>
          <p
            className="text-xl font-mono font-bold text-primary-800 mt-1"
            dir="ltr"
          >
            {claimId}
          </p>
        </div>
      )}

      <p className="text-gray-600 mb-6">{LABELS.doneMessage}</p>

      {/* Upload warning */}
      {uploadFailed && Number(uploadFailed) > 0 && (
        <div className="w-full max-w-sm bg-amber-50 rounded-xl p-4 mb-4 border border-amber-200">
          <p className="text-sm text-amber-800 font-medium">
            {uploadFailed} קבצים לא הועלו בהצלחה
          </p>
          <p className="text-xs text-amber-600 mt-1">
            התביעה נשמרה, ניתן לשלוח את הקבצים בנפרד לסוכן
          </p>
        </div>
      )}

      {/* Next steps */}
      <div className="w-full max-w-sm bg-white rounded-xl p-5 mb-8 text-start shadow-sm border border-gray-100">
        <h3 className="text-sm font-semibold text-primary-800 mb-3">
          {LABELS.doneNextSteps}
        </h3>
        <ul className="flex flex-col gap-2.5 text-sm text-gray-600">
          <li className="flex items-start gap-2">
            <span className="text-primary-500 mt-0.5 flex-shrink-0">1.</span>
            {LABELS.doneStep1}
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary-500 mt-0.5 flex-shrink-0">2.</span>
            {LABELS.doneStep2}
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary-500 mt-0.5 flex-shrink-0">3.</span>
            {LABELS.doneStep3}
          </li>
        </ul>
      </div>

      <Button onClick={handleNewClaim}>{LABELS.doneNewClaim}</Button>
    </div>
  );
}
