"use client"

import { useState } from "react"
import { Trash2Icon } from "lucide-react"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Spinner } from "@/components/ui/spinner"

import type { Cliente } from "../types"

type ClienteDeleteDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  cliente: Cliente | null
  onConfirm: (cliente: Cliente) => Promise<void>
}

export function ClienteDeleteDialog({
  open,
  onOpenChange,
  cliente,
  onConfirm,
}: ClienteDeleteDialogProps) {
  const [pending, setPending] = useState(false)

  async function handleConfirm() {
    if (!cliente) return
    setPending(true)
    try {
      await onConfirm(cliente)
    } finally {
      setPending(false)
    }
  }

  return (
    <AlertDialog
      open={open}
      onOpenChange={(next) => {
        if (!pending) onOpenChange(next)
      }}
    >
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogMedia className="bg-destructive/10 text-destructive">
            <Trash2Icon />
          </AlertDialogMedia>
          <AlertDialogTitle>Excluir cliente?</AlertDialogTitle>
          <AlertDialogDescription>
            O cadastro de{" "}
            <strong className="font-medium text-foreground">
              {cliente?.nome}
            </strong>{" "}
            será excluído permanentemente. Esta ação não pode ser desfeita.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={pending}>Cancelar</AlertDialogCancel>
          <AlertDialogAction
            variant="destructive"
            onClick={handleConfirm}
            disabled={pending}
          >
            {pending && <Spinner data-icon="inline-start" />}
            {pending ? "Excluindo…" : "Excluir cliente"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
