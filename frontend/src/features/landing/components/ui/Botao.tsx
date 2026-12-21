import Link from "next/link"
import { ArrowRightIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Os 4 estilos de botão do Figma (componente "Button"):
 * - primario: azul, texto branco
 * - escuro:   preto, texto branco (menu do topo)
 * - claro:    branco com borda
 * - contorno: transparente com borda preta (planos Solo e Rede)
 */
const estilos = {
  primario: "bg-bk-accent text-white hover:bg-[#0058db]",
  escuro: "bg-bk-ink text-white hover:bg-[#25282d]",
  claro: "border border-bk-line bg-bk-surface text-bk-ink hover:bg-bk-sunken",
  contorno: "border-[1.5px] border-bk-ink text-bk-ink hover:bg-bk-ink/5",
}

const tamanhos = {
  md: "gap-2.5 px-[26px] py-4 text-base [&_svg]:size-[18px]",
  sm: "gap-2 px-4 py-2.5 text-sm [&_svg]:size-4",
}

type BotaoProps = {
  href: string
  children: React.ReactNode
  estilo?: keyof typeof estilos
  tamanho?: keyof typeof tamanhos
  /** Mostra a setinha → depois do texto */
  seta?: boolean
  /** Ocupa toda a largura disponível (botões dos planos) */
  larguraTotal?: boolean
  className?: string
}

/** Botão em formato de pílula. Como sempre leva a algum lugar, é um link. */
export function Botao({
  href,
  children,
  estilo = "primario",
  tamanho = "md",
  seta = false,
  larguraTotal = false,
  className,
}: BotaoProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center rounded-full font-body leading-none font-semibold whitespace-nowrap transition-colors",
        "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-bk-accent",
        estilos[estilo],
        tamanhos[tamanho],
        larguraTotal && "w-full",
        className,
      )}
    >
      {children}
      {seta && <ArrowRightIcon aria-hidden="true" strokeWidth={2} />}
    </Link>
  )
}
