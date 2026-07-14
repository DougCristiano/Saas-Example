# Documentação de Upgrade - v0.1.0

## Resumo das Mudanças

Este documento descreve todas as alterações realizadas no projeto SaaS Analytics Dashboard, incluindo atualizações de dependências, migrações de configuração e correções de erros de tipo.

---

## 1. Atualizações de Dependências

### Versões Atualizadas

| Pacote | Anterior | Novo | Motivo |
|--------|----------|------|--------|
| Next.js | 14.2.15 | 16.2.10 | Melhorias de performance, novos recursos |
| React | 18.3.1 | 19.2.7 | Novo major com melhorias de API |
| Tailwind CSS | 3.4.x | 4.3.2 | CSS-first, melhor performance |
| Zustand | 4.5.x | 5.0.14 | Melhorias de tipo e performance |
| lucide-react | 0.451.0 | 1.24.0 | Mais ícones, melhor manutenção |
| TypeScript | 5.9.3 | 5.9.3 | Mantido (v7 causava incompatibilidades) |
| ESLint | 8.57.1 | ❌ Removido | Substituído por Biome |

### Novas Dependências

| Pacote | Versão | Propósito |
|--------|--------|----------|
| @biomejs/biome | 1.9.4 | Substitui ESLint com melhor performance |
| @tailwindcss/postcss | 4.3.2 | Plugin PostCSS para Tailwind v4 |

---

## 2. Mudanças de Configuração

### 2.1 Next.js Config (`next.config.mjs`)

**Problema:** O projeto estava com `output: "export"` (static export) sempre ativo, o que quebrava o dev server (`pnpm dev`).

**Solução:** Aplicar export apenas em produção:

```javascript
// Antes: sempre com output: "export"
const nextConfig = {
  output: "export",
  basePath: "/saas-example",
  assetPrefix: "/saas-example",
  // ...
};

// Depois: condicional por ambiente
const nextConfig = {
  reactStrictMode: true,
  ...(process.env.NODE_ENV === "production" && {
    output: "export",
    basePath: "/saas-example",
    assetPrefix: "/saas-example",
  }),
  images: {
    unoptimized: true,
  },
};
```

**Impacto:**
- ✅ `pnpm dev` funciona corretamente
- ✅ `pnpm build` continua gerando static export para GitHub Pages

### 2.2 PostCSS Config (`postcss.config.mjs`)

**Mudança:** Plugin atualizado para Tailwind v4

```javascript
// Antes
const config = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};

// Depois (v4 inclui autoprefixer automaticamente)
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};
```

### 2.3 Tailwind Config (`tailwind.config.ts`)

**Mudança:** Simplificado para Tailwind v4 (CSS-first)

```typescript
// Removidas definições de colors (agora via @theme no CSS)
// Mantidas apenas extensões específicas do projeto:
// - container customizado
// - borderRadius customizado (com CSS vars)
// - keyframes do accordion (necessários para componentes Radix)
```

### 2.4 Biome Config (`biome.json`) - Novo

Substituição de ESLint com configuração simples:

```json
{
  "vcs": {
    "enabled": true,
    "clientKind": "git",
    "useIgnoreFile": true
  },
  "formatter": {
    "enabled": true,
    "indentWidth": 2,
    "lineWidth": 100
  },
  "linter": {
    "enabled": true,
    "rules": {
      "recommended": true
    }
  }
}
```

**Vantagens:**
- Mais rápido que ESLint
- Integrado com Git (respeita .gitignore)
- Lint + formatter em uma ferramenta

---

## 3. Migrações de Código

### 3.1 Tailwind v3 → v4 (`src/app/globals.css`)

**Mudança:** Nova diretiva de importação e sistema de temas

```css
/* Antes: diretivas tradicionais */
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Depois: CSS-first com @theme */
@import "tailwindcss";

@theme {
  --color-border: hsl(214.3 31.8% 91.4%);
  --color-primary: hsl(222.2 47.4% 11.2%);
  /* ... todas as cores customizadas ... */
  --radius: 0.5rem;
}
```

**Por quê?** Tailwind v4 é CSS-first - cores são definidas diretamente no CSS, não em JS.

### 3.2 Importação next-themes (`src/components/providers/theme-provider.tsx`)

**Problema:** Tipos não encontrados em `next-themes/dist/types`

```typescript
// Antes
import type { ThemeProviderProps } from "next-themes/dist/types";

// Depois: importar diretamente do pacote
import { ThemeProvider as NextThemesProvider, type ThemeProviderProps } from "next-themes";
```

### 3.3 Correções de Tipo TypeScript

**Arquivo:** `src/components/dashboard/category-chart.tsx`

Erro: "entry is possibly undefined" ao acessar `payload[0]`

```typescript
// Antes
const entry = payload[0];  // TypeScript não tem certeza que existe

// Depois: non-null assertion (garantido por checagem anterior)
const entry = payload[0]!;  // Sabemos que existe porque checamos payload?.length
```

**Arquivo:** `src/lib/mock-data.ts`

Erro: Mesma situação em 4 lugares com acesso a arrays

