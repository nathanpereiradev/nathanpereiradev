# DESIGN.md: Alexfolio Edition

Fonte de verdade visual do portfólio. Os tokens vivem em `src/app/globals.css` (`@theme`). Este documento explica **como** usá-los.

## 1. Conceito
Referência estrutural: `td-alexfolio.framer.website`. Dela vêm a tipografia gigante, os grids editoriais, os números vazados, as linhas com borda fina e o footer com marquee. A **Alexfolio Edition** inverte a paleta: base quase preta, superfícies grafite, **um único acento laranja-vermelho** e um footer claro de contraste. O resultado deve parecer editorial e técnico, não template.

## 2. Tokens

### Cores
| Token | Valor | Uso |
|---|---|---|
| `bg` | `#0D0D0D` | fundo da página |
| `surface` | `#151517` | cards, blocos elevados (sem sombra) |
| `accent` | `#F04E2A` | label `//`, item ativo, hover, metade destacada da citação. **Nunca** em grandes áreas de fundo |
| `fg` | `#F4F4F2` | texto principal |
| `fg-muted` | `fg` @ 60% | texto de apoio, descrições |
| `fg-subtle` | `fg` @ 40% | números mono inativos, metadados |
| `line` | `rgba(255,255,255,0.10)` | todas as bordas e divisórias (1px) |
| `outline` | `rgba(255,255,255,0.45)` | contorno 1px dos numerais vazados (`type-stroke-strong`) |
| `footer` | `#DCDCD9` | fundo do footer "Reach Out" |
| `footer-fg` | `#0D0D0D` | texto do footer |
| `footer-line` | `rgba(13,13,13,0.12)` | bordas no footer |

### Tipografia
| Papel | Família | Tamanho @1440 | Peso | Line-height | Tracking | Classe |
|---|---|---|---|---|---|---|
| Mega (hero, marquee) | Plus Jakarta Sans | 280px (`clamp(72px,19.5vw,280px)`) | 500 | 0.8 | -0.04em | `font-display text-mega` |
| Título de seção/serviço | Plus Jakarta Sans | 54px | 600 | 1 | -0.03em | `font-display text-section` |
| Título de card | Plus Jakarta Sans | 32px | 600 | 1.25 | -0.033em | `font-display text-card` |
| Label de seção | Plus Jakarta Sans | 18px | 600 | 24px | 0 | `font-display text-label text-accent` |
| Lead / nav / contato | Inter | 18px | 400 | 1.4 | 0 | `text-lead` |
| Corpo | Inter | 14px | 400 | 1.4 | +0.01em | `text-body` |
| Números, anos, contador | JetBrains Mono | 18px | 400 | 26px | +0.01em | `font-mono text-label` |
| H1 de página interna | Plus Jakarta Sans | 120px (`clamp(56px,8.4vw,120px)`) | 600 | 0.9 | -0.04em | `font-display text-display` |
| Numeral vazado (serviços, Facts) | **Archivo Narrow** | 252px (`clamp(120px,17.5vw,252px)`) | 400 | 0.85 | -0.02em | `font-numeral text-numeral type-stroke-strong` |

A Archivo Narrow (condensada) é usada **somente** em numerais mega. Nada de texto corrido nela.

Regra: hierarquia por **tamanho e peso**, nunca por caixa-alta. Sem uppercase com tracking largo.

### Espaçamento e raio
| Token | Valor |
|---|---|
| `--gutter` | 20px (`px-gutter`) |
| `--section-y` | 120px (`py-section`) |
| `--row-h` | 52px (linha de tabela) |
| Entre grupos de serviço | 240px |
| Entre cards de projeto | 200px |
| `radius-card` | 20px (card), padding interno 12px |
| `radius-media` | 16px (imagem dentro do card) |
| `radius-pill` | 56px (botões), padding 20px × 40px |

## 3. Padrões de componente

### Label de seção
`// Serviços`: o `//` e o texto no `accent`, em 18px/600, alinhados ao gutter, no topo da seção.

### Linha de tabela (serviços e experiências)
- Altura mínima de 52px, padding 16px × 24px, **borda top** de 1px `line`, e a última linha também com borda bottom.
- Título em 18px/600 à esquerda; número ou ano em mono `fg-subtle` à direita.
- **Experiências:** `Empresa — Cargo` | clientes em `fg-muted` | período em mono à direita.
- **Hover (somente transform/opacity):**
  - Barra de 2px do `accent` ancorada à esquerda, com `scaleX(0→1)` e `origin-left`.
  - Título com `translateX(8px)`.
  - Ícone `ArrowUpRight` com `opacity 0→1` e `translate(-4px,4px)→(0,0)`.
  - Duração de 300ms com `ease-out-expo`.
  - Não muda o `background-color`.
  - **Variante "inundar" (tabela full-width de /projetos):** uma camada absoluta `accent` sobe com `scaleY 0→1` (origem embaixo), e uma segunda camada de texto em `bg` entra por `opacity`. O `background-color` continua sem ser animado.

### Número vazado (serviços)
- Número mono gigante (`text-mega`) com `.text-outline`, ou seja, contorno de 1px e preenchimento transparente, na cor `fg-subtle`.
- Fica `sticky` na coluna esquerda (~1/3 da largura) e troca `01→04` conforme o grupo ativo.
- A troca é um crossfade com `opacity` + `translateY`.

