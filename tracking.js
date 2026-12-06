// ============================================================
//  RASTREAMENTO — carregado em todas as páginas do funil
//  - Pixel do Meta: carrega uma vez e envia PageView
//  - UTMs/fbclid: salva na entrada e anexa ao link do checkout
//  - Clique de compra: envia o evento ANTES de sair da página
//  Uso nas páginas: window.CL28.track / trackStd / withUtms / checkoutUrl / ligarCheckout
// ============================================================
(() => {
  const C = window.FUNIL_CONFIG || {};
  const PARAMS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "utm_id", "fbclid", "src", "sck", "xcod"];
  const CHAVE = "cl28_utm", VALIDADE = 7 * 864e5;

  // ---------- Pixel do Meta ----------
  if (C.pixelMeta && !window.fbq) {
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    window.fbq("init", C.pixelMeta);
    window.fbq("track", "PageView");
  }
  const trackStd = (ev, data) => { try { window.fbq && window.fbq("track", ev, data || {}); } catch (e) {} };
  const track = (ev, data) => { try { window.fbq && window.fbq("trackCustom", ev, data || {}); } catch (e) {} };

  // ---------- UTMs e fbclid ----------
  const ler = () => {
    for (const st of [() => sessionStorage, () => localStorage]) {
      try { const d = JSON.parse(st().getItem(CHAVE)); if (d && Date.now() - d.ts < VALIDADE) return d.p || {}; } catch (e) {}
    }
    return {};
  };
  const daUrl = {};
  new URLSearchParams(location.search).forEach((v, k) => { if (PARAMS.includes(k) && v) daUrl[k] = v; });
  // Entrou por um link com UTMs: esse passa a ser o conjunto salvo (o último anúncio clicado vale)
  if (Object.keys(daUrl).length) {
    const dados = JSON.stringify({ p: daUrl, ts: Date.now() });
    try { sessionStorage.setItem(CHAVE, dados); } catch (e) {}
    try { localStorage.setItem(CHAVE, dados); } catch (e) {}
  }
  const salvos = () => Object.assign({}, ler(), daUrl);

  // Anexa as UTMs salvas + os parâmetros atuais da URL (estes têm prioridade). Nunca repassa o nome ("n").
  function withUtms(destino) {
    const url = new URL(destino, location.href);
    const s = salvos();
    Object.keys(s).forEach(k => url.searchParams.set(k, s[k]));
    new URLSearchParams(location.search).forEach((v, k) => { if (k !== "n") url.searchParams.set(k, v); });
    return url.toString();
  }
  const checkoutUrl = () => { try { return withUtms(C.checkoutUrl); } catch (e) { return C.checkoutUrl || "#"; } };

  // ---------- Clique de compra ----------
  // O evento sai antes do redirecionamento: espera o Pixel carregar (até 1,2 s) e mais 300 ms para o envio.
  const precoNum = parseFloat(String(C.precoPor || "0").replace(/\./g, "").replace(",", ".")) || 0;
  const dadosCompra = () => ({ content_name: "Corpo Leve 28", value: precoNum, currency: "BRL" });
  let saindo = false;
  function aoClicarComprar(e) {
    const a = e.currentTarget;
    // Mantém o que a Utmify já tiver acrescentado ao link e soma as nossas UTMs por cima
    let destino = checkoutUrl();
    try { const atual = new URL(a.href), base = new URL(C.checkoutUrl); if (atual.origin + atual.pathname === base.origin + base.pathname) destino = withUtms(a.href); } catch (err) {}
    a.href = destino;
    const ev = C.eventoCheckout || "InitiateCheckout";
    if (ev === "InitiateCheckout") trackStd("InitiateCheckout", dadosCompra()); else track(ev, dadosCompra());
    // Nova aba / clique com tecla: deixa o navegador abrir normalmente
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.button === 1 || a.target === "_blank") return;
    e.preventDefault();
    if (saindo) return;
    saindo = true;
    const inicio = Date.now();
    const ir = () => location.assign(destino);
    (function esperar() {
      const pronto = window.fbq && window.fbq.callMethod;   // o fbevents.js real já carregou
      if (pronto || Date.now() - inicio > 1200 || !window.fbq) setTimeout(ir, pronto ? 300 : 0);
      else setTimeout(esperar, 100);
    })();
    setTimeout(() => { saindo = false; }, 4000);
  }
  function ligarCheckout(raiz) {
    (raiz || document).querySelectorAll("[data-checkout]").forEach(a => {
      a.href = checkoutUrl();
      if (a.dataset.ligado) return;
      a.dataset.ligado = "1";
      a.addEventListener("click", aoClicarComprar);
    });
  }

  window.CL28 = { track, trackStd, withUtms, checkoutUrl, ligarCheckout, precoNum, utms: salvos };
})();
