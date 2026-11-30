"use client"

import { useCallback, useState } from "react"

import type { ClienteInput } from "../schema"
import { ClienteConflictError, type Cliente } from "../types"

/** Latência simulada para que a UI já trate estados de carregamento como fará com a API. */
const MOCK_LATENCY_MS = 450

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

function assertUnique(
  clientes: Cliente[],
  input: ClienteInput,
  ignoreId?: string,
) {
  const others = clientes.filter((cliente) => cliente.id !== ignoreId)

  if (others.some((cliente) => cliente.telefone === input.telefone)) {
    throw new ClienteConflictError(
      "telefone",
      "Já existe um cliente cadastrado com este telefone.",
    )
  }

  if (input.email && others.some((cliente) => cliente.email === input.email)) {
    throw new ClienteConflictError(
      "email",
      "Já existe um cliente cadastrado com este e-mail.",
    )
  }
}

/**
 * Fonte única de dados do módulo de Clientes.
 *
 * Hoje opera em memória; a assinatura (funções assíncronas que resolvem com o
 * registro ou rejeitam com erro) é a mesma que a integração com a API NestJS terá,
 * então os componentes não precisam mudar quando o back-end chegar.
 */
export function useClientes(initialClientes: Cliente[]) {
  const [clientes, setClientes] = useState<Cliente[]>(initialClientes)

  const criarCliente = useCallback(
    async (input: ClienteInput): Promise<Cliente> => {
      assertUnique(clientes, input)
      await wait(MOCK_LATENCY_MS)

      const agora = new Date().toISOString()
      const novo: Cliente = {
        ...input,
        id: crypto.randomUUID(),
        criadoEm: agora,
        atualizadoEm: agora,
      }

      setClientes((prev) => [novo, ...prev])
      return novo
    },
    [clientes],
  )

  const atualizarCliente = useCallback(
    async (id: string, input: ClienteInput): Promise<Cliente> => {
      const atual = clientes.find((cliente) => cliente.id === id)
      if (!atual) throw new Error("Cliente não encontrado.")

      assertUnique(clientes, input, id)
      await wait(MOCK_LATENCY_MS)

      const atualizado: Cliente = {
        ...atual,
        ...input,
        atualizadoEm: new Date().toISOString(),
      }

      setClientes((prev) =>
        prev.map((cliente) => (cliente.id === id ? atualizado : cliente)),
      )
      return atualizado
    },
    [clientes],
  )

  const excluirCliente = useCallback(async (id: string): Promise<void> => {
    await wait(MOCK_LATENCY_MS)
    setClientes((prev) => prev.filter((cliente) => cliente.id !== id))
  }, [])

  return { clientes, criarCliente, atualizarCliente, excluirCliente }
}
