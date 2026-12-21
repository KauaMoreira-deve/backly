import Image from "next/image"

import { cn } from "@/lib/utils"

import { imagemExiste, imagens } from "../../../utils/imagens"
import { Botao } from "../../ui/Botao"
import { RotuloSecao } from "../../ui/RotuloSecao"

/** Círculos decorativos ("Motivo · volta" no Figma). */
function Circulo({ tamanho, tracejado, className }: { tamanho: number; tracejado?: boolean; className: string }) {
  return (
    <svg
      aria-hidden="true"
      width={tamanho}
      height={tamanho}
      viewBox={`0 0 ${tamanho} ${tamanho}`}
      className={cn("pointer-events-none absolute", className)}
    >
      <circle
        cx={tamanho / 2}
        cy={tamanho / 2}
        r={tamanho / 2 - 1}
        fill="none"
        stroke="var(--color-bk-ink)"
        strokeWidth={1.5}
        strokeDasharray={tracejado ? "6 7" : undefined}
      />
    </svg>
  )
}

/** 20:00 · Chamada final — "Pare de perder cliente que já era seu." com as duas mãos. */
export function ChamadaFinal() {
  const temMaoEmpresario = imagemExiste(imagens.maoEmpresario)
  const temMaoBumerangue = imagemExiste(imagens.maoBumerangue)

  return (
    <section className="pb-20 lg:pb-[120px]">
      <div className="relative mx-auto max-w-[1440px] overflow-hidden rounded-[40px] bg-bk-canvas px-4 pt-24 pb-28 lg:min-h-[954px] lg:pt-[225px]">
        {/* No celular os dois círculos de cima ficariam em cima do título, então só aparecem no desktop */}
        <Circulo tamanho={560} className="-top-[131px] -right-[260px] hidden lg:block" />
        <Circulo tamanho={420} tracejado className="-top-[61px] -right-[190px] hidden lg:block" />
        <Circulo tamanho={360} tracejado className="-bottom-[319px] -left-[170px]" />

        {/* Mão do empresário (esquerda) e mão com o bumerangue (direita) */}
        {temMaoEmpresario && (
          <Image
            src={imagens.maoEmpresario}
            alt=""
            width={658}
            height={329}
            className="pointer-events-none absolute top-[431px] left-0 hidden w-[min(519px,36vw)] lg:block"
          />
        )}
        {temMaoBumerangue && (
          <Image
            src={imagens.maoBumerangue}
            alt=""
            width={732}
            height={492}
            className="pointer-events-none absolute top-[225px] right-0 hidden w-[min(500px,35vw)] lg:block"
          />
        )}

        <div className="relative flex flex-col items-center text-center">
          <RotuloSecao hora="20:00" titulo="Fechamento do dia" />

          <h2 className="mt-8 max-w-[1200px] font-display bk-titulo-chamada text-bk-ink">
            Pare de perder cliente <em className="text-bk-accent not-italic">que já</em> era{" "}
            <em className="text-bk-accent not-italic">seu</em>.
          </h2>

          <p className="mt-12 max-w-[800px] bk-texto-l text-bk-ink-2 lg:mt-[196px]">
            Configure em 5 minutos e veja as primeiras clientes voltarem ainda esta semana.
          </p>

          <div className="mt-8 flex flex-col items-center gap-4">
            <Botao href="#precos" estilo="claro" seta>
              Começar teste grátis
            </Botao>
            <p className="bk-texto-s text-bk-ink-2">14 dias grátis · Sem cartão de crédito</p>
          </div>
        </div>
      </div>
    </section>
  )
}
