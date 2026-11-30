"use client"

import { useSyncExternalStore } from "react"

const DAY_MS = 24 * 60 * 60 * 1000

const subscribe = () => () => {}
const getSnapshot = () => Math.floor(Date.now() / DAY_MS) * DAY_MS
const getServerSnapshot = () => null

/**
 * Início do dia atual (timestamp) — `null` durante a pré-renderização no servidor.
 *
 * Com `cacheComponents` ativo, ler o relógio durante o prerender quebra o build.
 * O `useSyncExternalStore` garante que `Date.now()` só seja chamado no navegador,
 * sem causar erro de hidratação.
 */
export function useToday(): number | null {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}
