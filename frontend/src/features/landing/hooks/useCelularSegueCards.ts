"use client"

import { useEffect, useRef } from "react"

import { limitar, MIDIA_DESKTOP, MIDIA_MOVIMENTO_REDUZIDO, suavizar } from "../utils/animacao"

/** Tamanho do celular quando ele está acompanhando os cards (62%). */
const ESCALA_NOS_CARDS = 0.62
/** Quanto o celular vai para o lado do card ativo. */
const DESLOCAMENTO_LATERAL = 48
/** Inclinação do celular no topo da seção. */
const INCLINACAO_INICIAL = 6
/** Quanto o celular anda em direção ao alvo a cada quadro (60 fps). */
const FACILIDADE = 0.12
/** Velocidade máxima do celular, em px por milissegundo (evita tranco). */
const VELOCIDADE_MAXIMA = 2.2

type Pose = { x: number; y: number; escala: number; giro: number }

/**
 * Interação de Recursos (nota "Interação · parallax" no Figma):
 * - No topo, o celular fica grande ao lado do título gigante e os selos fazem parallax.
 * - Ele começa a encolher no meio do título e entra nos cards devagar.
 * - Nos cards em zigue-zague fica em 62%, desce junto, vai 48px para o lado
 *   do card ativo e inclina 4°. A tela do celular troca para o recurso do card.
 * - No celular ou com "reduzir movimento", tudo fica estático em uma coluna.
 *
 * O celular não muda de lugar no HTML: o hook só calcula para onde ele deve ir
 * e aplica um `transform` (translate + rotate + scale) a partir da posição original.
 *
 * Uso: `const ref = useCelularSegueCards()` e depois `<section ref={ref}>`.
 */
