import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  as?: "div" | "section" | "article";
  narrow?: boolean;
}

export function Container({
  className,
  as: Component = "div",
  narrow = false,
  children,
  ...props
}: ContainerProps) {
  return (
    <Component
      className={cn(
        "mx-auto w-full max-w-content px-margin-mobile md:px-margin-desktop",
        narrow && "max-w-3xl",
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
