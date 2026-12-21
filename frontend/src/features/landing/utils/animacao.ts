/** Funções pequenas usadas nas animações de rolagem. */

/** Mantém `valor` entre `minimo` e `maximo`. */
export function limitar(valor: number, minimo: number, maximo: number): number {
  return Math.min(maximo, Math.max(minimo, valor))
}

/** Começa rápido e termina devagar (0 → 1). */
export function suavizarSaida(t: number): number {
  return 1 - Math.pow(1 - t, 3)
}

/** Começa e termina devagar (0 → 1). */
export function suavizar(t: number): number {
  return t * t * (3 - 2 * t)
}

/** Largura a partir da qual as animações de rolagem ligam (igual ao `lg` do Tailwind). */
export const MIDIA_DESKTOP = "(min-width: 1024px)"

/** Quando a pessoa pediu "reduzir movimento" no sistema. */
export const MIDIA_MOVIMENTO_REDUZIDO = "(prefers-reduced-motion: reduce)"
