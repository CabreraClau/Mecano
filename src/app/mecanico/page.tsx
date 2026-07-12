import { Card } from "@/shared/ui/card";
import { StatusBadge } from "@/shared/ui/status-badge";

export default function MecanicoPage() {
  return (
    <div className="space-y-3">
      <p className="text-body text-text-secondary">
        Trabajos asignados. Vista de ejemplo para uso táctil.
      </p>

      {[
        {
          id: "OT-1042",
          vehicle: "Toyota Corolla",
          plate: "ABC 123",
          status: "diagnosis" as const,
        },
        {
          id: "OT-1038",
          vehicle: "Peugeot 208",
          plate: "JKL 012",
          status: "repair" as const,
        },
      ].map((job) => (
        <Card key={job.id} className="space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-card-title text-ink">{job.vehicle}</p>
              <p className="text-operational text-text-secondary">
                {job.plate} · {job.id}
              </p>
            </div>
            <StatusBadge status={job.status} />
          </div>
          <p className="text-caption text-text-muted">
            Tocá para abrir inspección, evidencias o reparación.
          </p>
        </Card>
      ))}
    </div>
  );
}
