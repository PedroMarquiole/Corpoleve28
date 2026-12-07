// Página de vendas (index.html). O conteúdo é HTML fixo; aqui só entram o player do vídeo,
// os eventos do Pixel, as UTMs nos botões de compra e o botão fixo no rodapé.
(() => {
  const C = window.FUNIL_CONFIG || {};
  const $ = s => document.querySelector(s);
  const T = window.CL28 || { track() {}, trackStd() {}, ligarCheckout() {}, precoNum: 0 };

  T.trackStd("ViewContent", { content_name: "Corpo Leve 28", value: T.precoNum, currency: "BRL" });

  // Player próprio (começa mudo, "toque para ouvir", marca 25/50/75% no Pixel). Sem JS fica o <video> com controles.
  const box = $("#vslBox");
  if (box && C.vslMp4 && window.VSLPlayer) {
    box.innerHTML = '<div id="vslOwn"></div>';
    window.VSLPlayer.montar($("#vslOwn"), {
      src: C.vslMp4, poster: C.vslCapa || "",
      onPlay: () => T.track("VSLPlay"),
      onMarco: p => T.track("VSL" + p),
      onEnd: () => T.track("VSLEnd"),
    });
  }

  // Escolha de foco (1 toque): destaca o treino na oferta e lembra a escolha
  const FOCOS = {
    barriga: ["Barriga Seca", "12 minutos"], papada: ["Adeus Papada", "5 minutos"], pernas: ["Pernas Leves", "10 minutos"],
    bracos: ["Braços Firmes", "10 minutos"], culote: ["Culote e Celulite", "12 minutos"], joelhos: ["Treino Sem Impacto", "12 minutos"],
  };
  const CHAVE_FOCO = "cl28_foco";
  function escolher(id, doClique) {
    const f = FOCOS[id]; if (!f) return;
    document.querySelectorAll("[data-foco]").forEach(b => b.classList.toggle("on", b.dataset.foco === id));
    document.querySelectorAll("[data-t]").forEach(t => t.classList.toggle("on", t.dataset.t === id));
    const res = $("#focoRes");
    res.innerHTML = `<b>Ótimo!</b> O treino <b>${f[0]}</b> (${f[1]}) está no seu plano, junto com o cardápio sem passar fome e os outros treinos.`;
    res.hidden = false;
    const pf = $("#ofertaFor"); if (pf) pf.textContent = `Com o treino ${f[0]} para o seu foco e todos os outros liberados.`;
    try { localStorage.setItem(CHAVE_FOCO, id); } catch (e) {}
    if (doClique) T.track("FocoEscolhido", { foco: id });
  }
  document.querySelectorAll("[data-foco]").forEach(b => b.addEventListener("click", () => escolher(b.dataset.foco, true)));
  try { const salvo = localStorage.getItem(CHAVE_FOCO); if (salvo) escolher(salvo, false); } catch (e) {}

  // Links de compra com UTMs + InitiateCheckout antes de sair da página
  T.ligarCheckout();

  // Botão fixo no rodapé: visível desde a primeira tela; some só quando outro botão de compra está na tela
  const sticky = $("#sticky");
  if (sticky && "IntersectionObserver" in window) {
    const vis = new Set();
    const io = new IntersectionObserver(es => {
      es.forEach(e => e.isIntersecting ? vis.add(e.target) : vis.delete(e.target));
      sticky.classList.toggle("show", !vis.size);
    }, { rootMargin: "0px 0px -90px 0px" });
    document.querySelectorAll("main .btn-buy").forEach(b => io.observe(b));
  }

  // Até onde a pessoa rolou (1 evento por seção): mostra no Gerenciador de Eventos onde ela desiste
  if ("IntersectionObserver" in window) {
    const vistas = new Set();
    const io2 = new IntersectionObserver(es => es.forEach(e => {
      const s = e.target.dataset.secao;
      if (e.isIntersecting && !vistas.has(s)) { vistas.add(s); io2.unobserve(e.target); T.track("ViuSecao", { secao: s }); }
    }), { threshold: 0.4 });
    document.querySelectorAll("[data-secao]").forEach(el => io2.observe(el));
  }
})();
