"use client"

import { useState } from "react"
import { CheckIcon, Clock3Icon } from "lucide-react"
import { toast } from "sonner"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

import type { PROXIMO_ATENDIMENTO } from "../data/mock-dashboard"

type ProximoAtendimentoProps = {
  atendimento: typeof PROXIMO_ATENDIMENTO
}

export function ProximoAtendimento({ atendimento }: ProximoAtendimentoProps) {
  const [confirmado, setConfirmado] = useState(false)

  function confirmar() {
    setConfirmado(true)
    toast.success("Presença confirmada", {
      description: `${atendimento.cliente} · ${atendimento.inicio}`,
    })
  }

  return (
    <Card className="h-full gap-3 ring-0">
      <CardHeader>
        <CardTitle>Próximo atendimento</CardTitle>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col">
        <span className="mb-2.5 inline-flex w-fit items-center gap-1 rounded-full bg-accent px-2 py-0.5 text-xs font-medium whitespace-nowrap text-accent-foreground">
          <Clock3Icon className="size-3" aria-hidden />
          {atendimento.faltam}
        </span>
        <p className="text-[22px] leading-tight font-semibold tracking-tight text-primary">
          {atendimento.servico} com {atendimento.cliente}
        </p>
        <dl className="mt-3 space-y-1 text-sm text-muted-foreground">
          <div className="flex gap-1">
            <dt>Horário:</dt>
            <dd className="font-medium text-foreground tabular-nums">
              {atendimento.inicio} – {atendimento.fim}
            </dd>
          </div>
          <div className="flex gap-1">
            <dt>Com:</dt>
            <dd className="font-medium text-foreground">
              {atendimento.profissional} · {atendimento.valor}
            </dd>
          </div>
        </dl>

        <div className="mt-auto pt-5">
          <button
            type="button"
            onClick={confirmar}
            disabled={confirmado}
            className={cn(
              "flex h-11 w-full items-center justify-center gap-2 rounded-full text-sm font-medium transition outline-none focus-visible:ring-3 focus-visible:ring-ring/60",
              confirmado
                ? "bg-muted text-foreground"
                : "bg-linear-to-r from-primary to-accent-foreground text-white shadow-[0_10px_24px_-12px] shadow-primary hover:brightness-110",
            )}
          >
            {confirmado ? (
              <>
                <CheckIcon className="size-4" aria-hidden />
                Presença confirmada
              </>
            ) : (
              "Confirmar presença"
            )}
          </button>
        </div>
      </CardContent>
    </Card>
  )
}
