import { ArrowRightIcon } from "lucide-react"

import { vantagensMensagem } from "../../../dados/conteudo"
import { ItemCheck } from "../../ui/ItemCheck"
import { RotuloSecao } from "../../ui/RotuloSecao"
import { EditorMensagem } from "./EditorMensagem"
import { PreviaConversa } from "./PreviaConversa"

/** 15:00 · Mensagens — bloco azul claro com o editor e a prévia no celular. */
export function Mensagens() {
  return (
    <section id="mensagens" className="pb-20 lg:pb-32">
      <div className="mx-auto max-w-[1440px] rounded-[40px] bg-bk-accent-soft pt-14 pb-16">
        <div className="mx-auto w-[min(1072px,100%-32px)]">
          {/* Cabeçalho */}
          <div className="flex flex-col gap-8 lg:flex-row lg:justify-between">
            <div className="max-w-[580px] lg:pl-[11px]">
              <RotuloSecao hora="15:00" titulo="Mensagens" />
              <h2 className="mt-7 font-display bk-h2 text-bk-ink">
                Escreva uma vez. A Backly <em className="text-bk-accent not-italic">personaliza.</em>
              </h2>
            </div>

            <div className="max-w-[420px] lg:pt-1.5">
              <p className="bk-texto-l text-bk-ink-2">
                Você define o tom uma vez. A Backly troca nome, serviço e horários livres para cada cliente — e manda no
                dia em que ela costuma voltar.
              </p>
              <ul className="mt-5 flex flex-col gap-5">
                {vantagensMensagem.map((vantagem) => (
                  <ItemCheck key={vantagem} tom="branco">
                    {vantagem}
                  </ItemCheck>
                ))}
              </ul>
            </div>
          </div>

          {/* Demonstração: editor → prévia */}
          <div className="mt-16 flex flex-col items-center gap-6 lg:flex-row lg:justify-between lg:gap-0">
            <EditorMensagem />

            <div aria-hidden="true" className="flex flex-col items-center gap-2.5">
              <span className="grid size-11 rotate-90 place-items-center rounded-full border border-bk-line bg-bk-surface text-bk-ink lg:rotate-0">
                <ArrowRightIcon className="size-[18px]" strokeWidth={2} />
              </span>
              <span className="bk-label text-bk-accent">Prévia</span>
            </div>

            <PreviaConversa />
          </div>
        </div>
      </div>
    </section>
  )
}
