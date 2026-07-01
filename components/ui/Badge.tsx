import type { HTMLAttributes } from "react";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {}

function cn(...classes: (string | false | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export function Badge({ className, children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full bg-surface-container-low px-stack-sm py-unit",
        "font-body text-label-md uppercase text-on-surface",
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}

export default Badge;