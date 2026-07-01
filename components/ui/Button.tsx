import type { ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonVariant = "primary" | "secondary" | "text-link";
export type ButtonSize = "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: ReactNode;
  fullWidth?: boolean;
}

function cn(...classes: (string | false | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "border-0 bg-primary text-on-primary hover:bg-deep-gold hover:scale-105",
  secondary:
    "border border-primary bg-transparent text-primary hover:bg-surface-container-low",
  "text-link":
    "border-0 bg-transparent p-0 text-primary underline decoration-primary underline-offset-4 hover:text-deep-gold hover:decoration-deep-gold",
};

const sizeClasses: Record<ButtonSize, string> = {
  md: "gap-stack-sm px-gutter py-stack-sm text-label-md",
  lg: "gap-stack-sm px-stack-md py-stack-sm text-body-md",
};

export function Button({
  variant = "primary",
  size = "md",
  icon,
  fullWidth = false,
  className,
  children,
  type = "button",
  ...props
}: ButtonProps) {
  const isTextLink = variant === "text-link";

  return (
    <button
      type={type}
      className={cn(
        "inline-flex items-center justify-center font-body transition-all duration-200 ease-out",
        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-gold",
        "disabled:pointer-events-none disabled:opacity-50",
        !isTextLink && "rounded",
        !isTextLink && sizeClasses[size],
        variantClasses[variant],
        fullWidth && "w-full",
        className,
      )}
      {...props}
    >
      {icon && (
        <span className="inline-flex shrink-0 items-center" aria-hidden>
          {icon}
        </span>
      )}
      {children}
    </button>
  );
}

export default Button;
