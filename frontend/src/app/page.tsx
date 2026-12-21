import type { Metadata } from "next"

import { LandingPage } from "@/features/landing/LandingPage"

export const metadata: Metadata = {
  title: { absolute: "Backly · Cliente que vai, volta." },
  description: "A Backly organiza seus horários, confirma cada atendimento e chama de volta pelo WhatsApp quem sumiu.",
}

/** Página inicial (/): a landing page. O conteúdo fica em src/features/landing. */
export default function Home() {
  return <LandingPage />
}
