import { cn } from "@/lib/utils"

type RotuloSecaoProps = {
  /** Horário da "agenda", ex.: "09:00" */
  hora: string
  titulo: string
  /** Em fundo escuro o título fica num cinza mais claro */
  tom?: "claro" | "escuro"
  className?: string
}

/**
 * Rótulo de seção no formato de horário de agenda: [09:00] O PROBLEMA.
 * A página inteira lê como um dia na agenda: 09:00, 10:30, 13:00...
 */
export function RotuloSecao({ hora, titulo, tom = "claro", className }: RotuloSecaoProps) {
  return (
    <p className={cn("flex items-center gap-3", className)}>
      <span className="bk-label rounded-full border border-bk-accent px-[9px] py-1 text-bk-accent">{hora}</span>
      <span className={cn("bk-label", tom === "claro" ? "text-bk-ink-3" : "text-bk-night-text")}>{titulo}</span>
    </p>
  )
}
