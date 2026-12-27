// Peças do Estilo Colagem: entra no script da cena com o comentário "#inclui mc-pecas.js", depois do mo-base.js e do mc-base.js.
// Cada função desenha a peça no <div> de id dado (sem o #) e devolve os movimentos dela. t é sempre o tempo do vídeo: T(3), T(3) + .2.
// Todo movimento pede um som em "sons": folha é papel, cofre é trava, máquina é catraca, bloco é madeira.
const mpEl = (id) => document.getElementById(id);
const mpFT = (s, t, a, b, d, ease = "power2.out") => tl.fromTo(s, a, { ...b, duration: d, ease, immediateRender: false }, t);

// arco: voa de um ponto a outro numa curva, e achata ao chegar. de e para: [x, y] contados do lugar do elemento no CSS.
const mpArco = (s, t, de, para, { dura = .5, alto = 120, esc = [1, 1], giro = [0, 0], bate = true } = {}) => {
  tl.set(s, { opacity: 1 }, t);
  mpFT(s, t, { x: de[0], scale: esc[0], rotation: giro[0] }, { x: para[0], scale: esc[1], rotation: giro[1] }, dura, "sine.inOut");
  mpFT(s, t, { y: de[1] }, { y: Math.min(de[1], para[1]) - alto }, dura * .45);
  tl.to(s, { y: para[1], duration: dura * .55, ease: "power2.in" }, t + dura * .45);
  if (bate) tl.to(s, { keyframes: [{ scaleX: esc[1] * 1.1, scaleY: esc[1] * .88, duration: .06 }, { scaleX: esc[1], scaleY: esc[1], duration: .18, ease: "back.out(3)" }] }, t + dura);
};
// cai de cima, bate na mesa e achata
const mpCai = (s, t, { dy = -320, giro = [-8, 0], dura = .22 } = {}) => {
  mpFT(s, t, { opacity: 0 }, { opacity: 1 }, .05, "none");
  mpFT(s, t, { y: dy, rotation: giro[0] }, { y: 0, rotation: giro[1] }, dura, "power2.in");
  tl.to(s, { keyframes: [{ scaleX: 1.07, scaleY: .92, duration: .06 }, { scaleX: 1, scaleY: 1, duration: .2, ease: "back.out(3)" }], transformOrigin: "50% 100%" }, t + dura);
};
const mpPulsa = (s, t, e = 1.12) => tl.to(s, { keyframes: [{ scale: e, duration: .09, ease: "power2.out" }, { scale: 1, duration: .22, ease: "back.out(3)" }] }, t);

// bilhete: cola() bate na tela; despenca() descola de um lado e cai girando ("não precisei lembrar")
const mpBilhete = (id, texto) => {
  const e = mpEl(id); e.classList.add("mp-bilhete"); e.innerHTML = `<span>${texto}</span>`;
  return { cola: (t, giro = 6) => impacto("#" + id, t, { de: 1.6, giro: giro + 8, fim: giro }),
    despenca: (t) => { tl.to(e, { rotation: 22, transformOrigin: "20% 0%", duration: .24, ease: "power2.in" }, t); tl.to(e, { rotation: 15, duration: .12 }, t + .24); tl.to(e, { y: 1300, duration: .52, ease: "power2.in" }, t + .36); tl.to(e, { x: 130, rotation: 95, duration: .52, ease: "sine.in" }, t + .36); } };
};

