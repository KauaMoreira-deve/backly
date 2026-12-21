import { cn } from "@/lib/utils"

import { recursos } from "../../../dados/conteudo"

/**
 * Os 6 cards de recursos em zigue-zague (esquerda, direita, esquerda...).
 * No desktop há 300px de espaço entre eles para o celular descer junto.
 */
export function CartoesRecursos() {
  return (
    <ol className="mt-16 flex flex-col gap-4 lg:mt-[390px] lg:gap-[300px]">
      {recursos.map((recurso) => (
        <li
          key={recurso.numero}
          data-recursos-cartao
          data-lado={recurso.lado}
          className={cn(
            "bk-recurso-cartao flex flex-col gap-2.5 rounded-[24px] border border-bk-line bg-bk-surface p-7 shadow-bk-float lg:w-[432px]",
            recurso.lado === "direita" && "lg:self-end",
          )}
        >
          <div className="flex items-baseline justify-between">
            <span className="bk-data text-bk-accent">{recurso.numero}</span>
            <span className="font-display text-[40px] leading-none tracking-[0.02em] text-bk-ink">
              {recurso.destaque}
            </span>
          </div>
          <h3 className="font-display bk-h3 text-bk-ink">{recurso.titulo}</h3>
          <p className="bk-texto text-bk-ink-2">{recurso.descricao}</p>
        </li>
      ))}
    </ol>
  )
}
