import type { Cliente } from "./types"

const DAY_MS = 24 * 60 * 60 * 1000

export function onlyDigits(value: string): string {
  return value.replace(/\D/g, "")
}

/**
 * Aplica a máscara brasileira de forma progressiva (funciona enquanto o usuário digita):
 * (11) 3456-7890  ·  (11) 98765-4321
 */
export function formatTelefone(value: string): string {
  const digits = onlyDigits(value).slice(0, 11)

  if (digits.length === 0) return ""
  if (digits.length <= 2) return `(${digits}`

  const ddd = digits.slice(0, 2)
  const numero = digits.slice(2)

  if (numero.length <= 4) return `(${ddd}) ${numero}`

  const splitAt = numero.length === 9 ? 5 : 4
  return `(${ddd}) ${numero.slice(0, splitAt)}-${numero.slice(splitAt)}`
}

/** Minúsculas e sem acentos, para busca tolerante ("Conceição" casa com "conceicao"). */
export function normalizeText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim()
}

export function filterClientes(clientes: Cliente[], query: string): Cliente[] {
  const term = normalizeText(query)
  if (!term) return clientes

  const digits = onlyDigits(query)

  return clientes.filter(
    (cliente) =>
      normalizeText(cliente.nome).includes(term) ||
      (cliente.email?.includes(term) ?? false) ||
      (digits.length > 0 && cliente.telefone.includes(digits)),
  )
}

export function getInitials(nome: string): string {
  const parts = nome.trim().split(/\s+/).filter(Boolean)
  const first = parts[0]?.[0] ?? ""
  const last = parts.length > 1 ? (parts.at(-1)?.[0] ?? "") : ""
  return (first + last).toUpperCase()
}

const dateFormatter = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "short",
  year: "numeric",
})

export function formatDate(iso: string): string {
  return dateFormatter.format(new Date(iso))
}

/** `today` é opcional porque só existe no cliente (veja `useToday`). */
export function isWithinLastDays(
  iso: string,
  days: number,
  today: number | null,
): boolean {
  if (today === null) return false
  return today - new Date(iso).getTime() <= days * DAY_MS
}
