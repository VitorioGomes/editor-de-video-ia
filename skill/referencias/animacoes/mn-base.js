// Base do Estilo Motion (a mesa de projeto): entra no script do palco com o comentário "#inclui mn-base.js", depois do mo-base.js
// (que traz T, digita, cursor, impacto, conjunto, vai e conta). O palco é um bloco só, do início ao fim do vídeo. Ids sem o $ID.
const pega = (i) => typeof i === "string" ? document.getElementById("$ID" + i) : i;
const todos = (sel, raiz) => Array.from((raiz ? pega(raiz) : pega("c")).querySelectorAll(sel));
todos(".mn-cur").forEach((c) => { c.innerHTML = '<svg viewBox="0 0 26 30"><path d="M2 2 L2 24 L8 18.5 L12.5 28 L16.5 26.2 L12.2 17 L20.5 17 Z" fill="#161b33" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"/></svg>'; });
// ---- câmera: um objeto guarda o centro, o tamanho e o giro; o mundo é redesenhado a cada quadro. Com texto para ler na tela, ela fica parada
const cam = { x: 540, y: 960, s: 1, r: 0 };
const foca = () => { pega("w").style.transform = `translate(540px,960px) scale(${cam.s}) rotate(${cam.r}deg) translate(${-cam.x}px,${-cam.y}px)`; };
foca();
// viaja: vai para a estação que começa em (x, y) na folha. Afasta um pouco, gira de leve e chega. Comece uns 0,34 s antes da palavra
const viaja = (t, x, y, d = .75) => {
  ["x", "y"].forEach((e) => tl.to(cam, { [e]: (e === "x" ? x + 540 : y + 960), duration: d, ease: "expo.inOut", onUpdate: foca }, t));
  tl.to(cam, { s: .8, r: 1.6, duration: d * .5, ease: "power2.in", onUpdate: foca }, t);
  tl.to(cam, { s: 1, r: 0, duration: d * .5, ease: "power2.out", onUpdate: foca }, t + d * .5);
};
// abre: mostra a folha inteira no pedido final. (x, y) é o centro, em px da folha, e s o tamanho (0,36 mostra 2 colunas e 3 fileiras).
// Escolha o y para as fileiras caírem nos vãos: a legenda ocupa de y 498 a 610 da tela, e a caixa de comentário, de 1166 a 1330. As cotas somem, porque ficam miúdas
const abre = (t, x, y, s, d = .8) => { tl.to(todos(".mn-folha .mn-cota"), { opacity: 0, duration: .2 }, t); tl.to(cam, { x, y, s, r: 0, duration: d, ease: "expo.inOut", onUpdate: foca }, t); };
// folha: o papel com a grade e as cotas, por trás de tudo. colunas = os x das cotas; de/ate = a altura coberta pelas estações
const folha = (id, larg, alt, colunas = [-150, 1180, 2450]) => {
  const f = pega(id); f.className = "mn-folha"; f.style.cssText = `left:-2160px;top:-2160px;width:${larg + 4320}px;height:${alt + 4320}px`;
  let h = ""; for (let y = -270; y <= alt; y += 270) colunas.forEach((x) => { h += `<div class="mn-cota" style="left:${x + 2160}px;top:${y + 2166}px">${String((y + 270) / 54).padStart(3, "0")}</div>`; });
  f.innerHTML = h;
};
// ---- a mão na folha
// risca: a caneta desenha o traço (path, ellipse, line), em "d" segundos
const risca = (id, t, d = .4, ease = "power2.inOut") => { const p = pega(id), n = Math.ceil(p.getTotalLength()) + 2; p.style.strokeDasharray = n + " " + (n + 40); p.style.strokeDashoffset = n + 20; tl.fromTo(p, { strokeDashoffset: n + 20 }, { strokeDashoffset: 0, duration: d, ease }, t); };
// percorre: leva um desenho por cima de um traço, com o pé dele na linha (um carrinho no trilho, um boneco que risca o próprio caminho).
// de e ate: o trecho do traço, de 0 a 1; pula: a altura do passo, em px (0 desliza); centro: true leva pelo meio, e não pelo pé (o .mn-disco). O alvo é um <div style="position:absolute"> com o desenho dentro,
// na mesma estação do traço; ele começa no "de" da primeira chamada. Para o desenho abrir o caminho, use risca() no mesmo t, com a mesma duração e o mesmo ease
const percorre = (alvo, traco, t, d, { de = 0, ate = 1, ease = "power2.inOut", pula = 0, centro = false } = {}) => {
  const el = pega(alvo), c = pega(traco), L = c.getTotalLength(), o = { v: de }; let pe = el.querySelector(":scope > .mn-pe");
  const poe = () => { const q = c.getPointAtLength(L * o.v), h = pula ? Math.abs(Math.sin(o.v * L / 34)) * pula : 0; pe.style.transform = `translate(${q.x.toFixed(2)}px,${(q.y - h).toFixed(2)}px) translate(-50%,${centro ? -50 : -100}%)`; };
  if (!pe) { pe = document.createElement("div"); pe.className = "mn-pe"; pe.style.cssText = "position:absolute;left:0;top:0;width:max-content;will-change:transform"; pe.append(...el.childNodes); el.appendChild(pe); el.style.left = el.style.top = "0px"; poe(); }
  tl.fromTo(o, { v: de }, { v: ate, duration: d, ease, onUpdate: poe, immediateRender: false }, t);
};
// ferrovia: desenha um trilho, com dormentes, por cima de um caminho (d). A caneta revela com risca(id, t, dura), e percorre(alvo, id, ...) leva algo por ele.
// alvo: um <div> vazio da estação, com position:absolute;left:0;top:0; id: o nome do traço, novo no palco
const ferrovia = (alvo, id, d) => {
  const reto = 'style="stroke-linecap:butt"', faixa = (cor, larg, extra = "") => `<path d="${d}" stroke="${cor}" stroke-width="${larg}" ${extra} ${reto}/>`;
  pega(alvo).innerHTML = `<svg class="mn-tr" style="left:0;top:0" width="1080" height="1920"><defs><mask id="$IDk_${id}" maskUnits="userSpaceOnUse" x="-60" y="-60" width="1200" height="2040"><path id="$ID${id}" d="${d}" stroke="#fff" stroke-width="80" ${reto}/></mask></defs><g mask="url(#$IDk_${id})">${faixa("color-mix(in srgb, var(--caneta) 38%, var(--papel))", 54, 'stroke-dasharray="11 23"')}${faixa("var(--tinta)", 30)}${faixa("var(--papel)", 16)}</g></svg>`;
};
// ---- pastas e notas
// pastinha: o HTML de uma pasta, para pôr dentro de um <div style="position:absolute" id="$IDx">. O nome comprido encolhe até caber.
// folhas: o que está dentro, cada uma num <div class="fo" style="left;top;width;height">; suba a folha com y negativo para ela sair da pasta
const pastinha = (w, h, nome = "", { folhas = "", max = 40 } = {}) => `<div class="mn-pasta" style="width:${w}px;height:${h}px"><div class="ab"></div><div class="bk"></div><div class="mi">${folhas}</div><div class="fr"><i class="ve"></i><i class="am"></i>${nome ? `<p style="font-size:${Math.min(max, (w - 34) / (nome.length * .465)).toFixed(1)}px">${nome}</p>` : ""}</div></div>`;
// destampa: a frente recua um pouco e tomba. angulo: de -20 (pasta grande) a -34 (pequena)
const destampa = (id, t, angulo = -28, d = .34) => { const f = pega(id).querySelector(".fr"); tl.set(f, { transformPerspective: 1700 }, 0); tl.to(f, { keyframes: [{ rotationX: 5, duration: .09, ease: "power1.out" }, { rotationX: angulo, duration: d, ease: "back.out(1.6)" }] }, t); };
// realca: o marca-texto corre pela frente da pasta, e ela vira a que está em jogo
const realca = (id, t) => { const p = pega(id), k = (s) => p.querySelector(s); tl.fromTo(k(".am"), { scaleX: 0 }, { scaleX: 1, duration: .28, ease: "power2.inOut" }, t); tl.set(k(".fr"), { color: "#161b33" }, t + .1); tl.set([k(".bk"), k(".ab")], { backgroundColor: "color-mix(in srgb, var(--marca) 84%, #000)" }, t + .14); };
// esmaece: a pasta sai do foco, e o nome continua legível (com opacity, o branco em cima do azul claro reprova no check)
const esmaece = (id, t, d = .3) => { const p = pega(id), k = (s) => p.querySelector(s); tl.to(k(".ve"), { opacity: .68, duration: d }, t); tl.to([k(".bk"), k(".ab")], { opacity: .4, duration: d }, t); tl.to(k(".fr"), { color: "#4a5280", duration: d }, t); };
// mural: muitas notas pequenas numa grade (colunas x linhas), desenhadas num canvas: centenas não pesam no render. Mostra a quantidade de verdade.
// alvo: um <div style="position:absolute;left;top"> vazio; W e H: o tamanho na tela. clara: na folha azul. de: (x, y) => ({ x, y, t }), de onde cada nota sai
// e a vez dela (0 a 1), para nascerem das pastas; sem ele, sobem de baixo. Devolve uma função: m(t, d, { chega: [0, 1] }) enche; { forca: [1, .4] } apaga;
// { fecha: [0, 1] } fecha em onda; { leitura: [0, 1.15] } passa uma faixa de marca-texto de cima a baixo
const mural = (alvo, W, H, colunas, linhas, { clara = false, de = null } = {}) => {
  const k = 1.6, c = document.createElement("canvas"), cor = (v) => getComputedStyle(pega("c")).getPropertyValue(v).trim() || "#ffe14d"; c.width = W * k; c.height = (H + 40) * k; c.style.cssText = `display:block;width:${W}px;height:${H + 40}px`; pega(alvo).appendChild(c);
  const g = c.getContext("2d"), cw = W / colunas, ch = H / linhas, nw = cw * .72, nh = ch * .8, st = { chega: 1, forca: 1, fecha: 0, leitura: -1 }, vistos = new Set(), N = [], marcaTexto = cor("--marca");
  for (let i = 0; i < colunas * linhas; i++) { const x = (i % colunas + .5) * cw, y = (Math.floor(i / colunas) + .5) * ch, o = de ? de(x, y) : { x, y: y + 260, t: i / (colunas * linhas) }; N.push({ x, y, ox: o.x, oy: o.y, t: o.t * .62 + ((i * 7919) % 101) / 1010 }); }
  const pinta = () => {
    g.setTransform(k, 0, 0, k, 0, 0); g.clearRect(0, 0, W, H + 40);
    N.forEach((b) => {
      let q = Math.min(1, Math.max(0, (st.chega - b.t) / .28)); if (q <= 0) return; q = 1 - Math.pow(1 - q, 3);
      const x = b.ox + (b.x - b.ox) * q, y = b.oy + (b.y - b.oy) * (q * q * (3 - 2 * q)), w = nw * (.5 + .5 * q), h = nh * (.5 + .5 * q), f = (st.fecha * 1.3 - b.x / W) / .3 > .5, l = st.leitura >= 0 && Math.abs(b.y / H - st.leitura) < .11;
      g.globalAlpha = Math.min(1, q * 3) * (l ? 1 : st.forca); g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, Math.min(4, w * .16)); g.lineWidth = h > 16 ? 2 : 1.4;
      g.fillStyle = l ? marcaTexto : clara ? `rgba(255,255,255,${f ? .45 : .1})` : f ? "#9aa5d2" : "#fff"; g.strokeStyle = clara ? "rgba(255,255,255,.85)" : f ? "#7682ba" : "#6f7cba"; g.fill(); g.stroke();
      if (!f && !clara && h > 9) { g.fillStyle = "#8f9acb"; for (let j = 0; j < (h > 20 ? 3 : 2); j++) g.fillRect(x - w * .3, y - h * .26 + j * h * .24, w * (j === 2 ? .36 : .6), Math.max(1.4, h * .08)); }
    });
  };
  pinta();
  return (t, d, props, ease = "none") => { const a = {}, b = {}; Object.entries(props).forEach(([p, [x, y]]) => { a[p] = x; b[p] = y; if (!vistos.has(p)) { vistos.add(p); st[p] = p === "leitura" ? -1 : x; } }); pinta(); tl.fromTo(st, a, { ...b, duration: d, ease, immediateRender: false, onUpdate: pinta }, t); };
};
// ---- procurar, organizar e agendar
// varredura: um feixe gira em volta de um centro e acende um ponto cada vez que passa por ele. No tempo "ate", todos estão acesos, e o feixe some.
// alvo: um <div class="mn-var" style="position:absolute;left;top"> vazio, no centro; R: o raio; n: quantos pontos (o número de verdade).
// ja: quantos já começam acesos; volta: segundos por giro; miolo: o raio livre no meio, para um símbolo; onde: (x, y) => true onde pode haver ponto
// (um mapa, um desenho), contados do centro. conta: o id de um texto que mostra quantos estão acesos naquele instante, sem inventar número.
// Devolve os pontos ({ x, y, t, el }), na ordem em que acendem, para pendurar etiquetas neles
const varredura = (alvo, R, n, t, ate, { volta = 1.5, de = 250, ja = 0, miolo = 74, onde = null, conta = null } = {}) => {
  const a = pega(alvo), P = [], caixa = (r) => `left:${-r}px;top:${-r}px;width:${2 * r}px;height:${2 * r}px`; let s = 20261, vao = R * 1.25 / Math.sqrt(n); const r = () => (s = s * 16807 % 2147483647) / 2147483647;
  for (let g = 1; P.length < n && g < 90000; g++) { if (g % 6000 === 0) vao *= .8; const w = r() * 6.2832, d = miolo + Math.sqrt(r()) * (R - 16 - miolo), x = Math.cos(w) * d, y = Math.sin(w) * d; if ((onde && !onde(x, y)) || P.some((q) => Math.hypot(q.x - x, q.y - y) < vao)) continue; P.push({ x, y, g: (Math.atan2(x, -y) * 180 / Math.PI - de + 720) % 360 / 360 * volta }); }
  if (P.length < n) throw new Error(`varredura: só couberam ${P.length} de ${n} pontos; aumente o raio ou a área do "onde"`);
  P.forEach((q, i) => { q.t = i < ja ? t - 1 : Math.min(ate, t + q.g + volta * Math.floor(r() * (Math.floor(Math.max(0, ate - t - q.g) / volta) + 1))); }); P.sort((x, y) => x.t - y.t); if (n > ja) P[n - 1].t = ate;
  a.innerHTML = [1, .675, .35].map((k) => `<div class="an" style="${caixa(R * k)}"></div>`).join("") + `<div class="fx" style="${caixa(R)}"></div>` + P.map((q) => `<div class="pt" style="left:${q.x.toFixed(1)}px;top:${q.y.toFixed(1)}px"><u></u><i></i></div>`).join("");
  const fx = a.querySelector(".fx"); tl.fromTo(fx, { rotation: de }, { rotation: de + 360 * (ate + .6 - t) / volta, duration: ate + .6 - t, ease: "none" }, t); tl.to(fx, { opacity: 0, duration: .5 }, ate + .1);
  todos(".pt", a).forEach((e, i) => { const q = P[i], [u, d] = e.children; q.el = e; if (q.t < t) return; tl.fromTo(d, { scale: 0 }, { scale: 1, duration: .34, ease: "back.out(2.6)" }, q.t); tl.fromTo(u, { scale: 1, opacity: .95 }, { scale: 3.4, opacity: 0, duration: .7, ease: "power2.out", immediateRender: false }, q.t); });
  if (conta) { const c = pega(conta), o = { v: t }; c.textContent = ja; tl.fromTo(o, { v: t }, { v: ate, duration: ate - t, ease: "none", onUpdate: () => { c.textContent = P.filter((q) => q.t <= o.v + .001).length; } }, t); tl.to(c, { keyframes: [{ scale: 1.18, duration: .08 }, { scale: 1, duration: .24, ease: "back.out(3)" }], transformOrigin: "50% 60%" }, ate); }
  return P;
};
// colunas: um quadro de colunas com fichas (um funil, uma fila de pedidos, a fazer e feito). alvo: um <div style="position:absolute;left;top"> vazio.
// q.ficha(c, l, html) põe uma ficha na coluna c, linha l, e devolve o elemento; q.passa(ficha, c, l, t) leva a ficha até lá, em arco, e ela achata ao chegar.
// levada: true é a ficha arrastada por alguém: levanta e inclina (ponha o cursor junto, no mesmo tempo). Sem isso, ela anda sozinha.
// Contraste que ensina: o que o sistema faz anda sozinho; o que é da pessoa, o cursor leva. Suba as de baixo com outro q.passa(), para não sobrar buraco.
// q.nome(c, t, some): o marca-texto no nome da coluna, na hora da fala; em "some" ele sai
const colunas = (alvo, nomes, { W = 892, H = 640, vao = 14, alto = 122, letra = 35 } = {}) => {
  const a = pega(alvo), w = (W - vao * (nomes.length - 1)) / nomes.length, X = (c) => c * (w + vao) + 12, Y = (l) => 100 + l * (alto + 12);
  a.innerHTML = nomes.map((n, c) => `<div class="mn-col" style="left:${c * (w + vao)}px;width:${w}px;height:${H}px"><p style="font-size:${Math.min(letra, (w - 16) / (n.length * .56)).toFixed(1)}px"><span class="mn-m"><i></i>${n}</span></p></div>`).join("");
  return {
    ficha: (c, l, html = "") => { const f = document.createElement("div"); f.className = "mn-ficha"; f.style.cssText = `left:${X(c)}px;top:${Y(l)}px;width:${w - 24}px;height:${alto}px`; f.innerHTML = html; f.lugar = [X(c), Y(l)]; a.appendChild(f); return f; },
    passa: (f, c, l, t, d = .7, { levada = false } = {}) => { const x = X(c) - f.lugar[0], y = Y(l) - f.lugar[1], muda = x !== (f.x ?? 0); f.x = x; if (!muda) return tl.to(f, { y, duration: d, ease: "back.out(1.3)" }, t);
      tl.set(f, { zIndex: 9 }, t); tl.to(f, { scale: 1.08, rotation: levada ? 4 : 0, duration: .12, ease: "sine.out" }, t); tl.to(f, { x, duration: d - .12, ease: "power2.inOut" }, t + .12); tl.to(f, { y: y + 54, duration: (d - .12) / 2, ease: "sine.out" }, t + .12); tl.to(f, { y, duration: (d - .12) / 2, ease: "power2.inOut" }, t + .12 + (d - .12) / 2);
      tl.to(f, { keyframes: [{ scaleX: 1.14, scaleY: .9, rotation: 0, duration: .07 }, { scaleX: 1, scaleY: 1, duration: .22, ease: "back.out(2.4)" }] }, t + d); tl.set(f, { zIndex: 1 }, t + d + .3); },
    nome: (c, t, some = null) => { const m = a.children[c].querySelector("i"); marca(m, t); if (some !== null) tl.to(m, { opacity: 0, duration: .16 }, some); },
  };
};
// regua: uma régua de tempo, com marcos que pousam e mudam de lugar (mensagens agendadas, posts do dia, etapas de uma obra).
// alvo: um <div style="position:absolute;left;top"> vazio; W: a largura; max: o último valor; passo: de quanto em quanto há número.
// g.marco(v, html, t) faz um marco pousar no valor v; g.muda(marcos, valores, t) leva todos para os valores novos, com um pulinho: o intervalo se abre ou se fecha à vista
const regua = (alvo, W, max, { passo = 5, unidade = "min" } = {}) => {
  const a = pega(alvo), X = (v) => 26 + v * (W - 74) / max; a.style.height = "104px"; a.innerHTML = `<div class="mn-regua" style="width:${W}px;height:104px">${Array.from({ length: max + 1 }, (_, v) => `<i style="left:${X(v) - 2}px;height:${v % passo ? 24 : 42}px"></i>${v % passo ? "" : `<p style="left:${X(v) - (v ? 22 : 8)}px">${v}${v ? "" : " " + unidade}</p>`}`).join("")}</div>`;
  return {
    marco: (v, html, t, larg = 60) => { const e = document.createElement("div"); e.className = "mn-marco"; e.v = v; e.style.cssText = `left:${X(v) - larg / 2}px;bottom:110px;width:${larg}px;opacity:0`; e.innerHTML = html; a.appendChild(e); tl.set(e, { opacity: 1 }, t); tl.fromTo(e, { x: -50 }, { x: 0, duration: .3, ease: "power2.out" }, t); tl.fromTo(e, { y: -130 }, { y: 0, duration: .3, ease: "power2.in" }, t); tl.to(e, { keyframes: [{ scaleX: 1.2, scaleY: .78, duration: .06 }, { scaleX: 1, scaleY: 1, duration: .18, ease: "back.out(2.5)" }] }, t + .3); return e; },
    muda: (marcos, valores, t, d = .62) => marcos.forEach((e, k) => { const i = t + (marcos.length - 1 - k) * .035, x = X(valores[k]) - X(e.v); if (!x && !k) return; tl.to(e, { x, duration: d, ease: "back.inOut(1.2)" }, i); tl.to(e, { y: -46, duration: d / 2, ease: "sine.out", yoyo: true, repeat: 1 }, i); }),
  };
};
// chave: o desenho de uma chave deitada, com a ponta para cima, para juntar o que está embaixo sob um nome só: <path d="..."> e risca().
// Num conjunto montado no script: svg.innerHTML = `<path id="$IDa" d="${chave(98, 524, 446)}" stroke="var(--caneta)" stroke-width="11"/>`
const chave = (x0, x1, y, h = 64) => { const m = (x0 + x1) / 2, k = Math.min(80, (x1 - x0) / 5), t = y - h * .53; return `M${x0} ${y} C${x0} ${y - h * .78} ${x0 + k * .5} ${t} ${x0 + k * 1.5} ${t} C${m - k * .3} ${t} ${m} ${t - 4} ${m} ${y - h} C${m} ${t - 4} ${m + k * .3} ${t} ${x1 - k * 1.5} ${t} C${x1 - k * .5} ${t} ${x1} ${y - h * .78} ${x1} ${y}`; };
// rascunha: escreve um texto, com o cursor andando junto, apaga letra por letra e deixa o cursor piscando (quem não sabe o que dizer); com "novo", escreve outro no lugar.
// id: o <span> do texto, com <i class="mn-caret" id="$IDidc"> logo depois. t: quando escreve; apaga: quando começa a apagar; some: quando o cursor para e some
const rascunha = (id, t, apaga, { novo = "", some = null, cada = .026 } = {}) => {
  const e = pega(id), c = pega(id + "c"), poe = (tx) => { const s = document.createElement("span"); s.innerHTML = [...tx].map((l) => `<span style="display:none;white-space:pre">${l}</span>`).join(""); return s; }, a = poe(e.textContent), b = poe(novo); e.textContent = ""; e.append(a, b);
  tl.set([...a.children], { display: "inline", stagger: cada }, t); const fim = apaga + a.children.length * .018; tl.set([...a.children].reverse(), { display: "none", stagger: .018 }, apaga); if (novo) tl.set([...b.children], { display: "inline", stagger: cada }, fim + .3);
  const p = novo ? fim + .4 + novo.length * cada : fim + .1, ate = some ?? t0 + D; for (let k = p; k < ate - .11; k += .44) { tl.set(c, { opacity: 0 }, k); tl.set(c, { opacity: 1 }, k + .22); } if (some !== null) tl.set(c, { opacity: 0 }, some);
};
// ---- montar: o lugar vazio, a peça que cai nele, o papel que vira de costas
// vaga: o lugar vazio aparece, tracejado como numa planta. <div class="mn-vaga" id="$IDv" style="left;top;width;height"></div>
const vaga = (id, t) => tl.fromTo(pega(id), { opacity: 0, scale: .92 }, { opacity: 1, scale: 1, duration: .26, ease: "back.out(1.6)" }, t);
// encaixa: a peça vem de cima, um pouco torta, bate no lugar em t, achata e assenta. vazio: o id da vaga, que some na batida. A peça tem o mesmo left, top, width e height dela
const encaixa = (id, t, { vazio = null, y = -170, giro = -5 } = {}) => { const e = pega(id), s = getComputedStyle(e).boxShadow; tl.set(e, { opacity: 1 }, t - .24);
  tl.fromTo(e, { y, rotation: giro, scale: 1.08, boxShadow: "0px 34px 60px rgba(22,27,51,.34)" }, { y: 0, rotation: 0, scale: 1, duration: .24, ease: "power2.in" }, t - .24); tl.to(e, { keyframes: [{ scaleX: 1.035, scaleY: .93, duration: .06 }, { scaleX: 1, scaleY: 1, duration: .2, ease: "back.out(2.6)" }], transformOrigin: "50% 100%" }, t); tl.to(e, { boxShadow: s === "none" ? "0px 0px 0px rgba(22,27,51,0)" : s, duration: .2 }, t); if (vazio) tl.to(pega(vazio), { opacity: 0, duration: .08 }, t); };
