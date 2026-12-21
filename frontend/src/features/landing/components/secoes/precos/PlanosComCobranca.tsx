"use client"

import { useState } from "react"

import { cn } from "@/lib/utils"

import { planos } from "../../../dados/planos"
import type { Cobranca } from "../../../tipos"
import { CartaoPlano } from "./CartaoPlano"

type PlanosComCobrancaProps = {
  /** Título da seção (vem pronto do servidor) */
  children: React.ReactNode
}

/**
 * Seletor Mensal/Anual + os 3 planos.
 * O estado `cobranca` fica aqui porque o seletor e os preços precisam dele.
 */
export function PlanosComCobranca({ children }: PlanosComCobrancaProps) {
  const [cobranca, setCobranca] = useState<Cobranca>("mensal")

  return (
    <>
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div>{children}</div>

        {/* Seletor Mensal / Anual */}
        <div
          role="group"
          aria-label="Forma de cobrança"
          className="flex gap-1 self-start rounded-full bg-bk-sunken p-1 lg:mb-1 lg:self-auto"
        >
          <OpcaoCobranca ativa={cobranca === "mensal"} onClick={() => setCobranca("mensal")}>
            Mensal
          </OpcaoCobranca>
          <OpcaoCobranca ativa={cobranca === "anual"} onClick={() => setCobranca("anual")}>
            Anual
            <span className="rounded-full bg-bk-accent-soft px-2 py-0.5 text-[13px] font-semibold text-bk-accent">
              −20%
            </span>
          </OpcaoCobranca>
        </div>
      </div>

      {/* Os 3 planos lado a lado, dentro de uma moldura branca */}
      <div className="mt-14 flex flex-col gap-2 rounded-[36px] border border-bk-line bg-bk-surface p-2 lg:flex-row">
        {planos.map((plano) => (
          <CartaoPlano key={plano.nome} plano={plano} cobranca={cobranca} />
        ))}
      </div>
    </>
  )
}

type OpcaoCobrancaProps = {
  ativa: boolean
  onClick: () => void
  children: React.ReactNode
}

function OpcaoCobranca({ ativa, onClick, children }: OpcaoCobrancaProps) {
  return (
    <button
      type="button"
      aria-pressed={ativa}
      onClick={onClick}
      className={cn(
        "flex cursor-pointer items-center gap-2 rounded-full px-[18px] py-2.5 text-sm leading-none font-semibold transition-colors",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bk-accent",
        ativa ? "bg-bk-surface text-bk-ink shadow-bk-lift" : "text-bk-ink-2 hover:text-bk-ink",
      )}
    >
      {children}
    </button>
  )
}
