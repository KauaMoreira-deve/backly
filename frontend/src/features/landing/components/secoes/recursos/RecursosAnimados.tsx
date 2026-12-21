"use client"

import { useCelularSegueCards } from "../../../hooks/useCelularSegueCards"

type RecursosAnimadosProps = {
  children: React.ReactNode
}

/**
 * Casca da seção Recursos que liga a animação do celular.
 * Igual à hero: só a casca é Client Component, o conteúdo vem do servidor.
 */
export function RecursosAnimados({ children }: RecursosAnimadosProps) {
  const refSecao = useCelularSegueCards()

  return (
    <section
      ref={refSecao}
      id="recursos"
      data-movimento="false"
      className="bk-recursos overflow-x-clip pt-20 pb-24 lg:pt-[120px] lg:pb-40"
    >
      {children}
    </section>
  )
}