// relógio de parede: volta() dá uma volta inteira no ponteiro grande e anda uma hora no pequeno ("de hora em hora")
const mpRelogio = (id, tam = 270) => {
  const e = mpEl(id); e.classList.add("mp-p"); e.style.width = e.style.height = tam + "px";
  e.innerHTML = `<svg viewBox="0 0 220 220" width="${tam}" height="${tam}"><circle cx="118" cy="118" r="100" fill="#ee6839"/><circle cx="110" cy="110" r="96" fill="#fff" stroke="#161616" stroke-width="10"/><path d="M110 26v14M110 180v14M26 110h14M180 110h14" stroke="#161616" stroke-width="8" stroke-linecap="round"/><path class="ph" d="M110 110V68" stroke="#161616" stroke-width="13" stroke-linecap="round"/><path class="pm" d="M110 110V42" stroke="#ee6839" stroke-width="9" stroke-linecap="round"/><circle cx="110" cy="110" r="10" fill="#161616"/></svg>`;
  return { volta: (t, d = .55) => { tl.to(`#${id} .pm`, { rotation: "+=360", svgOrigin: "110 110", duration: d, ease: "power2.inOut" }, t); tl.to(`#${id} .ph`, { rotation: "+=30", svgOrigin: "110 110", duration: d, ease: "power2.inOut" }, t); } };
};

// cofre: abre() gira o volante e a porta; guarda(folha, t, dx, dy) leva a folha em arco até dentro (dx e dy: do lugar da folha
// até o meio do cofre); fecha() bate a porta e tranca. A folha tem que vir DEPOIS do <div class="fundo"> e ANTES da porta:
// por isso o cofre são dois <div>, o fundo e a porta, no mesmo lugar, com as folhas entre eles.
const mpCofre = (fundo, porta) => {
  const f = mpEl(fundo), p = mpEl(porta); [f, p].forEach((e) => e.classList.add("mp-p", "mp-cofre"));
  f.innerHTML = '<div class="pe" style="left:50px"></div><div class="pe" style="left:280px"></div><div class="cx"></div><div class="in"></div>';
  p.innerHTML = '<div class="pt"><svg class="vo" viewBox="0 0 140 140"><circle cx="70" cy="70" r="46" fill="#ee6839" stroke="#161616" stroke-width="7"/><path d="M70 4v132M4 70h132" stroke="#161616" stroke-width="12" stroke-linecap="round"/><circle cx="70" cy="70" r="17" fill="#fff" stroke="#161616" stroke-width="6"/></svg></div>';
  const pt = p.querySelector(".pt"), vo = p.querySelector(".vo");
  return {
    abre: (t) => { tl.to(vo, { rotation: -180, transformOrigin: "50% 50%", duration: .3, ease: "power2.inOut" }, t); tl.to(pt, { scaleX: .1, duration: .26, ease: "power2.inOut" }, t + .28); tl.to(vo, { opacity: 0, duration: .1 }, t + .38); },
    guarda: (s, t, dx, dy, giro = 5) => { mpArco(s, t, [0, 0], [dx, dy], { dura: .46, alto: 60, esc: [1, .6], giro: [0, giro], bate: false }); tl.to([f, p], { keyframes: [{ y: 10, scaleY: .96, duration: .06 }, { y: 0, scaleY: 1, duration: .16, ease: "back.out(3)" }], transformOrigin: "50% 100%" }, t + .46); },
    fecha: (t) => { tl.to(pt, { scaleX: 1, duration: .12, ease: "power3.in" }, t); tl.set(vo, { opacity: 1 }, t + .06); tl.to(vo, { rotation: 0, duration: .22, ease: "power2.out" }, t + .12); } };
};

