import {
  MailIcon,
  NotebookPenIcon,
  TrendingUpIcon,
  UsersIcon,
  type LucideIcon,
} from "lucide-react"

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import type { Cliente } from "../types"
import { isWithinLastDays } from "../utils"

type Stat = {
  label: string
  value: string
  hint: string
  icon: LucideIcon
}

type ClientesStatsProps = {
  clientes: Cliente[]
  /** Início do dia atual; `null` enquanto ainda não está disponível no navegador. */
  today: number | null
}

function percent(part: number, total: number) {
  return total === 0 ? 0 : Math.round((part / total) * 100)
}

export function ClientesStats({ clientes, today }: ClientesStatsProps) {
  const total = clientes.length
  const comEmail = clientes.filter((cliente) => cliente.email).length
  const comObservacoes = clientes.filter((cliente) => cliente.observacoes).length
  const novos = clientes.filter((cliente) =>
    isWithinLastDays(cliente.criadoEm, 30, today),
  ).length

  const stats: Stat[] = [
    {
      label: "Total de clientes",
      value: String(total),
      hint: "Cadastrados na sua base",
      icon: UsersIcon,
    },
    {
      label: "Novos (30 dias)",
      value: today === null ? "—" : String(novos),
      hint: "Cadastros recentes",
      icon: TrendingUpIcon,
    },
    {
      label: "Com e-mail",
      value: String(comEmail),
      hint: `${percent(comEmail, total)}% da base`,
      icon: MailIcon,
    },
    {
      label: "Com observações",
      value: String(comObservacoes),
      hint: "Preferências e anotações",
      icon: NotebookPenIcon,
    },
  ]

  return (
    <section
      aria-label="Indicadores de clientes"
      className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4"
    >
      {stats.map(({ label, value, hint, icon: Icon }) => (
        <Card key={label} className="ring-0">
          <CardHeader>
            <CardDescription>{label}</CardDescription>
            <CardTitle className="text-3xl font-semibold tracking-tight">
              {value}
            </CardTitle>
            <CardAction>
              <span className="flex size-8 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                <Icon className="size-4" aria-hidden />
              </span>
            </CardAction>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-muted-foreground">{hint}</p>
          </CardContent>
        </Card>
      ))}
    </section>
  )
}
