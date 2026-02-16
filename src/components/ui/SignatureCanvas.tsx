"use client";

import { useRef, useCallback, useEffect } from "react";
import ReactSignatureCanvas from "react-signature-canvas";
import { LABELS } from "@/lib/constants";

interface SignatureCanvasProps {
  fieldId: string;
  label: string;
  value: string | null;
  onChange: (dataUrl: string | null) => void;
  error?: string;
}

export default function SignatureCanvas({
  fieldId,
  label,
  value,
  onChange,
  error,
}: SignatureCanvasProps) {
  const sigRef = useRef<ReactSignatureCanvas>(null);

  // Restore saved signature on mount
  useEffect(() => {
    if (value && sigRef.current && sigRef.current.isEmpty()) {
      sigRef.current.fromDataURL(value);
    }
  }, [value]);

  const handleEnd = useCallback(() => {
    if (sigRef.current) {
      const dataUrl = sigRef.current.getTrimmedCanvas().toDataURL("image/png");
      onChange(dataUrl);
    }
  }, [onChange]);

  const handleClear = useCallback(() => {
    sigRef.current?.clear();
    onChange(null);
  }, [onChange]);

  return (
    <div className="flex flex-col gap-2" id={`field-${fieldId}`}>
      <label className="text-sm font-medium text-primary-800">
        {label}
        <span className="text-error me-1">*</span>
      </label>
      <div
        className={`
          border-2 border-dashed rounded-xl overflow-hidden bg-white
          ${error ? "border-error" : "border-gray-300"}
        `}
      >
        <ReactSignatureCanvas
          ref={sigRef}
          penColor="#1e3a5f"
          canvasProps={{
            className: "w-full",
            style: { touchAction: "none", height: "200px", width: "100%" },
          }}
          onEnd={handleEnd}
        />
      </div>
      <div className="flex justify-between items-center">
        <button
          type="button"
          onClick={handleClear}
          className="text-sm text-primary-500 hover:text-primary-700 underline cursor-pointer"
        >
          {LABELS.clearSignature}
        </button>
        {value && (
          <span className="text-xs text-success flex items-center gap-1">
            <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            חתימה נקלטה
          </span>
        )}
      </div>
      {error && (
        <p id={`${fieldId}-error`} className="text-sm text-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
