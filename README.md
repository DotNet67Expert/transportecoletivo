# Transporte Coletivo BR

Portal Next.js (exportação estática) sobre transporte coletivo, preparado para hospedagem compartilhada na Hostinger e para submissão ao Google AdSense.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS v4
- Conteúdo em Markdown (`content/noticias`, `content/blog`)
- `output: 'export'` → pasta `out/` pronta para upload

## Desenvolvimento

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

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

## Como publicar nova notícia ou post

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
- [x] Espaços reservados de anúncio (`AdSlot`)
- [ ] Colocar o domínio real no ar com HTTPS
- [ ] Substituir `ca-pub-XXXXXXXXXXXXXXXX` pelo ID AdSense real
- [ ] Atualizar `ads.txt` com a linha oficial do Google
- [ ] Enviar o site para avaliação na conta Google AdSense do cliente

## Menu do site

- Página Inicial
- Notícias do Transporte
- Quem Somos
- História
- Blog
- Fale Conosco
- Políticas de Uso (rodapé)

## Contato no site

- WhatsApp: +55 41 98710-1428
- Redes: Facebook, Instagram, YouTube, TikTok
