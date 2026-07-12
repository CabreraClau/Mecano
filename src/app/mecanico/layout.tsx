import { MechanicShell } from "@/shared/layouts/mechanic-shell";
import { Button } from "@/shared/ui/button";

export default function MecanicoLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <MechanicShell
      title="Mis trabajos"
      subtitle="Turno · Hoy"
      footer={
        <Button className="w-full" size="lg">
          Continuar inspección
        </Button>
      }
    >
      {children}
    </MechanicShell>
  );
}
