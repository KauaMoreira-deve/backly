import Image from "next/image"

import { imagemExiste, imagens } from "../../../utils/imagens"
import { Botao } from "../../ui/Botao"
import { PilulaStatus } from "../../ui/PilulaStatus"
import { HeroFixa } from "./HeroFixa"
import { HistoriaCamila } from "./HistoriaCamila"

/** Hero: "Cliente que vai, volta." + a história da Camila em 4 momentos. */
export function Hero() {
  const temBumerangue = imagemExiste(imagens.bumerangueHero)

  return (
    <HeroFixa>
      <div data-hero-interno className="bk-hero-interno bk-container pt-[clamp(24px,7.5vh,72px)] pb-24">
        {/* Mensagem e botão */}
        <div className="bk-hero-texto flex flex-col items-center text-center">
          <PilulaStatus className="relative z-10" />

          <h1 className="relative z-10 mt-[26px] font-display bk-titulo-hero text-balance text-black">
            Cliente que vai, <em className="text-bk-accent not-italic">volta.</em>
          </h1>

          {/* Bumerangue: fica atrás do texto, entre o título e o botão */}
          <div aria-hidden="true" className="bk-bumerangue relative w-full">
            {temBumerangue && (
              <Image
                src={imagens.bumerangueHero}
                alt=""
                width={1002}
                height={702}
                priority
                className="bk-bumerangue-imagem"
              />
            )}
          </div>

          <div className="relative z-10 flex flex-col items-center gap-1.5">
            <Botao href="#precos" seta>
              Começar teste grátis
            </Botao>
            <p className="bk-texto-s text-bk-ink-3">14 dias grátis · Sem cartão de crédito · Pronto em 5 minutos</p>
          </div>
        </div>

        {/* História: a volta da Camila */}
        <HistoriaCamila />
      </div>
    </HeroFixa>
  )
}
