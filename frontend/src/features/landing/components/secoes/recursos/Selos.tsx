import { CheckIcon } from "lucide-react"

import { cn } from "@/lib/utils"

import { Avatar } from "../../ui/Avatar"
import { EquipeAvatares } from "../../ui/EquipeAvatares"
import { Estrelas } from "../../ui/Estrelas"

/** Classes comuns dos selos flutuantes. */
const selo = "rounded-[20px] p-4 shadow-bk-float"

/**
 * Os 3 selos em volta do celular (avaliações, cliente voltou, equipe).
 * No desktop ficam soltos em volta do celular com parallax; no celular viram uma lista.
 */
export function Selos() {
  return (
    <div className="bk-selos mt-8 flex flex-wrap justify-center gap-3 lg:pointer-events-none lg:absolute lg:inset-0 lg:z-[2] lg:mt-0 lg:block">
      {/* Avaliações no Google */}
      <div
        className={cn(
          "bk-selo-avaliacoes",
          selo,
          "flex flex-col gap-2 bg-bk-surface whitespace-nowrap lg:absolute lg:top-[37px] lg:-left-[120px]",
        )}
      >
        <Estrelas tamanho={14} />
        <span className="flex items-baseline gap-2">
          <b className="font-display bk-h3 font-normal text-bk-ink">4,9</b>
          <span className="bk-texto-s text-bk-ink-3">no Google</span>
        </span>
        <span className="bk-label text-bk-ink-3">128 avaliações</span>
      </div>

      {/* Camila remarcou */}
      <div className="bk-selo-voltou flex items-center gap-2.5 rounded-[18px] rounded-bl-[6px] bg-bk-chat px-3.5 py-3 shadow-bk-float lg:absolute lg:top-[295px] lg:-left-[164px]">
        <Avatar iniciais="CA" tom="azul" />
        <span className="flex flex-col gap-0.5 whitespace-nowrap">
          <b className="text-[15px] leading-[1.4] font-semibold text-bk-ink">Camila remarcou</b>
          <small className="bk-texto-s text-bk-ink-3">sex, 15:00 · pelo convite da Backly</small>
        </span>
        <span className="grid size-[26px] shrink-0 place-items-center rounded-full bg-bk-success-soft text-bk-success">
          <CheckIcon aria-hidden="true" className="size-[13px]" strokeWidth={2.6} />
        </span>
      </div>

      {/* Equipe */}
      <div
        className={cn(
          "bk-selo-equipe",
          selo,
          "flex flex-col gap-2.5 bg-bk-surface whitespace-nowrap lg:absolute lg:top-[639px] lg:left-[200px]",
        )}
      >
        <EquipeAvatares iniciais={["MB", "RS", "JL", "+1"]} />
        <span className="flex flex-col gap-0.5">
          <b className="text-[15px] leading-[1.4] font-semibold text-bk-ink">4 profissionais</b>
          <small className="bk-texto-s text-bk-ink-3">1 link pro salão todo</small>
        </span>
      </div>
    </div>
  )
}
