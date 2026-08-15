# Transporte Coletivo BR

Portal Next.js (exportação estática) sobre transporte coletivo, preparado para hospedagem compartilhada na Hostinger e para submissão ao Google AdSense.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS v4
- Conteúdo em Markdown (`content/noticias`, `content/blog`)
- Painel PHP em `/admin/` para publicar **Notícias** e **Blog** (texto + imagem) no Hostinger
- `output: 'export'` → pasta `out/` pronta para upload

## Desenvolvimento

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

## Testar o admin do blog no computador

O `npm run dev` **não** executa PHP. Para criar/editar/apagar posts localmente:

```bash
npm run admin:setup
```

Depois, **dois terminais**:

```bash
npm run admin
```

```bash
npm run dev
```

1. Admin CRUD: [http://localhost:8080/admin/](http://localhost:8080/admin/)
2. Usuário `admin` / senha `ColetivoAdmin2026`
3. Site (lista + post): [http://localhost:3000/blog/](http://localhost:3000/blog/)

Os arquivos gravados ficam em `public/data/blog-posts.json` e `public/uploads/blog/`.

## Build estático

```bash
npm run build
```

Os arquivos finais ficam em `out/`.

## Deploy na Hostinger (shared hosting)

1. Rode `npm run build` na sua máquina.
2. No hPanel da Hostinger, abra o **Gerenciador de Arquivos** do domínio.
3. Esvazie (ou faça backup de) `public_html`.
4. Envie **todo o conteúdo** da pasta `out/` para `public_html` (incluindo `.htaccess`, `ads.txt`, `imagens`, etc.).
5. Confirme o domínio no hPanel e teste as rotas principais.
6. Atualize a URL canônica em `lib/site.ts` (`siteConfig.url`) se o domínio definitivo for outro; depois gere o build novamente.

### Observações importantes

- Shared hosting **não** executa Node.js deste projeto. Por isso usamos export estático.
- Formulário de contato abre o cliente de e-mail (`mailto:`). WhatsApp usa `wa.me`.
- Credenciais de hospedagem **nunca** devem ficar no repositório.

## Admin (cliente)

O cliente publica **Notícias** e **Blog** direto no site (Hostinger + PHP): título, texto e imagem. Não precisa de GitHub nem de novo `npm run build` para cada publicação.

- URL: `https://transportecoletivo.com/admin/`
- No site: botão amarelo **Publicar** no menu (topo) ou **Entrar no painel** no rodapé
- Usuário: `admin`
- Senha inicial: `ColetivoAdmin2026` (trocar depois em `admin/config.php`)

### Depois do deploy

1. Confirme que o site é **PHP/HTML** (não Node.js).
2. Envie o conteúdo de `out/` para `public_html` (incluindo as pastas `admin/`, `data/` e `uploads/`).
3. No File Manager, permissão de escrita em:
   - `public_html/data/`
   - `public_html/uploads/blog/`
4. Abra `/admin/`, entre e clique **+ Nova notícia** ou **+ Novo post do blog**.

O conteúdo aparece na hora em **Notícias** ou **Blog** (e na home).

Para mudar a senha: gere o SHA-256 da nova senha e substitua `password_sha256` em `public/admin/config.php`.

## Como publicar via Markdown (opcional / desenvolvedor)

1. Crie um arquivo `.md` em `content/noticias/` ou `content/blog/`.
2. Use o frontmatter:

```md
---
title: "Título"
description: "Resumo curto"
date: "2026-08-07"
category: "Categoria"
cover: "/images/cover-default.svg"
featured: false
---

Texto do artigo...
```

3. Rode `npm run build` e envie o novo `out/` para a Hostinger.

## Checklist Google AdSense

- [x] Páginas Quem Somos, Fale Conosco e Políticas de Uso
- [x] Conteúdo original substancial (notícias + blog)
- [x] Site responsivo e navegação clara
- [x] `ads.txt` placeholder em `public/ads.txt`
- [x] Layout estático pronto para Hostinger / AdSense
- [ ] Colocar o domínio real no ar com HTTPS
- [ ] Substituir `ca-pub-XXXXXXXXXXXXXXXX` pelo ID AdSense real
- [ ] Atualizar `ads.txt` com a linha oficial do Google
- [ ] Enviar o site para avaliação na conta Google AdSense do cliente

## Menu do site

- Página Inicial
- Notícias
- Quem Somos
- História
- Blog
- Fale Conosco
- Políticas de Uso (rodapé)

## Contato no site

- WhatsApp: +55 41 98710-1428
- Redes: Facebook, Instagram, YouTube, TikTok
