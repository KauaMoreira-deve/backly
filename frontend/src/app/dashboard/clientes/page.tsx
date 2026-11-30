import type { Metadata } from "next"

import { ClientesView } from "@/features/clientes/components/clientes-view"
import { MOCK_CLIENTES } from "@/features/clientes/data/mock-clientes"

export const metadata: Metadata = {
  title: "Clientes",
}

/**
 * Server Component: hoje entrega os dados fictícios; futuramente buscará
 * os clientes na API NestJS e repassará o resultado como `initialClientes`.
 */
export default function ClientesPage() {
  return <ClientesView initialClientes={MOCK_CLIENTES} />
}
