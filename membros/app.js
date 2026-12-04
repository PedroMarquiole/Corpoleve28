(() => {
  const C = window.MEMBROS_CONFIG, EX = window.EXERCICIOS, TR = window.TREINOS, MODS = window.MODULOS_TREINO;
  const REC = Object.fromEntries(window.RECEITAS.map(r => [r.id, r]));
  const $ = (s, el = document) => el.querySelector(s);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const view = $("#view");
  const DIA_MS = 864e5;
  const TIPOS = { cafe: "Café da manhã", almoco: "Almoço", lanche: "Lanche", jantar: "Jantar", doce: "Doces leves" };

  // ---------- Armazenamento (fica no aparelho da cliente) ----------
  const mem = {};
  const store = {
    get(k, d) { try { const v = localStorage.getItem("cl28m_" + k); return v == null ? (k in mem ? mem[k] : d) : JSON.parse(v); } catch (e) { return k in mem ? mem[k] : d; } },
    set(k, v) { mem[k] = v; try { localStorage.setItem("cl28m_" + k, JSON.stringify(v)); } catch (e) {} },
  };

  // ---------- Acesso só pelo link ----------
  const codigos = (C.codigosAcesso || []).map(c => String(c).trim().toLowerCase()).filter(Boolean);
  const params = new URLSearchParams(location.search);
  const doLink = (params.get("acesso") || "").trim().toLowerCase();
  if (doLink && codigos.includes(doLink)) {
    store.set("acesso", doLink);
    params.delete("acesso");
    const resto = params.toString();
    try { history.replaceState(null, "", location.pathname + (resto ? "?" + resto : "") + location.hash); } catch (e) {}
  }
  const liberado = () => codigos.includes(store.get("acesso", ""));

  function bloqueado() {
    $("#top").hidden = true; $("#tabs").hidden = true;
    view.innerHTML = `<section class="lock">
      <div class="lock-card">
        <div class="lock-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg></div>
        <h1>Área exclusiva para alunas</h1>
        <p>Para entrar, use o link de acesso que chegou no seu e-mail depois da compra.</p>
        ${C.suporte ? `<p class="small">Não encontrou o e-mail? Fale com o suporte: <b>${esc(C.suporte)}</b></p>` : `<p class="small">Confira também a caixa de spam e a aba Promoções.</p>`}
      </div>
    </section>`;
  }

  // ---------- Estado da aluna ----------
  const hojeISO = () => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()).toISOString().slice(0, 10); };
  const perfil = () => store.get("perfil", null);
  const feitos = () => store.get("feitos", {});
  function diaAtual() {
    const p = perfil(); if (!p) return 1;
    const [a, m, d] = p.inicio.split("-").map(Number);
    const ini = new Date(a, m - 1, d), hoje = new Date();
    const h0 = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate());
    return Math.max(1, Math.round((h0 - ini) / DIA_MS) + 1);
  }
  const fase = n => window.FASES[Math.min(3, Math.floor((Math.min(n, 28) - 1) / 7))];
  const dataDoDia = n => {
    const p = perfil(); if (!p) return "";
    const [a, m, d] = p.inicio.split("-").map(Number);
    const t = new Date(a, m - 1, d + n - 1).toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "numeric" });
    return t.charAt(0).toUpperCase() + t.slice(1);
  };

  // Itens do dia N: refeições, treino, módulo extra e hábito
  function itensDoDia(n) {
    const c = window.CARDAPIO_SEMANA[(n - 1) % 7], t = window.TREINO_SEMANA[(n - 1) % 7];
    const itens = ["cafe", "almoco", "lanche", "jantar"].map(k => ({ k, rotulo: TIPOS[k], texto: REC[c[k]].nome, link: `#/receita/${c[k]}` }));
    const tr = TR[t.treino];
    itens.push({ k: "treino", rotulo: "Treino", texto: `${tr.nome} (${tr.min} min)`, link: `#/treino/${t.treino}?dia=${n}` });
    if (t.extra) { const m = MODS.find(x => x.id === t.extra); itens.push({ k: "extra", rotulo: "Módulo do dia", texto: `${m.nome} (${m.min} min)`, link: `#/treino/${m.id}?dia=${n}&item=extra` }); }
    itens.push({ k: "habito", rotulo: "Hábito do dia", texto: window.HABITOS[(n - 1) % 28] });
    return itens;
  }
  const marcado = (n, k) => !!(feitos()[n] || {})[k];
  function marcar(n, k, v) { const f = feitos(); f[n] = f[n] || {}; f[n][k] = v; store.set("feitos", f); }
  const diaCompleto = n => itensDoDia(n).every(i => marcado(n, i.k));
  const diasCompletos = () => Array.from({ length: 28 }, (_, i) => i + 1).filter(diaCompleto).length;

  // ---------- Roteamento ----------
  const TABS = { hoje: 1, plano: 1, treinos: 1, cardapio: 1, progresso: 1 };
  function rota() {
    if (!liberado()) return bloqueado();
    if (!perfil()) return boasVindas();
    $("#top").hidden = false; $("#tabs").hidden = false;
    const h = location.hash.replace(/^#\/?/, "") || "hoje";
    const [caminho, qs] = h.split("?");
    const [nome, arg] = caminho.split("/");
    const q = new URLSearchParams(qs || "");
    const raiz = TABS[nome];
    $("#back").hidden = !!raiz;
    document.querySelectorAll(".tabs a").forEach(a => a.classList.toggle("on", a.dataset.tab === (raiz ? nome : { dia: "plano", treino: "treinos", receita: "cardapio", sos: "cardapio", compras: "cardapio" }[nome])));
    const telas = { hoje: telaHoje, plano: telaPlano, dia: () => telaDia(+arg), treinos: telaTreinos, treino: () => telaTreino(arg, q), cardapio: telaCardapio, receita: () => telaReceita(arg), sos: telaSOS, compras: telaCompras, progresso: telaProgresso };
    (telas[nome] || telaHoje)();
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", rota);
  $("#back").addEventListener("click", () => { if (history.length > 1) history.back(); else location.hash = "#/hoje"; });

  // ---------- Boas-vindas (primeiro acesso) ----------
  function boasVindas() {
    $("#top").hidden = true; $("#tabs").hidden = true;
    view.innerHTML = `<section class="welcome">
      <div class="hero">
        <p class="tag">Bem-vinda ao</p>
        <h1>${esc(C.produto)}</h1>
        <p>Nos próximos 28 dias, você vai ter o cardápio, o treino e um hábito novo para cada dia. Tudo em casa, sem passar fome.</p>
      </div>
      <div class="card">
        <label for="nome" class="lbl">Como você gosta de ser chamada?</label>
        <input id="nome" class="input" maxlength="20" autocomplete="given-name" placeholder="Seu primeiro nome" />
        <label class="check-line"><input type="checkbox" id="ciente" /> <span>Entendi que este programa não substitui acompanhamento médico. Se eu tiver alguma condição de saúde, estiver grávida ou amamentando, vou falar com meu médico antes de começar.</span></label>
        <button class="btn" id="comecar" disabled>Começar meu dia 1 hoje</button>
      </div>
    </section>`;
    const btn = $("#comecar"), ck = $("#ciente");
    ck.addEventListener("change", () => btn.disabled = !ck.checked);
    btn.addEventListener("click", () => {
      const nome = $("#nome").value.trim().split(/\s+/)[0].slice(0, 20);
      store.set("perfil", { nome: nome ? nome[0].toUpperCase() + nome.slice(1) : "", inicio: hojeISO() });
      location.hash = "#/hoje"; rota();
    });
  }

  // ---------- Componentes ----------
  function anel(pct, rotulo, sub) {
    const R = 44, CIRC = 2 * Math.PI * R;
    return `<svg class="ring" viewBox="0 0 110 110" role="img" aria-label="${esc(rotulo)} ${esc(sub)}">
      <circle cx="55" cy="55" r="${R}" class="ring-bg"/><circle cx="55" cy="55" r="${R}" class="ring-fg" stroke-dasharray="${CIRC}" stroke-dashoffset="${CIRC * (1 - pct)}" transform="rotate(-90 55 55)"/>
      <text x="55" y="56" text-anchor="middle" class="ring-n">${esc(rotulo)}</text><text x="55" y="74" text-anchor="middle" class="ring-s">${esc(sub)}</text></svg>`;
  }
  function checklist(n) {
    const itens = itensDoDia(n);
    return `<ul class="checks" data-dia="${n}">${itens.map(i => `
      <li class="${marcado(n, i.k) ? "done" : ""}">
        <button class="ck" data-k="${i.k}" aria-pressed="${marcado(n, i.k)}" aria-label="Marcar ${esc(i.rotulo)} como feito"></button>
        <div class="ck-body"><span class="ck-rot">${esc(i.rotulo)}</span>
          ${i.link ? `<a href="${i.link}" class="ck-txt">${esc(i.texto)}</a>` : `<span class="ck-txt">${esc(i.texto)}</span>`}</div>
      </li>`).join("")}</ul>`;
  }
  function ligarChecklist(onChange) {
    view.querySelectorAll(".checks").forEach(ul => {
      const n = +ul.dataset.dia;
      ul.querySelectorAll(".ck").forEach(b => b.addEventListener("click", () => {
        const v = !marcado(n, b.dataset.k);
        marcar(n, b.dataset.k, v);
        b.setAttribute("aria-pressed", v); b.closest("li").classList.toggle("done", v);
        if (v && diaCompleto(n)) toast("Dia " + n + " concluído. Orgulho de você!");
        onChange && onChange();
      }));
    });
  }
  let toastT;
  function toast(msg) {
    let t = $("#toast"); if (!t) { t = document.createElement("div"); t.id = "toast"; t.className = "toast"; t.setAttribute("role", "status"); document.body.append(t); }
    t.textContent = msg; t.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 2600);
  }

  // ---------- Hoje ----------
  function telaHoje() {
    const p = perfil(), n = diaAtual(), f = fase(n), feitosN = diasCompletos();
    if (n > 28) {
      view.innerHTML = `<section class="page">
        <div class="hero"><p class="tag">Parabéns${p.nome ? ", " + esc(p.nome) : ""}</p><h1>Você chegou ao fim dos 28 dias</h1><p>Você concluiu ${feitosN} de 28 dias. Registre o seu peso em Progresso e compare com o primeiro dia.</p></div>
        <div class="card"><h2>E agora?</h2><p class="muted">Continue com a fase Manutenção: o cardápio e os treinos da semana 4 seguem funcionando. Se quiser, recomece o plano do dia 1.</p>
        <a class="btn" href="#/dia/22">Continuar na Manutenção</a><button class="btn ghost" id="recomecar">Recomeçar do dia 1</button></div></section>`;
      $("#recomecar").addEventListener("click", () => { store.set("perfil", { ...p, inicio: hojeISO() }); store.set("feitos", {}); rota(); });
      return;
    }
    view.innerHTML = `<section class="page">
      <div class="hero hero-today">
        <div><p class="tag">Semana ${Math.ceil(n / 7)}, fase ${f.nome}</p>
          <h1>${p.nome ? "Oi, " + esc(p.nome) + "!" : "Oi!"} Hoje é o seu dia ${n}</h1>
          <p class="sub-hero">${esc(dataDoDia(n))}</p></div>
        <div class="ring-wrap">${anel(feitosN / 28, `${feitosN}/28`, "dias feitos")}</div>
      </div>
      <div class="card">
        <div class="card-head"><h2>Seu dia ${n}</h2><span class="pill" id="pctDia"></span></div>
        ${checklist(n)}
      </div>
      <div class="grid2">
        <a class="tile sos" href="#/sos"><b>SOS Fome Emocional</b><span>Bateu a vontade de doce? Toque aqui.</span></a>
        <a class="tile" href="#/progresso"><b>Registrar peso</b><span>Veja quanto você já perdeu.</span></a>
      </div>
      ${grupoCard()}
      <p class="foot-note">Este programa não substitui acompanhamento médico ou nutricional.</p>
    </section>`;
    const atualizaPct = () => { const it = itensDoDia(n); $("#pctDia").textContent = `${it.filter(i => marcado(n, i.k)).length} de ${it.length}`; };
    atualizaPct();
    ligarChecklist(() => { atualizaPct(); const r = view.querySelector(".ring-wrap"); r.innerHTML = anel(diasCompletos() / 28, `${diasCompletos()}/28`, "dias feitos"); });
  }
  function grupoCard() {
    return `<div class="card group"><div><h2>Grupo das alunas</h2><p class="muted">Tire dúvidas e siga junto com outras mulheres no mesmo caminho.</p></div>
      ${C.grupoUrl ? `<a class="btn" href="${esc(C.grupoUrl)}" target="_blank" rel="noopener">Entrar no grupo</a>` : `<span class="pill soft">Em breve</span>`}</div>`;
  }

  // ---------- Plano ----------
  function telaPlano() {
    const n = diaAtual();
    view.innerHTML = `<section class="page">
      <h1 class="title">Plano de 28 dias</h1>
      <p class="muted lead">Toque em um dia para ver o cardápio, o treino e o hábito.</p>
      ${window.FASES.map((f, w) => `<div class="card phase">
        <div class="phase-head"><span class="wk">Semana ${w + 1}</span><h2>${f.nome}</h2></div>
        <p class="muted">${f.resumo}</p>
        <div class="days">${Array.from({ length: 7 }, (_, d) => { const dn = w * 7 + d + 1; const st = diaCompleto(dn) ? "done" : dn === n ? "today" : dn < n ? "past" : ""; return `<a class="day ${st}" href="#/dia/${dn}" aria-label="Dia ${dn}${st === "done" ? ", concluído" : st === "today" ? ", hoje" : ""}">${dn}</a>`; }).join("")}</div>
      </div>`).join("")}
    </section>`;
  }
  function telaDia(n) {
    if (!(n >= 1 && n <= 28)) { location.hash = "#/plano"; return; }
    const f = fase(n), t = window.TREINO_SEMANA[(n - 1) % 7];
    view.innerHTML = `<section class="page">
      <p class="tag dark">Semana ${Math.ceil(n / 7)}, fase ${f.nome}</p>
      <h1 class="title">Dia ${n}${n === diaAtual() ? " (hoje)" : ""}</h1>
      <p class="muted lead">${esc(dataDoDia(n))}</p>
      <div class="card">${checklist(n)}</div>
      <div class="pager">${n > 1 ? `<a class="btn ghost" href="#/dia/${n - 1}">Dia ${n - 1}</a>` : "<span></span>"}${n < 28 ? `<a class="btn ghost" href="#/dia/${n + 1}">Dia ${n + 1}</a>` : ""}</div>
    </section>`;
    ligarChecklist();
  }

  // ---------- Treinos ----------
  function telaTreinos() {
    const base = ["A", "B", "C", "descanso"];
    view.innerHTML = `<section class="page">
      <h1 class="title">Treinos</h1>
      <p class="muted lead">Todos em casa, sem equipamento e sem impacto. Use roupa confortável e tenha água por perto.</p>
      <h2 class="sec">Treinos do plano</h2>
      <div class="list">${base.map(id => `<a class="row" href="#/treino/${id}"><div><b>${TR[id].nome}</b><span>${TR[id].min} minutos</span></div><i aria-hidden="true">›</i></a>`).join("")}</div>
      <h2 class="sec">Módulos</h2>
      <div class="list">${MODS.map(m => `<a class="row" href="#/treino/${m.id}"><div><b>${m.nome}</b><span>${m.desc}</span></div><i aria-hidden="true">›</i></a>`).join("")}</div>
    </section>`;
  }
  function treinoPorId(id) {
    if (TR[id]) return { id, ...TR[id] };
    const m = MODS.find(x => x.id === id); return m ? { ...m } : null;
  }
  function voltasDe(t, dia) {
    if (!t.voltas) return 0;
    const extra = ["A", "B", "C"].includes(t.id) && dia ? fase(dia).voltasExtra : 0;
    return t.voltas + extra;
  }
  function doseTxt(d) { return d.t ? (d.t >= 60 ? `${Math.round(d.t / 60)} min` : `${d.t} s`) : `${d.r} repetições`; }
  function telaTreino(id, q) {
    const t = treinoPorId(id); if (!t) { location.hash = "#/treinos"; return; }
    const dia = +q.get("dia") || 0, item = q.get("item") || "treino";
    const voltas = voltasDe(t, dia);
    const feito = dia && marcado(dia, item);
    view.innerHTML = `<section class="page">
      ${dia ? `<p class="tag dark">Dia ${dia}</p>` : ""}
      <h1 class="title">${esc(t.nome)}</h1>
      <p class="muted lead">${t.livre ? esc(t.livre) : `${voltas} ${voltas > 1 ? "voltas" : "volta"} no circuito, cerca de ${t.min} minutos. Descanso de 20 segundos entre os exercícios.`}</p>
      ${t.nota ? `<div class="note">${esc(t.nota)}</div>` : ""}
      ${t.lista ? `<div class="card"><h2>Exercícios</h2><ol class="exs">${t.lista.map(e => `<li><details><summary><b>${esc(EX[e].nome)}</b><span>${doseTxt(EX[e].dose)}</span></summary>
        <ol class="steps">${EX[e].como.map(s => `<li>${esc(s)}</li>`).join("")}</ol><p class="tip">${esc(EX[e].cuidado)}</p></details></li>`).join("")}</ol></div>
        <button class="btn big" id="iniciar">Começar treino</button>` : ""}
      ${dia ? `<button class="btn ${t.lista ? "ghost" : "big"}" id="marcarFeito">${feito ? "Feito ✓ (toque para desmarcar)" : "Marcar como feito"}</button>` : ""}
    </section>`;
    const mf = $("#marcarFeito");
    mf && mf.addEventListener("click", () => { const v = !marcado(dia, item); marcar(dia, item, v); mf.textContent = v ? "Feito ✓ (toque para desmarcar)" : "Marcar como feito"; if (v) toast("Treino marcado no dia " + dia + "."); });
    const ini = $("#iniciar");
    ini && ini.addEventListener("click", () => player(t, voltas, () => { if (dia) { marcar(dia, item, true); if (mf) mf.textContent = "Feito ✓ (toque para desmarcar)"; } }));
  }

  // ---------- Player de treino ----------
  function player(t, voltas, aoConcluir) {
    const seq = [];
    for (let v = 1; v <= voltas; v++) t.lista.forEach((e, i) => seq.push({ e, v, i }));
    const el = $("#player");
    let i = 0, fase = "ex", resta = 0, tick = null, pausado = false, lock = null;
    try { navigator.wakeLock && navigator.wakeLock.request("screen").then(l => lock = l).catch(() => {}); } catch (e) {}
    const parar = () => { clearInterval(tick); tick = null; };
    const fechar = () => { parar(); el.hidden = true; el.innerHTML = ""; document.body.classList.remove("no-scroll"); try { lock && lock.release(); } catch (e) {} };
    const vibra = () => { try { navigator.vibrate && navigator.vibrate(150); } catch (e) {} };
    function contar(seg, fim) {
      parar(); resta = seg; desenhar();
      tick = setInterval(() => { if (pausado) return; resta--; if (resta <= 0) { parar(); vibra(); fim(); } else atualizaTempo(); }, 1000);
    }
    function atualizaTempo() { const tm = $("#pTempo", el); if (tm) tm.textContent = fmt(resta); const bar = $("#pBar", el); if (bar && bar.dataset.total) bar.style.width = (100 * (1 - resta / +bar.dataset.total)) + "%"; }
    const fmt = s => s >= 60 ? `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}` : `${s}`;
    function proximo() { i++; if (i >= seq.length) return concluir(); fase = "descanso"; contar(20, () => { fase = "ex"; iniciarEx(); }); }
    function iniciarEx() { const ex = EX[seq[i].e]; fase = "ex"; if (ex.dose.t) contar(ex.dose.t, proximo); else { parar(); desenhar(); } }
    function concluir() { parar(); vibra(); aoConcluir && aoConcluir();
      el.innerHTML = `<div class="p-wrap p-end"><div class="p-badge" aria-hidden="true">✓</div><h2>Treino concluído!</h2><p>Você fez ${seq.length} exercícios. Beba água e respire fundo.</p><button class="btn big" id="pFim">Voltar</button></div>`;
      $("#pFim", el).addEventListener("click", fechar); }
    function desenhar() {
      const s = seq[i], ex = EX[s.e], prox = seq[i + 1] ? EX[seq[i + 1].e].nome : null;
      const desc = fase === "descanso";
      const total = desc ? 20 : ex.dose.t || 0;
      el.innerHTML = `<div class="p-wrap">
        <div class="p-top"><span>${desc ? "Descanso" : `Exercício ${t.lista.indexOf(s.e) + 1} de ${t.lista.length}${voltas > 1 ? `, volta ${s.v} de ${voltas}` : ""}`}</span><button class="p-x" id="pSair" aria-label="Sair do treino">✕</button></div>
        <div class="p-prog"><div style="width:${(100 * i) / seq.length}%"></div></div>
        ${desc ? `<p class="p-lbl">A seguir</p><h2>${esc(ex.nome)}</h2>` : `<h2>${esc(ex.nome)}</h2>`}
        <div class="p-big ${desc ? "rest" : ""}">${total ? `<span id="pTempo">${fmt(resta)}</span><small>${total >= 60 && !desc ? "" : "segundos"}</small>` : `<span>${ex.dose.r}</span><small>repetições</small>`}</div>
        ${total ? `<div class="p-bar"><div id="pBar" data-total="${total}" style="width:${100 * (1 - resta / total)}%"></div></div>` : ""}
        ${desc ? "" : `<ol class="p-steps">${ex.como.map(c => `<li>${esc(c)}</li>`).join("")}</ol><p class="p-tip">${esc(ex.cuidado)}</p>`}
        <div class="p-actions">
          ${total ? `<button class="btn ghost" id="pPausa">${pausado ? "Continuar" : "Pausar"}</button><button class="btn" id="pPular">${desc ? "Pular descanso" : "Pular"}</button>`
                  : `<button class="btn big" id="pFeito">Feito</button>`}
        </div>
        ${!desc && prox ? `<p class="p-next">Depois: ${esc(prox)}</p>` : ""}
      </div>`;
      $("#pSair", el).addEventListener("click", () => { if (confirmarSaida()) fechar(); });
      const pp = $("#pPausa", el); pp && pp.addEventListener("click", () => { pausado = !pausado; pp.textContent = pausado ? "Continuar" : "Pausar"; });
      const pj = $("#pPular", el); pj && pj.addEventListener("click", () => { parar(); pausado = false; if (fase === "descanso") iniciarEx(); else proximo(); });
      const pf = $("#pFeito", el); pf && pf.addEventListener("click", proximo);
    }
    let avisoSaida = false;
    function confirmarSaida() {
      if (avisoSaida) return true;
      avisoSaida = true; const b = $("#pSair", el); if (b) { b.textContent = "Sair?"; b.classList.add("warn"); }
      setTimeout(() => { avisoSaida = false; const b2 = $("#pSair", el); if (b2) { b2.textContent = "✕"; b2.classList.remove("warn"); } }, 2500);
      return false;
    }
    el.hidden = false; document.body.classList.add("no-scroll");
    iniciarEx();
  }

  // ---------- Cardápio ----------
  function telaCardapio() {
    const filtro = store.get("filtroCardapio", "todos");
    view.innerHTML = `<section class="page">
      <h1 class="title">Cardápio Emagrecedor</h1>
      <p class="muted lead">Comida de verdade, de mercado, sem passar fome. Siga o cardápio do dia ou troque por qualquer receita do mesmo tipo.</p>
      <div class="card"><h2>Como montar o seu prato</h2>
        <ul class="plate">${window.PRATO.map(p => `<li><b>${p.parte}: ${p.item}</b><span>${p.ex}</span></li>`).join("")}</ul></div>
      <div class="grid2"><a class="tile" href="#/compras"><b>Lista de compras</b><span>Tudo o que você precisa na semana.</span></a>
        <a class="tile sos" href="#/sos"><b>SOS Fome Emocional</b><span>Doces leves e o que fazer na hora da vontade.</span></a></div>
      <h2 class="sec">Receitas</h2>
      <div class="chips" role="group" aria-label="Filtrar receitas">${["todos", ...Object.keys(TIPOS)].map(k => `<button class="chip ${filtro === k ? "on" : ""}" data-f="${k}" aria-pressed="${filtro === k}">${k === "todos" ? "Todas" : TIPOS[k]}</button>`).join("")}</div>
      <div class="list" id="receitas"></div>
    </section>`;
    const lista = f => { $("#receitas").innerHTML = window.RECEITAS.filter(r => f === "todos" || r.tipo === f).map(r => `<a class="row" href="#/receita/${r.id}"><div><b>${esc(r.nome)}</b><span>${TIPOS[r.tipo]}, ${r.tempo} min</span></div><i aria-hidden="true">›</i></a>`).join(""); };
    lista(filtro);
    view.querySelectorAll(".chip").forEach(c => c.addEventListener("click", () => {
      store.set("filtroCardapio", c.dataset.f);
      view.querySelectorAll(".chip").forEach(x => { x.classList.toggle("on", x === c); x.setAttribute("aria-pressed", x === c); });
      lista(c.dataset.f);
    }));
  }
  function telaReceita(id) {
    const r = REC[id]; if (!r) { location.hash = "#/cardapio"; return; }
    view.innerHTML = `<section class="page">
      <p class="tag dark">${TIPOS[r.tipo]}, ${r.tempo} min</p>
      <h1 class="title">${esc(r.nome)}</h1>
      <div class="card"><h2>Ingredientes</h2><ul class="ing">${r.ing.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>
      <div class="card"><h2>Modo de preparo</h2><ol class="steps big">${r.prep.map(x => `<li>${esc(x)}</li>`).join("")}</ol></div>
    </section>`;
  }
  function telaCompras() {
    const marc = store.get("compras", {});
    view.innerHTML = `<section class="page">
      <h1 class="title">Lista de compras</h1>
      <p class="muted lead">Para uma semana do cardápio. Toque nos itens conforme for colocando no carrinho.</p>
      ${Object.entries(window.LISTA_COMPRAS).map(([sec, itens]) => `<div class="card"><h2>${sec}</h2><ul class="shop">${itens.map(it => `<li><button class="shop-it ${marc[it] ? "done" : ""}" aria-pressed="${!!marc[it]}" data-it="${esc(it)}">${esc(it)}</button></li>`).join("")}</ul></div>`).join("")}
      <button class="btn ghost" id="limpar">Desmarcar todos</button>
    </section>`;
    view.querySelectorAll(".shop-it").forEach(b => b.addEventListener("click", () => {
      const m = store.get("compras", {}); const k = b.dataset.it; m[k] = !m[k]; store.set("compras", m);
      b.classList.toggle("done", m[k]); b.setAttribute("aria-pressed", m[k]);
    }));
    $("#limpar").addEventListener("click", () => { store.set("compras", {}); telaCompras(); });
  }
  function telaSOS() {
    view.innerHTML = `<section class="page">
      <h1 class="title">SOS Fome Emocional</h1>
      <p class="muted lead">Bateu a vontade de doce ou de comer sem fome? Siga estes passos antes de decidir.</p>
      <ol class="sos-steps">${window.SOS.passos.map(s => `<li><b>${esc(s.t)}</b><span>${esc(s.d)}</span></li>`).join("")}</ol>
      <button class="btn big" id="sosTimer">Começar os 10 minutos</button>
      <h2 class="sec">Doces leves</h2>
      <div class="list">${window.RECEITAS.filter(r => r.tipo === "doce").map(r => `<a class="row" href="#/receita/${r.id}"><div><b>${esc(r.nome)}</b><span>${r.tempo} min</span></div><i aria-hidden="true">›</i></a>`).join("")}</div>
    </section>`;
    const b = $("#sosTimer"); let iv = null;
    b.addEventListener("click", () => {
      if (iv) { clearInterval(iv); iv = null; b.textContent = "Começar os 10 minutos"; return; }
      let s = 600; const upd = () => b.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")} (toque para parar)`;
      upd(); iv = setInterval(() => { s--; if (s <= 0 || !document.body.contains(b)) { clearInterval(iv); iv = null; if (document.body.contains(b)) b.textContent = "Pronto. Como está a vontade agora?"; return; } upd(); }, 1000);
    });
  }

  // ---------- Progresso ----------
  function telaProgresso() {
    const pesos = store.get("pesos", []).slice().sort((a, b) => a.data.localeCompare(b.data));
    const primeiro = pesos[0], ultimo = pesos[pesos.length - 1];
    const dif = primeiro && ultimo && pesos.length > 1 ? +(primeiro.kg - ultimo.kg).toFixed(1) : null;
    view.innerHTML = `<section class="page">
      <h1 class="title">Seu progresso</h1>
      <div class="stats">
        <div><b>${diasCompletos()}</b><span>dias concluídos</span></div>
        <div><b>${dif == null ? "--" : (dif > 0 ? "-" : dif < 0 ? "+" : "") + String(Math.abs(dif)).replace(".", ",") + " kg"}</b><span>desde o primeiro registro</span></div>
      </div>
      <div class="card">
        <h2>Registrar peso</h2>
        <form class="weigh" id="formPeso" novalidate>
          <label for="kg" class="sr">Peso em kg</label>
          <input id="kg" class="input" type="text" inputmode="decimal" autocomplete="off" maxlength="6" placeholder="Ex.: 78,5" />
          <button class="btn" type="submit">Salvar</button>
        </form>
        <p class="err" id="errPeso" hidden></p>
        <p class="muted small">Pese-se sempre no mesmo horário, de manhã, antes de comer. Uma vez por semana é o ideal.</p>
      </div>
      ${pesos.length > 1 ? `<div class="card"><h2>Evolução</h2>${grafico(pesos)}</div>` : ""}
      ${pesos.length ? `<div class="card"><h2>Registros</h2><ul class="hist">${pesos.slice().reverse().map(p => `<li><span>${new Date(p.data + "T12:00:00").toLocaleDateString("pt-BR")}</span><b>${String(p.kg).replace(".", ",")} kg</b><button class="del" data-d="${p.data}" aria-label="Apagar registro de ${new Date(p.data + "T12:00:00").toLocaleDateString("pt-BR")}">Apagar</button></li>`).join("")}</ul></div>`
        : `<p class="muted center">Registre o seu primeiro peso para acompanhar a evolução.</p>`}
      <p class="muted small center">Seus registros ficam salvos só neste aparelho.</p>
    </section>`;
    $("#formPeso").addEventListener("submit", e => {
      e.preventDefault();
      const kg = parseFloat(String($("#kg").value).replace(",", "."));
      const err = $("#errPeso");
      if (!(kg >= 30 && kg <= 300)) { err.textContent = "Digite um peso entre 30 e 300 kg."; err.hidden = false; return; }
      const lista = store.get("pesos", []).filter(p => p.data !== hojeISO());
      lista.push({ data: hojeISO(), kg: Math.round(kg * 10) / 10 });
      store.set("pesos", lista); toast("Peso salvo."); telaProgresso();
    });
    view.querySelectorAll(".del").forEach(b => b.addEventListener("click", () => {
      if (b.dataset.confirm !== "1") { b.dataset.confirm = "1"; b.textContent = "Confirmar"; b.classList.add("warn"); return; }
      store.set("pesos", store.get("pesos", []).filter(p => p.data !== b.dataset.d)); telaProgresso();
    }));
  }
  function grafico(pesos) {
    const W = 320, H = 150, px = 30, py = 20;
    const kgs = pesos.map(p => p.kg), min = Math.min(...kgs) - 1, max = Math.max(...kgs) + 1;
    const x = i => px + (i * (W - px * 2)) / Math.max(1, pesos.length - 1);
    const y = v => py + ((max - v) / (max - min)) * (H - py * 2);
    const d = pesos.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(p.kg).toFixed(1)}`).join(" ");
    return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Peso de ${kgs[0]} kg para ${kgs[kgs.length - 1]} kg">
      <path d="${d}" fill="none" stroke="#A0285F" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      ${pesos.map((p, i) => `<circle cx="${x(i)}" cy="${y(p.kg)}" r="4" fill="#fff" stroke="#A0285F" stroke-width="2"/>`).join("")}
      <text x="${x(0)}" y="${y(kgs[0]) - 9}" font-size="11" font-weight="700" fill="#1E1424" text-anchor="start">${String(kgs[0]).replace(".", ",")}</text>
      <text x="${x(pesos.length - 1)}" y="${y(kgs[kgs.length - 1]) - 9}" font-size="11" font-weight="700" fill="#2F9A72" text-anchor="end">${String(kgs[kgs.length - 1]).replace(".", ",")}</text>
    </svg>`;
  }

  rota();
})();
