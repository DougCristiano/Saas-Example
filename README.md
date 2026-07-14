# Analytics — Dashboard SaaS Admin

Painel administrativo de métricas (vendas, usuários, engajamento) para um SaaS fictício. Projeto de portfólio focado em demonstrar domínio da fronteira Server/Client Components no Next.js App Router, cache de dados no cliente com TanStack Query e composição de UI acessível com Shadcn.

## Stack

- **Next.js 16** (Turbopack) + **React 19** + TypeScript 5.9.3
- **Tailwind CSS 4** (CSS-first) + Radix UI
- **Framer Motion** para microinterações
- **Zustand 5** para estado de UI (filtros de período/categoria)
- **TanStack Query 5** para cache/paginação/revalidação de dados de servidor
- **Recharts 3** para os gráficos
- **next-themes** para dark mode
- **Biome 1.9** para linting + formatting (substitui ESLint)
- Dados via route handlers mock (`src/app/(dashboard)/api/*`), sem backend real
- **pnpm 9.12.0** como gerenciador de pacotes
- **Mise** para gerenciar versões de Node.js e pnpm

## Rodando localmente

### Versão Rápida (com Mise recomendado)

```bash
# 1. Instalar mise (primeira vez)
curl https://mise.jdx.dev/install.sh | sh

# 2. Ativar versões do projeto
mise install

# 3. Instalar dependências
pnpm install

# 4. Iniciar servidor
pnpm dev
```

