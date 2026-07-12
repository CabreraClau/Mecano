import type { InputHTMLAttributes } from "react";
import { cn } from "@/shared/lib/cn";

export type CheckboxProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type"
> & {
  label: string;
  hint?: string;
};

export function Checkbox({
  label,
  hint,
  id,
  className,
  disabled,
  ...props
}: CheckboxProps) {
  const checkboxId = id ?? props.name;

  return (
    <div className="flex flex-col gap-1">
      <label
        htmlFor={checkboxId}
        className={cn(
          "inline-flex items-start gap-2.5 text-body text-ink",
          disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer",
        )}
      >
        <input
          id={checkboxId}
          type="checkbox"
          disabled={disabled}
          className={cn(
            "mt-0.5 size-4 shrink-0 rounded-sm border border-border-strong bg-white accent-brand-yellow",
            "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-yellow",
            className,
          )}
          {...props}
        />
        <span>{label}</span>
      </label>
      {hint ? (
        <p className="ps-[26px] text-caption text-text-muted">{hint}</p>
      ) : null}
    </div>
  );
}
