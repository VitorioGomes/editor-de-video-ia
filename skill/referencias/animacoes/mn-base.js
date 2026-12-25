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
// legenda: poucas palavras por vez, cada uma sobe na fala; as de "chaves" (índices) levam o marca-texto.
// clara: [[t0, t1]] em que o fundo é a folha azul. fim: índice da palavra em que o pedido começa (a legenda sobe para o vão da folha)
const legenda = (id, palavrasDaFala, { chaves = [], clara = [], fim = 1e9, letras = 17 } = {}) => {
  const P = palavrasDaFala, grupos = []; let g = [], n = 0;
  P.forEach((w, i) => { if (g.length && (i === fim || n + w.length > letras || /[.:?!]$/.test(P[i - 1]) || (/,$/.test(P[i - 1]) && n > 8))) { grupos.push(g); g = []; n = 0; } g.push(i); n += w.length + 1; });
  if (g.length) grupos.push(g);
  grupos.forEach((g, k) => {
    const ini = Math.max(t0, T(g[0]) - .04), ate = k + 1 < grupos.length ? T(grupos[k + 1][0]) - .04 : t0 + D, e = document.createElement("div");
    e.className = "mn-leg" + (clara.some(([a, b]) => ini > a && ini < b) ? " clara" : "") + (g[0] >= fim ? " fim" : "");
    e.innerHTML = g.map((i) => { const w = P[i].replace(/[.,:]$/, ""); return chaves.includes(i) ? `<span class="mn-m"><i></i>${w}</span>` : `<span>${w}</span>`; }).join(" ");
    pega(id).appendChild(e); tl.set(e, { opacity: 1 }, ini); tl.set(e, { opacity: 0 }, ate);
    Array.from(e.children).forEach((s, j) => { const t = Math.max(t0, T(g[j]) - .04); tl.fromTo(s, { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: .16, ease: "power3.out" }, t); const m = s.querySelector("i"); if (m) marca(m, t + .08, .2); });
  });
};
