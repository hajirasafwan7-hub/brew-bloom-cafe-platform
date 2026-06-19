import { cn } from "@/lib/utils";

interface BloomIndicatorProps {
  value: number;
  max: number;
  label?: string;
  className?: string;
}

export function BloomIndicator({
  value,
  max,
  label = "Bloom progress",
  className,
}: BloomIndicatorProps) {
  const percent = Math.min(100, Math.round((value / max) * 100));

  return (
    <div className={cn("w-full", className)}>
      <div className="mb-stack-sm flex items-center justify-between">
        <span className="font-sans text-label-md font-semibold tracking-wide text-on-surface">
          {label}
        </span>
        <span className="font-sans text-label-sm text-tertiary">
          {value} / {max} pts
        </span>
      </div>
      <div
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-label={label}
        className="relative h-4 overflow-hidden rounded-full bg-surface-container"
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-primary to-tertiary transition-all duration-500 motion-reduce:transition-none"
          style={{ width: `${percent}%` }}
        />
        <svg
          className="absolute top-1/2 -translate-y-1/2 text-tertiary"
          style={{ left: `calc(${percent}% - 10px)` }}
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 2C12 2 8 6 8 10C8 12.2 9.8 14 12 14C14.2 14 16 12.2 16 10C16 6 12 2 12 2ZM12 14V22M9 18H15" />
        </svg>
      </div>
    </div>
  );
}
