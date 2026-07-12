import Link from "next/link";
import type { ReactNode } from "react";
import { Button } from "@/shared/ui/button";
import { Badge } from "@/shared/ui/badge";
import { Card } from "@/shared/ui/card";
import { Checkbox } from "@/shared/ui/checkbox";
import { Input } from "@/shared/ui/input";
import { PageHeader } from "@/shared/ui/page-header";
import { SectionHeader } from "@/shared/ui/section-header";
import { Select } from "@/shared/ui/select";
import {
  StatusBadge,
  type OrderStatus,
} from "@/shared/ui/status-badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shared/ui/tabs";
import { Textarea } from "@/shared/ui/textarea";

const palette = [
  { name: "ink-deep", swatch: "bg-ink-deep", token: "--color-ink-deep" },
  { name: "ink", swatch: "bg-ink", token: "--color-ink" },
  { name: "ink-800", swatch: "bg-ink-800", token: "--color-ink-800" },
  { name: "ink-700", swatch: "bg-ink-700", token: "--color-ink-700" },
  {
    name: "text-secondary",
    swatch: "bg-text-secondary",
    token: "--color-text-secondary",
  },
  {
    name: "text-muted",
    swatch: "bg-text-muted",
    token: "--color-text-muted",
  },
  {
    name: "brand-yellow",
    swatch: "bg-brand-yellow",
    token: "--color-brand-yellow",
  },
  {
    name: "brand-yellow-hover",
    swatch: "bg-brand-yellow-hover",
    token: "--color-brand-yellow-hover",
  },
  {
    name: "brand-red",
    swatch: "bg-brand-red",
    token: "--color-brand-red",
  },
  { name: "danger", swatch: "bg-danger", token: "--color-danger" },
  {
    name: "danger-soft",
    swatch: "bg-danger-soft",
    token: "--color-danger-soft",
  },
  { name: "canvas", swatch: "bg-canvas", token: "--color-canvas" },
  {
    name: "surface-subtle",
    swatch: "bg-surface-subtle",
    token: "--color-surface-subtle",
  },
  { name: "white", swatch: "bg-white", token: "--color-white" },
  {
    name: "border-soft",
    swatch: "bg-border-soft",
    token: "--color-border-soft",
  },
  {
    name: "border-strong",
    swatch: "bg-border-strong",
    token: "--color-border-strong",
  },
  { name: "success", swatch: "bg-success", token: "--color-success" },
  {
    name: "success-soft",
    swatch: "bg-success-soft",
    token: "--color-success-soft",
  },
  { name: "info", swatch: "bg-info", token: "--color-info" },
  {
    name: "info-soft",
    swatch: "bg-info-soft",
    token: "--color-info-soft",
  },
  { name: "warning", swatch: "bg-warning", token: "--color-warning" },
  {
    name: "warning-soft",
    swatch: "bg-warning-soft",
    token: "--color-warning-soft",
  },
] as const;

const orderStatuses: OrderStatus[] = [
  "reception",
  "diagnosis",
  "waiting-approval",
  "partially-approved",
  "repair",
  "ready",
  "delivered",
  "critical",
];

const typeScale = [
  { name: "display", className: "text-display", sample: "Display 36" },
  {
    name: "page-title",
    className: "text-page-title",
    sample: "Título de página",
  },
  {
    name: "section-title",
    className: "text-section-title",
    sample: "Título de sección",
  },
  {
    name: "card-title",
    className: "text-card-title",
    sample: "Título de tarjeta",
  },
  { name: "body", className: "text-body", sample: "Texto de cuerpo" },
  {
    name: "operational",
    className: "text-operational",
    sample: "Texto operativo",
  },
  { name: "label", className: "text-label", sample: "Label de campo" },
  { name: "caption", className: "text-caption", sample: "Caption / ayuda" },
] as const;

function LayoutPreview({
  href,
  title,
  description,
  children,
}: {
  href: string;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-card-title text-ink">{title}</p>
          <p className="text-caption text-text-muted">{description}</p>
        </div>
        <Link
          href={href}
          className="text-label text-info underline-offset-2 hover:underline"
        >
          Abrir
        </Link>
      </div>
      <div className="overflow-hidden rounded-lg border border-border-soft bg-surface-subtle">
        <div className="origin-top-left scale-[0.72] sm:scale-75">
          <div className="pointer-events-none select-none">{children}</div>
        </div>
      </div>
    </div>
  );
}

