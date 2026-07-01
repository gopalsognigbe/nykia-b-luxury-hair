"use client";

import type { InputHTMLAttributes, ReactNode } from "react";
import { useId } from "react";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: ReactNode;
  wrapperClassName?: string;
}

function cn(...classes: (string | false | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export function Input({
  label,
  id,
  className,
  wrapperClassName,
  ...props
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;

  return (
    <div className={cn("flex flex-col gap-stack-sm", wrapperClassName)}>
      <label
        htmlFor={inputId}
        className="font-body text-label-md uppercase text-on-surface"
      >
        {label}
      </label>
      <input
        id={inputId}
        className={cn(
          "w-full border-0 border-b border-secondary-container bg-transparent",
          "py-stack-sm font-body text-body-md text-on-surface",
          "placeholder:text-on-surface-variant",
          "transition-colors duration-200 ease-out",
          "focus:border-deep-gold focus:outline-none",
          className,
        )}
        {...props}
      />
    </div>
  );
}

export default Input;
