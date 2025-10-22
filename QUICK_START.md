# 🎮 Portfólio Mario Bros - Guia Rápido

## 📥 Passo 1: Descompactar e Instalar

```bash
# Extrair arquivo ZIP
unzip mario_portfolio.zip
cd mario_portfolio

# Instalar dependências
pnpm install
```

## 🚀 Passo 2: Testar Localmente

```bash
# Iniciar servidor de desenvolvimento
pnpm dev

# Acessar em http://localhost:3000
```

## 📤 Passo 3: Subir no GitHub

### 3.1 Criar Repositório
1. Acesse [github.com/new](https://github.com/new)
2. Preencha:
   - **Repository name**: `mario-portfolio`
   - **Visibility**: Public
3. Clique em **Create repository**

### 3.2 Fazer Push do Código

```bash
# Dentro da pasta mario_portfolio
git init
git remote add origin https://github.com/SEU_USUARIO/mario-portfolio.git
git branch -M main
git add .
git commit -m "Initial commit: Mario Bros portfolio"
git push -u origin main
```

## 🌐 Passo 4: Hospedar no Cloudflare Pages

### 4.1 Conectar Repositório
1. Acesse [dash.cloudflare.com](https://dash.cloudflare.com)
2. Clique em **Pages** → **Create a project**
3. Selecione **Connect to Git**
4. Autorize e selecione o repositório `mario-portfolio`

### 4.2 Configurar Build
- **Framework preset**: Vite
- **Build command**: `pnpm run build`
- **Build output directory**: `dist`
- **Root directory**: (deixar em branco)

### 4.3 Deploy
Clique em **Save and Deploy** e aguarde!

Seu site estará em: `https://mario-portfolio-xxx.pages.dev`

## 🎨 Passo 5: Customizar

### Alterar Informações Pessoais
Edite `client/src/pages/Home.tsx`:
- Nome e cargo
- Descrição
- Experiência
- Educação
- Skills
- Contato

### Alterar Cores
Edite `client/src/index.css`:
```css
:root {
  --primary: #DC143C;      /* Vermelho */
  --background: #5B7FBD;   /* Azul */
  --card: #FFD700;         /* Amarelo */
  --secondary: #228B22;    /* Verde */
}
```

## 📝 Passo 6: Atualizar Site

Sempre que fizer mudanças:

```bash
git add .
git commit -m "Descrição das mudanças"
git push origin main
```

O Cloudflare fará deploy automaticamente!

## 🔗 Usar Domínio Personalizado

1. No Cloudflare Pages → **Settings** → **Custom domains**
2. Adicione seu domínio
3. Atualize nameservers no seu registrador (GoDaddy, Namecheap, etc.)
   - `quinn.ns.cloudflare.com`
   - `tanya.ns.cloudflare.com`

## 📚 Documentação Completa

Para instruções mais detalhadas, consulte:
- **README.md** - Informações gerais do projeto
- **DEPLOYMENT_GUIDE.md** - Guia completo de deployment

## ❓ Troubleshooting

### Porta 3000 em uso?
```bash
pnpm dev -- --port 3001
```

### Dependências não instalam?
```bash
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

### Build falha?
```bash
rm -rf dist
pnpm build
```

### Build falha no Cloudflare?
Certifique-se de estar usando a versão atualizada do projeto com as correções para Cloudflare Pages.

---

**Pronto! Seu portfólio Mario Bros está online! 🍄**
