import type { ClienteInput } from "./schema"

/**
 * Cliente como é exibido e armazenado no front-end.
 * O formato espelha o que a futura API NestJS deve retornar (datas em ISO 8601).
 */
export type Cliente = ClienteInput & {
  id: string
  /** Data de cadastro em ISO 8601. */
  criadoEm: string
  /** Data da última alteração em ISO 8601. */
  atualizadoEm: string
}

/**
 * Erro de regra de negócio vinculado a um campo do formulário
 * (equivalente a um HTTP 409 Conflict vindo da API).
 */
export class ClienteConflictError extends Error {
  constructor(
    public readonly field: keyof ClienteInput,
    message: string,
  ) {
    super(message)
    this.name = "ClienteConflictError"
  }
}