```typescript
// Acesso a FIRST_NAMES, LAST_NAMES, statuses, plans
// Todos usam: array[Math.floor(Math.random() * array.length)]
// TypeScript não consegue inferir que o índice é sempre válido

// Solução: adicionar ! (non-null assertion)
const first = FIRST_NAMES[Math.floor(rand() * FIRST_NAMES.length)]!;
const last = LAST_NAMES[Math.floor(rand() * LAST_NAMES.length)]!;
const status = statuses[Math.floor(rand() * statuses.length)]!;
const plan = plans[Math.floor(rand() * plans.length)]!;
```

---

## 4. Scripts Atualizados (`package.json`)

```json
{
  "scripts": {
    "dev": "next dev",                    // (sem mudança)
    "build": "next build",                // (sem mudança)
    "start": "next start",                // (sem mudança)
    "lint": "biome check .",              // ESLint → Biome
    "lint:fix": "biome check . --write",  // Novo: fix automático
    "format": "biome format . --write",   // Novo: formatter
    "typecheck": "tsc --noEmit"           // (sem mudança)
  }
}
```

---

## 5. Validações Finais

### Build Production
```bash
pnpm build
# ✓ Compila com sucesso
# ✓ Gera static export em ./out/
# ✓ Respeita basePath="/saas-example" para GitHub Pages
```

### Dev Server
```bash
pnpm dev
# ✓ Inicia em http://localhost:3000
# ✓ Página raiz funciona
# ✓ Dashboard acessível
# ✓ Hot reload funcionando
```

### Type Checking
```bash
pnpm typecheck
# ✓ Sem erros de tipo
# ✓ TypeScript 5.9.3 compatível
```

### Linting
```bash
pnpm lint
# ✓ Biome valida 56 arquivos
# ✓ Sem erros de lint
# ✓ Código formatado
```

---

## 6. Problemas Evitados

### TypeScript 7.0.2
- ❌ Instalado inicialmente
- ❌ Causava erro "id argument must be string" no build worker
- ✅ Revertido para 5.9.3 (estável, compatível com Next 16)

### ESLint 10 + Tailwind 4
- ❌ typescript-eslint não suporta TypeScript 7
- ✅ Substituído por Biome (sem dependências de TS)

### Tailwind v3 em v4
- ❌ Cores em tailwind.config.ts não funcionam em v4
- ✅ Migrado para @theme no CSS

---

## 7. Estrutura de Pastas Afetadas

```
projeto/
├── next.config.mjs              # ✏️ Config condicional por ambiente
├── postcss.config.mjs           # ✏️ Atualizado para @tailwindcss/postcss
├── tailwind.config.ts           # ✏️ Simplificado (v4 CSS-first)
├── tsconfig.json                # ✏️ Formatado por Biome
├── biome.json                   # ✨ Novo (substitui .eslintrc.json)
├── .eslintrc.json               # ❌ Removido
├── pnpm-lock.yaml               # ✏️ Atualizado
├── package.json                 # ✏️ Dependências atualizadas
├── src/
│   ├── app/
│   │   ├── globals.css          # ✏️ Migrado para @import "tailwindcss"
│   │   ├── layout.tsx           # ✏️ Imports organizados
│   │   ├── page.tsx             # ✏️ Imports organizados
│   │   └── ...                  # ✏️ Imports organizados por Biome
│   ├── components/
│   │   ├── providers/
│   │   │   └── theme-provider.tsx  # ✏️ Importação next-themes corrigida
│   │   └── dashboard/           # ✏️ Imports organizados, tipo corrigido
│   └── lib/
│       └── mock-data.ts         # ✏️ Non-null assertions corrigidas
```

---

## 8. Versões Finais do Ambiente

```
Node.js:    v22.14.0
pnpm:       9.12.0
Next.js:    16.2.10
React:      19.2.7
TypeScript: 5.9.3
Tailwind:   4.3.2
Biome:      1.9.4
```

---

## 9. Como Usar

### Desenvolvimento Local
```bash
# Instalar dependências
pnpm install

# Iniciar servidor de desenvolvimento
pnpm dev
# Abre em http://localhost:3000

# Checar erros de tipo em tempo real
pnpm typecheck

# Verificar e corrigir linting
pnpm lint
pnpm lint:fix
pnpm format
```

### Produção
```bash
# Build para GitHub Pages
pnpm build

# Output em ./out/
# Pronto para fazer deploy em: https://username.github.io/saas-example/

# Servir localmente para testar
npx serve out
# Abre em http://localhost:3000/saas-example/
```

---

## 10. Notas Importantes

### GitHub Pages
- O projeto está configurado para rodar em **`https://username.github.io/saas-example/`**
- Em dev local, não há basePath (acessa em `http://localhost:3000`)
- Em produção (build), aplica basePath="/saas-example" automaticamente

### Biome vs ESLint
- Biome é 50-100x mais rápido
- Não precisa de múltiplos plugins (lint + format em um)
- Suporte nativo a JSX/TSX

### Tailwind v4
- Requer Node.js 18+ (temos v22)
- Performance melhorada (CSS-first, menos JS)
- Cores agora em CSS, não em JS

---

## 11. Próximos Passos Recomendados

1. ✅ Testar localmente: `pnpm dev`
2. ✅ Build para produção: `pnpm build`
3. ✅ Deploy em GitHub Pages
4. Monitorar logs do Biome (mais rigoroso que ESLint anterior)
5. Considerar atualizar para React 19 features no futuro

---

**Data de Conclusão:** 14 de julho de 2026  
**Status:** ✅ Completo e Testado
