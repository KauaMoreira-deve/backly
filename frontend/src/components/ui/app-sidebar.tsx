"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { SparklesIcon } from "lucide-react"
import { toast } from "sonner"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar"
import { isNavItemActive, navItems } from "@/components/layout/navigation"

const TRIAL_TOTAL_DAYS = 14
const TRIAL_USED_DAYS = 9

export function AppSidebar() {
  const pathname = usePathname()

  return (
    <Sidebar
      variant="floating"
      collapsible="icon"
      // Painel flutuante: brecha de 12px nas bordas, cantos grandes e sem contorno.
      className="p-3 [&>[data-slot=sidebar-inner]]:rounded-2xl! [&>[data-slot=sidebar-inner]]:shadow-none! [&>[data-slot=sidebar-inner]]:ring-0!"
    >
      <SidebarHeader className="px-3 pt-5 pb-4 group-data-[collapsible=icon]:px-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              size="lg"
              render={<Link href="/dashboard" />}
              tooltip="Backly"
              className="gap-3 hover:bg-transparent active:bg-transparent"
            >
              <BrandMark />
              <span className="text-xl font-semibold tracking-tight text-foreground">
                Backly
              </span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup className="px-3 group-data-[collapsible=icon]:px-2">
          <SidebarGroupLabel className="text-[11px] tracking-[0.12em] text-muted-foreground/80 uppercase">
            Menu
          </SidebarGroupLabel>

          <SidebarGroupContent>
            <SidebarMenu className="gap-1.5">
              {navItems.map((item) => {
                const active = isNavItemActive(pathname, item.url)

                return (
                  <SidebarMenuItem key={item.url}>
                    {/* Indicador do item ativo encostado na borda do painel. */}
                    {active && (
                      <span
                        aria-hidden
                        className="absolute top-1/2 -left-3 h-7 w-1 -translate-y-1/2 rounded-r-full bg-primary group-data-[collapsible=icon]:-left-2"
                      />
                    )}
                    <SidebarMenuButton
                      render={<Link href={item.url} />}
                      isActive={active}
                      tooltip={item.titulo}
                      className="h-10 gap-3 rounded-xl px-3 text-[15px] data-active:bg-transparent data-active:font-semibold data-active:text-foreground data-active:[&>svg]:text-primary data-active:hover:bg-sidebar-accent [&>svg]:size-[18px]!"
                    >
                      <item.icon />
                      <span>{item.titulo}</span>
                    </SidebarMenuButton>

                    {item.badge !== undefined && (
                      <SidebarMenuBadge className="top-2.5! right-2 h-5 rounded-full bg-ink px-2 text-[11px] text-white">
                        {item.badge}
                      </SidebarMenuBadge>
                    )}
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-3 group-data-[collapsible=icon]:hidden">
        <TrialCard />
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  )
}

function BrandMark() {
  return (
    <span className="flex aspect-square size-8 shrink-0 items-center justify-center rounded-full bg-primary text-white shadow-[0_6px_16px_-6px] shadow-primary">
      <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
        <rect x="5" y="3" width="3.2" height="18" rx="1.6" />
        <path
          d="M12.6 9.4a5.3 5.3 0 1 1 0 10.6H8.2v-3.2h4.4a2.1 2.1 0 1 0 0-4.2H8.2V9.4h4.4Z"
          opacity="0.85"
        />
        <circle cx="18.6" cy="5.4" r="1.9" />
      </svg>
    </span>
  )
}

function TrialCard() {
  const restantes = TRIAL_TOTAL_DAYS - TRIAL_USED_DAYS
  const progresso = Math.round((TRIAL_USED_DAYS / TRIAL_TOTAL_DAYS) * 100)

  return (
    <div className="relative isolate overflow-hidden rounded-xl bg-ink p-4 text-white">
      <div
        aria-hidden
        className="pattern-rings absolute inset-0 -z-10 text-primary [mask-image:linear-gradient(to_bottom_left,black,transparent_75%)]"
      />
      <span className="flex size-8 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/15">
        <SparklesIcon className="size-4" aria-hidden />
      </span>
      <p className="mt-3 text-[15px] leading-tight font-semibold">Teste grátis</p>
      <p className="mt-1 text-xs text-white/60">
        Restam {restantes} dias para explorar tudo.
      </p>
      <div
        role="meter"
        aria-label="Período de teste utilizado"
        aria-valuemin={0}
        aria-valuemax={TRIAL_TOTAL_DAYS}
        aria-valuenow={TRIAL_USED_DAYS}
        aria-valuetext={`${TRIAL_USED_DAYS} de ${TRIAL_TOTAL_DAYS} dias`}
        className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10"
      >
        <div className="h-full rounded-full bg-primary" style={{ width: `${progresso}%` }} />
      </div>
      <button
        type="button"
        onClick={() =>
          toast.info("Planos em breve", {
            description: "A assinatura será liberada junto com o back-end.",
          })
        }
        className="mt-4 h-9 w-full rounded-full bg-primary text-sm font-medium text-white transition-colors outline-none hover:bg-primary/85 focus-visible:ring-3 focus-visible:ring-white/40"
      >
        Ver planos
      </button>
    </div>
  )
}
