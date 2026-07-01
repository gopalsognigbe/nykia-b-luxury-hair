import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

// TODO: replace with client's final logo file (SVG preferred) when received

export interface BrandWordmarkProps extends ComponentPropsWithoutRef<typeof Link> {
  compact?: boolean;
}

function cn(...classes: (string | false | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export function BrandWordmark({
  compact = false,
  className,
  ...props
}: BrandWordmarkProps) {
  return (
    <Link
      className={cn(
        "font-headline text-headline-sm text-primary transition-opacity hover:opacity-80",
        className,
      )}
      {...props}
    >
      {compact ? (
        "Nykia B"
      ) : (
        <>
          <span className="md:hidden">Nykia B</span>
          <span className="hidden md:inline">Nykia B Luxury Hair</span>
        </>
      )}
    </Link>
  );
}

export function BrandWordmarkStatic({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn("font-headline text-headline-sm text-primary", className)}
    >
      {compact ? "Nykia B" : "Nykia B Luxury Hair"}
    </span>
  );
}
