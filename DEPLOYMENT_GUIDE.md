# 🎮 Guia de Deployment - Portfólio Mario Bros

## Índice
1. [Preparação Inicial](#preparação-inicial)
2. [Subir no GitHub](#subir-no-github)
3. [Hospedar no Cloudflare Pages](#hospedar-no-cloudflare-pages)
4. [Configurações Adicionais](#configurações-adicionais)

---

## Preparação Inicial

### Pré-requisitos
- Conta no [GitHub](https://github.com)
- Conta no [Cloudflare](https://www.cloudflare.com)
- Git instalado no seu computador
- Node.js 18+ e pnpm instalados

### 1. Descompactar o Projeto

```bash
# Extraia o arquivo ZIP
unzip mario_portfolio.zip
cd mario_portfolio
```

### 2. Instalar Dependências

```bash
# Instalar dependências do projeto
pnpm install
```

### 3. Testar Localmente

```bash
# Iniciar servidor de desenvolvimento
pnpm dev

# Acessar em http://localhost:3000
```

---

## Subir no GitHub

### Passo 1: Criar Repositório no GitHub

1. Acesse [github.com/new](https://github.com/new)
2. Preencha os dados:
   - **Repository name**: `mario-portfolio` (ou outro nome de sua preferência)
   - **Description**: `Portfólio interativo com tema Mario Bros`
   - **Visibility**: Public (para hospedar no Cloudflare Pages gratuitamente)
3. Clique em **Create repository**

### Passo 2: Configurar Git Localmente

```bash
# Navegar para o diretório do projeto
cd mario_portfolio

# Inicializar repositório Git (se não estiver já inicializado)
git init

# Adicionar remote do GitHub
git remote add origin https://github.com/SEU_USUARIO/mario-portfolio.git

# Renomear branch para main (se necessário)
git branch -M main
```

### Passo 3: Fazer Commit e Push

```bash
# Adicionar todos os arquivos
git add .

# Criar commit inicial
git commit -m "Initial commit: Mario Bros portfolio website"

# Fazer push para GitHub
git push -u origin main
```

### Passo 4: Verificar no GitHub

Acesse `https://github.com/SEU_USUARIO/mario-portfolio` para confirmar que o código foi enviado com sucesso.

---

## Hospedar no Cloudflare Pages

### ✅ Passo 1: Conectar Repositório ao Cloudflare

1. Acesse [dash.cloudflare.com](https://dash.cloudflare.com)
2. No menu lateral, clique em **Pages**
3. Clique em **Create a project** ou **Create an application**
4. Selecione **Connect to Git**
5. Autorize o Cloudflare a acessar sua conta GitHub
6. Selecione a organização (seu usuário pessoal)
7. Selecione o repositório `mario-portfolio`

### ✅ Passo 2: Configurar Build Settings

Na tela de configuração do projeto, deixe assim:

**Build configuration:**
- **Framework preset**: `Vite`
- **Build command**: `pnpm run build`
- **Build output directory**: `dist`
- **Root directory (advanced)**: `/` (deixar em branco)

**Environment variables:**
- Deixe vazio (não há variáveis necessárias para este projeto)

### ✅ Passo 3: Deploy

1. Clique em **Save and Deploy**
2. Aguarde o build ser concluído (geralmente leva 2-5 minutos)
3. Verifique o progresso na aba **Deployments**
4. Quando concluído com sucesso (status verde), você receberá uma URL como:
   - `https://mario-portfolio-abc123.pages.dev`

### ✅ Passo 4: Acessar o Site

Seu portfólio estará disponível em: `https://mario-portfolio-abc123.pages.dev`

---

## Configurações Adicionais

### Usar Domínio Personalizado

#### Opção A: Domínio do Cloudflare

1. No painel do Cloudflare Pages, vá para **Settings**
2. Em **Custom domains**, clique em **Add custom domain**
3. Digite seu domínio (ex: `seu-portfolio.com`)
4. Siga as instruções para configurar os nameservers

#### Opção B: Domínio de Outro Registrador

1. No painel do Cloudflare Pages, vá para **Settings**
2. Em **Custom domains**, clique em **Add custom domain**
3. Digite seu domínio
4. No seu registrador (GoDaddy, Namecheap, etc.), atualize os nameservers para:
   - `quinn.ns.cloudflare.com`
   - `tanya.ns.cloudflare.com`

### Configurar Redirects (Opcional)

Se quiser redirecionar `www.seu-dominio.com` para `seu-dominio.com`:

1. Vá para **Settings** no Cloudflare Pages
2. Em **Custom domains**, adicione ambas as variações
3. Configure a preferência de domínio

### Habilitar Cache e Otimizações

1. No painel do Cloudflare, vá para **Caching**
2. Configure:
   - **Cache Level**: Cache Everything
   - **Browser Cache TTL**: 1 month
3. Em **Speed**, habilite:
   - **Minify**: CSS, JavaScript, HTML
   - **Rocket Loader**: On
   - **Brotli Compression**: On

---

## Atualizar o Site

Sempre que fizer mudanças no código:

```bash
# Fazer as alterações necessárias
# ...

# Adicionar e fazer commit
git add .
git commit -m "Descrição das mudanças"

# Fazer push para GitHub
git push origin main
```

O Cloudflare Pages detectará automaticamente as mudanças e fará o deploy!

---

## Troubleshooting

### ❌ Build falha com erro de dependências

**Problema**: O build falha no Cloudflare com erro de dependências

**Solução**:
```bash
# Localmente, remova o lock file e reinstale
rm pnpm-lock.yaml
pnpm install
git add pnpm-lock.yaml
git commit -m "Update dependencies"
git push origin main
```

### ❌ Build falha com "vite-plugin-manus-runtime"

**Problema**: Erro sobre plugin não encontrado

**Solução**: Este plugin é específico do ambiente Manus. Para Cloudflare Pages, já foi removido do arquivo `vite.config.ts`. Certifique-se de que está usando a versão corrigida do arquivo.

### ❌ Site não aparece após deploy

**Problema**: O site não está acessível

**Solução**:
1. Verifique se o build foi bem-sucedido no painel do Cloudflare (status verde)
2. Limpe o cache do navegador (Ctrl+Shift+Delete)
3. Aguarde alguns minutos para propagação de DNS
4. Verifique a aba **Deployments** para ver logs de erro

### ❌ Domínio personalizado não funciona

**Problema**: Domínio personalizado não resolve

**Solução**:
1. Verifique se os nameservers foram atualizados corretamente
2. Aguarde até 48 horas para propagação de DNS
3. Use [whatsmydns.net](https://www.whatsmydns.net) para verificar propagação
4. Verifique se o domínio está configurado corretamente no painel do Cloudflare

### ❌ Erro 404 em rotas internas

**Problema**: Ao acessar rotas internas da SPA, recebe erro 404

**Solução**: O arquivo `_redirects` já está configurado no projeto. Se ainda receber erro:
1. Verifique se o arquivo `client/public/_redirects` existe
2. Conteúdo deve ser: `/* /index.html 200`
3. Faça rebuild e redeploy

---

## Próximos Passos

### Melhorias Recomendadas

1. **Adicionar Analytics**: Integre Google Analytics ou Cloudflare Analytics
2. **Otimizar Imagens**: Comprima e otimize imagens para melhor performance
3. **SEO**: Adicione meta tags e sitemap.xml
4. **Formulário de Contato**: Integre um serviço como Formspree ou Netlify Forms

### Recursos Úteis

- [Documentação Cloudflare Pages](https://developers.cloudflare.com/pages/)
- [Documentação Vite](https://vitejs.dev/)
- [Guia Git](https://git-scm.com/doc)

---

## Suporte

Se encontrar problemas:

1. Verifique os logs de build no painel do Cloudflare (aba **Deployments**)
2. Consulte a documentação oficial dos serviços
3. Abra uma issue no repositório GitHub

---

**Pronto para ir ao vivo! 🚀**

