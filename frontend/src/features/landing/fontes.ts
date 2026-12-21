import { Cal_Sans, Inter } from "next/font/google"

/**
 * Fontes da landing page.
 * - Cal Sans: títulos e números grandes (classe `font-display`)
 * - Inter: textos e botões (classe `font-body`)
 * A Geist Mono (rótulos e dados) já vem do layout raiz como `font-mono`.
 *
 * Cada fonte vira uma variável CSS. A `LandingPage` aplica as duas no elemento raiz
 * e o tema.css liga essas variáveis às classes do Tailwind.
 */
export const calSans = Cal_Sans({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-cal-sans",
})

export const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})
