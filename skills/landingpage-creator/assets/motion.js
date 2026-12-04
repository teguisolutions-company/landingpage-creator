/**
 * motion.js — o movimento de uma landing page, sem biblioteca. Não desenha nada: só liga classes e variáveis CSS (ver motion.css).
 *
 * Uso: <script src="motion.js"></script> e depois  const stop = MotionKit.init(document.body);
 * Em React/Next: chame init() dentro de um useEffect e devolva stop como limpeza.
 *
 * Atributos que ele entende:
 *   data-words            quebra o texto em palavras que sobem (título). data-words="plain" só numera (--i, --n), para a frase que se acende.
 *   data-reveal           entra quando aparece na tela (classe .in)
 *   data-progress         recebe --p (0 a 1): quanto do bloco já passou pela tela
 *   data-hero             recebe --hp (0 a 1): quanto a pessoa já saiu do topo
 *   data-count="1240.5"   conta de zero até o valor (data-prefix, data-suffix, data-decimals, data-delay, data-locale)
 *   data-horizontal       a página corre para o lado quando a janela casa com a media query do atributo
 *   data-spy="#a,#b"      põe no elemento --i e data-active (índice da seção na tela) e a classe .on no link; serve a menu e a .mk-split-visual
 *   data-leave            num link: a página some com fade antes de navegar
 *   .mk-progress          barra de progresso
 *
 * Desempenho: a cada quadro muda só uma transformação e poucas variáveis (escritas apenas quando mudam). No modo horizontal as
 * posições são medidas quando a janela muda, nunca durante a rolagem.
 */
