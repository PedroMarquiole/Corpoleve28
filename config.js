// ============================================================
//  CONFIGURAÇÃO DO FUNIL — edite aqui sem mexer no resto
// ============================================================
window.FUNIL_CONFIG = {
  produto: "Protocolo Corpo Leve 28",
  checkoutUrl: "https://pay.cakto.com.br/afwjbbg_1411334", // checkout da Cakto (as UTMs do anúncio são repassadas). Se trocar, troque também os links fixos em vendas.html
  precoDe: "297,00",
  precoPor: "19,90",
  // Parcelamento exibido na página (ex: "3x de R$ 7,13"). Vazio = mostra "Pagamento único, no Pix ou no cartão".
  // Use exatamente o valor que o seu checkout cobra.
  parcelas: "",
  garantiaDias: 7,
  vendasUrl: "vendas.html",

  // ---- VSL ----
  // Opção 1: link do YouTube/Vimeo (ex: "https://www.youtube.com/embed/ID?rel=0")
  vslUrl: "",
  // Opção 2: código de incorporação completo (Vturb, Panda, ConverteAI). Tem prioridade sobre vslUrl.
  vslEmbedHtml: "",
  // Opção 3: vídeo MP4 hospedado por você (Bunny, Cloudflare R2...). Usa o player próprio do site.
  //   ex: "https://seu-bucket.b-cdn.net/vsl.mp4" ou "vsl.mp4" se o arquivo estiver na pasta do site
  vslMp4: "vsl.mp4",
  vslCapa: "capa-vsl.webp", // imagem de capa do vídeo (opcional), ex: "capa-vsl.jpg"
  // Sem vídeo real configurado, a página mostra a VSL animada (cenas + legendas + música, sem voz).
  // Coloque false para mostrar só o aviso de "vídeo aqui".
  vslAnimada: true,
  vslFormato: "vertical", // "vertical" (9:16) ou "horizontal" (16:9)
  // Segundos até a oferta aparecer abaixo do vídeo (0 = aparece na hora).
  // Ajuste para o momento do vídeo em que você fala o preço.
  vslDelaySegundos: 0, // 0 = oferta aparece na hora, abaixo do vídeo (antes: 172, quando o preço é falado)

  // Links do rodapé da página de vendas (o Meta exige política de privacidade). Vazio = não aparece.
  termosUrl: "termos",
  privacidadeUrl: "privacidade",
  contatoUrl: "",

  webhookLead: "", // opcional: URL p/ receber as respostas do quiz (POST JSON)
  pixelMeta: "1425833215921005", // Pixel do Meta (a compra é registrada pela Cakto)
  // Evento enviado no clique de compra, antes de abrir o checkout:
  //   "InitiateCheckout" (padrão do Meta) — desligue o InitiateCheckout no Pixel da Cakto para não contar em dobro
  //   "CliqueComprar" (personalizado) — use se a Cakto não deixar desligar o dela
  eventoCheckout: "InitiateCheckout",

  // Depoimentos: substitua SOMENTE por depoimentos reais e autorizados
  depoimentos: [
    { nome: "Nome da cliente, 00 anos", texto: "Cole aqui o depoimento real de uma cliente (com autorização por escrito).", resultado: "Resultado real" },
    { nome: "Nome da cliente, 00 anos", texto: "Cole aqui o depoimento real de uma cliente (com autorização por escrito).", resultado: "Resultado real" },
    { nome: "Nome da cliente, 00 anos", texto: "Cole aqui o depoimento real de uma cliente (com autorização por escrito).", resultado: "Resultado real" },
  ],
};
