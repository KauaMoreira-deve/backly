"use client"

import { useState } from "react"

import { formatarReais } from "../../../utils/formatos"
import {
  calcularPrejuizoMensal,
  controlesSimulador,
  type CampoSimulador,
  type ValoresSimulador,
} from "../../../utils/simulador"
import { Botao } from "../../ui/Botao"

/** Como cada valor aparece na etiqueta ao lado do controle. */
const formatarValor: Record<CampoSimulador, (valor: number) => string> = {
  atendimentos: (valor) => String(valor),
  ticket: (valor) => formatarReais(valor),
  faltas: (valor) => `${valor}%`,
}

/**
 * Card "Quanto a falta custa pra você?".
 * Guarda os 3 valores no estado e recalcula o prejuízo a cada mudança.
 */
export function SimuladorPrejuizo() {
  const [valores, setValores] = useState<ValoresSimulador>({
    atendimentos: controlesSimulador.atendimentos.inicial,
    ticket: controlesSimulador.ticket.inicial,
    faltas: controlesSimulador.faltas.inicial,
  })

  const prejuizo = calcularPrejuizoMensal(valores)
  const campos = Object.keys(controlesSimulador) as CampoSimulador[]

  function alterar(campo: CampoSimulador, valor: number) {
    setValores((anteriores) => ({ ...anteriores, [campo]: valor }))
  }

  return (
    <div className="flex flex-col items-start gap-8 rounded-[32px] border border-bk-line bg-bk-surface p-6 shadow-bk-float sm:p-10">
      <div className="flex flex-col gap-2.5">
        <p className="bk-label text-bk-ink-3">Simulador de prejuízo</p>
        <h3 className="font-display bk-h3 text-bk-ink">Quanto a falta custa pra você?</h3>
      </div>

      {/* Os 3 controles deslizantes */}
      <div className="flex w-full flex-col gap-7">
        {campos.map((campo) => {
          const controle = controlesSimulador[campo]
          const valor = valores[campo]
          const preenchido = ((valor - controle.min) / (controle.max - controle.min)) * 100
          const idCampo = `simulador-${campo}`

          return (
            <div key={campo} className="flex flex-col gap-3.5">
              <div className="flex items-center justify-between">
                <label htmlFor={idCampo} className="text-sm leading-[1.4] font-medium text-bk-ink-2">
                  {controle.rotulo}
                </label>
                <output htmlFor={idCampo} className="bk-data rounded-[8px] bg-bk-sunken px-2.5 py-1 text-bk-ink">
                  {formatarValor[campo](valor)}
                </output>
              </div>
              <input
                id={idCampo}
                type="range"
                min={controle.min}
                max={controle.max}
                step={controle.passo}
                value={valor}
                onChange={(evento) => alterar(campo, Number(evento.target.value))}
                className="bk-controle"
                style={{ "--preenchido": `${preenchido}%` } as React.CSSProperties}
              />
            </div>
          )
        })}
      </div>

      <hr className="w-full border-bk-line" />

      {/* Resultado */}
      <div className="flex flex-col gap-2.5">
        <p className="bk-label text-bk-ink-3">Você perde por mês, só em faltas</p>
        <p className="flex items-baseline gap-2.5" aria-live="polite">
          <span className="font-display bk-numero text-bk-ink">{formatarReais(prejuizo)}</span>
          <span className="bk-texto text-bk-ink-3">/mês</span>
        </p>
        <p className="bk-texto-s text-bk-ink-2">
          {valores.atendimentos} atendimentos × 4 semanas × {valores.faltas}% de faltas ×{" "}
          {formatarReais(valores.ticket)}. Sem contar quem simplesmente parou de voltar.
        </p>
      </div>

      <Botao href="#precos" seta>
        Quero esse dinheiro de volta
      </Botao>
    </div>
  )
}