export default function DesignSystemPage() {
  return (
    <div className="min-h-screen bg-canvas">
      <div className="mx-auto max-w-[var(--content-max)] space-y-12 px-6 py-8 lg:px-8 lg:py-10">
        <PageHeader
          title="Design system"
          description="Fuente visual de verdad para Mecano. Tokens, tipografía, componentes y shells."
          actions={
            <Link
              href="/"
              className="inline-flex h-10 items-center justify-center rounded-md border border-border-strong bg-white px-4 text-operational font-medium text-ink hover:bg-surface-subtle"
            >
              Inicio
            </Link>
          }
        />

        <section className="space-y-4">
          <SectionHeader
            title="Paleta"
            description="Colores de marca y tokens derivados"
          />
          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {palette.map((color) => (
              <Card key={color.name} padding="sm" className="space-y-2">
                <div
                  className={`h-14 rounded-md border border-border-soft ${color.swatch}`}
                />
                <div>
                  <p className="text-operational text-ink">{color.name}</p>
                  <p className="text-caption text-text-muted">{color.token}</p>
                </div>
              </Card>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <SectionHeader
            title="Tipografía"
            description="Inter · pesos 400 / 500 / 600 / 700"
          />
          <Card className="space-y-4">
            {typeScale.map((item) => (
              <div
                key={item.name}
                className="flex flex-col gap-1 border-b border-border-soft pb-3 last:border-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between"
              >
                <p className={`${item.className} text-ink`}>{item.sample}</p>
                <p className="text-caption text-text-muted">{item.name}</p>
              </div>
            ))}
          </Card>
        </section>

        <section className="space-y-4">
          <SectionHeader title="Botones" />
          <Card className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <Button variant="primary">Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="dark">Dark</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="danger">Danger</Button>
              <Button disabled>Disabled</Button>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Button size="sm">Small</Button>
              <Button size="md">Medium</Button>
              <Button size="lg">Large</Button>
            </div>
          </Card>
        </section>

        <section className="space-y-4">
          <SectionHeader title="Badges" />
          <Card className="flex flex-wrap gap-2">
            <Badge tone="neutral">Neutral</Badge>
            <Badge tone="yellow">Yellow</Badge>
            <Badge tone="info">Info</Badge>
            <Badge tone="success">Success</Badge>
            <Badge tone="warning">Warning</Badge>
            <Badge tone="danger">Danger</Badge>
          </Card>
        </section>

        <section className="space-y-4">
          <SectionHeader
            title="Estados de orden"
            description="StatusBadge para el ciclo operativo"
          />
          <Card className="flex flex-wrap gap-2">
            {orderStatuses.map((status) => (
              <StatusBadge key={status} status={status} />
            ))}
          </Card>
        </section>

        <section className="space-y-4">
          <SectionHeader title="Formularios" />
          <div className="grid gap-4 lg:grid-cols-2">
            <Card className="space-y-4">
              <Input
                label="Patente"
                name="plate"
                placeholder="ABC 123"
                hint="Formato libre de ejemplo"
              />
              <Input
                label="Cliente"
                name="client-error"
                defaultValue=""
                error="Este campo es obligatorio"
              />
              <Textarea
                label="Observaciones"
                name="notes"
                placeholder="Detalle operativo…"
              />
            </Card>
            <Card className="space-y-4">
              <Select
                label="Bahía"
                name="bay"
                placeholder="Seleccionar bahía"
                defaultValue=""
                options={[
                  { value: "1", label: "Bahía 1" },
                  { value: "2", label: "Bahía 2" },
                  { value: "3", label: "Bahía 3" },
                ]}
              />
              <Checkbox
                label="Notificar al cliente por WhatsApp"
                name="notify"
                hint="Solo presentación visual"
              />
              <Checkbox label="Prioridad alta" name="priority" disabled />
            </Card>
          </div>
        </section>

        <section className="space-y-4">
          <SectionHeader title="Tabs" />
          <Card>
            <Tabs defaultValue="diagnosis">
              <TabsList>
                <TabsTrigger value="diagnosis">Diagnóstico</TabsTrigger>
                <TabsTrigger value="evidence">Evidencias</TabsTrigger>
                <TabsTrigger value="quote">Presupuesto</TabsTrigger>
              </TabsList>
              <TabsContent value="diagnosis">
                <p className="text-body text-text-secondary">
                  Contenido de ejemplo para la pestaña de diagnóstico.
                </p>
              </TabsContent>
              <TabsContent value="evidence">
                <p className="text-body text-text-secondary">
                  Contenido de ejemplo para evidencias fotográficas.
                </p>
              </TabsContent>
              <TabsContent value="quote">
                <p className="text-body text-text-secondary">
                  Contenido de ejemplo para el presupuesto.
                </p>
              </TabsContent>
            </Tabs>
          </Card>
        </section>

        <section className="space-y-4">
          <SectionHeader title="Tarjetas y jerarquía" />
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="space-y-3">
              <PageHeader
                title="Recepción"
                description="Una sola acción primaria por sección."
                actions={<Button>Crear orden</Button>}
              />
              <SectionHeader
                title="Vehículo en ingreso"
                description="Datos de ejemplo"
              />
              <p className="text-body text-text-secondary">
                Las tarjetas usan borde suave, sin sombra excesiva ni radios
                exagerados.
              </p>
            </Card>
            <Card className="space-y-2 bg-surface-subtle">
              <p className="text-card-title text-ink">Superficie sutil</p>
              <p className="text-operational text-text-secondary">
                Útil para agrupar información secundaria dentro del canvas.
              </p>
            </Card>
          </div>
        </section>

        <section className="space-y-6">
          <SectionHeader
            title="Previews de layouts"
            description="Representaciones reducidas de los tres shells"
          />
          <div className="grid gap-8 lg:grid-cols-3">
            <LayoutPreview
              href="/taller"
              title="Taller"
              description="Desktop-first · sidebar oscura"
            >
              <div className="flex h-56 w-[520px] overflow-hidden border border-border-soft bg-canvas">
                <div className="w-28 bg-ink p-2">
                  <div className="mb-2 h-4 rounded-sm bg-brand-yellow" />
                  <div className="space-y-1">
                    <div className="h-3 rounded-sm bg-ink-700" />
                    <div className="h-3 rounded-sm bg-ink-700" />
                    <div className="h-3 rounded-sm bg-ink-700" />
                  </div>
                </div>
                <div className="flex flex-1 flex-col">
                  <div className="h-8 border-b border-border-soft bg-white" />
                  <div className="space-y-2 p-3">
                    <div className="h-4 w-32 rounded-sm bg-ink/10" />
                    <div className="grid grid-cols-3 gap-2">
                      <div className="h-12 rounded-md border border-border-soft bg-white" />
                      <div className="h-12 rounded-md border border-border-soft bg-white" />
                      <div className="h-12 rounded-md border border-border-soft bg-white" />
                    </div>
                  </div>
                </div>
              </div>
            </LayoutPreview>

            <LayoutPreview
              href="/mecanico"
              title="Mecánico"
              description="Mobile-first · max 480px"
            >
              <div className="mx-auto flex h-56 w-48 flex-col overflow-hidden border border-border-soft bg-canvas">
                <div className="bg-ink px-2 py-3">
                  <div className="h-2 w-12 rounded-sm bg-text-muted" />
                  <div className="mt-2 h-3 w-24 rounded-sm bg-white/80" />
                </div>
                <div className="flex-1 space-y-2 p-2">
                  <div className="h-14 rounded-md border border-border-soft bg-white" />
                  <div className="h-14 rounded-md border border-border-soft bg-white" />
                </div>
                <div className="border-t border-border-soft bg-white p-2">
                  <div className="h-6 rounded-md bg-brand-yellow" />
                </div>
              </div>
            </LayoutPreview>

            <LayoutPreview
              href="/cliente"
              title="Cliente"
              description="Documento · max 720px"
            >
              <div className="mx-auto flex h-56 w-64 flex-col overflow-hidden border border-border-soft bg-white">
                <div className="border-b border-border-soft px-3 py-2">
                  <div className="h-3 w-28 rounded-sm bg-ink/20" />
                  <div className="mt-1 h-2 w-20 rounded-sm bg-border-strong" />
                </div>
                <div className="flex-1 space-y-2 p-3">
                  <div className="h-3 w-40 rounded-sm bg-ink/15" />
                  <div className="h-10 rounded-md bg-surface-subtle" />
                  <div className="h-10 rounded-md bg-surface-subtle" />
                </div>
                <div className="flex items-center justify-between border-t border-border-soft px-3 py-2">
                  <div className="h-4 w-16 rounded-sm bg-ink/15" />
                  <div className="h-6 w-20 rounded-md bg-brand-yellow" />
                </div>
              </div>
            </LayoutPreview>
          </div>
        </section>
      </div>
    </div>
  );
}
