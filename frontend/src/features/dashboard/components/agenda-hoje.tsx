import Link from "next/link"
import { ArrowUpRightIcon } from "lucide-react"

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { cn } from "@/lib/utils"

import type { AgendamentoHoje, StatusAgendamento } from "../data/mock-dashboard"

/** O status aparece no bloco de horário (forma/cor) e também por extenso no texto. */
const STATUS: Record<StatusAgendamento, { label: string; bloco: string; texto: string }> = {
  concluido: {
    label: "Concluído",
    bloco: "bg-muted text-muted-foreground",
    texto: "text-muted-foreground",
  },
  em_andamento: {
    label: "Em andamento",
    bloco: "bg-primary text-white shadow-[0_8px_18px_-8px] shadow-primary",
    texto: "font-medium text-primary",
  },
  confirmado: {
    label: "Confirmado",
    bloco: "bg-accent text-accent-foreground",
    texto: "text-foreground",
  },
  pendente: {
    label: "Pendente",
    bloco: "border border-dashed border-muted-foreground/50 text-foreground",
    texto: "text-muted-foreground",
  },
}

type AgendaHojeProps = {
  agendamentos: AgendamentoHoje[]
  total: number
  /** Quantos itens mostrar a partir do último concluído. */
  limite?: number
}

export function AgendaHoje({ agendamentos, total, limite = 6 }: AgendaHojeProps) {
  // Começa no último concluído para dar contexto e foca no que vem a seguir.
  const primeiroAberto = agendamentos.findIndex((a) => a.status !== "concluido")
  const inicio = Math.max(0, (primeiroAberto === -1 ? agendamentos.length : primeiroAberto) - 1)
  const visiveis = agendamentos.slice(inicio, inicio + limite)

  return (
    <Card className="flex-1 gap-4 ring-0">
      <CardHeader>
        <CardTitle>Agenda de hoje</CardTitle>
        <CardDescription>{total} atendimentos</CardDescription>
        <CardAction>
          <Link
            href="/dashboard/agendamentos"
            className="inline-flex h-8 items-center gap-1 rounded-full border border-foreground/15 px-3 text-xs font-medium transition-colors outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            Ver tudo
            <ArrowUpRightIcon className="size-3.5" aria-hidden />
          </Link>
        </CardAction>
      </CardHeader>

      <CardContent>
        <ol className="flex flex-col gap-3.5">
          {visiveis.map((agendamento) => {
            const status = STATUS[agendamento.status]
            return (
              <li key={agendamento.id} className="flex items-center gap-3">
                <time
                  className={cn(
                    "flex size-11 shrink-0 items-center justify-center rounded-xl text-[11px] font-semibold tabular-nums",
                    status.bloco,
                  )}
                >
                  {agendamento.inicio}
                </time>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{agendamento.cliente}</p>
                  {/* O serviço encurta primeiro; o status fica sempre visível. */}
                  <p className="flex min-w-0 items-center gap-1 text-xs text-muted-foreground">
                    <span className="truncate">{agendamento.servico}</span>
                    <span aria-hidden>·</span>
                    <span className={cn("shrink-0", status.texto)}>{status.label}</span>
                  </p>
                </div>
              </li>
            )
          })}
        </ol>
      </CardContent>
    </Card>
  )
}
