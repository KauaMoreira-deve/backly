"use client"

import { useId, useState } from "react"
import { TriangleAlertIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Spinner } from "@/components/ui/spinner"
import { Textarea } from "@/components/ui/textarea"

import {
  EMAIL_MAX,
  NOME_MAX,
  OBSERVACOES_MAX,
  validateCliente,
  validateClienteField,
  type ClienteField,
  type ClienteFormErrors,
  type ClienteFormValues,
  type ClienteInput,
} from "../schema"
import { ClienteConflictError, type Cliente } from "../types"
import { formatTelefone } from "../utils"

const FIELD_ORDER: ClienteField[] = ["nome", "telefone", "email", "observacoes"]

type ClienteFormDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  /** Cliente em edição; `null` abre o formulário de cadastro. */
  cliente: Cliente | null
  /** Deve rejeitar em caso de falha — o formulário exibe o erro. */
  onSubmit: (input: ClienteInput) => Promise<void>
}

export function ClienteFormDialog({
  open,
  onOpenChange,
  cliente,
  onSubmit,
}: ClienteFormDialogProps) {
  const [pending, setPending] = useState(false)
  const isEditing = cliente !== null

  async function handleSubmit(input: ClienteInput) {
    setPending(true)
    try {
      await onSubmit(input)
    } finally {
      setPending(false)
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        // Evita fechar o dialog no meio de um salvamento.
        if (!pending) onOpenChange(next)
      }}
    >
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{isEditing ? "Editar cliente" : "Novo cliente"}</DialogTitle>
          <DialogDescription>
            {isEditing
              ? "Atualize os dados de contato e as anotações deste cliente."
              : "Preencha os dados para adicionar um cliente à sua base."}
          </DialogDescription>
        </DialogHeader>

        {/* O conteúdo é desmontado ao fechar, então o formulário sempre abre com estado limpo. */}
        <ClienteForm
          key={cliente?.id ?? "novo"}
          cliente={cliente}
          pending={pending}
          onSubmit={handleSubmit}
        />
      </DialogContent>
    </Dialog>
  )
}

function toFormValues(cliente: Cliente | null): ClienteFormValues {
  return {
    nome: cliente?.nome ?? "",
    telefone: cliente ? formatTelefone(cliente.telefone) : "",
    email: cliente?.email ?? "",
    observacoes: cliente?.observacoes ?? "",
  }
}

type ClienteFormProps = {
  cliente: Cliente | null
  pending: boolean
  onSubmit: (input: ClienteInput) => Promise<void>
}

function ClienteForm({ cliente, pending, onSubmit }: ClienteFormProps) {
  const id = useId()
  const [values, setValues] = useState(() => toFormValues(cliente))
  const [errors, setErrors] = useState<ClienteFormErrors>({})
  const [formError, setFormError] = useState<string | null>(null)

  const fieldId = (field: ClienteField) => `${id}-${field}`

  function setField(field: ClienteField, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }))

    // Depois que um campo foi marcado como inválido, revalida a cada digitação
    // para o erro sumir assim que o valor for corrigido.
    if (errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: validateClienteField(field, value),
      }))
    }
  }

  function focusFirstError(form: HTMLFormElement, fieldErrors: ClienteFormErrors) {
    const first = FIELD_ORDER.find((field) => fieldErrors[field])
    if (!first) return
    const element = form.elements.namedItem(first)
    if (element instanceof HTMLElement) element.focus()
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    setFormError(null)

    const result = validateCliente(values)
    if (!result.success) {
      setErrors(result.errors)
      focusFirstError(form, result.errors)
      return
    }

    setErrors({})

    try {
      await onSubmit(result.data)
    } catch (error) {
      if (error instanceof ClienteConflictError) {
        const conflict = { [error.field]: error.message }
        setErrors(conflict)
        focusFirstError(form, conflict)
        return
      }
      setFormError("Não foi possível salvar o cliente. Tente novamente.")
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-5">
      <fieldset disabled={pending} className="min-w-0">
        <FieldGroup className="gap-4">
          <Field data-invalid={!!errors.nome}>
            <FieldLabel htmlFor={fieldId("nome")}>
              Nome <span className="text-muted-foreground">*</span>
            </FieldLabel>
            <Input
              id={fieldId("nome")}
              name="nome"
              value={values.nome}
              onChange={(event) => setField("nome", event.target.value)}
              placeholder="Ex.: Maria da Silva"
              autoComplete="name"
              maxLength={NOME_MAX}
              aria-required
              aria-invalid={!!errors.nome}
            />
            <FieldError>{errors.nome}</FieldError>
          </Field>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field data-invalid={!!errors.telefone}>
              <FieldLabel htmlFor={fieldId("telefone")}>
                Telefone <span className="text-muted-foreground">*</span>
              </FieldLabel>
              <Input
                id={fieldId("telefone")}
                name="telefone"
                type="tel"
                inputMode="tel"
                value={values.telefone}
                onChange={(event) =>
                  setField("telefone", formatTelefone(event.target.value))
                }
                placeholder="(11) 98765-4321"
                autoComplete="tel-national"
                aria-required
                aria-invalid={!!errors.telefone}
              />
              <FieldError>{errors.telefone}</FieldError>
            </Field>

            <Field data-invalid={!!errors.email}>
              <FieldLabel htmlFor={fieldId("email")}>E-mail</FieldLabel>
              <Input
                id={fieldId("email")}
                name="email"
                type="email"
                inputMode="email"
                value={values.email}
                onChange={(event) => setField("email", event.target.value)}
                placeholder="cliente@email.com"
                autoComplete="email"
                maxLength={EMAIL_MAX}
                aria-invalid={!!errors.email}
              />
              <FieldError>{errors.email}</FieldError>
            </Field>
          </div>

          <Field data-invalid={!!errors.observacoes}>
            <FieldLabel htmlFor={fieldId("observacoes")}>Observações</FieldLabel>
            <Textarea
              id={fieldId("observacoes")}
              name="observacoes"
              value={values.observacoes}
              onChange={(event) => setField("observacoes", event.target.value)}
              placeholder="Preferências, restrições, como conheceu o negócio…"
              rows={3}
              maxLength={OBSERVACOES_MAX}
              className="max-h-48 min-h-24"
              aria-invalid={!!errors.observacoes}
            />
            {errors.observacoes ? (
              <FieldError>{errors.observacoes}</FieldError>
            ) : (
              <div className="flex items-start justify-between gap-4">
                <FieldDescription className="text-xs">
                  Visível apenas para sua equipe.
                </FieldDescription>
                <span className="text-xs text-muted-foreground tabular-nums">
                  {values.observacoes.length}/{OBSERVACOES_MAX}
                </span>
              </div>
            )}
          </Field>
        </FieldGroup>
      </fieldset>

      {formError && (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive"
        >
          <TriangleAlertIcon className="size-4 shrink-0" />
          {formError}
        </div>
      )}

      <DialogFooter>
        <DialogClose render={<Button variant="outline" />} disabled={pending}>
          Cancelar
        </DialogClose>
        <Button type="submit" disabled={pending}>
          {pending && <Spinner data-icon="inline-start" />}
          {pending
            ? "Salvando…"
            : cliente
              ? "Salvar alterações"
              : "Cadastrar cliente"}
        </Button>
      </DialogFooter>
    </form>
  )
}
