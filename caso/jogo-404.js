/* ============================================================
   404 · A balança do Seu Zé
   Parada, a balança marca 404 g com uma folha no prato.
   Espaço ou toque: chega um pedido do caderninho, o ponteiro
   vai e volta e você trava no peso certo. Acertou, o ponteiro
   acelera; três erros e acaba o expediente.
   ============================================================ */
(() => {
  const NS = "http://www.w3.org/2000/svg";
  const CX = 200, CY = 270;
  const MIN = -135, MAX = 135;           // graus: 0 g e 1000 g
  const TOLERANCIA = 30;                 // g para cada lado
  const CHAVE_RECORDE = "seuze-balanca-recorde";
  const PRODUTOS = ["queijo colonial", "salame", "café moído", "feijão preto", "erva-mate", "linguiça", "doce de leite", "mel", "fubá", "manteiga"];

  const $ = (id) => document.getElementById(id);
  const balcao = $("balcao"), ponteiro = $("ponteiro"), faixa = $("faixa-alvo");
  const folha = $("folha"), pacote = $("pacote"), carga = $("carga");
  const pedido = $("pedido"), placar = $("placar"), recado = $("recado"), dica = $("dica");

  let estado = "parado";   // parado → jogando → pesou → (jogando | fim)
  let peso = 404, alvo = 500, fase = 0, velocidade = 0.42;
  let pontos = 0, chances = 3, ultimoAlvo = 0, espera = 0, t = 0, quique = 0;
  let recorde = 0;
  try { recorde = Number(localStorage.getItem(CHAVE_RECORDE)) || 0; } catch (e) { /* sem armazenamento */ }
  $("recorde").textContent = recorde;

  const ang = (g) => MIN + (Math.max(0, Math.min(1000, g)) / 1000) * (MAX - MIN);
  function ponto(g, r) {
    const a = (ang(g) - 90) * Math.PI / 180;
    return [CX + Math.cos(a) * r, CY + Math.sin(a) * r];
  }

  // mostrador: traço a cada 50 g, número a cada 250 g
  (function mostrador() {
    const marcas = $("marcas"), numeros = $("numeros");
    for (let g = 0; g <= 1000; g += 50) {
      const grande = g % 250 === 0;
      const [x1, y1] = ponto(g, 112), [x2, y2] = ponto(g, grande ? 94 : 102);
      const l = document.createElementNS(NS, "line");
      l.setAttribute("x1", x1); l.setAttribute("y1", y1); l.setAttribute("x2", x2); l.setAttribute("y2", y2);
      l.setAttribute("stroke-width", grande ? 3 : 1.5);
      marcas.appendChild(l);
      if (grande) {
        const [tx, ty] = ponto(g, 76);
        const n = document.createElementNS(NS, "text");
        n.setAttribute("x", tx); n.setAttribute("y", ty + 5);
        n.textContent = g === 1000 ? "1 kg" : g;
        numeros.appendChild(n);
      }
    }
  })();

  function desenharFaixa() {
    const r = 106;
    const [x1, y1] = ponto(alvo - TOLERANCIA, r), [x2, y2] = ponto(alvo + TOLERANCIA, r);
    faixa.setAttribute("d", `M${x1} ${y1} A${r} ${r} 0 0 1 ${x2} ${y2}`);
  }

  function novoPedido() {
    do { alvo = 100 + Math.floor(Math.random() * 17) * 50; } while (alvo === ultimoAlvo);
    ultimoAlvo = alvo;
    const nome = PRODUTOS[Math.floor(Math.random() * PRODUTOS.length)];
    $("pedido-item").textContent = nome;
    $("pedido-peso").textContent = alvo + " g";
    $("pacote-nome").textContent = nome;
    desenharFaixa();
    faixa.setAttribute("opacity", "0.85");
    fase = Math.random() * 0.3;
    quique = 1;
    estado = "jogando";
  }

  function comecar() {
    pontos = 0; chances = 3; velocidade = 0.42;
    atualizarPlacar();
    pedido.hidden = false; placar.hidden = false;
    folha.setAttribute("opacity", "0"); pacote.setAttribute("opacity", "1");
    dica.textContent = "Espaço ou toque trava o ponteiro. Pare dentro da faixa verde.";
    mostrarRecado("");
    novoPedido();
  }

  function pesar() {
    const diff = Math.round(peso - alvo);
    if (Math.abs(diff) <= TOLERANCIA) {
      pontos++;
      velocidade *= 1.12;
      mostrarRecado(Math.abs(diff) <= 8 ? "No ponto, nem um grama a mais!" : "Pesou certinho!");
    } else {
      chances--;
      mostrarRecado(diff > 0 ? `Passou ${diff} g` : `Faltou ${-diff} g`, true);
    }
    atualizarPlacar();
    estado = "pesou";
    espera = 1.0;
  }

  function fim() {
    estado = "fim";
    if (pontos > recorde) {
      recorde = pontos;
      try { localStorage.setItem(CHAVE_RECORDE, String(recorde)); } catch (e) { /* ok */ }
      $("recorde").textContent = recorde;
    }
    faixa.setAttribute("opacity", "0");
    mostrarRecado(`Fim do expediente: ${pontos} ${pontos === 1 ? "pedido certo" : "pedidos certos"}`);
    dica.textContent = "Aperte espaço (ou toque na balança) para abrir o balcão de novo.";
  }

  function atualizarPlacar() {
    $("pontos").textContent = pontos;
    const c = $("chances");
    c.textContent = "●".repeat(chances) + "○".repeat(3 - chances);
    c.setAttribute("aria-label", `${chances} ${chances === 1 ? "chance" : "chances"}`);
  }

  let recadoTimer;
  function mostrarRecado(texto, erro) {
    recado.textContent = texto;
    recado.classList.toggle("erro", !!erro);
    recado.classList.toggle("ver", !!texto);
    clearTimeout(recadoTimer);
    if (texto && estado !== "fim") recadoTimer = setTimeout(() => recado.classList.remove("ver"), 1400);
  }

  function acao() {
    if (estado === "parado" || estado === "fim") comecar();
    else if (estado === "jogando") pesar();
  }

  document.addEventListener("keydown", (e) => {
    if (e.code === "Space" || (e.key === "Enter" && document.activeElement === $("balanca"))) {
      e.preventDefault();
      if (!e.repeat) acao();
    }
  });
  balcao.addEventListener("pointerdown", (e) => { e.preventDefault(); acao(); });

  let ultimo = 0;
  function laco(ms) {
    const dt = ultimo ? Math.min(0.05, (ms - ultimo) / 1000) : 0;
    ultimo = ms;
    t += dt;
    if (estado === "parado") {
      peso = 404 + Math.sin(t * 2.2) * 5;
    } else if (estado === "jogando") {
      fase += dt * velocidade;
      const f = fase % 2;                       // vai de 0 a 1000 g e volta, em velocidade constante
      peso = (f < 1 ? f : 2 - f) * 1000;
    } else if (estado === "pesou") {
      espera -= dt;
      if (espera <= 0) chances <= 0 ? fim() : novoPedido();
    } else if (estado === "fim") {
      peso += (0 - peso) * Math.min(1, dt * 3);
    }
    if (quique > 0) quique = Math.max(0, quique - dt * 3);
    const y = -Math.sin(quique * Math.PI) * 14;
    carga.setAttribute("transform", `translate(0 ${y})`);
    ponteiro.setAttribute("transform", `rotate(${ang(peso)} ${CX} ${CY})`);
    requestAnimationFrame(laco);
  }
  requestAnimationFrame(laco);
})();
