/* ============================================================
   Estudo de caso: menu, seção ativa na barra, perguntas no
   celular e o cupom que sai da impressora.
   ============================================================ */
(() => {
  /* ---------- menu no celular ---------- */
  const botaoMenu = document.getElementById("topo-menu");
  const nav = document.getElementById("topo-nav");
  if (botaoMenu && nav) {
    const fechar = () => {
      nav.classList.remove("aberta");
      botaoMenu.setAttribute("aria-expanded", "false");
      botaoMenu.setAttribute("aria-label", "Abrir as seções");
    };
    botaoMenu.addEventListener("click", () => {
      const aberta = nav.classList.toggle("aberta");
      botaoMenu.setAttribute("aria-expanded", String(aberta));
      botaoMenu.setAttribute("aria-label", aberta ? "Fechar as seções" : "Abrir as seções");
    });
    nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", fechar));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") fechar(); });
  }

  /* ---------- seção ativa ---------- */
  const links = nav ? Array.from(nav.querySelectorAll("a")) : [];
  const secoes = links.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window && secoes.length) {
    const obs = new IntersectionObserver((entradas) => {
      entradas.forEach((e) => {
        if (!e.isIntersecting) return;
        links.forEach((a) => a.toggleAttribute("aria-current", a.getAttribute("href") === "#" + e.target.id));
        links.forEach((a) => { if (a.hasAttribute("aria-current")) a.setAttribute("aria-current", "true"); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    secoes.forEach((s) => obs.observe(s));
  }

  /* ---------- perguntas no celular ----------
     Posições medidas no print do site no celular (390 px de largura). */
  const TELA = { largura: 390, altura: 844 };
  const ALVOS = window.MERCEARIA_ALVOS || {};
  const RESPOSTAS = {
    onde: "Logo abaixo da foto: rua, número e a referência (duas quadras do Calçadão). Mais embaixo vêm o mapa e o botão do Google Maps.",
    horas: "O selo diz na hora se a loja está aberta e quando fecha, pelo relógio do celular. Na tabela, o dia de hoje fica marcado.",
    fala: "WhatsApp com mensagem pronta e telefone fixo: um toque e a conversa começa.",
    promo: "As promoções da semana, com foto, origem, preço de antes e de agora. O catálogo completo tem busca e filtro.",
  };
  const abas = Array.from(document.querySelectorAll(".perguntas [role=tab]"));
  const img = document.getElementById("tela-img");
  const marca = document.getElementById("marca-caneta");
  const painel = document.getElementById("tela-celular");
  const resposta = document.getElementById("resposta");

  function escolher(chave, foco) {
    const aba = abas.find((a) => a.dataset.aba === chave);
    if (!aba || !img) return;
    abas.forEach((a) => {
      const sel = a === aba;
      a.setAttribute("aria-selected", String(sel));
      a.tabIndex = sel ? 0 : -1;
    });
    if (foco) aba.focus();
    painel.setAttribute("aria-labelledby", aba.id);
    resposta.textContent = RESPOSTAS[chave] || "";

    const alvo = ALVOS[chave];
    if (!alvo) return;
    const k = painel.clientWidth / TELA.largura;          // px da tela do aparelho por px do print
    const alturaVisivel = painel.clientHeight / k;
    const maxDesce = Math.max(0, alvo.total - alturaVisivel);
    const desce = Math.min(maxDesce, Math.max(0, alvo.y + alvo.h / 2 - alturaVisivel * 0.45));
    img.style.transform = `translateY(${-desce * k}px)`;
    marca.classList.remove("ligada");
    const folga = 8;
    marca.style.left = (alvo.x - folga) * k + "px";
    marca.style.top = (alvo.y - desce - folga) * k + "px";
    marca.style.width = (alvo.w + folga * 2) * k + "px";
    marca.style.height = (alvo.h + folga * 2) * k + "px";
    void marca.offsetWidth;
    marca.classList.add("ligada");
  }

  abas.forEach((aba, i) => {
    aba.tabIndex = i === 0 ? 0 : -1;
    aba.addEventListener("click", () => escolher(aba.dataset.aba));
    aba.addEventListener("keydown", (e) => {
      const mapa = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
      if (e.key in mapa) {
        e.preventDefault();
        escolher(abas[(i + mapa[e.key] + abas.length) % abas.length].dataset.aba, true);
      } else if (e.key === "Home") { e.preventDefault(); escolher(abas[0].dataset.aba, true); }
      else if (e.key === "End") { e.preventDefault(); escolher(abas[abas.length - 1].dataset.aba, true); }
    });
  });
  // os itens do caderninho levam direto para a pergunta certa
  document.querySelectorAll(".caderno [data-aba]").forEach((a) => {
    a.addEventListener("click", () => escolher(a.dataset.aba));
  });

  if (img) {
    const iniciar = () => escolher("onde");
    img.complete ? iniciar() : img.addEventListener("load", iniciar, { once: true });
    window.addEventListener("resize", () => {
      const sel = abas.find((a) => a.getAttribute("aria-selected") === "true");
      if (sel) escolher(sel.dataset.aba);
    });
  }

  /* ---------- cupom imprimindo ---------- */
  const cupom = document.getElementById("cupom");
  if (cupom && "IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    cupom.style.clipPath = "inset(0 0 100% 0)";
    const obs = new IntersectionObserver((e) => {
      if (!e[0].isIntersecting) return;
      cupom.style.clipPath = "";
      cupom.classList.add("imprimindo");
      obs.disconnect();
    }, { threshold: 0.25 });
    obs.observe(cupom.parentElement);
  }
})();
