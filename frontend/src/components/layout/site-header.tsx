"use client"

import { useState } from "react"
import {
  BellIcon,
  CalendarCheckIcon,
  CalendarXIcon,
  UserPlusIcon,
  type LucideIcon,
} from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { BuscaRapida } from "@/components/layout/busca-rapida"

type Notificacao = {
  id: string
  titulo: string
  descricao: string
  quando: string
  icon: LucideIcon
}

const NOTIFICACOES: Notificacao[] = [
  {
    id: "n1",
    titulo: "Agendamento confirmado",
    descricao: "Mariana Conceição confirmou a coloração das 14:30.",
    quando: "há 5 min",
    icon: CalendarCheckIcon,
  },
  {
    id: "n2",
    titulo: "Novo cliente",
    descricao: "Ana Beatriz Souza foi cadastrada.",
    quando: "há 2 h",
    icon: UserPlusIcon,
  },
  {
    id: "n3",
    titulo: "Cancelamento",
    descricao: "Rafael Gonçalves cancelou o horário de sexta.",
    quando: "ontem",
    icon: CalendarXIcon,
  },
]

/** Botão circular branco sobre o painel do header (padrão das referências). */
const CIRCLE_BUTTON =
  "size-11 rounded-full bg-card text-foreground hover:bg-card/70 aria-expanded:bg-card [&_svg:not([class*='size-'])]:size-[18px]"

export function SiteHeader() {
  return (
    <header className="flex h-16 items-center gap-2 rounded-2xl bg-panel px-2.5 sm:gap-3">
      <SidebarTrigger className={CIRCLE_BUTTON} />
      <BuscaRapida />

      <div className="ml-auto flex items-center gap-2 sm:gap-3">
        <Notificacoes />

        <div className="flex items-center gap-3 sm:pr-2">
          <Avatar className="size-11">
            <AvatarFallback className="bg-ink text-sm font-semibold text-white">
              SA
            </AvatarFallback>
          </Avatar>
          <div className="hidden flex-col leading-tight lg:flex">
            <span className="text-sm font-semibold">Studio Aurora</span>
            <span className="text-xs text-muted-foreground">Administrador</span>
          </div>
        </div>
      </div>
    </header>
  )
}

function Notificacoes() {
  const [naoLidas, setNaoLidas] = useState<Set<string>>(
    () => new Set(NOTIFICACOES.slice(0, 2).map((n) => n.id)),
  )
  const total = naoLidas.size

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            className={`relative ${CIRCLE_BUTTON}`}
            aria-label={
              total > 0 ? `Notificações (${total} não lidas)` : "Notificações"
            }
          />
        }
      >
        <BellIcon />
        {total > 0 && (
          <span className="absolute top-2.5 right-2.5 size-2 rounded-full bg-primary ring-2 ring-card" />
        )}
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" sideOffset={8} className="w-80 rounded-2xl p-2">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="flex items-center justify-between px-2 py-1.5">
            <span className="text-sm font-semibold text-foreground">Notificações</span>
            {total > 0 && (
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                {total} novas
              </span>
            )}
          </DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />

        {NOTIFICACOES.map((notificacao) => {
          const naoLida = naoLidas.has(notificacao.id)
          return (
            <DropdownMenuItem
              key={notificacao.id}
              closeOnClick={false}
              onClick={() =>
                setNaoLidas((prev) => {
                  const next = new Set(prev)
                  next.delete(notificacao.id)
                  return next
                })
              }
              className="items-start gap-3 rounded-xl px-2 py-2"
            >
              <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full bg-muted text-foreground">
                <notificacao.icon />
              </span>
              <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="flex items-center gap-2 text-sm font-medium">
                  {notificacao.titulo}
                  {naoLida && (
                    <span className="size-1.5 rounded-full bg-primary">
                      <span className="sr-only">(não lida)</span>
                    </span>
                  )}
                </span>
                <span className="text-xs whitespace-normal text-muted-foreground">
                  {notificacao.descricao}
                </span>
                <span className="text-[11px] text-muted-foreground/80">{notificacao.quando}</span>
              </span>
            </DropdownMenuItem>
          )
        })}

        <DropdownMenuSeparator />
        <DropdownMenuItem
          disabled={total === 0}
          onClick={() => setNaoLidas(new Set())}
          className="justify-center rounded-xl text-sm font-medium text-primary"
        >
          Marcar todas como lidas
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
