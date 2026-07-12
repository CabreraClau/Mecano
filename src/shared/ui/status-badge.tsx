import { Badge, type BadgeTone } from "@/shared/ui/badge";
import { cn } from "@/shared/lib/cn";

export type OrderStatus =
  | "reception"
  | "diagnosis"
  | "waiting-approval"
  | "partially-approved"
  | "repair"
  | "ready"
  | "delivered"
  | "critical";

const statusConfig: Record<
  OrderStatus,
  { label: string; tone: BadgeTone }
> = {
  reception: { label: "Recepción", tone: "neutral" },
  diagnosis: { label: "Diagnóstico", tone: "info" },
  "waiting-approval": { label: "Esperando aprobación", tone: "warning" },
  "partially-approved": { label: "Parcialmente aprobado", tone: "yellow" },
  repair: { label: "En reparación", tone: "info" },
  ready: { label: "Listo", tone: "success" },
  delivered: { label: "Entregado", tone: "neutral" },
  critical: { label: "Crítico", tone: "danger" },
};

export type StatusBadgeProps = {
  status: OrderStatus;
  className?: string;
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const { label, tone } = statusConfig[status];

  return (
    <Badge tone={tone} className={cn(className)}>
      {label}
    </Badge>
  );
}

export { statusConfig };
