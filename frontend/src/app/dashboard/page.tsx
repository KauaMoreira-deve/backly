import type { Metadata } from "next"
import Link from "next/link"
import { CalendarDaysIcon, UsersIcon } from "lucide-react"

import { MOCK_CLIENTES } from "@/features/clientes/data/mock-clientes"
import { AgendaHoje } from "@/features/dashboard/components/agenda-hoje"
import { AtendimentoEmAndamento } from "@/features/dashboard/components/atendimento-em-andamento"
import { ClientesRecentes } from "@/features/dashboard/components/clientes-recentes"
import { KpiCard } from "@/features/dashboard/components/kpi-card"
import { OcupacaoSemanal } from "@/features/dashboard/components/ocupacao-semanal"
import { ProgressoSemana } from "@/features/dashboard/components/progresso-semana"
import { ProximoAtendimento } from "@/features/dashboard/components/proximo-atendimento"
import {
  AGENDA_HOJE,
  AGENDA_HOJE_TOTAL,
  ATENDIMENTO_ATUAL,
  KPIS,
  KPI_DESTAQUE,
  OCUPACAO_SEMANA,
  PROXIMO_ATENDIMENTO,
  STATUS_SEMANA,
} from "@/features/dashboard/data/mock-dashboard"

export const metadata: Metadata = {
  title: "Visão geral",
}

/** Para onde cada indicador leva quando clicado. */
const KPI_LINKS: Record<string, string> = {
  "receita-semana": "/dashboard/agendamentos",
  comparecimento: "/dashboard/agendamentos",
  "novos-clientes": "/dashboard/clientes",
}

export default function DashboardPage() {
  return (
    <div className="@container mx-auto flex w-full max-w-[1400px] flex-col gap-5">
      <div className="flex flex-col gap-4 @3xl:flex-row @3xl:items-end @3xl:justify-between">
        <div>
          <h1 className="text-4xl font-semibold tracking-tight">Visão geral</h1>
          <p className="mt-1.5 text-muted-foreground">
            Planeje, acompanhe e atenda seus clientes com tranquilidade.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-2.5 @md:flex">
          <Link
            href="/dashboard/agendamentos"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-linear-to-r from-primary to-accent-foreground px-5 text-sm font-medium text-white shadow-[0_10px_24px_-12px] shadow-primary transition outline-none hover:brightness-110 focus-visible:ring-3 focus-visible:ring-ring/60"
          >
            <CalendarDaysIcon className="size-4" aria-hidden />
            Abrir agenda
          </Link>
          <Link
            href="/dashboard/clientes"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-foreground/15 bg-card px-5 text-sm font-medium transition-colors outline-none hover:bg-card/70 focus-visible:ring-3 focus-visible:ring-ring/60"
          >
            <UsersIcon className="size-4" aria-hidden />
            Ver clientes
          </Link>
        </div>
      </div>

      <section
        aria-label="Indicadores principais"
        className="grid grid-cols-1 gap-4 @xl:grid-cols-2 @4xl:grid-cols-4"
      >
        <KpiCard kpi={KPI_DESTAQUE} href="/dashboard/agendamentos" hero />
        {KPIS.map((kpi) => (
          <KpiCard key={kpi.id} kpi={kpi} href={KPI_LINKS[kpi.id]} />
        ))}
      </section>

      {/*
        Bento responsivo por container query (largura do painel, não da janela):
        ≥ 64rem — 12 colunas:
          [ ocupação ·········· 6 ][ próximo · 3 ][ agenda + cronômetro · 3 ]
          [ clientes recentes · 5 ][ progresso · 4 ][        (continua)       ]
        ≥ 42rem — 2 colunas; abaixo disso, uma coluna.
        `grid-cols-1` (minmax(0, 1fr)) impede que textos sem quebra alarguem o grid.
      */}
      <div className="grid grid-flow-dense grid-cols-1 gap-4 @2xl:grid-cols-2 @5xl:grid-cols-12">
        <div className="@2xl:col-span-2 @5xl:col-span-6">
          <OcupacaoSemanal dias={OCUPACAO_SEMANA} />
        </div>
        <div className="@5xl:col-span-3">
          <ProximoAtendimento atendimento={PROXIMO_ATENDIMENTO} />
        </div>
        <div className="flex flex-col gap-4 @2xl:row-span-2 @5xl:col-span-3">
          <AgendaHoje agendamentos={AGENDA_HOJE} total={AGENDA_HOJE_TOTAL} />
          <AtendimentoEmAndamento atendimento={ATENDIMENTO_ATUAL} />
        </div>
        <div className="@2xl:col-span-2 @5xl:col-span-5">
          <ClientesRecentes clientes={MOCK_CLIENTES} />
        </div>
        <div className="@5xl:col-span-4">
          <ProgressoSemana status={STATUS_SEMANA} />
        </div>
      </div>
    </div>
  )
}
