# Landing page da Backly

Código da página inicial (`/`), feito a partir do Figma **"Backly — Landing v2 (autoral)"**.
A rota fica em `src/app/page.tsx`, que só chama `<LandingPage />`. Todo o resto mora nesta pasta.

## Como ler esta pasta

Comece por `LandingPage.tsx`: ele mostra a ordem das seções. Depois abra a seção que quiser
em `components/secoes/`. Cada seção é uma pasta com o arquivo principal (mesmo nome da pasta)
e as partes menores que ele usa.

```
landing/
├── LandingPage.tsx        → monta a página: cabeçalho, seções e rodapé
├── fontes.ts              → Cal Sans (títulos) e Inter (textos), via next/font
├── tipos.ts               → tipos TypeScript dos dados (Plano, Recurso, Duvida...)
│
├── dados/                 → TEXTOS E LISTAS. Para mudar conteúdo, edite aqui
│   ├── conteudo.ts        → segmentos, sintomas, recursos, mensagens, dúvidas
│   ├── planos.ts          → planos e preços (e o desconto anual)
│   └── navegacao.ts       → links do menu e colunas do rodapé
│
├── components/
│   ├── ui/                → peças pequenas reaproveitadas (Botao, Logo, Avatar, ItemCheck...)
│   ├── layout/            → Cabecalho e Rodape
│   └── secoes/            → uma pasta por seção, na ordem da página:
│       ├── hero/              09:00 → "Cliente que vai, volta." + história da Camila
│       ├── segmentos/         faixa que passa sozinha (Barbearias, Pet shops...)
│       ├── problema/          "O cliente não reclama. Ele só some." + simulador
│       ├── como-funciona/     fundo escuro, 3 passos (dia 0, dia 6, dia 48)
│       ├── recursos/          celular que acompanha os 6 cards
│       ├── mensagens/         editor de mensagem + prévia no WhatsApp
│       ├── precos/            planos com botão Mensal/Anual
│       ├── duvidas/           perguntas que abrem e fecham
│       └── chamada-final/     "Pare de perder cliente que já era seu."
│
├── hooks/                 → lógica de animação no scroll (só no navegador)
│   ├── useHeroFixa.ts         → a hero fica presa e a história "sobe" no scroll
│   └── useCelularSegueCards.ts → o celular segue o card que está no meio da tela
│
├── utils/                 → funções puras, sem React
│   ├── formatos.ts        → formatarReais(49) → "R$ 49"
│   ├── simulador.ts       → conta do prejuízo das faltas
│   ├── animacao.ts        → limitar, suavizar (usadas pelos hooks)
│   └── imagens.ts         → caminhos das imagens em public/landing/
│
└── styles/                → CSS da landing (importado em src/app/globals.css)
    ├── tema.css           → cores, sombras e tamanhos de texto (tudo com prefixo bk-)
    ├── hero.css           → animação da hero
    ├── recursos.css       → celular, telas e selos da seção Recursos
    ├── segmentos.css      → animação da faixa
    └── simulador.css      → visual dos sliders
```

## Server Component x Client Component

Por padrão todo componente roda no **servidor** (não vai JavaScript para o navegador).
Só têm `"use client"` no topo os que precisam de estado ou de eventos:

| Arquivo | Por quê |
| --- | --- |
| `hero/HeroFixa.tsx` | escuta o scroll (usa `useHeroFixa`) |
| `recursos/RecursosAnimados.tsx` | escuta o scroll (usa `useCelularSegueCards`) |
| `problema/SimuladorPrejuizo.tsx` | sliders com `useState` |
| `precos/PlanosComCobranca.tsx` | botão Mensal/Anual com `useState` |
| `duvidas/ListaDuvidas.tsx` | qual pergunta está aberta |
| `ui/Interruptor.tsx` | liga/desliga |

Repare no padrão: a seção (ex.: `Precos.tsx`) continua no servidor e só a parte interativa
vira client. O conteúdo é passado como `children` ou props.

## Classes do tema

As cores e os textos do Figma viraram classes do Tailwind com prefixo `bk-`:

- Cores: `bg-bk-canvas`, `text-bk-ink`, `text-bk-accent`, `border-bk-line`...
- Títulos: `bk-h2`, `bk-h3`, `bk-titulo-hero`, `bk-titulo-gigante`
- Textos: `bk-texto`, `bk-texto-s`, `bk-texto-l`, `bk-label` (mono, maiúsculo)
- Largura do conteúdo: `bk-container` (1200px centralizado)

As bordas arredondadas usam valores fixos (`rounded-[24px]`), porque o tema do shadcn
muda o tamanho de `rounded-lg`, `rounded-xl` etc.

## Imagens

As 3 ilustrações do Figma ficam em `public/landing/`:

| Arquivo | Onde aparece | Camada no Figma |
| --- | --- | --- |
| `bumerangue-hero.png` | hero, abaixo do título | bumerangue da hero (exporte com rotação 0°; o código já gira -14,3°) |
| `mao-empresario.png` | chamada final, à esquerda | mão do empresário |
| `mao-bumerangue.png` | chamada final, à direita | mão segurando o bumerangue |

Enquanto um arquivo não existir, a seção apenas não mostra a imagem.

## Rodar

```bash
cd frontend
npm run dev
```

Abra http://localhost:3000.
