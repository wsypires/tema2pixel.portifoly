# 🎮 Portfólio Mario Bros

Uma página web de portfólio interativa com tema imersivo do universo Mario Bros, apresentando Olivia Wilson - Administration Manager.

## ✨ Características

- **Design Retrô**: Fontes pixeladas (Press Start 2P e VT323) e paleta de cores fiel ao Mario Bros
- **Animações Leves**: Bounce, float e pulse-glow inspiradas em jogos clássicos
- **Pixel Art**: Elementos visuais em estilo pixel art com sombras 3D
- **Responsivo**: Layout totalmente adaptável para dispositivos móveis
- **Interativo**: Botão flutuante WhatsApp e links para redes sociais
- **Seções Completas**: Apresentação, experiência, educação, skills e contato

## 🚀 Quick Start

### Instalação Local

```bash
# 1. Descompactar o arquivo
unzip mario_portfolio.zip
cd mario_portfolio

# 2. Instalar dependências
pnpm install

# 3. Iniciar servidor de desenvolvimento
pnpm dev

# 4. Acessar em http://localhost:3000
```

### Build para Produção

```bash
# Compilar para produção
pnpm build

# Visualizar build localmente
pnpm preview
```

## 📦 Estrutura do Projeto

```
mario_portfolio/
├── client/
│   ├── src/
│   │   ├── pages/
│   │   │   └── Home.tsx          # Página principal do portfólio
│   │   ├── components/           # Componentes reutilizáveis
│   │   ├── index.css             # Estilos globais com tema Mario
│   │   └── App.tsx               # Configuração de rotas
│   ├── public/                   # Arquivos estáticos
│   └── index.html                # HTML principal
├── DEPLOYMENT_GUIDE.md           # Guia completo de deployment
├── package.json                  # Dependências do projeto
└── vite.config.ts               # Configuração do Vite
```

## 🎨 Paleta de Cores

| Cor | Código | Uso |
|-----|--------|-----|
| Azul Céu | `#5B7FBD` | Fundo principal |
| Amarelo | `#FFD700` | Blocos e destaques |
| Vermelho | `#DC143C` | Botões e títulos |
| Verde | `#228B22` | Seção de educação |

## 🔧 Tecnologias

- **React 19**: Framework UI
- **Tailwind CSS 4**: Utilitários de estilo
- **Vite**: Build tool moderno
- **TypeScript**: Tipagem estática
- **Lucide Icons**: Ícones SVG

## 📱 Responsividade

- ✅ Desktop (1024px+)
- ✅ Tablet (640px - 1023px)
- ✅ Mobile (< 640px)

## 🌐 Deployment

### GitHub + Cloudflare Pages (Recomendado)

Para instruções detalhadas de deployment, consulte o arquivo **[DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)**.

**Resumo rápido:**

1. Criar repositório no GitHub
2. Fazer push do código
3. Conectar ao Cloudflare Pages
4. Configurar build (Vite)
5. Deploy automático!

### Outras Opções

- **Vercel**: Suporte nativo para Vite
- **Netlify**: Suporte nativo para Vite
- **GitHub Pages**: Com configuração adicional
- **Seu próprio servidor**: Copiar pasta `dist/` após build

## 📝 Conteúdo

O portfólio inclui as seguintes informações:

### Sobre
- Nome: Olivia Wilson
- Cargo: Administration Manager
- Descrição profissional personalizada

### Experiência
- Assistant Manager (2019 - Presente)
- Assistant Manager (2017 - 2018)
- Administrative Assistant (2016 - 2017)

### Educação
- Bachelor in Business Administration (2009 - 2014)
- High School Diploma (2004 - 2008)

### Skills
- Project Management Tools
- Advanced Administration Software
- Corporate Sales Account Management
- Social Media Management
- Spanish Language Proficiency
- Team Coordination

### Contato
- Telefone: +123-456-7890
- Email: hello@reallygreatsite.com
- Localização: 123 Anywhere St., Any City
- Redes Sociais: GitHub, LinkedIn, Instagram, Email

## 🎮 Customização

### Alterar Informações Pessoais

Edite `client/src/pages/Home.tsx` e atualize:
- Nome e cargo
- Descrição pessoal
- Experiência profissional
- Educação
- Skills
- Contato e redes sociais

### Alterar Cores

Edite `client/src/index.css` e modifique as variáveis CSS:
```css
:root {
  --primary: #DC143C;      /* Vermelho */
  --background: #5B7FBD;   /* Azul céu */
  --card: #FFD700;         /* Amarelo */
  --secondary: #228B22;    /* Verde */
}
```

### Alterar Fontes

As fontes são importadas no `client/index.html`. Para usar outras fontes pixeladas:
1. Acesse [Google Fonts](https://fonts.google.com)
2. Procure por "pixel" ou "retro"
3. Substitua os links de importação

## 🐛 Troubleshooting

### Porta 3000 já está em uso

```bash
# Usar porta diferente
pnpm dev -- --port 3001
```

### Dependências não instalam

```bash
# Limpar cache e reinstalar
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

### Build falha

```bash
# Verificar erros de TypeScript
pnpm type-check

# Limpar cache de build
rm -rf dist .vite
pnpm build
```

## 📚 Recursos Adicionais

- [Documentação React](https://react.dev)
- [Documentação Tailwind CSS](https://tailwindcss.com)
- [Documentação Vite](https://vitejs.dev)
- [Guia de Git](https://git-scm.com/doc)

## 📄 Licença

Este projeto é fornecido como está. Sinta-se livre para modificar e usar para seus propósitos.

## 🎯 Próximos Passos

1. ✅ Customizar informações pessoais
2. ✅ Testar localmente
3. ✅ Fazer push para GitHub
4. ✅ Conectar ao Cloudflare Pages
5. ✅ Configurar domínio personalizado
6. ✅ Compartilhar seu portfólio!

---

**Desenvolvido com ❤️ e muita nostalgia do Mario Bros!** 🍄

Para dúvidas sobre deployment, consulte [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)

