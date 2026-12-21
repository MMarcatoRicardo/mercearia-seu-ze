/* ============================================================
   A calçada: fachada da mercearia num sobrado do Centro, calçada
   de petit-pavé com pinhões e pedestres olhando o celular.
   Chave desligada: todo mundo passa direto.
   Chave ligada: o celular mostra a mercearia e alguns entram.
   ============================================================ */
(() => {
  const canvas = document.getElementById("cena-calcada");
  const chave = document.getElementById("chave");
  if (!canvas || !canvas.getContext) return;

  const ctx = canvas.getContext("2d");
  const nPassaram = document.getElementById("n-passaram");
  const nEntraram = document.getElementById("n-entraram");
  const semMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const H = 520;          // altura lógica da cena
  const CHAO = 392;       // onde a fachada encontra a calçada
  const CORTE = 70;       // topo da cena que fica fora do quadro (céu e platibandas)
  let W = 1200, escala = 1, dpr = 1;
  let loja = { x: 0, w: 380, porta: 0 };
  let fundo = null;       // fachadas e calçada desenhadas uma vez por tamanho

  let ligada = false;
  let passaram = 0, entraram = 0;
  let pessoas = [];
  let proxima = 0.4;
  let acenando = 0;       // tempo restante do aceno do Seu Zé
  let tempo = 0;
  let rodando = false, visivel = true, ultimo = 0;

  // gerador com semente: a rua fica igual a cada redimensionamento
  function semente(s) { return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646; }

  const CORES_SOBRADO = ["#d9b98a", "#9db5a0", "#d49a84", "#e4d2a6", "#a7b7c6", "#c99272", "#b9a9c4"];
  const ROUPAS = ["#2f5d46", "#a8402a", "#26364f", "#c48a2c", "#6b4e8a", "#3c7c8c", "#8c2f45", "#4d4d4d", "#d16a3c"];
  const CALCAS = ["#2b2f3a", "#3e4f6b", "#5a4632", "#1f1f1f", "#6d6a63", "#2f4b3a"];
  const PELES = ["#f1c9a5", "#d9a47c", "#b97a52", "#8a5634", "#5e3b24", "#e8b892"];
  const CABELOS = ["#2a1d14", "#5b3a22", "#0f0d0c", "#a8743c", "#d8c08a", "#7a1f12"];

  /* ---------- tamanho ---------- */
  function medir() {
    const r = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(r.width * dpr);
    canvas.height = Math.round(r.height * dpr);
    escala = r.height / (H - CORTE);
    W = r.width / escala;
    loja.w = 380;
    loja.x = Math.round(W / 2 - loja.w / 2 + Math.min(120, W * 0.08));
    loja.porta = loja.x + loja.w - 112;
    desenharFundo();
    if (!rodando) quadro(0);
  }

  /* ---------- fundo fixo ---------- */
  function desenharFundo() {
    fundo = document.createElement("canvas");
    fundo.width = canvas.width;
    fundo.height = canvas.height;
    const g = fundo.getContext("2d");
    g.setTransform(escala * dpr, 0, 0, escala * dpr, 0, -CORTE * escala * dpr);

    // céu de fim de tarde, quase nada aparece
    const ceu = g.createLinearGradient(0, 0, 0, 80);
    ceu.addColorStop(0, "#c9d7dc");
    ceu.addColorStop(1, "#e9ddc4");
    g.fillStyle = ceu;
    g.fillRect(0, 0, W, CHAO);

    // sobrados vizinhos: para a esquerda e para a direita da mercearia
    const rnd = semente(1983);
    let x = loja.x;
    while (x > -10) {
      const w = 190 + Math.floor(rnd() * 110);
      x -= w;
      sobrado(g, x, w, CORES_SOBRADO[Math.floor(rnd() * CORES_SOBRADO.length)], rnd);
    }
    x = loja.x + loja.w;
    while (x < W + 10) {
      const w = 190 + Math.floor(rnd() * 110);
      sobrado(g, x, w, CORES_SOBRADO[Math.floor(rnd() * CORES_SOBRADO.length)], rnd);
      x += w;
    }
    mercearia(g);
    calcada(g);
  }

  function sobrado(g, x, w, cor, rnd) {
    const topo = 18 + Math.floor(rnd() * 46);
    g.fillStyle = cor;
    g.fillRect(x, topo, w, CHAO - topo);
    // platibanda e cornija
    g.fillStyle = "rgba(255,255,255,0.35)";
    g.fillRect(x - 3, topo, w + 6, 10);
    g.fillStyle = "rgba(0,0,0,0.12)";
    g.fillRect(x - 3, topo + 10, w + 6, 4);
    g.fillRect(x, 238, w, 6);
    g.fillStyle = "rgba(255,255,255,0.3)";
    g.fillRect(x - 2, 232, w + 4, 6);
    // divisa
    g.fillStyle = "rgba(0,0,0,0.18)";
    g.fillRect(x, topo, 2, CHAO - topo);

    // janelas do andar de cima, com arco
    const n = w > 250 ? 3 : 2;
    const jw = 34, jh = 86;
    for (let i = 0; i < n; i++) {
      const jx = x + (w / n) * (i + 0.5) - jw / 2;
      janela(g, jx, 120, jw, jh, rnd() > 0.5);
    }
    // térreo: porta de madeira ou porta de ferro fechada
    const pw = 70, px = x + w / 2 - pw / 2;
    if (rnd() > 0.5) {
      g.fillStyle = "#6b6a66";
      g.fillRect(px - 20, 270, pw + 40, CHAO - 270);
      g.strokeStyle = "rgba(0,0,0,0.25)";
      g.lineWidth = 1.5;
      for (let y = 276; y < CHAO; y += 7) { g.beginPath(); g.moveTo(px - 20, y); g.lineTo(px + pw + 20, y); g.stroke(); }
    } else {
      g.fillStyle = "#5b3b26";
      arcoRet(g, px, 280, pw, CHAO - 280);
      g.fill();
      g.strokeStyle = "rgba(0,0,0,0.3)";
      g.lineWidth = 2;
      g.beginPath(); g.moveTo(px + pw / 2, 300); g.lineTo(px + pw / 2, CHAO); g.stroke();
      g.fillStyle = "#c9a45a";
      g.fillRect(px + pw / 2 - 8, 336, 3, 10);
      g.fillRect(px + pw / 2 + 5, 336, 3, 10);
    }
  }

  function janela(g, x, y, w, h, persiana) {
    g.fillStyle = "#f4efe4";
    arcoRet(g, x - 5, y - 5, w + 10, h + 10);
    g.fill();
    g.fillStyle = "#3e4a52";
    arcoRet(g, x, y, w, h);
    g.fill();
    g.strokeStyle = "rgba(255,255,255,0.55)";
    g.lineWidth = 2;
    g.beginPath(); g.moveTo(x + w / 2, y + 6); g.lineTo(x + w / 2, y + h); g.moveTo(x, y + h * 0.55); g.lineTo(x + w, y + h * 0.55); g.stroke();
    if (persiana) {
      g.fillStyle = "#3f6b55";
      g.fillRect(x - 17, y + 4, 12, h - 4);
      g.fillRect(x + w + 5, y + 4, 12, h - 4);
    }
    // sacadinha
    g.fillStyle = "rgba(0,0,0,0.25)";
    g.fillRect(x - 9, y + h + 5, w + 18, 4);
  }

  function arcoRet(g, x, y, w, h) {
    const r = w / 2;
    g.beginPath();
    g.moveTo(x, y + h);
    g.lineTo(x, y + r);
    g.arc(x + r, y + r, r, Math.PI, 0);
    g.lineTo(x + w, y + h);
    g.closePath();
  }

  function mercearia(g) {
    const { x, w } = loja;
    g.fillStyle = "#e3c37f";
    g.fillRect(x, 8, w, CHAO - 8);
    g.fillStyle = "rgba(255,255,255,0.4)";
    g.fillRect(x - 4, 8, w + 8, 12);
    g.fillStyle = "rgba(0,0,0,0.14)";
    g.fillRect(x - 4, 20, w + 8, 5);
    g.fillRect(x, 0, 2, CHAO);
    g.fillRect(x + w - 2, 0, 2, CHAO);
    for (let i = 0; i < 3; i++) janela(g, x + w / 3 * (i + 0.5) - 19, 70, 38, 92, true);

    // placa
    g.fillStyle = "#24402f";
    g.fillRect(x + 22, 186, w - 44, 46);
    g.strokeStyle = "#c9a45a";
    g.lineWidth = 2;
    g.strokeRect(x + 27, 191, w - 54, 36);
    g.fillStyle = "#e9c879";
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.font = "600 22px 'Cormorant Garamond', Georgia, serif";
    g.fillText("MERCEARIA DO SEU ZÉ", x + w / 2, 206);
    g.font = "600 9px Manrope, sans-serif";
    g.fillText("D E S D E   1 9 8 3", x + w / 2, 222);

    // toldo listrado
    const tx = x + 14, tw = w - 28, ty = 238, th = 22;
    const listras = 12, lw = tw / listras;
    for (let i = 0; i < listras; i++) {
      g.fillStyle = i % 2 ? "#f1e8d2" : "#2f5d46";
      g.beginPath();
      g.moveTo(tx + i * lw, ty);
      g.lineTo(tx + (i + 1) * lw, ty);
      g.lineTo(tx + (i + 1) * lw + 3, ty + th);
      g.arc(tx + i * lw + lw / 2 + 3, ty + th, lw / 2, 0, Math.PI);
      g.closePath();
      g.fill();
    }
    g.fillStyle = "rgba(0,0,0,0.18)";
    g.fillRect(tx, ty, tw, 3);

    // vitrine com prateleiras
    const vx = x + 26, vy = 266, vw = w - 170, vh = CHAO - vy - 18;
    g.fillStyle = "#6e4b2e";
    g.fillRect(vx - 6, vy - 6, vw + 12, vh + 24);
    g.fillStyle = "#3b2618";
    g.fillRect(vx, vy, vw, vh);
    const potes = ["#c4472d", "#e0a32f", "#6d8b3a", "#8a3b56", "#d8c18b", "#a8642c", "#4f7a8a"];
    const rnd = semente(7);
    for (let p = 0; p < 3; p++) {
      const py = vy + 30 + p * 32;
      g.fillStyle = "#8a6440";
      g.fillRect(vx, py, vw, 4);
      let px = vx + 6;
      while (px < vx + vw - 16) {
        const pw = 9 + Math.floor(rnd() * 8), ph = 12 + Math.floor(rnd() * 12);
        g.fillStyle = potes[Math.floor(rnd() * potes.length)];
        g.fillRect(px, py - ph, pw, ph);
        g.fillStyle = "rgba(255,255,255,0.25)";
        g.fillRect(px + 2, py - ph + 2, 2, ph - 4);
        px += pw + 4 + Math.floor(rnd() * 5);
      }
    }
    // caixotes na calçada, na frente da vitrine
    caixote(g, vx + 8, CHAO + 2, ["#c4472d", "#d64a2f", "#b33a25"]);
    caixote(g, vx + 74, CHAO + 2, ["#e0a32f", "#d39226", "#e8b340"]);

    // porta aberta, interior quente
    const dx = loja.porta - 34, dw = 68;
    g.fillStyle = "#6e4b2e";
    g.fillRect(dx - 6, 262, dw + 12, CHAO - 262);
    const luz = g.createLinearGradient(0, 268, 0, CHAO);
    luz.addColorStop(0, "#5a3a20");
    luz.addColorStop(1, "#2f1d10");
    g.fillStyle = luz;
    g.fillRect(dx, 268, dw, CHAO - 268);
    // porta de ferro enrolada em cima
    g.fillStyle = "#6b6a66";
    g.fillRect(dx - 6, 254, dw + 12, 14);
    // degrau
    g.fillStyle = "#cfc6b6";
    g.fillRect(dx - 10, CHAO, dw + 20, 6);
  }

  function caixote(g, x, y, frutas) {
    g.fillStyle = "#b98a52";
    g.fillRect(x, y - 30, 58, 30);
    for (let i = 0; i < 7; i++) {
      g.fillStyle = frutas[i % frutas.length];
      g.beginPath();
      g.arc(x + 7 + i * 7.5, y - 32 + (i % 2) * 3, 6, 0, Math.PI * 2);
      g.fill();
    }
    g.strokeStyle = "#8c6236";
    g.lineWidth = 2;
    g.strokeRect(x, y - 30, 58, 30);
    g.beginPath(); g.moveTo(x, y - 15); g.lineTo(x + 58, y - 15); g.stroke();
  }

  function calcada(g) {
    g.fillStyle = "#e8e2d6";
    g.fillRect(0, CHAO, W, H - CHAO);
    // meio-fio no fundo da fachada
    g.fillStyle = "rgba(0,0,0,0.12)";
    g.fillRect(0, CHAO, W, 3);
    // petit-pavé: rosetas de pinhões, achatadas pela perspectiva
    g.save();
    g.beginPath();
    g.rect(0, CHAO + 3, W, H - CHAO);
    g.clip();
    g.translate(0, CHAO + 30);
    g.fillStyle = g.createPattern(ladrilho(), "repeat");
    g.fillRect(0, -40, W, H - CHAO + 40);
    g.restore();
  }

  // ladrilho com duas rosetas (uma deslocada meia casa), já achatado pela perspectiva
  let ladrilhoPronto = null;
  function ladrilho() {
    if (ladrilhoPronto) return ladrilhoPronto;
    const passo = 112, alto = Math.round(passo * 0.42) * 2;
    const t = document.createElement("canvas");
    t.width = passo; t.height = alto;
    const g = t.getContext("2d");
    g.fillStyle = "#57534c";
    for (const [x, y] of [[0, 0], [passo, 0], [0, alto], [passo, alto], [passo / 2, alto / 2]]) roseta(g, x, y, 0.45);
    ladrilhoPronto = t;
    return t;
  }

  function roseta(g, cx, cy, achata) {
    g.save();
    g.translate(cx, cy);
    g.scale(1, achata);
    for (let i = 0; i < 8; i++) {
      g.save();
      g.rotate((Math.PI / 4) * i);
      g.beginPath(); // pinhão: gota alongada
      g.moveTo(0, -7);
      g.quadraticCurveTo(7, -18, 0, -30);
      g.quadraticCurveTo(-7, -18, 0, -7);
      g.fill();
      g.restore();
    }
    g.beginPath();
    g.arc(0, 0, 4, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }

  /* ---------- pessoas ---------- */
  function novaPessoa(rnd, xInicial) {
    const dir = Math.random() < 0.5 ? 1 : -1;
    const pe = CHAO + 46 + Math.random() * (H - CHAO - 62);
    const p = {
      dir,
      x: xInicial !== undefined ? xInicial : (dir > 0 ? -40 : W + 40),
      y: pe,
      vel: 46 + Math.random() * 26,
      fase: Math.random() * 6,
      roupa: ROUPAS[Math.floor(Math.random() * ROUPAS.length)],
      calca: CALCAS[Math.floor(Math.random() * CALCAS.length)],
      pele: PELES[Math.floor(Math.random() * PELES.length)],
      cabelo: CABELOS[Math.floor(Math.random() * CABELOS.length)],
      comprido: Math.random() < 0.45,
      mochila: Math.random() < 0.4,
      altura: 0.92 + Math.random() * 0.16,
      estado: "andando",   // andando → avisado → indo → entrando
      avisoT: 0,
      decidiu: false,
      alfa: 1,
    };
    return p;
  }

  function popular() {
    pessoas = [];
    for (let i = 0; i < 4; i++) pessoas.push(novaPessoa(null, W * (0.12 + i * 0.24)));
  }

  function atualizar(dt) {
    tempo += dt;
    if (acenando > 0) acenando -= dt;
    proxima -= dt;
    if (proxima <= 0 && pessoas.length < 9) {
      pessoas.push(novaPessoa());
      proxima = 1.0 + Math.random() * 1.2;
    }

    for (const p of pessoas) {
      p.fase += dt * p.vel / 9;
      if (p.estado === "andando") {
        p.x += p.dir * p.vel * dt;
        const falta = (loja.porta - p.x) * p.dir; // distância até a porta, no sentido da caminhada
        if (ligada && !p.decidiu && falta > 40 && falta < 380) {
          p.decidiu = true;
          if (Math.random() < 0.7) { p.estado = "avisado"; p.avisoT = 0; }
        }
      } else if (p.estado === "avisado") {
        p.avisoT += dt;
        p.x += p.dir * p.vel * 0.35 * dt; // diminui o passo para ler
        if (p.avisoT > 0.9) p.estado = "indo";
      } else if (p.estado === "indo") {
        p.avisoT += dt;
        const dx = loja.porta - p.x;
        if (Math.abs(dx) > 4) {
          p.dir = Math.sign(dx);
          p.x += p.dir * Math.min(Math.abs(dx), p.vel * 1.7 * dt);
        } else {
          p.y -= p.vel * 1.1 * dt;
          if (p.y <= CHAO + 8) { p.estado = "entrando"; }
        }
      } else if (p.estado === "entrando") {
        p.y -= 14 * dt;
        p.alfa -= dt * 2.2;
        if (p.alfa <= 0) {
          p.fora = true;
          entraram++;
          acenando = 1.4;
          placar();
        }
      }
      if (p.estado === "andando" && (p.x < -60 || p.x > W + 60)) {
        p.fora = true;
        passaram++;
        placar();
      }
    }
    pessoas = pessoas.filter((p) => !p.fora);
  }

  function placar() {
    if (nPassaram) nPassaram.textContent = passaram;
    if (nEntraram) nEntraram.textContent = entraram;
  }

  function desenharPessoa(p) {
    const s = (0.78 + ((p.y - CHAO) / (H - CHAO)) * 0.34) * p.altura;
    const andando = p.estado !== "entrando";
    const passo = andando ? Math.sin(p.fase) : 0;
    const d = p.dir;
    const subindo = p.estado === "indo" && Math.abs(loja.porta - p.x) <= 4;

    ctx.save();
    ctx.globalAlpha = Math.max(0, p.alfa);
    ctx.translate(p.x, p.y);
    ctx.scale(s, s);

    // sombra
    ctx.fillStyle = "rgba(0,0,0,0.16)";
    ctx.beginPath();
    ctx.ellipse(0, 0, 18, 4, 0, 0, Math.PI * 2);
    ctx.fill();

    // pernas
    ctx.strokeStyle = p.calca;
    ctx.lineCap = "round";
    ctx.lineWidth = 8;
    for (const lado of [1, -1]) {
      const a = passo * 0.45 * lado;
      ctx.beginPath();
      ctx.moveTo(0, -48);
      ctx.lineTo(Math.sin(a) * 46, -48 + Math.cos(a) * 46);
      ctx.stroke();
    }
    // mochila
    if (p.mochila && !subindo) {
      ctx.fillStyle = "#4a3b2c";
      roundRect(-d * 12 - 9, -92, 16, 30, 5);
      ctx.fill();
    }
    // corpo
    ctx.fillStyle = p.roupa;
    roundRect(-12, -96, 24, 52, 9);
    ctx.fill();
    // braço que balança
    ctx.strokeStyle = p.roupa;
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(0, -88);
    ctx.lineTo(-Math.sin(passo * 0.4) * 26 * d, -62);
    ctx.stroke();
    // cabeça, inclinada para o celular
    const cabX = subindo ? 0 : d * 4, cabY = -107;
    ctx.fillStyle = p.pele;
    ctx.beginPath();
    ctx.arc(cabX, cabY, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = p.cabelo;
    ctx.beginPath();
    ctx.arc(cabX - d * 1.5, cabY - 3, 11.5, Math.PI * 1.05, Math.PI * 1.95);
    ctx.fill();
    if (p.comprido) {
      ctx.beginPath();
      ctx.moveTo(cabX - d * 10, cabY - 6);
      ctx.quadraticCurveTo(cabX - d * 17, cabY + 10, cabX - d * 9, cabY + 20);
      ctx.lineTo(cabX - d * 2, cabY + 6);
      ctx.fill();
    }
    // braço do celular e o celular
    if (!subindo) {
      const mx = d * 17, my = -74;
      ctx.strokeStyle = p.roupa;
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(0, -88);
      ctx.lineTo(mx, my);
      ctx.stroke();
      ctx.fillStyle = "#1c1c1e";
      roundRect(mx - 4, my - 13, 9, 15, 2);
      ctx.fill();
      const aviso = p.estado === "avisado" || p.estado === "indo";
      ctx.fillStyle = aviso ? "#fffbe9" : "#8fa6bd";
      ctx.fillRect(mx - 2.6, my - 11.5, 6.2, 11.5);
      if (aviso) {
        ctx.fillStyle = "#d63b2a";
        ctx.beginPath();
        ctx.arc(mx + 0.5, my - 7, 2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();

    if (p.estado === "avisado" || (p.estado === "indo" && p.avisoT < 2.2)) balao(p, s);
  }

  function balao(p, s) {
    const x = p.x, y = p.y - 132 * s;
    const sobe = Math.min(1, p.avisoT * 4);
    ctx.save();
    ctx.globalAlpha = sobe;
    ctx.translate(x, y - (1 - sobe) * 10);
    ctx.font = "600 12px Manrope, sans-serif";
    const t1 = "Mercearia do Seu Zé";
    const t2 = "Aberta · 50 m";
    const w = Math.max(ctx.measureText(t1).width, ctx.measureText(t2).width) + 40;
    ctx.fillStyle = "#ffffff";
    ctx.shadowColor = "rgba(0,0,0,0.25)";
    ctx.shadowBlur = 8;
    roundRect(-w / 2, -42, w, 38, 8);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.beginPath();
    ctx.moveTo(-6, -4); ctx.lineTo(0, 4); ctx.lineTo(6, -4);
    ctx.fill();
    pino(-w / 2 + 16, -23, 0.62);
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#1f1f1f";
    ctx.fillText(t1, -w / 2 + 28, -30);
    ctx.font = "500 11px Manrope, sans-serif";
    ctx.fillStyle = "#1e7a46";
    ctx.fillText(t2, -w / 2 + 28, -15);
    ctx.restore();
  }

  function pino(x, y, k) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(k, k);
    ctx.fillStyle = "#d63b2a";
    ctx.beginPath();
    ctx.arc(0, -8, 11, Math.PI * 0.85, Math.PI * 0.15);
    ctx.lineTo(0, 14);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#7a1c12";
    ctx.beginPath();
    ctx.arc(0, -8, 4.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function roundRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function seuZe() {
    const x = loja.porta, y = CHAO - 2, s = 0.86;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    // pernas e avental
    ctx.strokeStyle = "#3b3a36";
    ctx.lineWidth = 8;
    ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(-5, -46); ctx.lineTo(-6, -2); ctx.moveTo(5, -46); ctx.lineTo(6, -2); ctx.stroke();
    ctx.fillStyle = "#5d6b7a";
    roundRect(-14, -98, 28, 56, 10);
    ctx.fill();
    ctx.fillStyle = "#f4f0e6";
    roundRect(-11, -86, 22, 50, 4);
    ctx.fill();
    // braços: um acena quando alguém entra
    ctx.strokeStyle = "#5d6b7a";
    ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(-10, -88); ctx.lineTo(-16, -58); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(10, -88);
    if (acenando > 0) {
      const a = Math.sin(tempo * 14) * 0.35;
      ctx.lineTo(10 + Math.sin(-0.6 + a) * 28, -88 - Math.cos(-0.6 + a) * 28);
    } else {
      ctx.lineTo(16, -58);
    }
    ctx.stroke();
    // cabeça, cabelo branco e bigode
    ctx.fillStyle = "#e2b48c";
    ctx.beginPath(); ctx.arc(0, -110, 12, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#e9e6df";
    ctx.beginPath(); ctx.arc(0, -114, 12.5, Math.PI * 1.08, Math.PI * 1.92); ctx.fill();
    ctx.fillStyle = "#d9d5cc";
    roundRect(-7, -106, 14, 4, 2);
    ctx.fill();
    ctx.restore();
  }

  /* ---------- quadro ---------- */
  function quadro(dt) {
    if (!fundo) return;
    if (dt) atualizar(Math.min(dt, 0.05));
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.drawImage(fundo, 0, 0);
    ctx.setTransform(escala * dpr, 0, 0, escala * dpr, 0, -CORTE * escala * dpr);

    // luz da loja quando está no Google
    if (ligada) {
      ctx.fillStyle = "rgba(255, 200, 110, 0.18)";
      ctx.fillRect(loja.porta - 34, 268, 68, CHAO - 268);
      const brilho = ctx.createRadialGradient(loja.x + loja.w / 2, 209, 10, loja.x + loja.w / 2, 209, 230);
      brilho.addColorStop(0, "rgba(255, 214, 130, 0.35)");
      brilho.addColorStop(1, "rgba(255, 214, 130, 0)");
      ctx.fillStyle = brilho;
      ctx.fillRect(loja.x - 60, 120, loja.w + 120, 180);
      pino(loja.x + loja.w / 2, 160 + Math.sin(tempo * 2.4) * 5, 1.5);
    }
    seuZe();
    pessoas.sort((a, b) => a.y - b.y).forEach(desenharPessoa);
  }

  // 30 quadros por segundo bastam para gente andando e poupam o processador do celular
  function laco(t) {
    if (!rodando) return;
    if (ultimo && t - ultimo < 32) { requestAnimationFrame(laco); return; }
    const dt = ultimo ? (t - ultimo) / 1000 : 0;
    ultimo = t;
    quadro(dt);
    requestAnimationFrame(laco);
  }

  function ligar() {
    if (rodando || semMovimento || !visivel || document.hidden) return;
    rodando = true;
    ultimo = 0;
    requestAnimationFrame(laco);
  }
  function parar() { rodando = false; }

  /* ---------- cena parada (reduzir movimento) ---------- */
  function cenaParada() {
    pessoas = [];
    const pos = [0.1, 0.3, 0.55, 0.85];
    pos.forEach((f, i) => {
      const p = novaPessoa(null, W * f);
      p.y = CHAO + 60 + i * 14;
      pessoas.push(p);
    });
    if (ligada) {
      const perto = pessoas.reduce((a, b) => (Math.abs(b.x - loja.porta) < Math.abs(a.x - loja.porta) ? b : a));
      perto.estado = "avisado";
      perto.avisoT = 1;
    }
    quadro(0);
  }

  /* ---------- chave ---------- */
  if (chave) {
    chave.addEventListener("click", () => {
      ligada = !ligada;
      chave.setAttribute("aria-checked", String(ligada));
      chave.querySelector(".chave-estado").textContent = ligada ? "Ligada" : "Desligada";
      if (ligada) {
        // resposta imediata: quem ainda vai passar pela porta pode ser avisado de novo
        const vindo = pessoas.filter((p) => p.estado === "andando" && (loja.porta - p.x) * p.dir > 30);
        vindo.forEach((p) => (p.decidiu = false));
        // o mais perto da porta (mesmo quem acabou de passar) recebe o aviso na hora e volta
        const primeiro = pessoas
          .filter((p) => p.estado === "andando" && p.x > 0 && p.x < W)
          .sort((a, b) => Math.abs(loja.porta - a.x) - Math.abs(loja.porta - b.x))[0];
        if (primeiro) { primeiro.decidiu = true; primeiro.estado = "avisado"; primeiro.avisoT = 0; }
      }
      if (semMovimento) cenaParada();
    });
  }

  new IntersectionObserver((e) => {
    visivel = e[0].isIntersecting;
    if (comecou) visivel ? ligar() : parar();
  }).observe(canvas);
  document.addEventListener("visibilitychange", () => { if (comecou) document.hidden ? parar() : ligar(); });

  let espera;
  window.addEventListener("resize", () => {
    clearTimeout(espera);
    if (comecou) espera = setTimeout(medir, 120);
  });

  // a placa usa a fonte do site: desenha a cena uma vez, quando a fonte chegar (ou em 1,5 s)
  let comecou = false;
  function comecar() {
    if (comecou) return;
    comecou = true;
    medir();
    popular();
    if (semMovimento) {
      document.querySelector(".placar")?.setAttribute("hidden", "");
      cenaParada();
    } else {
      ligar();
    }
  }
  if (document.fonts) document.fonts.ready.then(comecar);
  setTimeout(comecar, 1500);
})();
