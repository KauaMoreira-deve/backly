import { RotateCcwIcon } from "lucide-react"

import { BalaoConvite, CartaoAgenda, CartaoPercebeu, CartaoVoltou } from "./CartoesCamila"

/**
 * Os 4 momentos da história. `escada` é o desnível de cada card no Figma
 * (eles começam desalinhados e se alinham com a rolagem).
 */
const momentos = [
  { legenda: "Dia 48 · 09:00", acao: "percebeu", escada: 40, cartao: <CartaoPercebeu /> },
  { legenda: "09:01 · WhatsApp", acao: "convidou", escada: 0, cartao: <BalaoConvite /> },
  { legenda: "09:07 · Agenda", acao: "remarcou", escada: 60, cartao: <CartaoAgenda /> },
  { legenda: "Sex · 15:40", acao: "voltou", escada: 18, cartao: <CartaoVoltou /> },
]

/**
 * Linha do tempo com os 4 cards.
 * Desktop: 4 colunas em cima de uma linha tracejada azul.
 * Celular: carrossel lateral (arrasta para o lado).
 */
export function HistoriaCamila() {
  return (
    <div
      data-hero-historia
      aria-label="A volta da Camila, em quatro momentos"
      className="bk-hero-historia relative mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 lg:mt-[clamp(48px,10vh,100px)] lg:grid lg:grid-cols-4 lg:gap-0 lg:overflow-visible lg:pb-0"
    >
      {/* Linha tracejada + ícone de "volta" no fim (só no desktop) */}
      <div
        aria-hidden="true"
        className="absolute top-[5.25px] right-5 left-1.5 hidden h-[1.5px] bg-[repeating-linear-gradient(90deg,var(--color-bk-accent)_0_4px,transparent_4px_8px)] lg:block"
      >
        <span className="bk-hero-preenchido absolute inset-0 bg-bk-accent" />
        <RotateCcwIcon className="absolute -top-[9.25px] -right-5 size-5 bg-bk-canvas text-bk-accent" strokeWidth={2} />
      </div>

      {momentos.map((momento) => (
        <article
          key={momento.acao}
          data-hero-momento
          style={{ "--escada": `${momento.escada}px` } as React.CSSProperties}
          className="bk-hero-momento relative w-[min(78%,300px)] shrink-0 snap-start lg:w-auto lg:pr-9"
        >
          {/* Marco da linha do tempo */}
          <span
            aria-hidden="true"
            className="bk-hero-marco relative z-10 hidden size-3 rounded-full border-[1.5px] border-bk-accent bg-bk-canvas transition-colors duration-300 lg:block"
          />

          <div className="bk-hero-corpo flex flex-col gap-3.5 lg:mt-[calc(24px+var(--escada))]">
            <p className="bk-label text-bk-accent">
              {momento.legenda} <span className="text-bk-ink-3">· {momento.acao}</span>
            </p>
            {momento.cartao}
          </div>
        </article>
      ))}
    </div>
  )
}
