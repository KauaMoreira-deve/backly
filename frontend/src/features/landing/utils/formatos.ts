const formatadorReais = new Intl.NumberFormat("pt-BR", {
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
})

/**
 * Formata um valor em reais do jeito do Figma: "R$ 49", "R$ 114,99", "R$ 1.920".
 * Centavos só aparecem quando existem.
 */
export function formatarReais(valor: number): string {
  const temCentavos = Math.round(valor * 100) % 100 !== 0
  const texto = temCentavos
    ? valor.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })
    : formatadorReais.format(Math.round(valor))

  return `R$ ${texto}`
}
