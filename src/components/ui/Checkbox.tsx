"use client";

interface CheckboxProps {
  fieldId: string;
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  error?: string;
}

export default function Checkbox({
  fieldId,
  label,
  checked,
  onChange,
  error,
}: CheckboxProps) {
  return (
    <div className="flex flex-col gap-1.5" id={`field-${fieldId}`}>
      <label
        htmlFor={fieldId}
        className="flex items-start gap-3 cursor-pointer min-h-[44px] py-2"
      >
        <div className="relative flex-shrink-0 mt-0.5">
          <input
            type="checkbox"
            id={fieldId}
            checked={checked}
            onChange={(e) => onChange(e.target.checked)}
            className="sr-only peer"
            aria-invalid={error ? "true" : undefined}
            aria-describedby={error ? `${fieldId}-error` : undefined}
          />
          <div
            className={`
              w-6 h-6 rounded-md border-2 transition-colors duration-150
              flex items-center justify-center
              peer-focus-visible:ring-2 peer-focus-visible:ring-primary-500 peer-focus-visible:ring-offset-2
              ${
                checked
                  ? "bg-primary-700 border-primary-700"
                  : error
                  ? "border-error bg-error-light"
                  : "border-gray-300 bg-white"
              }
            `}
          >
            {checked && (
              <svg className="w-4 h-4 text-white" viewBox="0 0 20 20" fill="currentColor">
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
            )}
          </div>
        </div>
        <span className="text-sm text-primary-800 leading-relaxed">{label}</span>
      </label>
      {error && (
        <p id={`${fieldId}-error`} className="text-sm text-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
