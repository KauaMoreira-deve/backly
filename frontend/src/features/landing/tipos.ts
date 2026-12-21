/**
 * Tipos dos dados da landing page.
 * Os dados em si ficam na pasta `dados/`: quando existir a API, basta trocar
 * os arquivos de dados por uma busca e manter estes formatos.
 */

export type LinkMenu = {
  titulo: string
  href: string
}

export type Sintoma = {
  /** Parte em negrito, ex.: "Faltou sem avisar" */
  destaque: string
  /** Resto da frase, ex.: "e o horário não volta mais." */
  texto: string
}

export type Recurso = {
  numero: string
  /** Número grande do card, ex.: "24h", "92%" */
  destaque: string
  titulo: string
  descricao: string
  /** De que lado da tela o card fica no zigue-zague */
  lado: "esquerda" | "direita"
}

export type RegraEnvio = {
  texto: string
  ativa: boolean
}

export type Plano = {
  nome: string
  descricao: string
  /** Preço mensal em reais. `null` quando é "Sob consulta". */
  precoMensal: number | null
  /** Usado só quando não tem preço, ex.: "Sob consulta" */
  precoTexto?: string
  precoDetalhe?: string
  selo?: string
  botao: string
  /** O plano em destaque (fundo escuro) */
  destaque: boolean
  itens: string[]
}

export type Duvida = {
  pergunta: string
  resposta: string
}

export type Cobranca = "mensal" | "anual"
