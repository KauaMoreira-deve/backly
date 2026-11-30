"use client"

import { useEffect, useState, useSyncExternalStore } from "react"
import { useRouter } from "next/navigation"
import { SearchIcon } from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command"
import { navItems } from "@/components/layout/navigation"
import { MOCK_CLIENTES } from "@/features/clientes/data/mock-clientes"
import {
  formatTelefone,
  getInitials,
  normalizeText,
  onlyDigits,
} from "@/features/clientes/utils"

const noopSubscribe = () => () => {}

/**
 * Filtro por trecho (sem acento) em vez do filtro aproximado padrão do cmdk:
 * buscar "99666" deve trazer só quem tem esse trecho no telefone.
 */
function filtrar(_value: string, busca: string, keywords: string[] = []) {
  const termo = normalizeText(busca)
  if (!termo) return 1
  if (keywords.some((palavra) => normalizeText(palavra).includes(termo))) return 1

  const digitos = onlyDigits(busca)
  if (digitos.length >= 3 && keywords.some((palavra) => onlyDigits(palavra).includes(digitos))) {
    return 1
  }
  return 0
}

/** Plataforma só é conhecida no navegador; no servidor assume "Ctrl". */
function useIsMac() {
  return useSyncExternalStore(
    noopSubscribe,
    () => /Mac|iPhone|iPad/.test(navigator.userAgent),
    () => false,
  )
}

/**
 * Campo de busca do header + paleta de comandos (Ctrl K / ⌘K).
 * Encontra páginas e clientes (por nome, telefone ou e-mail) sem sair da tela atual.
 */
export function BuscaRapida() {
  const [open, setOpen] = useState(false)
  const router = useRouter()
  const isMac = useIsMac()

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault()
        setOpen((prev) => !prev)
      }
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [])

  function navegar(url: string) {
    setOpen(false)
    router.push(url)
  }

  const atalho = isMac ? "⌘K" : "Ctrl K"

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Buscar clientes ou páginas (${atalho})`}
        className="flex size-11 shrink-0 items-center justify-center gap-2.5 rounded-full bg-card text-sm text-muted-foreground ring-1 ring-transparent transition outline-none hover:ring-border focus-visible:ring-3 focus-visible:ring-ring/50 sm:w-full sm:max-w-md sm:shrink sm:justify-start sm:px-4"
      >
        <SearchIcon className="size-[18px] shrink-0" aria-hidden />
        <span className="hidden flex-1 truncate text-left sm:block">
          Buscar clientes ou páginas…
        </span>
        <kbd className="hidden h-6 items-center rounded-md bg-muted px-1.5 font-sans text-[11px] font-medium text-muted-foreground sm:inline-flex">
          {atalho}
        </kbd>
      </button>

      <CommandDialog
        open={open}
        onOpenChange={setOpen}
        title="Busca rápida"
        description="Encontre clientes e páginas do painel"
        className="sm:max-w-lg"
      >
        <Command filter={filtrar}>
          <CommandInput placeholder="Nome, telefone, e-mail ou página…" />
          <CommandList className="max-h-80">
            <CommandEmpty>Nenhum resultado encontrado.</CommandEmpty>

            <CommandGroup heading="Páginas">
              {navItems.map((item) => (
                <CommandItem
                  key={item.url}
                  value={item.url}
                  keywords={[item.titulo, normalizeText(item.titulo)]}
                  onSelect={() => navegar(item.url)}
                >
                  <item.icon />
                  {item.titulo}
                </CommandItem>
              ))}
            </CommandGroup>

            <CommandSeparator />

            <CommandGroup heading="Clientes">
              {MOCK_CLIENTES.map((cliente) => (
                <CommandItem
                  key={cliente.id}
                  value={cliente.id}
                  keywords={[
                    cliente.nome,
                    normalizeText(cliente.nome),
                    cliente.telefone,
                    formatTelefone(cliente.telefone),
                    cliente.email ?? "",
                  ]}
                  onSelect={() => navegar("/dashboard/clientes")}
                  className="gap-3"
                >
                  <Avatar size="sm">
                    <AvatarFallback className="text-[10px] font-medium">
                      {getInitials(cliente.nome)}
                    </AvatarFallback>
                  </Avatar>
                  <span className="min-w-0 flex-1 truncate">{cliente.nome}</span>
                  <span className="text-xs text-muted-foreground tabular-nums">
                    {formatTelefone(cliente.telefone)}
                  </span>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
    </>
  )
}
