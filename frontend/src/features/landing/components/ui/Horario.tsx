import { cn } from "@/lib/utils"

/** Estados do componente "Slot Chip" do Figma. */
const estados = {
  padrao: "border border-bk-line bg-bk-surface text-bk-ink",
  selecionado: "border border-bk-accent bg-bk-accent text-white",
  desativado: "border border-bk-sunken bg-bk-sunken text-bk-ink-3",
}

type HorarioProps = {
  children: React.ReactNode
  estado?: keyof typeof estados
}

/** Chip de horário ou resposta rápida: "Sex 15h", "Confirmo"... */
export function Horario({ children, estado = "padrao" }: HorarioProps) {
  return (
    <span
      className={cn("inline-flex rounded-[10px] px-3 py-2 text-[13px] leading-none font-semibold", estados[estado])}
    >
      {children}
    </span>
  )
}
