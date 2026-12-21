"use client"

import { useHeroFixa } from "../../../hooks/useHeroFixa"

type HeroFixaProps = {
  children: React.ReactNode
}

/**
 * Casca da hero que liga a interação de rolagem.
 * Só ela é Client Component: o conteúdo (children) continua sendo
 * renderizado no servidor, o que deixa a página mais leve.
 */
export function HeroFixa({ children }: HeroFixaProps) {
  const refSecao = useHeroFixa()

  return (
    <section ref={refSecao} id="hero" data-fixa="false" className="bk-hero overflow-x-clip">
      <div className="bk-hero-pino">{children}</div>
    </section>
  )
}
