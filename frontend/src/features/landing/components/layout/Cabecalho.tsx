import Link from "next/link"

import { linksMenu } from "../../dados/navegacao"
import { Botao } from "../ui/Botao"
import { Logo } from "../ui/Logo"

/**
 * Topo da página: logo à esquerda, menu em pílula no meio e ações à direita.
 * No celular o menu some e fica só o logo + "Testar grátis".
 */
export function Cabecalho() {
  return (
    <header className="bk-container flex items-center justify-between gap-6 py-5 lg:grid lg:grid-cols-[1fr_auto_1fr]">
      <Logo />

      <nav
        aria-label="Seções da página"
        className="hidden gap-0.5 rounded-full border border-bk-line bg-bk-surface p-[5px] lg:flex"
      >
        {linksMenu.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="rounded-full px-4 py-2 text-sm leading-[1.4] font-medium text-bk-ink-2 transition-colors hover:bg-bk-sunken hover:text-bk-ink"
          >
            {link.titulo}
          </Link>
        ))}
      </nav>

      <div className="flex items-center gap-5 justify-self-end">
        <Link href="#" className="hidden text-[15px] leading-[1.4] font-semibold text-bk-ink lg:inline">
          Entrar
        </Link>
        <Botao href="#precos" estilo="escuro" tamanho="sm">
          Testar grátis
        </Botao>
      </div>
    </header>
  )
}
