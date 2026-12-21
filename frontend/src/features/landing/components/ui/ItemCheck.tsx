import { CheckIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Cor da bolinha do check (componente "Check Item" do Figma):
 * - claro:  bolinha azul clarinha (fundo creme ou branco)
 * - branco: bolinha branca (fundo azul claro da seção Mensagens)
 * - escuro: bolinha azul e texto branco (plano Pro)
 */
const tons = {
  claro: { bolinha: "bg-bk-accent-soft text-bk-accent", texto: "text-bk-ink" },
  branco: { bolinha: "bg-bk-surface text-bk-accent", texto: "text-bk-ink" },
  escuro: { bolinha: "bg-bk-accent text-white", texto: "text-white" },
}

type ItemCheckProps = {
  children: React.ReactNode
  tom?: keyof typeof tons
}

export function ItemCheck({ children, tom = "claro" }: ItemCheckProps) {
  return (
    <li className="flex items-start gap-3">
      <span className={cn("mt-0.5 grid size-[22px] shrink-0 place-items-center rounded-full", tons[tom].bolinha)}>
        <CheckIcon aria-hidden="true" className="size-[13px]" strokeWidth={2.6} />
      </span>
      <span className={cn("bk-texto", tons[tom].texto)}>{children}</span>
    </li>
  )
}
