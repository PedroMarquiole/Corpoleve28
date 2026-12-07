(() => {
  const C = window.FUNIL_CONFIG, STEPS = window.QUIZ_STEPS, MOD = window.MODULOS, ZONAS = window.ZONAS;
  const $ = (s, el = document) => el.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // Rastreamento (tracking.js): Pixel, UTMs e clique de compra
  const T = window.CL28 || { track() {}, trackStd() {}, ligarCheckout() {}, checkoutUrl: () => C.checkoutUrl, precoNum: 0 };
  const track = T.track;
  T.trackStd("ViewContent", { content_name: "Corpo Leve 28", value: T.precoNum, currency: "BRL" });
  // A versão sem JavaScript (HTML fixo) sai quando a página personalizada é montada
  const estatico = document.getElementById("estatico"); if (estatico) estatico.remove();

  // ---------- Dados do quiz (se ela passou por ele) ----------
  let dados = null;
  for (const st of [() => sessionStorage, () => localStorage]) {
    try {
      const d = JSON.parse(st().getItem("cl28_quiz"));
      if (d && Date.now() - d.ts < 14 * 864e5) { dados = d; break; }
    } catch (e) {}
  }
  const params = new URLSearchParams(location.search);
  const answers = (dados && dados.answers) || {};
  const nomeRaw = (dados && dados.nome) || params.get("n") || "";
  const nome = esc(nomeRaw.slice(0, 20));
  const fezQuiz = !!(dados && dados.answers && (dados.answers.peso || dados.answers.obstaculo));

  const has = (id, txt) => (answers[id] || []).some(a => a.includes(txt));
  const area = id => (answers.areas || []).includes(id);

  function computeMods() {
    const s = new Set(Object.keys(MOD).filter(k => MOD[k].fixo));
    (answers.areas || []).forEach(z => { const zz = ZONAS.find(x => x.id === z); if (zz) s.add(zz.mod); });
    STEPS.forEach(st => {
      if (!st.options) return;
      (answers[st.id] || []).forEach(l => { const o = st.options.find(o => o.label === l); if (o && o.mod) s.add(o.mod); });
    });
    // Sem quiz: mostra o plano completo mais comum
    if (!fezQuiz) ["barriga", "papada", "pernas", "doce"].forEach(m => s.add(m));
    return Object.keys(MOD).filter(k => s.has(k));
  }
  function perfil() {
    if (!fezQuiz) return null;
    if (has("obstaculo", "doce") || has("obstaculo", "ansiedade")) return "Fome Emocional";
    if (has("obstaculo", "engordo de novo")) return "Efeito Sanfona";
    if (has("obstaculo", "tempo")) return "Rotina Corrida";
    return "Passo a Passo";
  }

  const mods = computeMods();
  const yours = mods.filter(m => !MOD[m].fixo);
  const total = mods.reduce((s, m) => s + MOD[m].valor, 0);
  const pf = perfil();
  const rodape = [["termosUrl", "Termos de uso"], ["privacidadeUrl", "Política de privacidade"], ["contatoUrl", "Contato"]]
    .filter(([k]) => C[k]).map(([k, t]) => `<a href="${esc(C[k])}">${t}</a>`).join("");
  const formaPagamento = C.parcelas ? "ou " + esc(C.parcelas) : "Pagamento único, no Pix ou no cartão";
  // Só mostra depoimentos preenchidos de verdade (os de exemplo ficam escondidos)
  const depoimentos = (C.depoimentos || []).filter(d => d && d.texto && !/Cole aqui/i.test(d.texto) && !/00 anos/.test(d.nome || ""));
  const lista = arr => arr.length > 1 ? arr.slice(0, -1).join(", ") + " e " + arr[arr.length - 1] : arr[0] || "";

  // ---------- Topo + VSL ----------
  // Vídeo real (Vturb/Panda/YouTube) tem prioridade; sem ele, entra a VSL animada
  const usaMp4 = !C.vslEmbedHtml && C.vslMp4 && window.VSLPlayer;
  const usaAnimada = !C.vslEmbedHtml && !C.vslMp4 && !C.vslUrl && C.vslAnimada !== false && window.VSLAnimada;
  function vslHtml() {
    if (C.vslEmbedHtml) return C.vslEmbedHtml;
    if (usaMp4) return `<div id="vslOwn"></div>`;
    if (C.vslUrl) return `<iframe src="${esc(C.vslUrl)}" title="Vídeo de apresentação" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
    if (usaAnimada) return `<div id="vslAnim"></div>`;
    return `<div class="vsl-empty"><span>Seu vídeo de vendas aparece aqui</span><small>Configure vslUrl ou vslEmbedHtml em config.js</small></div>`;
  }
  // Resultado do teste (mesma conta usada no quiz)
  const sonhoStep = STEPS.find(s => s.id === "sonho");
  const sonhoOpt = sonhoStep && sonhoStep.options.find(o => o.label === (answers.sonho || [])[0]);
  let resumoHtml = "";
  if (fezQuiz && answers.altura && answers.meta && answers.meta < answers.peso) {
    const { altura, peso, meta } = answers;
    const imc = peso / Math.pow(altura / 100, 2);
    const faixa = imc < 18.5 ? "abaixo do peso" : imc < 25 ? "peso normal" : imc < 30 ? "sobrepeso" : imc < 35 ? "obesidade grau I" : imc < 40 ? "obesidade grau II" : "obesidade grau III";
    resumoHtml = `
    <section class="block resumo">
      <h3>Seu IMC: ${imc.toFixed(1).replace(".", ",")}, ${faixa}</h3>
      <div class="imc-bar" style="--pos:${Math.max(12, Math.min(88, ((imc - 15) / 30) * 100))}%"><div class="imc-pin">${nomeRaw && nomeRaw.length <= 12 ? nome : "Você"}</div><div class="imc-dot"></div></div>
      <div class="imc-legend"><span style="left:0;transform:none">Abaixo</span><span style="left:23%">Normal</span><span style="left:42%">Sobrepeso</span><span style="left:75%">Obesidade</span></div>
      <div class="proj-stats">
        <div><strong>${meta} kg</strong><span>sua meta</span></div>
        <div><strong class="sm">0,5 a 1 kg</strong><span>por semana: ritmo saudável de referência</span></div>
      </div>
      ${sonhoOpt ? `<p class="proj-dream">${nome ? nome + ", o" : "O"} seu plano começa hoje rumo a: ${sonhoOpt.frase}.</p>` : ""}
      <p class="resumo-nota">Resultados variam de pessoa para pessoa e dependem de seguir cada etapa.</p>
    </section>`;
  }
  const perfilDesc = pf && window.PERFIS ? window.PERFIS[pf] : "";
  const ofertaJaAberta = (() => { try { return sessionStorage.getItem("cl28_revelado") === "1"; } catch (e) { return false; } })();
  $("#topo").innerHTML = `
    <div class="vsl-head">
      ${pf ? `<p class="kicker">Seu resultado está pronto</p>
      <h1 class="h1-res">${nome ? nome + ", seu" : "Seu"} perfil é <span class="hl">${pf}</span></h1>
      ${perfilDesc ? `<p class="vsl-desc">${perfilDesc}</p>` : ""}
      <p class="vsl-cmd">Assista: o vídeo mostra como funciona o plano de 28 dias. Seu plano está logo abaixo.</p>`
      : `<h1>${nome ? nome + ", veja" : "Veja"} como emagrecer em casa, sem passar fome <span class="h1-sub">(o plano de 28 dias)</span></h1>
      <p class="vsl-cmd">${C.vslDelaySegundos ? "Assista até o final: o seu plano aparece logo abaixo do vídeo." : "Assista ao vídeo e veja o seu plano logo abaixo."}</p>`}
    </div>
    <div class="vsl ${C.vslFormato === "horizontal" ? "h" : "v"}">${vslHtml()}</div>
    <a class="btn btn-buy vsl-buy" href="#" data-checkout id="vslBuy" ${ofertaJaAberta || !C.vslDelaySegundos ? "" : "hidden"}>Quero meu plano</a>
    <p class="vsl-note">${usaAnimada ? "Toque no vídeo para pausar. Leva menos de 4 minutos." : "Vídeo curto, menos de 4 minutos. Ligue o som do celular."}</p>
    ${ofertaJaAberta || !C.vslDelaySegundos ? "" : `<div class="vsl-teaser" id="vslTeaser">
      <span class="lock" aria-hidden="true"></span>
      <div><b>Seu plano de 28 dias será liberado durante o vídeo</b><span>Continue assistindo para ver a condição especial de quem fez o teste.</span></div>
    </div>`}
    ${fezQuiz ? "" : `<div class="vsl-learn">
      <h2>O que você vai descobrir neste vídeo</h2>
      <ul>
        <li>O erro que faz quase toda dieta falhar na segunda semana</li>
        <li>Como emagrecer em casa, sem passar fome e sem academia</li>
        <li>O plano de 28 dias que cabe na sua rotina</li>
      </ul>
    </div>`}`;
  if (resumoHtml) $("#topo").insertAdjacentHTML("afterend", resumoHtml);
  if (usaMp4) {
    window.VSLPlayer.montar($("#vslOwn"), {
      src: C.vslMp4, poster: C.vslCapa || "",
      onPlay: () => track("VSLPlay"),
      onMarco: p => track("VSL" + p),
      onTime: t => { if (C.vslDelaySegundos && t >= C.vslDelaySegundos) revelar(); },
      onEnd: () => { track("VSLEnd"); revelar(); },
      onError: () => revelar(),   // vídeo não carregou: mostra a oferta mesmo assim
    });
  }
  if (usaAnimada) {
    window.VSLAnimada.montar($("#vslAnim"), {
      onPlay: () => track("VSLPlay"),
      onTime: t => { if (C.vslDelaySegundos && t >= C.vslDelaySegundos) revelar(); },
      onEnd: () => { track("VSLEnd"); revelar(); },
    });
  }
  if (C.vslEmbedHtml) {
    document.querySelectorAll("#topo .vsl script").forEach(old => {
      const s = document.createElement("script");
      [...old.attributes].forEach(a => s.setAttribute(a.name, a.value));
      s.text = old.textContent;
      old.replaceWith(s);
    });
  }

  // ---------- Conteúdo depois do vídeo ----------
  const ofertaHtml = (id, titulo) => `
    <div class="offer" id="${id}">
      <h2>${titulo}</h2>
      <p class="for">${fezQuiz ? `Montado com as suas respostas${nome ? ", " + nome : ""}` : "Tudo o que você precisa para os próximos 28 dias"}</p>
      <ul class="offer-list">
        ${mods.map(m => `<li class="${MOD[m].fixo || !fezQuiz ? "" : "yours"}"><div><b>${MOD[m].nome}</b><p>${MOD[m].desc}</p></div><span class="v">R$ ${MOD[m].valor}</span></li>`).join("")}
      </ul>
      <div class="price">
        <div class="de">Valor total: <s>R$ ${total},00</s></div>
        <div class="por">R$ ${C.precoPor}</div>
        <div class="parc">${formaPagamento}</div>
        <div class="per-day">Menos de R$ ${(Math.ceil(parseFloat(String(C.precoPor).replace(",", ".")) / 28 * 100) / 100).toFixed(2).replace(".", ",")} por dia de plano</div>
      </div>
      <a class="btn btn-buy" href="#" data-checkout>Quero meu plano agora<small>Acesso imediato no seu e-mail</small></a>
      <div class="trust"><span>Compra segura</span><span>Acesso pelo celular</span><span>Garantia de ${C.garantiaDias} dias</span></div>
    </div>`;

  $("#depois").innerHTML = `
    <section class="block dentro">
      <h3>Veja por dentro</h3>
      <p>É assim que o seu plano aparece no celular, logo depois da compra.</p>
      <div class="dentro-row">
        <figure><img src="img/dentro-hoje.webp" width="440" height="749" loading="lazy" alt="Tela do dia com café da manhã, almoço, lanche, jantar e treino"><figcaption>O seu dia, passo a passo</figcaption></figure>
        <figure><img src="img/dentro-treino.webp" width="440" height="749" loading="lazy" alt="Treino A de 15 minutos com os exercícios"><figcaption>Treinos guiados de 15 minutos</figcaption></figure>
        <figure><img src="img/dentro-cardapio.webp" width="440" height="749" loading="lazy" alt="Cardápio com o jeito de montar o prato"><figcaption>Cardápio com comida de mercado</figcaption></figure>
      </div>
      <p class="dentro-nota">Telas reais da área de membros. Arraste para o lado.</p>
    </section>

    ${ofertaHtml("oferta1", "O seu plano completo")}

    <section class="sec">
      <h2>Como funcionam os 28 dias</h2>
      <ol class="phases">
        <li><span>Semana 1</span><div><h3>Arrancada</h3><p>Cardápio emagrecedor e hábitos simples para começar bem, sem passar fome.</p></div></li>
        <li><span>Semana 2</span><div><h3>Queima</h3><p>Treinos curtos em casa e ajustes na alimentação para manter o ritmo.</p></div></li>
        <li><span>Semana 3</span><div><h3>Firmeza</h3><p>Treinos localizados para ${yours.length ? lista(yours.filter(m => ["barriga", "papada", "pernas", "bracos", "culote"].includes(m)).map(m => MOD[m].nome)) || "as áreas que você marcou" : "barriga, papada e pernas"}.</p></div></li>
        <li><span>Semana 4</span><div><h3>Manutenção</h3><p>Tudo vira hábito, para você manter o que conquistou.</p></div></li>
      </ol>
    </section>

    ${depoimentos.length ? `<section class="block">
      <h3>Quem já começou</h3>
      ${depoimentos.map(d => `<div class="depo"><div class="stars" aria-label="5 estrelas">★★★★★</div><p>"${esc(d.texto)}"</p><div class="nome">${esc(d.nome)}</div>${d.resultado ? `<span class="res">${esc(d.resultado)}</span>` : ""}</div>`).join("")}
    </section>` : ""}

    <section class="block guarantee">
      <div class="seal"><strong>${C.garantiaDias}</strong><span>dias de garantia</span></div>
      <div><h3>Risco zero</h3><p>Siga o plano por ${C.garantiaDias} dias. Se não gostar, você pede o reembolso e recebe 100% de volta.</p></div>
    </section>

    <section class="block">
      <h3>Perguntas frequentes</h3>
      <details><summary>Preciso de academia?</summary><p>Não. Todos os treinos são feitos em casa, sem equipamento, em 10 a 20 minutos.</p></details>
      <details><summary>Vou passar fome?</summary><p>Não. O cardápio usa comida de verdade, em porções que saciam. Nada de shakes nem dietas malucas.</p></details>
      <details><summary>Tenho mais de 50 anos. Funciona para mim?</summary><p>Sim. Os treinos são de baixo impacto e o cardápio foi pensado para o corpo da mulher em todas as fases.</p></details>
      <details><summary>Funciona para varizes?</summary><p>O módulo Pernas Leves traz exercícios que estimulam a circulação e ajudam a aliviar a sensação de peso nas pernas. Varizes devem ser avaliadas por um angiologista, e o plano é um complemento ao tratamento.</p></details>
      <details><summary>Tenho um problema de saúde. Posso fazer?</summary><p>Converse com o seu médico antes de começar. Ele pode aprovar o plano ou ajustar o que for preciso para você.</p></details>
      <details><summary>Como recebo o acesso?</summary><p>No seu e-mail, logo após a confirmação do pagamento. Você acessa pelo celular.</p></details>
      <details><summary>E se eu não gostar?</summary><p>Você tem ${C.garantiaDias} dias de garantia. É só pedir o reembolso.</p></details>
    </section>

    <a class="btn btn-buy" href="#" data-checkout>Começar meu plano hoje<small>R$ ${C.precoPor}, ${C.parcelas ? "ou " + C.parcelas : "pagamento único"}</small></a>

    <p class="disclaimer">Resultados variam de pessoa para pessoa e dependem de seguir cada etapa. Este conteúdo não substitui acompanhamento médico ou nutricional. Gestantes, lactantes e pessoas com condições de saúde devem consultar um profissional antes de começar. Este site não faz parte do Facebook nem da Meta.</p>
    ${rodape ? `<footer class="foot">${rodape}</footer>` : ""}`;

  // ---------- Revelação da oferta (delay do VSL) ----------
  function revelar() {
    const d = $("#depois");
    if (!d.hidden) return;
    d.hidden = false;
    const tz = $("#vslTeaser"); if (tz) tz.hidden = true;
    const vb = $("#vslBuy"); if (vb) vb.hidden = false;
    try { sessionStorage.setItem("cl28_revelado", "1"); } catch (e) {}
    track("OfferRevealed");
    initDepois();
  }
  let jaViu = false;
  try { jaViu = sessionStorage.getItem("cl28_revelado") === "1"; } catch (e) {}
  if (!C.vslDelaySegundos || jaViu) revelar();
  // Vídeo de fora (Vturb/YouTube): conta a partir da abertura da página. Player próprio ou animado: conta o tempo do vídeo.
  else if (!usaMp4 && !usaAnimada) setTimeout(revelar, C.vslDelaySegundos * 1000);

  function initDepois() {
    T.ligarCheckout();   // link com UTMs + evento de compra antes de sair da página
    const sticky = $("#sticky"), alvos = [...document.querySelectorAll(".offer, #depois > .btn-buy, .vsl, #vslBuy")];
    const vis = new Set();
    const upd = () => sticky.classList.toggle("show", !vis.size && window.scrollY > 400);
    const io = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? vis.add(e.target) : vis.delete(e.target)); upd(); });
    alvos.forEach(b => io.observe(b));
    window.addEventListener("scroll", upd, { passive: true });
    window.addEventListener("resize", upd, { passive: true });
  }

  if (/exemplo\.com/.test(C.checkoutUrl || "")) console.warn("Troque checkoutUrl em config.js pelo link real do seu checkout.");
})();
