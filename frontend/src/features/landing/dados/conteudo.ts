import type { Duvida, Recurso, RegraEnvio, Sintoma } from "../tipos"

/** Faixa "Feito para quem vive de agenda" (logo abaixo da hero). */
export const segmentos: string[] = [
  "Barbearias",
  "Salões de beleza",
  "Estética",
  "Clínicas",
  "Studios de tatuagem",
  "Personal trainers",
  "Manicures",
  "Pet shops",
]

/** 09:00 · O problema */
export const sintomas: Sintoma[] = [
  { destaque: "Faltou sem avisar", texto: "e o horário não volta mais." },
  { destaque: "Buraco na agenda", texto: "que ninguém preencheu a tempo." },
  { destaque: "Cliente fiel que sumiu", texto: "sem dar nenhum motivo." },
]

/** 13:00 · Recursos (cards em zigue-zague, o celular acompanha cada um) */
export const recursos: Recurso[] = [
  {
    numero: "01",
    destaque: "24h",
    titulo: "Agenda online 24h",
    descricao: "Um link seu para Instagram, Google e WhatsApp. A cliente marca até de madrugada.",
    lado: "esquerda",
  },
  {
    numero: "02",
    destaque: "92%",
    titulo: "Confirmação automática",
    descricao: "Lembretes 24h e 2h antes, pelo WhatsApp. Menos falta, menos buraco na agenda.",
    lado: "direita",
  },
  {
    numero: "03",
    destaque: "23",
    titulo: "Recuperação de inativos",
    descricao: "Percebe quem passou do tempo de costume e manda o convite na hora certa.",
    lado: "esquerda",
  },
  {
    numero: "04",
    destaque: "R$ 4.820",
    titulo: "Receita recuperada",
    descricao: "Mostra quanto dinheiro voltou para o caixa graças a quem voltou.",
    lado: "direita",
  },
  {
    numero: "05",
    destaque: "4",
    titulo: "Equipe e várias agendas",
    descricao: "Cada profissional com seus horários, serviços e comissões. Um link só.",
    lado: "esquerda",
  },
  {
    numero: "06",
    destaque: "4,9",
    titulo: "Avaliações no Google",
    descricao: "Depois do atendimento, a Backly pede a avaliação. Sem constrangimento.",
    lado: "direita",
  },
]

/** 15:00 · Mensagens */
export const vantagensMensagem: string[] = [
  "Mensagens com o seu jeito de falar",
  "Horários reais da sua agenda",
  "Sem spam: no máximo 2 convites por cliente",
]

export const variaveisMensagem: string[] = ["nome", "serviço", "dias", "horários livres", "profissional"]

export const regrasEnvio: RegraEnvio[] = [
  { texto: "Enviar quando passar 1,5× o tempo de costume", ativa: true },
  { texto: "Sugerir só horários livres da agenda", ativa: true },
  { texto: "No máximo 2 convites por cliente", ativa: true },
  { texto: "Pedir avaliação no Google depois do atendimento", ativa: false },
]

/** 19:00 · Dúvidas (a primeira começa aberta) */
export const duvidas: Duvida[] = [
  {
    pergunta: "Preciso ter WhatsApp Business?",
    resposta:
      "Não. A Backly funciona com o número que você já usa e ajuda a migrar para o Business, se fizer sentido para você.",
  },
  {
    pergunta: "Minhas clientes precisam baixar algum app?",
    resposta:
      "Não. Elas agendam pelo navegador, direto do link que você compartilha no Instagram, no Google ou no WhatsApp.",
  },
  {
    pergunta: "Consigo importar minha agenda atual?",
    resposta:
      "Sim. Dá para importar de planilha ou de outros sistemas — e a gente acompanha a primeira configuração com você.",
  },
  {
    pergunta: "Como a Backly sabe quem é cliente inativa?",
    resposta:
      "Ela aprende o intervalo de retorno de cada cliente. Quando alguém passa 1,5× desse tempo sem voltar, entra na lista de recuperação.",
  },
  {
    pergunta: "Posso cancelar quando quiser?",
    resposta: "Pode. Sem fidelidade e sem multa — você cancela pelo próprio painel.",
  },
]