### Card de projeto
- Bloco `surface` com raio de 20px e padding de 12px.
- Mídia à esquerda (~63%) com raio de 16px; texto à direita com padding de 32px.
- Ano em mono `(2024)`, título `text-card` e tags em `text-body` `fg-muted`.
- Slots `coming-soon`: sem mídia falsa; usar o subdomínio em mono como elemento visual.

### Seletor de depoimentos
- Contador `01/02` em mono: o atual no `accent`, o total em `fg-subtle`.
- Citação em `text-section` peso 500, com line-height ~1.1. A segunda metade da frase vai no `accent`.
- Assinatura `// Nome` em 18px/600, com o cargo abaixo em `text-body` `fg-muted`.
- Avatares de 72px em coluna à direita:
  - Inativos com `opacity .5`.
  - Ativo com `opacity 1` e anel de 2px `accent`.
  - Sem foto real, usar iniciais em mono sobre `surface`.
- A troca de depoimento usa `opacity` + `translateY(12px)`.

### Footer claro com marquee
- Fundo `footer`, texto `footer-fg`, altura mínima de ~100dvh.
- Marquee com o nome/CTA em `text-mega`, em loop infinito por `translateX` (`animate-marquee`) e conteúdo duplicado para não haver corte.
- Contato em linhas `Label: valor` (18px, label em 600): e-mail, WhatsApp e disponibilidade.
- Redes com ícone Lucide + texto. Botão circular de voltar ao topo, com 44px.

### Retrato
- Avatar ilustrado inline (`Portrait` + `AvatarArt`), sem caixa: traço em `--portrait-ink` e preenchimento em `--portrait-paper`. Escuro: `fg` sobre `bg`. Claro (footer): `footer-fg` sobre `footer`.
- O preenchimento tem a cor do fundo, então recorta o marquee que passa atrás. Um segundo marquee só em contorno (`type-stroke-var` + `--stroke-color`) cruza a silhueta por cima.
- Foto real (`/nathan-portrait.png`), quando existir, tem prioridade e recebe tratamento P&B estático (Dither Image da Cult UI é o único tratamento permitido).

### Mockups de projeto
- Molduras adaptadas da Cult UI (`vendor/cult-ui`): iPhone 17 Pro Max (9:16) e Pro Display XDR (16:9), em grafite chapado com hairline de 1px, **sem** gradiente, sombra, glow, dock ou ícones de marca.
- A tela é sempre um screenshot real de `public/projects/`. Sem arquivo, entra um fallback tipográfico; nunca um retângulo vazio.

### Transição entre páginas
- Cortina full-screen `accent`: cobre com `scaleY 0→1` (origem embaixo, 600ms), troca a rota e revela com `scaleY 1→0` (origem em cima, 700ms), `ease-out-expo`.
- Back/forward do navegador não usa cortina. Reduced motion navega direto.

### Cursor "Ver/View"
- Círculo `accent` de 88px seguindo o mouse (mola em `transform`) sobre `[data-cursor="view"]`. Só com `pointer: fine`, `aria-hidden` e sem capturar eventos.

## 4. Regras anti-AI slop (obrigatórias)
**Proibido:**
- Gradientes (roxo, neon, mesh) e qualquer texto com gradiente.
- Glow, `box-shadow` decorativa, glassmorphism e backdrop-blur.
- Blobs, orbs, partículas e elementos 3D de banco de imagens.
- Emojis como ícone e badges do tipo "✨ New" / "🚀".
- Labels uppercase com letter-spacing largo, pills de "tag" em todo lugar.
- Cards genéricos com sombra em grid 3×3.
- Elementos pulsando, bouncing ou girando sem função.
- Copy genérica ("soluções inovadoras", "transformando ideias"). Usar fatos reais de `src/data/`.

**Obrigatório:**
- Um único acento (`accent`), aplicado com parcimônia.
  - **Exceção transitória:** o `accent` pode cobrir área grande só durante movimento, ou seja, na cortina de rota e no preenchimento da linha de tabela no hover (camada com `scaleX`/`scaleY`, nunca `background-color` animado). Em repouso, a regra volta a valer.
- Bordas de 1px `line` como principal recurso de estrutura.
- Ícones só do Lucide, stroke 1.5, tamanho 16 a 20px.
- Alinhamento rígido ao gutter e a um grid de 12 colunas.

## 5. Movimento (60fps)
- Animar **somente `transform` e `opacity`**. Proibido animar `width`, `height`, `top`, `left`, `margin`, `padding`, `box-shadow`, `filter` e `background-color`.
- `will-change` só durante a animação, nunca global.
- Durações: 200ms (micro), 300ms (hover), 600 a 800ms (entrada de seção). Easing `ease-out-expo` ou `ease-snappy`.
- Reveal ao scroll: `opacity 0→1` e `translateY(24px→0)`, uma vez (`once: true`).
- `useReducedMotion()` desliga deslocamentos (mantém só fade). O CSS global já zera animações em `prefers-reduced-motion`.
- Marquee: `translate3d` em loop linear, pausado fora da viewport quando possível.
- Componentes de terceiros (`src/components/vendor/`) seguem as mesmas regras: blur/`filter` animado foi removido do CountUp (roll), do SplitText (efeito `blur` excluído) e do DirectionAwareTabs; o `LogoLoop` deve ser usado com `muted={0}` (o modo muted anima `filter`); o `CountUp` em `roll` deve manter o mesmo número de dígitos entre `from` e `to` (a entrada de coluna nova anima `width`).
