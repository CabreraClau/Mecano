import Link from "next/link";

const experiences = [
  {
    href: "/taller",
    title: "Taller / Asesor",
    description: "Dashboard operativo con sidebar y topbar.",
  },
  {
    href: "/mecanico",
    title: "Mecánico",
    description: "Experiencia mobile-first para el piso del taller.",
  },
  {
    href: "/cliente",
    title: "Cliente",
    description: "Documento interactivo de diagnóstico y presupuesto.",
  },
  {
    href: "/design-system",
    title: "Design system",
    description: "Tokens, tipografía, componentes y previews de layout.",
  },
] as const;

export default function HomePage() {
  return (
    <div className="min-h-screen bg-canvas">
      <div className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-6 py-12">
        <p className="text-caption font-medium uppercase tracking-[0.08em] text-text-muted">
          Mecano · Iteración 0
        </p>
        <h1 className="mt-3 text-display text-ink">Mecano</h1>
        <p className="mt-3 max-w-xl text-body text-text-secondary">
          Fundación visual y estructural para la plataforma de gestión de
          talleres mecánicos.
        </p>

        <nav className="mt-10 grid gap-3" aria-label="Experiencias">
          {experiences.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg border border-border-soft bg-white px-5 py-4 transition-colors hover:border-border-strong hover:bg-surface-subtle"
            >
              <p className="text-card-title text-ink">{item.title}</p>
              <p className="mt-1 text-operational text-text-secondary">
                {item.description}
              </p>
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}
