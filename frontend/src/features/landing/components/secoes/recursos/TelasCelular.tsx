import { ArrowRightIcon, LinkIcon, RotateCcwIcon } from "lucide-react"

import { cn } from "@/lib/utils"

import { Avatar } from "../../ui/Avatar"
import { EquipeAvatares } from "../../ui/EquipeAvatares"
import { Estrelas } from "../../ui/Estrelas"

/**
 * As 7 telas do app dentro do celular:
 * "inicio" aparece no topo da seção; "1" a "6" aparecem junto com cada card.
 * Quem escolhe a tela visível é o hook useCelularSegueCards (data-ativa).
 */
export function TelasCelular() {
  return (
    <>
      <Tela id="inicio" ativaNoComeco>
        <Saudacao />
        <Cartao>
          <TaxaConfirmacao detalhe="6 atendimentos hoje" />
          <LinhaAgenda hora="09:00" nome="Mariana" status="ok" />
          <LinhaAgenda hora="10:30" nome="Rafael" status="ok" />
          <LinhaAgenda hora="14:00" nome="Juliana" status="espera" />
        </Cartao>
        <CartaoRecuperacao comTopo />
        <Cartao>
          <span className="bk-label text-bk-ink-3">Recuperado em outubro</span>
          <span className="font-display bk-h3 text-bk-ink">R$ 4.820</span>
          <Barras alturas={[18, 26, 22, 34, 30, 42, 48, 60]} />
        </Cartao>
      </Tela>

      {/* 01 · Agenda online 24h */}
      <Tela id="1">
        <Saudacao />
        <Cartao>
          <span className="bk-label text-bk-ink-3">Agenda online</span>
          <LinkAgendamento texto="backly.app/studiobella" fundo="canvas" />
        </Cartao>
        <Cartao>
          <div className="flex items-center justify-between">
            <b className="text-[15px] font-semibold text-bk-ink">Novembro</b>
            <span className="bk-data text-bk-ink-3">Studio Bella</span>
          </div>
          <div className="flex gap-1.5">
            {[
              ["Seg", "3"],
              ["Ter", "4"],
              ["Qua", "5"],
              ["Qui", "6"],
              ["Sex", "7"],
            ].map(([dia, numero]) => (
              <span
                key={dia}
                className={cn(
                  "flex flex-1 flex-col items-center gap-1 rounded-[12px] py-2.5 font-display text-[22px] leading-[1.2]",
                  dia === "Ter" ? "bg-bk-accent text-white" : "bg-bk-canvas text-bk-ink",
                )}
              >
                <small className={cn("bk-label", dia === "Ter" ? "text-white/80" : "text-bk-ink-3")}>{dia}</small>
                {numero}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {["09:00", "10:30", "11:30", "14:00", "15:30", "17:00"].map((hora) => (
              <span
                key={hora}
                className={cn(
                  "rounded-[10px] border px-[11px] py-2 text-[13px] leading-none font-semibold",
                  hora === "10:30" && "border-bk-accent bg-bk-accent text-white",
                  hora === "14:00" && "border-bk-sunken bg-bk-sunken text-bk-ink-3 line-through",
                  hora !== "10:30" && hora !== "14:00" && "border-bk-line bg-bk-surface text-bk-ink",
                )}
              >
                {hora}
              </span>
            ))}
          </div>
          <span className="rounded-full bg-bk-ink px-4 py-[11px] text-center text-sm leading-none font-semibold text-white">
            Confirmar terça, 10:30
          </span>
        </Cartao>
        <NotaTela>A cliente marca sozinha, a qualquer hora.</NotaTela>
      </Tela>

      {/* 02 · Confirmação automática */}
      <Tela id="2">
        <CabecalhoTela rotulo="Confirmação" titulo="Hoje, terça" />
        <Cartao>
          <TaxaConfirmacao detalhe="11 de 12 horários" grande />
        </Cartao>
        <Cartao>
          <LinhaAgenda hora="09:00" nome="Mariana" status="ok" />
          <LinhaAgenda hora="10:30" nome="Rafael" status="ok" />
          <LinhaAgenda hora="14:00" nome="Juliana" status="espera" />
          <LinhaAgenda hora="16:00" nome="Carla" status="ok" />
        </Cartao>
        <div className="flex flex-col gap-1 rounded-[16px] rounded-bl-[4px] bg-bk-chat p-3 bk-texto-s text-bk-ink">
          <span>Lembrete enviado para Juliana: amanhã, 14h. Confirma?</span>
          <small className="bk-data text-bk-ink-3">WhatsApp · 24h antes</small>
        </div>
      </Tela>

      {/* 03 · Recuperação de inativos */}
      <Tela id="3">
        <CabecalhoTela rotulo="Recuperação" titulo="Quem sumiu" />
        <CartaoRecuperacao />
        {[
          ["CA", "Camila Alves", "48 dias"],
          ["BT", "Bruno Teixeira", "61 dias"],
          ["LF", "Luana Ferraz", "75 dias"],
        ].map(([iniciais, nome, dias]) => (
          <div
            key={nome}
            className="flex items-center gap-2.5 rounded-[12px] border border-bk-line bg-bk-surface px-2.5 py-[9px] text-sm font-semibold text-bk-ink"
          >
            <Avatar iniciais={iniciais} tom="azul" tamanho={30} className="text-xs" />
            <span className="flex-1">{nome}</span>
            <time className="bk-data font-normal text-bk-accent">{dias}</time>
          </div>
        ))}
        <NotaTela>O convite sai no dia em que ela costuma voltar.</NotaTela>
      </Tela>

      {/* 04 · Receita recuperada */}
      <Tela id="4">
        <CabecalhoTela rotulo="Receita" titulo="Recuperado em outubro" />
        <Cartao>
          <span className="font-display text-[40px] leading-[1.1] tracking-[0.03em] text-bk-ink">R$ 4.820</span>
          <span className="text-sm font-medium text-bk-success">+17 clientes de volta</span>
          <Barras alturas={[36, 52, 44, 68, 60, 84, 96, 120]} />
          <span className="bk-label text-bk-ink-3">Últimas 8 semanas</span>
        </Cartao>
        <LinhaAgenda hora="Semana" nome="9 clientes voltaram" status="ok" textoStatus="R$ 1.240" />
      </Tela>

      {/* 05 · Equipe e várias agendas */}
      <Tela id="5">
        <CabecalhoTela rotulo="Equipe" titulo="4 profissionais" />
        <Cartao>
          <EquipeAvatares iniciais={["BI", "RA", "JU", "+1"]} />
          <div className="grid grid-cols-3 gap-1.5">
            {[
              { nome: "Bia", blocos: ["azul", "", "claro", "azul"] },
              { nome: "Rafa", blocos: ["preto", "preto", "", "claro"] },
              { nome: "Ju", blocos: ["claro", "", "azul", "azul"] },
            ].map((pessoa) => (
              <div key={pessoa.nome} className="flex flex-col gap-[5px]">
                <b className="text-center text-xs font-semibold text-bk-ink-2">{pessoa.nome}</b>
                {pessoa.blocos.map((cor, indice) => (
                  <i
                    key={indice}
                    className={cn(
                      "block h-[26px] rounded-[8px]",
                      cor === "azul" && "bg-bk-accent",
                      cor === "claro" && "bg-bk-accent-soft",
                      cor === "preto" && "bg-bk-ink",
                      cor === "" && "bg-bk-sunken",
                    )}
                  />
                ))}
              </div>
            ))}
          </div>
        </Cartao>
        <LinkAgendamento texto="1 link pro salão todo" fundo="branco" />
        <NotaTela>Cada um com seus horários, serviços e comissões.</NotaTela>
      </Tela>

      {/* 06 · Avaliações no Google */}
      <Tela id="6">
        <CabecalhoTela rotulo="Avaliações" titulo="No Google" />
        <Cartao>
          <Estrelas tamanho={20} />
          <span className="flex items-baseline gap-2.5">
            <b className="font-display text-[56px] leading-none font-normal text-bk-ink">4,9</b>
            <span className="bk-label text-bk-ink-3">128 avaliações</span>
          </span>
        </Cartao>
        <div className="flex flex-col gap-2">
          {[
            ["Pedido enviado para Camila", "15:40"],
            ["Mariana deixou 5 estrelas", "16:02"],
            ["Rafael deixou 5 estrelas", "18:15"],
          ].map(([texto, hora]) => (
            <p
              key={texto}
              className="flex justify-between gap-2 rounded-[12px] border border-bk-line bg-bk-surface px-2.5 py-[9px] text-[13px] font-medium text-bk-ink"
            >
              <span>{texto}</span>
              <time className="bk-data text-bk-ink-3">{hora}</time>
            </p>
          ))}
        </div>
        <NotaTela>O pedido sai sozinho depois do atendimento.</NotaTela>
      </Tela>
    </>
  )
}

/* ---------------------------------------------------------------------------
 * Peças pequenas reaproveitadas nas telas
 * ------------------------------------------------------------------------- */

function Tela({
  id,
  ativaNoComeco = false,
  children,
}: {
  id: string
  ativaNoComeco?: boolean
  children: React.ReactNode
}) {
  return (
    <div data-recursos-tela={id} data-ativa={String(ativaNoComeco)} className="bk-tela">
      {children}
    </div>
  )
}

function Cartao({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2.5 rounded-[20px] border border-bk-line bg-bk-surface p-3.5">{children}</div>
  )
}

function Saudacao() {
  return (
    <div className="flex items-center justify-between">
      <span className="flex flex-col gap-0.5">
        <span className="bk-label text-bk-ink-3">Terça · 29 out</span>
        <b className="font-display bk-h4 font-normal text-bk-ink">Bom dia, Bia</b>
      </span>
      <Avatar iniciais="B" tom="escuro" tamanho={34} />
    </div>
  )
}

function CabecalhoTela({ rotulo, titulo }: { rotulo: string; titulo: string }) {
  return (
    <div className="flex flex-col gap-0.5">
      <span className="bk-label text-bk-ink-3">{rotulo}</span>
      <b className="font-display bk-h4 font-normal text-bk-ink">{titulo}</b>
    </div>
  )
}

function NotaTela({ children }: { children: React.ReactNode }) {
  return <p className="text-center bk-texto-s text-bk-ink-3">{children}</p>
}

/** Anel azul de 92% + texto ao lado. */
function TaxaConfirmacao({ detalhe, grande = false }: { detalhe: string; grande?: boolean }) {
  const tamanho = grande ? 72 : 42
  return (
    <div className="flex items-center gap-3">
      <svg width={tamanho} height={tamanho} viewBox="0 0 42 42" aria-hidden="true" className="shrink-0 -rotate-90">
        <circle cx="21" cy="21" r="18" fill="none" stroke="var(--color-bk-sunken)" strokeWidth="5" />
        <circle
          cx="21"
          cy="21"
          r="18"
          fill="none"
          stroke="var(--color-bk-accent)"
          strokeWidth="5"
          strokeLinecap="round"
          pathLength={100}
          strokeDasharray="92 100"
        />
      </svg>
      <span className="flex flex-col gap-0.5">
        <b className="text-[15px] leading-[1.4] font-semibold text-bk-ink">92% confirmados</b>
        <small className="bk-texto-s text-bk-ink-3">{detalhe}</small>
      </span>
    </div>
  )
}

/** Linha de horário com status (Confirmado / Aguardando). */
function LinhaAgenda({
  hora,
  nome,
  status,
  textoStatus,
}: {
  hora: string
  nome: string
  status: "ok" | "espera"
  textoStatus?: string
}) {
  return (
    <div className="flex items-center gap-2 rounded-[10px] bg-bk-canvas px-2.5 py-2">
      <time className="bk-data text-bk-ink-3">{hora}</time>
      <span className="flex-1 text-sm leading-[1.4] font-medium text-bk-ink">{nome}</span>
      <span
        className={cn(
          "rounded-full px-2 py-[3px] text-[13px] leading-none font-semibold",
          status === "ok" ? "bg-bk-success-soft text-bk-success" : "bg-bk-sunken text-bk-ink-3",
        )}
      >
        {textoStatus ?? (status === "ok" ? "Confirmado" : "Aguardando")}
      </span>
    </div>
  )
}

/** Card azul "23 clientes prontos pra voltar". */
function CartaoRecuperacao({ comTopo = false }: { comTopo?: boolean }) {
  return (
    <div className="flex flex-col items-start gap-2.5 rounded-[20px] bg-bk-accent p-3.5 text-white">
      {comTopo && (
        <div className="flex w-full items-center justify-between">
          <span className="bk-label">Recuperação</span>
          <RotateCcwIcon aria-hidden="true" className="size-4" strokeWidth={2} />
        </div>
      )}
      <div className="flex items-center gap-2.5">
        <b className="font-display text-[44px] leading-none font-normal tracking-[0.02em]">23</b>
        <span className="bk-texto-s">clientes prontos pra voltar</span>
      </div>
      <span className="inline-flex items-center gap-1.5 rounded-full bg-bk-surface px-3.5 py-2 text-[13px] leading-none font-semibold text-bk-ink">
        Chamar todos de volta
        <ArrowRightIcon aria-hidden="true" className="size-3.5" strokeWidth={2} />
      </span>
    </div>
  )
}

/** Gráfico de barras simples: a última barra é azul. */
function Barras({ alturas }: { alturas: number[] }) {
  return (
    <div aria-hidden="true" className="flex items-end gap-1.5">
      {alturas.map((altura, indice) => (
        <i
          key={indice}
          className={cn("flex-1 rounded-t-[4px]", indice === alturas.length - 1 ? "bg-bk-accent" : "bg-bk-sunken")}
          style={{ height: altura }}
        />
      ))}
    </div>
  )
}

function LinkAgendamento({ texto, fundo }: { texto: string; fundo: "canvas" | "branco" }) {
  return (
    <div
      className={cn(
        "flex items-center gap-2 rounded-[12px] px-3 py-2.5",
        fundo === "canvas" ? "bg-bk-canvas" : "border border-bk-line bg-bk-surface",
      )}
    >
      <LinkIcon aria-hidden="true" className="size-4 shrink-0 text-bk-ink-3" strokeWidth={2} />
      <span className="bk-data min-w-0 flex-1 truncate text-bk-ink">{texto}</span>
      <span className="bk-label text-bk-accent">copiar</span>
    </div>
  )
}
