// Peças do Estilo Tela do Claude para comparar e repetir: entra depois do mo-base.js e do tc-base.js, com o tc-pecas.css no estilo.
// Os ids vão completos ("$IDa"), sem o "#".
const tpTraco = (d, cor = "#fff", g = 3) => `<svg viewBox="0 0 24 24" fill="none" stroke="${cor}" stroke-width="${g}" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const TP_VISTO = '<path d="M5 12.500l4.800 4.800L19.500 7"/>', TP_CIMA = '<path d="M12 19V5M6 11l6-6 6 6"/>';
// O app em tamanho de ilustração, com um balão por pedido e a resposta ao lado. linhas: [texto ("|" quebra a linha), topo, altura].
// Dois lado a lado: escala .5 (tl.set) e x de 95 e 555. embaixo: a resposta vai para baixo do balão, a essa distância.
const tpApp = (id, { x, y, alto, linhas, letra = 52, altura = 66, embaixo = 0, resposta = 300 }) => {
  const e = document.getElementById(id); e.classList.add("tp-app"); Object.assign(e.style, { left: x + "px", top: y + "px", height: alto + "px" });
  e.innerHTML = '<div class="tp-barra"><i style="left:26px;background:#ff5f57"></i><i style="left:60px;background:#febc2e"></i><i style="left:94px;background:#28c840"></i></div>' +
    linhas.map(([t, topo, a], k) => { const l = String(t).split("|"), h = a || altura;
      return `<div class="tp-ln" id="${id}${k}" style="top:${topo}px;height:${h}px"><div class="tp-luz" style="top:-7px;height:${h + 14}px"></div>` +
        `<div class="tp-bal" style="height:${h}px;padding:${l.length > 1 ? (h - l.length * letra * 1.24) / 2 : 0}px ${letra * .62}px;font-size:${letra}px;line-height:${l.length > 1 ? letra * 1.24 : h}px">${l.join("<br>")}</div>` +
        `<div class="tp-rsp" style="top:${embaixo ? h + embaixo : h / 2 - 28}px"><span style="left:0;top:0;width:56px;height:56px">${ASTER}</span><i style="left:80px;top:6px;width:${resposta}px"></i><i style="left:80px;top:36px;width:${resposta * .62}px;height:14px"></i></div></div>`; }).join("") +
    `<div class="tp-caixa"><div class="tp-mais">+</div><div class="tp-abas"><span>Chat</span><span class="on">Code</span></div><div class="tp-env">${tpTraco(TP_CIMA, "#fff", 2.8)}</div></div>`;
};
// Um pedido entra, e a resposta nasce. O tl.set é o que impede a segunda linha de aparecer inteira antes de crescer.
const tpPedido = (id, k, t, dura = .24) => {
  const l = `#${id}${k}`;
  tl.set(l + " .tp-rsp i", { scaleX: 0 }, t);
  tl.fromTo(l + " .tp-bal", { opacity: 0, x: 90, scale: .7 }, { opacity: 1, x: 0, scale: 1, duration: dura, ease: "back.out(1.9)", immediateRender: false }, t);
  tl.fromTo(l + " .tp-rsp", { opacity: 0 }, { opacity: 1, duration: .08, immediateRender: false }, t + dura * .7);
  tl.fromTo(l + " .tp-rsp span", { scale: .2, rotation: -90 }, { scale: 1, rotation: 0, duration: .26, ease: "back.out(2)", immediateRender: false }, t + dura * .7);
  tl.to(l + " .tp-rsp i", { scaleX: 1, duration: .3, ease: "power2.out", stagger: .07 }, t + dura * .8);
};
// O medidor: um bloco por parte, na mesma escala (total = o que enche o medidor). tempos: quando cada bloco sobe.
const tpMede = (id, altura, partes, total, tempos) => {
  const e = document.getElementById(id); let base = 0;
  partes.forEach((p, k) => {
    const d = document.createElement("div"), h = p / total * altura, fim = k === partes.length - 1 && k > 0;
    Object.assign(d.style, { bottom: base + "px", height: h + "px", borderBottom: k ? "5px solid #e9e9e6" : "0" }); base += h; e.insertBefore(d, e.firstChild);
    tl.fromTo(d, { scaleY: 0 }, { scaleY: 1, duration: fim ? .3 : partes.length > 1 ? .16 : .42, ease: fim ? "power3.in" : partes.length > 1 ? "back.out(2)" : "power2.out" }, tempos[k]);
  });
};
// A grade de checagens: n quadradinhos em "colunas", com "lado" px. tpRoda enche do primeiro ao último; tpZera apaga, para rodar de novo.
const tpGrade = (id, n, colunas, lado, passo) => { document.getElementById(id).innerHTML = Array.from({ length: n }, (_, k) => { const p = `left:${(k % colunas) * passo}px;top:${Math.floor(k / colunas) * passo}px;width:${lado}px;height:${lado}px`; return `<i style="${p}"></i><u style="${p}">${tpTraco(TP_VISTO, "#fff", 4)}</u>`; }).join(""); };
const tpRoda = (id, t, dura) => tl.fromTo(`#${id} u`, { opacity: 0, scale: .4 }, { opacity: 1, scale: 1, duration: .1, ease: "back.out(2.5)", stagger: { amount: Math.max(.05, dura - .1) }, immediateRender: false }, t);
const tpZera = (id, t) => tl.to(`#${id} u`, { opacity: 0, scale: .4, duration: .08, stagger: { amount: .06, from: "end" } }, t);
