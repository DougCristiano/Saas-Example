# 🔧 Mise - Gerenciador de Versões

Este projeto usa **Mise** para garantir que todos os desenvolvedores usem as mesmas versões de ferramentas.

## O que é Mise?

**Mise** (anteriormente conhecido como rtx) é um gerenciador de versões de runtime que:
- ✅ Garante versões consistentes em todo o time
- ✅ Funciona como nvm + npm/pnpm + rbenv (em uma ferramenta)
- ✅ Ativa automaticamente ao entrar no diretório
- ✅ Funciona em Linux, macOS e Windows (WSL)

## Instalação

### 1. Instalar Mise

#### Linux/macOS
```bash
curl https://mise.jdx.dev/install.sh | sh
# ou
brew install mise
```

#### Windows (WSL/Git Bash)
```bash
curl https://mise.jdx.dev/install.sh | sh
```

### 2. Ativar no Shell

#### Bash
```bash
echo 'eval "$(mise activate bash)"' >> ~/.bashrc
source ~/.bashrc
```

#### Zsh
```bash
echo 'eval "$(mise activate zsh)"' >> ~/.zshrc
source ~/.zshrc
```

#### Fish
```bash
echo 'eval "$(mise activate fish)"' | fish -p >> ~/.config/fish/config.fish
```

#### PowerShell
```powershell
mise activate powershell | Out-String | Invoke-Expression
```

Depois adicione ao seu $PROFILE:
```powershell
mise activate powershell | Out-String | Invoke-Expression
```

## Configuração do Projeto

O projeto já possui `.mise.toml` com as versões corretas:

```toml
[tools]
node = "22.14.0"    # JavaScript runtime
pnpm = "9.12.0"     # Package manager
```

## Primeiro Acesso

### 1. Instalar Ferramentas
```bash
# Entra no diretório do projeto e executa:
mise install

# Ou instala manualmente:
mise install node@22.14.0
mise install pnpm@9.12.0
```

### 2. Verificar Instalação
```bash
mise ls
# Deverá mostrar:
# ✓ node       22.14.0  ~/.mise/installs/node/22.14.0
# ✓ pnpm       9.12.0   ~/.mise/installs/pnpm/9.12.0
```

### 3. Verificar Versões Ativas
```bash
node --version      # v22.14.0
pnpm --version      # 9.12.0
```

Se as versões não atualizarem, reinicie o terminal.

## Tasks (Atalhos)

Mise fornece tasks rápidas definidas em `.mise.toml`:

```bash
# Setup completo (instala dependências)
mise run setup

# Iniciar servidor de desenvolvimento
mise run dev

# Build para produção
mise run build

# Verificar código (typecheck + lint)
mise run lint-check

# Corrigir código automaticamente
mise run lint-fix
```

## Uso Automático

Uma vez instalado, Mise ativa automaticamente ao:
1. Entrar no diretório do projeto
2. Abrir terminal no VS Code/IDE
3. Executar comandos npm/pnpm

**Você verá:**
```
✨ Ativado automaticamente tools do .mise.toml
│ node    v22.14.0
│ pnpm    9.12.0
```

## Comparação com Alternativas

| Ferramenta | Pros | Contras |
|-----------|------|---------|
| **Mise** | Uma ferramenta para tudo | Novo (menos adoção) |
| **nvm** | Apenas Node | Não gerencia pnpm/npm |
| **asdf** | Muito flexível | Configuração complexa |
| **.nvmrc** | Simples | Apenas Node, sem pnpm |
| **Docker** | Perfeito isolamento | Pesado para dev local |

## Troubleshooting

### Versão Não Atualiza
```bash
# Reinicie o shell
exec $SHELL

# Ou force reload
mise install
mise activate
```

### Comando não encontrado
```bash
# Verifique se mise está ativo
mise which node

# Verifique o PATH
echo $PATH
```

### Desinstalar Ferramentas
```bash
mise uninstall node@22.14.0
mise uninstall pnpm@9.12.0
```

### Remover Mise Completamente
```bash
# Remove Mise
rm -rf ~/.mise

# Remove do shell config
# Edite ~/.bashrc, ~/.zshrc, etc e remova a linha de activate
```

## Integração com IDE

### VS Code
1. Abra terminal integrado (Ctrl+`)
2. Mise ativa automaticamente
3. Extensão recomendada: **mise** (jdx.mise)

### JetBrains (IntelliJ, WebStorm, etc)
1. File → Settings → Tools → Node.js
2. Selecione "Detect"
3. Mise será detectado automaticamente

### Neovim/Vim
Mise ativa no shell, então funciona automaticamente.

## Verificação Pré-Commit

Para garantir que todos usem Mise, adicione um hook (opcional):

```bash
# .git/hooks/pre-commit
#!/bin/bash
if [ ! -f ".mise.toml" ]; then
  exit 0
fi

node_version=$(node --version)
expected_version="v22.14.0"

if [ "$node_version" != "$expected_version" ]; then
  echo "❌ Node version mismatch!"
  echo "   Esperado: $expected_version"
  echo "   Seu Node: $node_version"
  echo ""
  echo "   Execute: mise install"
  exit 1
fi
```

## Documentação Oficial

- Website: https://mise.jdx.dev
- GitHub: https://github.com/jdx/mise
- Changelog: https://github.com/jdx/mise/releases

## Fluxo Recomendado

```bash
# 1. Clonar projeto
git clone <repo>
cd saas-example

# 2. Instalar mise (primeira vez)
# (Se não tiver instalado ainda)
curl https://mise.jdx.dev/install.sh | sh

# 3. Ativar ferramentas
mise install

# 4. Instalar dependências do projeto
pnpm install

# 5. Iniciar desenvolvimento
pnpm dev

# ✨ Pronto! Todas as versões estão sincronizadas
```

## Verificação Rápida

```bash
# Este comando deve retornar as versões corretas:
node -v && pnpm -v && npm -v
# v22.14.0
# 9.12.0
# 10.9.2
```

Se as versões não baterem, execute:
```bash
mise install
exec $SHELL
```

---

**Status:** ✅ Projeto configurado com Mise para desenvolvimento consistente
