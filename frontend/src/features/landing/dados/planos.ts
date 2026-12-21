import type { Plano } from "../tipos"

/** Desconto do plano anual (20%). Usado no seletor Mensal/Anual. */
export const DESCONTO_ANUAL = 0.2

/** 17:30 · Preços */
export const planos: Plano[] = [
  {
    nome: "Solo",
    descricao: "Para quem atende sozinho e quer parar de perder horário.",
    precoMensal: 49,
    botao: "Começar grátis",
    destaque: false,
    itens: [
      "1 profissional",
      "Agendamento online ilimitado",
      "Confirmação no WhatsApp",
      "Recuperação de até 50 clientes/mês",
    ],
  },
  {
    nome: "Pro",
    selo: "Mais escolhido",
    descricao: "Para negócios com equipe que querem crescer com recorrência.",
    precoMensal: 114.99,
    botao: "Começar grátis",
    destaque: true,
    itens: [
      "Até 5 profissionais",
      "Tudo do Solo",
      "Recuperação ilimitada",
      "Painel de receita recuperada",
      "Pedido de avaliação no Google",
    ],
  },
  {
    nome: "Rede",
    descricao: "Para redes e franquias com várias unidades.",
    precoMensal: null,
    precoTexto: "Sob consulta",
    precoDetalhe: "a partir de 3 unidades",
    botao: "Falar com vendas",
    destaque: false,
    itens: ["Profissionais ilimitados", "Várias unidades", "Relatórios por unidade", "Suporte prioritário"],
  },
]