// montanha de folhas: textos é a lista (de 10 a 17). chega() faz elas caírem em três andares; arruma() passa uma a uma por um
// ponto [x, y] (o asterisco, uma lupa) e deixa uma pilha certinha embaixo. O <div> é a tela inteira (left 0, top 0).
const mpMontanha = (id, textos, { x = 425, base = 1085 } = {}) => {
  const e = mpEl(id), n = textos.length, a = Math.ceil(n * .42), b = Math.ceil((n - a) * .6), L = [];
  [[a, base, 98], [b, base - 120, 104], [n - a - b, base - 240, 116]].forEach(([q, y, p]) => { for (let i = 0; i < q; i++) L.push([x + (i - (q - 1) / 2) * p, y + ((i * 37) % 22), ((i * 53) % 25) - 12]); });
  e.innerHTML = L.map(([lx, ly], i) => `<div class="mp-folha" data-layout-allow-occlusion style="left:${lx}px;top:${ly}px"><b>${textos[i]}</b><i></i><i></i><i style="width:60%"></i></div>`).join("");
  const F = Array.from(e.children);
  return { folhas: F,
    chega: (t, dura = 1.4) => F.forEach((f, i) => { const q = t + i * dura / n; mpFT(f, q, { opacity: 0 }, { opacity: 1 }, .04, "none"); mpFT(f, q, { y: -900, rotation: L[i][2] * 4 }, { y: 0, rotation: L[i][2] }, .3, "power1.in"); }),
    arruma: (t, dura, [px, py]) => [...F].reverse().forEach((f, k) => { const i = n - 1 - k, q = t + k * dura / n;
      tl.to(f, { x: px - 115 - L[i][0], duration: .24, ease: "power2.out" }, q); tl.to(f, { y: py - 125 - L[i][1], scale: .62, rotation: 0, duration: .24, ease: "power2.out" }, q); tl.set(f, { zIndex: 40 + k }, q + .24);
      tl.to(f, { y: base - k * 9 - L[i][1], scale: 1, rotation: (k % 3 - 1) * 1.5, duration: .26, ease: "power2.in" }, q + .24); }) };
};

// máquina: luzes é uma lista de até quatro SVG, uma por palavra. engole(sel, t) mergulha a folha na fenda; acende(k, t) liga a luz k.
const mpMaquina = (id, luzes = []) => {
  const e = mpEl(id), P = [[38, 48], [146, 168], [500, 168], [608, 48]]; e.classList.add("mp-p", "mp-maq");
  e.innerHTML = `<div class="bo"></div><div class="cx"></div><div class="fe"></div><div class="vi"><div class="as" style="width:140px;height:140px">${ASTER()}</div></div>` + luzes.map((s, k) => `<div class="lz" style="left:${P[k][0]}px;top:${P[k][1]}px">${s}</div>`).join("");
  const Z = Array.from(e.querySelectorAll(".lz"));
  const amassa = (t, f = 1) => tl.to(e, { keyframes: [{ scaleX: 1 + .05 * f, scaleY: 1 - .09 * f, duration: .07 }, { scaleX: 1 - .02 * f, scaleY: 1 + .04 * f, duration: .1 }, { scaleX: 1, scaleY: 1, duration: .16, ease: "sine.out" }], transformOrigin: "50% 100%" }, t);
  return { amassa,
    chega: (t) => mpCai(e, t, { dy: -500, giro: [0, 0], dura: .28 }),
    engole: (s, t) => { tl.to(s, { y: "-=46", rotation: 0, duration: .16, ease: "power2.out" }, t); tl.to(s, { y: "+=376", scaleX: .9, duration: .24, ease: "power3.in" }, t + .16); tl.set(s, { opacity: 0 }, t + .41); amassa(t + .39, 1.3); },
    acende: (k, t) => { tl.to(Z[k], { backgroundColor: "#f7c65b", duration: .06 }, t); mpPulsa(Z[k], t, 1.28); },
    gira: (t, ate) => tl.to(`#${id} .as`, { rotation: 420, duration: ate - t, ease: "none", transformOrigin: "50% 50%" }, t) };
};
// esteira: itens é a lista do que sai da máquina (HTML de cada cartão), e tempos, a hora de cada um. A cada item, a fila anda um
// passo ANTES de o novo cair: junto, um cai em cima do outro. O faixa é o <div> da esteira, e o fila, um <div> da tela inteira.
const mpEsteira = (faixa, fila, itens, tempos, { x = 200, y = 970, passo = 214, maquina = null } = {}) => {
  const f = mpEl(faixa), q = mpEl(fila); f.classList.add("mp-p", "mp-est"); f.style.top = y + 326 + "px"; f.innerHTML = "<i></i>";
  q.innerHTML = itens.map((h) => `<div class="mp-item" style="left:${x}px;top:${y}px">${h}</div>`).join("");
  const I = Array.from(q.children);
  I.forEach((e, k) => { const t = tempos[k]; tl.set(e, { opacity: 1 }, t); mpFT(e, t, { y: -230, scaleY: .8 }, { y: 0, scaleY: 1 }, .2, "power2.in"); tl.to(e, { keyframes: [{ scaleX: 1.08, scaleY: .92, duration: .06 }, { scaleX: 1, scaleY: 1, duration: .16, ease: "back.out(3)" }], transformOrigin: "50% 100%" }, t + .2); if (maquina) maquina.amassa(t - .06, .7);
    tempos.slice(k + 1).forEach((u, n) => tl.to(e, { x: (n + 1) * passo, duration: .24, ease: "power2.inOut" }, u - .2));
    if (k) tl.to(f.firstElementChild, { x: "+=100", duration: .24, ease: "power2.inOut" }, t - .2); });
  return { itens: I, chega: (t) => mpFT(f, t, { opacity: 1, scaleX: 0 }, { opacity: 1, scaleX: 1, transformOrigin: "0% 50%" }, .4, "power3.out") };
};

