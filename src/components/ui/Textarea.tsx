"use client";

import { forwardRef, TextareaHTMLAttributes } from "react";

interface TextareaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
  helpText?: string;
  fieldId: string;
  showCount?: boolean;
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      label,
      error,
      helpText,
      fieldId,
      showCount,
      maxLength,
      value,
      required,
      className,
      ...props
    },
    ref
  ) => {
    const charCount = typeof value === "string" ? value.length : 0;

    return (
      <div className="flex flex-col gap-1.5" id={`field-${fieldId}`}>
        <label htmlFor={fieldId} className="text-sm font-medium text-primary-800">
          {label}
          {required && <span className="text-error me-1">*</span>}
        </label>
        <textarea
          ref={ref}
          id={fieldId}
          value={value}
          maxLength={maxLength}
          required={required}
          rows={4}
          className={`
            w-full rounded-lg border px-4 py-3 text-base resize-y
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
        <div className="flex justify-between items-center">
          {error ? (
            <p id={`${fieldId}-error`} className="text-sm text-error" role="alert">
              {error}
            </p>
          ) : helpText ? (
            <p id={`${fieldId}-help`} className="text-xs text-gray-500">
              {helpText}
            </p>
          ) : (
            <span />
          )}
          {showCount && (
            <span className="text-xs text-gray-400">
              {charCount}
              {maxLength ? `/${maxLength}` : ""}
            </span>
          )}
        </div>
      </div>
    );
  }
);

Textarea.displayName = "Textarea";
export default Textarea;