(function () {
  const clamp = (n, a = 0, b = 1) => Math.min(b, Math.max(a, n));
  const easeOut = (t) => 1 - Math.pow(1 - t, 4);
  const setVar = (el, name, value) => { if (el && el.style.getPropertyValue(name) !== value) el.style.setProperty(name, value); };
  const DESKTOP = "(min-width: 1000px) and (min-height: 640px) and (pointer: fine)";

  // Quebra em palavras e preserva a classe de trechos destacados (ex.: <em class="destaque">sem susto</em>).
  function splitWords(el, calm) {
    if (el.dataset.split) return;
    el.dataset.split = "1";
    const plain = el.dataset.words === "plain";
    const full = el.textContent.trim().replace(/\s+/g, " ");
    const words = [];
    el.childNodes.forEach((node) => node.textContent.trim().split(/\s+/).filter(Boolean).forEach((text) => words.push({ text, cls: node.className || "" })));
    const sr = document.createElement("span");                  // o leitor de tela lê a frase inteira, não os pedaços
    sr.className = "mk-sr"; sr.textContent = full;
    el.textContent = "";
    el.appendChild(sr);
    el.style.setProperty("--n", words.length);
    words.forEach(({ text, cls }, i) => {
      const outer = document.createElement("span");
      outer.setAttribute("aria-hidden", "true");
      outer.style.setProperty("--i", i);
      const piece = plain || calm ? outer : document.createElement("span");
      piece.textContent = text;
      if (cls) piece.className = cls;
      if (piece !== outer) {
        outer.className = "mk-wm";
        piece.classList.add("mk-w"); piece.style.setProperty("--i", i);
        outer.appendChild(piece);
      }
      el.append(outer, " ");
    });
  }

  function init(root) {
    root = root || document.body;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const $$ = (s) => [...root.querySelectorAll(s)];
    const stops = [];
    const on = (target, type, fn, opts) => { target.addEventListener(type, fn, opts); stops.push(() => target.removeEventListener(type, fn, opts)); };

    $$("[data-words]").forEach((el) => splitWords(el, calm));

    // número que conta
    $$("[data-count]").forEach((el) => {
      const to = Number(el.dataset.count), dec = Number(el.dataset.decimals || 0);
      const fmt = (v) => (el.dataset.prefix || "") + v.toLocaleString(el.dataset.locale || "pt-BR", { minimumFractionDigits: dec, maximumFractionDigits: dec }) + (el.dataset.suffix || "");
      if (calm) { el.textContent = fmt(to); return; }
      let raf = 0;
      el.textContent = fmt(0);
      const t0 = performance.now() + Number(el.dataset.delay || 0);
      const tick = (now) => { const p = clamp((now - t0) / 1600); el.textContent = fmt(to * easeOut(p)); if (p < 1) raf = requestAnimationFrame(tick); };
      raf = requestAnimationFrame(tick);
      stops.push(() => cancelAnimationFrame(raf));
    });

    // sair com fade
    $$("a[data-leave]").forEach((a) => on(a, "click", (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;   // abrir em outra aba segue normal
      e.preventDefault();
      root.classList.add("mk-leaving");
      setTimeout(() => { location.href = a.href; }, calm ? 0 : 280);
    }));
    on(window, "pageshow", () => root.classList.remove("mk-leaving"));   // voltar pelo navegador pode restaurar a página apagada

    const progress = $$("[data-progress]"), hero = root.querySelector("[data-hero]"), bar = root.querySelector(".mk-progress");

    function reveal(rootMargin) {
      if (calm) return () => {};
      root.classList.add("mk-ready");                              // só agora os blocos podem ficar escondidos
      const io = new IntersectionObserver((entries) => {
        for (const e of entries) if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      }, { threshold: 0.12, rootMargin });
      $$("[data-reveal]").forEach((el) => { if (!el.classList.contains("in")) io.observe(el); });
      return () => { io.disconnect(); root.classList.remove("mk-ready"); };
    }

    function vertical() {
      let raf = 0;
      const update = () => {
        raf = 0;
        const y = scrollY, vh = innerHeight, max = Math.max(1, document.documentElement.scrollHeight - vh);
        if (bar) bar.style.transform = `scaleX(${clamp(y / max).toFixed(4)})`;
        setVar(hero, "--hp", clamp(y / (vh * 0.7)).toFixed(2));
        for (const el of progress) { const r = el.getBoundingClientRect(); setVar(el, "--p", clamp((vh * 0.9 - r.top) / (vh * 0.4 + r.height)).toFixed(3)); }
      };
      const kick = () => { if (!raf) raf = requestAnimationFrame(update); };
      update();
      const stopReveal = reveal("0px 0px -8% 0px");
      addEventListener("scroll", kick, { passive: true }); addEventListener("resize", kick);
      return () => { stopReveal(); removeEventListener("scroll", kick); removeEventListener("resize", kick); cancelAnimationFrame(raf); };
    }

    function horizontal(main, track) {
      const vw = () => document.documentElement.clientWidth;
      const leftIn = (el) => { let x = 0; for (let n = el; n && n !== track; n = n.offsetParent) x += n.offsetLeft; return x; };  // não depende de transformações
      let spots = [], cur = scrollY, raf = 0;
      const size = () => {
        root.style.setProperty("--vw", `${vw()}px`);
        main.style.height = `${track.offsetWidth - vw() + innerHeight}px`;      // 1 px rolado para baixo = 1 px andado para o lado
        spots = progress.map((el) => ({ el, left: leftIn(el), width: el.offsetWidth }));
      };
      const apply = (speed) => {
        const w = vw(), max = Math.max(1, track.offsetWidth - w);
        const skew = calm ? 0 : clamp(speed / (w * 0.5), -1, 1) * -4;            // inclina um pouco conforme a velocidade
        track.style.transform = `translate3d(${-cur.toFixed(1)}px,0,0) skewX(${skew.toFixed(2)}deg)`;
        setVar(hero, "--hp", clamp(cur / (w * 0.7)).toFixed(2));
        if (bar) bar.style.transform = `scaleX(${clamp(cur / max).toFixed(4)})`;
        root.querySelectorAll("[data-parallax]").forEach((o) => { o.style.transform = `translate3d(${(-cur * Number(o.dataset.parallax)).toFixed(1)}px,0,0)`; });
        for (const s of spots) setVar(s.el, "--p", clamp((w * 0.92 - (s.left - cur)) / (w * 0.37 + s.width)).toFixed(3));
      };
      const frame = () => {
        raf = 0;
        const target = scrollY;
        if (calm || Math.abs(target - cur) < 0.4) cur = target; else cur += (target - cur) * 0.12;   // inércia
        apply(target - cur);
        if (cur !== target) raf = requestAnimationFrame(frame);
      };
      const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };
      const resize = () => { size(); kick(); };
      // gesto para o lado no trackpad anda a página (e não deixa o navegador "voltar de página")
      const wheel = (e) => { if (e.ctrlKey || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; e.preventDefault(); scrollBy(0, e.deltaX); };
      // âncoras: no modo horizontal, a seção está à direita, não abaixo
      const jump = (e) => {
        const a = e.target.closest && e.target.closest('a[href^="#"]');
        const el = a && a.getAttribute("href").length > 1 && root.querySelector(a.getAttribute("href"));
        if (!el || !track.contains(el)) return;
        e.preventDefault();
        scrollTo({ top: leftIn(el), behavior: "instant" });
      };

      root.classList.add("mk-h");
      size(); frame();
      const stopReveal = reveal("0px -6% 0px 0px");
      addEventListener("scroll", kick, { passive: true }); addEventListener("resize", resize); addEventListener("wheel", wheel, { passive: false });
      root.addEventListener("click", jump);
      const ro = new ResizeObserver(resize); ro.observe(track);
      document.fonts && document.fonts.ready.then(resize);
      return () => {
        stopReveal(); ro.disconnect(); cancelAnimationFrame(raf);
        removeEventListener("scroll", kick); removeEventListener("resize", resize); removeEventListener("wheel", wheel); root.removeEventListener("click", jump);
        root.classList.remove("mk-h"); main.style.height = ""; track.style.transform = "";
        progress.forEach((el) => el.style.removeProperty("--p"));
      };
    }

    // menu que acompanha a seção na tela
    function spy(isH) {
      const stopsSpy = $$("[data-spy]").map((nav) => {
        const ids = nav.dataset.spy.split(",").map((s) => s.trim());
        const els = ids.map((s) => root.querySelector(s)).filter(Boolean);
        nav.dataset.active = nav.dataset.active || 0;
        const io = new IntersectionObserver((entries) => {
          for (const e of entries) if (e.isIntersecting) {
            const i = els.indexOf(e.target);
            nav.style.setProperty("--i", i);
            nav.dataset.active = i;
            nav.querySelectorAll("a").forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id));
          }
        }, { rootMargin: isH ? "0px -46% 0px -46%" : "-40% 0px -50% 0px" });        // a faixa do meio da tela
        els.forEach((el) => io.observe(el));
        return () => io.disconnect();
      });
      return () => stopsSpy.forEach((s) => s());
    }

    // escolhe vertical ou horizontal e troca se a janela mudar
    const main = root.querySelector("[data-horizontal]"), track = main && main.querySelector(".mk-track");
    const mq = matchMedia((main && main.dataset.horizontal) || DESKTOP);
    let mode = [];
    const start = () => { const isH = !!(main && track && mq.matches); mode = [isH ? horizontal(main, track) : vertical(), spy(isH)]; };
    const restart = () => { mode.forEach((s) => s()); start(); };
    start();
    on(mq, "change", restart);

    return () => { mode.forEach((s) => s()); stops.forEach((s) => s()); };
  }

  window.MotionKit = { init };
})();
