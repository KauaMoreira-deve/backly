"use client"

import { useEffect, useState } from "react"
import { PauseIcon, PlayIcon, SquareIcon } from "lucide-react"
import { toast } from "sonner"

import { cn } from "@/lib/utils"

import type { ATENDIMENTO_ATUAL } from "../data/mock-dashboard"

function formatarDuracao(totalSegundos: number) {
  const h = Math.floor(totalSegundos / 3600)
  const m = Math.floor((totalSegundos % 3600) / 60)
  const s = totalSegundos % 60
  return [h, m, s].map((parte) => String(parte).padStart(2, "0")).join(":")
}

type AtendimentoEmAndamentoProps = {
  atendimento: typeof ATENDIMENTO_ATUAL
}

/**
 * Cronômetro do atendimento atual. O relógio só começa a contar no navegador
 * (depois da hidratação), então a página continua pré-renderizável.
 */
export function AtendimentoEmAndamento({ atendimento }: AtendimentoEmAndamentoProps) {
  const [segundos, setSegundos] = useState(atendimento.decorridoSegundos)
  const [rodando, setRodando] = useState(true)
  const [finalizado, setFinalizado] = useState(false)

  useEffect(() => {
    if (!rodando) return
    const id = setInterval(() => setSegundos((atual) => atual + 1), 1000)
    return () => clearInterval(id)
  }, [rodando])

  function finalizar() {
    setRodando(false)
    setFinalizado(true)
    toast.success("Atendimento finalizado", {
      description: `${atendimento.cliente} · ${Math.round(segundos / 60)} min`,
    })
  }

  const previstoSegundos = atendimento.duracaoPrevistaMin * 60
  const progresso = Math.min(100, Math.round((segundos / previstoSegundos) * 100))

  return (
    <section
      aria-labelledby="atendimento-atual-titulo"
      className="relative isolate overflow-hidden rounded-xl bg-ink p-5 text-white"
    >
      <div
        aria-hidden
        className="pattern-rings absolute inset-0 -z-10 text-primary [mask-image:radial-gradient(ellipse_at_center,transparent_15%,black_80%)]"
      />

      <div className="flex items-center justify-between gap-2">
        <h2 id="atendimento-atual-titulo" className="text-[15px] font-medium">
          Em atendimento
        </h2>
        <span
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-medium ring-1",
            finalizado
              ? "bg-white/10 text-white/70 ring-white/15"
              : "bg-primary/20 text-white ring-primary/50",
          )}
        >
          {!finalizado && (
            <span aria-hidden className="relative flex size-1.5">
              {rodando && (
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-white/70" />
              )}
              <span className="relative inline-flex size-1.5 rounded-full bg-white" />
            </span>
          )}
          {finalizado ? "Finalizado" : rodando ? "Ao vivo" : "Pausado"}
        </span>
      </div>
      <p className="mt-1 truncate text-xs text-white/60">
        {atendimento.cliente} · {atendimento.servico}
      </p>

      <p
        role="timer"
        aria-label={`Tempo de atendimento: ${formatarDuracao(segundos)}`}
        className="mt-4 text-center text-4xl font-semibold tracking-tight tabular-nums"
      >
        {formatarDuracao(segundos)}
      </p>

      <div
        role="meter"
        aria-label="Tempo previsto utilizado"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progresso}
        aria-valuetext={`${progresso}% de ${atendimento.duracaoPrevistaMin} minutos previstos`}
        className="mx-auto mt-3 h-1 w-3/4 overflow-hidden rounded-full bg-white/15"
      >
        <div className="h-full rounded-full bg-primary" style={{ width: `${progresso}%` }} />
      </div>
      <p className="mt-1.5 text-center text-[11px] text-white/50">
        previsto: {atendimento.duracaoPrevistaMin} min
      </p>

      <div className="mt-4 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => setRodando((atual) => !atual)}
          disabled={finalizado}
          aria-label={rodando ? "Pausar cronômetro" : "Retomar cronômetro"}
          className="flex size-11 items-center justify-center rounded-full bg-white text-ink transition outline-none hover:bg-white/85 focus-visible:ring-3 focus-visible:ring-white/40 disabled:opacity-40"
        >
          {rodando ? (
            <PauseIcon className="size-4 fill-current" aria-hidden />
          ) : (
            <PlayIcon className="size-4 fill-current" aria-hidden />
          )}
        </button>
        <button
          type="button"
          onClick={finalizar}
          disabled={finalizado}
          aria-label="Finalizar atendimento"
          className="flex size-11 items-center justify-center rounded-full bg-primary text-white transition outline-none hover:bg-primary/85 focus-visible:ring-3 focus-visible:ring-primary/50 disabled:opacity-40"
        >
          <SquareIcon className="size-3.5 fill-current" aria-hidden />
        </button>
      </div>
    </section>
  )
}
