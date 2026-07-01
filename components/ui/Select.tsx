"use client";

import type { SelectHTMLAttributes } from "react";
import { useId } from "react";

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: string[];
  placeholderOption?: string;
  wrapperClassName?: string;
}

function cn(...classes: (string | false | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export function Select({
  label,
  options,
  id,
  placeholderOption = "Select an option",
  className,
  wrapperClassName,
  ...props
}: SelectProps) {
  const generatedId = useId();
  const selectId = id ?? generatedId;

  return (
    <div className={cn("flex flex-col gap-stack-sm", wrapperClassName)}>
      <label
        htmlFor={selectId}
        className="font-body text-label-md uppercase text-on-surface"
      >
        {label}
      </label>
      <select
        id={selectId}
        className={cn(
          "w-full appearance-none border-0 border-b border-secondary-container bg-transparent",
          "py-stack-sm font-body text-body-md text-on-surface",
          "transition-colors duration-200 ease-out",
          "focus:border-deep-gold focus:outline-none",
          className,
        )}
        {...props}
      >
        <option value="">{placeholderOption}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}

export default Select;
