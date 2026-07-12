import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { Card } from "@/shared/ui/card";
import { PageHeader } from "@/shared/ui/page-header";
import { SectionHeader } from "@/shared/ui/section-header";
import { StatusBadge } from "@/shared/ui/status-badge";

export default function TallerPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Inicio"
        description="Resumen operativo del taller. Contenido de ejemplo para validar el layout."
        actions={<Button>Nueva recepción</Button>}
      />

      <section className="grid gap-4 md:grid-cols-3">
        <Card>
          <p className="text-caption text-text-muted">Órdenes abiertas</p>
          <p className="mt-2 text-display text-ink">12</p>
        </Card>
        <Card>
          <p className="text-caption text-text-muted">Esperando aprobación</p>
          <p className="mt-2 text-display text-ink">4</p>
        </Card>
        <Card>
          <p className="text-caption text-text-muted">Listas para entrega</p>
          <p className="mt-2 text-display text-ink">3</p>
        </Card>
      </section>

      <section className="space-y-4">
        <SectionHeader
          title="Órdenes recientes"
          description="Vista de ejemplo sin lógica de negocio"
        />
        <Card padding="none">
          <ul className="divide-y divide-border-soft">
            {[
              {
                id: "OT-1042",
                vehicle: "Toyota Corolla · ABC 123",
                status: "repair" as const,
              },
              {
                id: "OT-1041",
                vehicle: "VW Golf · DEF 456",
                status: "waiting-approval" as const,
              },
              {
                id: "OT-1040",
                vehicle: "Ford Ranger · GHI 789",
                status: "ready" as const,
              },
            ].map((order) => (
              <li
                key={order.id}
                className="flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="text-card-title text-ink">{order.id}</p>
                  <p className="text-operational text-text-secondary">
                    {order.vehicle}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge tone="neutral">Bahía 2</Badge>
                  <StatusBadge status={order.status} />
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </section>
    </div>
  );
}
