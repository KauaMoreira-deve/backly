import { sintomas } from "../../../dados/conteudo"
import { RotuloSecao } from "../../ui/RotuloSecao"
import { SimuladorPrejuizo } from "./SimuladorPrejuizo"

/** 09:00 · O problema — texto à esquerda e o simulador de prejuízo à direita. */
export function Problema() {
  return (
    <section id="problema" className="py-20 lg:py-32">
      <div className="bk-container grid items-center gap-12 lg:grid-cols-[511px_593px] lg:justify-between lg:gap-0">
        {/* Texto */}
        <div>
          <RotuloSecao hora="09:00" titulo="O problema" />

          <h2 className="mt-7 font-display bk-h2 text-bk-ink">
            O cliente não reclama. Ele só <em className="text-bk-accent not-italic">some.</em>
          </h2>

          <p className="mt-7 bk-texto-l text-bk-ink-2">
            É a falta sem aviso, o horário que ficou vazio e a cliente fiel que parou de aparecer. Ninguém percebe — até
            fechar o caixa do mês.
          </p>

          <ol className="mt-7 border-b border-bk-line">
            {sintomas.map((sintoma, indice) => (
              <li key={sintoma.destaque} className="flex items-center gap-5 border-t border-bk-line py-[18px]">
                <span className="bk-data text-bk-accent">{String(indice + 1).padStart(2, "0")}</span>
                <p className="bk-texto text-bk-ink-2">
                  <strong className="font-semibold text-bk-ink">{sintoma.destaque}</strong> {sintoma.texto}
                </p>
              </li>
            ))}
          </ol>
        </div>

        {/* Simulador (Client Component, porque reage aos controles) */}
        <SimuladorPrejuizo />
      </div>
    </section>
  )
}
