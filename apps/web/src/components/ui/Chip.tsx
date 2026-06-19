"use client";

import { cn } from "@/lib/utils";
import type { ButtonHTMLAttributes } from "react";

interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
}

export function Chip({ className, active, children, ...props }: ChipProps) {
  return (
    <button
      type="button"
      aria-pressed={active}
      className={cn(
        "inline-flex min-h-11 items-center rounded-full px-5 py-2 font-sans text-label-md font-semibold tracking-wide transition-colors",
        active
          ? "bg-primary text-primary-foreground"
          : "bg-surface-container-low text-on-surface-variant hover:bg-surface-container",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
