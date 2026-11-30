/**
 * Dados fictícios da visão geral. Na integração com a API NestJS, cada bloco
 * vira um endpoint (ex.: GET /dashboard/resumo, GET /agendamentos?data=hoje).
 */

export type Delta = {
  /** Texto já formatado, com sinal: "+3", "−4", "+12%". */
  valor: string
  direcao: "up" | "down"
  /** Se a direção é boa para o negócio (define o tom do indicador). */
  positivo: boolean
  periodo: string
}

export type Kpi = {
  id: string
  label: string
  valor: string
  delta: Delta
}

export const KPI_DESTAQUE: Kpi & { detalhe: string } = {
  id: "agendamentos-hoje",
  label: "Agendamentos hoje",
  valor: "14",
  detalhe: "88% da capacidade do dia",
  delta: {
    valor: "+3",
    direcao: "up",
    positivo: true,
    periodo: "vs. mesmo dia da semana passada",
  },
}

export const KPIS: Kpi[] = [
  {
    id: "receita-semana",
    label: "Receita da semana",
    valor: "R$ 6.480",
    delta: { valor: "+12%", direcao: "up", positivo: true, periodo: "vs. semana passada" },
  },
  {
    id: "comparecimento",
    label: "Comparecimento",
    valor: "94%",
    delta: { valor: "+2 p.p.", direcao: "up", positivo: true, periodo: "vs. mês passado" },
  },
  {
    id: "novos-clientes",
    label: "Novos clientes",
    valor: "23",
    delta: { valor: "−4", direcao: "down", positivo: false, periodo: "vs. mês passado" },
  },
]

export type OcupacaoDia = {
  dia: string
  abrev: string
  agendados: number
  capacidade: number
  hoje?: boolean
  fechado?: boolean
}

export const OCUPACAO_SEMANA: OcupacaoDia[] = [
  { dia: "Domingo", abrev: "Dom", agendados: 0, capacidade: 0, fechado: true },
  { dia: "Segunda", abrev: "Seg", agendados: 11, capacidade: 16 },
  { dia: "Terça", abrev: "Ter", agendados: 13, capacidade: 16 },
  { dia: "Quarta", abrev: "Qua", agendados: 9, capacidade: 16 },
  { dia: "Quinta", abrev: "Qui", agendados: 14, capacidade: 16, hoje: true },
  { dia: "Sexta", abrev: "Sex", agendados: 16, capacidade: 16 },
  { dia: "Sábado", abrev: "Sáb", agendados: 10, capacidade: 12 },
]

export type StatusResumo = {
  id: "concluidos" | "confirmados" | "pendentes" | "cancelados"
  label: string
  valor: number
}

/** Ordem fixa = ordem dos blocos na barra e das cores da rampa (chart-2 → chart-4). */
export const STATUS_SEMANA: StatusResumo[] = [
  { id: "concluidos", label: "Concluídos", valor: 38 },
  { id: "confirmados", label: "Confirmados", valor: 21 },
  { id: "pendentes", label: "Pendentes", valor: 10 },
  { id: "cancelados", label: "Cancelados", valor: 4 },
]

export type StatusAgendamento = "concluido" | "em_andamento" | "confirmado" | "pendente"

export type AgendamentoHoje = {
  id: string
  inicio: string
  fim: string
  cliente: string
  servico: string
  status: StatusAgendamento
}

export const AGENDA_HOJE: AgendamentoHoje[] = [
  { id: "a1", inicio: "09:00", fim: "09:45", cliente: "Ana Beatriz Souza", servico: "Manicure e pedicure", status: "concluido" },
  { id: "a2", inicio: "10:00", fim: "11:00", cliente: "João Pedro Almeida", servico: "Corte + barba", status: "concluido" },
  { id: "a3", inicio: "11:30", fim: "12:15", cliente: "Fernanda Ribeiro", servico: "Escova modeladora", status: "concluido" },
  { id: "a4", inicio: "13:45", fim: "14:30", cliente: "Carlos Eduardo Lima", servico: "Corte masculino", status: "em_andamento" },
  { id: "a5", inicio: "14:30", fim: "15:30", cliente: "Mariana Conceição", servico: "Coloração", status: "confirmado" },
  { id: "a6", inicio: "15:45", fim: "16:30", cliente: "Patrícia Moraes", servico: "Hidratação capilar", status: "confirmado" },
  { id: "a7", inicio: "17:00", fim: "17:45", cliente: "Lucas Henrique Martins", servico: "Corte + barba", status: "pendente" },
  { id: "a8", inicio: "18:00", fim: "18:45", cliente: "Rafael Gonçalves", servico: "Barba", status: "pendente" },
]

export const AGENDA_HOJE_TOTAL = 14

/** Atendimento acontecendo agora (alimenta o cronômetro). */
export const ATENDIMENTO_ATUAL = {
  cliente: "Carlos Eduardo Lima",
  servico: "Corte masculino",
  profissional: "Júlia",
  /** Tempo já decorrido quando a página carrega (mock). */
  decorridoSegundos: 20 * 60 + 12,
  duracaoPrevistaMin: 45,
}

export const PROXIMO_ATENDIMENTO = {
  cliente: "Mariana Conceição",
  servico: "Coloração",
  inicio: "14:30",
  fim: "15:30",
  valor: "R$ 180",
  faltam: "em 25 min",
  profissional: "Júlia",
}
