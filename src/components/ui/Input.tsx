"use client";

import { forwardRef, InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  helpText?: string;
  fieldId: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helpText, fieldId, className, required, ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1.5" id={`field-${fieldId}`}>
        <label htmlFor={fieldId} className="text-sm font-medium text-primary-800">
          {label}
          {required && <span className="text-error me-1">*</span>}
        </label>
        <input
          ref={ref}
          id={fieldId}
          required={required}
          className={`
            w-full rounded-lg border px-4 py-3 text-base
            transition-colors duration-150
            placeholder:text-gray-400
            focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500
            ${
              error
                ? "border-error bg-error-light"
                : "border-gray-300 bg-white hover:border-primary-300"
            }
            ${className ?? ""}
          `}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={
            error
              ? `${fieldId}-error`
              : helpText
              ? `${fieldId}-help`
              : undefined
          }
          {...props}
        />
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

Input.displayName = "Input";
export default Input;
