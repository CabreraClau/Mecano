import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/shared/lib/cn";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "dark"
  | "ghost"
  | "danger";

export type ButtonSize = "sm" | "md" | "lg";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-yellow text-ink hover:bg-brand-yellow-hover active:bg-brand-yellow-hover",
  secondary:
    "bg-white text-ink border border-border-strong hover:bg-surface-subtle",
  dark: "bg-ink text-white hover:bg-ink-800",
  ghost: "bg-transparent text-ink hover:bg-surface-subtle",
  danger: "bg-danger text-white hover:bg-brand-red",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-8 px-3 text-label gap-1.5",
  md: "h-10 px-4 text-operational gap-2",
  lg: "h-12 px-5 text-body gap-2",
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  disabled,
  type = "button",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={cn(
        "inline-flex items-center justify-center rounded-md font-medium transition-colors",
        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-yellow",
        "disabled:pointer-events-none disabled:opacity-50",
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
