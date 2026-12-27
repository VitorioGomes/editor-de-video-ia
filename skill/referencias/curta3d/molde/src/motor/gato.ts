// O gato vivo: sentado, deitado ou em pé (anda), com patas que alcançam um ponto, rabo, pálpebra, pupila que abre e fecha, boca e bigodes.
//   const g = new Gato(kit, { cores: { pelo: "#d9903f" } }); root.add(g.grupo);
//   g.posar(f, { corpo: "sentado", palpebra: 0.4, pataE: noGato(g, [x, y, z]) })     a cada quadro, depois de pôr o g.grupo no lugar
//   caraDeGato(c, x, y, r)     a mesma cara em desenho, para pôster, placa e tela
// Peças: gato_cab, gato_sentado, gato_deitado e gato_em_pe. A pintura do pelo é cor por vértice, e não peça: nada tracejado no contorno.
// Para um gato que conversa (boca pelas sílabas, dialogo()), use a peça `gato` com o animarRosto (rosto.ts).
import * as THREE from "three";
import { Kit, peca } from "./kit";
import { NOINK } from "./fx/ink";
import { clamp01, lerp, piscar, V3 } from "./tempo";

export type Corpo = "sentado" | "deitado" | "em_pe";
export type PoseGato = {
  corpo?: Corpo; /** [giro para o lado, para cima, inclinação] em radianos */ cab?: V3; cabDesl?: V3;
  /** olhos: [-1..1, -1..1] */ olhar?: [number, number]; /** 0 fenda, 1 redonda */ pupila?: number; /** 0 aberta, 0,5 debochado, 1 fechada */ palpebra?: number; /** + bravo, - pidão */ zanga?: number; pisca?: boolean;
  /** 0 a 1 */ boca?: number; /** alvo da pata, no espaço do gato */ pataE?: V3 | null; pataD?: V3 | null;
  rabo?: "enrolado" | "alto" | "pendurado"; agita?: number; /** metros andados (em pé) */ anda?: number; orelha?: number;
};
/** `pelo`: a cor de base; `listra`; `claro`: focinho, peito e patas; `olho`: a íris */
export type CoresGato = { pelo?: string; listra?: string; claro?: string; olho?: string };
const PADRAO = { pelo: "#8f97a8", listra: "#4d5468", claro: "#efe8dd", olho: "#7fb53a" };
type Cores = { CINZA: THREE.Color; ESC: THREE.Color; BRANCO: THREE.Color }; const ROSA = new THREE.Color("#e59aa2");
const ss = (a: number, b: number, x: number) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const faixa = (d: number, l: number, m = 0.008) => 1 - ss(l - m, l + m, Math.abs(d));
type Pinta = (x: number, y: number, z: number, n: THREE.Vector3) => { esc: number; bra: number; rosa?: number };
const pintar = (geo: THREE.BufferGeometry, fn: Pinta, { CINZA, ESC, BRANCO }: Cores) => {
  const p = geo.getAttribute("position"), nn = geo.getAttribute("normal"), c = new Float32Array(p.count * 3), k = new THREE.Color(), n = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) { n.fromBufferAttribute(nn as THREE.BufferAttribute, i); const r = fn(p.getX(i), p.getY(i), p.getZ(i), n); k.copy(CINZA).lerp(ESC, clamp01(r.esc)).lerp(BRANCO, clamp01(r.bra)).lerp(ROSA, clamp01(r.rosa ?? 0)); c.set([k.r, k.g, k.b], i * 3); }
  geo.setAttribute("color", new THREE.BufferAttribute(c, 3));
};
const PINTA: Record<string, Pinta> = {
  cab: (x, y, z, n) => {
    const ax = Math.abs(x), foc = z > 0.02 ? 1 - ss(0.9, 1.06, Math.hypot(x / 0.165, (y + 0.115) / 0.092)) : 0, tira = z > 0.05 ? faixa(x, 0.012 + 0.03 * ss(0.1, -0.03, y)) * ss(0.115, 0.08, y) * ss(-0.12, -0.06, y) : 0;
    const topo = ss(0.095, 0.125, y) * ss(-0.16, -0.1, z), m = topo * Math.max(faixa(x, 0.013), faixa(ax - 0.058, 0.012));
    const lado = ss(0.17, 0.2, ax) * ss(0.13, 0.09, z) * Math.max(faixa(y + 0.005 + (z - 0.05) * 0.25, 0.013), faixa(y + 0.07 + (z - 0.05) * 0.25, 0.013)) * (y < 0.05 ? 1 : 0);
    const hw = 0.118 * (1 - 0.8 * (y - 0.1) / 0.25), dentro = ss(0.19, 0.225, y) * ss(0.325, 0.3, y) * ss(0.1, 0.3, n.z) * ss(-0.02, 0.0, z) * (1 - ss(0.56, 0.68, Math.abs(ax - 0.178 - (y - 0.225) * 0.31) / hw));
    return { esc: Math.max(m, lado), bra: Math.max(foc, tira, ss(-0.12, -0.16, y) * ss(-0.02, 0.05, z)), rosa: dentro };
  },
  sentado: (x, y, z) => { const ax = Math.abs(x), peito = z > 0 ? 1 - ss(0.88, 1.05, Math.hypot(x / 0.14, (y - 0.42) / 0.36)) : 0, tras = Math.max(ss(0.12, 0.2, ax), ss(0.02, -0.06, z)); return { esc: tras * Math.max(...[0.62, 0.5, 0.38, 0.26].map((a, i) => faixa(y - a - 0.05 * Math.cos(z * 9) + ax * 0.12, 0.02 - i * 0.0015))) * ss(0.12, 0.2, y), bra: Math.max(peito, z > 0.1 ? ss(0.1, 0.07, y) : 0) }; },
  deitado: (x, y, z) => { const ax = Math.abs(x), peito = z > 0.08 ? 1 - ss(0.85, 1.05, Math.hypot(x / 0.13, (y - 0.18) / 0.2)) : 0; return { esc: ss(0.12, 0.2, y) * Math.max(...[-0.02, -0.15, -0.28, -0.41].map((a) => faixa(z - a - 0.03 * Math.cos(ax * 11), 0.022))), bra: Math.max(peito, ss(0.075, 0.05, y) * 0.9) }; },
  em_pe: (x, y, z) => { const ax = Math.abs(x); return { esc: ss(0.36, 0.44, y) * Math.max(...[0.12, 0, -0.12, -0.24, -0.36].map((a) => faixa(z - a - 0.03 * Math.cos(ax * 12), 0.021))), bra: Math.max(ss(0.36, 0.31, y) * (Math.abs(z) < 0.25 ? 1 : 0), z > 0.3 ? 1 - ss(0.85, 1.05, Math.hypot(x / 0.1, (y - 0.52) / 0.17)) : 0) }; },
};
const matPelo = () => new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.82, sheen: 0.45, sheenRoughness: 0.6, sheenColor: new THREE.Color("#ffffff"), name: "gato_pelo" });

