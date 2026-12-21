import { RotuloSecao } from "../../ui/RotuloSecao"
import { PlanosComCobranca } from "./PlanosComCobranca"

/** 17:30 · Preços */
export function Precos() {
  return (
    <section id="precos" className="pb-20 lg:pb-32">
      <div className="bk-container">
        {/*
          O título é passado como "children" para o PlanosComCobranca.
          Assim ele continua renderizado no servidor, e só o seletor
          Mensal/Anual e os preços ficam no navegador.
        */}
        <PlanosComCobranca>
          <RotuloSecao hora="17:30" titulo="Preços" />
          <h2 className="mt-7 max-w-[640px] font-display bk-h2 text-bk-ink">
            Um cliente de volta e a Backly <em className="text-bk-accent not-italic">se pagou.</em>
          </h2>
        </PlanosComCobranca>

        <p className="mt-16 text-center bk-texto-s text-bk-ink-3">
          14 dias grátis em qualquer plano · Sem fidelidade · Cancele quando quiser
        </p>
      </div>
    </section>
  )
}
