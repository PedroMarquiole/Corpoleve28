// ============================================================
//  CONFIGURAÇÃO DO FUNIL — edite aqui sem mexer no resto
// ============================================================
window.FUNIL_CONFIG = {
  produto: "Protocolo Corpo Leve 28",
  checkoutUrl: "https://pay.cakto.com.br/afwjbbg_1411334", // checkout da Cakto (as UTMs do anúncio são repassadas). Se trocar, troque também os links fixos em index.html
  precoDe: "297,00",
  precoPor: "19,90",
  // Parcelamento exibido na página (ex: "3x de R$ 7,13"). Vazio = mostra "Pagamento único, no Pix ou no cartão".
  // Use exatamente o valor que o seu checkout cobra.
  parcelas: "",
  garantiaDias: 7,

  // ---- VSL ----
  // Vídeo MP4 hospedado por você (Bunny, Cloudflare R2...). Usa o player próprio do site.
  //   ex: "https://seu-bucket.b-cdn.net/vsl.mp4" ou "vsl.mp4" se o arquivo estiver na pasta do site
  vslMp4: "vsl.mp4",
  vslCapa: "capa-vsl.webp", // imagem de capa do vídeo (opcional), ex: "capa-vsl.jpg"
  vslFormato: "vertical", // "vertical" (9:16) ou "horizontal" (16:9)

  // Links do rodapé da página de vendas (o Meta exige política de privacidade). Vazio = não aparece.
  termosUrl: "termos",
  privacidadeUrl: "privacidade",
  contatoUrl: "",

  pixelMeta: "1425833215921005", // Pixel do Meta (a compra é registrada pela Cakto)
  // Evento enviado no clique de compra, antes de abrir o checkout:
  //   "InitiateCheckout" (padrão do Meta) — desligue o InitiateCheckout no Pixel da Cakto para não contar em dobro
  //   "CliqueComprar" (personalizado) — use se a Cakto não deixar desligar o dela
  eventoCheckout: "InitiateCheckout",
};