/** tubo vivo: refeito a cada quadro ao longo de uma curva, com raio e cor por trecho */
class Tubo {
  readonly malha: THREE.Mesh; private pos: Float32Array; private nor: Float32Array;
  constructor(private M: number, private raio: (u: number) => number, cor: (u: number) => THREE.Color, mat: THREE.Material, private N = 18) {
    const g = new THREE.BufferGeometry(), q = (M + 1) * (N + 1), c = new Float32Array(q * 3), idx: number[] = []; this.pos = new Float32Array(q * 3); this.nor = new Float32Array(q * 3);
    for (let i = 0; i <= M; i++) for (let j = 0; j <= N; j++) { const k = cor(i / M), a = i * (N + 1) + j; c.set([k.r, k.g, k.b], a * 3); if (i < M && j < N) idx.push(a, a + 1, a + N + 1, a + 1, a + N + 2, a + N + 1); }
    g.setAttribute("position", new THREE.BufferAttribute(this.pos, 3)); g.setAttribute("normal", new THREE.BufferAttribute(this.nor, 3)); g.setAttribute("color", new THREE.BufferAttribute(c, 3)); g.setIndex(idx);
    this.malha = new THREE.Mesh(g, mat); this.malha.frustumCulled = false; this.malha.castShadow = this.malha.receiveShadow = true;
  }
  por(pts: V3[]) {
    const cv = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), false, "centripetal"), t = new THREE.Vector3(), p = new THREE.Vector3(), u = new THREE.Vector3(), v = new THREE.Vector3(); const { M, N } = this;
    cv.getTangent(0, t); u.set(0, 0, 1); if (Math.abs(t.z) > 0.85) u.set(1, 0, 0);
    for (let i = 0; i <= M; i++) {
      cv.getPoint(i / M, p); cv.getTangent(i / M, t); u.addScaledVector(t, -u.dot(t)).normalize(); v.crossVectors(t, u); const r = this.raio(i / M);
      for (let j = 0; j <= N; j++) { const a = (j / N) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), k = (i * (N + 1) + j) * 3; for (let d = 0; d < 3; d++) { const n = u.getComponent(d) * c + v.getComponent(d) * s; this.nor[k + d] = n; this.pos[k + d] = p.getComponent(d) + n * r; } }
    }
    this.malha.geometry.attributes.position.needsUpdate = this.malha.geometry.attributes.normal.needsUpdate = true; this.malha.geometry.computeBoundingSphere(); this.malha.geometry.computeBoundingBox();
  }
}
const soTinta = <T extends THREE.Object3D>(o: T) => { o.traverse((m) => m.layers.set(NOINK)); return o; };
const OMBRO: Record<Corpo, V3> = { sentado: [0.115, 0.52, 0.1], deitado: [0.13, 0.15, 0.2], em_pe: [0.115, 0.44, 0.27] };
const DESCANSO: Record<Corpo, V3> = { sentado: [0.105, 0.045, 0.27], deitado: [0.12, 0.045, 0.5], em_pe: [0.115, 0.045, 0.29] };
const CAB: Record<Corpo, V3> = { sentado: [0, 0.9, 0.09], deitado: [0, 0.5, 0.3], em_pe: [0, 0.79, 0.5] };

