// Component: Placeholder Image — UI

import type { HTMLAttributes } from "react";

export type PlaceholderAspectRatio = "4/5" | "16/9" | "3/4" | "1/1";

export interface PlaceholderImageProps extends HTMLAttributes<HTMLDivElement> {
  label: string;
  aspectRatio?: PlaceholderAspectRatio;
  /** When true, fills a relative parent (matches next/image `fill` layout). */
  fill?: boolean;
  variant?: "surface-container" | "secondary-container";
}

function cn(...classes: (string | false | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

const ASPECT_RATIO_CLASSES: Record<PlaceholderAspectRatio, string> = {
  "4/5": "aspect-[4/5]",
  "16/9": "aspect-[16/9]",
  "3/4": "aspect-[3/4]",
  "1/1": "aspect-square",
};

export function PlaceholderImage({
  label,
  aspectRatio = "4/5",
  fill = false,
  variant = "surface-container",
  className,
  ...props
}: PlaceholderImageProps) {
  const toneClass =
    variant === "secondary-container"
      ? "bg-secondary-container"
      : "bg-surface-container";

  const labelClasses =
    "max-w-[16rem] font-body text-label-md uppercase leading-snug text-on-surface-variant";

  if (fill) {
    return (
      <div
        role="img"
        aria-label={label}
        className={cn(
          "absolute inset-0 z-0 flex items-end justify-end p-gutter text-right",
          toneClass,
          className,
        )}
        {...props}
      >
        <span className={cn(labelClasses, "text-on-surface-variant/70")}>
          {label}
        </span>
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        "relative w-full overflow-hidden",
        ASPECT_RATIO_CLASSES[aspectRatio],
        toneClass,
        className,
      )}
      {...props}
    >
      <span
        className={cn(
          labelClasses,
          "absolute inset-0 flex items-center justify-center p-stack-sm text-center",
        )}
      >
        <span className="line-clamp-3">{label}</span>
      </span>
    </div>
  );
}

export default PlaceholderImage;
