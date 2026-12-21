import { Fragment } from "react"
import { RotateCcwIcon } from "lucide-react"

import { cn } from "@/lib/utils"

import { segmentos } from "../../../dados/conteudo"

/** Faixa "Feito para quem vive de agenda" com os tipos de negócio passando. */
export function Segmentos() {
  // Duas cópias da lista para a animação dar a volta sem emenda
  const listaDupla = [...segmentos, ...segmentos]

  return (
    <section
      aria-label="Segmentos atendidos"
      className="flex flex-col items-center gap-6 overflow-hidden border-y border-bk-line pt-10 pb-[41px]"
    >
      <p className="bk-label text-bk-ink-3">Feito para quem vive de agenda</p>

      <div aria-hidden="true" className="bk-faixa flex w-max items-center gap-9">
        {listaDupla.map((segmento, indice) => (
          <Fragment key={indice}>
            {/* Um sim, um não: os pares ficam em cinza */}
            <span
              className={cn(
                "font-display bk-texto-faixa whitespace-nowrap",
                indice % 2 === 0 ? "text-bk-ink" : "text-bk-ink-3",
              )}
            >
              {segmento}
            </span>
            <RotateCcwIcon className="size-6 shrink-0 text-bk-accent" strokeWidth={2} />
          </Fragment>
        ))}
      </div>

      {/* Versão sem animação para leitores de tela */}
      <ul className="sr-only">
        {segmentos.map((segmento) => (
          <li key={segmento}>{segmento}</li>
        ))}
      </ul>
    </section>
  )
}
