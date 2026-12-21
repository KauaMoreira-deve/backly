"use client"

import { useState } from "react"

import { cn } from "@/lib/utils"

type InterruptorProps = {
  /** Começa ligado ou desligado */
  ligadoInicial?: boolean
  /** Texto lido por leitores de tela, ex.: "Ativo" */
  rotulo: string
}

/**
 * Chave liga/desliga (componente "Toggle" do Figma).
 * É um Client Component porque guarda o próprio estado com `useState`.
 */
export function Interruptor({ ligadoInicial = true, rotulo }: InterruptorProps) {
  const [ligado, setLigado] = useState(ligadoInicial)

  return (
    <button
      type="button"
      role="switch"
      aria-checked={ligado}
      aria-label={rotulo}
      onClick={() => setLigado((valorAtual) => !valorAtual)}
      className={cn(
        "relative h-6 w-10 shrink-0 cursor-pointer rounded-full transition-colors",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bk-accent",
        ligado ? "bg-bk-accent" : "bg-bk-muted",
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "absolute top-[3px] left-[3px] size-[18px] rounded-full bg-white shadow-bk-lift transition-transform",
          ligado && "translate-x-4",
        )}
      />
    </button>
  )
}
