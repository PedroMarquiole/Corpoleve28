# Protocolo Corpo Leve 28 — Funil

Site estático (HTML/CSS/JS), sem build. Pronto para a Vercel.

## Fluxo
Anúncio → `index.html` (vídeo + oferta, página única) → checkout. `/vendas` redireciona para `/`.

## Arquivos
- `config.js` — preço, checkout, vídeo, links do rodapé, pixel
- `index.html` — página de vendas (HTML fixo; os links do checkout também estão aqui)
- `tracking.js` — Pixel do Meta, UTMs e clique de compra (todas as páginas)
- `vendas.js` — player do vídeo, eventos do Pixel e botão fixo
- `styles.css` — visual
- `vsl/roteiro-vsl.md` — roteiro da VSL

## Antes de rodar anúncio (config.js)
- `checkoutUrl`: link do checkout da Cakto
- `vslMp4`: vídeo
- `privacidade.html` e `termos.html`: páginas exigidas pelo Meta (links no rodapé)
- `pixelMeta`: ID do Pixel

Rodar local: `npx serve .`
