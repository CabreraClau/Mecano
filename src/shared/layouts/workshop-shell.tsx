"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { cn } from "@/shared/lib/cn";

const navItems = [
  { href: "/taller", label: "Inicio" },
  { href: "/taller#taller", label: "Taller" },
  { href: "/taller#ordenes", label: "Órdenes" },
  { href: "/taller#clientes", label: "Clientes" },
  { href: "/taller#vehiculos", label: "Vehículos" },
  { href: "/taller#historial", label: "Historial" },
  { href: "/taller#equipo", label: "Equipo" },
] as const;

export type WorkshopShellProps = {
  children: ReactNode;
  title?: string;
};

export function WorkshopShell({
  children,
  title = "Panel del taller",
}: WorkshopShellProps) {
  const pathname = usePathname();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-canvas">
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex w-[var(--sidebar-width)] flex-col bg-ink text-white transition-transform lg:static lg:translate-x-0",
          mobileNavOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex h-[var(--topbar-height)] items-center border-b border-ink-700 px-5">
          <Link href="/taller" className="text-section-title text-white">
            Mecano
          </Link>
        </div>
        <nav className="flex flex-1 flex-col gap-1 p-3" aria-label="Principal">
          {navItems.map((item) => {
            const isActive =
              item.label === "Inicio" && pathname.startsWith("/taller");

            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileNavOpen(false)}
                className={cn(
                  "rounded-md px-3 py-2.5 text-operational transition-colors",
                  isActive
                    ? "bg-brand-yellow text-ink"
                    : "text-white/80 hover:bg-ink-800 hover:text-white",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="border-t border-ink-700 p-4">
          <p className="text-caption text-text-muted">Taller demo</p>
          <p className="text-operational text-white">Asesor · Vista</p>
        </div>
      </aside>

      {mobileNavOpen ? (
        <button
          type="button"
          aria-label="Cerrar menú"
          className="fixed inset-0 z-30 bg-ink-deep/40 lg:hidden"
          onClick={() => setMobileNavOpen(false)}
        />
      ) : null}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-[var(--topbar-height)] items-center justify-between border-b border-border-soft bg-white px-4 lg:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="inline-flex h-9 w-9 flex-col items-center justify-center gap-1 rounded-md border border-border-strong text-ink lg:hidden"
              aria-expanded={mobileNavOpen}
              aria-label={mobileNavOpen ? "Cerrar menú" : "Abrir menú"}
              onClick={() => setMobileNavOpen((open) => !open)}
            >
              <span className="block h-0.5 w-4 bg-ink" />
              <span className="block h-0.5 w-4 bg-ink" />
              <span className="block h-0.5 w-4 bg-ink" />
            </button>
            <p className="text-operational text-text-secondary">{title}</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden text-caption text-text-muted sm:inline">
              Vista de asesor
            </span>
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-surface-subtle text-label text-ink">
              AS
            </span>
          </div>
        </header>

        <main className="flex-1 px-6 py-6 lg:px-8 lg:py-8">
          <div className="mx-auto w-full max-w-[var(--content-max)]">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
