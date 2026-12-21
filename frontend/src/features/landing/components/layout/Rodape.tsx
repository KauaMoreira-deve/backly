import Link from "next/link"

import { colunasRodape } from "../../dados/navegacao"
import { Logo } from "../ui/Logo"
import { PilulaStatus } from "../ui/PilulaStatus"

/** Rodapé com links, linha de direitos e o "Backly." gigante cortado embaixo. */
export function Rodape() {
  return (
    <footer className="bk-container pt-6">
      {/* Marca + colunas de links */}
      <div className="flex flex-col gap-10 lg:flex-row lg:justify-between">
        <div className="max-w-[336px]">
          <Logo />
          <p className="mt-4 bk-texto-s text-bk-ink-2">
            Agendamento e recuperação de clientes para negócios que vivem de agenda.
          </p>
          <PilulaStatus className="mt-4" />
        </div>

        <nav aria-label="Rodapé" className="flex flex-wrap gap-x-[72px] gap-y-8">
          {colunasRodape.map((coluna) => (
            <div key={coluna.titulo}>
              <h3 className="bk-label text-bk-ink-3">{coluna.titulo}</h3>
              <ul className="mt-3 flex flex-col gap-3">
                {coluna.links.map((link) => (
                  <li key={link.titulo}>
                    <Link
                      href={link.href}
                      className="text-sm leading-[1.4] font-medium text-bk-ink-2 transition-colors hover:text-bk-ink"
                    >
                      {link.titulo}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      {/* Linha de direitos */}
      <div className="mt-14 flex flex-col gap-2 border-t border-bk-line pt-6 bk-texto-s text-bk-ink-3 sm:flex-row sm:justify-between">
        <p>© 2026 Backly. Todos os direitos reservados.</p>
        <p>Feito no Brasil, para quem vive de agenda.</p>
      </div>

      {/* Assinatura gigante: o tamanho acompanha a largura do conteúdo (330px em 1200px) */}
      <div aria-hidden="true" className="mt-14 overflow-hidden text-center">
        <p className="-mb-[0.1em] font-display text-[calc(min(1200px,100vw-32px)*0.275)] leading-none tracking-[0.02em] text-bk-ink">
          Backly<span className="text-bk-accent">.</span>
        </p>
      </div>
    </footer>
  )
}
