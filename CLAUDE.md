# Configuração do Projeto para Claude Code

## Política de Commits

**IMPORTANTE:** Este projeto NÃO deve incluir coautoria do Claude em commits.

Ao fazer commits futuros usando Claude Code, remova a linha:
```
Co-Authored-By: Claude <noreply@anthropic.com>
```

Todos os commits devem ser apenas de autoria do desenvolvedor humano.

## Scripts Disponíveis

```bash
pnpm dev           # Servidor de desenvolvimento (localhost:3000)
pnpm build         # Build para produção (GitHub Pages)
pnpm start         # Servir build em produção
pnpm typecheck     # Verificar erros de tipo
pnpm lint          # Verificar código com Biome
pnpm lint:fix      # Corrigir automaticamente com Biome
pnpm format        # Formatar código com Biome
```

## Ferramentas de Desenvolvimento

- **Linter/Formatter:** Biome (substitui ESLint + Prettier)
- **TypeScript:** v5.9.3 (mantém compatibilidade com Next 16)
- **Tailwind:** v4.3.2 (CSS-first)
- **React:** v19.2.7
- **Next.js:** v16.2.10

## Documentação

- `UPGRADE.md` — Todas as mudanças realizadas neste projeto
- Este arquivo — Configuração do Claude Code

## Stack Tecnológico

```
├── Runtime: Node.js v22.14.0
├── Package Manager: pnpm 9.12.0
├── Framework: Next.js 16.2.10
├── UI Library: React 19.2.7
├── Language: TypeScript 5.9.3
├── Styling: Tailwind CSS 4.3.2
├── Components: Radix UI
├── State: Zustand 5.0.14
├── Data Fetching: TanStack Query 5.101.2
└── Dev Tools: Biome 1.9.4
```

## Deployment

O projeto está configurado para GitHub Pages:

```bash
# Em desenvolvimento (localhost)
pnpm dev                    # sem basePath

# Em produção (GitHub Pages)
pnpm build
# Saída: ./out/
# URL: https://username.github.io/saas-example/
# (automaticamente aplica basePath="/saas-example")
```

## Notas Importantes

1. **Dev vs Produção:** `output: "export"` e `basePath` são aplicados apenas em produção via condicional no `next.config.mjs`
2. **Dark Mode:** Gerenciado via `next-themes` (classe `.dark` no HTML root)
3. **Cores:** Definidas em `src/app/globals.css` via Tailwind v4 `@theme`
4. **Mock Data:** Determinístico via PRNG com seed fixa (evita hydration mismatch)

---

**Última atualização:** 14 de julho de 2026
