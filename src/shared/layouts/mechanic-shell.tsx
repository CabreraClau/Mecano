import type { ReactNode } from "react";
import { cn } from "@/shared/lib/cn";

export type MechanicShellProps = {
  children: ReactNode;
  title?: string;
  subtitle?: string;
  footer?: ReactNode;
  className?: string;
};

export function MechanicShell({
  children,
  title = "Mis trabajos",
  subtitle = "Mecánico",
  footer,
  className,
}: MechanicShellProps) {
  return (
    <div className="min-h-screen bg-surface-subtle">
      <div
        className={cn(
          "mx-auto flex min-h-screen w-full max-w-[var(--mechanic-max)] flex-col bg-canvas",
          className,
        )}
      >
        <header className="bg-ink px-4 pb-4 pt-5 text-white">
          <p className="text-caption text-text-muted">{subtitle}</p>
          <h1 className="mt-1 text-page-title text-white">{title}</h1>
        </header>

        <main className="flex-1 px-4 py-4">{children}</main>

        {footer ? (
          <div className="sticky bottom-0 border-t border-border-soft bg-white px-4 py-3">
            {footer}
          </div>
        ) : (
          <div
            className="sticky bottom-0 min-h-16 border-t border-border-soft bg-white px-4 py-3"
            aria-hidden
          />
        )}
      </div>
    </div>
  );
}