// a mão que carimba: carimba(t) desce, deixa a marca (sel) e sai de cena com a mão. O <div> fica com o canto de cima à esquerda
// 135 px à esquerda e 350 px acima do ponto em que o carimbo bate.
const mpMao = (id) => {
  const e = mpEl(id); e.classList.add("mp-p"); e.style.cssText += ";width:420px;height:420px;opacity:0;z-index:9";
  e.innerHTML = '<svg viewBox="0 0 420 420" width="420" height="420"><rect x="40" y="300" width="190" height="42" rx="8" fill="#8a4b2a" stroke="#161616" stroke-width="8"/><rect x="50" y="342" width="170" height="20" fill="#1c7a37" stroke="#161616" stroke-width="6"/><path d="M112 300c0-40-14-60-14-96h74c0 36-14 56-14 96z" fill="#c4713f" stroke="#161616" stroke-width="8"/><path d="M430 60L240 120l30 120 190-20z" fill="#161616"/><path d="M262 116l-26 8 32 122 28-6z" fill="#fff" stroke="#161616" stroke-width="7"/><path d="M238 128c-40-4-70 0-96 8l20 100c40 12 70 10 98 2z" fill="#e8b084" stroke="#161616" stroke-width="8" stroke-linejoin="round"/><g fill="#e8b084" stroke="#161616" stroke-width="7"><rect x="82" y="126" width="104" height="34" rx="17"/><rect x="76" y="156" width="112" height="34" rx="17"/><rect x="80" y="186" width="106" height="33" rx="16"/><rect x="92" y="215" width="88" height="30" rx="15"/></g></svg>';
  return { carimba: (t, marca, giro = -7) => {
    mpFT(e, t - .32, { opacity: 0, x: 480, y: -150, rotation: 14 }, { opacity: 1, x: 150, y: -160, rotation: 10 }, .28, "power3.out");
    tl.to(e, { x: 0, y: 0, rotation: -5, duration: .17, ease: "power4.in" }, t - .17); tl.to(e, { keyframes: [{ scaleY: .93, duration: .06 }, { scaleY: 1, duration: .1 }], transformOrigin: "30% 85%" }, t);
    tl.set(marca, { opacity: 1, rotation: giro }, t + .01); tl.to(e, { x: 110, y: -130, rotation: 6, duration: .2, ease: "power2.out" }, t + .16); tl.to(e, { x: 800, rotation: 14, duration: .28, ease: "power2.in" }, t + .34); } };
};
// cadeado: tranca() cai no canto do botão, e nega() treme os dois ("sem eu ver, nada sai")
const mpCadeado = (id, botao) => {
  const e = mpEl(id); e.classList.add("mp-p"); e.style.cssText += ";width:150px;height:180px;opacity:0;z-index:8";
  e.innerHTML = '<svg viewBox="0 0 150 180" width="150" height="180"><path d="M38 84V52a37 37 0 0 1 74 0v32" fill="none" stroke="#161616" stroke-width="20"/><rect x="12" y="78" width="126" height="96" rx="16" fill="#f7c65b" stroke="#161616" stroke-width="8"/><circle cx="75" cy="118" r="12" fill="#161616"/><path d="M75 118v26" stroke="#161616" stroke-width="10" stroke-linecap="round"/></svg>';
  return { tranca: (t) => { mpFT(e, t, { opacity: 1, y: -420, rotation: -20 }, { opacity: 1, y: 0, rotation: 6 }, .2, "power2.in"); tl.to([botao, e], { keyframes: [{ y: 14, duration: .06 }, { y: 0, duration: .2, ease: "back.out(3)" }] }, t + .2); },
    nega: (t) => tl.to([botao, e], { keyframes: [-10, 9, -7, 5, 0].map((x) => ({ x, duration: .05 })) }, t) };
};