export class Gato {
  readonly grupo = new THREE.Group(); readonly cab = new THREE.Group(); private corpos: Record<Corpo, THREE.Object3D>;
  private patas: Record<string, { t: Tubo; p: THREE.Mesh }> = {}; private rabo: Tubo; private ponta: THREE.Mesh;
  private olhos: { s: number; olho: THREE.Group; pup: THREE.Mesh; tampa: THREE.Group; baixo: THREE.Group; brilho: THREE.Object3D[] }[] = []; private boca = new THREE.Group(); private linha = new THREE.Group();
  private semente: number;
  constructor(kit: Kit, o: { semente?: number; cores?: CoresGato } = {}) {
    this.semente = o.semente ?? 5; const k0 = { ...PADRAO, ...o.cores }, cor: Cores = { CINZA: new THREE.Color(k0.pelo), ESC: new THREE.Color(k0.listra), BRANCO: new THREE.Color(k0.claro) }, { CINZA, ESC, BRANCO } = cor; const pelo = matPelo(), g = this.grupo;
    const malha = (n: string, k: string) => { const r = peca(kit, n); r.traverse((x) => { const m = x as THREE.Mesh; if (!m.isMesh) return; m.geometry = m.geometry.clone(); pintar(m.geometry, PINTA[k], cor); m.position.set(0, 0, 0); m.material = pelo; }); return r; };
    this.corpos = { sentado: malha("gato_sentado", "sentado"), deitado: malha("gato_deitado", "deitado"), em_pe: malha("gato_em_pe", "em_pe") }; for (const c of Object.values(this.corpos)) g.add(c);
    this.cab.add(malha("gato_cab", "cab")); g.add(this.cab);
    // os olhos
    const iris = new THREE.SphereGeometry(0.09, 40, 28), ip = iris.getAttribute("position"), ic = new Float32Array(ip.count * 3), cc = new THREE.Color();
    for (let i = 0; i < ip.count; i++) { const a = Math.acos(Math.min(1, ip.getZ(i) / 0.09)), k = clamp01(a / 0.8); cc.set("#e8f06a").lerp(new THREE.Color(k0.olho), ss(0.25, 0.85, k)).lerp(new THREE.Color("#1a1c22"), ss(0.9, 0.96, k)); ic.set([cc.r, cc.g, cc.b], i * 3); }
    iris.setAttribute("color", new THREE.BufferAttribute(ic, 3));
    const mi = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.05 }), mp = new THREE.MeshPhysicalMaterial({ color: "#0d0d12", roughness: 0.3, clearcoat: 0.8 }), mb = new THREE.MeshBasicMaterial({ color: "#ffffff" }), mt = new THREE.MeshStandardMaterial({ color: CINZA.clone().multiplyScalar(0.86), roughness: 0.85, side: THREE.DoubleSide }), md = new THREE.MeshStandardMaterial({ color: "#23222b", roughness: 0.7 });
    for (const s of [-1, 1]) {
      const base = new THREE.Group(); base.position.set(s * 0.112, 0.03, 0.146); base.rotation.y = s * 0.14;
      const olho = new THREE.Group(); olho.add(new THREE.Mesh(iris, mi)); const pup = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 20), mp); pup.scale.set(0.048, 0.053, 0.014); pup.position.z = 0.0785; const pg = new THREE.Group(); pg.add(pup); olho.add(pg);
      const br = new THREE.Mesh(new THREE.SphereGeometry(0.0125, 14, 10), mb); br.position.set(0.024, 0.032, 0.083); const br2 = new THREE.Mesh(new THREE.SphereGeometry(0.006, 10, 8), mb); br2.position.set(-0.024, -0.022, 0.0875);
      const casca = (cima: boolean) => { const t = new THREE.Group(), c = new THREE.Mesh(new THREE.SphereGeometry(0.101, 36, 14, 0, Math.PI * 2, 0, Math.PI / 2), mt), b = new THREE.Mesh(new THREE.TorusGeometry(0.101, 0.0042, 8, 48), md); b.rotation.x = Math.PI / 2; t.add(c, b); if (!cima) t.scale.y = -1; return t; };
      const tampa = casca(true), baixo = casca(false); base.add(olho, br, br2, tampa, baixo); soTinta(base); this.cab.add(base); this.olhos.push({ s, olho, pup: pg as unknown as THREE.Mesh, tampa, baixo, brilho: [br, br2] });
    }
    // nariz, boca e bigodes
    const nz = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), new THREE.MeshPhysicalMaterial({ color: "#e58b95", roughness: 0.45, clearcoat: 0.5 })); nz.scale.set(0.031, 0.02, 0.018); nz.position.set(0, -0.042, 0.254);
    const linha = (pts: V3[], r = 0.0052) => new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), 20, r, 8), md);
    this.linha.add(linha([[0, -0.055, 0.262], [0, -0.088, 0.249]])); for (const s of [-1, 1]) this.linha.add(linha([[0, -0.086, 0.249], [s * 0.022, -0.118, 0.249], [s * 0.058, -0.127, 0.236], [s * 0.094, -0.108, 0.204], [s * 0.108, -0.088, 0.186]]));
    const bo = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 18), new THREE.MeshStandardMaterial({ color: "#4a1820", roughness: 0.8 })); bo.scale.set(0.05, 0.05, 0.034);
    const li = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), new THREE.MeshStandardMaterial({ color: "#e07785", roughness: 0.5 })); li.scale.set(0.031, 0.022, 0.02); li.position.set(0, -0.022, 0.02);
    this.boca.add(bo, li); for (const s of [-1, 1]) { const d = new THREE.Mesh(new THREE.ConeGeometry(0.0085, 0.024, 10), new THREE.MeshStandardMaterial({ color: "#fbf7ee", roughness: 0.4 })); d.rotation.x = Math.PI; d.position.set(s * 0.026, 0.026, 0.026); this.boca.add(d); }
    this.boca.position.set(0, -0.14, 0.214); this.cab.add(soTinta(nz), soTinta(this.linha), soTinta(this.boca));
    const mw = new THREE.MeshStandardMaterial({ color: "#f7f3ea", roughness: 0.5 });
    for (const s of [-1, 1]) for (const k of [-1, 0, 1]) { const w = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[s * 0.085, -0.075 + k * 0.016, 0.215], [s * 0.2, -0.06 + k * 0.04, 0.2], [s * 0.335, -0.075 + k * 0.075, 0.15]].map((p) => new THREE.Vector3(...(p as V3)))), 14, 0.0042, 6), mw); this.cab.add(soTinta(w)); }
    // patas e rabo
    const cPata = (u: number) => { const c = CINZA.clone(); c.lerp(ESC, Math.max(faixa(u - 0.32, 0.045, 0.02), faixa(u - 0.52, 0.045, 0.02))); return c.lerp(BRANCO, ss(0.66, 0.72, u)); };
    const patinha = () => { const gp = new THREE.SphereGeometry(1, 28, 18); gp.scale(0.073, 0.052, 0.092); const q = gp.getAttribute("position"), c = new Float32Array(q.count * 3), k = new THREE.Color(); for (let i = 0; i < q.count; i++) { const x = q.getX(i), z = q.getZ(i); k.copy(BRANCO).lerp(ESC, z > 0.045 ? 0.75 * faixa(Math.abs(x) - 0.023, 0.0035, 0.004) : 0); c.set([k.r, k.g, k.b], i * 3); } gp.setAttribute("color", new THREE.BufferAttribute(c, 3)); const m = new THREE.Mesh(gp, pelo); m.castShadow = m.receiveShadow = true; return m; };
    for (const n of ["E", "D", "TE", "TD"]) { const t = new Tubo(22, (u) => lerp(0.078, 0.056, ss(0, 0.6, u)), cPata, pelo), p = patinha(); t.malha.name = "gato_pata" + n; p.name = "gato_patinha" + n; g.add(t.malha, p); this.patas[n] = { t, p }; }
    const cRabo = (u: number) => { const c = CINZA.clone(); return c.lerp(ESC, Math.max(ss(0.84, 0.87, u), ...[0.22, 0.4, 0.58, 0.74].map((a) => faixa(u - a, 0.035, 0.012)))); };
    this.rabo = new Tubo(44, (u) => lerp(0.05, 0.054, u), cRabo, pelo); this.rabo.malha.name = "gato_rabo"; const gp = new THREE.SphereGeometry(0.054, 20, 14); gp.setAttribute("color", new THREE.BufferAttribute(new Float32Array(gp.getAttribute("position").count * 3).map((_, i) => [ESC.r, ESC.g, ESC.b][i % 3]), 3)); this.ponta = new THREE.Mesh(gp, pelo); this.ponta.name = "gato_ponta"; g.add(this.rabo.malha, this.ponta);
  }
  private pata(n: string, de: V3, ate: V3, dobra: V3, solto: number) {
    const m: V3 = [(de[0] + ate[0]) / 2 + dobra[0], (de[1] + ate[1]) / 2 + dobra[1], (de[2] + ate[2]) / 2 + dobra[2]], { t, p } = this.patas[n]; t.por([de, m, ate]);
    p.position.set(ate[0], ate[1], ate[2] + 0.028 * (1 - solto)); const v = new THREE.Vector3(ate[0] - m[0], ate[1] - m[1], ate[2] - m[2]).normalize();
    p.quaternion.identity().slerp(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), v), solto);
  }
  posar(f: number, o: PoseGato = {}) {
    const c = o.corpo ?? "sentado", resp = Math.sin(f * 0.1 + this.semente); for (const [k, x] of Object.entries(this.corpos)) { x.visible = k === c; x.scale.set(1 + resp * 0.006, 1 + resp * 0.005, 1 + resp * 0.008); }
    const [cy, cp, cr] = o.cab ?? [0, 0, 0], d = o.cabDesl ?? [0, 0, 0], b = CAB[c], passo = o.anda !== undefined ? Math.sin(o.anda * 13) * 0.012 : 0;
    this.cab.position.set(b[0] + d[0], b[1] + d[1] + resp * 0.004 + passo, b[2] + d[2]); this.cab.rotation.set(-cp + Math.sin(f * 0.045 + 2) * 0.012, cy + Math.sin(f * 0.037) * 0.015, cr, "YXZ");
    // patas da frente
    for (const n of ["E", "D"] as const) {
      const s = n === "E" ? -1 : 1, om: V3 = [OMBRO[c][0] * s, OMBRO[c][1], OMBRO[c][2]]; let r: V3 = [DESCANSO[c][0] * s, DESCANSO[c][1], DESCANSO[c][2]]; const alvo = n === "E" ? o.pataE : o.pataD;
      if (o.anda !== undefined) { const a = o.anda * 6.5 + (s > 0 ? Math.PI : 0); r = [r[0], r[1] + Math.max(0, Math.cos(a)) * 0.07, r[2] + Math.sin(a) * 0.13]; }
      const al = alvo ?? r, solto = alvo ? clamp01((alvo[1] - 0.05) * 6 + Math.abs(alvo[0] - r[0]) * 2) : 0; this.pata(n, om, al, [s * 0.012, c === "deitado" ? 0.01 : 0, alvo ? -0.02 : 0.025], solto);
      this.patas["T" + n].t.malha.visible = this.patas["T" + n].p.visible = c === "em_pe";
      if (c === "em_pe") { const a = (o.anda ?? 0) * 6.5 + (s > 0 ? 0.6 : Math.PI + 0.6), q = o.anda !== undefined ? 1 : 0; this.pata("T" + n, [0.13 * s, 0.4, -0.31], [0.125 * s, 0.045 + q * Math.max(0, Math.cos(a)) * 0.06, -0.34 + q * Math.sin(a) * 0.13], [0, 0, -0.055], 0); }
    }
    // rabo
    const ag = o.agita ?? 0.5, w = (k: number) => Math.sin(f * 0.11 - k) * ag, modo = o.rabo ?? (c === "em_pe" ? "alto" : "enrolado"); let pts: V3[];
    if (modo === "alto") { const z = c === "em_pe" ? -0.42 : -0.26, y = c === "em_pe" ? 0.53 : 0.14; pts = [[0, y, z + 0.06], [0, y + 0.06, z - 0.09], [w(0.4) * 0.05, y + 0.27, z - 0.17], [w(0.9) * 0.11, y + 0.47, z - 0.12], [w(1.4) * 0.19, y + 0.61, z - 0.02], [w(1.9) * 0.23, y + 0.64, z + 0.1]]; }
    else if (modo === "pendurado") pts = [[0.1, 0.13, -0.42], [0.36, 0.1, -0.34], [0.47, 0.06, -0.02], [0.47, 0.0, 0.3], [0.47 + w(0.6) * 0.06, -0.2, 0.42], [0.47 + w(1.2) * 0.16, -0.42, 0.42]];
    else { const z = c === "deitado" ? -0.5 : -0.24, r = c === "deitado" ? 0.42 : 0.47; pts = [[0.08, 0.1, z + 0.02], [0.27, 0.065, z - 0.02], [r, 0.058, z * 0.45 + 0.08], [r - 0.02, 0.06, 0.16], [r - 0.12 + w(0.8) * 0.03, 0.075 + Math.max(0, w(0.8)) * 0.05, 0.31], [r - 0.23 + w(1.4) * 0.05, 0.085 + Math.max(0, w(1.4)) * 0.14, 0.39]]; }
    this.rabo.por(pts); this.ponta.position.set(...pts[pts.length - 1]);
    // olhos
    const pis = o.pisca === false ? 1 : piscar(f, this.semente), fecha = clamp01(Math.max(o.palpebra ?? 0.12, 1 - pis)), pu = lerp(0.2, 1, clamp01(o.pupila ?? 0.45)), [ox, oy] = o.olhar ?? [0, 0];
    for (const e of this.olhos) { e.brilho[0].visible = fecha < 0.33; e.brilho[1].visible = fecha < 0.55; e.pup.visible = fecha < 0.8; e.olho.rotation.set(-oy * 0.32, ox * 0.34 - e.s * 0.1, 0); e.pup.scale.set(pu, lerp(0.92, 1.08, clamp01(o.pupila ?? 0.45)), 1); e.tampa.rotation.set(lerp(-1.02, 0.42, fecha), 0, 0); e.tampa.rotation.order = "ZXY"; e.tampa.rotation.z = (o.zanga ?? 0) * -0.35 * e.s * -1; e.baixo.rotation.set(lerp(1.05, 0.44, ss(0.45, 1, fecha)), 0, 0); }
    // boca
    const bo = clamp01(o.boca ?? 0); this.boca.visible = bo > 0.03; this.boca.scale.set(lerp(0.75, 1.15, bo), Math.max(0.05, bo * 1.25), 1); this.boca.position.y = -0.125 - 0.032 * bo;
  }
}
/** um ponto do mundo no espaço do gato (para a pata) */
export const noGato = (g: Gato, p: V3): V3 => { g.grupo.updateMatrixWorld(true); const v = g.grupo.worldToLocal(new THREE.Vector3(...p)); return [v.x, v.y, v.z]; };
/** a cara do gato em desenho, com o centro em (x, y) e raio r: `olho` aberto, dorme ou deboche; `ox`: para onde olha (-1 a 1) */
export const caraDeGato = (g: CanvasRenderingContext2D, x: number, y: number, r: number, o: { cores?: CoresGato; olho?: "aberto" | "dorme" | "deboche"; ox?: number } = {}) => {
  const k = { ...PADRAO, ...o.cores }; g.save(); g.translate(x, y); g.scale(r, r); g.lineJoin = g.lineCap = "round";
  for (const s of [-1, 1]) { g.fillStyle = k.pelo; g.beginPath(); g.moveTo(s * 0.95, -0.2); g.lineTo(s * 0.86, -1.25); g.lineTo(s * 0.2, -0.72); g.fill(); g.fillStyle = "#e59aa2"; g.beginPath(); g.moveTo(s * 0.82, -0.5); g.lineTo(s * 0.78, -1.02); g.lineTo(s * 0.42, -0.74); g.fill(); }
  g.fillStyle = k.pelo; g.beginPath(); g.ellipse(0, 0, 1.06, 0.88, 0, 0, 7); g.fill();
  g.strokeStyle = k.listra; g.lineWidth = 0.1; for (const v of [-0.24, 0, 0.24]) { g.beginPath(); g.moveTo(v, -0.82); g.lineTo(v * 0.9, -0.5); g.stroke(); } for (const s of [-1, 1]) for (const v of [0.1, 0.34]) { g.beginPath(); g.moveTo(s * 1.0, v); g.lineTo(s * 0.8, v + 0.02); g.stroke(); }
  g.fillStyle = k.claro; g.beginPath(); g.ellipse(0, 0.44, 0.56, 0.38, 0, 0, 7); g.fill();
  for (const s of [-1, 1]) {
    if (o.olho === "dorme") { g.strokeStyle = "#23222b"; g.lineWidth = 0.08; g.beginPath(); g.arc(s * 0.44, -0.08, 0.2, 0.3, Math.PI - 0.3); g.stroke(); continue; }
    g.fillStyle = "#1a1c22"; g.beginPath(); g.arc(s * 0.44, -0.06, 0.31, 0, 7); g.fill(); g.fillStyle = "#c6dc4e"; g.beginPath(); g.arc(s * 0.44, -0.06, 0.26, 0, 7); g.fill(); g.fillStyle = "#0d0d12"; g.beginPath(); g.ellipse(s * 0.44 + (o.ox ?? 0) * 0.1, -0.06, o.olho === "deboche" ? 0.05 : 0.13, 0.2, 0, 0, 7); g.fill(); g.fillStyle = "#fff"; g.beginPath(); g.arc(s * 0.44 + 0.08, -0.16, 0.05, 0, 7); g.fill();
    if (o.olho === "deboche") { g.fillStyle = k.pelo; g.beginPath(); g.arc(s * 0.44, -0.06, 0.32, Math.PI, 0); g.fill(); g.strokeStyle = "#23222b"; g.lineWidth = 0.06; g.beginPath(); g.moveTo(s * 0.44 - 0.32, -0.06); g.lineTo(s * 0.44 + 0.32, -0.06); g.stroke(); }
  }
  g.fillStyle = "#e58b95"; g.beginPath(); g.ellipse(0, 0.24, 0.13, 0.085, 0, 0, 7); g.fill(); g.strokeStyle = "#23222b"; g.lineWidth = 0.05; g.beginPath(); g.moveTo(0, 0.3); g.lineTo(0, 0.42); for (const s of [-1, 1]) { g.moveTo(0, 0.42); g.quadraticCurveTo(s * 0.12, 0.62, s * 0.3, 0.48); } g.stroke();
  g.strokeStyle = "#fff"; g.lineWidth = 0.035; for (const s of [-1, 1]) for (const v of [-1, 0, 1]) { g.beginPath(); g.moveTo(s * 0.5, 0.36 + v * 0.08); g.lineTo(s * 1.3, 0.32 + v * 0.2); g.stroke(); }
  g.restore();
};
