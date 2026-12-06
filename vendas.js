(() => {
  const C = window.FUNIL_CONFIG, STEPS = window.QUIZ_STEPS, MOD = window.MODULOS, ZONAS = window.ZONAS;
  const $ = (s, el = document) => el.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const track = (ev, data) => window.fbq && window.fbq("trackCustom", ev, data || {});
  if (C.pixelMeta) {
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    fbq("init", C.pixelMeta); fbq("track", "PageView"); fbq("track", "ViewContent");
  }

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
  const fezQuiz = !!(dados && dados.answers && dados.answers.peso);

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
    return "Gordura Acumulada";
  }

  const mods = computeMods();
  const yours = mods.filter(m => !MOD[m].fixo);
  const total = mods.reduce((s, m) => s + MOD[m].valor, 0);
  const pf = perfil();
  const rodape = [["termosUrl", "Termos de uso"], ["privacidadeUrl", "Política de privacidade"], ["contatoUrl", "Contato"]]
    .filter(([k]) => C[k]).map(([k, t]) => `<a href="${esc(C[k])}" target="_blank" rel="noopener">${t}</a>`).join("");
  const formaPagamento = C.parcelas ? "ou " + esc(C.parcelas) : "Pagamento único, no Pix ou no cartão";
  const tentou = (answers.tentou || []).filter(t => !t.includes("Nunca"));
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
  // Meta do teste (mesma conta do resultado do quiz)
  let metaTxt = "";
  if (fezQuiz && answers.peso && answers.meta && answers.meta < answers.peso) {
    const semanas = Math.max(4, Math.ceil((answers.peso - answers.meta) / (answers.peso * 0.0105)));
    const data = new Date(Date.now() + semanas * 7 * 864e5);
    const longe = semanas > 40;
    metaTxt = `${answers.meta} kg até ${data.toLocaleDateString("pt-BR", longe ? { day: "numeric", month: "long", year: "numeric" } : { day: "numeric", month: "long" })}`;
  }
  const ofertaJaAberta = (() => { try { return sessionStorage.getItem("cl28_revelado") === "1"; } catch (e) { return false; } })();
  $("#topo").innerHTML = `
    <div class="vsl-head">
      ${pf ? `<p class="kicker">Seu perfil: ${pf}</p>` : ""}
      <h1>${nome ? nome + ", veja" : "Veja"} por que você não emagrece <span class="h1-sub">(e como mudar isso em 28 dias)</span></h1>
      <p class="vsl-cmd">Assista até o final: o seu plano aparece logo abaixo do vídeo.</p>
    </div>
    <div class="vsl ${C.vslFormato === "horizontal" ? "h" : "v"}">${vslHtml()}</div>
    <p class="vsl-note">${usaAnimada ? "Toque no vídeo para pausar. Leva menos de 4 minutos." : "Vídeo curto, menos de 4 minutos. Ligue o som do celular."}</p>
    ${ofertaJaAberta || !C.vslDelaySegundos ? "" : `<div class="vsl-teaser" id="vslTeaser">
      <span class="lock" aria-hidden="true"></span>
      <div><b>Seu plano de 28 dias será liberado durante o vídeo</b><span>Continue assistindo para ver a condição especial de quem fez o teste.</span></div>
    </div>`}
    <div class="vsl-learn">
      <h2>O que você vai descobrir neste vídeo</h2>
      <ul>
        <li>O erro que faz quase toda dieta falhar na segunda semana</li>
        <li>Como emagrecer em casa, sem passar fome e sem academia</li>
        <li>O plano de 28 dias ${pf ? `montado para o perfil ${pf}` : "que cabe na sua rotina"}</li>
      </ul>
    </div>
    ${fezQuiz ? `<div class="vsl-result">
      <h2>Seu resultado no teste</h2>
      <div class="vr-grid">
        ${pf ? `<div><span>Perfil</span><b>${pf}</b></div>` : ""}
        ${metaTxt ? `<div><span>Sua meta</span><b>${metaTxt}</b></div>` : ""}
        <div><span>Seu plano</span><b>${mods.length} partes, feitas para você</b></div>
      </div>
    </div>` : ""}`;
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
      </div>
      <a class="btn btn-buy" href="#" data-checkout>Quero meu plano agora<small>Acesso imediato no seu e-mail</small></a>
      <div class="trust"><span>Compra segura</span><span>Acesso pelo celular</span><span>Garantia de ${C.garantiaDias} dias</span></div>
    </div>`;

  const porque = tentou.length
    ? `<p>Você me contou que já tentou ${lista(tentou.map(t => t.toLowerCase()))}. E mesmo assim o corpo não respondeu como deveria.</p>
       <p>Não foi falta de força de vontade. Nenhuma dessas estratégias olha para o corpo inteiro. Dieta restritiva desacelera o metabolismo. Chá e shake tiram água por alguns dias e o peso volta. Treino pesado machuca o joelho e faz você desistir na segunda semana.</p>`
    : `<p>${fezQuiz ? "Você me contou que ainda não tentou nada sério, e isso é uma vantagem: seu corpo vai responder sem os vícios de anos de dieta." : "A maioria das mulheres já tentou dieta restritiva, chá, shake e academia. E o corpo não respondeu."}</p>
       <p>O motivo é simples: essas estratégias olham só para a balança. Dieta restritiva desacelera o metabolismo, chá tira água por alguns dias, treino pesado machuca e faz desistir.</p>`;

  $("#depois").innerHTML = `
    ${ofertaHtml("oferta1", "O seu plano completo")}

    <section class="sec">
      <h2>Por que nada funcionou até agora</h2>
      ${porque}
      <p>Enquanto isso, os quilos continuam, a barriga não sai, as pernas pesam e a papada aparece em cada foto. <b>O Corpo Leve 28 é um plano para emagrecer de verdade, em casa, com poucos minutos por dia e sem passar fome.</b></p>
    </section>

    <section class="sec">
      <h2>Como funcionam os 28 dias</h2>
      <ol class="phases">
        <li><span>Semana 1</span><div><h3>Arrancada</h3><p>Cardápio emagrecedor e hábitos simples para os primeiros quilos irem embora. É quando a calça começa a folgar.</p></div></li>
        <li><span>Semana 2</span><div><h3>Queima</h3><p>Treinos curtos em casa e ajustes na alimentação para o corpo queimar gordura todos os dias.</p></div></li>
        <li><span>Semana 3</span><div><h3>Firmeza</h3><p>Treinos localizados para ${yours.length ? lista(yours.filter(m => ["barriga", "papada", "pernas", "bracos", "culote"].includes(m)).map(m => MOD[m].nome)) || "as áreas que você marcou" : "barriga, papada e pernas"}.</p></div></li>
        <li><span>Semana 4</span><div><h3>Manutenção</h3><p>Tudo vira hábito, para você continuar emagrecendo e não engordar de novo.</p></div></li>
      </ol>
    </section>

    <section class="block">
      <h3>${nome ? nome + ", veja" : "Veja"} o seu dia a dia</h3>
      <p>Toque em um dia para ver o que você vai fazer.</p>
      <div class="cal-weeks" id="cal"></div>
      <div class="day-panel" id="dayPanel" aria-live="polite"></div>
    </section>

    <section class="block">
      <h3>Daqui a 28 dias</h3>
      <div class="vs">
        <div class="sem"><h4>Se nada mudar</h4><ul><li>Mais quilos na balança</li><li>Roupas cada vez mais apertadas</li><li>Fugindo de fotos e espelhos</li><li>Mais uma dieta abandonada</li></ul></div>
        <div class="com"><h4>Com o seu plano</h4><ul><li>Os primeiros quilos a menos</li><li>Roupas folgando</li><li>Pernas mais leves</li><li>Um método que cabe na sua rotina</li></ul></div>
      </div>
    </section>

    ${depoimentos.length ? `<section class="block">
      <h3>Quem já começou</h3>
      ${depoimentos.map(d => `<div class="depo"><div class="stars" aria-label="5 estrelas">★★★★★</div><p>"${esc(d.texto)}"</p><div class="nome">${esc(d.nome)}</div>${d.resultado ? `<span class="res">${esc(d.resultado)}</span>` : ""}</div>`).join("")}
    </section>` : ""}

    <section class="sec fit">
      <div><h3>É para você se</h3><ul class="yes">
        <li>Você se sente gorda e já tentou emagrecer de tudo quanto é jeito</li>
        <li>Quer resultado sem academia e sem passar fome</li>
        <li>Tem de 10 a 20 minutos por dia</li>
        <li>Cansou de começar e parar dietas</li></ul></div>
      <div><h3>Não é para você se</h3><ul class="no">
        <li>Procura uma fórmula mágica sem mudar nada</li>
        <li>Não está disposta a seguir 28 dias</li></ul></div>
    </section>

    <section class="block guarantee">
      <div class="seal"><strong>${C.garantiaDias}</strong><span>dias de garantia</span></div>
      <div><h3>Risco zero</h3><p>Siga o plano por ${C.garantiaDias} dias. Se não gostar, você pede o reembolso e recebe 100% de volta. O risco é todo nosso.</p></div>
    </section>

    <div class="timer"><span>${fezQuiz ? "O desconto do seu teste fica reservado por" : "Condição especial válida por"}</span><b id="cd">15:00</b></div>
    ${ofertaHtml("oferta2", fezQuiz ? (nome ? nome + ", seu plano está esperando" : "Seu plano está esperando") : "Comece hoje")}

    <section class="block">
      <h3>Perguntas frequentes</h3>
      <details><summary>Preciso de academia?</summary><p>Não. Todos os treinos são feitos em casa, sem equipamento, em 10 a 20 minutos.</p></details>
      <details><summary>Vou passar fome?</summary><p>Não. O cardápio usa comida de verdade, em porções que saciam. Nada de shakes nem dietas malucas.</p></details>
      <details><summary>Tenho mais de 50 anos. Funciona para mim?</summary><p>Sim. Os treinos são de baixo impacto e o cardápio foi pensado para o corpo da mulher em todas as fases.</p></details>
      <details><summary>Funciona para varizes?</summary><p>Emagrecer tira pressão das veias das pernas, e o módulo Pernas Leves ajuda a aliviar a sensação de peso e cansaço com exercícios que estimulam a circulação. Varizes já instaladas devem ser avaliadas por um angiologista, e o plano é um ótimo complemento ao tratamento.</p></details>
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
    try { sessionStorage.setItem("cl28_revelado", "1"); } catch (e) {}
    track("OfferRevealed");
    initDepois();
  }
  let jaViu = false;
  try { jaViu = sessionStorage.getItem("cl28_revelado") === "1"; } catch (e) {}
  if (!C.vslDelaySegundos || jaViu) revelar();
  // Vídeo de fora (Vturb/YouTube): conta a partir da abertura da página. Player próprio ou animado: conta o tempo do vídeo.
  else if (!usaMp4 && !usaAnimada) setTimeout(revelar, C.vslDelaySegundos * 1000);

  // ---------- Pop-up de saída ----------
  // Aparece uma vez por visita quando a pessoa mostra que vai sair:
  // no computador, o mouse sobe para a aba ou a barra de endereço;
  // no celular, uma rolagem rápida para cima depois de ter descido a página.
  // Não prende a pessoa: ela fecha quando quiser (exigência do Meta para páginas de anúncio).
  (function popupSaida() {
    const CHAVE = "cl28_saida", ESPERA_MS = 8000, inicio = Date.now();
    let mostrou = false;
    try { mostrou = sessionStorage.getItem(CHAVE) === "1"; } catch (e) {}
    if (mostrou) return;
    const el = document.createElement("div");
    el.className = "exit-pop"; el.hidden = true;
    el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true"); el.setAttribute("aria-labelledby", "epTitulo");
    // Dados do teste dela: meta, data e o sonho que ela escolheu
    let metaKg = 0, metaData = "", sonhoFrase = "";
    if (fezQuiz && answers.peso && answers.meta && answers.meta < answers.peso) {
      metaKg = answers.meta;
      const sem = Math.max(4, Math.ceil((answers.peso - answers.meta) / (answers.peso * 0.0105)));
      metaData = new Date(Date.now() + sem * 7 * 864e5).toLocaleDateString("pt-BR", sem > 40 ? { day: "numeric", month: "long", year: "numeric" } : { day: "numeric", month: "long" });
    }
    const passoSonho = STEPS.find(st => st.id === "sonho");
    const opSonho = passoSonho && passoSonho.options.find(o => o.label === (answers.sonho || [])[0]);
    if (opSonho && opSonho.frase) sonhoFrase = opSonho.frase;
    const precoNum = parseFloat(String(C.precoPor).replace(".", "").replace(",", ".")) || 0;
    const porDia = precoNum ? (Math.ceil(precoNum / 28 * 100) / 100).toFixed(2).replace(".", ",") : "";
    const titulo = metaKg
      ? `${nome ? nome + ", você" : "Você"} está a um passo <span>dos ${metaKg} kg</span>`
      : `O seu plano de 28 dias <span>está a um passo</span>`;
    const apoio = sonhoFrase && metaData
      ? `Imagine, em ${metaData}, ${sonhoFrase}. O seu plano para chegar lá já está pronto.`
      : fezQuiz ? "O seu plano foi montado com as suas respostas do teste. Não deixe para segunda-feira."
                : "Emagreça em casa, sem passar fome, com um plano simples para cada um dos 28 dias.";
    el.innerHTML = `
      <div class="ep-card">
        <button class="ep-x" aria-label="Fechar">×</button>
        <div class="ep-top">
          <span class="ep-pill">${nome ? nome + ", espere!" : "Espere!"}</span>
          <h2 id="epTitulo">${titulo}</h2>
          <p>${apoio}</p>
        </div>
        <div class="ep-body">
          <ul>
            <li>Cardápio para emagrecer sem passar fome</li>
            <li>Treinos de 10 a 20 minutos, em casa</li>
            <li>Plano dia a dia, direto no celular</li>
          </ul>
          <div class="ep-price"><div><small>De <s>R$ ${total}</s> por</small><b>R$ ${C.precoPor}</b>${porDia ? `<em>menos de R$ ${porDia} por dia</em>` : ""}</div><span class="ep-seal">${C.garantiaDias} dias de<br>garantia</span></div>
          <p class="ep-risco"><b>Risco zero:</b> ${C.garantiaDias} dias para testar. Não gostou, devolvemos 100% do valor.</p>
          <a class="btn btn-buy ep-buy" href="#">Sim, quero começar hoje<small>${formaPagamento}</small></a>
          <button class="ep-no">Prefiro deixar para depois</button>
        </div>
      </div>`;
    document.body.append(el);
    const buy = el.querySelector(".ep-buy");
    buy.href = checkoutUrl();
    buy.addEventListener("click", () => { track("ExitPopupCompra"); window.fbq && fbq("track", "InitiateCheckout"); });
    function abrir(origem) {
      if (mostrou || Date.now() - inicio < ESPERA_MS) return;
      mostrou = true;
      try { sessionStorage.setItem(CHAVE, "1"); } catch (e) {}
      el.hidden = false; document.body.classList.add("ep-aberto");
      requestAnimationFrame(() => el.classList.add("on"));
      track("ExitPopup", { origem });
      setTimeout(() => buy.focus({ preventScroll: true }), 50);
    }
    function fechar() {
      el.classList.remove("on"); document.body.classList.remove("ep-aberto");
      setTimeout(() => { el.hidden = true; }, 250);
    }
    el.querySelector(".ep-x").addEventListener("click", fechar);
    el.querySelector(".ep-no").addEventListener("click", fechar);
    el.addEventListener("click", e => { if (e.target === el) fechar(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape" && !el.hidden) fechar(); });
    // Quem já clicou em comprar não vê o pop-up
    document.addEventListener("click", e => { if (e.target.closest("[data-checkout]")) mostrou = true; });
    // Computador: o mouse sai pela parte de cima da janela
    document.addEventListener("mouseout", e => { if (!e.relatedTarget && e.clientY <= 0) abrir("mouse"); });
    // Celular: subida para o topo da página (no ritmo normal do iPhone).
    // Guarda as posições dos últimos 700 ms; se subiu mais de 200 px nesse tempo, abre.
    let maxY = 0, pontos = [];
    window.addEventListener("scroll", () => {
      const y = window.scrollY, t = performance.now();
      maxY = Math.max(maxY, y);
      pontos.push([t, y]);
      pontos = pontos.filter(p => t - p[0] <= 700);
      const maisBaixo = Math.max(...pontos.map(p => p[1]));
      if (maxY > 250 && maisBaixo - y > 200) abrir("rolagem");
    }, { passive: true });
    // Celular e computador: saiu para outro app ou outra aba e voltou
    let saiuEm = 0;
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) { saiuEm = Date.now(); return; }
      if (saiuEm && Date.now() - saiuEm > 1500) setTimeout(() => abrir("voltou"), 400);
      saiuEm = 0;
    });
  })();

  function initDepois() {
    document.querySelectorAll("[data-checkout]").forEach(a => {
      a.href = checkoutUrl();
      a.addEventListener("click", () => { track("InitiateCheckout"); window.fbq && fbq("track", "InitiateCheckout"); });
    });
    calendario();
    startTimer();
    const sticky = $("#sticky"), alvos = [...document.querySelectorAll(".offer, #depois > .btn-buy, .vsl")];
    const vis = new Set();
    const upd = () => sticky.classList.toggle("show", !vis.size && window.scrollY > 400);
    const io = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? vis.add(e.target) : vis.delete(e.target)); upd(); });
    alvos.forEach(b => io.observe(b));
    window.addEventListener("scroll", upd, { passive: true });
    window.addEventListener("resize", upd, { passive: true });
  }

  function calendario() {
    const fases = [
      { nome: "Arrancada", meta: "começar a perder os primeiros quilos" },
      { nome: "Queima", meta: "queimar gordura todos os dias" },
      { nome: "Firmeza", meta: "firmar as áreas que você marcou" },
      { nome: "Manutenção", meta: "continuar emagrecendo sem engordar de novo" },
    ];
    const treinos = yours.filter(m => !["expressa", "doce", "energia"].includes(m));
    if (!treinos.length) treinos.push("barriga");
    const mins = yours.includes("expressa") ? 10 : 18;
    const habitos = ["2 litros de água distribuídos no dia", "Caminhada leve de 10 minutos", "Jantar até 3 horas antes de dormir", "Pernas para cima por 10 minutos à noite", "Café da manhã com proteína", "Dormir 30 minutos mais cedo", "Dia livre consciente, sem culpa"];
    const extra = yours.includes("doce") ? "Receita do dia: doce sem culpa" : yours.includes("energia") ? "Energia da Manhã: 7 minutos ao acordar" : null;
    const cal = $("#cal");
    cal.innerHTML = fases.map((f, w) => `<div class="cal-row"><span>Semana ${w + 1}<br>${f.nome}</span>${[...Array(7)].map((_, d) => `<button class="day" data-d="${w * 7 + d + 1}">${w * 7 + d + 1}</button>`).join("")}</div>`).join("");
    const pick = n => {
      cal.querySelectorAll(".day").forEach(b => b.classList.toggle("sel", +b.dataset.d === n));
      const f = fases[Math.floor((n - 1) / 7)], m = MOD[treinos[(n - 1) % treinos.length]];
      const data = new Date(Date.now() + (n - 1) * 864e5).toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "numeric" });
      $("#dayPanel").innerHTML = `<div class="dh">Dia ${n}: ${f.nome}</div><div class="dd">${data}, se você começar hoje</div>
        <ul><li><b>Alimentação</b>Cardápio da fase ${f.nome.toLowerCase()}: ${f.meta}</li><li><b>Movimento</b>${m.nome}, ${mins} minutos</li><li><b>Hábito</b>${habitos[(n - 1) % 7]}</li>${extra && n % 2 ? `<li><b>Extra</b>${extra}</li>` : ""}</ul>`;
    };
    cal.querySelectorAll(".day").forEach(b => b.addEventListener("click", () => pick(+b.dataset.d)));
    pick(1);
  }

  function startTimer() {
    const KEY = "cl28_deadline";
    let deadline;
    try { deadline = +sessionStorage.getItem(KEY); } catch (e) {}
    if (!deadline || deadline < Date.now()) {
      deadline = Date.now() + C.minutosOferta * 60e3;
      try { sessionStorage.setItem(KEY, deadline); } catch (e) {}
    }
    const el = $("#cd");
    const tick = () => {
      const s = Math.max(0, Math.round((deadline - Date.now()) / 1000));
      if (s <= 0) {
        const box = el.closest(".timer");
        box.innerHTML = "<span>Seu tempo reservado acabou, mas ainda dá para garantir o valor do teste abaixo.</span>";
        box.classList.add("ended");
        return;
      }
      el.textContent = `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
      setTimeout(tick, 1000);
    };
    tick();
  }

  // Repassa UTMs para o checkout (sem o nome)
  function checkoutUrl() {
    try {
      const url = new URL(C.checkoutUrl);
      params.forEach((v, k) => { if (k !== "n") url.searchParams.set(k, v); });
      return url.toString();
    } catch (e) {
      console.warn("checkoutUrl inválido em config.js:", C.checkoutUrl);
      return "#oferta1";
    }
  }
  if (/exemplo\.com/.test(C.checkoutUrl || "")) console.warn("Troque checkoutUrl em config.js pelo link real do seu checkout.");
})();
