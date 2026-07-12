import { Card } from "@/shared/ui/card";
import { SectionHeader } from "@/shared/ui/section-header";
import { StatusBadge } from "@/shared/ui/status-badge";

export default function ClientePage() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge status="waiting-approval" />
          <span className="text-caption text-text-muted">OT-1041</span>
        </div>
        <h1 className="text-page-title text-ink">VW Golf · DEF 456</h1>
        <p className="text-body text-text-secondary">
          Resumen del diagnóstico y presupuesto. Documento interactivo de
          ejemplo.
        </p>
      </div>

      <section className="space-y-3">
        <SectionHeader title="Hallazgos" />
        <Card className="space-y-2">
          <p className="text-card-title text-ink">Pastillas de freno delanteras</p>
          <p className="text-body text-text-secondary">
            Desgaste avanzado. Se recomienda reemplazo antes de continuar.
          </p>
        </Card>
        <Card className="space-y-2">
          <p className="text-card-title text-ink">Filtro de aceite</p>
          <p className="text-body text-text-secondary">
            Cambio preventivo según kilometraje del vehículo.
          </p>
        </Card>
      </section>

      <section className="space-y-3">
        <SectionHeader title="Ítems del presupuesto" />
        <Card padding="none">
          <ul className="divide-y divide-border-soft">
            {[
              { name: "Pastillas delanteras", amount: "$ 84.000" },
              { name: "Mano de obra frenos", amount: "$ 52.000" },
              { name: "Filtro + aceite", amount: "$ 50.400" },
            ].map((item) => (
              <li
                key={item.name}
                className="flex items-center justify-between gap-4 px-4 py-3"
              >
                <span className="text-operational text-ink">{item.name}</span>
                <span className="text-operational text-text-secondary">
                  {item.amount}
                </span>
              </li>
            ))}
          </ul>
        </Card>
      </section>
    </div>
  );
}
