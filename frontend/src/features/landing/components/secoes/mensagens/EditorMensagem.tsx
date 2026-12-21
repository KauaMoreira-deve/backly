import { PlusIcon } from "lucide-react"

import { regrasEnvio, variaveisMensagem } from "../../../dados/conteudo"
import { Interruptor } from "../../ui/Interruptor"

/** Variável azul dentro do texto, ex.: [nome] */
function Variavel({ children }: { children: React.ReactNode }) {
  return (
    <span className="bk-data mx-0.5 inline-block rounded-[6px] bg-bk-accent-soft px-[7px] py-[3px] align-middle text-bk-accent">
      {children}
    </span>
  )
}

/** Card "Modelo de mensagem · Convite de retorno". As chaves liga/desliga funcionam. */
export function EditorMensagem() {
  return (
    <div className="flex w-full max-w-[657px] flex-col gap-[22px] rounded-[28px] border border-bk-line bg-bk-surface p-5 shadow-bk-float sm:p-7">
      {/* Topo */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <p className="bk-label text-bk-ink-3">Modelo de mensagem</p>
          <h3 className="font-display bk-h4 text-bk-ink">Convite de retorno</h3>
        </div>
        <div className="flex items-center gap-2.5">
          <span className="text-sm leading-[1.4] font-medium text-bk-ink-2">Ativo</span>
          <Interruptor rotulo="Modelo ativo" />
        </div>
      </div>

      {/* Texto da mensagem com as variáveis */}
      <p className="rounded-[18px] border border-bk-line bg-bk-canvas p-[18px] text-base leading-[2.1] text-bk-ink">
        Oi <Variavel>nome</Variavel> 👋 faz <Variavel>dias</Variavel> que você não vem por aqui. Que tal renovar o{" "}
        <Variavel>serviço</Variavel> essa semana? Separei estes horários: <Variavel>horários livres</Variavel>
      </p>

      {/* Botões para inserir variáveis */}
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="bk-label text-bk-ink-3">Inserir</span>
        {variaveisMensagem.map((variavel) => (
          <span
            key={variavel}
            className="bk-data inline-flex items-center gap-1 rounded-[8px] border border-bk-line bg-bk-surface px-2 py-1 text-bk-ink-2"
          >
            <PlusIcon aria-hidden="true" className="size-3" strokeWidth={2} />
            {variavel}
          </span>
        ))}
      </div>

      {/* Regras de envio */}
      <ul>
        {regrasEnvio.map((regra) => (
          <li key={regra.texto} className="flex items-center gap-4 border-t border-bk-line py-3.5">
            <span className="flex-1 bk-texto-s text-bk-ink">{regra.texto}</span>
            <Interruptor rotulo={regra.texto} ligadoInicial={regra.ativa} />
          </li>
        ))}
      </ul>
    </div>
  )
}
