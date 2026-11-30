import type { Cliente } from "../types"

/**
 * Dados fictícios usados enquanto a API não existe.
 * Datas fixas (sem `new Date()`) para manter a rota pré-renderizável com Cache Components.
 */
export const MOCK_CLIENTES: Cliente[] = [
  {
    id: "c7f1d2a0-0001-4a1b-9c01-000000000001",
    nome: "Ana Beatriz Souza",
    telefone: "11987654321",
    email: "ana.souza@example.com",
    observacoes: "Prefere horários pela manhã. Alérgica a esmalte com formol.",
    criadoEm: "2026-11-10T13:20:00.000Z",
    atualizadoEm: "2026-11-10T13:20:00.000Z",
  },
  {
    id: "c7f1d2a0-0002-4a1b-9c01-000000000002",
    nome: "Carlos Eduardo Lima",
    telefone: "21998765432",
    email: "carlos.lima@example.com",
    observacoes: null,
    criadoEm: "2026-11-04T15:00:00.000Z",
    atualizadoEm: "2026-11-04T15:00:00.000Z",
  },
  {
    id: "c7f1d2a0-0003-4a1b-9c01-000000000003",
    nome: "Mariana Conceição",
    telefone: "31991234567",
    email: null,
    observacoes: "Indicação da cliente Ana Beatriz.",
    criadoEm: "2026-10-28T12:45:00.000Z",
    atualizadoEm: "2026-11-02T18:10:00.000Z",
  },
  {
    id: "c7f1d2a0-0004-4a1b-9c01-000000000004",
    nome: "João Pedro Almeida",
    telefone: "1134567890",
    email: "joao.almeida@example.com",
    observacoes: null,
    criadoEm: "2026-10-15T14:30:00.000Z",
    atualizadoEm: "2026-10-15T14:30:00.000Z",
  },
  {
    id: "c7f1d2a0-0005-4a1b-9c01-000000000005",
    nome: "Fernanda Ribeiro",
    telefone: "41988887777",
    email: "fernanda.ribeiro@example.com",
    observacoes: "Pagamento sempre via Pix. Lembrar de enviar confirmação na véspera.",
    criadoEm: "2026-09-30T11:00:00.000Z",
    atualizadoEm: "2026-10-20T16:00:00.000Z",
  },
  {
    id: "c7f1d2a0-0006-4a1b-9c01-000000000006",
    nome: "Rafael Gonçalves",
    telefone: "51997776655",
    email: null,
    observacoes: null,
    criadoEm: "2026-09-12T17:15:00.000Z",
    atualizadoEm: "2026-09-12T17:15:00.000Z",
  },
  {
    id: "c7f1d2a0-0007-4a1b-9c01-000000000007",
    nome: "Patrícia Moraes",
    telefone: "61996665544",
    email: "patricia.moraes@example.com",
    observacoes: "Cliente VIP — oferecer horário estendido às sextas.",
    criadoEm: "2026-08-22T12:00:00.000Z",
    atualizadoEm: "2026-09-01T12:00:00.000Z",
  },
  {
    id: "c7f1d2a0-0008-4a1b-9c01-000000000008",
    nome: "Lucas Henrique Martins",
    telefone: "71995554433",
    email: "lucas.martins@example.com",
    observacoes: null,
    criadoEm: "2026-07-05T13:40:00.000Z",
    atualizadoEm: "2026-07-05T13:40:00.000Z",
  },
]