Abra [http://localhost:3000](http://localhost:3000) — a rota raiz redireciona para `/dashboard`.

### Versão sem Mise (manual)

```bash
# Requisitos: Node.js 22.14.0 + pnpm 9.12.0
node -v    # v22.14.0
pnpm -v    # 9.12.0

pnpm install
pnpm dev
```

### Scripts Disponíveis

```bash
pnpm dev          # 🚀 Servidor de desenvolvimento
pnpm build        # 🔨 Build para produção (static export em `out/`)
pnpm typecheck    # ✅ Type check com TypeScript
pnpm lint         # 🔍 Lint com Biome
pnpm lint:fix     # 🧹 Corrigir automaticamente com Biome
pnpm format       # 💅 Formatar código com Biome
```

### Com Mise (Tasks)

```bash
mise run setup      # Setup completo (install + deps)
mise run dev        # Servidor de desenvolvimento
mise run build      # Build para produção
mise run lint-check # TypeCheck + Lint
mise run lint-fix   # Corrigir código automaticamente
```

### 📖 Documentação Completa

- **[MISE.md](./MISE.md)** — Como usar Mise para versões consistentes
- **[UPGRADE.md](./UPGRADE.md)** — Todas as mudanças e migrações realizadas
- **[RESPONSIVIDADE.md](./RESPONSIVIDADE.md)** — Design responsivo e breakpoints
- **[CLAUDE.md](./CLAUDE.md)** — Configuração do projeto

## Deploy com GitHub Pages

### Setup inicial

1. Faça push do projeto para um repositório GitHub
2. Se for um **project page** (URL: `https://user.github.io/repo-name/`):
   - Abra `next.config.mjs` e descomente as linhas de `basePath` e `assetPrefix`
   - Substitua `"repo-name"` pelo nome do seu repositório
3. Se for um **user/organization page** (URL: `https://user.github.io/`):
   - Deixe `basePath` e `assetPrefix` comentados (já é o padrão)

### Habilitar GitHub Pages

1. Vá para **Settings** → **Pages** do seu repositório GitHub
2. Em "Source", selecione **"GitHub Actions"**
3. Clique em "Save"

### CI/CD com GitHub Actions

O workflow `.github/workflows/deploy.yml` está configurado para:
- Rodará a cada push na branch `main` (ou a que você usar)
- Instala dependências com pnpm
- Roda type check e lint
- Faz build estático do Next.js
- Deploy automaticamente para GitHub Pages via GitHub Actions

Não precisa fazer nada — assim que fizer push, a ação roda automaticamente. Verifique a aba **Actions** do seu repositório para acompanhar.

Resultado final: seu dashboard estará acessível em `https://seu-usuario.github.io/seu-repositorio/` (ou sem o `/seu-repositorio/` se for user page).

## Decisões arquiteturais

### Server vs. Client Components

A regra seguida em todo o projeto: **Server Component por padrão**, `"use client"` só quando o componente precisa de estado, efeitos, hooks de navegador ou uma lib que exige DOM.

- `app/(dashboard)/layout.tsx` e `app/(dashboard)/dashboard/page.tsx` são Server Components — montam a página e buscam os dados iniciais.
- Componentes com estado/interação (`kpi-card.tsx` com Framer Motion, `revenue-chart.tsx`/`category-chart.tsx` com Recharts, `users-data-table.tsx` com ordenação/paginação, `period-filter.tsx` com Zustand, `theme-toggle.tsx` com `useTheme`) são Client Components, mantidos o menor possível para reduzir a árvore hidratada.
- Os gráficos Recharts são carregados via `next/dynamic(..., { ssr: false })` (`chart-loaders.tsx`) — não há ganho de SEO em renderizá-los no servidor e evitamos hidratar uma lib pesada de DOM logo no primeiro load.

### Por que TanStack Query e não SWR

O briefing fechou TanStack Query por dois motivos práticos neste projeto: (1) suporte de primeira classe a `dehydrate`/`HydrationBoundary`, o que permite ao Server Component popular o cache do cliente sem duplicar o fetch após a hidratação (`getQueryClient()` em `src/lib/query-client.ts` cria uma instância nova por request no servidor e reaproveita uma instância singleton no browser); e (2) `placeholderData: keepPreviousData` na tabela de usuários, que evita o "flash" de loading a cada troca de página/ordenação — comportamento que exigiria mais código manual com SWR.

### Estado global vs. estado de servidor

- **Zustand** (`src/stores/use-filter-store.ts`) guarda só o filtro de período/categoria — estado de UI efêmero, não persistido.
- **Tema** fica fora do Zustand, com `next-themes`, porque é preferência persistente e a lib já resolve o "flash of wrong theme" no SSR de forma mais robusta que uma solução manual.
- **Dados vindos da API** (métricas, usuários) vivem inteiramente no cache do TanStack Query — nunca duplicados em estado local.

### Filtros na URL (`/dashboard/usuarios`)

Busca, coluna de ordenação, direção e página são lidos pelo Server Component via `searchParams` e refletidos na URL pelo Client Component (`users-data-table.tsx`) via `router.push`. Isso torna o estado de filtro compartilhável por link e mantém o Server Component como fonte de verdade para o prefetch inicial — a mesma queryKey é usada nos dois lados para o cache hidratar sem re-fetch imediato.

### Estados de UI

- **Loading**: `loading.tsx` de cada rota + skeletons locais (`Skeleton` do Shadcn), nunca spinners genéricos.
- **Erro**: `error.tsx` do App Router cobre falhas de rota; `WidgetErrorBoundary` isola falhas por widget (um gráfico quebrado não derruba a página).
- **Vazio**: `EmptyState` reutilizável, usado em gráficos, tabela de transações e tabela de usuários quando o filtro não retorna dados.

## Desafios (formato STAR)

> Preencher após rodar o projeto localmente e medir com Lighthouse.

### Desafio 1: [título]

- **Situação**:
- **Tarefa**:
- **Ação**:
- **Resultado**:

### Desafio 2: [título]

- **Situação**:
- **Tarefa**:
- **Ação**:
- **Resultado**:

## Lighthouse

> Adicionar print/GIF com as métricas (LCP, CLS, etc.) depois de rodar `pnpm build && pnpm start` e auditar localmente.
