import type { HTMLAttributes } from "react";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {}

function cn(...classes: (string | false | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export function Card({ className, children, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-lg bg-surface-container-lowest p-gutter text-center shadow-ambient",
        "transition-all duration-300 ease-out",
        "hover:-translate-y-0.5 hover:shadow-ambient-hover",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export default Card;
