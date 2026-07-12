import type { ReactNode } from "react";
import { cn } from "@/shared/lib/cn";

export type ClientShellProps = {
  children: ReactNode;
  workshopName?: string;
  documentLabel?: string;
  footer?: ReactNode;
  className?: string;
};

export function ClientShell({
  children,
  workshopName = "Taller Mecano",
  documentLabel = "Presupuesto",
  footer,
  className,
}: ClientShellProps) {
  return (
    <div className="min-h-screen bg-surface-subtle">
      <div
        className={cn(
          "mx-auto flex min-h-screen w-full max-w-[var(--client-max)] flex-col bg-white shadow-[0_0_0_1px_var(--color-border-soft)]",
          className,
        )}
      >
        <header className="border-b border-border-soft px-5 py-4 sm:px-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-section-title text-ink">{workshopName}</p>
              <p className="mt-0.5 text-caption text-text-muted">
                Documento para el cliente
              </p>
            </div>
            <span className="text-label text-text-secondary">
              {documentLabel}
            </span>
          </div>
        </header>

        <main className="flex-1 px-5 py-5 sm:px-6 sm:py-6">{children}</main>

        {footer ? (
          <div className="sticky bottom-0 border-t border-border-soft bg-white px-5 py-4 sm:px-6">
            {footer}
          </div>
        ) : (
          <div
            className="sticky bottom-0 min-h-20 border-t border-border-soft bg-white px-5 py-4 sm:px-6"
            aria-hidden
          />
        )}
      </div>
    </div>
  );
}
