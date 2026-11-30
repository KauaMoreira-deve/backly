"use client"

import { useDeferredValue, useMemo, useState } from "react"
import { UserPlusIcon } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

import { useClientes } from "../hooks/use-clientes"
import { useToday } from "../hooks/use-today"
import type { ClienteInput } from "../schema"
import type { Cliente } from "../types"
import { filterClientes } from "../utils"
import { ClienteDeleteDialog } from "./cliente-delete-dialog"
import { ClienteFormDialog } from "./cliente-form-dialog"
import { ClientesEmptyState } from "./clientes-empty-state"
import { ClientesSearch } from "./clientes-search"
import { ClientesStats } from "./clientes-stats"
import { ClientesTable } from "./clientes-table"

type DialogState = { open: boolean; cliente: Cliente | null }

const CLOSED: DialogState = { open: false, cliente: null }

function pluralize(count: number) {
  return `${count} ${count === 1 ? "cliente" : "clientes"}`
}

type ClientesViewProps = {
  initialClientes: Cliente[]
}

/**
 * Orquestra o módulo: dono do estado de busca e dos dialogs, conecta as ações
 * do usuário ao hook de dados e dispara os toasts de feedback.
 * Os demais componentes são apresentacionais e recebem tudo via props.
 */
export function ClientesView({ initialClientes }: ClientesViewProps) {
  const { clientes, criarCliente, atualizarCliente, excluirCliente } =
    useClientes(initialClientes)
  const today = useToday()

  const [query, setQuery] = useState("")
  const deferredQuery = useDeferredValue(query)
  const resultados = useMemo(
    () => filterClientes(clientes, deferredQuery),
    [clientes, deferredQuery],
  )

  const [formDialog, setFormDialog] = useState<DialogState>(CLOSED)
  const [deleteDialog, setDeleteDialog] = useState<DialogState>(CLOSED)

  const openCreate = () => setFormDialog({ open: true, cliente: null })
  const openEdit = (cliente: Cliente) => setFormDialog({ open: true, cliente })
  const openDelete = (cliente: Cliente) =>
    setDeleteDialog({ open: true, cliente })

  // Ao fechar, mantém o cliente no estado para o conteúdo não "piscar" durante a animação de saída.
  const closeFormDialog = () => setFormDialog((prev) => ({ ...prev, open: false }))
  const closeDeleteDialog = () =>
    setDeleteDialog((prev) => ({ ...prev, open: false }))

  async function handleSubmit(input: ClienteInput) {
    const emEdicao = formDialog.cliente

    if (emEdicao) {
      const atualizado = await atualizarCliente(emEdicao.id, input)
      toast.success("Cliente atualizado", { description: atualizado.nome })
    } else {
      const novo = await criarCliente(input)
      setQuery("") // garante que o novo cliente apareça no topo da lista
      toast.success("Cliente cadastrado", {
        description: `${novo.nome} já está disponível para agendamentos.`,
      })
    }

    closeFormDialog()
  }

  async function handleDelete(cliente: Cliente) {
    try {
      await excluirCliente(cliente.id)
      toast.success("Cliente excluído", { description: cliente.nome })
      closeDeleteDialog()
    } catch {
      toast.error("Não foi possível excluir o cliente", {
        description: "Tente novamente em instantes.",
      })
    }
  }

  const hasClientes = clientes.length > 0
  const isSearching = deferredQuery.trim().length > 0

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-4xl font-semibold tracking-tight">Clientes</h1>
          <p className="text-sm text-muted-foreground">
            Gerencie sua base de clientes, contatos e anotações.
          </p>
        </div>
        <Button size="lg" onClick={openCreate} className="h-11 w-full rounded-full px-5 sm:w-auto">
          <UserPlusIcon data-icon="inline-start" />
          Novo cliente
        </Button>
      </div>

      <ClientesStats clientes={clientes} today={today} />

      <Card className="gap-0 py-0 ring-0">
        {hasClientes ? (
          <>
            <div className="flex flex-col gap-3 border-b p-4 sm:flex-row sm:items-center sm:justify-between">
              <ClientesSearch value={query} onChange={setQuery} />
              <p
                className="text-sm text-muted-foreground tabular-nums"
                aria-live="polite"
              >
                {isSearching
                  ? `${resultados.length} de ${pluralize(clientes.length)}`
                  : pluralize(clientes.length)}
              </p>
            </div>

            {resultados.length > 0 ? (
              <ClientesTable
                clientes={resultados}
                today={today}
                onEdit={openEdit}
                onDelete={openDelete}
              />
            ) : (
              <ClientesEmptyState
                variant="no-results"
                query={deferredQuery.trim()}
                onClearSearch={() => setQuery("")}
              />
            )}
          </>
        ) : (
          <ClientesEmptyState variant="empty" onCreate={openCreate} />
        )}
      </Card>

      <ClienteFormDialog
        open={formDialog.open}
        onOpenChange={(open) => !open && closeFormDialog()}
        cliente={formDialog.cliente}
        onSubmit={handleSubmit}
      />

      <ClienteDeleteDialog
        open={deleteDialog.open}
        onOpenChange={(open) => !open && closeDeleteDialog()}
        cliente={deleteDialog.cliente}
        onConfirm={handleDelete}
      />
    </div>
  )
}