export function useCelularSegueCards() {
  // Referência para a <section>. Quem usa o hook coloca ela em `ref={...}`.
  const refSecao = useRef<HTMLElement>(null)

  useEffect(() => {
    const secao = refSecao.current
    if (!secao) return

    const topo = secao.querySelector<HTMLElement>("[data-recursos-topo]")
    const palco = secao.querySelector<HTMLElement>("[data-recursos-palco]")
    const celular = secao.querySelector<HTMLElement>("[data-recursos-celular]")
    const cartoes = Array.from(secao.querySelectorAll<HTMLElement>("[data-recursos-cartao]"))
    const telas = Array.from(secao.querySelectorAll<HTMLElement>("[data-recursos-tela]"))
    if (!topo || !palco || !celular || cartoes.length === 0) return

    const desktop = window.matchMedia(MIDIA_DESKTOP)
    const movimentoReduzido = window.matchMedia(MIDIA_MOVIMENTO_REDUZIDO)

    let ligado = false
    let medidas: {
      /** Centro do celular na posição original (coordenadas da seção) */
      origemX: number
      origemY: number
      /** Onde o celular começa a descer */
      inicioDescida: number
      /** Linha do meio entre as duas colunas de cards */
      meioX: number
      cartoes: { y: number; lado: number }[]
    } | null = null

    let atual: Pose | null = null
    let alvo: Pose | null = null
    let animando = false
    let ultimoTempo = 0
    let ativo: number | null = null
    let quadroAgendado = false

    function topoDaSecao() {
      return secao!.getBoundingClientRect().top + window.scrollY
    }

    function aplicar(pose: Pose) {
      const dx = pose.x - medidas!.origemX
      const dy = pose.y - medidas!.origemY
      celular!.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px) rotate(${pose.giro.toFixed(2)}deg) scale(${pose.escala.toFixed(3)})`
    }

    /** Anda um pouco em direção ao alvo a cada quadro, com velocidade limitada. */
    function deslizar(agora: number) {
      if (!ligado || !atual || !alvo) {
        animando = false
        return
      }
      const dt = ultimoTempo ? Math.min(64, agora - ultimoTempo) : 16.7
      ultimoTempo = agora
      const fator = 1 - Math.pow(1 - FACILIDADE, dt / 16.7)
      const passo = (de: number, para: number, limite: number) =>
        de + limitar((para - de) * fator, -limite * dt, limite * dt)

      atual = {
        x: passo(atual.x, alvo.x, VELOCIDADE_MAXIMA),
        y: passo(atual.y, alvo.y, VELOCIDADE_MAXIMA),
        escala: passo(atual.escala, alvo.escala, 0.0025),
        giro: passo(atual.giro, alvo.giro, 0.06),
      }

      const chegou =
        Math.abs(atual.x - alvo.x) < 0.3 &&
        Math.abs(atual.y - alvo.y) < 0.3 &&
        Math.abs(atual.escala - alvo.escala) < 0.001 &&
        Math.abs(atual.giro - alvo.giro) < 0.02
      if (chegou) atual = { ...alvo }

      aplicar(atual)

      if (chegou) {
        animando = false
        ultimoTempo = 0
      } else {
        requestAnimationFrame(deslizar)
      }
    }

    function mirar(novoAlvo: Pose, pular: boolean) {
      alvo = novoAlvo
      if (pular || !atual) {
        atual = { ...novoAlvo }
        aplicar(atual)
        return
      }
      if (!animando) {
        animando = true
        ultimoTempo = 0
        requestAnimationFrame(deslizar)
      }
    }

    function ativar(indice: number) {
      if (indice === ativo) return
      ativo = indice
      cartoes.forEach((cartao, i) => (cartao.dataset.ativo = String(i === indice)))
      const telaDesejada = indice < 0 ? "inicio" : String(indice + 1)
      telas.forEach((tela) => (tela.dataset.ativa = String(tela.dataset.recursosTela === telaDesejada)))
    }

    /** Mede posições na página. Roda no início e quando a janela muda de tamanho. */
    function medir() {
      ligado = desktop.matches && !movimentoReduzido.matches
      secao!.dataset.movimento = String(ligado)

      // Volta o celular para a posição original antes de medir
      celular!.style.transform = ""
      atual = null
      if (!ligado) {
        secao!.dataset.seguindo = "false"
        medidas = null
        ativar(-1)
        atualizar()
        return
      }

      const inicio = topoDaSecao()
      const caixaCelular = celular!.getBoundingClientRect()
      const caixaTopo = topo!.getBoundingClientRect()
      const caixaPrimeiro = cartoes[0].getBoundingClientRect()
      const caixaSegundo = (cartoes[1] ?? cartoes[0]).getBoundingClientRect()
      // O meio fica entre o card da esquerda e o da direita
      const meioX = (caixaPrimeiro.left + caixaSegundo.right) / 2

      medidas = {
        origemX: caixaCelular.left + caixaCelular.width / 2 + window.scrollX,
        origemY: caixaCelular.top + caixaCelular.height / 2 + window.scrollY - inicio,
        inicioDescida: caixaTopo.top + window.scrollY - inicio + caixaTopo.height * 0.55,
        meioX: meioX + window.scrollX,
        cartoes: cartoes.map((cartao) => {
          const caixa = cartao.getBoundingClientRect()
          return {
            y: caixa.top + caixa.height / 2 + window.scrollY - inicio,
            lado: cartao.dataset.lado === "esquerda" ? -1 : 1,
          }
        }),
      }
      atualizar(true)
    }

    /** Lê a rolagem e define para onde o celular deve ir. */
    function atualizar(pular = false) {
      quadroAgendado = false

      // Parallax dos selos (de -0,5 a 0,5 enquanto o topo passa pela tela)
      const caixaTopo = topo!.getBoundingClientRect()
      const passagem = limitar((window.innerHeight - caixaTopo.top) / (window.innerHeight + caixaTopo.height), 0, 1)
      const desvio = ligado ? 0.5 - passagem : 0
      palco!.style.setProperty("--c1", `${(desvio * 260).toFixed(1)}px`)
      palco!.style.setProperty("--c2", `${(desvio * 120).toFixed(1)}px`)
      palco!.style.setProperty("--c3", `${(desvio * 320).toFixed(1)}px`)

      if (!ligado || !medidas) return

      const { cartoes: posicoes, origemX, origemY, inicioDescida, meioX } = medidas
      const centroTela = window.scrollY + window.innerHeight / 2 - topoDaSecao()
      const primeiro = posicoes[0].y
      const ultimo = posicoes[posicoes.length - 1].y

      // b: 0 = celular no topo, 1 = celular acompanhando os cards
      const b = suavizar(limitar((centroTela - inicioDescida) / Math.max(1, primeiro - inicioDescida), 0, 1))
      const yNosCards = limitar(centroTela, primeiro, ultimo)

      // Entre quais cards estamos? Interpola o lado entre os dois.
      let i = 0
      while (i < posicoes.length - 1 && yNosCards > posicoes[i + 1].y) i++
      const de = posicoes[i]
      const para = posicoes[Math.min(i + 1, posicoes.length - 1)]
      const t = para === de ? 0 : suavizar(limitar((yNosCards - de.y) / (para.y - de.y), 0, 1))
      const lado = de.lado + (para.lado - de.lado) * t

      const xNosCards = meioX + lado * DESLOCAMENTO_LATERAL
      const giroNosCards = lado * 4
      const yInicial = origemY + desvio * 180

      mirar(
        {
          x: origemX + (xNosCards - origemX) * b,
          y: yInicial + (yNosCards - yInicial) * b,
          escala: 1 + (ESCALA_NOS_CARDS - 1) * b,
          giro: INCLINACAO_INICIAL + (giroNosCards - INCLINACAO_INICIAL) * b,
        },
        pular,
      )

      secao!.dataset.seguindo = String(b > 0.5)

      // Card ativo = o mais perto do centro da tela
      let maisPerto = -1
      if (b > 0.5) {
        maisPerto = 0
        posicoes.forEach((posicao, k) => {
          if (Math.abs(posicao.y - yNosCards) < Math.abs(posicoes[maisPerto].y - yNosCards)) maisPerto = k
        })
      }
      ativar(maisPerto)
    }

    function aoRolar() {
      if (quadroAgendado) return
      quadroAgendado = true
      requestAnimationFrame(() => atualizar())
    }

    medir()
    window.addEventListener("scroll", aoRolar, { passive: true })
    window.addEventListener("resize", medir)
    desktop.addEventListener("change", medir)
    movimentoReduzido.addEventListener("change", medir)
    document.fonts?.ready.then(medir)

    return () => {
      ligado = false
      window.removeEventListener("scroll", aoRolar)
      window.removeEventListener("resize", medir)
      desktop.removeEventListener("change", medir)
      movimentoReduzido.removeEventListener("change", medir)
    }
  }, [])

  return refSecao
}
