"use client";

interface DatePickerProps {
  fieldId: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  required?: boolean;
  max?: string;
  min?: string;
}

export default function DatePicker({
  fieldId,
  label,
  value,
  onChange,
  error,
  required,
  max,
  min,
}: DatePickerProps) {
  return (
    <div className="flex flex-col gap-1.5" id={`field-${fieldId}`}>
      <label htmlFor={fieldId} className="text-sm font-medium text-primary-800">
        {label}
        {required && <span className="text-error me-1">*</span>}
      </label>
      <input
        type="date"
        id={fieldId}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        max={max}
        min={min}
        required={required}
        className={`
          w-full rounded-lg border px-4 py-3 text-base
          transition-colors duration-150
          focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500
          ${
            error
              ? "border-error bg-error-light"
              : "border-gray-300 bg-white hover:border-primary-300"
          }
        `}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={error ? `${fieldId}-error` : undefined}
      />
      {error && (
        <p id={`${fieldId}-error`} className="text-sm text-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
