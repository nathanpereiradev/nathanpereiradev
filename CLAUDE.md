# nathanpereiradev.com.br: regras do projeto

Portfólio de Nathan Pereira (Mobile & FullStack). Repositório `nathanussk/nathanpereiradev`.

## Stack
- Next.js (App Router, Turbopack) + React 19
- TypeScript **strict**: `noUncheckedIndexedAccess`, **zero `any`** (o ESLint bloqueia `@typescript-eslint/no-explicit-any`)
- Tailwind CSS v4: configuração CSS-first em `src/app/globals.css` (`@theme`), sem `tailwind.config`
- Motion (sucessor do Framer Motion): importar sempre de `"motion/react"`
- Ícones: `lucide-react` (stroke 1.5)
- Fontes via `next/font/google`: Plus Jakarta Sans (display), Inter (texto), JetBrains Mono (mono)

## Comandos
| Comando | Uso |
|---|---|
| `npm run dev` | servidor local |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run lint` | ESLint |
| `npm run build` | build de produção |

Antes de declarar qualquer fase concluída, `npm run typecheck`, `npm run lint` e `npm run build` precisam passar.

## Fontes de verdade
- **Visual:** `DESIGN.md`. Tokens, tipografia, padrões de componente, regras anti-AI slop e regras de movimento. Não inventar cor, fonte ou espaçamento fora dele.
- **Conteúdo:** `src/data/` (`profile.ts`, `services.ts`, `projects.ts`, tipos em `types.ts`). **Nenhum texto, link ou contato hardcoded em componentes.** Tudo vem de `@/data`, bilíngue (`Localized<T>` com `pt`/`en`).
- Cases corporativos respeitam NDA: sem nomes internos de produto, telas, métricas ou arquitetura proprietária.

## Código
- Server Components por padrão. `"use client"` só nas folhas que animam ou têm estado.
- Animar apenas `transform` e `opacity`. Respeitar `useReducedMotion`.
- Componentes em `src/components/`, com uma seção por pasta quando crescer.

## Regras obrigatórias de Git
- **Branches SEMPRE no padrão `dev-<nome-da-branch>`** (ex.: `dev-hero-servicos-projetos`). **Nunca** usar `chore/`, `feat/`, `fix/` ou qualquer prefixo com barra no nome da branch.
- **Commits e títulos de PR em Conventional Commits, com descrição em PT-BR:**
  `feat:`, `fix:`, `style:`, `refactor:`, `docs:` (e `test:`, `perf:`, `build:` quando couber).
  Exemplo: `feat: adiciona seção de serviços com números vazados`.
- **Nunca commitar nem dar push sem confirmação explícita do Nathan.** Preparar a mensagem, mostrar os arquivos e aguardar o "ok".
- **Proibição estrita de atribuição:** NUNCA incluir `Co-Authored-By`, rodapés, assinaturas, "Generated with…" ou qualquer menção a Claude, Anthropic ou IA em mensagens de commit ou descrições de Pull Request. (A atribuição automática está desligada em `.claude/settings.json`.)
- Nunca commitar `.env*` (exceto `.env.example`), chaves ou credenciais.

## Protocolo obrigatório de troca de modelo e `/clear`
Toda **conclusão de fase**, **plano aprovado** ou **mudança de escopo** termina com o bloco abaixo, exatamente com este título:

```
### CHECKPOINT DE TERMINAL (PRÓXIMA AÇÃO)
- Status: <o que foi concluído / o que está pendente>
- /clear: <SIM | NÃO> (<quando: ex. após o commit>)
- Modelo: </model sonnet | /model opus>: <motivo>
- Plan Mode: <ATIVAR | DESATIVAR>
- Branch: dev-<nome>
- Próximo passo: <ação concreta seguinte>
```

Critério de modelo:
- `/model opus`: planejamento, arquitetura, decisões de design, debugging difícil, mudança de escopo.
- `/model sonnet`: implementação de um plano/DESIGN.md já fechado, ajustes pontuais, refactors mecânicos.