// verso: o cartão vira de costas, e atrás dele está outra coisa (a conta que vira o sistema, a pergunta que vira a resposta).
// <div class="mn-faces" id="$IDx" style="left;top;width;height"><div>frente</div><div>costas</div></div>
const verso = (id, t, d = .57) => { const e = pega(id), [a, b] = e.children; tl.set([a, b], { transformPerspective: 1500 }, 0); tl.to(e, { scale: 1.05, duration: .1, ease: "sine.out" }, t - .1);
  tl.to(a, { rotationY: 90, duration: d * .3, ease: "power2.in" }, t); tl.set(a, { opacity: 0 }, t + d * .3); tl.set(b, { opacity: 1 }, t + d * .3); tl.fromTo(b, { rotationY: -90 }, { rotationY: 0, duration: d * .7, ease: "back.out(1.5)" }, t + d * .3); tl.to(e, { scale: 1, duration: .3, ease: "back.out(2)" }, t + d * .35); };
// rabisco: o "d" de um risco em ziguezague que cobre uma área de w x h, para cancelar algo com o marca-texto: <path d="..." stroke="var(--marca)" stroke-width="50"/> num svg com mix-blend-mode: multiply, e risca()
const rabisco = (w, h) => `M${w * .1} ${h * .2} L${w * .9} ${h * .14} L${w * .12} ${h * .5} L${w * .9} ${h * .41} L${w * .1} ${h * .84} L${w * .91} ${h * .77}`;
// ---- muita coisa, e o pouco que se usa
// botoes: uma grade de botões (funções de um programa, itens de um cardápio, matérias de um curso). alvo: um <div style="position:absolute;left;top"> vazio. ficam: as posições dos que se usam.
// b.chega(t) enche a grade em onda; b.apaga(t) apaga os outros; b.acende(t) marca os que ficam, um por vez; b.sobram(t, y) tira o resto e põe os que ficam em fila, grandes, na altura y.
// icone(i): o svg de cada um (viewBox 60 x 60, traço em currentColor); sem ele, desenhos simples. b.el(i) devolve um botão. Ao lado, escreva a conta de verdade ("3 de 42")
const botoes = (alvo, colunas, linhas, ficam, { W = 846, H = 702, icone = null } = {}) => {
  const a = pega(alvo), cw = W / colunas, ch = H / linhas, w = cw * .88, h = ch * .86, n = colunas * linhas, X = (i) => (i % colunas) * cw, Y = (i) => Math.floor(i / colunas) * ch, onda = (i) => i % colunas + Math.floor(i / colunas);
  const D = ["M10 14 H50 M10 30 H50 M10 46 H34", "M12 12 H48 V48 H12 Z", "M30 8 A22 22 0 1 0 30 52 A22 22 0 1 0 30 8 Z", "M12 48 V30 M30 48 V12 M48 48 V22", "M8 44 L24 26 L36 38 L52 16", "M30 10 V50 M10 30 H50", "M12 20 L30 42 L48 20"], ic = icone ?? ((i) => `<svg viewBox="0 0 60 60" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="${D[(i * 3 + Math.floor(i / colunas)) % 7]}"/></svg>`);
  a.innerHTML = Array.from({ length: n }, (_, i) => `<div class="mn-botao" style="left:${X(i).toFixed(1)}px;top:${Y(i).toFixed(1)}px;width:${w.toFixed(1)}px;height:${h.toFixed(1)}px">${ic(i)}</div>`).join(""); const E = [...a.children], fora = E.map((_, i) => i).filter((i) => !ficam.includes(i));
  return { el: (i) => E[i],
    chega: (t) => E.forEach((e, i) => tl.fromTo(e, { opacity: 0, scale: .4 }, { opacity: 1, scale: 1, duration: .26, ease: "back.out(1.8)" }, t + onda(i) * .04)),
    apaga: (t) => fora.forEach((i) => tl.to(E[i], { opacity: .2, scale: .92, duration: .2 }, t + onda(i) * .07)),
    acende: (t, cada = .15) => ficam.forEach((i, k) => { tl.to(E[i], { backgroundColor: getComputedStyle(pega("c")).getPropertyValue("--marca").trim() || "#ffe14d", color: "#161b33", duration: .1 }, t + k * cada); tl.to(E[i], { keyframes: [{ scale: 1.24, duration: .1 }, { scale: 1.1, duration: .22, ease: "back.out(2.4)" }] }, t + k * cada); }),
    sobram: (t, y) => { const f = Math.min(2.3, W / ficam.length / w * .84); fora.forEach((i) => tl.to(E[i], { opacity: 0, y: 60, duration: .2, ease: "power2.in" }, t + ((i * 7) % 11) * .012)); ficam.forEach((i, k) => { tl.to(E[i], { x: W * (k + .5) / ficam.length - w / 2 - X(i), duration: .5, ease: "back.inOut(1.2)" }, t + .14 + k * .05); tl.to(E[i], { y: y - Y(i), scale: f, duration: .5, ease: "power3.inOut" }, t + .14 + k * .05); }); } };
};
// ---- marcar um dia, e o compromisso cair na semana
// mes: o calendário de um mês de verdade (o dia da semana sai da data). alvo: um <div style="position:absolute;left;top"> vazio; m: de 1 a 12; livres: (dia, diaDaSemana) => true nos que se pode escolher.
// c.chega(t) enche os dias; c.escolhe(dia, t) marca um; c.lugar(dia) devolve [x, y] do meio dele, contado do alvo, para levar o cursor até lá
const mes = (alvo, ano, m, { W = 560, livres = (d, s) => s > 0 && s < 6 } = {}) => {
  const a = pega(alvo), p = W / 7, k = p * .84, s1 = new Date(ano, m - 1, 1).getDay(), n = new Date(ano, m, 0).getDate(), nome = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"][m - 1], X = (d) => (d + s1 - 1) % 7 * p, Y = (d) => p * 1.62 + Math.floor((d + s1 - 1) / 7) * p * .94;
  a.innerHTML = `<div class="mn-mes" style="font-size:${(p * .4).toFixed(1)}px"><p style="left:${p * .1}px;top:0;font-size:${(p * .5).toFixed(1)}px">${nome} de ${ano}</p>${["D", "S", "T", "Q", "Q", "S", "S"].map((l, i) => `<p class="ds" style="left:${i * p}px;top:${p * .96}px;width:${k}px">${l}</p>`).join("")}${Array.from({ length: n }, (_, i) => `<b style="left:${X(i + 1)}px;top:${Y(i + 1)}px;width:${k}px;height:${k}px;line-height:${k}px"${livres(i + 1, (i + s1) % 7) ? ' class="livre"' : ""}>${i + 1}</b>`).join("")}</div>`;
  const B = [...a.querySelectorAll("b")];
  return { lugar: (d) => [X(d) + k / 2, Y(d) + k / 2], chega: (t) => B.forEach((e, i) => tl.fromTo(e, { opacity: 0, scale: .4 }, { opacity: 1, scale: 1, duration: .24, ease: "back.out(1.8)" }, t + i * .012)),
    escolhe: (d, t) => { const e = B[d - 1]; tl.to(e, { backgroundColor: getComputedStyle(pega("c")).getPropertyValue("--caneta").trim() || "#2746ff", color: "#fff", duration: .08 }, t); tl.to(e, { keyframes: [{ scale: .88, duration: .07 }, { scale: 1.1, duration: .12 }, { scale: 1, duration: .16, ease: "back.out(2.4)" }] }, t); } };
};
// semana: a semana em colunas, com as horas ao lado. dias: ["seg 11", "ter 12", ...]; h0 e h1: a primeira e a última hora.
// s.ocupa([[coluna, hora, duração], ...], t) põe o que já estava marcado, em cinza e sem nome; s.cai(coluna, hora, duração, texto, t) solta o compromisso novo: ele cai de cima, achata em t e cresce um pouco, para ser lido
const semana = (alvo, dias, h0, h1, { W = 892, H = 620 } = {}) => {
  const a = pega(alvo), x0 = 92, cw = (W - x0) / dias.length, alto = 64, hh = (H - alto) / (h1 - h0 + .25), X = (c) => x0 + c * cw, Y = (h) => alto + (h - h0) * hh, bloco = (cl, c, h, d, tx = "") => { const e = document.createElement("div"); e.className = cl; e.style.cssText = `left:${X(c) + 6}px;top:${Y(h) + 3}px;width:${cw - 12}px;height:${d * hh - 6}px`; e.innerHTML = tx; a.firstElementChild.appendChild(e); return e; };
  a.innerHTML = `<div class="mn-semana" style="width:${W}px;height:${H}px">${dias.map((d, c) => `<p style="left:${X(c)}px;top:12px;width:${cw}px;text-align:center">${d}</p><i style="left:${X(c)}px;top:${alto}px;bottom:0;width:2px"></i>`).join("")}${Array.from({ length: h1 - h0 + 1 }, (_, k) => `<p class="ho" style="left:14px;top:${Y(h0 + k) - 2}px">${h0 + k}h</p><i style="left:${x0}px;right:0;top:${Y(h0 + k)}px;height:2px"></i>`).join("")}</div>`;
  return { ocupa: (L, t) => L.forEach(([c, h, d], k) => tl.fromTo(bloco("mn-ocupado", c, h, d), { opacity: 0, scale: .7 }, { opacity: 1, scale: 1, duration: .26, ease: "back.out(1.6)" }, t + k * .04)),
    cai: (c, h, d, texto, t, { cresce: g = 1.24 } = {}) => { const e = bloco("mn-marcado", c, h, d, `<p>${texto}</p>`); tl.fromTo(e, { opacity: 0 }, { opacity: 1, duration: .08 }, t - .3); tl.fromTo(e, { y: -Y(h) - 60, scale: 1.3 }, { y: 0, scale: 1, duration: .3, ease: "power2.in" }, t - .3); tl.to(e, { keyframes: [{ scaleX: 1.14, scaleY: .76, duration: .07 }, { scaleX: 1, scaleY: 1, duration: .24, ease: "back.out(2.8)" }] }, t); tl.to(e, { scale: g, duration: .32, ease: "back.out(1.8)" }, t + .38); return e; } };
};
// marca: o marca-texto corre da esquerda para a direita, na hora em que a palavra é falada
const marca = (id, t, d = .28) => tl.fromTo(pega(id), { scaleX: 0 }, { scaleX: 1, duration: d, ease: "power2.inOut" }, t);
const moldura = (id, t, d = .4) => { tl.set(pega(id), { opacity: 1 }, t); tl.fromTo(pega(id), { scaleX: .04, scaleY: .04 }, { scaleX: 1, scaleY: 1, duration: d, ease: "power3.out" }, t); };
const sobe = (id, t, y = 60, d = .4) => tl.fromTo(pega(id), { opacity: 0, y }, { opacity: 1, y: 0, duration: d, ease: "power3.out" }, t);
const some = (ids, t, y = -40) => tl.to(ids.map(pega), { opacity: 0, y, duration: .2, ease: "power2.in" }, t);
// cabeca: o número cai e achata em t, cada palavra do nome entra no seu tempo, e a linha de apoio vem depois.
// O número e a primeira peça da estação já estão na tela quando a câmera chega (t = a palavra que abre a parte, menos 0,1)
const cabeca = (num, nome, apoio, t, tempos) => {
  impacto("#$ID" + num, t, { de: 1.8, giro: -12 });
  todos(".w", nome).forEach((w, k) => tl.fromTo(w, { opacity: 0, y: 40, scale: .9 }, { opacity: 1, y: 0, scale: 1, duration: .3, ease: "back.out(1.9)" }, tempos[Math.min(k, tempos.length - 1)]));
  if (apoio) tl.fromTo(pega(apoio), { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: .3, ease: "power3.out" }, tempos[tempos.length - 1] + .22);
};
// clipe: um vídeo de verdade tocando dentro de um elemento da folha (com overflow: hidden), a 30 imagens por segundo. As imagens vêm em folhas de
// col x col quadros, em assets/img/ da montagem: ffmpeg -i video.mp4 -vf "fps=30,scale=W:H,tile=5x5" -q:v 3 nome-%02d.jpg
// alvo: id ou elemento; nome: o começo do nome dos arquivos; W e H: o tamanho na tela; n: quantos quadros; t: quando começa.
// plano (opcional): trechos [quando, do quadro, ao quadro, duração], para começar no meio, rebobinar ou acelerar; sem a duração, toca na velocidade normal
const clipe = (alvo, nome, W, H, n, t, { col = 5, plano = null } = {}) => {
  const el = pega(alvo), p = col * col, ims = [], st = { f: 0 }; let atual = -1;
  for (let k = 0; k < Math.ceil(n / p); k++) { const m = document.createElement("img"); m.decoding = "sync"; m.alt = ""; m.src = `assets/img/${nome}-${String(k + 1).padStart(2, "0")}.jpg`; m.style.cssText = `position:absolute;left:0;top:0;max-width:none;display:block;visibility:hidden;width:${W * col}px;height:${H * col}px`; el.appendChild(m); ims.push(m); }
  const pinta = () => { const f = Math.min(n - 1, Math.max(0, Math.floor(st.f + .001))); if (f === atual) return; atual = f; const s = Math.floor(f / p), k = f % p; ims.forEach((m, i) => { m.style.visibility = i === s ? "visible" : "hidden"; }); ims[s].style.transform = `translate(${-(k % col) * W}px,${-Math.floor(k / col) * H}px)`; };
  if (plano) st.f = plano[0][1]; pinta();
  (plano ?? [[t, 0, n]]).forEach(([a, f0, f1, d]) => tl.fromTo(st, { f: f0 }, { f: f1, duration: d ?? Math.abs(f1 - f0) / 30, ease: d ? "power2.inOut" : "none", onUpdate: pinta, immediateRender: false }, a));
};
// legendaViaja: a legenda some enquanto a câmera viaja, para não passar por cima das peças. trocas: [[tempo da palavra que abre a parte, atraso da volta]]
const legendaViaja = (id, trocas) => trocas.forEach(([t, volta = .1, antes = .28]) => { tl.set(pega(id), { opacity: 0 }, t - antes); tl.set(pega(id), { opacity: 1 }, t + volta); });
// seguraPedido: o "Comenta PALAVRA" fica na tela até o último quadro, e o resto da frase entra menor embaixo, palavra por palavra. Quem pausa no fim ainda lê o que fazer.
// Chame depois da legenda(). linha: um <div class="mn-fim2" id="$IDx"></div>, fora do mundo; corte: o índice da primeira palavra que vai para baixo (o grupo de cima termina nela)
const seguraPedido = (id, linha, palavrasDaFala, corte) => { const g = todos(".mn-leg.fim", id); g.slice(1).forEach((e) => { tl.killTweensOf(e); e.remove(); }); tl.set(g[0], { opacity: 1 }, T(corte) - .04); const b = pega(linha); b.innerHTML = palavrasDaFala.slice(corte).map((w) => `<span>${w.replace(/[.]$/, "")}</span>`).join(""); [...b.children].forEach((e, k) => tl.fromTo(e, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: .16, ease: "power3.out" }, T(corte + k) - .04)); };
// legenda: poucas palavras por vez, cada uma sobe na fala; as de "chaves" (índices) levam o marca-texto.
// O "não" (e o "nem") nunca fica sozinho no fim de um grupo: ele desce com a palavra seguinte, senão, no mudo, "não funciona" vira "funciona". quebras: índices em que um grupo novo começa, quando a frase pede.
// clara: [[t0, t1]] em que o fundo é a folha azul. fim: índice da palavra em que o pedido começa (a legenda sobe para o vão da folha)
const legenda = (id, palavrasDaFala, { chaves = [], clara = [], fim = 1e9, letras = 17, quebras = [] } = {}) => {
  const P = palavrasDaFala, grupos = []; let g = [], n = 0;
  P.forEach((w, i) => { if (g.length && (i === fim || quebras.includes(i) || n + w.length > letras || /[.:?!]$/.test(P[i - 1]) || (/,$/.test(P[i - 1]) && n > 8))) { const nao = g.length > 1 && i !== fim && !quebras.includes(i) && /^(não|nem)$/i.test(P[i - 1]) ? g.pop() : null; grupos.push(g); g = []; n = 0; if (nao !== null) { g.push(nao); n = P[nao].length + 1; } } g.push(i); n += w.length + 1; });
  if (g.length) grupos.push(g);
  grupos.forEach((g, k) => {
    const ini = Math.max(t0, T(g[0]) - .04), ate = k + 1 < grupos.length ? T(grupos[k + 1][0]) - .04 : t0 + D, e = document.createElement("div");
    e.className = "mn-leg" + (clara.some(([a, b]) => ini > a && ini < b) ? " clara" : "") + (g[0] >= fim ? " fim" : "");
    e.innerHTML = g.map((i) => { const w = P[i].replace(/[.,:]$/, ""); return chaves.includes(i) ? `<span class="mn-m"><i></i>${w}</span>` : `<span>${w}</span>`; }).join(" ");
    pega(id).appendChild(e); tl.set(e, { opacity: 1 }, ini); tl.set(e, { opacity: 0 }, ate);
    Array.from(e.children).forEach((s, j) => { const t = Math.max(t0, T(g[j]) - .04); tl.fromTo(s, { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: .16, ease: "power3.out" }, t); const m = s.querySelector("i"); if (m) marca(m, t + .08, .2); });
  });
};
// ---- um objeto só, que atravessa o vídeo
// fichario: a pasta com abas que passa de uma cena para a outra, sempre a mesma. alvo: um <div class="mn-fichario" id="$IDf"></div> dentro do mundo e FORA das estações;
// nome: o que está escrito na frente; abas: de 1 a 6 nomes curtos (os 3 primeiros na fileira da frente). onde: [X, Y, s], o meio da base, em px da folha (some o left e o top da estação), e o tamanho.
// f.leva(t, X, Y, s) leva em arco e bate no lugar; devolve a hora da batida, para o som e para as peças pularem. f.junto(t, X, Y, s) vai com a câmera, no mesmo t do viaja().
// f.abre(t, fecha) tomba a frente; f.mostra(t) sobe as abas uma por uma ("não falta nada"); f.acende(t) dá um clarão atrás dela
const fichario = (alvo, nome, abas, [x0, y0, s0] = [540, 1238, .98]) => {
  const e = pega(alvo), c = document.createElement("div"), fr = abas.slice(0, 3), at = abas.slice(3, 6), P = { x: x0, y: y0, s: s0 };
  const aba = (n, k, tot, y, cor) => { const w = Math.min(250, 604 / tot - 8), x = 320 + (k - (tot - 1) / 2) * (w + 8) - w / 2; return `<div class="ab" style="--d:${cor}"><i style="top:${y + 66}px"></i><b style="left:${x.toFixed(1)}px;top:${y}px;width:${w.toFixed(1)}px;font-size:${Math.min(31, (w - 18) / (n.length * .53)).toFixed(1)}px">${n}</b></div>`; };
  e.innerHTML = `<div class="co"><div class="bk"></div><div class="rc"><div>${at.map((n, k) => aba(n, k, at.length, 8, `color-mix(in srgb, var(--caneta) ${k % 2 ? 22 : 15}%, #fff)`)).reverse().join("")}${fr.map((n, k) => aba(n, k, fr.length, 78, "#fff")).reverse().join("")}</div></div><div class="fr"><p style="font-size:${Math.min(82, 580 / (nome.length * .5)).toFixed(1)}px">${nome}</p></div></div>`;
  c.className = "mn-clarao"; c.innerHTML = "<i></i>"; e.parentNode.insertBefore(c, e.parentNode.children[1]); // o clarão fica atrás das estações, para não tingir o que está em volta
  const os = [e, c], co = e.querySelector(".co"), frente = e.querySelector(".fr"), luz = c.firstElementChild, A = [...e.querySelectorAll(".ab")].reverse(); tl.set(os, { x: x0 - 320, y: y0 - 470, scale: s0 }, 0); tl.set(frente, { transformPerspective: 1700 }, 0); tl.set(luz, { opacity: .75 }, 0);
  const bate = (t, k) => { tl.to(co, { keyframes: [{ scaleX: 1 + .14 * k, scaleY: 1 - .16 * k, duration: .06 }, { scaleX: 1 - .04 * k, scaleY: 1 + .05 * k, duration: .1 }, { scaleX: 1, scaleY: 1, duration: .14 }] }, t); tl.to(A, { keyframes: [{ y: -16, duration: .1, ease: "sine.out" }, { y: 0, duration: .2, ease: "back.out(2)" }], stagger: .025 }, t + .04); };
  return { el: e, abas: A,
    leva: (t, X, Y, s = P.s, { d = .6, alto = 90, giro = 5, peso = .5 } = {}) => { const v = Math.sign(X - P.x), m = d - .1, cima = Math.min(P.y, Y) - alto - 470; tl.to(os, { x: P.x - 320 - v * 20, rotation: -v * giro * .5, duration: .1, ease: "sine.out" }, t); tl.to(os, { x: X - 320, scale: s, duration: m, ease: "power2.inOut" }, t + .1); tl.to(os, { y: cima, duration: m / 2, ease: "sine.out" }, t + .1); tl.to(os, { y: Y - 470, duration: m / 2, ease: "power2.in" }, t + .1 + m / 2); tl.to(os, { rotation: v * giro, duration: m / 2, ease: "sine.inOut" }, t + .1); tl.to(os, { rotation: 0, duration: .18, ease: "back.out(2)" }, t + d - .06); Object.assign(P, { x: X, y: Y, s }); bate(t + d, peso); return t + d; },
    junto: (t, X, Y, s = P.s, d = .75) => { tl.to(os, { x: X - 320, y: Y - 470, scale: s, duration: d, ease: "expo.inOut" }, t); Object.assign(P, { x: X, y: Y, s }); },
    abre: (t, fecha = null, angulo = -17) => { tl.to(frente, { keyframes: [{ rotationX: 5, duration: .09, ease: "power1.out" }, { rotationX: angulo, duration: .34, ease: "back.out(1.6)" }] }, t); if (fecha !== null) tl.to(frente, { rotationX: 0, duration: .26, ease: "power2.in" }, fecha); },
    mostra: (t, cada = .13, h = 26) => A.forEach((a, k) => { tl.to(a, { y: -h, duration: .13, ease: "power2.out" }, t + k * cada); tl.to(a, { y: 0, duration: .2, ease: "back.out(2)" }, t + k * cada + .13); }),
    acende: (t, k = 1.3) => { tl.to(luz, { scale: k, opacity: 1, duration: .22, ease: "sine.out" }, t); tl.to(luz, { scale: 1, opacity: .75, duration: .5, ease: "sine.inOut" }, t + .22); } };
};
// as peças (.mn-peca): pousaPeca põe na mesa (t = a batida); pulaPeca reage a algo; negaPeca balança o desenho (não sabe, não é ela);
// apagaPeca pisca três vezes, como uma lâmpada, perde a cor e tomba (o serviço que acaba, a pessoa que falta); religaPeca volta ao normal
const achataPeca = (id, t, k = 1) => tl.to(pega(id).firstElementChild, { keyframes: [{ scaleX: 1 + .14 * k, scaleY: 1 - .16 * k, duration: .06 }, { scaleX: 1 - .04 * k, scaleY: 1 + .05 * k, duration: .1 }, { scaleX: 1, scaleY: 1, duration: .14 }], transformOrigin: "50% 100%" }, t);
const pousaPeca = (id, t, giro = 10) => { tl.fromTo(pega(id), { opacity: 0, scale: 1.5, rotation: giro }, { opacity: 1, scale: 1, rotation: 0, duration: .2, ease: "power3.in" }, t - .2); achataPeca(id, t); };
const pulaPeca = (id, t, h = 26) => { tl.to(pega(id), { y: -h, duration: .13, ease: "sine.out" }, t); tl.to(pega(id), { y: 0, duration: .15, ease: "power2.in" }, t + .13); achataPeca(id, t + .28, .6); };
const negaPeca = (id, t) => tl.to(pega(id), { keyframes: [{ x: -12, rotation: -4, duration: .09 }, { x: 12, rotation: 4, duration: .13 }, { x: -8, rotation: -3, duration: .12 }, { x: 0, rotation: 0, duration: .14, ease: "sine.out" }] }, t);
const apagaPeca = (id, t) => { const e = pega(id), f = t + .44; [0, .13, .26].forEach((k) => { tl.set(e.firstElementChild, { filter: "grayscale(1) opacity(.55)" }, t + k); tl.set(e.firstElementChild, { filter: "grayscale(0) opacity(1)" }, t + k + .06); }); tl.set(e.firstElementChild, { filter: "grayscale(1) opacity(.55)" }, f); tl.to(e, { y: -14, rotation: 4, duration: .1, ease: "sine.out" }, f + .06); tl.to(e, { y: 20, rotation: -13, duration: .24, ease: "power2.in" }, f + .16); tl.to(e, { rotation: -10, duration: .24, ease: "back.out(3)" }, f + .4); };
const religaPeca = (id, t) => { tl.set(pega(id).firstElementChild, { filter: "grayscale(0) opacity(1)" }, t); tl.to(pega(id), { y: 0, rotation: 0, duration: .3, ease: "back.out(2)" }, t); achataPeca(id, t + .1, .5); };
// mudaMoldura: a moldura() larga uma coisa e agarra outra ("não é isso, é isto"). para: [x, y, largura, altura], na estação dela
const mudaMoldura = (id, t, [x, y, w, h], d = .38) => { const e = pega(id), a = parseFloat(e.style.left), b = parseFloat(e.style.top); tl.to(e, { x: x - a, width: w, duration: d, ease: "power3.inOut" }, t); tl.to(e, { y: y - b, height: h, duration: d, ease: "expo.inOut" }, t); };
// escreveTexto: digita letra por letra sem desmontar o que está dentro do texto: aceita o marca-texto (<span class="mn-m">) no meio da frase. O digita() troca tudo por letras soltas, e o marca-texto some
const escreveTexto = (id, t, dura) => { const e = pega(id), anda = (n) => [...n.childNodes].forEach((c) => { if (c.nodeType === 3) { const f = document.createDocumentFragment(); [...c.textContent].forEach((x) => { const s = document.createElement("span"); s.className = "mn-letra"; s.textContent = x; f.appendChild(s); }); c.replaceWith(f); } else if (c.tagName !== "I") anda(c); }); anda(e); const L = todos(".mn-letra", e); tl.set(L, { opacity: 1, stagger: dura / Math.max(1, L.length) }, t); };
// maoPega: a mão entra pela direita e segura a borda de alguma coisa, com os quatro dedos na frente dela. (x, y): o ponto da borda direita que ela pega; chega em t + .5
const maoPega = (id, t, x, y) => { const s = pega(id), dedo = (a, b, w) => `<path d="M${a + w} ${b} H${a + 18} A18 18 0 0 0 ${a + 18} ${b + 36} H${a + w}"/>`; s.innerHTML = `<g transform="translate(${x - 831} ${y - 890})"><g><path class="mg" d="M1020 834 L1500 904 V1140 L1000 1002 Z"/><path d="M852 818 C896 798 966 808 1016 828 L996 996 C946 996 892 984 852 964 Z"/>${dedo(768, 926, 96)}${dedo(750, 890, 116)}${dedo(744, 854, 124)}${dedo(760, 818, 110)}<path class="em" d="M855 822 V958"/><path class="ln" d="M878 854 H900 M880 890 H904 M878 926 H898"/><path d="M1006 808 L1046 814 L1020 1018 L980 1010 Z"/></g></g>`;
  tl.set(s, { opacity: 0 }, 0); tl.set(s, { opacity: 1 }, t); tl.fromTo(s.firstElementChild.firstElementChild, { x: 460, y: 60 }, { x: 0, y: 0, duration: .5, ease: "power3.out" }, t); };
