import { cn } from "@/lib/utils"

import { Avatar } from "./Avatar"

/** Cor de cada avatar, na ordem: azul, preto e o resto cinza. */
const tons = ["azul", "escuro", "neutro", "neutro"] as const

type EquipeAvataresProps = {
  /** Iniciais de cada pessoa, ex.: ["MB", "RS", "JL", "+1"] */
  iniciais: string[]
}

/** Avatares da equipe, um em cima do outro. */
export function EquipeAvatares({ iniciais }: EquipeAvataresProps) {
  return (
    <span aria-hidden="true" className="flex">
      {iniciais.map((sigla, indice) => (
        <Avatar
          key={sigla}
          iniciais={sigla}
          tom={tons[indice] ?? "neutro"}
          tamanho={32}
          // O primeiro fica por cima dos outros, como no Figma
          className={cn("relative ring-[2.5px] ring-bk-surface", indice > 0 && "-ml-2")}
          style={{ zIndex: iniciais.length - indice }}
        />
      ))}
    </span>
  )
}
