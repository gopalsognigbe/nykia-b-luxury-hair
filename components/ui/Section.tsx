import type { HTMLAttributes } from "react";

export interface SectionProps extends HTMLAttributes<HTMLElement> {}

function cn(...classes: (string | false | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export function Section({
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn("py-stack-lg md:py-24", className)}
      {...props}
    >
      {children}
    </section>
  );
}

export default Section;
