import Link from "next/link"
import { PlusIcon } from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { cn } from "@/lib/utils"
import type { Cliente } from "@/features/clientes/types"
import { formatDate, formatTelefone, getInitials } from "@/features/clientes/utils"

/** Tons de avatar dentro da paleta (azul, preto, branco) — escolhidos pelo nome, sempre iguais. */
const TONS_AVATAR = [
  "bg-accent text-accent-foreground",
  "bg-ink text-white",
  "bg-primary text-white",
  "bg-muted text-foreground",
]

function tomDoAvatar(nome: string) {
  let hash = 0
  for (const letra of nome) hash = (hash * 31 + letra.charCodeAt(0)) >>> 0
  return TONS_AVATAR[hash % TONS_AVATAR.length]
}

type ClientesRecentesProps = {
  clientes: Cliente[]
  limite?: number
}

/** Reaproveita tipos e utilitários do módulo de Clientes. */
export function ClientesRecentes({ clientes, limite = 4 }: ClientesRecentesProps) {
  const recentes = [...clientes]
    .sort((a, b) => b.criadoEm.localeCompare(a.criadoEm))
    .slice(0, limite)

  return (
    <Card className="h-full gap-4 ring-0">
      <CardHeader>
        <CardTitle>Clientes recentes</CardTitle>
        <CardDescription>Últimos cadastros na sua base</CardDescription>
        <CardAction>
          <Link
            href="/dashboard/clientes"
            className="inline-flex h-8 items-center gap-1 rounded-full border border-foreground/15 px-3 text-xs font-medium transition-colors outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <PlusIcon className="size-3.5" aria-hidden />
            Novo cliente
          </Link>
        </CardAction>
      </CardHeader>

      <CardContent>
        <ul className="flex flex-col gap-4">
          {recentes.map((cliente) => {
            const completo = Boolean(cliente.email)
            return (
              <li key={cliente.id} className="flex items-center gap-3">
                <Avatar size="lg">
                  <AvatarFallback
                    className={cn("text-xs font-semibold", tomDoAvatar(cliente.nome))}
                  >
                    {getInitials(cliente.nome)}
                  </AvatarFallback>
                </Avatar>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{cliente.nome}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    <span className="font-medium text-foreground tabular-nums">
                      {formatTelefone(cliente.telefone)}
                    </span>{" "}
                    · desde {formatDate(cliente.criadoEm)}
                  </p>
                </div>

                <span
                  className={cn(
                    "shrink-0 rounded-md border px-1.5 py-0.5 text-[11px] font-medium",
                    completo
                      ? "border-primary/25 bg-primary/5 text-primary"
                      : "border-dashed border-muted-foreground/40 text-muted-foreground",
                  )}
                >
                  {completo ? "Completo" : "Sem e-mail"}
                </span>
              </li>
            )
          })}
        </ul>
      </CardContent>
    </Card>
  )
}
