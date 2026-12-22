// Os agentes: robozinhos coloridos de rosto de tela, para quando o vídeo fala de agentes, assistentes ou uma equipe de IA.
//   const a = agente(kit, { cor: "#6f9be8", itens: ["capacete", "martelo"] }); root.add(a.grupo);
//   no posar(f): a.posar(f, { p: [0, 0, 1], ry: 0.3, cara: "feliz", itens: ["capacete"], bD: [-2.4, 0, -0.2] });
// Em PECAS da cena: "agente" e a peça de cada item usado (PECA_DO_ITEM). Os itens se criam todos no começo e aparecem pelo posar.
import * as THREE from "three";
import { Kit, Desenho, peca, no, escrever } from "./kit";
import { piscar, V3 } from "./tempo";

export type Cara = "normal" | "feliz" | "foco" | "amor" | "canta" | "susto" | "off";
export type Item = "capacete" | "martelo" | "lapis" | "cartola" | "gravata" | "veu" | "laco";
export const PECA_DO_ITEM: Record<Item, string> = { capacete: "capacete", martelo: "martelo", lapis: "lapis_agente", cartola: "cartola_agente", gravata: "gravata_borboleta", veu: "veu_agente", laco: "laco_agente" };
export const CORES_AGENTE = ["#6f9be8", "#ff93b6", "#6cc89a", "#f2b84a", "#b295ea", "#5fc6cf", "#ff9a6b", "#8fd06a"];

/** p: posição; ry: giro; e: escala (achata e estica); tam: tamanho; bE/bD: braços; passo: anda; "off" é desligado */
export type PoseAgente = { p: V3; ry?: number; e?: V3; tam?: number; cara?: Cara; olhar?: number; bE?: V3; bD?: V3; inclina?: number; pende?: number; passo?: number; itens?: Item[] };

export const rostoAgente = (cara: Cara, pisca: number, olhar: number, cor = "#d8f4ff"): Desenho => (g, W, H) => {
  g.fillStyle = "#0e111b"; g.fillRect(0, 0, W, H); if (cara === "off") { g.fillStyle = "#232838"; for (const s of [-1, 1]) g.fillRect(W / 2 + s * W * 0.2 - W * 0.065, H * 0.52, W * 0.13, H * 0.035); return; }
  g.fillStyle = cor; g.strokeStyle = cor; g.lineCap = "round"; g.lineJoin = "round"; g.lineWidth = W * 0.052; g.shadowColor = cor; g.shadowBlur = W * 0.035;
  const y = H * 0.44, dx = olhar * W * 0.05;
  for (const s of [-1, 1]) {
    const x = W / 2 + s * W * 0.2 + dx;
    if (cara === "feliz" || cara === "canta") { g.beginPath(); g.arc(x, y + H * 0.08, W * 0.075, Math.PI * 1.08, Math.PI * 1.92); g.stroke(); }
    else if (cara === "amor") { const k = W * 0.0058; g.fillStyle = "#ff7fa6"; g.beginPath(); for (let i = 0; i <= 40; i++) { const t = (i / 40) * Math.PI * 2, a = x + k * 16 * Math.sin(t) ** 3, b = y - k * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)); if (i) g.lineTo(a, b); else g.moveTo(a, b); } g.fill(); g.fillStyle = cor; }
    else { const h = H * (cara === "foco" ? 0.2 : cara === "susto" ? 0.44 : 0.34) * Math.max(0.1, pisca), w = W * 0.115; g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, Math.min(w, h) * 0.42); g.fill(); }
  }
  g.beginPath(); const m = H * 0.74, cx = W / 2 + dx * 0.7;
  if (cara === "canta" || cara === "susto") { g.ellipse(cx, m, W * 0.045, H * 0.075, 0, 0, 7); g.fill(); } else if (cara === "foco") { g.moveTo(cx - W * 0.05, m); g.lineTo(cx + W * 0.05, m); g.stroke(); } else { g.arc(cx, m - H * 0.06, W * 0.075, 0.45, Math.PI - 0.45); g.stroke(); }
};

export const agente = (kit: Kit, o: { cor?: string; itens?: Item[]; capacete?: string; semente?: number } = {}) => {
  const g = peca(kit, "agente", { cores: { cor_agente: o.cor ?? CORES_AGENTE[0] } }), s = o.semente ?? 0;
  const corpo = no(g, "agente_corpo"), bE = no(g, "agente_bracoE"), bD = no(g, "agente_bracoD"), pE = no(g, "agente_pernaE"), pD = no(g, "agente_pernaD");
  const antena: THREE.Object3D[] = [];
  corpo.traverse((x) => { const m = x as THREE.Mesh; if (m.isMesh && /ferro_agente|ponta_antena/.test((m.material as THREE.Material).name)) antena.push(m); });
  // onde cada item encaixa: [pai, posição, rotação, escala]
  const lugar: Record<Item, [THREE.Object3D, V3, V3, number]> = {
    capacete: [corpo, [0, 0.548, 0], [0, 0, 0], 0.8], martelo: [bD, [-0.055, -0.2, 0], [1.45, 0, 0], 1.1], lapis: [bE, [0.055, -0.36, 0.2], [-0.55, 0, 0], 1],
    cartola: [corpo, [0.03, 0.535, 0], [0, 0, -0.08], 1.05], gravata: [corpo, [0, 0, 0.245], [0, 0, 0], 0.72], veu: [corpo, [0, -0.02, 0], [0, 0, 0], 1.06], laco: [corpo, [0.17, 0.5, 0.05], [0, 0, -0.25], 1.2],
  };
  const itens = {} as Record<Item, THREE.Object3D>;
  for (const k of o.itens ?? []) { const [pai, p, r, e] = lugar[k], x = peca(kit, PECA_DO_ITEM[k], { escala: e, cores: k === "capacete" ? { capacete: o.capacete ?? "#f5bd35" } : undefined }); x.position.set(...p); x.rotation.set(...r); x.visible = false; pai.add(x); itens[k] = x; }
  const tela = escrever(g, "agente_rosto_tela", () => {}, 900);
  const posar = (f: number, q: PoseAgente) => {
    const t = q.tam ?? 1, e = q.e ?? [1, 1, 1], cara = q.cara ?? "normal", off = cara === "off";
    g.position.set(...q.p); g.rotation.set(q.inclina ?? 0, q.ry ?? 0, q.pende ?? 0); g.scale.set(t * e[0], t * e[1], t * e[2]);
    const r = off ? 0 : Math.sin(f * 0.15 + s * 1.3) * 0.012; corpo.scale.set(1 - r * 0.5, 1 + r, 1 - r * 0.5);
    const vai = off ? 0 : Math.sin(f * 0.12 + s) * 0.05, anda = q.passo ? Math.sin(q.passo * 9) * 0.5 : 0;
    bE.rotation.set(...(q.bE ?? [vai, 0, 0.12])); bD.rotation.set(...(q.bD ?? [-vai, 0, -0.12])); pE.rotation.x = anda; pD.rotation.x = -anda;
    const usa = q.itens ?? []; for (const k in itens) itens[k as Item].visible = usa.includes(k as Item);
    const chapeu = usa.some((k) => k === "capacete" || k === "cartola" || k === "veu"); antena.forEach((m) => { m.visible = !chapeu; });
    const p = off ? 0 : Math.round(piscar(f, s + 2) * 5) / 5, ol = Math.round((q.olhar ?? 0) * 4) / 4; tela.redesenhar(`${cara}${p}${ol}`, rostoAgente(cara, p, ol));
  };
  return { grupo: g, corpo, bE, bD, posar };
};
