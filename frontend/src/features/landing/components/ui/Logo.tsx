import Link from "next/link"

import { cn } from "@/lib/utils"

type LogoProps = {
  className?: string
}

/** "Backly." com o ponto azul. O tamanho padrão é o do menu (26px). */
export function Logo({ className }: LogoProps) {
  return (
    <Link
      href="/"
      aria-label="Backly, página inicial"
      className={cn("font-display text-[26px] leading-none tracking-[0.04em] text-bk-ink", className)}
    >
      Backly<span className="text-bk-accent">.</span>
    </Link>
  )
}
