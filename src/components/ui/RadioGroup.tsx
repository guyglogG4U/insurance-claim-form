"use client";

interface RadioOption {
  value: string;
  label: string;
}

interface RadioGroupProps {
  fieldId: string;
  label: string;
  value: string | null;
  onChange: (value: string) => void;
  options: RadioOption[];
  error?: string;
  direction?: "vertical" | "horizontal";
}

export default function RadioGroup({
  fieldId,
  label,
  value,
  onChange,
  options,
  error,
  direction = "horizontal",
}: RadioGroupProps) {
  return (
    <div className="flex flex-col gap-2" id={`field-${fieldId}`}>
      <span className="text-sm font-medium text-primary-800">
        {label}
        <span className="text-error me-1">*</span>
      </span>
      <div
        className={`flex gap-3 ${
          direction === "vertical" ? "flex-col" : "flex-row flex-wrap"
        }`}
        role="radiogroup"
        aria-label={label}
      >
        {options.map((opt, i) => {
          const optId = `${fieldId}-${i}`;
          const isSelected = value === opt.value;
          return (
            <label
              key={optId}
              htmlFor={optId}
              className={`
                flex items-center gap-3 cursor-pointer
                min-h-[44px] px-4 py-2.5 rounded-lg border-2
                transition-colors duration-150
                ${
                  isSelected
                    ? "border-primary-700 bg-primary-50"
                    : error
                    ? "border-error/30 bg-white hover:border-error/50"
                    : "border-gray-200 bg-white hover:border-primary-300"
                }
              `}
            >
              <input
                type="radio"
                id={optId}
                name={fieldId}
                checked={isSelected}
                onChange={() => onChange(opt.value)}
                className="sr-only peer"
              />
              <div
                className={`
                  w-5 h-5 rounded-full border-2 flex-shrink-0
                  flex items-center justify-center
                  transition-colors duration-150
                  peer-focus-visible:ring-2 peer-focus-visible:ring-primary-500 peer-focus-visible:ring-offset-2
                  ${
                    isSelected
                      ? "border-primary-700 bg-primary-700"
                      : "border-gray-400 bg-white"
                  }
                `}
              >
                {isSelected && (
                  <div className="w-2 h-2 rounded-full bg-white" />
                )}
              </div>
              <span className="text-sm text-primary-800">{opt.label}</span>
            </label>
          );
        })}
      </div>
      {error && (
        <p id={`${fieldId}-error`} className="text-sm text-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
