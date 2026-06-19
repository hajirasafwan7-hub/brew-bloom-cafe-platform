import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

interface GridProps extends HTMLAttributes<HTMLDivElement> {
  cols?: 1 | 2 | 3 | 4;
}

const colClasses: Record<NonNullable<GridProps["cols"]>, string> = {
  1: "grid-cols-1",
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
};

export function Grid({ className, cols = 3, children, ...props }: GridProps) {
  return (
    <div
      className={cn("grid gap-gutter", colClasses[cols], className)}
      {...props}
    >
      {children}
    </div>
  );
}
