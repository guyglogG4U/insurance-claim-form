"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useClaimStore } from "@/lib/store";
import Button from "@/components/ui/Button";
import { LABELS } from "@/lib/constants";

export default function StartPage() {
  const router = useRouter();
  const meta = useClaimStore((s) => s.meta);
  const resetForm = useClaimStore((s) => s.resetForm);
  const [hasSavedData, setHasSavedData] = useState(false);
  const [alreadySubmitted, setAlreadySubmitted] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem("claim-form-storage");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        const fd = parsed?.state?.formData;
        if (fd) {
          // Guard: if submittedAt is set, the form was already submitted
          if (fd.submittedAt) {
            setAlreadySubmitted(true);
          } else if (fd.idNumber || fd.firstName || fd.policyNumber) {
            setHasSavedData(true);
          }
        }
      } catch {
        // Invalid data
      }
    }
  }, []);

  const handleResume = () => {
    router.push(`/step/${meta.currentStep}`);
  };

  const handleNew = () => {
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
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-b from-primary-50 to-gray-50">
      <div className="w-full max-w-md text-center">
        {/* Icon */}
        <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-primary-700 flex items-center justify-center shadow-lg">
          <svg
            className="w-10 h-10 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z"
            />
          </svg>
        </div>

        <h1 className="text-2xl font-bold text-primary-900 mb-2">
          {LABELS.startTitle}
        </h1>
        <p className="text-gray-500 mb-8">{LABELS.startSubtitle}</p>

        {alreadySubmitted ? (
          <div className="flex flex-col gap-4">
            <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-2">
              <p className="text-sm text-green-800 font-medium">
                התביעה הקודמת הוגשה בהצלחה ✓
              </p>
              <p className="text-xs text-green-600 mt-1">
                אם ברצונך להגיש תביעה חדשה, לחצו למטה
              </p>
            </div>
            <Button onClick={handleNew} className="w-full">
              הגשת תביעה חדשה
            </Button>
          </div>
        ) : hasSavedData ? (
          <div className="flex flex-col gap-4">
            <div className="bg-attention-light border border-attention/20 rounded-xl p-4 mb-2">
              <p className="text-sm text-primary-800 font-medium">
                {LABELS.resumeTitle}
              </p>
            </div>
            <Button onClick={handleResume} className="w-full">
              {LABELS.resumeButton}
            </Button>
            <Button variant="ghost" onClick={handleNew} className="w-full">
              {LABELS.resumeNewButton}
            </Button>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            <Button onClick={handleNew} className="w-full">
              {LABELS.startButton}
            </Button>
            <p className="text-xs text-gray-400">{LABELS.startInfo}</p>
          </div>
        )}
      </div>
    </div>
  );
}
