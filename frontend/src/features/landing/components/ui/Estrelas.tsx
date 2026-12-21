import { StarIcon } from "lucide-react"

type EstrelasProps = {
  /** Tamanho de cada estrela em pixels */
  tamanho: number
}

/** 5 estrelas azuis (nota do Google). */
export function Estrelas({ tamanho }: EstrelasProps) {
  return (
    <span aria-hidden="true" className="flex gap-0.5 text-bk-accent">
      {Array.from({ length: 5 }, (_, indice) => (
        <StarIcon key={indice} fill="currentColor" strokeWidth={0} style={{ width: tamanho, height: tamanho }} />
      ))}
    </span>
  )
}
