// ============================================================
//  VSL ANIMADA — vídeo de 3 min 56 s feito dentro da página
//  Cenas + legendas (vsl-legendas.js) + música de fundo baixa.
//  Usada enquanto não houver vídeo real em config.js
//  (vslEmbedHtml ou vslUrl). Sem narração.
// ============================================================
window.VSLAnimada = (() => {
  const DUR = 236;
  const PRECO_EM = 181;

  // Cada cena: [início, fim, classe de fundo, html]. Elementos com data-at aparecem nesse segundo.
  const CENAS = [
    [0, 13, "c-escuro", `
      <p class="v-l" data-at="0.3">Acima do peso?</p>
      <p class="v-l" data-at="2.6">Já tentou de tudo?</p>
      <p class="v-l" data-at="5">Se sente gorda em qualquer roupa?</p>
      <h3 class="v-big v-champ" data-at="9.6">O problema nunca foi você</h3>`],
    [13, 35, "c-escuro", `
      <p class="v-kicker" data-at="13.2">Este vídeo é para quem</p>
      <ul class="v-list">
        <li data-at="14.5">come pouco</li><li data-at="16">faz dieta</li>
        <li data-at="17.5">começa a academia na segunda</li><li data-at="20">vê a balança parada</li></ul>
      <div class="v-lock" data-at="24"><span>Fique até o final</span><b>O erro que faz a dieta falhar na 2ª semana</b></div>`],
    [35, 65, "c-roxo", `
      <h3 class="v-big" data-at="35.2">Isso é você?</h3>
      <ul class="v-dores">
        <li data-at="37">Nada serve no guarda-roupa</li>
        <li data-at="40">Se esconde na hora da foto</li>
        <li data-at="43.5">Pernas pesadas no fim do dia</li>
        <li data-at="49">A papada no espelho</li>
        <li data-at="55">Corta pão, doce, toma chá, shake…</li>
        <li data-at="60" class="v-forte">…e o corpo não responde</li></ul>`],
    [65, 80, "c-frio", `
      <div class="v-cal" data-at="65.2"><span class="v-mes" id="vMes">JAN</span></div>
      <h3 class="v-big" data-at="66">Cada mês fica mais difícil</h3>
      <div class="v-chips"><i data-at="68.5">pernas</i><i data-at="69.5">joelhos</i><i data-at="70.5">autoestima</i></div>
      <p class="v-l" data-at="72">Mais um verão escondida atrás da canga</p>`],
    [80, 117, "c-preto", `
      <p class="v-kicker v-champ" data-at="80.3">O erro</p>
      <div class="v-seq">
        <b data-at="82" data-ate="88">Tudo ou nada</b><b data-at="88" data-ate="91">Fome</b>
        <b data-at="91" data-ate="93.5">1 docinho</b><b data-at="93.5" data-ate="99" class="v-red">Desiste</b></div>
      <p class="v-l v-plano" data-at="99">Não é falta de força de vontade.<br><b>É um plano errado.</b></p>
      <div class="v-tres" data-at="106"><span>Para emagrecer de vez, 3 coisas juntas</span>
        <ol><li data-at="108.5">Comer sem passar fome</li><li data-at="110.5">Se mexer um pouco todo dia</li><li data-at="112.5">Saber o que fazer na hora da vontade</li></ol></div>`],
    [117, 153, "c-marca", `
      <p class="v-kicker" data-at="117.3">Foi para isso que nasceu o</p>
      <h3 class="v-logo" data-at="118.5">Protocolo<br>Corpo Leve 28</h3>
      <div class="v-fases">
        <div data-at="126"><small>Semana 1</small><b>Arrancada</b></div>
        <div data-at="130.5"><small>Semana 2</small><b>Queima</b></div>
        <div data-at="135"><small>Semana 3</small><b>Firmeza</b></div>
        <div data-at="139.5"><small>Semana 4</small><b>Manutenção</b></div></div>
      <div class="v-chips v-claro"><i data-at="144.5">Sem academia</i><i data-at="145.5">Sem fome</i><i data-at="146.5">10 a 20 min</i></div>`],
    [153, 181, "c-claro", `
      <div class="v-phone" data-at="153.2">
        <div class="v-ph-top">Seu dia 1</div>
        <ul>
          <li data-at="156.5"><i></i>Café da manhã</li><li data-at="158"><i></i>Almoço</li><li data-at="159.3"><i></i>Jantar</li>
          <li data-at="161"><i></i>Treino com cronômetro</li><li data-at="163"><i></i>Hábito novo</li></ul></div>
      <div class="v-chips v-mods"><i data-at="167">Cardápio</i><i data-at="169">Pernas Leves</i><i data-at="170.5">Adeus Papada</i><i data-at="172">SOS Fome Emocional</i><i data-at="175">Grupo das alunas</i></div>`],
    [181, 201, "c-escuro", `
      <ul class="v-valores">
        <li data-at="181.3"><span>Protocolo 28 dias</span><b>R$ 27</b></li><li data-at="182"><span>Cardápio Emagrecedor</span><b>R$ 17</b></li>
        <li data-at="182.7"><span>Grupo das alunas</span><b>R$ 17</b></li><li data-at="183.4"><span>Módulos do seu corpo</span><b>R$ 36</b></li></ul>
      <p class="v-total" data-at="184">Total: <s id="vTotal">R$ 0</s></p>
      <div class="v-preco" data-at="193"><small>Hoje</small><b>R$ 19,90</b><span data-at="195">Pagamento único</span></div>`],
    [201, 214, "c-roxo", `
      <div class="v-selo" data-at="201.3"><b>7</b><span>dias de<br>garantia</span></div>
      <p class="v-l" data-at="204">Não gostou? Cada centavo de volta.</p>`],
    [214, DUR, "c-escuro", `
      <div class="v-split" data-at="214.3">
        <div class="v-frio" data-at="215.5"><small>Fechar o vídeo</small><b>Continuar igual</b></div>
        <div class="v-quente" data-at="219.5"><small>Tocar no botão</small><b>Começar hoje</b></div></div>
      <p class="v-big v-champ" data-at="225">Daqui a 28 dias você vai agradecer</p>
      <div class="v-seta" data-at="229">Toque no botão abaixo<span>↓</span></div>`],
  ];
  const MESES = ["JAN", "FEV", "MAR", "ABR", "MAI", "JUN", "JUL", "AGO", "SET", "OUT", "NOV", "DEZ"];
  const DESTAQUES = /(gorda|nunca foi você|erro|fome|28 dias|R\$ 19,90|R\$ 90|7 dias de garantia|Protocolo Corpo Leve 28|hoje)/gi;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // ---------- Música de fundo (gerada no navegador, sem arquivo) ----------
  function criarMusica() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    const ctx = new AC();
    const master = ctx.createGain(); master.gain.value = 0.55;
    const filtro = ctx.createBiquadFilter(); filtro.type = "lowpass"; filtro.frequency.value = 2200;
    filtro.connect(master); master.connect(ctx.destination);
    const hz = n => 440 * Math.pow(2, (n - 69) / 12);
    // Lá menor, Fá, Dó, Sol: emocional no começo, mais luminoso depois
    const ACORDES = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]];
    function nota(midi, t, dur, vol, tipo) {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = tipo; o.frequency.value = hz(midi);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + Math.min(0.6, dur / 3));
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(filtro); o.start(t); o.stop(t + dur + 0.05);
    }
    function bumbo(t) {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.frequency.setValueAtTime(110, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.18);
      g.gain.setValueAtTime(0.07, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.25);
      o.connect(g); g.connect(master); o.start(t); o.stop(t + 0.3);
    }
    let proxBatida = 0, batida = 0, getT = () => 0;
    function agendar() {
      const tv = getT();
      const animado = tv >= 117;
      const bpm = animado ? 88 : 66, beat = 60 / bpm;
      while (proxBatida < ctx.currentTime + 0.25) {
        const t = Math.max(proxBatida, ctx.currentTime + 0.02);
        const acorde = ACORDES[Math.floor(batida / 8) % 4];
        if (batida % 8 === 0) acorde.forEach(n => nota(n, t, beat * 8.2, 0.035, "triangle"));
        if (batida % 8 === 0) nota(acorde[0] - 12, t, beat * 8, 0.04, "sine");
        const arp = [0, 1, 2, 1][batida % 4];
        nota(acorde[arp] + 12, t, beat * 1.6, tv >= 80 && tv < 117 ? 0.012 : 0.022, "sine");
        if (animado && batida % 2 === 0) bumbo(t);
        batida++; proxBatida = t + beat;
      }
    }
    let iv = null;
    return {
      iniciar(fnT) { getT = fnT; proxBatida = ctx.currentTime + 0.1; ctx.resume(); if (!iv) iv = setInterval(agendar, 80); },
      pausar() { ctx.suspend(); },
      continuar() { proxBatida = ctx.currentTime + 0.1; ctx.resume(); },
      mudo(m) { master.gain.setTargetAtTime(m ? 0 : 0.55, ctx.currentTime, 0.05); },
      parar() { clearInterval(iv); iv = null; ctx.suspend(); },
    };
  }

  function montar(el, opts = {}) {
    const LEG = window.VSL_LEGENDAS || [];
    el.classList.add("vsl-anim");
    el.innerHTML = `
      <div class="va-cena" id="vaCena"></div>
      <div class="va-leg" id="vaLeg" aria-live="polite"></div>
      <div class="va-prog"><div id="vaProg"></div></div>
      <button class="va-som" id="vaSom" aria-label="Desligar a música" hidden>♪</button>
      <button class="va-play" id="vaPlay" aria-label="Assistir ao vídeo">
        <span class="va-play-ico"></span><b>Toque para assistir</b><small>3 minutos que podem mudar o seu ano</small></button>`;
    const cena = el.querySelector("#vaCena"), leg = el.querySelector("#vaLeg"), prog = el.querySelector("#vaProg");
    const btnPlay = el.querySelector("#vaPlay"), btnSom = el.querySelector("#vaSom");
    let t = 0, rodando = false, ultimo = 0, cenaAtual = -1, legAtual = -1, mudo = false, raf = null, musica = null, acabou = false;

    function desenhar() {
      const i = CENAS.findIndex(c => t >= c[0] && t < c[1]);
      const idx = i < 0 ? CENAS.length - 1 : i;
      if (idx !== cenaAtual) {
        cenaAtual = idx;
        cena.className = "va-cena " + CENAS[idx][2];
        cena.innerHTML = CENAS[idx][3];
      }
      cena.querySelectorAll("[data-at]").forEach(e => {
        const on = t >= +e.dataset.at && (!e.dataset.ate || t < +e.dataset.ate);
        e.classList.toggle("on", on);
      });
      const mes = cena.querySelector("#vMes"); if (mes) mes.textContent = MESES[Math.floor((t - 65) * 1.6) % 12];
      const tot = cena.querySelector("#vTotal"); if (tot) tot.textContent = "R$ " + Math.round(97 * Math.min(1, Math.max(0, (t - 184) / 5)));
      const li = LEG.findIndex(l => t >= l[0] && t < l[1]);
      if (li !== legAtual) { legAtual = li; leg.innerHTML = li < 0 ? "" : "<span>" + esc(LEG[li][2]).replace(DESTAQUES, "<b>$1</b>") + "</span>"; }
      // barra "rápida no começo" (segura mais gente até o fim)
      prog.style.width = (100 * (1 - Math.pow(1 - Math.min(1, t / DUR), 2.2))) + "%";
    }
    function quadro(agora) {
      if (!rodando) return;
      t += Math.min(0.25, (agora - ultimo) / 1000); ultimo = agora;
      if (opts.onTime) opts.onTime(t);
      if (t >= DUR) { t = DUR; desenhar(); fim(); return; }
      desenhar(); raf = requestAnimationFrame(quadro);
    }
    function tocar() {
      if (acabou) { t = 0; acabou = false; cenaAtual = -1; }
      rodando = true; ultimo = performance.now(); btnPlay.hidden = true; btnSom.hidden = false;
      el.classList.remove("pausado");
      try {
        if (!musica) { musica = criarMusica(); musica && musica.iniciar(() => t); musica && musica.mudo(mudo); }
        else musica.continuar();
      } catch (e) { musica = null; }
      if (opts.onPlay) opts.onPlay();
      raf = requestAnimationFrame(quadro);
    }
    function pausar() {
      rodando = false; cancelAnimationFrame(raf); el.classList.add("pausado");
      btnPlay.hidden = false; btnPlay.querySelector("b").textContent = "Continuar assistindo"; btnPlay.querySelector("small").textContent = "Toque para continuar de onde parou";
      musica && musica.pausar();
    }
    function fim() {
      rodando = false; acabou = true; musica && musica.parar(); musica = null;
      btnPlay.hidden = false; btnPlay.querySelector("b").textContent = "Assistir de novo"; btnPlay.querySelector("small").textContent = "O botão para começar está logo abaixo";
      if (opts.onEnd) opts.onEnd();
    }
    btnPlay.addEventListener("click", e => { e.stopPropagation(); tocar(); });
    cena.addEventListener("click", () => { if (rodando) pausar(); });
    leg.addEventListener("click", () => { if (rodando) pausar(); });
    btnSom.addEventListener("click", e => {
      e.stopPropagation(); mudo = !mudo; musica && musica.mudo(mudo);
      btnSom.classList.toggle("off", mudo); btnSom.setAttribute("aria-label", mudo ? "Ligar a música" : "Desligar a música");
    });
    document.addEventListener("visibilitychange", () => { if (document.hidden && rodando) pausar(); });
    desenhar();
    const api = { tocar, pausar, ir(seg) { t = Math.max(0, Math.min(DUR, seg)); cenaAtual = -1; desenhar(); }, get tempo() { return t; } };
    window.VSLAnimada.atual = api;
    return api;
  }
  return { montar, DUR, PRECO_EM };
})();
