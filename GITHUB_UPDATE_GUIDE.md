# 📚 Guia Completo: Como Atualizar o Projeto no GitHub

Este guia ensina passo a passo como fazer push de atualizações do seu portfólio Mario Bros para o GitHub.

---

## 🎯 Cenários Comuns

### Cenário 1: Primeira vez enviando para GitHub

Se ainda não enviou o projeto para GitHub, siga estes passos:

#### Passo 1: Criar repositório no GitHub

1. Acesse [github.com/new](https://github.com/new)
2. Preencha os dados:
   - **Repository name**: `mario-portfolio`
   - **Description**: `Portfólio interativo com tema Mario Bros`
   - **Visibility**: **Public** (importante para Cloudflare Pages)
3. Clique em **Create repository**

#### Passo 2: Configurar Git localmente

Abra o terminal/prompt de comando na pasta do projeto:

```bash
# Entrar na pasta do projeto
cd mario_portfolio

# Inicializar repositório Git
git init

# Adicionar o repositório remoto do GitHub
git remote add origin https://github.com/SEU_USUARIO/mario-portfolio.git

# Renomear branch para main (se necessário)
git branch -M main
```

**Substituir `SEU_USUARIO` pelo seu nome de usuário do GitHub!**

#### Passo 3: Fazer primeiro commit e push

```bash
# Adicionar todos os arquivos
git add .

# Criar commit inicial
git commit -m "Initial commit: Mario Bros portfolio website"

# Fazer push para GitHub
git push -u origin main
```

Pronto! Seu código está no GitHub! ✅

---

### Cenário 2: Já tem repositório no GitHub, quer atualizar

Se já enviou o projeto antes e quer fazer novas atualizações:

#### Passo 1: Fazer alterações locais

Edite os arquivos que desejar:
- `client/src/pages/Home.tsx` - Alterar informações pessoais
- `client/src/index.css` - Alterar cores
- Qualquer outro arquivo

#### Passo 2: Verificar mudanças

```bash
# Ver quais arquivos foram alterados
git status
```

Você verá algo como:
```
modified:   client/src/pages/Home.tsx
modified:   client/src/index.css
```

#### Passo 3: Adicionar mudanças

```bash
# Adicionar TODOS os arquivos alterados
git add .

# Ou adicionar arquivo específico
git add client/src/pages/Home.tsx
```

#### Passo 4: Criar commit

```bash
# Criar commit com mensagem descritiva
git commit -m "Atualizar informações pessoais e cores"
```

**Dicas para boas mensagens de commit:**
- Use português ou inglês
- Seja descritivo: `git commit -m "Atualizar foto da Olivia"`
- Evite: `git commit -m "alterações"`

#### Passo 5: Fazer push

```bash
# Enviar para GitHub
git push origin main
```

Pronto! Suas alterações estão no GitHub! ✅

---

## 🔄 Fluxo Completo de Atualização

Aqui está o fluxo que você vai usar toda vez que quiser atualizar:

```bash
# 1. Fazer alterações nos arquivos
# (edite os arquivos que desejar)

# 2. Verificar o que mudou
git status

# 3. Adicionar mudanças
git add .

# 4. Criar commit
git commit -m "Descrição clara das mudanças"

# 5. Fazer push
git push origin main
```

---

## 📋 Exemplos Práticos

### Exemplo 1: Alterar informações pessoais

```bash
# Editar arquivo
# (abrir client/src/pages/Home.tsx e fazer mudanças)

# Adicionar e fazer commit
git add client/src/pages/Home.tsx
git commit -m "Atualizar experiência profissional"
git push origin main
```

### Exemplo 2: Alterar cores do portfólio

```bash
# Editar arquivo
# (abrir client/src/index.css e alterar cores)

# Adicionar e fazer commit
git add client/src/index.css
git commit -m "Alterar paleta de cores"
git push origin main
```

### Exemplo 3: Múltiplas alterações

```bash
# Editar vários arquivos
# (Home.tsx, index.css, README.md, etc)

# Adicionar todos
git add .

# Fazer commit descritivo
git commit -m "Atualizar portfólio: foto, cores e informações"

# Push
git push origin main
```

---

## 🚀 Integração com Cloudflare Pages

**Importante:** Quando você faz `git push`, o Cloudflare Pages detecta automaticamente as mudanças e faz deploy!

### Como funciona:

1. Você faz alterações locais
2. Você faz `git push origin main`
3. GitHub recebe o código
4. Cloudflare Pages detecta a mudança
5. Cloudflare faz build e deploy automaticamente
6. Seu site é atualizado em minutos!

**Você não precisa fazer nada no Cloudflare - tudo é automático!**

---

## 🛠️ Comandos Úteis

### Ver histórico de commits

```bash
# Ver últimos commits
git log

# Ver de forma mais compacta
git log --oneline
```

### Ver diferenças

```bash
# Ver o que mudou (não commitado ainda)
git diff

# Ver o que mudou em um arquivo específico
git diff client/src/pages/Home.tsx
```

### Desfazer mudanças

```bash
# Desfazer mudanças em um arquivo (antes de adicionar)
git checkout client/src/pages/Home.tsx

# Desfazer um commit (mantém os arquivos)
git reset HEAD~1

# Ver status
git status
```

### Clonar repositório em outro computador

```bash
# Se quiser trabalhar em outro computador
git clone https://github.com/SEU_USUARIO/mario-portfolio.git
cd mario-portfolio
pnpm install
pnpm dev
```

---

## ⚠️ Troubleshooting

### Erro: "fatal: not a git repository"

**Problema**: Você não está na pasta correta

**Solução**:
```bash
# Entrar na pasta do projeto
cd mario_portfolio

# Verificar se é repositório Git
git status
```

### Erro: "fatal: 'origin' does not appear to be a 'git' repository"

**Problema**: Repositório remoto não foi configurado

**Solução**:
```bash
# Adicionar repositório remoto
git remote add origin https://github.com/SEU_USUARIO/mario-portfolio.git

# Verificar
git remote -v
```

### Erro: "Please tell me who you are"

**Problema**: Git não sabe seu nome/email

**Solução**:
```bash
# Configurar nome
git config --global user.name "Seu Nome"

# Configurar email
git config --global user.email "seu.email@example.com"

# Tentar commit novamente
git commit -m "Mensagem"
```

### Erro: "Permission denied (publickey)"

**Problema**: Autenticação SSH não configurada

**Solução**: Use HTTPS em vez de SSH:
```bash
# Ao adicionar remote, use HTTPS
git remote add origin https://github.com/SEU_USUARIO/mario-portfolio.git

# Se já adicionou com SSH, mude:
git remote set-url origin https://github.com/SEU_USUARIO/mario-portfolio.git
```

---

## 📝 Checklist para Atualizar

Sempre que quiser fazer uma atualização:

- [ ] Fazer alterações nos arquivos
- [ ] Testar localmente com `pnpm dev`
- [ ] Verificar com `git status`
- [ ] Adicionar com `git add .`
- [ ] Criar commit com `git commit -m "descrição"`
- [ ] Fazer push com `git push origin main`
- [ ] Verificar no GitHub se foi enviado
- [ ] Aguardar Cloudflare fazer deploy (2-5 minutos)
- [ ] Acessar seu site para verificar mudanças

---

## 🎓 Dicas Importantes

### 1. Sempre faça `git status` antes de commitar
```bash
git status
```

### 2. Use mensagens de commit claras
```bash
# ✅ Bom
git commit -m "Atualizar foto e informações de contato"

# ❌ Ruim
git commit -m "alterações"
```

### 3. Faça commits frequentes
Não espere fazer 50 mudanças para fazer 1 commit. Faça commits menores e frequentes.

### 4. Sempre teste localmente antes de fazer push
```bash
pnpm dev
# Verificar se tudo funciona
# Depois fazer push
```

### 5. Verifique o GitHub após push
Acesse seu repositório em `https://github.com/SEU_USUARIO/mario-portfolio` para confirmar que os arquivos foram enviados.

---

## 🔗 Links Úteis

- [GitHub Docs](https://docs.github.com)
- [Git Cheat Sheet](https://github.github.com/training-kit/downloads/github-git-cheat-sheet.pdf)
- [Cloudflare Pages Docs](https://developers.cloudflare.com/pages/)

---

**Pronto! Agora você sabe como atualizar seu portfólio no GitHub! 🚀**

Qualquer dúvida, consulte este guia ou a documentação oficial do Git.

