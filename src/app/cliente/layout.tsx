import { ClientShell } from "@/shared/layouts/client-shell";
import { Button } from "@/shared/ui/button";

export default function ClienteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClientShell
      workshopName="Taller Mecano"
      documentLabel="Presupuesto"
      footer={
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-caption text-text-muted">Total estimado</p>
            <p className="text-section-title text-ink">$ 186.400</p>
          </div>
          <Button size="lg">Revisar y aprobar</Button>
        </div>
      }
    >
      {children}
    </ClientShell>
  );
}
