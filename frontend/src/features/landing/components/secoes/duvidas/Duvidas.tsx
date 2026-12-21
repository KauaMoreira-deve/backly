import { Botao } from "../../ui/Botao"
import { RotuloSecao } from "../../ui/RotuloSecao"
import { ListaDuvidas } from "./ListaDuvidas"

/** 19:00 · Dúvidas — chamada à esquerda e perguntas que abrem e fecham à direita. */
export function Duvidas() {
  return (
    <section id="duvidas" className="pb-20 lg:pb-32">
      <div className="bk-container grid gap-12 lg:grid-cols-[400px_704px] lg:justify-between lg:gap-0">
        <div>
          <RotuloSecao hora="19:00" titulo="Dúvidas" />
          <h2 className="mt-7 font-display bk-h2 text-bk-ink">
            Ainda com alguma <em className="text-bk-accent not-italic">dúvida?</em>
          </h2>
          <p className="mt-7 bk-texto text-bk-ink-2">A gente responde rapidinho — de gente pra gente, pelo WhatsApp.</p>
          <Botao href="#" estilo="claro" seta className="mt-7">
            Falar com a gente
          </Botao>
        </div>

        <ListaDuvidas />
      </div>
    </section>
  )
}
