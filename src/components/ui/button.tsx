"use client";

import { cn } from "@/lib/cn";
import type { ButtonProps } from "@/types";

const variantStyles: Record<string, string> = {
  primary: [
    "bg-tangent-accent text-tangent-surface",
    "border border-tangent-deep",
    "shadow-[4px_4px_0px_0px_#1D1807]",
    "hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_#1D1807]",
    "active:translate-x-[4px] active:translate-y-[4px] active:shadow-none",
  ].join(" "),

  secondary: [
    "bg-tangent-surface text-tangent-deep",
    "border border-tangent-deep",
    "shadow-[4px_4px_0px_0px_#1D1807]",
    "hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_#1D1807]",
    "active:translate-x-[4px] active:translate-y-[4px] active:shadow-none",
  ].join(" "),
};

const sizeStyles: Record<string, string> = {
  sm: "px-3 py-1.5 text-xs",
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-base",
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center font-semibold tracking-tight",
        "transition-all duration-100 ease-out",
        "cursor-pointer select-none",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tangent-accent",
        "disabled:opacity-50 disabled:pointer-events-none",
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
