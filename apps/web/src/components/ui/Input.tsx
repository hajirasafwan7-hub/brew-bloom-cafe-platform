"use client";

import { cn } from "@/lib/utils";
import { forwardRef, type InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  hint?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, hint, id, ...props }, ref) => {
    const inputId = id ?? label.toLowerCase().replace(/\s+/g, "-");
    const errorId = error ? `${inputId}-error` : undefined;
    const hintId = hint ? `${inputId}-hint` : undefined;

    return (
      <div className="flex flex-col gap-stack-sm">
        <label
          htmlFor={inputId}
          className="font-sans text-label-md font-semibold tracking-wide text-secondary"
        >
          {label}
        </label>
        <input
          ref={ref}
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={[errorId, hintId].filter(Boolean).join(" ") || undefined}
          className={cn(
            "min-h-11 w-full rounded-md border border-transparent bg-surface-container px-4 py-3 font-sans text-body-md text-on-surface transition-shadow",
            "focus:border-primary focus:shadow-[var(--focus-ring)] focus:outline-none",
            error && "border-error",
            className,
          )}
          {...props}
        />
        {hint && !error && (
          <p id={hintId} className="text-label-sm text-on-surface-variant">
            {hint}
          </p>
        )}
        {error && (
          <p id={errorId} role="alert" className="text-label-sm text-error">
            {error}
          </p>
        )}
      </div>
    );
  },
);

Input.displayName = "Input";
