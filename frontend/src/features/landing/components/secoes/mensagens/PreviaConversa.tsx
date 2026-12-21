import { CheckIcon } from "lucide-react"

import { Avatar } from "../../ui/Avatar"
import { Horario } from "../../ui/Horario"

/** Celular branco com a conversa no WhatsApp: a mensagem já personalizada para a Camila. */
export function PreviaConversa() {
  return (
    <div
      role="img"
      aria-label="Prévia da conversa no WhatsApp: a Camila recebe o convite e agenda sexta às 15h"
      className="w-full max-w-[320px] rounded-[44px] border border-bk-line bg-bk-surface p-3 shadow-bk-float"
    >
      <div className="overflow-hidden rounded-[34px] bg-bk-canvas">
        {/* Contato */}
        <div className="flex items-center gap-3 border-b border-bk-line bg-bk-surface p-4">
          <Avatar iniciais="SB" tom="escuro" />
          <span className="flex flex-col gap-0.5">
            <b className="text-[15px] leading-[1.4] font-semibold text-bk-ink">Studio Bella</b>
            <small className="bk-texto-s text-bk-success">online</small>
          </span>
        </div>

        {/* Conversa */}
        <div className="flex flex-col gap-2.5 px-3.5 pt-4 pb-5">
          <span className="bk-label self-center rounded-full bg-bk-surface px-2.5 py-1 text-bk-ink-3">Hoje</span>

          {/* Mensagem enviada pela Backly */}
          <div className="flex max-w-[236px] flex-col gap-2 self-end rounded-[16px] rounded-br-[4px] bg-bk-chat px-3 py-2.5">
            <p className="bk-texto-s text-bk-ink">
              Oi, Camila! Faz 48 dias que você não vem por aqui 💛 Que tal renovar o corte + escova? Separei uns
              horários pra você:
            </p>
            <div className="flex flex-wrap gap-1.5">
              <Horario>Qui 10h</Horario>
              <Horario estado="selecionado">Sex 15h</Horario>
              <Horario>Sáb 9h</Horario>
            </div>
            <span className="bk-data self-end text-bk-ink-3">09:01 ✓✓</span>
          </div>

          {/* Resposta da cliente */}
          <div className="flex max-w-[236px] flex-col gap-2 self-start rounded-[16px] rounded-bl-[4px] bg-bk-surface px-3 py-2.5">
            <p className="bk-texto-s text-bk-ink">Aaah, verdade! Sexta 15h fica ótimo 😍</p>
            <span className="bk-data self-end text-bk-ink-3">09:06</span>
          </div>

          <span className="inline-flex items-center gap-1.5 self-center rounded-full bg-bk-success-soft px-3 py-1.5 text-[13px] leading-none font-semibold text-bk-success">
            <CheckIcon aria-hidden="true" className="size-[13px]" strokeWidth={2.6} />
            Agendado · sex, 15:00
          </span>
        </div>
      </div>
    </div>
  )
}
