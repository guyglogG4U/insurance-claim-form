"use client";

import { PROGRESS_STAGES } from "@/lib/constants";
import { useClaimStore } from "@/lib/store";

export default function ProgressBar() {
  const currentStep = useClaimStore((s) => s.meta.currentStep);
  const completedSteps = useClaimStore((s) => s.meta.completedSteps);

  return (
    <div className="w-full">
      <div className="flex gap-2 items-center">
        {PROGRESS_STAGES.map((stage, i) => {
          const isActive = stage.screens.includes(currentStep);
          const isComplete = stage.screens.every((s) =>
            completedSteps.includes(s)
          );

          return (
            <div key={i} className="flex-1 flex flex-col gap-1.5">
              <div className="relative h-2 rounded-full bg-gray-200 overflow-hidden">
                <div
                  className={`
                    absolute inset-y-0 start-0 rounded-full
                    transition-all duration-300 ease-out
                    ${isComplete ? "w-full bg-success" : isActive ? "w-1/2 bg-primary-500" : "w-0"}
                  `}
                />
              </div>
              <span
                className={`text-xs text-center ${
                  isActive
                    ? "text-primary-700 font-medium"
                    : isComplete
                    ? "text-success font-medium"
                    : "text-gray-400"
                }`}
              >
                {stage.label}
              </span>
            </div>
          );
        })}
      </div>
      <p className="text-xs text-gray-500 mt-2 text-center">
        שלב {currentStep} מתוך 4
      </p>
    </div>
  );
}