// torre de tarefas: linhas = [["Pedidos", "Compras", 350], ...] (dois nomes e a largura do primeiro), 675 px de largura.
// balanca() mostra que tudo de uma vez não vai; puxa(l, c, t) apaga o resto e tira só o bloco da linha l, coluna c.
const mpTorre = (id, linhas, { alt = 108, larg = 675 } = {}) => {
  const e = mpEl(id); e.classList.add("mp-p"); e.style.width = larg + "px"; e.style.height = alt * linhas.length + "px";
  e.innerHTML = linhas.map(([a, b, l], r) => [[a, 0, l], [b, l + 5, larg - l]].map(([n, x, w]) => `<div class="mp-bloco" style="left:${x}px;top:${r * alt}px;width:${w}px;height:${alt - 4}px">${n}</div>`).join("")).join("");
  const B = Array.from(e.children);
  return { blocos: B,
    chega: (t) => { for (let r = linhas.length - 1, k = 0; r >= 0; r--) for (let c = 0; c < 2; c++, k++) mpCai(B[r * 2 + c], t + k * .055, { dy: -500, giro: [c ? 8 : -8, 0] }); },
    balanca: (t, s = 1) => tl.to(e, { keyframes: [2.4, -1.8, 1, 0].map((g) => ({ rotation: g * s, duration: .12 })), transformOrigin: "50% 100%" }, t),
    puxa: (l, c, t) => { const b = B[l * 2 + c]; tl.to(B.filter((x) => x !== b), { opacity: .3, duration: .2 }, t); tl.to(b, { backgroundColor: "#f7c65b", duration: .1 }, t); mpPulsa(b, t, 1.06); tl.to(b, { x: 26, duration: .1 }, t + .35); tl.to(b, { x: -60, duration: .16, ease: "power2.in" }, t + .45); tl.set(b, { opacity: 0 }, t + .61); } };
};
// carro: o bloco que ganha rodas e anda sozinho. rodas() monta; anda(t, dx, dura) gira as rodas o que a distância pede.
// Desenhe o chão até passar da borda da tela: se ele acaba antes, o carro termina no ar.
const mpCarro = (id, texto) => {
  const e = mpEl(id), R = '<svg viewBox="0 0 96 96" width="96" height="96"><circle cx="48" cy="48" r="42" fill="#161616"/><circle cx="48" cy="48" r="20" fill="#fff"/><path d="M48 28v40M28 48h40" stroke="#ee6839" stroke-width="9"/></svg>';
  e.classList.add("mp-p", "mp-carro"); e.innerHTML = `<div class="ro" style="left:66px">${R}</div><div class="ro" style="left:358px">${R}</div><div class="cx">${texto}</div>`;
  const O = Array.from(e.querySelectorAll(".ro"));
  return { rodas: (t) => O.forEach((r, k) => mpFT(r, t + k * .14, { opacity: 0, scale: .1, y: -20 }, { opacity: 1, scale: 1, y: 0 }, .24, "back.out(2.4)")),
    anda: (t, dx, dura) => { tl.to(e, { x: -34, duration: .16, ease: "power2.out" }, t - .16); tl.to(e, { x: dx, duration: dura, ease: "power1.in" }, t); O.forEach((r) => { tl.to(r, { rotation: -40, duration: .16 }, t - .16); tl.to(r, { rotation: dx / (Math.PI * 84) * 360, duration: dura, ease: "power1.in" }, t); }); } };
};
