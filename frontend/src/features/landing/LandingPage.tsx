import { Cabecalho } from "./components/layout/Cabecalho"
import { Rodape } from "./components/layout/Rodape"
import { ChamadaFinal } from "./components/secoes/chamada-final/ChamadaFinal"
import { ComoFunciona } from "./components/secoes/como-funciona/ComoFunciona"
import { Duvidas } from "./components/secoes/duvidas/Duvidas"
import { Hero } from "./components/secoes/hero/Hero"
import { Mensagens } from "./components/secoes/mensagens/Mensagens"
import { Precos } from "./components/secoes/precos/Precos"
import { Problema } from "./components/secoes/problema/Problema"
import { Recursos } from "./components/secoes/recursos/Recursos"
import { Segmentos } from "./components/secoes/segmentos/Segmentos"
import { calSans, inter } from "./fontes"

/**
 * Landing page da Backly (Figma: "Backly — Landing v2").
 * A página lê como um dia na agenda: cada seção tem um horário (09:00, 10:30...).
 * Para mudar textos e listas, edite os arquivos da pasta `dados/`.
 */
export function LandingPage() {
  return (
    <div className={`${calSans.variable} ${inter.variable} min-h-screen bg-bk-canvas font-body text-bk-ink`}>
      <Cabecalho />

      <main>
        <Hero />
        <Segmentos />
        <Problema />
        <ComoFunciona />
        <Recursos />
        <Mensagens />
        <Precos />
        <Duvidas />
        <ChamadaFinal />
      </main>

      <Rodape />
    </div>
  )
}
