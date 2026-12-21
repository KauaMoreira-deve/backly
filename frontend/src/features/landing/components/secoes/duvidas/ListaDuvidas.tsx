"use client"

import { useState } from "react"
import { MinusIcon, PlusIcon } from "lucide-react"

import { cn } from "@/lib/utils"

import { duvidas } from "../../../dados/conteudo"

/**
 * Perguntas frequentes (componente "FAQ Item" do Figma).
 * Guarda no estado quais perguntas estão abertas. A primeira começa aberta.
 */
export function ListaDuvidas() {
  const [abertas, setAbertas] = useState<number[]>([0])

  function alternar(indice: number) {
    setAbertas((atuais) => (atuais.includes(indice) ? atuais.filter((i) => i !== indice) : [...atuais, indice]))
  }

  return (
    <div className="border-b border-bk-line">
      {duvidas.map((duvida, indice) => {
        const aberta = abertas.includes(indice)
        const idResposta = `resposta-duvida-${indice}`

        return (
          <div key={duvida.pergunta} className="border-t border-bk-line">
            <h3>
              <button
                type="button"
                aria-expanded={aberta}
                aria-controls={idResposta}
                onClick={() => alternar(indice)}
                className="flex w-full cursor-pointer items-center gap-6 py-6 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bk-accent"
              >
                <span className="flex-1 text-lg leading-[1.4] font-semibold tracking-[-0.005em] text-bk-ink">
                  {duvida.pergunta}
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "grid size-9 shrink-0 place-items-center rounded-full transition-colors",
                    aberta ? "bg-bk-ink text-white" : "border border-bk-line text-bk-ink",
                  )}
                >
                  {aberta ? (
                    <MinusIcon className="size-4" strokeWidth={2} />
                  ) : (
                    <PlusIcon className="size-4" strokeWidth={2} />
                  )}
                </span>
              </button>
            </h3>

            <div id={idResposta} hidden={!aberta} className="-mt-3 pr-[60px] pb-6">
              <p className="bk-texto text-bk-ink-2">{duvida.resposta}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
