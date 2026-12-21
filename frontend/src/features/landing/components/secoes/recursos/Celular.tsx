import { CalendarIcon, ChartNoAxesColumnIcon, RotateCcwIcon, UsersIcon } from "lucide-react"

import { TelasCelular } from "./TelasCelular"

/**
 * Celular com o app da Backly (frame "Celular · app Backly" no Figma).
 * A tela troca conforme o card ativo (veja TelasCelular).
 */
export function Celular() {
  return (
    <div
      data-recursos-celular
      role="img"
      aria-label="Tela do app Backly mostrando a agenda do dia, as confirmações, a recuperação de clientes e a receita recuperada"
      className="bk-celular relative z-[1] w-full rounded-[54px] bg-bk-ink p-2.5 shadow-bk-float"
    >
      <div className="flex flex-col gap-3 overflow-hidden rounded-[44px] bg-bk-canvas px-4 pt-3.5 pb-[18px]">
        {/* Barra de status */}
        <div className="flex items-center justify-between px-1.5 py-0.5 text-[13px] font-semibold text-bk-ink">
          <span>9:41</span>
          <span className="h-[11px] w-6 rounded-[3px] border-[1.2px] border-bk-ink p-[1.3px]">
            <i className="block h-full w-[70%] rounded-[1.5px] bg-bk-ink" />
          </span>
        </div>

        {/* As telas ficam empilhadas; só a ativa aparece */}
        <div className="relative h-[605px]">
          <TelasCelular />
        </div>

        {/* Abas do app */}
        <div
          aria-hidden="true"
          className="flex items-center justify-between rounded-full border border-bk-line bg-bk-surface px-[22px] py-2.5 text-bk-ink-3"
        >
          <CalendarIcon className="size-5 text-bk-accent" strokeWidth={2} />
          <UsersIcon className="size-5" strokeWidth={2} />
          <RotateCcwIcon className="size-5" strokeWidth={2} />
          <ChartNoAxesColumnIcon className="size-5" strokeWidth={2} />
        </div>
      </div>
    </div>
  )
}
