import { CheckIcon, RotateCcwIcon } from "lucide-react"

import { Avatar } from "../../ui/Avatar"
import { Horario } from "../../ui/Horario"

/** Classes comuns dos cards brancos da história. */
const cartaoBranco = "rounded-[20px] border border-bk-line bg-bk-surface shadow-bk-float"

/** Momento 1 · a Backly percebe que a Camila passou do tempo de costume. */
export function CartaoPercebeu() {
  return (
    <div className={`${cartaoBranco} flex flex-col gap-4 p-[18px]`}>
      <div className="flex items-center gap-3">
        <Avatar iniciais="CA" />
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <b className="text-[15px] leading-[1.4] font-semibold text-bk-ink">Camila Alves</b>
          <span className="bk-texto-s text-bk-ink-3">Corte + escova</span>
        </div>
        <span className="bk-label rounded-full bg-bk-sunken px-2 py-1 text-bk-ink-3">Sumida</span>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between bk-texto-s text-bk-ink-3">
          <span>Costuma voltar a cada</span>
          <span className="bk-data text-bk-ink">30 dias</span>
        </div>
        {/* 5 tracinhos no prazo + 3 azuis de atraso */}
        <div aria-hidden="true" className="flex gap-[3px]">
          {Array.from({ length: 8 }, (_, indice) => (
            <i key={indice} className={`h-1.5 flex-1 rounded-[3px] ${indice < 5 ? "bg-bk-muted" : "bg-bk-accent"}`} />
          ))}
        </div>
      </div>

      <p className="bk-data text-bk-accent">+18 dias além do normal</p>
    </div>
  )
}

/** Momento 2 · o convite que sai pelo WhatsApp. */
export function BalaoConvite() {
  return (
    <div className="flex flex-col gap-3 rounded-[20px] rounded-bl-[6px] bg-bk-chat p-4 shadow-bk-float">
      <p className="bk-texto-s text-bk-ink">
        Oi, Camila! Faz um tempinho que você não aparece 💛 Separei uns horários pra você essa semana:
      </p>
      <div className="flex flex-wrap gap-1.5">
        <Horario>Qui 10h</Horario>
        <Horario estado="selecionado">Sex 15h</Horario>
        <Horario>Sáb 9h</Horario>
      </div>
      <span className="bk-data self-end text-bk-ink-3">enviado pela Backly · 09:01</span>
    </div>
  )
}

/** Momento 3 · a Camila aparece na agenda de sexta. */
export function CartaoAgenda() {
  return (
    <div className={`${cartaoBranco} flex flex-col gap-2.5 p-[18px]`}>
      <div className="flex items-center justify-between">
        <b className="text-[15px] leading-[1.4] font-semibold text-bk-ink">Sexta-feira</b>
        <span className="bk-data text-bk-ink-3">3 horários</span>
      </div>

      <div className="flex items-center gap-2.5">
        <time className="bk-data text-bk-ink-3">14:00</time>
        <span className="flex-1 rounded-[10px] bg-bk-sunken px-2.5 py-[9px] bk-texto-s text-bk-ink-3">
          Juliana · Coloração
        </span>
      </div>

      <div className="flex items-center gap-2.5">
        <time className="bk-data text-bk-accent">15:00</time>
        <span className="flex flex-1 items-center justify-between gap-2 rounded-[10px] border border-bk-accent bg-bk-accent-soft px-2.5 py-[11px] text-[13px] leading-none font-semibold text-bk-ink">
          Camila Alves
          <CheckIcon aria-hidden="true" className="size-3.5 text-bk-accent" strokeWidth={2.4} />
        </span>
      </div>

      <div className="flex items-center gap-2.5">
        <time className="bk-data text-bk-ink-3">16:00</time>
        <span className="flex-1 rounded-[10px] border border-dashed border-bk-line px-2.5 py-[9px] bk-texto-s text-bk-ink-3">
          Livre
        </span>
      </div>
    </div>
  )
}

/** Momento 4 · o dinheiro que voltou. */
export function CartaoVoltou() {
  return (
    <div className="flex flex-col gap-2.5 rounded-[20px] bg-bk-accent p-[22px] text-white shadow-bk-float">
      <div className="flex items-center justify-between text-white/75">
        <span className="bk-label">Voltou pro caixa</span>
        <RotateCcwIcon aria-hidden="true" className="size-[18px] text-white" strokeWidth={2} />
      </div>
      <p className="font-display text-[46px] leading-none tracking-[0.02em]">+R$ 120</p>
      <p className="bk-texto-s text-white/80">E você não precisou mandar nenhuma mensagem.</p>
    </div>
  )
}
