// ============================================================
//  PLAYER PRÓPRIO DE VSL (substitui o Vturb)
//  Para vídeo MP4 hospedado por você (Bunny, Cloudflare R2, etc.)
//  - autoplay sem som com aviso "toque para ouvir"
//  - barra de progresso rápida no começo, sem tempo total
//  - sem botão de pular; tocar só pausa e continua
//  - continuar de onde parou
//  - avisa a página no segundo exato (para abrir a oferta)
// ============================================================
window.VSLPlayer = (() => {
  const CHAVE = "cl28_vsl_pos";
  const ler = () => { try { return +sessionStorage.getItem(CHAVE) || 0; } catch (e) { return 0; } };
  const gravar = v => { try { sessionStorage.setItem(CHAVE, String(Math.floor(v))); } catch (e) {} };

  function montar(el, opts) {
    el.classList.add("vsl-own");
    el.innerHTML = `
      <video id="voVideo" playsinline webkit-playsinline muted preload="metadata" ${opts.poster ? `poster="${opts.poster}"` : ""}></video>
      <div class="vo-prog"><div id="voProg"></div></div>
      <button class="vo-ouvir" id="voOuvir" hidden><span class="vo-ico" aria-hidden="true"></span><b>Seu vídeo já começou</b><small>Toque para ouvir</small></button>
      <button class="vo-pausa" id="voPausa" hidden><span class="vo-play" aria-hidden="true"></span><b>Continuar assistindo</b></button>
      <div class="vo-retomar" id="voRetomar" hidden>
        <b>Você já começou a assistir</b>
        <button class="vo-btn" id="voCont">Continuar de onde parei</button>
        <button class="vo-link" id="voIni">Assistir do início</button>
      </div>
      <p class="vo-erro" id="voErro" hidden>Não foi possível carregar o vídeo. Confira a sua internet e toque para tentar de novo.</p>`;
    const v = el.querySelector("#voVideo"), prog = el.querySelector("#voProg");
    const ouvir = el.querySelector("#voOuvir"), pausa = el.querySelector("#voPausa"), retomar = el.querySelector("#voRetomar"), erro = el.querySelector("#voErro");
    v.src = opts.src;
    let comSom = false, marcos = new Set(), avisouPlay = false;

    const tentarTocar = () => v.play().catch(() => { /* navegador bloqueou: mostra o botão */ ouvir.hidden = false; });

    function ligarSom(inicio) {
      comSom = true; ouvir.hidden = true; retomar.hidden = true;
      if (typeof inicio === "number") v.currentTime = inicio;
      v.muted = false; v.volume = 1;
      tentarTocar();
      if (!avisouPlay) { avisouPlay = true; opts.onPlay && opts.onPlay(); }
    }

    // Começa: sem som, rodando, com o aviso por cima (igual ao Vturb)
    const salvo = ler();
    v.addEventListener("loadedmetadata", () => {
      if (salvo > 5 && salvo < v.duration - 5) { retomar.hidden = false; return; }
      ouvir.hidden = false; tentarTocar();
    }, { once: true });

    ouvir.addEventListener("click", () => ligarSom(0));
    el.querySelector("#voCont").addEventListener("click", () => ligarSom(salvo));
    el.querySelector("#voIni").addEventListener("click", () => ligarSom(0));

    // Tocar no vídeo: pausa e continua (sem pular)
    v.addEventListener("click", () => {
      if (!comSom) return ligarSom(0);
      if (v.paused) { pausa.hidden = true; tentarTocar(); } else { v.pause(); pausa.hidden = false; }
    });
    pausa.addEventListener("click", () => { pausa.hidden = true; tentarTocar(); });

    // Progresso, posição salva, marcos e aviso de tempo
    v.addEventListener("timeupdate", () => {
      const d = v.duration || 1, t = v.currentTime;
      prog.style.width = (100 * (1 - Math.pow(1 - Math.min(1, t / d), 2.2))) + "%";
      if (!comSom) return;
      gravar(t);
      opts.onTime && opts.onTime(t);
      [25, 50, 75].forEach(p => { if (t / d >= p / 100 && !marcos.has(p)) { marcos.add(p); opts.onMarco && opts.onMarco(p); } });
    });
    v.addEventListener("ended", () => {
      if (!comSom) { v.currentTime = 0; tentarTocar(); return; }   // sem som, fica em loop chamando atenção
      gravar(0); opts.onEnd && opts.onEnd();
      pausa.hidden = false; pausa.querySelector("b").textContent = "Assistir de novo";
    });
    v.addEventListener("error", () => { erro.hidden = false; opts.onError && opts.onError(); });
    erro.addEventListener("click", () => { erro.hidden = true; v.load(); tentarTocar(); });
    document.addEventListener("visibilitychange", () => { if (document.hidden && comSom && !v.paused) { v.pause(); pausa.hidden = false; } });
    return { video: v };
  }
  return { montar };
})();
