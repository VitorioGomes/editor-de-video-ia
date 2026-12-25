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
// de e ate: o trecho do traço, de 0 a 1; pula: a altura do passo, em px (0 desliza). O alvo é um <div style="position:absolute"> com o desenho dentro,
// na mesma estação do traço; ele começa no "de" da primeira chamada. Para o desenho abrir o caminho, use risca() no mesmo t, com a mesma duração e o mesmo ease
const percorre = (alvo, traco, t, d, { de = 0, ate = 1, ease = "power2.inOut", pula = 0 } = {}) => {
  const el = pega(alvo), c = pega(traco), L = c.getTotalLength(), o = { v: de }; let pe = el.querySelector(":scope > .mn-pe");
  const poe = () => { const q = c.getPointAtLength(L * o.v), h = pula ? Math.abs(Math.sin(o.v * L / 34)) * pula : 0; pe.style.transform = `translate(${q.x.toFixed(2)}px,${(q.y - h).toFixed(2)}px) translate(-50%,-100%)`; };
  if (!pe) { pe = document.createElement("div"); pe.className = "mn-pe"; pe.style.cssText = "position:absolute;left:0;top:0;width:max-content;will-change:transform"; pe.append(...el.childNodes); el.appendChild(pe); el.style.left = el.style.top = "0px"; poe(); }
  tl.fromTo(o, { v: de }, { v: ate, duration: d, ease, onUpdate: poe, immediateRender: false }, t);
};
// ferrovia: desenha um trilho, com dormentes, por cima de um caminho (d). A caneta revela com risca(id, t, dura), e percorre(alvo, id, ...) leva algo por ele.
// alvo: um <div> vazio da estação, com position:absolute;left:0;top:0; id: o nome do traço, novo no palco
const ferrovia = (alvo, id, d) => {
  const reto = 'style="stroke-linecap:butt"', faixa = (cor, larg, extra = "") => `<path d="${d}" stroke="${cor}" stroke-width="${larg}" ${extra} ${reto}/>`;
  pega(alvo).innerHTML = `<svg class="mn-tr" style="left:0;top:0" width="1080" height="1920"><defs><mask id="$IDk_${id}" maskUnits="userSpaceOnUse" x="-60" y="-60" width="1200" height="2040"><path id="$ID${id}" d="${d}" stroke="#fff" stroke-width="80" ${reto}/></mask></defs><g mask="url(#$IDk_${id})">${faixa("color-mix(in srgb, var(--caneta) 38%, var(--papel))", 54, 'stroke-dasharray="11 23"')}${faixa("var(--tinta)", 30)}${faixa("var(--papel)", 16)}</g></svg>`;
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
