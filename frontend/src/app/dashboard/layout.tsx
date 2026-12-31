import { AppSidebar } from "@/components/ui/app-sidebar";
import { Toaster } from "@/components/ui/sonner";

import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";

/**
 * Shell em painéis flutuantes: sidebar e conteúdo são blocos separados
 * por brechas de 12px sobre o canvas branco.
 * `--sidebar-width-icon` maior compensa o padding extra da sidebar recolhida.
 */
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider
      style={{ "--sidebar-width-icon": "3.5rem" } as React.CSSProperties}
    >
      <AppSidebar />

      {/* SidebarInset já é o <main>; os blocos internos usam <div>. */}
      <SidebarInset className="min-w-0 bg-transparent p-3 md:pl-0">
        <div className="flex-1 rounded-2xl bg-panel p-4 sm:p-6 lg:p-8">{children}</div>
      </SidebarInset>

      <Toaster position="top-right" />
    </SidebarProvider>
  );
}
