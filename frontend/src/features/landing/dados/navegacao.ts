import type { LinkMenu } from "../tipos"

/** Links do menu do topo. O `href` aponta para o `id` de cada seção. */
export const linksMenu: LinkMenu[] = [
  { titulo: "Como funciona", href: "#como-funciona" },
  { titulo: "Recursos", href: "#recursos" },
  { titulo: "Preços", href: "#precos" },
  { titulo: "Dúvidas", href: "#duvidas" },
]

/** Colunas de links do rodapé. */
export const colunasRodape: { titulo: string; links: LinkMenu[] }[] = [
  { titulo: "Produto", links: linksMenu },
  {
    titulo: "Empresa",
    links: [
      { titulo: "Sobre", href: "#" },
      { titulo: "Blog", href: "#" },
      { titulo: "Contato", href: "#" },
    ],
  },
  {
    titulo: "Legal",
    links: [
      { titulo: "Termos de uso", href: "#" },
      { titulo: "Privacidade", href: "#" },
      { titulo: "LGPD", href: "#" },
    ],
  },
]
