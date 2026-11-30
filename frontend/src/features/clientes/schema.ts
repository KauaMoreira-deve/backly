import { z } from "zod"

import { onlyDigits } from "./utils"

export const NOME_MAX = 100
export const EMAIL_MAX = 120
export const OBSERVACOES_MAX = 500

/** DDD (11–99) + celular com 9 dígitos iniciando em 9, ou fixo com 8 dígitos iniciando em 2–8. */
const TELEFONE_BR_REGEX = /^[1-9]{2}(?:9\d{8}|[2-8]\d{7})$/

/**
 * Schema único de validação do cliente.
 *
 * - Entrada (`ClienteFormValues`): strings cruas vindas do formulário (telefone com máscara).
 * - Saída (`ClienteInput`): dados normalizados, prontos para persistir ou enviar à API
 *   (telefone só com dígitos, e-mail em minúsculas, campos opcionais vazios como `null`).
 */
export const clienteSchema = z.object({
  nome: z
    .string()
    .trim()
    .min(3, "Informe o nome com pelo menos 3 caracteres.")
    .max(NOME_MAX, `O nome pode ter no máximo ${NOME_MAX} caracteres.`),

  telefone: z
    .string()
    .transform(onlyDigits)
    .pipe(
      z
        .string()
        .min(1, "Informe o telefone.")
        .regex(TELEFONE_BR_REGEX, "Informe um telefone válido com DDD."),
    ),

  email: z
    .string()
    .trim()
    .toLowerCase()
    .max(EMAIL_MAX, `O e-mail pode ter no máximo ${EMAIL_MAX} caracteres.`)
    .refine(
      (value) => value === "" || z.email().safeParse(value).success,
      "Informe um e-mail válido.",
    )
    .transform((value) => value || null),

  observacoes: z
    .string()
    .trim()
    .max(
      OBSERVACOES_MAX,
      `As observações podem ter no máximo ${OBSERVACOES_MAX} caracteres.`,
    )
    .transform((value) => value || null),
})

export type ClienteFormValues = z.input<typeof clienteSchema>
export type ClienteInput = z.output<typeof clienteSchema>
export type ClienteField = keyof ClienteFormValues
export type ClienteFormErrors = Partial<Record<ClienteField, string>>

type ValidationResult =
  | { success: true; data: ClienteInput }
  | { success: false; errors: ClienteFormErrors }

/** Valida o formulário inteiro e devolve apenas a primeira mensagem de cada campo. */
export function validateCliente(values: ClienteFormValues): ValidationResult {
  const result = clienteSchema.safeParse(values)

  if (result.success) {
    return { success: true, data: result.data }
  }

  const { fieldErrors } = z.flattenError(result.error)
  const errors: ClienteFormErrors = {}

  for (const field of Object.keys(fieldErrors) as ClienteField[]) {
    const message = fieldErrors[field]?.[0]
    if (message) errors[field] = message
  }

  return { success: false, errors }
}

/** Valida um único campo (usado para limpar o erro enquanto o usuário corrige). */
export function validateClienteField(
  field: ClienteField,
  value: string,
): string | undefined {
  const result = clienteSchema.shape[field].safeParse(value)
  return result.success ? undefined : result.error.issues[0]?.message
}
