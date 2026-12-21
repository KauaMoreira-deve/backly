import { cn } from "@/lib/utils"

import { DESCONTO_ANUAL } from "../../../dados/planos"
import type { Cobranca, Plano } from "../../../tipos"
import { formatarReais } from "../../../utils/formatos"
import { Botao } from "../../ui/Botao"
import { ItemCheck } from "../../ui/ItemCheck"

type CartaoPlanoProps = {
  plano: Plano
  cobranca: Cobranca
}

/** Um plano (Solo, Pro ou Rede). O plano em destaque tem fundo escuro. */
export function CartaoPlano({ plano, cobranca }: CartaoPlanoProps) {
  const escuro = plano.destaque

  // No anual, o valor mensal tem 20% de desconto
  const preco =
    plano.precoMensal === null
      ? null
      : cobranca === "anual"
        ? plano.precoMensal * (1 - DESCONTO_ANUAL)
        : plano.precoMensal

  return (
    <article className={cn("flex flex-1 flex-col gap-7 rounded-[28px] p-6 sm:p-8", escuro && "bg-bk-ink")}>
      {/* Nome e descrição */}
      <div className="flex min-h-[82px] flex-col gap-3">
        <div className="flex items-center justify-between">
          <h3 className={cn("font-display bk-h4", escuro ? "text-white" : "text-bk-ink")}>{plano.nome}</h3>
          {plano.selo && (
            <span className="bk-label rounded-full bg-bk-accent px-2.5 py-1 text-white">{plano.selo}</span>
          )}
        </div>
        <p className={cn("bk-texto-s", escuro ? "text-bk-night-text" : "text-bk-ink-2")}>{plano.descricao}</p>
      </div>

      {/* Preço */}
      {preco === null ? (
        <div className="flex min-h-[100px] flex-col gap-1.5">
          <p className="font-display bk-h3 text-bk-ink">{plano.precoTexto}</p>
          <p className="bk-texto-s text-bk-ink-3">{plano.precoDetalhe}</p>
        </div>
      ) : (
        <p className="flex min-h-[100px] items-baseline gap-2">
          <span className={cn("font-display bk-numero", escuro ? "text-white" : "text-bk-ink")}>
            {formatarReais(preco)}
          </span>
          <span className={cn("bk-texto", escuro ? "text-bk-night-text" : "text-bk-ink-3")}>/mês</span>
        </p>
      )}

      {escuro ? (
        <Botao href="#" seta larguraTotal>
          {plano.botao}
        </Botao>
      ) : (
        <Botao href="#" estilo="contorno" larguraTotal>
          {plano.botao}
        </Botao>
      )}

      <hr className={escuro ? "border-bk-night-line" : "border-bk-line"} />

      {/* O que está incluso */}
      <div className="flex flex-col gap-3">
        <p className={cn("bk-label", escuro ? "text-bk-night-text" : "text-bk-ink-3")}>Inclui</p>
        <ul className="flex flex-col gap-3">
          {plano.itens.map((item) => (
            <ItemCheck key={item} tom={escuro ? "escuro" : "claro"}>
              {item}
            </ItemCheck>
          ))}
        </ul>
      </div>
    </article>
  )
}
