(() => {
  const C = window.FUNIL_CONFIG, STEPS = window.QUIZ_STEPS, MOD = window.MODULOS, ZONAS = window.ZONAS;
  const $ = (s, el = document) => el.querySelector(s);
  const answers = {};
  let idx = 0, nome = "", lastMods = new Set();
  const quizCount = STEPS.filter(s => s.type !== "loading").length;

  // ---------- Pixel (opcional) ----------
  const track = (ev, data) => window.fbq && window.fbq("trackCustom", ev, data || {});
  if (C.pixelMeta) {
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    fbq("init", C.pixelMeta); fbq("track", "PageView");
  }

  // ---------- Texto personalizado ----------
  function fmt(str) {
    if (!str) return "";
    if (nome) return str.replace(/\{nome\}/g, esc(nome));
    return str.replace(/\{nome\},\s*(.)/g, (_, c) => c.toUpperCase()).replace(/\{nome\}/g, "");
  }
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // ---------- Mapa do corpo ----------
  const GLOW = {
    papada: [[100, 82, 17, 8]], bracos: [[47, 172, 9, 40], [153, 172, 9, 40]], barriga: [[100, 200, 25, 22]],
    culote: [[67, 250, 11, 20], [133, 250, 11, 20]], pernas: [[87, 332, 11, 44], [113, 332, 11, 44]],
  };
  function bodySVG(sel, pulse) {
    const arm = "M138,108 C152,110 160,124 161,146 C162,178 160,208 158,236 C157,244 149,244 148,236 C146,210 144,180 141,150 Z";
    return `<svg viewBox="0 0 200 400" class="${pulse ? "pulse" : ""}" role="group" aria-label="Mapa do corpo">
      <ellipse class="body-shape" cx="100" cy="50" rx="21" ry="26"/>
      <path class="body-shape" d="${arm}"/>
      <path class="body-shape" d="${arm}" transform="translate(200,0) scale(-1,1)"/>
      <path class="body-shape" d="M90,84 L110,84 L112,100 C126,102 138,106 140,118 C141,150 129,172 128,192 C127,210 142,222 142,246 C142,276 132,300 128,330 L124,384 C124,390 106,390 106,384 L103,330 C102,300 101,280 100,266 C99,280 98,300 97,330 L94,384 C94,390 76,390 76,384 L72,330 C68,300 58,276 58,246 C58,222 73,210 72,192 C71,172 59,150 60,118 C62,106 74,102 88,100 Z"/>
      ${ZONAS.map(z => `<g class="zone ${sel.has(z.id) ? "sel" : ""}" data-zone="${z.id}">
        ${GLOW[z.id].map(([cx, cy, rx, ry]) => `<ellipse class="body-glow" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/>`).join("")}
        ${z.spots.map(([x, y]) => `<g class="spot" tabindex="0" role="button" aria-pressed="${sel.has(z.id)}" aria-label="${z.label}">
          <circle class="hit" cx="${x}" cy="${y}" r="27"/><circle class="ring" cx="${x}" cy="${y}" r="9"/><circle class="dot" cx="${x}" cy="${y}" r="7"/></g>`).join("")}
      </g>`).join("")}
    </svg>`;
  }
  function bindSpots(root, onTap) {
    root.querySelectorAll(".spot").forEach(sp => {
      const id = sp.closest(".zone").dataset.zone;
      sp.addEventListener("click", () => onTap(id));
      sp.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onTap(id); } });
    });
  }

  // Hero: tocar numa zona já começa o teste com ela marcada
  $("#heroFigure").innerHTML = bodySVG(new Set(), true);
  bindSpots($("#heroFigure"), id => { answers.areas = [id]; startQuiz(); });
  document.querySelectorAll("[data-start]").forEach(b => b.addEventListener("click", startQuiz));

  function startQuiz() {
    if ($("#quiz").classList.contains("active")) return;
    track("QuizStart");
    lastMods = computeMods();
    updateTray(false);
    pushHist(idx);
    render();
  }

  // ---------- Módulos do plano ----------
  function computeMods() {
    const s = new Set(Object.keys(MOD).filter(k => MOD[k].fixo));
    (answers.areas || []).forEach(z => { const zz = ZONAS.find(x => x.id === z); if (zz) s.add(zz.mod); });
    STEPS.forEach(st => {
      if (!st.options) return;
      (answers[st.id] || []).forEach(l => { const o = st.options.find(o => o.label === l); if (o && o.mod) s.add(o.mod); });
    });
    return new Set(Object.keys(MOD).filter(k => s.has(k)));
  }
  // Os módulos são montados em silêncio durante o quiz e aparecem só no resultado e na oferta
  function updateTray() { lastMods = computeMods(); }

  // ---------- Navegação ----------
  function show(id) {
    document.querySelectorAll(".screen").forEach(s => s.classList.toggle("active", s.id === id));
    window.scrollTo({ top: 0 });
  }
  // Trava contra toque duplo: ignora um segundo avanço logo depois do primeiro
  let lastNext = 0;
  function next() {
    const now = Date.now();
    if (now - lastNext < 350) return;
    lastNext = now;
    idx++;
    if (idx >= STEPS.length) return finish();
    if (STEPS[idx].type !== "loading") pushHist(idx);
    render();
  }

  // Histórico: o "voltar" do celular volta uma pergunta, em vez de sair da página
  function pushHist(s) { try { history.pushState({ cl28: s }, ""); } catch (e) {} }
  function toIntro() {
    stopLoading();
    show("intro");
    $("#back").hidden = true;
    $("#count").textContent = ""; $("#progress").style.width = "0";
  }
  window.addEventListener("popstate", e => {
    const st = e.state && e.state.cl28;
    if (st === undefined || st === null) return toIntro();
    if (st === "res") return finish(true);
    idx = Math.min(Math.max(0, st), STEPS.length - 1);
    if (STEPS[idx].type === "loading") idx = Math.max(0, idx - 1);
    lastNext = 0;
    render();
  });
  $("#back").addEventListener("click", () => {
    if (history.state && history.state.cl28 !== undefined) history.back();
    else if (idx === 0) toIntro();
    else { idx = Math.max(0, idx - 1); if (STEPS[idx].type === "loading") idx--; render(); }
  });
  let loadingTimer = null;
  function stopLoading() { if (loadingTimer) { clearInterval(loadingTimer); loadingTimer = null; } }

  // ---------- Render ----------
  function render() {
    stopLoading();
    const step = STEPS[idx];
    const q = $("#quiz");
    if (!q.classList.contains("active")) show("quiz");
    window.scrollTo(0, 0);
    $("#back").hidden = step.type === "loading";
    $("#progress").style.width = Math.round((idx / quizCount) * 100) + "%";
    $("#count").textContent = step.type === "loading" ? "" : `${idx + 1} de ${quizCount}`;
    q.dataset.lock = "";
    q.classList.remove("step-in"); void q.offsetWidth; q.classList.add("step-in");
    track("QuizStep", { step: step.id });
    // Reta final: mostra quanto falta para o resultado (menos desistência)
    const faltam = quizCount - idx - 1;
    const nudge = step.type !== "loading" && idx >= quizCount - 4
      ? `<p class="nudge">${faltam === 0 ? "Última pergunta: seu resultado está pronto" : `Falta pouco: só mais ${faltam} ${faltam > 1 ? "perguntas" : "pergunta"} para o seu resultado`}</p>` : "";
    const head = `${nudge}<h2>${fmt(step.title)}</h2>${step.subtitle ? `<p class="sub">${fmt(step.subtitle)}</p>` : ""}`;

    if (step.type === "nome") {
      q.innerHTML = `${head}
        <input class="name-input" id="nm" type="text" autocomplete="given-name" maxlength="20" placeholder="Seu primeiro nome" value="${esc(nome)}" />
        <button class="btn btn-main" id="go">Continuar</button>
        <button class="link-btn" id="skip">Prefiro não dizer</button>`;
      const go = () => { nome = $("#nm").value.trim().split(" ")[0].slice(0, 20); nome = nome && nome[0].toUpperCase() + nome.slice(1); updateTray(false); next(); };
      $("#go").addEventListener("click", go);
      $("#nm").addEventListener("keydown", e => e.key === "Enter" && go());
      $("#skip").addEventListener("click", () => { nome = ""; next(); });
      setTimeout(() => $("#nm") && $("#nm").focus({ preventScroll: true }), 300);
    }

    else if (step.type === "single" || step.type === "multi") {
      const multi = step.type === "multi";
      const sel = new Set(answers[step.id] || []);
      q.innerHTML = `${head}
        <div class="options" role="${multi ? "group" : "radiogroup"}">
          ${step.options.map((o, i) => `
            <button class="opt ${multi ? "multi" : ""} ${sel.has(o.label) ? "sel" : ""}" data-i="${i}" aria-pressed="${sel.has(o.label)}">
              <span class="mark" aria-hidden="true"></span><span class="lbl">${o.label}</span>
            </button>`).join("")}
        </div>
        ${multi ? `<button class="btn btn-main" id="go" ${sel.size ? "" : "disabled"}>Continuar</button>` : ""}`;
      q.querySelectorAll(".opt").forEach(b => b.addEventListener("click", () => {
        const label = step.options[b.dataset.i].label;
        if (!multi) {
          answers[step.id] = [label];
          if (q.dataset.lock === "1") return;
          q.dataset.lock = "1";
          q.querySelectorAll(".opt").forEach(x => { x.classList.toggle("sel", x === b); x.setAttribute("aria-pressed", x === b); });
          updateTray();
          setTimeout(() => { q.dataset.lock = ""; next(); }, 280);
          return;
        }
        sel.has(label) ? sel.delete(label) : sel.add(label);
        b.classList.toggle("sel"); b.setAttribute("aria-pressed", sel.has(label));
        answers[step.id] = [...sel];
        $("#go").disabled = !sel.size;
        updateTray();
      }));
      if (multi) $("#go").addEventListener("click", next);
    }

    else if (step.type === "bodymap") {
      const sel = new Set(answers.areas || []);
      const draw = () => {
        q.innerHTML = `${head}
          <div class="map-wrap">
            <div class="figure">${bodySVG(sel, !sel.size)}</div>
            <div class="zone-list">${ZONAS.map(z => `<button class="zone-chip ${sel.has(z.id) ? "sel" : ""}" data-z="${z.id}" aria-pressed="${sel.has(z.id)}">${z.label}</button>`).join("")}</div>
          </div>
          <button class="btn btn-main" id="go" ${sel.size ? "" : "disabled"}>${sel.size ? `Continuar com ${sel.size} ${sel.size > 1 ? "áreas" : "área"}` : "Toque em pelo menos uma área"}</button>`;
        const tap = (id, from) => {
          sel.has(id) ? sel.delete(id) : sel.add(id); answers.areas = [...sel]; updateTray(); draw();
          if (from === "chip") { const c = q.querySelector(`.zone-chip[data-z="${id}"]`); c && c.focus({ preventScroll: true }); }
        };
        bindSpots(q, tap);
        q.querySelectorAll(".zone-chip").forEach(c => c.addEventListener("click", () => tap(c.dataset.z, "chip")));
        $("#go").addEventListener("click", next);
      };
      draw();
    }

    else if (step.type === "scale") {
      const cur = (answers[step.id] || [])[0];
      q.innerHTML = `${head}
        <div class="scale" role="radiogroup">${step.faces.map((f, i) => `<button class="face ${cur == i + 1 ? "sel" : ""}" data-v="${i + 1}" role="radio" aria-checked="${cur == i + 1}" aria-label="${i + 1} de 5"><span class="bar" style="--h:${28 + i * 18}%"></span><span class="n">${i + 1}</span></button>`).join("")}</div>
        <div class="scale-labels"><span>${step.labels[0]}</span><span>${step.labels[1]}</span></div>`;
      q.querySelectorAll(".face").forEach(b => b.addEventListener("click", () => {
        answers[step.id] = [b.dataset.v];
        q.querySelectorAll(".face").forEach(x => { x.classList.toggle("sel", x === b); x.classList.toggle("on", +x.dataset.v <= +b.dataset.v); });
        setTimeout(next, 380);
      }));
    }

    else if (step.type === "info") {
      q.innerHTML = `<div class="info"><h2>${fmt(step.title)}</h2><p>${fmt(step.text)}</p></div>
        <button class="btn btn-main" id="go">${step.cta}</button>`;
      $("#go").addEventListener("click", next);
    }

    else if (step.type === "medidas") {
      const v = { altura: answers.altura || 162, peso: answers.peso || 78, meta: answers.meta || 66 };
      q.innerHTML = `${head}
        ${slider("altura", "Altura", 140, 200, 1, "cm")}
        ${slider("peso", "Peso atual", 40, 200, 1, "kg")}
        ${slider("meta", "Peso que você quer", 35, 199, 1, "kg")}
        <p class="meta-note" id="metaNote" hidden></p>
        <div class="live"><div><span>Seu IMC hoje</span><strong id="imcLive"></strong></div><div><span>Para chegar lá</span><strong id="difLive"></strong></div></div>
        <button class="btn btn-main" id="go">Calcular minha meta</button>`;
      function slider(id, label, min, max, stepv, un) {
        return `<div class="slider"><div class="slider-top"><label for="r-${id}">${label}</label>
            <div class="stepper"><button type="button" class="stp" data-k="${id}" data-d="-1" aria-label="Diminuir ${label.toLowerCase()}">−</button><output id="o-${id}" for="r-${id}"></output><button type="button" class="stp" data-k="${id}" data-d="1" aria-label="Aumentar ${label.toLowerCase()}">+</button></div></div>
          <input type="range" id="r-${id}" min="${min}" max="${max}" step="${stepv}" value="${v[id]}" data-un="${un}" /></div>`;
      }
      const upd = () => {
        const ra = $("#r-altura"), rp = $("#r-peso"), rm = $("#r-meta");
        // Meta nunca abaixo de um peso saudável (IMC 18,5) para a altura dela
        const minSaudavel = Math.ceil(18.5 * Math.pow(+ra.value / 100, 2));
        rm.max = +rp.value - 1;
        rm.min = Math.min(minSaudavel, +rm.max);
        if (+rm.value > +rm.max) rm.value = rm.max;
        if (+rm.value < +rm.min) rm.value = rm.min;
        const note = $("#metaNote");
        note.hidden = +rm.value > minSaudavel;
        note.textContent = `Para a sua altura, o peso saudável mínimo é ${minSaudavel} kg. Por isso a sua meta começa aqui.`;
        ["altura", "peso", "meta"].forEach(k => {
          const r = $("#r-" + k); v[k] = +r.value;
          r.style.setProperty("--p", ((r.value - r.min) / (r.max - r.min)) * 100 + "%");
          $("#o-" + k).innerHTML = `${r.value}<small>${r.dataset.un}</small>`;
        });
        const imc = v.peso / Math.pow(v.altura / 100, 2);
        $("#imcLive").textContent = imc.toFixed(1).replace(".", ",");
        $("#difLive").textContent = `-${v.peso - v.meta} kg`;
      };
      q.querySelectorAll("input[type=range]").forEach(r => r.addEventListener("input", upd));
      q.querySelectorAll(".stp").forEach(b => b.addEventListener("click", () => {
        const r = $("#r-" + b.dataset.k);
        r.value = Math.min(+r.max, Math.max(+r.min, +r.value + +b.dataset.d));
        upd();
      }));
      upd();
      $("#go").addEventListener("click", () => { Object.assign(answers, v); next(); });
    }

    else if (step.type === "loading") {
      const mods = [...computeMods()].filter(m => !MOD[m].fixo);
      const itens = [
        "Analisando o seu corpo",
        "Calculando quantos quilos você pode perder",
        ...mods.slice(0, 3).map(m => `Adicionando ${MOD[m].nome}`),
        "Montando o seu cardápio para emagrecer",
        "Organizando seus 28 dias",
      ];
      const R = 62, CIRC = 2 * Math.PI * R;
      q.innerHTML = `<div class="loading-box">
          <svg class="ring-load" viewBox="0 0 150 150"><circle class="bg" cx="75" cy="75" r="${R}" fill="none" stroke-width="12"/>
          <circle class="fg" id="fg" cx="75" cy="75" r="${R}" fill="none" stroke-width="12" stroke-dasharray="${CIRC}" stroke-dashoffset="${CIRC}" transform="rotate(-90 75 75)"/>
          <text x="75" y="86" text-anchor="middle" id="pct">0%</text></svg>
          <h2>${nome ? esc(nome) + ", estamos" : "Estamos"} montando o seu plano para emagrecer</h2>
          <ul class="load-list">${itens.map(t => `<li><span class="ck">✓</span>${t}</li>`).join("")}</ul></div>`;
      $("#count").textContent = "";
      const lis = q.querySelectorAll("li");
      let p = 0;
      loadingTimer = setInterval(() => {
        p += 1;
        $("#pct").textContent = p + "%";
        $("#fg").style.strokeDashoffset = CIRC * (1 - p / 100);
        lis.forEach((li, i) => { if (p >= ((i + 1) / lis.length) * 100 - 2) li.classList.add("done"); });
        if (p >= 100) { stopLoading(); setTimeout(() => { if (STEPS[idx].type === "loading") next(); }, 600); }
      }, 55);
    }
  }

  // ---------- Perfil ----------
  const has = (id, txt) => (answers[id] || []).some(a => a.includes(txt));
  const area = id => (answers.areas || []).includes(id);
  function perfil() {
    if (has("obstaculo", "doce") || has("obstaculo", "ansiedade"))
      return { nome: "Fome Emocional", desc: "Você não come só por fome, come por emoção. Ansiedade e vontade de doce fazem você comer sem perceber, e essa gordura vai direto para a barriga." };
    if (has("obstaculo", "engordo de novo"))
      return { nome: "Efeito Sanfona", desc: "Você já emagreceu antes, mas o peso sempre volta. Dietas radicais fazem o corpo economizar energia e recuperar os quilos assim que você para." };
    if (has("obstaculo", "tempo"))
      return { nome: "Rotina Corrida", desc: "Sua rotina não deixa espaço para você. A alimentação fica para depois, o corpo fica parado, e os quilos vão se acumulando." };
    return { nome: "Gordura Acumulada", desc: "Os quilos foram chegando aos poucos e hoje pesam no corpo e na autoestima. Você precisa de um caminho simples, passo a passo, para emagrecer de vez." };
  }
  function pontos() {
    const p = [];
    if (area("barriga") || has("sintomas", "Barriga"))
      p.push("<b>Barriga.</b> É a gordura mais teimosa do corpo da mulher. Seu cardápio e o Barriga Seca focam nela desde a primeira semana.");
    if (area("pernas") || has("sintomas", "Pernas"))
      p.push("<b>Pernas pesadas e varizes.</b> O excesso de peso aumenta a pressão nas veias das pernas. Cada quilo a menos alivia, e o Pernas Leves ajuda você a terminar o dia sem dor.");
    if (area("papada") || has("sintomas", "Papada"))
      p.push("<b>Papada.</b> É gordura acumulada no pescoço, e ela diminui quando você emagrece. O Adeus Papada complementa com 5 minutos de exercícios por dia.");
    if (has("sintomas", "joelhos"))
      p.push("<b>Joelhos e costas.</b> Cada quilo a menos tira peso das suas articulações. Seus treinos são todos sem impacto.");
    if (has("sintomas", "fôlego"))
      p.push("<b>Falta de fôlego.</b> Seu corpo gasta energia demais carregando peso extra. A disposição costuma ser a primeira coisa a voltar.");
    if (area("culote") || area("bracos"))
      p.push("<b>Braços, quadril e culote.</b> Treinos curtos e localizados firmam essas áreas enquanto a gordura vai embora.");
    if (!p.length) p.push("<b>Gordura localizada.</b> Seu plano combina cardápio emagrecedor e treinos curtos nas áreas que mais te incomodam.");
    return p;
  }

  // ---------- Resultado + Oferta ----------
  let finished = false;
  function finish(fromHistory) {
    if (!answers.peso) return toIntro();
    stopLoading();
    idx = STEPS.length - 1;
    $("#progress").style.width = "100%";
    $("#back").hidden = true; $("#count").textContent = "";
    if (!fromHistory) pushHist("res");
    if (!finished) { track("QuizComplete"); window.fbq && window.fbq("track", "Lead"); sendLead(); }
    finished = true;

    const { altura, peso, meta } = answers;
    const imc = peso / Math.pow(altura / 100, 2);
    const faixa = imc < 18.5 ? "Abaixo do peso" : imc < 25 ? "Peso normal" : imc < 30 ? "Sobrepeso" : imc < 35 ? "Obesidade grau I" : imc < 40 ? "Obesidade grau II" : "Obesidade grau III";
    const pin = Math.max(12, Math.min(88, ((imc - 15) / 30) * 100));
    const perder = peso - meta;
    const kg28 = Math.min(perder, +(peso * 0.045).toFixed(1));
    const semanas = Math.max(4, Math.ceil(perder / (peso * 0.0105)));
    const longe = semanas > 40;
    const dataMeta = new Date(Date.now() + semanas * 7 * 864e5).toLocaleDateString("pt-BR", longe ? { day: "numeric", month: "long", year: "numeric" } : { day: "numeric", month: "long" });
    const pf = perfil();
    const mods = [...computeMods()];
    const sonhoStep = STEPS.find(s => s.id === "sonho");
    const sonhoOpt = sonhoStep && sonhoStep.options.find(o => o.label === (answers.sonho || [])[0]);
    const quem = nome ? esc(nome) : "você";
    const Quem = nome ? esc(nome) : "Você";

    $("#resultado").innerHTML = `
      <div class="res-head">
        <h1>${nome ? esc(nome) + ", seu" : "Seu"} plano para emagrecer está pronto</h1>
      </div>

      <div class="perfil">
        <span class="tag">Seu perfil</span>
        <h2>${pf.nome}</h2>
        <p>${pf.desc}</p>
      </div>

      <a class="btn btn-buy res-cta" href="#" data-vendas>Ver meu plano completo<small>Começa com um vídeo curto</small></a>

      <div class="block">
        <h3>Seu IMC: ${imc.toFixed(1).replace(".", ",")}, ${faixa[0].toLowerCase() + faixa.slice(1)}</h3>
        <div class="imc-bar"><div class="imc-pin" style="left:${pin}%">${Quem.length > 12 ? "Você" : Quem}</div></div>
        <div class="imc-legend"><span>Abaixo</span><span>Normal</span><span>Sobrepeso</span><span>Obesidade</span></div>
      </div>

      <div class="block">
        <h3>Quanto você pode perder seguindo o plano</h3>
        <div class="proj-stats">
          <div><strong>-${String(kg28).replace(".", ",")} kg</strong><span>nos primeiros 28 dias*</span></div>
          <div><strong>${meta} kg</strong><span>previsto para ${dataMeta}</span></div>
        </div>
        ${chart(peso, meta, semanas)}
      </div>

      ${sonhoOpt ? `<div class="dream"><p>Em ${dataMeta}, ${quem} pode ${sonhoOpt.frase}.</p><small>É para isso que cada dia do seu plano foi pensado.</small></div>` : ""}

      <div class="block">
        <h3>O que vai mudar no seu corpo</h3>
        <ul class="points">${pontos().map(t => `<li>${t}</li>`).join("")}</ul>
      </div>

      <div class="block">
        <h3>Seu plano tem ${mods.length} módulos</h3>
        <ul class="teaser">${mods.map(m => `<li class="${MOD[m].fixo ? "" : "yours"}">${MOD[m].nome}</li>`).join("")}</ul>
        <p>Na próxima página você vê como funciona cada etapa, o seu calendário dos 28 dias e como liberar o seu acesso.</p>
      </div>

      <a class="btn btn-buy" href="#" data-vendas>Ver meu plano completo<small>Começa com um vídeo curto</small></a>

      <p class="disclaimer">*Projeção estimada a partir dos dados informados. Resultados variam de pessoa para pessoa e dependem de seguir cada etapa. Este conteúdo não substitui acompanhamento médico ou nutricional.</p>`;

    show("resultado");
    salvar();
    document.querySelectorAll("[data-vendas]").forEach(a => {
      a.href = vendasUrl();
      a.addEventListener("click", () => track("GoToSalesPage"));
    });
  }

  // Guarda as respostas para a página de vendas
  function salvar() {
    const dados = JSON.stringify({ nome, answers, ts: Date.now() });
    try { sessionStorage.setItem("cl28_quiz", dados); } catch (e) {}
    try { localStorage.setItem("cl28_quiz", dados); } catch (e) {}
  }
  function vendasUrl() {
    const url = new URL(C.vendasUrl || "vendas.html", location.href);
    new URLSearchParams(location.search).forEach((v, k) => url.searchParams.set(k, v));
    return url.toString();
  }

  function chart(peso, meta, semanas) {
    const W = 320, H = 160, px = 28, pts = 30;
    const ys = [...Array(pts)].map((_, i) => peso - (peso - meta) * (1 - Math.pow(1 - i / (pts - 1), 1.7)));
    const min = meta - 3, max = peso + 3;
    const x = i => px + (i * (W - px * 2)) / (pts - 1);
    const y = v => 22 + ((max - v) / (max - min)) * (H - 52);
    const d = ys.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
    const area = `${d} L${x(pts - 1)},${H - 26} L${x(0)},${H - 26} Z`;
    return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="De ${peso} kg hoje para ${meta} kg em ${semanas} semanas">
      <defs><linearGradient id="lg" x1="0" x2="1"><stop offset="0" stop-color="#C9365B"/><stop offset=".55" stop-color="#A0285F"/><stop offset="1" stop-color="#2F9A72"/></linearGradient>
      <linearGradient id="ag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A0285F" stop-opacity=".16"/><stop offset="1" stop-color="#A0285F" stop-opacity="0"/></linearGradient></defs>
      <path d="${area}" fill="url(#ag)" class="end"/>
      <line x1="${px}" x2="${W - px}" y1="${H - 26}" y2="${H - 26}" stroke="#E7E2EC"/>
      <path class="line" d="${d}" fill="none" stroke="url(#lg)" stroke-width="5" stroke-linecap="round"/>
      <circle cx="${x(0)}" cy="${y(ys[0])}" r="6" fill="#C9365B"/>
      <text x="${x(0) - 4}" y="${y(ys[0]) - 12}" font-size="13" font-weight="700" fill="#1E1424">${peso} kg</text>
      <g class="end"><circle cx="${x(pts - 1)}" cy="${y(ys[pts - 1])}" r="8" fill="#2F9A72" stroke="#fff" stroke-width="3"/>
      <text x="${x(pts - 1)}" y="${y(ys[pts - 1]) - 14}" font-size="13" font-weight="700" fill="#2F9A72" text-anchor="end">${meta} kg</text></g>
      <text x="${px}" y="${H - 8}" font-size="11" fill="#6E6475">Hoje</text>
      <text x="${W - px}" y="${H - 8}" font-size="11" fill="#6E6475" text-anchor="end">${semanas} semanas</text>
    </svg>`;
  }

  function sendLead() {
    if (!C.webhookLead) return;
    fetch(C.webhookLead, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nome, ...answers, utm: Object.fromEntries(new URLSearchParams(location.search)), ts: new Date().toISOString() }),
      keepalive: true,
    }).catch(() => {});
  }
})();
