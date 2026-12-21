import { BellIcon, CheckIcon, LinkIcon, RotateCcwIcon } from "lucide-react"

import { cn } from "@/lib/utils"

import { Avatar } from "../../ui/Avatar"
import { Horario } from "../../ui/Horario"
import { RotuloSecao } from "../../ui/RotuloSecao"

/** Fundo dos mini-cards de interface (cinza escuro com borda). */
const interfaceEscura = "flex flex-col gap-3 rounded-[20px] border border-bk-night-line bg-bk-night-raised p-4"

/** Os 3 momentos na vida da cliente. */
const passos = [
  {
    dia: "Dia 0",
    titulo: "Ela agenda sozinha",
    texto:
      "Pelo seu link no Instagram, no Google ou no WhatsApp. Escolhe serviço, profissional e horário em segundos — sem baixar app.",
    interface: <InterfaceLink />,
  },
  {
    dia: "Dia 6",
    titulo: "A Backly confirma por você",
    texto: "Lembrete no WhatsApp na véspera e 2 horas antes. Se ela cancelar, a vaga é oferecida para outra cliente.",
    interface: <InterfaceLembrete />,
  },
  {
    dia: "Dia 48",
    titulo: "Sumiu? A Backly chama de volta",
    texto: "Passou do tempo de costume, ela recebe um convite com horários livres e remarca em um toque.",
    interface: <InterfaceConvite />,
  },
]

/** 10:30 · Como funciona — seção escura com a linha do tempo da cliente. */
export function ComoFunciona() {
  return (
    <section id="como-funciona" className="bg-bk-ink py-20 lg:pt-32 lg:pb-[124px]">
      <div className="bk-container">
        {/* Cabeçalho: título à esquerda, apoio à direita (alinhados pela base) */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[640px]">
            <RotuloSecao hora="10:30" titulo="Como funciona" tom="escuro" />
            <h2 className="mt-7 font-display bk-h2 text-white">
              Do primeiro horário ao <em className="text-bk-accent not-italic">retorno.</em>
            </h2>
          </div>
          <p className="max-w-[380px] bk-texto-l text-bk-night-text">
            Três momentos na vida de toda cliente. A Backly cuida de cada um — você só atende.
          </p>
        </div>

        {/*
          Linha do tempo. No desktop é uma grade de 3 colunas × 3 linhas
          (eixo, texto, interface) com `subgrid`, para os mini-cards
          começarem na mesma altura mesmo com textos de tamanhos diferentes.
        */}
        <div className="mt-16 grid gap-12 lg:mt-[92px] lg:grid-cols-3 lg:grid-rows-[auto_auto_auto] lg:gap-0">
          {passos.map((passo, indice) => {
            const ultimo = indice === passos.length - 1

            return (
              <article key={passo.dia} className="flex flex-col lg:row-span-3 lg:grid lg:grid-rows-subgrid">
                <EixoPasso ultimo={ultimo} />

                <div className="max-w-[352px] lg:mt-[37px]">
                  <p className="bk-label text-bk-accent">{passo.dia}</p>
                  <h3 className="mt-3.5 font-display bk-h3 text-white">{passo.titulo}</h3>
                  <p className="mt-3.5 bk-texto text-bk-night-text">{passo.texto}</p>
                </div>

                <div className="mt-6 max-w-[352px] self-start lg:mt-[29px]">{passo.interface}</div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/** Bolinha + tracejado em cima de cada passo. O último termina com "e o ciclo recomeça". */
function EixoPasso({ ultimo }: { ultimo: boolean }) {
  return (
    <div aria-hidden="true" className="hidden h-3.5 items-center lg:flex">
      <span
        className={cn(
          "size-3.5 shrink-0 rounded-full border-[1.5px] border-bk-accent",
          ultimo ? "bg-bk-accent" : "bg-bk-ink",
        )}
      />
      <span
        className={cn(
          "h-[1.5px] bg-[repeating-linear-gradient(90deg,var(--color-bk-accent)_0_4px,transparent_4px_8px)]",
          ultimo ? "w-[206px]" : "flex-1",
        )}
      />
      {ultimo && (
        <span className="ml-2 flex items-center gap-2 text-bk-accent">
          <RotateCcwIcon className="size-[22px]" strokeWidth={2} />
          <span className="bk-label whitespace-nowrap">e o ciclo recomeça</span>
        </span>
      )}
    </div>
  )
}

/** Dia 0 · o link de agendamento e os horários. */
function InterfaceLink() {
  return (
    <div className={interfaceEscura}>
      <div className="flex items-center gap-2.5 rounded-[12px] border border-bk-night-line bg-bk-ink px-3 py-2.5">
        <LinkIcon aria-hidden="true" className="size-4 text-bk-night-text" strokeWidth={2} />
        <span className="bk-data flex-1 text-white">backly.app/studiobella</span>
        <span className="bk-label text-bk-accent">copiar</span>
      </div>
      <div className="flex flex-wrap gap-1.5">
        <Horario>Seg 10h</Horario>
        <Horario estado="selecionado">Ter 14h</Horario>
        <Horario>Qua 9h</Horario>
        <Horario estado="desativado">Qui 16h</Horario>
      </div>
    </div>
  )
}

/** Dia 6 · o lembrete de confirmação no WhatsApp. */
function InterfaceLembrete() {
  return (
    <div className={interfaceEscura}>
      <div className="flex flex-col gap-2.5 rounded-[16px] rounded-bl-[4px] bg-bk-chat p-3">
        <p className="bk-texto-s text-bk-ink">Oi, Camila! Lembrete: amanhã, 15h, com a Bia ✂️ Confirma?</p>
        <div className="flex gap-1.5">
          <Horario estado="selecionado">Confirmo</Horario>
          <Horario>Remarcar</Horario>
        </div>
      </div>
      <div className="flex items-center gap-2 text-bk-night-text">
        <BellIcon aria-hidden="true" className="size-3.5" strokeWidth={2} />
        <span className="bk-data">lembrete automático · 24h antes</span>
      </div>
    </div>
  )
}

/** Dia 48 · a cliente que sumiu recebe o convite e remarca. */
function InterfaceConvite() {
  return (
    <div className={interfaceEscura}>
      <div className="flex items-center gap-3">
        <Avatar iniciais="CA" tom="azul" />
        <div className="flex flex-col gap-0.5">
          <b className="text-[15px] leading-[1.4] font-semibold text-white">Camila Alves</b>
          <span className="bk-texto-s text-bk-night-text">48 dias sem vir · costuma vir a cada 30</span>
        </div>
      </div>
      <div className="flex items-center gap-2 rounded-[12px] bg-bk-accent px-3 py-2.5 text-[13px] leading-none font-semibold text-white">
        <CheckIcon aria-hidden="true" className="size-3.5" strokeWidth={2.4} />
        Convite enviado · remarcou sex, 15h
      </div>
    </div>
  )
}
