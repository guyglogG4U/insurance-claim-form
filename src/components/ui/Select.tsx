"use client";

import { SelectHTMLAttributes, forwardRef } from "react";

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "onChange"> {
  label: string;
  error?: string;
  helpText?: string;
  fieldId: string;
  options: SelectOption[];
  placeholder?: string;
  onChange: (value: string) => void;
  value: string;
}

const Select = forwardRef<HTMLSelectElement, SelectProps>(
  (
    {
      label,
      error,
      helpText,
      fieldId,
      options,
      placeholder = "בחר...",
      onChange,
      value,
      required,
      className,
      ...props
    },
    ref
  ) => {
    return (
      <div className="flex flex-col gap-1.5" id={`field-${fieldId}`}>
        <label htmlFor={fieldId} className="text-sm font-medium text-primary-800">
          {label}
          {required && <span className="text-error me-1">*</span>}
        </label>
        <div className="relative">
          <select
            ref={ref}
            id={fieldId}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            required={required}
            className={`
              w-full appearance-none rounded-lg border px-4 py-3 pe-10 text-base
              transition-colors duration-150
              focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500
              ${!value ? "text-gray-400" : ""}
              ${
                error
                  ? "border-error bg-error-light"
                  : "border-gray-300 bg-white hover:border-primary-300"
              }
              ${className ?? ""}
            `}
            aria-invalid={error ? "true" : undefined}
            aria-describedby={error ? `${fieldId}-error` : undefined}
            {...props}
          >
            <option value="" disabled>
              {placeholder}
            </option>
            {options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <svg
            className="pointer-events-none absolute end-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
              clipRule="evenodd"
            />
          </svg>
        </div>
        {error && (
          <p id={`${fieldId}-error`} className="text-sm text-error" role="alert">
            {error}
          </p>
        )}
        {helpText && !error && (
          <p id={`${fieldId}-help`} className="text-xs text-gray-500">
            {helpText}
          </p>
        )}
      </div>
    );
  }
);

Select.displayName = "Select";
export default Select;
