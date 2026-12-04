# Protocolo Corpo Leve 28 — Funil

Site estático (HTML/CSS/JS), sem build. Pronto para a Vercel.

## Fluxo
Anúncio → `index.html` (capa + quiz de 9 passos + resultado) → `vendas.html` (VSL + oferta) → checkout

## Arquivos
- `config.js` — preço, checkout, VSL, links do rodapé, pixel, webhook, depoimentos
- `quiz.js` — perguntas, módulos do plano e zonas do mapa do corpo
- `app.js` — capa, quiz e resultado
- `vendas.js` — página de vendas personalizada com as respostas do quiz
- `styles.css` — visual das duas páginas
- `vsl/roteiro-vsl.md` — roteiro da VSL

## Antes de rodar anúncio (config.js)
- `checkoutUrl`: link real do checkout (hoje é um exemplo)
- `vslEmbedHtml`: código do Vturb/Panda; `vslDelaySegundos`: segundo em que o preço é falado
- `privacidadeUrl` e `termosUrl`: o Meta exige política de privacidade
- `depoimentos`: só reais e autorizados (os de exemplo ficam escondidos automaticamente)
- `pixelMeta`: ID do Pixel

Rodar local: `npx serve .`
