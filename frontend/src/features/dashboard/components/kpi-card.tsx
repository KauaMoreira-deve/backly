import Link from "next/link"
import { ArrowUpRightIcon, TrendingDownIcon, TrendingUpIcon } from "lucide-react"
import { cn } from "@/lib/utils"

import type { Delta, Kpi } from "../data/mock-dashboard"

type KpiCardProps = {
  kpi: Kpi
  href: string
  /** Card de destaque: gradiente azul com anéis decorativos. */
  hero?: boolean
}

/**
 * Card de indicador: título + seta circular, número grande e a variação
 * (sinal + ícone + texto — a cor nunca é o único sinal).
 */
export function KpiCard({ kpi, href, hero = false }: KpiCardProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group/kpi relative isolate flex min-h-44 flex-col overflow-hidden rounded-xl p-5 outline-none transition-shadow focus-visible:ring-3 focus-visible:ring-ring/60",
        hero
          ? "bg-linear-to-br from-primary to-accent-foreground text-white shadow-[0_20px_40px_-20px] shadow-primary/70"
          : "bg-card text-card-foreground hover:shadow-[0_12px_32px_-16px] hover:shadow-foreground/20",
      )}
    >
      {hero && (
        <div
          aria-hidden
          className="pattern-rings absolute inset-0 -z-10 text-white/40 [mask-image:linear-gradient(to_bottom_left,black,transparent_70%)]"
        />
      )}

      <div className="flex items-start justify-between gap-3">
        <p className="text-[15px] leading-snug font-medium">{kpi.label}</p>
        <span
          className={cn(
            "flex size-9 shrink-0 items-center justify-center rounded-full transition-transform duration-300 group-hover/kpi:rotate-45",
            hero ? "bg-white text-primary" : "border border-foreground/15",
          )}
        >
          <ArrowUpRightIcon className="size-4" aria-hidden />
        </span>
      </div>

      <p className="mt-auto pt-4 text-4xl font-semibold tracking-tight @5xl:text-5xl">
        {kpi.valor}
      </p>

      <DeltaLinha delta={kpi.delta} hero={hero} />
    </Link>
  )
}

function DeltaLinha({ delta, hero }: { delta: Delta; hero: boolean }) {
  const Icon = delta.direcao === "up" ? TrendingUpIcon : TrendingDownIcon
  const tom = hero ? "text-white/85" : delta.positivo ? "text-primary" : "text-destructive"

  return (
    <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
      <span
        className={cn(
          "inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 font-semibold",
          hero ? "border-white/30" : "border-current/25",
          tom,
        )}
      >
        <Icon className="size-3.5" aria-hidden />
        {delta.valor}
        <span className="sr-only">{delta.positivo ? "(melhora)" : "(piora)"}</span>
      </span>
      <span className={tom}>{delta.periodo}</span>
    </p>
  )
}
