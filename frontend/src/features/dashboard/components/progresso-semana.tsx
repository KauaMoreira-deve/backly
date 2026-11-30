import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { cn } from "@/lib/utils"

import type { StatusResumo } from "../data/mock-dashboard"

// Geometria do semicírculo (unidades do viewBox).
const R = 80
const ESPESSURA = 26
const CX = 100
const CY = 100
const ARCO = `M ${CX - R} ${CY} A ${R} ${R} 0 0 1 ${CX + R} ${CY}`
/** Quanto a ponta arredondada avança, em unidades de `pathLength` (0–100). */
const PONTA = (ESPESSURA / 2 / (Math.PI * R)) * 100
const BRECHA = 1.4
const HATCH_ID = "progresso-semana-hatch"

type Segmento = {
  id: StatusResumo["id"]
  label: string
  valor: number
  /** Classe de cor do traço; `null` = hachurado. */
  traco: string | null
  amostra: string
}

const APARENCIA: Partial<Record<StatusResumo["id"], Pick<Segmento, "traco" | "amostra">>> = {
  concluidos: { traco: "stroke-primary", amostra: "bg-primary" },
  confirmados: { traco: "stroke-chart-2", amostra: "bg-chart-2" },
  pendentes: { traco: null, amostra: "pattern-hatch bg-muted text-muted-foreground ring-1 ring-border" },
}

/**
 * Converte valores em traços ao longo do arco (0–100). Cada traço é encurtado
 * pelas pontas arredondadas, assim a área visível respeita a proporção real
 * e sobra uma brecha uniforme entre os segmentos.
 */
function calcularTracos(segmentos: Segmento[], total: number) {
  const tracos: (Segmento & { dasharray: string; dashoffset: number })[] = []
  let acumulado = 0

  segmentos.forEach((segmento, index) => {
    const inicio = (acumulado / total) * 100
    acumulado += segmento.valor
    const fim = (acumulado / total) * 100

    const visivelInicio = inicio + (index === 0 ? 0 : BRECHA / 2)
    const visivelFim = fim - (index === segmentos.length - 1 ? 0 : BRECHA / 2)
    const comprimento = Math.max(0.001, visivelFim - visivelInicio - 2 * PONTA)

    tracos.push({
      ...segmento,
      dasharray: `${comprimento} 200`,
      dashoffset: -(visivelInicio + PONTA),
    })
  })

  return tracos
}

/**
 * Medidor semicircular segmentado: concluídos, confirmados e pendentes da semana.
 * Os segmentos têm pontas arredondadas compensadas para manter a proporção real;
 * os valores exatos ficam na legenda e no texto para leitores de tela.
 */
export function ProgressoSemana({ status }: { status: StatusResumo[] }) {
  const segmentos: Segmento[] = status
    .filter((item) => APARENCIA[item.id])
    .map((item) => ({ ...item, ...APARENCIA[item.id]! }))

  const total = segmentos.reduce((soma, s) => soma + s.valor, 0)
  const concluidos = segmentos.find((s) => s.id === "concluidos")?.valor ?? 0
  const pct = total === 0 ? 0 : Math.round((concluidos / total) * 100)
  const cancelados = status.find((s) => s.id === "cancelados")?.valor ?? 0

  const tracos = total === 0 ? [] : calcularTracos(segmentos, total)

  return (
    <Card className="h-full gap-3 ring-0">
      <CardHeader>
        <CardTitle>Progresso da semana</CardTitle>
        <CardDescription>{total} agendamentos ativos</CardDescription>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col items-center justify-center gap-4">
        <p className="sr-only">
          {pct}% concluídos.{" "}
          {segmentos.map((s) => `${s.label}: ${s.valor}.`).join(" ")} Cancelados: {cancelados}.
        </p>

        <div className="relative w-full max-w-72" aria-hidden>
          <svg viewBox="0 0 200 108" className="w-full overflow-visible">
            <defs>
              <pattern
                id={HATCH_ID}
                width="6"
                height="6"
                patternUnits="userSpaceOnUse"
                patternTransform="rotate(45)"
              >
                <rect width="6" height="6" className="fill-muted" />
                <rect width="2" height="6" className="fill-muted-foreground/60" />
              </pattern>
            </defs>
            {tracos.map((traco) => (
              <path
                key={traco.id}
                d={ARCO}
                pathLength={100}
                fill="none"
                strokeWidth={ESPESSURA}
                strokeLinecap="round"
                strokeDasharray={traco.dasharray}
                strokeDashoffset={traco.dashoffset}
                className={traco.traco ?? undefined}
                stroke={traco.traco ? undefined : `url(#${HATCH_ID})`}
              />
            ))}
          </svg>

          <div className="absolute inset-x-0 bottom-0 flex flex-col items-center">
            <p className="text-4xl leading-none font-semibold tracking-tight">{pct}%</p>
            <p className="mt-1 text-xs text-muted-foreground">concluídos</p>
          </div>
        </div>

        <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1.5 text-xs text-muted-foreground">
          {segmentos.map((segmento) => (
            <li key={segmento.id} className="flex items-center gap-1.5">
              <span aria-hidden className={cn("size-2.5 rounded-full", segmento.amostra)} />
              {segmento.label}
              <span className="font-medium text-foreground tabular-nums">{segmento.valor}</span>
            </li>
          ))}
        </ul>

        <p className="text-[11px] text-muted-foreground">
          {cancelados} cancelados não entram no cálculo
        </p>
      </CardContent>
    </Card>
  )
}
