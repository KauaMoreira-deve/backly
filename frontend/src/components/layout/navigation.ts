import {
  CalendarDaysIcon,
  LayoutDashboardIcon,
  UsersIcon,
  type LucideIcon,
} from "lucide-react"

export type NavItem = {
  titulo: string
  url: string
  icon: LucideIcon
  /** Contador exibido ao lado do item (ex.: agendamentos do dia). */
  badge?: number
}

/** Fonte única da navegação: usada pela sidebar e pela busca rápida. */
export const navItems: NavItem[] = [
  { titulo: "Visão geral", url: "/dashboard", icon: LayoutDashboardIcon },
  {
    titulo: "Agendamentos",
    url: "/dashboard/agendamentos",
    icon: CalendarDaysIcon,
    badge: 14,
  },
  { titulo: "Clientes", url: "/dashboard/clientes", icon: UsersIcon },
]

export function isNavItemActive(pathname: string, url: string) {
  return url === "/dashboard"
    ? pathname === url
    : pathname === url || pathname.startsWith(`${url}/`)
}
