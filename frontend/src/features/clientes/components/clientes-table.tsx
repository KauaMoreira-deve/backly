"use client"

import { EllipsisIcon, PencilIcon, Trash2Icon } from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

import type { Cliente } from "../types"
import {
  formatDate,
  formatTelefone,
  getInitials,
  isWithinLastDays,
} from "../utils"

type ClientesTableProps = {
  clientes: Cliente[]
  today: number | null
  onEdit: (cliente: Cliente) => void
  onDelete: (cliente: Cliente) => void
}

/**
 * Colunas progressivas: no celular só "Cliente" e "Ações" (telefone e e-mail
 * aparecem abaixo do nome); as demais colunas surgem conforme a tela cresce.
 */
export function ClientesTable({
  clientes,
  today,
  onEdit,
  onDelete,
}: ClientesTableProps) {
  return (
    <Table>
      <TableHeader>
        <TableRow className="hover:bg-transparent">
          <TableHead className="pl-4">Cliente</TableHead>
          <TableHead className="hidden md:table-cell">Telefone</TableHead>
          <TableHead className="hidden lg:table-cell">E-mail</TableHead>
          <TableHead className="hidden xl:table-cell">Observações</TableHead>
          <TableHead className="hidden sm:table-cell">Cliente desde</TableHead>
          <TableHead className="w-12 pr-4">
            <span className="sr-only">Ações</span>
          </TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
        {clientes.map((cliente) => (
          <ClienteRow
            key={cliente.id}
            cliente={cliente}
            isNew={isWithinLastDays(cliente.criadoEm, 7, today)}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </TableBody>
    </Table>
  )
}

type ClienteRowProps = {
  cliente: Cliente
  isNew: boolean
  onEdit: (cliente: Cliente) => void
  onDelete: (cliente: Cliente) => void
}

function ClienteRow({ cliente, isNew, onEdit, onDelete }: ClienteRowProps) {
  const telefone = formatTelefone(cliente.telefone)

  return (
    <TableRow>
      <TableCell className="py-3 pl-4">
        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarFallback className="text-xs font-medium">
              {getInitials(cliente.nome)}
            </AvatarFallback>
          </Avatar>

          <div className="flex min-w-0 flex-col gap-0.5">
            <div className="flex items-center gap-2">
              <span className="max-w-48 truncate font-medium sm:max-w-xs">
                {cliente.nome}
              </span>
              {isNew && <Badge variant="secondary">Novo</Badge>}
            </div>

            <div className="flex max-w-56 flex-col text-xs text-muted-foreground sm:max-w-xs lg:hidden">
              <span className="md:hidden">{telefone}</span>
              {cliente.email && (
                <span className="truncate">{cliente.email}</span>
              )}
            </div>
          </div>
        </div>
      </TableCell>

      <TableCell className="hidden tabular-nums md:table-cell">
        {telefone}
      </TableCell>

      <TableCell className="hidden lg:table-cell">
        {cliente.email ?? <EmptyValue />}
      </TableCell>

      <TableCell className="hidden max-w-64 xl:table-cell">
        {cliente.observacoes ? (
          <p
            className="truncate text-muted-foreground"
            title={cliente.observacoes}
          >
            {cliente.observacoes}
          </p>
        ) : (
          <EmptyValue />
        )}
      </TableCell>

      <TableCell className="hidden text-muted-foreground sm:table-cell">
        <time dateTime={cliente.criadoEm}>{formatDate(cliente.criadoEm)}</time>
      </TableCell>

      <TableCell className="pr-4 text-right">
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label={`Ações para ${cliente.nome}`}
              />
            }
          >
            <EllipsisIcon />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-40">
            <DropdownMenuItem onClick={() => onEdit(cliente)}>
              <PencilIcon />
              Editar
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              variant="destructive"
              onClick={() => onDelete(cliente)}
            >
              <Trash2Icon />
              Excluir
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </TableCell>
    </TableRow>
  )
}

function EmptyValue() {
  return (
    <span className="text-muted-foreground/60" aria-label="Não informado">
      —
    </span>
  )
}
