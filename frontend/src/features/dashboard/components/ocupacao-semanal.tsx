import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { cn } from "@/lib/utils"

import type { OcupacaoDia } from "../data/mock-dashboard"

type Estado = "realizado" | "hoje" | "agendado" | "fechado"

/** Mesma rampa ordinal azul validada (marinho → cobalto → azul acinzentado) + hachura. */
const ESTADOS: Record<Exclude<Estado, "fechado">, { label: string; fill: string }> = {
  realizado: { label: "Realizado", fill: "bg-chart-2" },
  hoje: { label: "Hoje", fill: "bg-primary" },
  agendado: { label: "Agendado", fill: "bg-chart-4" },
}

function percentual(dia: OcupacaoDia) {
  return dia.capacidade === 0 ? 0 : Math.round((dia.agendados / dia.capacidade) * 100)
}

/** Nas pontas o tooltip alinha pela borda para não ser cortado pelo card. */
function alinhamentoTooltip(index: number, total: number) {
  if (index === 0) return "left-0"
  if (index === total - 1) return "right-0"
  return "left-1/2 -translate-x-1/2"
}

/**
 * Cápsulas de capacidade: o trilho hachurado é a capacidade livre e o
 * preenchimento são os horários ocupados. Dias passados, hoje e futuros
 * usam tons diferentes da mesma rampa, com legenda.
 */
export function OcupacaoSemanal({ dias }: { dias: OcupacaoDia[] }) {
  const abertos = dias.filter((dia) => !dia.fechado)
  const totalAgendados = abertos.reduce((soma, dia) => soma + dia.agendados, 0)
  const totalCapacidade = abertos.reduce((soma, dia) => soma + dia.capacidade, 0)
  const media = totalCapacidade === 0 ? 0 : Math.round((totalAgendados / totalCapacidade) * 100)
  const hojeIndex = dias.findIndex((dia) => dia.hoje)

  function estadoDe(dia: OcupacaoDia, index: number): Estado {
    if (dia.fechado) return "fechado"
    if (index === hojeIndex) return "hoje"
    return index < hojeIndex ? "realizado" : "agendado"
  }

  return (
    <Card className="h-full gap-5 ring-0">
      <CardHeader>
        <CardTitle>Ocupação da semana</CardTitle>
        <CardDescription>Horários preenchidos em cada dia</CardDescription>
        <CardAction className="text-right">
          <p className="text-2xl leading-none font-semibold tracking-tight">{media}%</p>
          <p className="mt-1 text-xs text-muted-foreground">média da semana</p>
        </CardAction>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-5">
        <ul
          aria-label="Ocupação por dia da semana"
          className="flex flex-1 items-end justify-between gap-2 pt-8 sm:gap-3"
        >
          {dias.map((dia, index) => {
            const estado = estadoDe(dia, index)
            const pct = percentual(dia)
            const descricao =
              estado === "fechado"
                ? `${dia.dia}: fechado.`
                : `${dia.dia}${estado === "hoje" ? " (hoje)" : ""}: ${dia.agendados} de ${dia.capacidade} horários, ${pct}% — ${ESTADOS[estado].label.toLowerCase()}.`

            return (
              <li
                key={dia.abrev}
                tabIndex={0}
                className="group/bar relative flex min-w-0 flex-1 flex-col items-center gap-2.5 rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-ring/60"
              >
                <span className="sr-only">{descricao}</span>

                <span
                  aria-hidden
                  className={cn(
                    "pointer-events-none absolute -top-2 z-10 -translate-y-full rounded-lg bg-ink px-2.5 py-1.5 text-xs whitespace-nowrap text-white opacity-0 shadow-lg transition-opacity group-hover/bar:opacity-100 group-focus-visible/bar:opacity-100",
                    alinhamentoTooltip(index, dias.length),
                  )}
                >
                  {estado === "fechado" ? (
                    <>
                      <span className="font-medium">{dia.dia}</span> · fechado
                    </>
                  ) : (
                    <>
                      <span className="font-medium">{dia.dia}</span> · {dia.agendados}/
                      {dia.capacidade} ({pct}%)
                    </>
                  )}
                </span>

                {/* Cápsula: trilho hachurado + preenchimento */}
                <span aria-hidden className="relative h-44 w-full max-w-12">
                  <span className="pattern-hatch absolute inset-0 overflow-hidden rounded-full bg-card text-muted-foreground/70 ring-1 ring-border ring-inset">
                    {estado !== "fechado" && (
                      <span
                        className={cn(
                          "absolute inset-x-0 bottom-0 rounded-full transition-[height] duration-700",
                          ESTADOS[estado].fill,
                          estado !== "hoje" && "group-hover/bar:brightness-110",
                        )}
                        style={{ height: `${pct}%` }}
                      />
                    )}
                  </span>

                  {/* Rótulo seletivo: só o dia atual, logo acima do preenchimento */}
                  {estado === "hoje" && (
                    <span
                      className="absolute left-1/2 z-[1] -translate-x-1/2 translate-y-1/2 rounded-full border border-primary/25 bg-card px-1.5 py-0.5 text-[11px] font-semibold text-primary shadow-sm tabular-nums"
                      style={{ bottom: `${pct}%` }}
                    >
                      {pct}%
                    </span>
                  )}
                </span>

                <span
                  aria-hidden
                  className={cn(
                    "text-xs",
                    estado === "hoje" ? "font-semibold text-foreground" : "text-muted-foreground",
                  )}
                >
                  {dia.abrev}
                </span>
              </li>
            )
          })}
        </ul>

        <ul
          aria-label="Legenda"
          className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground"
        >
          {Object.values(ESTADOS).map((estado) => (
            <li key={estado.label} className="flex items-center gap-1.5">
              <span aria-hidden className={cn("size-2.5 rounded-full", estado.fill)} />
              {estado.label}
            </li>
          ))}
          <li className="flex items-center gap-1.5">
            <span
              aria-hidden
              className="pattern-hatch size-2.5 rounded-full text-muted-foreground ring-1 ring-border"
            />
            Livre
          </li>
        </ul>
      </CardContent>
    </Card>
  )
}
