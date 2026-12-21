"use client"

import { useEffect, useRef } from "react"

import { limitar, MIDIA_DESKTOP, MIDIA_MOVIMENTO_REDUZIDO, suavizarSaida } from "../utils/animacao"

/** Em que ponto da rolagem (0 a 1) a linha do tempo chega em cada marco. */
const MARCOS = [0.06, 0.3, 0.54, 0.78]

/**
 * Interação da hero (nota "Interação · scroll" no Figma):
 * 1. A hero fica presa na tela por mais ou menos uma tela de rolagem.
 * 2. O texto sobe 170px e some; a faixa da história sobe ~21% da altura da tela.
 * 3. Cada card perde o desnível quando a linha do tempo chega no marco dele, e o marco fica azul.
 * 4. Depois a hero solta e a página segue.
 *
 * Em telas baixas, no celular ou com "reduzir movimento", a hero não prende.
 *
 * Uso: `const ref = useHeroFixa()` e depois `<section ref={ref}>`.
 *
 * Como funciona: em vez de re-renderizar o React a cada rolagem (seria lento),
 * o hook escreve variáveis CSS (`--p`, `--pi`) direto nos elementos. O CSS
 * (styles/hero.css) usa essas variáveis para mover as coisas.
 */
export function useHeroFixa() {
  // Referência para a <section>. Quem usa o hook coloca ela em `ref={...}`.
  const refSecao = useRef<HTMLElement>(null)

  useEffect(() => {
    const secao = refSecao.current
    if (!secao) return

    // Elementos marcados com data-* no JSX da hero
    const interno = secao.querySelector<HTMLElement>("[data-hero-interno]")
    const historia = secao.querySelector<HTMLElement>("[data-hero-historia]")
    const momentos = Array.from(secao.querySelectorAll<HTMLElement>("[data-hero-momento]"))
    if (!interno || !historia) return

    const desktop = window.matchMedia(MIDIA_DESKTOP)
    const movimentoReduzido = window.matchMedia(MIDIA_MOVIMENTO_REDUZIDO)
    let fixa = false
    let quadroAgendado = false

    /** Decide se a hero pode ficar presa (precisa caber inteira na tela). */
    function medir() {
      secao!.dataset.fixa = "false"
      const alturaConteudo = historia!.getBoundingClientRect().bottom - interno!.getBoundingClientRect().top + 24
      fixa = desktop.matches && !movimentoReduzido.matches && alturaConteudo <= window.innerHeight
      secao!.dataset.fixa = String(fixa)
      atualizar()
    }

    /** Lê a rolagem e escreve as variáveis CSS. */
    function atualizar() {
      quadroAgendado = false
      let progresso = 0

      if (fixa) {
        const percurso = secao!.offsetHeight - window.innerHeight
        progresso = limitar((window.scrollY - secao!.offsetTop) / percurso, 0, 1)
      }

      secao!.style.setProperty("--p", progresso.toFixed(4))

      momentos.forEach((momento, indice) => {
        const marco = MARCOS[indice] ?? 1
        const alinhamento = fixa ? suavizarSaida(limitar((progresso - marco + 0.04) / 0.26, 0, 1)) : 0
        momento.style.setProperty("--pi", alinhamento.toFixed(4))
        momento.dataset.ligado = String(fixa && progresso >= marco)
      })
    }

    function aoRolar() {
      if (quadroAgendado) return
      quadroAgendado = true
      requestAnimationFrame(atualizar)
    }

    medir()
    window.addEventListener("scroll", aoRolar, { passive: true })
    window.addEventListener("resize", medir)
    desktop.addEventListener("change", medir)
    movimentoReduzido.addEventListener("change", medir)
    // As fontes mudam a altura do texto: mede de novo quando terminarem de carregar.
    document.fonts?.ready.then(medir)

    // Limpeza: remove os ouvintes quando o componente sai da tela.
    return () => {
      window.removeEventListener("scroll", aoRolar)
      window.removeEventListener("resize", medir)
      desktop.removeEventListener("change", medir)
      movimentoReduzido.removeEventListener("change", medir)
    }
  }, [])

  return refSecao
}
