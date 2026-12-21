/** Valores e limites dos três controles do "Simulador de prejuízo". */
export const controlesSimulador = {
  atendimentos: { rotulo: "Atendimentos por semana", min: 10, max: 150, passo: 5, inicial: 60 },
  ticket: { rotulo: "Ticket médio", min: 20, max: 260, passo: 5, inicial: 80 },
  faltas: { rotulo: "Clientes que faltam", min: 1, max: 30, passo: 1, inicial: 10 },
} as const

export type CampoSimulador = keyof typeof controlesSimulador

export type ValoresSimulador = Record<CampoSimulador, number>

/** Considera 4 semanas no mês, como no texto do Figma. */
const SEMANAS_POR_MES = 4

/**
 * Quanto se perde por mês só com faltas:
 * atendimentos por semana × 4 semanas × % de faltas × ticket médio.
 * Ex.: 60 × 4 × 10% × R$ 80 = R$ 1.920
 */
export function calcularPrejuizoMensal({ atendimentos, ticket, faltas }: ValoresSimulador): number {
  return atendimentos * SEMANAS_POR_MES * (faltas / 100) * ticket
}
