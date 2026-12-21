import { existsSync } from "node:fs"
import path from "node:path"

/**
 * Imagens da landing exportadas do Figma. Elas ficam em `public/landing/`.
 * (Só podem ser usadas em Server Components, porque checam o disco.)
 */
export const imagens = {
  bumerangueHero: "/landing/bumerangue-hero.png",
  maoEmpresario: "/landing/mao-empresario.png",
  maoBumerangue: "/landing/mao-bumerangue.png",
} as const

/**
 * Diz se a imagem já foi colocada em `public/`. Enquanto o arquivo não existir,
 * a seção simplesmente não mostra a imagem (em vez de um ícone de imagem quebrada).
 */
export function imagemExiste(caminhoPublico: string): boolean {
  return existsSync(path.join(process.cwd(), "public", caminhoPublico))
}
