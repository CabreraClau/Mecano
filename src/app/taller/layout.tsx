import { WorkshopShell } from "@/shared/layouts/workshop-shell";

export default function TallerLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <WorkshopShell>{children}</WorkshopShell>;
}
