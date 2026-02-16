"use client";

import { useAutosave } from "@/hooks/useAutosave";
import { LABELS } from "@/lib/constants";

export default function AutosaveIndicator() {
  const { showSaved } = useAutosave();

  return (
    <div
      className={`
        fixed bottom-20 start-4 z-50
        bg-white border border-success/30 rounded-lg px-3 py-2 shadow-lg
        flex items-center gap-2
        transition-all duration-300
        ${showSaved ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2 pointer-events-none"}
      `}
    >
      <svg
        className="w-4 h-4 text-success"
        viewBox="0 0 20 20"
        fill="currentColor"
      >
        <path
          fillRule="evenodd"
          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
          clipRule="evenodd"
        />
      </svg>
      <span className="text-xs text-success font-medium">
        {LABELS.autoSaved}
      </span>
    </div>
  );
}
