import { RotuloSecao } from "../../ui/RotuloSecao"
import { CartoesRecursos } from "./CartoesRecursos"
import { Celular } from "./Celular"
import { RecursosAnimados } from "./RecursosAnimados"
import { Selos } from "./Selos"

/**
 * 13:00 · Recursos
 * Título gigante com o celular ao lado. Ao rolar, o celular diminui e desce
 * em zigue-zague acompanhando os 6 cards (veja useCelularSegueCards).
 */
export function Recursos() {
  return (
    <RecursosAnimados>
      <div className="bk-container">
        <RotuloSecao hora="13:00" titulo="Recursos" />

        {/* z-10: o celular passa por cima dos cards quando desce */}
        <div data-recursos-topo className="relative z-10 mt-[30px]">
          <h2 className="flex flex-col font-display bk-titulo-gigante text-bk-ink lg:-ml-2.5">
            <span>Tudo que a</span>
            <span>agenda pede.</span>
            <span className="text-bk-ink-3">Nada que</span>
            <em className="text-bk-accent not-italic">atrapalhe.</em>
          </h2>

          <p className="mt-11 max-w-[420px] bk-texto-l text-bk-ink-2">
            Pensado para quem atende o dia inteiro e não tem tempo para planilha.
          </p>

          {/* Palco: celular + selos. No desktop fica à direita do título. */}
          <div
            data-recursos-palco
            className="relative mx-auto mt-14 w-[min(332px,100%)] lg:absolute lg:-top-[11px] lg:right-[21px] lg:mt-0 lg:w-[332px]"
          >
            <Celular />
            <Selos />
          </div>
        </div>

        <CartoesRecursos />
      </div>
    </RecursosAnimados>
  )
}
