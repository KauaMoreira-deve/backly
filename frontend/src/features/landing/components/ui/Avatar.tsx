import { cn } from "@/lib/utils"

const tons = {
  neutro: "bg-bk-sunken text-bk-ink-2",
  azul: "bg-bk-accent-soft text-bk-accent",
  escuro: "bg-bk-ink text-white",
}

type AvatarProps = {
  /** Iniciais, ex.: "CA" */
  iniciais: string
  tom?: keyof typeof tons
  /** Tamanho em pixels (padrão 36) */
  tamanho?: number
  className?: string
  style?: React.CSSProperties
}

/** Bolinha com as iniciais da cliente. */
export function Avatar({ iniciais, tom = "neutro", tamanho = 36, className, style }: AvatarProps) {
  return (
    <span
      className={cn("grid shrink-0 place-items-center rounded-full text-[13px] font-semibold", tons[tom], className)}
      style={{ width: tamanho, height: tamanho, ...style }}
    >
      {iniciais}
    </span>
  )
}
