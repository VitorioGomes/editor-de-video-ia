// A praia, na noite da virada: areia que se molha e se escreve, mar com ondas que vão e voltam, lua, enseada acesa, calçadão com coqueiros (do lado da
// câmera), tochas, barquinhos com vela e fogos com reflexo na água. Use com LOOKS.praia. O guia explica cada parte ("Na praia").
//   praiaNoite({ ondas, fogos, antes, depois, troca, velas })   o cenário inteiro; chame posar(f, { pes }) em todo quadro
//   escritaNaAreia("250", { x, z, altura, de, ate })            o que se escreve na areia, traço por traço (letras, números, acentos)
//   ondaQueRevela({ cobre, mostra })                            a onda que apaga o que está em `antes` e, na volta, mostra o que está em `depois`
//   new Fogos([{ f, p, cor }])                                  os fogos, que servem em qualquer cenário aberto
//   listaQueDesenrola({ titulo, itens })                        o papel que desenrola pelo chão, com marcas de metro; varaLevada() o entrega para a onda
//   graveto, lapisGrande, caixaTermica, tocha, chapeuPanama     os objetos
// A areia fica em z > -2,2 e o mar em z < -2,2. Tudo sai do quadro f, sem estado: o mesmo quadro dá sempre a mesma imagem.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { NOINK } from "./fx/ink";
import { Kit, peca, no } from "./kit";
import { lua } from "./cenarios";
import { clamp01, lerp, rng, smooth, easeOut, V3 } from "./tempo";

// ---------------- a forma da praia ----------------
export const NIVEL = -0.06;
export const areiaY = (z: number) => { const d = Math.max(0, -1.1 - z); return -(0.04 * d + 0.01 * d * d); };
const GL_AREIA = `float areiaY(float z){ float d=max(0.,-1.1-z); return -(.04*d+.01*d*d); }
float lobos(float x){ return .15*sin(x*1.7+1.3)+.085*sin(x*3.9+.5)+.04*sin(x*8.3+2.); }`;
const lobos = (x: number) => 0.15 * Math.sin(x * 1.7 + 1.3) + 0.085 * Math.sin(x * 3.9 + 0.5) + 0.04 * Math.sin(x * 8.3 + 2);

// ---------------- as ondas: [quadro em que passa da beira, até onde sobe (z), quadros subindo, parada, descendo, espuma] ----------------
export type Onda = { s: number; ate: number; sobe: number; fica: number; desce: number; espuma?: number; crista?: number };
const BEIRA = -2.12;
const ondaEm = (o: Onda, f: number): [number, number] => { // [quanto subiu, espuma]
  const t = f - o.s, e = o.espuma ?? 1;
  if (t < 0) return [0, 0];
  if (t < o.sobe) return [1 - (1 - t / o.sobe) ** 1.8, e];
  if (t < o.sobe + o.fica) return [1, e];
  const u = clamp01((t - o.sobe - o.fica) / o.desce);
  return [1 - u ** 1.5 * (1 + 0.0 * u), e * lerp(1, 0.3, smooth(u * 1.4))];
};
/** a frente da água (z, no meio da praia), a espuma dela e a linha molhada */
export const frenteEm = (ondas: Onda[], f: number) => {
  let z = BEIRA + 0.1 * Math.sin(f * 0.05), esp = 0.55;
  for (const o of ondas) { const [k, e] = ondaEm(o, f); if (k > 0) { const q = lerp(BEIRA, o.ate, k); if (q > z) { z = q; esp = e; } } }
  let molh = -0.75;
  for (const o of ondas) if (f >= o.s) { const pico = Math.min(f, o.s + o.sobe); const alto = lerp(BEIRA, o.ate, ondaEm(o, pico)[0]); molh = Math.max(molh, alto - Math.max(0, f - o.s - o.sobe) * 0.0006); }
  return { z, esp, molh: Math.max(molh, z) };
};
const cristas = (ondas: Onda[], f: number) => ondas.filter((o) => f > o.s - 130 && f < o.s + 26).slice(0, 4).map((o) => {
  const u = (f - (o.s - 130)) / 130, a = o.crista ?? 0.2;
  const z = u < 1 ? lerp(-19, BEIRA - 0.55, u) : BEIRA - 0.55 + (u - 1) * 6;
  const h = a * smooth(u / 0.7) * (1 - smooth((u - 0.93) / 0.2));
  return new THREE.Vector4(z, h, 0.3 + 0.5 * (1 - clamp01(u)), smooth((u - 0.72) / 0.2) * (1 - smooth((u - 1.02) / 0.16)));
});
/** a altura da água num ponto (sem as cristas): para o que boia */
export const aguaY = (ondas: Onda[], f: number, x: number, z: number) => {
  const F = frenteEm(ondas, f), d = F.z + lobos(x) - z;
  if (d <= 0) return -9;
  let y = Math.max(NIVEL + 0.012 * Math.sin(z * 2.1 + f * 0.09) , areiaY(z) + 0.075 * (1 - Math.exp(-d / 0.35)));
  for (const c of cristas(ondas, f)) { const s = z - (c.x + 0.35 * Math.sin(x * 0.55 + 0.7)); y += c.y * Math.exp(-((s / (s > 0 ? 0.55 * c.z : 1.6 * c.z)) ** 2)); }
  return y;
};

// ---------------- texturas ----------------
/** R: ondulação macia; G: renda (a borda das células, para a espuma); B: ruído fino. Emenda nos quatro lados */
let _ruido: THREE.DataTexture | null = null;
const ruidoTex = () => {
  if (_ruido) return _ruido;
  const N = 512, d = new Uint8Array(N * N * 4), R = rng(41);
  const grade = (n: number) => { const g = new Float32Array(n * n).map(() => R()); return (x: number, y: number) => { const X = x * n, Y = y * n, i = Math.floor(X), j = Math.floor(Y), u = smooth(X - i), v = smooth(Y - j), a = (p: number, q: number) => g[((q + n) % n) * n + ((p + n) % n)]; return lerp(lerp(a(i, j), a(i + 1, j), u), lerp(a(i, j + 1), a(i + 1, j + 1), u), v); }; };
  const o1 = [grade(6), grade(13), grade(29), grade(61)], o2 = [grade(24), grade(53), grade(113)];
  const C = 13, pts: [number, number][] = []; for (let j = 0; j < C; j++) for (let i = 0; i < C; i++) pts.push([(i + 0.1 + 0.8 * R()) / C, (j + 0.1 + 0.8 * R()) / C]);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const u = x / N, v = y / N, q = (y * N + x) * 4;
    const a = o1[0](u, v) * 0.5 + o1[1](u, v) * 0.27 + o1[2](u, v) * 0.15 + o1[3](u, v) * 0.08, b = o2[0](u, v) * 0.5 + o2[1](u, v) * 0.3 + o2[2](u, v) * 0.2;
    const w = (o1[2](v, u) - 0.5) * 0.03, uu = u + w, vv = v - w; let f1 = 9, f2 = 9; const ci = Math.floor(uu * C), cj = Math.floor(vv * C);
    for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) { const i = ci + di, j = cj + dj, p = pts[(((j % C) + C) % C) * C + (((i % C) + C) % C)], px = p[0] + Math.floor(i / C), py = p[1] + Math.floor(j / C), dd = Math.hypot(uu - px, vv - py) * C; if (dd < f1) { f2 = f1; f1 = dd; } else if (dd < f2) f2 = dd; }
    d[q] = a * 255; d[q + 1] = clamp01((f2 - f1) * 1.4) * 255; d[q + 2] = b * 255; d[q + 3] = 255;
  }
  const t = new THREE.DataTexture(d, N, N); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 16; t.needsUpdate = true;
  return (_ruido = t);
};

// ---------------- a luz que os fogos e a lua põem na água ----------------
const NF = 8;
export type Quadro = { x: number; z: number; l: number; a: number };
const fazUni = () => ({
  uT: { value: 0 }, uFrente: { value: -2.6 }, uMolh: { value: -0.7 }, uEsp: { value: 1 }, uC: { value: [0, 1, 2, 3].map(() => new THREE.Vector4(-99, 0, 1, 0)) },
  uFp: { value: Array.from({ length: NF }, () => new THREE.Vector3(0, 20, -45)) }, uFc: { value: Array.from({ length: NF }, () => new THREE.Vector3()) },
  uFogo: { value: new THREE.Vector3() }, uLua: { value: new THREE.Vector3(-0.3, 0.3, -0.85).normalize() }, uR: { value: null as THREE.Texture | null },
  uSulco: { value: null as THREE.Texture | null }, uSulcoB: { value: null as THREE.Texture | null }, uTroca: { value: 0 }, uPreso: { value: 0 }, uPe: { value: [new THREE.Vector3(9, 9, 0), new THREE.Vector3(9, 9, 0)] },
});
type Uni = ReturnType<typeof fazUni>;
const GL_LUZ = `uniform float uT; uniform float uFrente; uniform float uMolh; uniform float uEsp; uniform vec3 uFp[${NF}]; uniform vec3 uFc[${NF}]; uniform vec3 uFogo; uniform vec3 uLua; uniform sampler2D uR;
vec3 ceuCor(vec3 d){ float y=max(d.y,0.); vec3 c=mix(vec3(.061,.061,.2),vec3(.007,.016,.085),smoothstep(0.,.2,y)); return mix(c,vec3(.002,.003,.014),smoothstep(.15,.7,y)); }
vec3 brilhos(vec3 P, vec3 R, float larg){ vec3 s=vec3(0.); vec2 b=normalize(R.xz+1e-5);
  for(int i=0;i<${NF};i++){ vec3 v=normalize(uFp[i]-P); vec2 a=normalize(v.xz); float cr=a.x*b.y-a.y*b.x, fr=step(0.,dot(a,b)); s+=uFc[i]*fr*exp(-cr*cr/larg)*exp(-max(0.,abs(R.y-v.y)-.1)*3.2); }
  vec2 l=normalize(uLua.xz); float cl=l.x*b.y-l.y*b.x; s+=vec3(.8,.86,1.)*.55*step(0.,dot(l,b))*exp(-cl*cl/(larg*.35))*exp(-abs(R.y-uLua.y)*2.6); return s; }
`;

// ---------------- a areia ----------------
const areia = (uni: Uni, QUADRO: Quadro) => {
  const R = rng(12), N = 1024, h = document.createElement("canvas"); h.width = h.height = N; const g = h.getContext("2d")!;
  g.fillStyle = "#bd9b74"; g.fillRect(0, 0, N, N);
  const vol = (x: number, y: number, r: number, cor: string) => { for (const ox of [-N, 0, N]) for (const oy of [-N, 0, N]) { const a = x + ox, b = y + oy; if (a < -r || b < -r || a > N + r || b > N + r) continue; const q = g.createRadialGradient(a, b, 0, a, b, r); q.addColorStop(0, cor); q.addColorStop(1, cor.replace(/[\d.]+\)$/, "0)")); g.fillStyle = q; g.fillRect(a - r, b - r, 2 * r, 2 * r); } };
  for (let i = 0; i < 90; i++) vol(R() * N, R() * N, 60 + R() * 150, R() > 0.5 ? `rgba(236,206,160,${0.05 + R() * 0.08})` : `rgba(96,66,44,${0.05 + R() * 0.08})`);
  for (let i = 0; i < 52000; i++) { const v = R(); g.fillStyle = v < 0.45 ? `rgba(80,54,36,${0.1 + R() * 0.22})` : v < 0.93 ? `rgba(255,232,194,${0.08 + R() * 0.22})` : `rgba(255,250,240,${0.3 + R() * 0.4})`; const s = 1 + R() * 2.2; g.fillRect(R() * N, R() * N, s, s); }
  for (let i = 0; i < 60; i++) { const x = R() * N, y = R() * N, s = 3 + R() * 6; g.fillStyle = R() > 0.5 ? "rgba(248,236,220,0.75)" : "rgba(112,82,64,0.6)"; g.beginPath(); g.ellipse(x, y, s, s * (0.5 + R() * 0.4), R() * 3, 0, 7); g.fill(); } // conchinhas
  const map = new THREE.CanvasTexture(h); map.colorSpace = THREE.SRGBColorSpace; map.wrapS = map.wrapT = THREE.RepeatWrapping; map.anisotropy = 16;
  const L = 34, Z0 = -5.2, Z1 = 17, nx = 120, nz = 90, geo = new THREE.PlaneGeometry(L, Z1 - Z0, nx, nz); geo.rotateX(-Math.PI / 2); geo.translate(0, 0, (Z0 + Z1) / 2);
  const p = geo.attributes.position as THREE.BufferAttribute, uv = geo.attributes.uv as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), longe = smooth((Math.hypot(x * 0.9, z - 0.4) - 2.6) / 2.5); p.setY(i, areiaY(z) + (z > -1.2 ? longe * (0.05 * Math.sin(x * 1.1 + z * 0.7) + 0.035 * Math.sin(z * 1.9 - x * 0.6) + 0.03) : 0)); uv.setXY(i, x / 1.7, z / 1.7); }
  geo.computeVertexNormals();
  const m = new THREE.MeshStandardMaterial({ map, roughness: 0.93, envMapIntensity: 0.7 });
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, uni);
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vMundo;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvMundo = position;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
varying vec3 vMundo; uniform sampler2D uSulco; uniform sampler2D uSulcoB; uniform float uTroca; uniform float uPreso;
${GL_LUZ}${GL_AREIA}
float seco(vec2 q){ return smoothstep(-.03,.03,q.y-uFrente-lobos(q.x)); } // debaixo da espuma não se lê nada: o número aparece na borda da água que volta
float sulco(vec2 q){ vec2 u=vec2((q.x-${QUADRO.x.toFixed(2)})/${QUADRO.l.toFixed(2)}+.5, 1.-((q.y-${QUADRO.z.toFixed(2)})/${QUADRO.a.toFixed(2)}+.5)); if(u.x<.01||u.x>.99||u.y<.01||u.y>.99) return 0.; return mix(texture2D(uSulco,u).r, texture2D(uSulcoB,u).r*seco(q), uTroca); }
float relevo(vec2 q){ return texture2D(uR,q*.34).r*.055+texture2D(uR,q*1.13+.3).r*.02+texture2D(uR,q*2.6).b*.007; }
float preso(vec2 q){ vec2 u=vec2((q.x-${QUADRO.x.toFixed(2)})/${QUADRO.l.toFixed(2)}+.5, 1.-((q.y-${QUADRO.z.toFixed(2)})/${QUADRO.a.toFixed(2)}+.5)); if(u.x<.01||u.x>.99||u.y<.01||u.y>.99) return 0.; return smoothstep(.12,.75,texture2D(uSulcoB,u).g*seco(q)); }
float molhadoG; float sulcoG; float presaG;`)
      .replace("#include <map_fragment>", `#include <map_fragment>
  vec2 q0=vMundo.xz; vec2 qt=q0+(texture2D(uR,q0*3.1).rb-.5)*.011; sulcoG=smoothstep(.12,.75,sulco(qt));
  float bz=uMolh+lobos(q0.x)*.9+.05*(texture2D(uR,q0*.6).r-.5); molhadoG=1.-smoothstep(bz-.14,bz+.05,q0.y);
  diffuseColor.rgb*=mix(vec3(1.),vec3(.47,.45,.47),molhadoG); diffuseColor.rgb*=mix(1.,.34,sulcoG);
  presaG=uPreso*preso(qt)*smoothstep(.28,.5,texture2D(uR,q0*5.3).b+.12); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.93,.95,.97),presaG);`)
      .replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\n roughnessFactor=mix(roughnessFactor,.42,molhadoG*(1.-presaG));")
      .replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
  { float e=.006, dist=length(vViewPosition), fino=1.-.8*smoothstep(4.,11.,dist); vec2 q=vMundo.xz; float h0=relevo(q); vec2 gr=vec2(relevo(q+vec2(e*2.,0.))-h0, relevo(q+vec2(0.,e*2.))-h0)/(e*2.)*fino*mix(1.,.28,molhadoG);
    vec2 qs=q+(texture2D(uR,q*3.1).rb-.5)*.011; vec2 gs=vec2(sulco(qs+vec2(e,0.))-sulco(qs-vec2(e,0.)), sulco(qs+vec2(0.,e))-sulco(qs-vec2(0.,e)))/(2.*e)*.022*(1.-presaG);
    normal=normalize(normal+mat3(viewMatrix)*vec3(-gr.x+gs.x,0.,-gr.y+gs.y)); }`)
      .replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
  { vec3 V=normalize(cameraPosition-vMundo); vec3 n=normalize(vec3((texture2D(uR,vMundo.xz*.9).r-.5)*.09,1.,(texture2D(uR,vMundo.zx*.9+.4).r-.5)*.09)); vec3 rf=reflect(-V,n); float fr=.05+.6*pow(1.-max(dot(n,V),0.),4.);
    totalEmissiveRadiance+=molhadoG*(1.-sulcoG*.8)*(ceuCor(rf)*1.1+brilhos(vMundo,rf,.03)*.7)*fr; totalEmissiveRadiance+=diffuseColor.rgb*uFogo*.05; }`);
  };
  const o = new THREE.Mesh(geo, m); o.receiveShadow = true; o.layers.set(NOINK); o.name = "areia";
  return o;
};

// ---------------- o mar (a mesma malha faz o mar de longe, a crista e a lâmina que sobe a areia) ----------------
const mar = (uni: Uni) => {
  const zs: number[] = []; for (let z = 2.3; z > -7; z -= 0.055) zs.push(z); for (let z = -7, p = 0.06; z > -420; p *= 1.075) { z -= p; zs.push(z); }
  const nx = 150, pos: number[] = [], idx: number[] = [];
  zs.forEach((z) => { const L = 11 + Math.max(0, -z) * 1.6; for (let i = 0; i <= nx; i++) { const u = (i / nx) * 2 - 1; pos.push(u * L * (0.45 + 0.55 * Math.abs(u)), 0, z); } });
  for (let j = 0; j < zs.length - 1; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + 1, c = a + nx + 1, d = c + 1; idx.push(a, b, c, b, d, c); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
  const alt = `uniform vec4 uC[4];
float altura(vec2 q, out float esp, out float crista){ float d=uFrente+lobos(q.x)-q.y; esp=d; crista=0.; float s0=areiaY(q.y);
  float y=${NIVEL.toFixed(3)}+smoothstep(-2.4,-9.,q.y)*(.035*sin(q.y*1.25+uT*.055+sin(q.x*.3))+.03*sin(q.y*.62-q.x*.23+uT*.043)+.02*sin(q.x*.9+q.y*.4+uT*.05));
  y=max(y,s0+.075*(1.-exp(-max(d,0.)/.35)));
  for(int i=0;i<4;i++){ float s=q.y-(uC[i].x+.35*sin(q.x*.55+.7)+.12*sin(q.x*1.7)); float w=s>0.?.55*uC[i].z:1.6*uC[i].z; float k=exp(-(s/w)*(s/w)); y+=uC[i].y*k*(.82+.18*sin(q.x*1.1+uC[i].x)); crista=max(crista,k*uC[i].w); crista=max(crista,uC[i].w*step(s,0.)*exp(s/.9)*.8); }
  return y; }`;
  const m = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, fog: false, uniforms: uni,
    vertexShader: `varying vec3 vW; varying float vD; varying float vCr; uniform float uT; uniform float uFrente; ${GL_AREIA}\n${alt}
void main(){ float e,c; vec3 p=position; p.y=altura(p.xz,e,c); vW=p; vD=e; vCr=c; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,
    fragmentShader: `varying vec3 vW; varying float vD; varying float vCr; uniform vec3 uPe[2]; ${GL_LUZ}${GL_AREIA}\n${alt}
void main(){
  float ig,cr; vec2 q=vW.xz; float d=uFrente+lobos(q.x)-q.y; d+=.03*(texture2D(uR,q*1.7).r-.5); if(d<0.) discard;
  float e=.03+.004*length(cameraPosition-vW); float h0=altura(q,ig,cr), hx=altura(q+vec2(e,0.),ig,cr), hz=altura(q+vec2(0.,e),ig,cr); altura(q,ig,cr);
  vec2 gr=vec2(hx-h0,hz-h0)/e; float perto=smoothstep(-2.,-4.5,q.y);
  vec2 a=q*.31+vec2(uT*.0011,uT*.0017), b=q*.73+vec2(-uT*.0019,uT*.0013), c2=q*.085+vec2(uT*.0006,-uT*.0004); float k=.012;
  vec2 rp=vec2(texture2D(uR,a+vec2(k,0.)).r-texture2D(uR,a-vec2(k,0.)).r, texture2D(uR,a+vec2(0.,k)).r-texture2D(uR,a-vec2(0.,k)).r)*1.05+vec2(texture2D(uR,b+vec2(k,0.)).r-texture2D(uR,b-vec2(k,0.)).r, texture2D(uR,b+vec2(0.,k)).r-texture2D(uR,b-vec2(0.,k)).r)*.7+vec2(texture2D(uR,c2+vec2(k,0.)).r-texture2D(uR,c2-vec2(k,0.)).r, texture2D(uR,c2+vec2(0.,k)).r-texture2D(uR,c2-vec2(0.,k)).r)*.8;
  vec3 N=normalize(vec3(-gr.x-rp.x*mix(.35,1.,perto),1.,-gr.y-rp.y*mix(.35,1.,perto)));
  vec3 V=normalize(cameraPosition-vW); vec3 R=reflect(-V,N); R.y=abs(R.y)+.01; float fr=.04+.8*pow(1.-clamp(dot(N,V),0.,1.),4.);
  float prof=max(0.,vW.y-areiaY(q.y)); float fundo=smoothstep(.03,.5,prof);
  vec3 agua=mix(vec3(.030,.085,.115),vec3(.006,.020,.062),fundo); agua+=vec3(.03,.12,.13)*smoothstep(.05,.3,h0-(${NIVEL.toFixed(3)}))*(1.-smoothstep(-3.,-1.8,q.y))*.8; agua+=uFogo*vec3(.02,.03,.04);
  float longe=smoothstep(30.,220.,length(cameraPosition-vW));
  vec3 col=mix(agua,ceuCor(R)*1.25,fr)+brilhos(vW,R,.012+.02*(1.-perto))*(.2+fr)*mix(1.,.6,longe);
  col=mix(col,vec3(.058,.06,.19),longe*.75);
  // a espuma: a borda grossa, a renda atrás dela (que anda com a água) e a crista que quebra
  vec2 ad=vec2(q.x,q.y-uFrente*.82); ad+=(vec2(texture2D(uR,ad*.21).r,texture2D(uR,ad.yx*.23+.5).r)-.5)*.55+(vec2(texture2D(uR,ad*.9).b,texture2D(uR,ad.yx*.9+.3).b)-.5)*.045; float r1=texture2D(uR,ad*.55).g, r2=texture2D(uR,ad*1.25+.37).g, nn=texture2D(uR,ad*1.9).b, grande=texture2D(uR,ad*.17+.2).r;
  float praia=smoothstep(-3.6,-2.3,q.y);
  float borda=1.-smoothstep(.02,.07+.13*grande,d);
  float cob=clamp(uEsp*exp(-d/(1.1+1.2*max(0.,uEsp-1.)))*1.1+praia*.16*uEsp,0.,1.45)*(.62+.76*grande);
  float renda=max(1.-smoothstep(cob*.62-.1,cob*.62+.07,r1), (1.-smoothstep(cob*.42-.1,cob*.42+.05,r2))*.75);
  float es=max(borda,renda*praia*smoothstep(.02,.12,cob)); es=max(es,smoothstep(.95,1.25,cob)*praia);
  float nc=texture2D(uR,vec2(q.x*.7,q.y*1.1+uT*.004)).b; es=max(es,smoothstep(.34,.62,vCr*(.55+.9*nc)));
  for(int i=0;i<2;i++){ float rr=length((q-uPe[i].xy)*vec2(1.,1.15)); es=max(es,(1.-smoothstep(.02,.06,abs(rr-uPe[i].z-.03*sin(uT*.2+atan(q.y,q.x)*3.))))*.8*step(.05,d)); }
  es*=.86+.28*(nn-.5); es=clamp(es,0.,1.);
  vec3 luzE=vec3(.60,.63,.72)+uFogo*.27+vec3(.10,.05,.0)*exp(-length(q-vec2(0.,-.6))*.35);
  col=mix(col,luzE*(.6+.4*nn+.3*smoothstep(.02,.4,r1)),es);
  float al=mix(.34,.985,smoothstep(.02,.34,prof)); al=mix(al,1.,longe); al=max(al,es*.97)*smoothstep(0.,.012,d);
  gl_FragColor=vec4(col,al); }`,
  });
  const o = new THREE.Mesh(g, m); o.frustumCulled = false; o.layers.set(NOINK); o.renderOrder = 1; o.name = "mar";
  return o;
};

// ---------------- os fogos ----------------
/** `f`: o quadro em que abre; `p`: onde; `r`: o raio (m); `sobe`: quantos quadros o foguete leva para subir (0 = sem foguete) */
export type Fogo = { f: number; p: V3; cor: string; cor2?: string; tipo?: "bola" | "chorao" | "anel" | "dupla"; r?: number; n?: number; sobe?: number; vida?: number; /** o rastro do foguete maior, para se ver subir */ forte?: boolean };
const TR = 7;
export class Fogos {
  readonly grupo = new THREE.Group();
  readonly luz = new THREE.DirectionalLight("#ffffff", 0);
  readonly luzF = new THREE.HemisphereLight("#ffffff", "#000000", 0);
  private uT = { value: 0 };
  /** `reflexo`: põe o reflexo na água (só com o mar embaixo) */
  constructor(readonly lista: Fogo[], reflexo = false, private uni?: Uni) {
    const P: number[] = [], D: number[] = [], C: number[] = [], A: number[] = [], B: number[] = [], I: number[] = []; const cor = new THREE.Color(); let v = 0;
    const fita = (c: V3, d: V3, t0: number, vida: number, rastro: number, larg: number, k: THREE.Color, grav: number, seed: number, arr: number) => {
      for (let i = 0; i <= TR; i++) for (const s of [-1, 1]) { P.push(...c); D.push(...d); C.push(k.r, k.g, k.b); A.push(t0, vida, rastro, larg); B.push(i / TR, s, grav, seed + (arr ? 10 : 0)); }
      for (let i = 0; i < TR; i++) { const a = v + i * 2; I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } v += (TR + 1) * 2;
    };
    lista.forEach((q, j) => {
      const R = rng(900 + j * 37), tipo = q.tipo ?? "bola", r = q.r ?? 6, n = q.n ?? (tipo === "chorao" ? 90 : tipo === "anel" ? 60 : 130), vida = q.vida ?? (tipo === "chorao" ? 2.7 : 1.75);
      // o foguete: sobe da água até o ponto
      const sobe = q.sobe ?? 26; if (sobe) { cor.set("#ffcf8a").multiplyScalar(1.9); fita(q.p, [(R() - 0.5) * 1.6, q.p[1] - NIVEL, 0], q.f - sobe, sobe / 30, q.forte ? 0.55 : 0.34, q.forte ? 0.2 : 0.1, cor, 0, R(), 1); }
      const eixo = new THREE.Vector3(R() - 0.5, 1.3, R() - 0.2).normalize(), u = new THREE.Vector3(1, 0, 0).cross(eixo).normalize(), w = eixo.clone().cross(u);
      for (let i = 0; i < n; i++) {
        const y = 1 - (2 * (i + 0.5)) / n, a = i * 2.39996 + R() * 0.3, h = Math.sqrt(1 - y * y), va = tipo === "dupla" && i % 3 === 0 ? 0.5 : 0.9 + R() * 0.16;
        let d: V3 = [Math.cos(a) * h * r * va, y * r * va, Math.sin(a) * h * r * va];
        if (tipo === "anel") { const b = (i / n) * Math.PI * 2, x = u.clone().multiplyScalar(Math.cos(b) * r).addScaledVector(w, Math.sin(b) * r); d = [x.x, x.y, x.z]; }
        cor.set(q.cor2 && (tipo === "dupla" ? i % 3 === 0 : i % 2 === 0) ? q.cor2 : q.cor).multiplyScalar(tipo === "chorao" ? 1.7 : 2.0);
        fita(q.p, d, q.f, vida * (0.8 + R() * 0.3), tipo === "chorao" ? 0.62 : 0.3, tipo === "chorao" ? 0.075 : 0.1, cor, tipo === "chorao" ? 2.4 : 1.5, R(), 0);
      }
    });
    const g = new THREE.BufferGeometry(); const at = (n: string, a: number[], k: number) => g.setAttribute(n, new THREE.Float32BufferAttribute(a, k));
    at("position", P, 3); at("aD", D, 3); at("aC", C, 3); at("aA", A, 4); at("aB", B, 4); g.setIndex(I);
    const mat = (espelho: boolean) => new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false, uniforms: { uT: this.uT, uE: { value: espelho ? 1 : 0 } },
      vertexShader: `attribute vec3 aD; attribute vec3 aC; attribute vec4 aA; attribute vec4 aB; uniform float uT; uniform float uE; varying vec3 vC; varying float vS;
vec3 onde(float t){ if(aB.w>=10.){ float u=clamp(t/aA.y,0.,1.); float s=1.-pow(1.-u,1.9); return position-vec3(aD.x*(1.-s),aD.y*(1.-s),0.)+vec3(.12*sin(t*21.+aB.w),0.,0.); }
  float k=1.-exp(-t*2.6); return position+aD*k-vec3(0.,aB.z*t*t*.62,0.); }
void main(){ float t=(uT-aA.x)/30.; float vida=aA.y; float s=aB.x; bool ar=aB.w>=10.; float fim=ar?vida+.12:vida; if(t<.02||t>fim+aA.z){ gl_Position=vec4(2.,2.,2.,1.); return; }
  float ta=max(0.,min(t,fim)-s*aA.z*min(1.,t/.35)); vec3 p=onde(ta), p2=onde(ta+.02); 
  float br=ar?(1.-smoothstep(vida-.12,vida+.12,t))*smoothstep(0.,.1,t):pow(clamp(1.-t/vida,0.,1.),1.15); br*=pow(1.-s,1.25);
  float cint=ar?1.:mix(1.,.62+.38*sin(uT*.9+aB.w*60.),smoothstep(.45,.8,t/vida)); br*=cint; if(!ar) br*=smoothstep(0.,.17,t); float larg=aA.w*(1.-.75*s)*(ar?1.:mix(1.25,.75,t/vida));
  if(uE>.5){ float n=${NIVEL.toFixed(3)}; p.y=n-(p.y-n)*.27; p2.y=n-(p2.y-n)*.27; float on=.34*sin(p.y*7.+uT*.21)+.2*sin(p.y*15.-uT*.17+aB.w*6.); p.x+=on; p2.x+=on; br*=.36*(ar?1.:smoothstep(.08,.5,t)); larg*=1.7; }
  vec4 a=viewMatrix*vec4(p,1.), b=viewMatrix*vec4(p2,1.); vec2 dir=b.xy/-b.z-a.xy/-a.z; dir=length(dir)<1e-6?vec2(0.,1.):normalize(dir); a.xy+=vec2(-dir.y,dir.x)*aB.y*larg;
  vC=mix(aC,vec3(dot(aC,vec3(.33)))*1.5,(ar||uE>.5)?0.:.55*(1.-smoothstep(0.,.22,t)))*br; vS=aB.y; gl_Position=projectionMatrix*a; }`,
      fragmentShader: `varying vec3 vC; varying float vS; void main(){ float k=max(0.,1.-vS*vS); gl_FragColor=vec4(clamp(vC,0.,3.)*k*k,1.); }`,
    });
    (reflexo ? [false, true] : [false]).forEach((e) => { const m = new THREE.Mesh(g, mat(e)); m.frustumCulled = false; m.layers.set(NOINK); m.renderOrder = e ? 2 : 0; this.grupo.add(m); });
    // a fumaça clareada no miolo de cada estouro
    const c = document.createElement("canvas"); c.width = c.height = 128; const x = c.getContext("2d")!, rg = x.createRadialGradient(64, 64, 0, 64, 64, 64); for (let i = 0; i <= 24; i++) { const u = i / 24; rg.addColorStop(u, `rgba(255,255,255,${(0.55 * Math.exp(-u * u * 5.5) * (1 - u * u)).toFixed(4)})`); } x.fillStyle = rg; x.fillRect(0, 0, 128, 128); const t = new THREE.CanvasTexture(c);
    this.halos = lista.map((q) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, color: q.cor, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, fog: false, opacity: 0 })); s.position.set(...q.p); s.layers.set(NOINK); s.renderOrder = 0; this.grupo.add(s); return s; });
    this.luz.position.set(0, 14, -30); this.grupo.add(this.luz, this.luz.target, this.luzF);
  }
  private halos: THREE.Sprite[];
  /** a força da luz dos fogos em cima de quem está em cena (mais quando eles aparecem de frente) */
  poder = 1.1;
  /** quanto cada estouro ilumina: sobe em 5 quadros e cai devagar, sem piscar */
  static forca = (q: Fogo, f: number) => { const t = f - q.f; if (t < 0) return 0; const v = (q.vida ?? (q.tipo === "chorao" ? 2.7 : 1.75)) * 30; return smooth(t / 6) * Math.max(0, 1 - t / v) ** 1.3 * ((q.r ?? 6) / 6); };
  posar(f: number) {
    this.uT.value = f; const soma = new THREE.Vector3(), c = new THREE.Color(), dir = new THREE.Vector3(); let tot = 0;
    const vivos = this.lista.map((q, i) => ({ q, i, k: Fogos.forca(q, f) })); vivos.forEach(({ q, i, k }) => { const s = this.halos[i], t = f - q.f; s.visible = k > 0.004; if (s.visible) { s.scale.setScalar((q.r ?? 6) * (1.4 + 1.1 * easeOut(t / 40))); (s.material as THREE.SpriteMaterial).opacity = 0.24 * k; } });
    const m = vivos.filter((x) => x.k > 0.003).sort((a, b) => b.k - a.k);
    const uni = this.uni; if (uni) for (let i = 0; i < NF; i++) { const x = m[i]; if (!x) { uni.uFc.value[i].set(0, 0, 0); continue; } c.set(x.q.cor); uni.uFp.value[i].set(...x.q.p); uni.uFc.value[i].set(c.r, c.g, c.b).multiplyScalar(x.k * 0.9); }
    m.forEach((x) => { c.set(x.q.cor).lerp(new THREE.Color("#ffffff"), 0.22); soma.add(new THREE.Vector3(c.r, c.g, c.b).multiplyScalar(x.k)); dir.addScaledVector(new THREE.Vector3(...x.q.p), x.k); tot += x.k; });
    const forca = tot / (1 + 0.42 * tot); if (tot > 0) { soma.multiplyScalar(1 / tot); dir.multiplyScalar(1 / tot); } // satura: dois estouros juntos não dobram a luz
    if (uni) uni.uFogo.value.copy(soma).multiplyScalar(forca);
    this.luz.color.setRGB(soma.x, soma.y, soma.z); this.luz.intensity = forca * this.poder; if (tot > 0) this.luz.position.copy(dir); this.luzF.color.copy(this.luz.color); this.luzF.intensity = forca * 0.32;
  }
}

// ---------------- a orla, o calçadão, os coqueiros ----------------
const brilhoTex = (() => { let t: THREE.Texture | null = null; return () => { if (t) return t; const c = document.createElement("canvas"); c.width = c.height = 128; const x = c.getContext("2d")!, g = x.createRadialGradient(64, 64, 0, 64, 64, 64); for (let i = 0; i <= 30; i++) { const u = i / 30; g.addColorStop(u, `rgba(255,${Math.round(255 - 40 * Math.min(1, u * 2))},${Math.round(255 - 95 * Math.min(1, u * 2))},${((0.25 * Math.exp(-u * u * 7) + 0.75 * Math.exp(-u * u * 60)) * (1 - u * u)).toFixed(4)})`); } x.fillStyle = g; x.fillRect(0, 0, 128, 128); return (t = new THREE.CanvasTexture(c)); }; })();
const ponto = (p: V3, e: number, cor: string, o = 1) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: brilhoTex(), color: cor, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, fog: false, opacity: o })); s.position.set(...p); s.scale.setScalar(e); s.layers.set(NOINK); return s; };
const riscoTex = (() => { let t: THREE.Texture | null = null; return () => { if (t) return t; const c = document.createElement("canvas"); c.width = 32; c.height = 256; const x = c.getContext("2d")!, R = rng(8); for (let y = 0; y < 256; y += 3) { const k = Math.sin((y / 256) * Math.PI) ** 0.6 * (1 - y / 300), w = 5 + R() * 9; const g = x.createLinearGradient(16 - w, 0, 16 + w, 0); g.addColorStop(0, "rgba(255,255,255,0)"); g.addColorStop(0.5, `rgba(255,255,255,${k * (0.25 + R() * 0.75)})`); g.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = g; x.fillRect(0, y, 32, 2.4); } return (t = new THREE.CanvasTexture(c)); }; })();
const risco = (x: number, z: number, l: number, a: number, cor: string, o: number) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(l, a), new THREE.MeshBasicMaterial({ map: riscoTex(), color: cor, transparent: true, opacity: o, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, side: THREE.DoubleSide })); m.position.set(x, NIVEL - a / 2, z); m.layers.set(NOINK); m.renderOrder = 2; return m; };
const janelas = (semente: number) => { const c = document.createElement("canvas"); c.width = 128; c.height = 256; const g = c.getContext("2d")!, R = rng(semente); g.fillStyle = "#0c1022"; g.fillRect(0, 0, 128, 256); for (let y = 8; y < 250; y += 16) for (let x = 7; x < 122; x += 17) { const v = R(); if (v < 0.56) { g.fillStyle = v < 0.07 ? "#a9d4ff" : v < 0.36 ? "#ffc872" : "#ffe6b4"; g.globalAlpha = 0.5 + R() * 0.5; g.fillRect(x, y, 10, 10); g.globalAlpha = 1; } } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
const predios = (lista: [number, number, number, number, number, number][], brilho: number) => { // x, z, l, a, p, giro
  const g = new THREE.Group(), T = [janelas(3), janelas(4), janelas(5)];
  lista.forEach(([x, z, l, a, p, r], i) => { const t = T[i % 3].clone(); t.needsUpdate = true; t.repeat.set(Math.max(1, Math.round(l / 3)), Math.max(1, Math.round(a / 7))); const m = new THREE.MeshStandardMaterial({ color: "#1c2340", emissive: "#ffffff", emissiveMap: t, emissiveIntensity: brilho, roughness: 0.9 }), topo = new THREE.MeshStandardMaterial({ color: "#1a2038", roughness: 0.9 }); const o = new THREE.Mesh(new THREE.BoxGeometry(l, a, p), [m, m, topo, topo, m, m]); o.position.set(x, a / 2, z); o.rotation.y = r; o.layers.set(NOINK); g.add(o); });
  return g;
};
const coqueiro = (alt: number, semente: number) => {
  const R = rng(semente), g = new THREE.Group(), inc = (R() - 0.5) * 1.4, pts = [0, 0.3, 0.6, 1].map((u) => new THREE.Vector3(inc * u * u, alt * u, 0)), tr = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 18, 0.13, 9), new THREE.MeshStandardMaterial({ color: "#6b5140", roughness: 0.9 })); g.add(tr);
  const folhas: THREE.BufferGeometry[] = [];
  for (let i = 0; i < 11; i++) { const a = (i / 11) * Math.PI * 2 + R() * 0.4, L = 1.9 + R() * 0.7, sobe = 0.55 + R() * 0.5, P = (u: number) => new THREE.Vector3(Math.cos(a) * L * u, sobe * Math.sin(u * 2.1) - 1.25 * u * u, Math.sin(a) * L * u), pos: number[] = [], per = new THREE.Vector3(-Math.sin(a), 0, Math.cos(a));
    for (let k = 1; k <= 15; k++) for (const s of [-1, 1]) { const u = k / 15, c = P(u), w = 0.52 * Math.sin(u * 2.7 + 0.25), b = P(Math.max(0, u - 0.055)), t = c.clone().addScaledVector(per, s * w).add(new THREE.Vector3(Math.cos(a) * 0.14, -0.3 * w, Math.sin(a) * 0.14)); pos.push(b.x, b.y, b.z, c.x, c.y, c.z, t.x, t.y, t.z); }
    const q = new THREE.BufferGeometry(); q.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); q.computeVertexNormals(); folhas.push(q); }
  const f = new THREE.Mesh(mergeGeometries(folhas), new THREE.MeshStandardMaterial({ color: "#2f6b45", roughness: 0.7, side: THREE.DoubleSide })); f.position.copy(pts[3]); f.name = "copa"; g.add(f);
  for (let i = 0; i < 4; i++) { const c = new THREE.Mesh(new THREE.SphereGeometry(0.13, 14, 10), new THREE.MeshStandardMaterial({ color: "#7a8c3a", roughness: 0.6 })); c.position.set(pts[3].x + Math.cos(i * 1.7) * 0.17, pts[3].y - 0.14, Math.sin(i * 1.7) * 0.17); g.add(c); }
  g.traverse((o) => { o.castShadow = false; o.layers.set(NOINK); });
  return g;
};
const std = (cor: string, r = 0.7, x: THREE.MeshStandardMaterialParameters = {}) => new THREE.MeshStandardMaterial({ color: cor, roughness: r, ...x });
const bloco = (l: number, a: number, p: number, cor: string | THREE.Material, r = 0.02) => { const m = new THREE.Mesh(new RoundedBoxGeometry(l, a, p, 4, Math.min(r, l / 2.1, a / 2.1, p / 2.1)), typeof cor === "string" ? std(cor) : cor); m.castShadow = m.receiveShadow = true; return m; };

/** a tocha de bambu fincada na areia, com a chama que se mexe e luz de verdade */
export const tocha = (x: number, z: number, h: number, semente: number) => {
  const g = new THREE.Group(); g.position.set(x, areiaY(z) - 0.02, z); const bam = std("#a9803f", 0.55);
  const c = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.034, h, 14).translate(0, h / 2, 0), bam); c.castShadow = true; g.add(c);
  for (let i = 1; i < 6; i++) { const n = new THREE.Mesh(new THREE.TorusGeometry(0.031, 0.008, 8, 18), std("#7d5a28", 0.6)); n.rotation.x = Math.PI / 2; n.position.y = (h * i) / 6; g.add(n); }
  const co = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.045, 0.2, 18).translate(0, h + 0.06, 0), std("#6b4522", 0.7)); co.castShadow = true; g.add(co);
  const ch = [["#ff7a1c", 0.115, 0.34, 1.7], ["#ffd35a", 0.07, 0.22, 2.4]].map(([k, r, a, b]) => { const pts = Array.from({ length: 14 }, (_, i) => { const u = i / 13; return new THREE.Vector2(Math.max(0.0005, (r as number) * Math.sin(Math.min(1, u * 1.9 + 0.22) * Math.PI * 0.5) * (1 - u) ** 0.75), (a as number) * u); }); const m = new THREE.Mesh(new THREE.LatheGeometry(pts, 20), new THREE.MeshBasicMaterial({ color: new THREE.Color(k as string).multiplyScalar(b as number), fog: false })); m.position.y = h + 0.13; m.layers.set(NOINK); g.add(m); return m; });
  const br = ponto([0, h + 0.27, 0], 1.25, "#ff9d45", 0.5); g.add(br); const l = new THREE.PointLight("#ff9a4a", 3.2, 6.5, 1.7); l.position.set(0, h + 0.32, 0.05); g.add(l);
  return { g, posar: (f: number) => { const t = 0.5 + 0.27 * Math.sin(f * 0.31 + semente) + 0.23 * Math.sin(f * 0.53 + semente * 2.3); ch.forEach((m, i) => { m.scale.set(1 + 0.08 * Math.sin(f * 0.47 + i + semente), 0.88 + 0.26 * t, 1); m.rotation.z = 0.12 * Math.sin(f * 0.23 + semente + i * 0.5); }); l.intensity = 2.9 + 0.5 * t; (br.material as THREE.SpriteMaterial).opacity = 0.42 + 0.1 * t; } };
};
/** o barquinho de papel com uma vela dentro */
const barquinho = () => {
  const g = new THREE.Group(), papel = std("#dcd8cf", 0.85, { side: THREE.DoubleSide }), v = (...p: number[]) => { const q = new THREE.BufferGeometry(); q.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); q.computeVertexNormals(); return new THREE.Mesh(q, papel); };
  for (const s of [-1, 1]) g.add(v(-0.34, 0.16, 0, 0.34, 0.16, 0, -0.16, 0, s * 0.02, 0.34, 0.16, 0, 0.16, 0, s * 0.02, -0.16, 0, s * 0.02), v(-0.34, 0.16, 0, 0, 0.13, s * 0.12, -0.16, 0, 0, 0.34, 0.16, 0, 0.16, 0, 0, 0, 0.13, s * 0.12, 0, 0.13, s * 0.12, 0.16, 0, 0, -0.16, 0, 0));
  g.add(v(-0.15, 0.1, 0, 0.15, 0.1, 0, 0, 0.34, 0)); g.traverse((o) => o.layers.set(NOINK)); return g;
};

// ---------------- o que se escreve na areia ----------------
type P2 = [number, number];
const arco = (cx: number, cy: number, rx: number, ry: number, a0: number, a1: number, n = 26): P2[] => Array.from({ length: n + 1 }, (_, i) => { const a = lerp(a0, a1, i / n) * Math.PI; return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]; });
/** cada sinal numa caixa de 1 de altura (y para baixo), traço por traço */
const oval = (l: number): P2[] => arco(l / 2, 0.5, l / 2 - 0.05, 0.47, -0.42, 1.62), rt = (...p: number[]): P2[] => Array.from({ length: p.length / 2 }, (_, i) => [p[i * 2], p[i * 2 + 1]] as P2);
const ALG: Record<string, { l: number; t: P2[][] }> = {
  "0": { l: 0.7, t: [oval(0.7)] }, "1": { l: 0.44, t: [rt(0.04, 0.27, 0.27, 0.02, 0.28, 0.5, 0.27, 0.98)] }, "2": { l: 0.64, t: [[...arco(0.31, 0.29, 0.25, 0.26, -0.95, 0.12), ...rt(0.05, 0.97, 0.6, 0.96)]] },
  "3": { l: 0.64, t: [[...arco(0.29, 0.27, 0.24, 0.24, -0.86, 0.42), ...arco(0.28, 0.72, 0.29, 0.26, -0.42, 0.84)]] }, "4": { l: 0.68, t: [rt(0.4, 0.03, 0.05, 0.66, 0.64, 0.66), rt(0.47, 0.36, 0.46, 0.98)] },
  "5": { l: 0.64, t: [[...rt(0.55, 0.04, 0.14, 0.05, 0.1, 0.45), ...arco(0.29, 0.67, 0.28, 0.29, -0.6, 0.82)]] }, "6": { l: 0.64, t: [[...rt(0.5, 0.03, 0.2, 0.32), ...arco(0.32, 0.69, 0.26, 0.28, -0.95, 1.1)]] },
  "7": { l: 0.62, t: [rt(0.04, 0.05, 0.57, 0.05, 0.34, 0.5, 0.22, 0.98)] }, "8": { l: 0.64, t: [[...arco(0.32, 0.27, 0.22, 0.23, 0.5, -1.5), ...arco(0.32, 0.73, 0.27, 0.24, -0.5, 1.5)]] },
  "9": { l: 0.64, t: [[...arco(0.31, 0.29, 0.24, 0.26, 0.02, -1.95), ...rt(0.55, 0.4, 0.5, 0.75, 0.36, 0.99)]] },
  ".": { l: 0.24, t: [rt(0.1, 0.93, 0.13, 0.95)] }, ",": { l: 0.24, t: [rt(0.14, 0.9, 0.06, 1.1)] }, "!": { l: 0.24, t: [rt(0.12, 0.03, 0.11, 0.68), rt(0.1, 0.93, 0.13, 0.95)] }, "?": { l: 0.56, t: [[...arco(0.27, 0.26, 0.21, 0.23, -0.95, 0.35), ...rt(0.27, 0.68)], rt(0.26, 0.93, 0.29, 0.95)] },
  "+": { l: 0.6, t: [rt(0.05, 0.52, 0.55, 0.52), rt(0.3, 0.27, 0.3, 0.78)] }, "-": { l: 0.5, t: [rt(0.06, 0.54, 0.44, 0.53)] }, "%": { l: 0.8, t: [arco(0.18, 0.24, 0.13, 0.18, -0.4, 1.6), rt(0.68, 0.04, 0.12, 0.96), arco(0.62, 0.76, 0.13, 0.18, -0.4, 1.6)] },
  "$": { l: 0.6, t: [[...arco(0.3, 0.32, 0.22, 0.18, -0.15, -1.5), ...arco(0.3, 0.68, 0.24, 0.19, -0.5, 0.85)], rt(0.3, 0.0, 0.3, 1.02)] }, "/": { l: 0.5, t: [rt(0.45, 0.02, 0.05, 1.0)] }, " ": { l: 0.34, t: [] },
  A: { l: 0.7, t: [rt(0.04, 0.98, 0.35, 0.02, 0.66, 0.98), rt(0.16, 0.66, 0.55, 0.66)] }, B: { l: 0.62, t: [rt(0.08, 0.02, 0.08, 0.98), [...rt(0.08, 0.03), ...arco(0.28, 0.27, 0.25, 0.24, -0.5, 0.5), ...rt(0.1, 0.51), ...arco(0.29, 0.74, 0.28, 0.24, -0.5, 0.5), ...rt(0.08, 0.98)]] },
  C: { l: 0.66, t: [arco(0.37, 0.5, 0.31, 0.47, -0.3, -1.7)] }, D: { l: 0.68, t: [rt(0.08, 0.02, 0.08, 0.98), [...rt(0.08, 0.03), ...arco(0.24, 0.5, 0.38, 0.47, -0.5, 0.5), ...rt(0.08, 0.97)]] }, E: { l: 0.56, t: [rt(0.52, 0.03, 0.08, 0.03, 0.08, 0.97, 0.53, 0.97), rt(0.08, 0.5, 0.43, 0.5)] },
  F: { l: 0.54, t: [rt(0.52, 0.03, 0.08, 0.03, 0.08, 0.98), rt(0.08, 0.5, 0.42, 0.5)] }, G: { l: 0.7, t: [[...arco(0.37, 0.5, 0.31, 0.47, -0.3, -1.95), ...rt(0.67, 0.56, 0.42, 0.56)]] }, H: { l: 0.66, t: [rt(0.08, 0.02, 0.08, 0.98), rt(0.58, 0.02, 0.58, 0.98), rt(0.08, 0.5, 0.58, 0.5)] },
  I: { l: 0.24, t: [rt(0.12, 0.02, 0.12, 0.98)] }, J: { l: 0.52, t: [[...rt(0.42, 0.02), ...arco(0.24, 0.76, 0.18, 0.21, 0, 0.9)]] }, K: { l: 0.62, t: [rt(0.08, 0.02, 0.08, 0.98), rt(0.55, 0.03, 0.1, 0.56), rt(0.24, 0.42, 0.58, 0.98)] }, L: { l: 0.54, t: [rt(0.08, 0.02, 0.08, 0.97, 0.52, 0.97)] },
  M: { l: 0.8, t: [rt(0.07, 0.98, 0.1, 0.02, 0.4, 0.64, 0.7, 0.02, 0.73, 0.98)] }, N: { l: 0.68, t: [rt(0.08, 0.98, 0.08, 0.02, 0.6, 0.98, 0.6, 0.02)] }, O: { l: 0.74, t: [oval(0.74)] }, P: { l: 0.6, t: [rt(0.08, 0.98, 0.08, 0.02), [...rt(0.08, 0.03), ...arco(0.28, 0.29, 0.27, 0.26, -0.5, 0.5), ...rt(0.08, 0.55)]] },
  Q: { l: 0.74, t: [oval(0.74), rt(0.44, 0.7, 0.7, 1.02)] }, R: { l: 0.62, t: [rt(0.08, 0.98, 0.08, 0.02), [...rt(0.08, 0.03), ...arco(0.28, 0.28, 0.27, 0.25, -0.5, 0.5), ...rt(0.1, 0.53, 0.56, 0.98)]] }, S: { l: 0.6, t: [[...arco(0.31, 0.27, 0.23, 0.24, -0.15, -1.5), ...arco(0.29, 0.74, 0.25, 0.24, -0.5, 0.85)]] },
  T: { l: 0.62, t: [rt(0.03, 0.03, 0.59, 0.03), rt(0.31, 0.03, 0.31, 0.98)] }, U: { l: 0.68, t: [[...rt(0.08, 0.02), ...arco(0.34, 0.68, 0.26, 0.29, 1, 0), ...rt(0.6, 0.02)]] }, V: { l: 0.66, t: [rt(0.04, 0.02, 0.33, 0.98, 0.62, 0.02)] }, W: { l: 0.88, t: [rt(0.04, 0.02, 0.24, 0.98, 0.44, 0.3, 0.64, 0.98, 0.84, 0.02)] },
  X: { l: 0.62, t: [rt(0.05, 0.02, 0.57, 0.98), rt(0.57, 0.02, 0.05, 0.98)] }, Y: { l: 0.62, t: [rt(0.04, 0.02, 0.31, 0.5), rt(0.58, 0.02, 0.31, 0.5, 0.3, 0.98)] }, Z: { l: 0.62, t: [rt(0.05, 0.03, 0.57, 0.03, 0.05, 0.97, 0.58, 0.97)] },
};
/** os acentos, por cima (ou por baixo) da letra: o deslocamento é do meio dela */
const ACENTO: Record<string, P2[]> = { "\u0301": rt(-0.03, -0.1, 0.12, -0.26), "\u0300": rt(0.03, -0.1, -0.12, -0.26), "\u0302": rt(-0.15, -0.1, 0, -0.25, 0.15, -0.1), "\u0303": rt(-0.17, -0.12, -0.08, -0.21, 0.07, -0.12, 0.17, -0.21), "\u0327": rt(0.03, 1.0, 0.06, 1.12, -0.05, 1.2) };
type Traco = { pts: P2[]; larg: number };
const tracosDe = (t: string, cx: number, cz: number, h: number, larg: number, e: number): Traco[] => {
  const R = rng(t.length * 17 + Math.round(h * 100)), r: Traco[] = []; let x = 0; const ls: { l: number; q: number; t: P2[][]; ac: P2[][]; c: string }[] = [];
  for (const c of t.toUpperCase().normalize("NFD")) { const ac = ACENTO[c]; if (ac) { ls[ls.length - 1]?.ac.push(ac); continue; } const a = ALG[c]; if (!a) throw new Error(`escritaNaAreia: não sei escrever "${c}". Use letras, números e . , ! ? + - % $ /`); ls.push({ l: a.l, q: x, t: a.t, ac: [], c }); x += a.l + 0.12; }
  const tot = x - 0.12;
  for (const L of ls) { const dy = (R() - 0.5) * 0.07, g = (R() - 0.5) * 0.09, k = 1 + (R() - 0.5) * 0.08; for (const [T, meio] of [...L.t.map((p) => [p, 0] as const), ...L.ac.map((p) => [p, L.l / 2] as const)]) r.push({ larg: L.c === "." ? larg * 1.35 : larg, pts: T.map(([u, v]) => { const a = (L.q + u + meio - tot / 2) * h * e, b = (v - 0.5) * h * k + dy * h; return [cx + a - b * g, cz + b + a * g * 0.3] as P2; }) }); }
  return r;
};
const compr = (p: P2[]) => p.slice(1).reduce((a, q, i) => a + Math.hypot(q[0] - p[i][0], q[1] - p[i][1]), 0);
/** onde está a ponta quando `k` (0 a 1) do número já foi escrito. `levanta`: entre um algarismo e outro */
const pontaEm = (tr: Traco[], k: number): { p: P2; ar: number } => {
  const L = tr.map((t) => compr(t.pts) + 0.09), T = L.reduce((a, b) => a + b, 0); let d = Math.min(0.99999, Math.max(0, k)) * T;
  for (let i = 0; i < tr.length; i++) { if (d < L[i]) { const c = L[i] - 0.09; if (d <= c) { let r = d; const P = tr[i].pts; for (let j = 1; j < P.length; j++) { const s = Math.hypot(P[j][0] - P[j - 1][0], P[j][1] - P[j - 1][1]); if (r <= s) return { p: [lerp(P[j - 1][0], P[j][0], r / (s || 1)), lerp(P[j - 1][1], P[j][1], r / (s || 1))], ar: 0 }; r -= s; } return { p: P[P.length - 1], ar: 0 }; } const u = (d - c) / 0.09, a = tr[i].pts[tr[i].pts.length - 1], b = (tr[i + 1] ?? tr[i]).pts[0]; return { p: [lerp(a[0], b[0], u), lerp(a[1], b[1], u)], ar: tr[i + 1] ? Math.sin(u * Math.PI) : 0 }; } d -= L[i]; }
  const u = tr[tr.length - 1].pts; return { p: u[u.length - 1], ar: 0 };
};
/** uma folha de sulcos da areia: branco = fundo do sulco. redesenha só quando a chave muda */
const folhaDeSulcos = (QUADRO: Quadro) => {
  const px = 900, c = document.createElement("canvas"); c.width = Math.round(QUADRO.l * px); c.height = Math.round(QUADRO.a * px); const g = c.getContext("2d")!, t = new THREE.CanvasTexture(c); t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 16; let chave = "";
  const X = (x: number) => ((x - QUADRO.x) / QUADRO.l + 0.5) * c.width, Y = (z: number) => ((z - QUADRO.z) / QUADRO.a + 0.5) * c.height;
  return { t, desenhar: (k: string, partes: [Traco[], number, string?][]) => {
    if (k === chave) return; chave = k; g.filter = "none"; g.fillStyle = "#000"; g.fillRect(0, 0, c.width, c.height); g.lineCap = g.lineJoin = "round"; g.filter = "blur(7px)";
    for (const [tr, q, cor] of partes) { g.strokeStyle = cor ?? "#fff"; const L = tr.map((a) => compr(a.pts) + 0.09), T = L.reduce((a, b) => a + b, 0); let d = q * T; tr.forEach((a, i) => { const c0 = L[i] - 0.09; if (d > 0.001) { g.lineWidth = a.larg * px; g.beginPath(); g.moveTo(X(a.pts[0][0]), Y(a.pts[0][1])); let r = Math.min(d, c0); for (let j = 1; j < a.pts.length && r > 0; j++) { const s = Math.hypot(a.pts[j][0] - a.pts[j - 1][0], a.pts[j][1] - a.pts[j - 1][1]), u = Math.min(1, r / (s || 1)); g.lineTo(X(lerp(a.pts[j - 1][0], a.pts[j][0], u)), Y(lerp(a.pts[j - 1][1], a.pts[j][1], u))); r -= s; } g.stroke(); } d -= L[i]; }); }
    t.needsUpdate = true; } };
};
export type Escrita = { tracos: Traco[]; de: number; ate: number; larg: number; /** quanto já foi escrito no quadro f (0 a 1) */ em: (f: number) => number; /** a ponta de quem escreve: x, z e se está no ar entre dois traços (0 a 1) */ ponta: (f: number) => { x: number; z: number; ar: number }; /** os quadros em que cada traço começa (para o som) */ toques: number[] };
/**
 * Um texto na areia: `x` e `z` são o meio dele, `altura` o tamanho da letra (m), `estica` a largura (0,7 fica bom visto de cima e de longe) e `traco` a
 * largura do sulco. Com `de` e `ate`, ele se escreve entre os dois quadros; sem eles, já está escrito.
 */
export const escritaNaAreia = (texto: string, o: { x?: number; z?: number; altura?: number; estica?: number; traco?: number; de?: number; ate?: number } = {}): Escrita => {
  const h = o.altura ?? 0.4, larg = o.traco ?? h * 0.14, tracos = tracosDe(texto, o.x ?? 0, o.z ?? 1.1, h, larg, o.estica ?? 0.72), de = o.de ?? -2, ate = o.ate ?? -1, em = (f: number) => clamp01((f - de) / Math.max(1, ate - de)), toques: number[] = [];
  let ant = 1; if (o.de !== undefined) for (let f = de; f <= ate; f++) { const { ar } = pontaEm(tracos, em(f)); if (ar === 0 && ant > 0) toques.push(f); ant = ar; }
  return { tracos, de, ate, larg, em, ponta: (f) => { const q = pontaEm(tracos, em(f)); return { x: q.p[0], z: q.p[1], ar: q.ar }; }, toques };
};
/** a onda que apaga e revela: em `cobre`, a água já cobriu a escrita; em `mostra`, o que está em `depois` começa a aparecer na borda da espuma. `ate`: até onde ela sobe (z) */
export const ondaQueRevela = (o: { cobre: number; mostra: number; ate?: number }): { onda: Onda; troca: number } => { const s = o.cobre - 52; return { onda: { s, ate: o.ate ?? 1.17, sobe: 54, fica: Math.max(4, o.mostra - 13 - s - 54), desce: 118, espuma: 1.75, crista: 0.4 }, troca: o.cobre + 6 }; };
/** as ondas pequenas, uma a cada 5 s, sem passar da beira: o padrão da praia */
export const ondasPequenas = (ate = 3600): Onda[] => Array.from({ length: Math.ceil(ate / 146) + 1 }, (_, i) => ({ s: -46 + i * 146, ate: -1.0 - 0.12 * ((i * 7) % 3), sobe: 41, fica: 5, desce: 88, crista: 0.14 + 0.01 * ((i * 5) % 3) }));

/** o que vai em `depois`: a escrita, e se a onda não chegou nela ("seca" fica escura; as outras ficam brancas, com a espuma presa no sulco) */
export type Depois = Escrita | [Escrita, "seca"];
/**
 * A praia inteira. `ondas`: as suas, por cima das pequenas (ondaQueRevela, ou { s, ate, sobe, fica, desce }); `antes` e `depois`: o que está escrito na areia
 * antes e depois do quadro `troca`; `quadro`: a área em que se escreve; `velas`: os quadros em que os barquinhos acendem, um por um. Fique em aoRaio 0.6.
 */
export const praiaNoite = (o: { ondas?: Onda[]; pequenas?: Onda[]; fogos?: Fogo[]; antes?: Escrita[]; depois?: Depois[]; troca?: number; quadro?: Quadro; velas?: [number, number]; quantasVelas?: number; tochas?: [number, number, number][] } = {}) => {
  const uni = fazUni(), Q = o.quadro ?? { x: 0, z: 1.12, l: 2.2, a: 1.5 }, ondas = [...(o.pequenas ?? ondasPequenas()), ...(o.ondas ?? [])], antes = o.antes ?? [], depois = o.depois ?? antes, troca = o.troca ?? 1e9;
  for (const e of [...antes, ...depois.map((d) => (Array.isArray(d) ? d[0] : d))]) for (const t of e.tracos) for (const [x, z] of t.pts) if (Math.abs(x - Q.x) > Q.l / 2 - 0.03 || Math.abs(z - Q.z) > Q.a / 2 - 0.03) throw new Error(`praiaNoite: a escrita passa da área (x de ${(Q.x - Q.l / 2).toFixed(2)} a ${(Q.x + Q.l / 2).toFixed(2)}, z de ${(Q.z - Q.a / 2).toFixed(2)} a ${(Q.z + Q.a / 2).toFixed(2)}). Diminua a altura, mude x e z, ou aumente o quadro`);
  const SA = folhaDeSulcos(Q), SB = folhaDeSulcos(Q); SA.desenhar("vazio", []); SB.desenhar("final", depois.map((d) => (Array.isArray(d) ? [d[0].tracos, 1, "#f00"] : [d.tracos, 1]))); uni.uSulco.value = SA.t; uni.uSulcoB.value = SB.t;
  const NG = 70, gr = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), new THREE.MeshStandardMaterial({ color: "#c9a87c", roughness: 0.95 }), NG); gr.frustumCulled = false; gr.layers.set(NOINK); gr.castShadow = true;
  const mt = new THREE.Matrix4(), q0 = new THREE.Quaternion(), zero = new THREE.Vector3(), ale = (n: number) => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); };
  const g = new THREE.Group(); uni.uR.value = ruidoTex();
  g.add(areia(uni, Q), mar(uni), gr);
  const L = lua([-0.34, 0.34, -0.85], { distancia: 640, raio: 34, brilho: 1.55 }); g.add(L); uni.uLua.value.set(-0.34, 0.34, -0.85).normalize();
  // os morros no horizonte e a enseada acesa, da direita para o fundo
  const R = rng(31);
  const morro = (pts: [number, number][], z: number, cor: string) => { const s = new THREE.Shape(); s.moveTo(pts[0][0], -3); pts.forEach((p) => s.lineTo(...p)); s.lineTo(pts[pts.length - 1][0], -3); const m = new THREE.Mesh(new THREE.ShapeGeometry(s), new THREE.MeshBasicMaterial({ color: cor, fog: false })); m.position.z = z; m.layers.set(NOINK); return m; };
  const perfil = (x0: number, x1: number, h: (u: number) => number) => Array.from({ length: 60 }, (_, i) => { const u = i / 59; return [lerp(x0, x1, u), h(u)] as [number, number]; });
  g.add(morro(perfil(-10, 190, (u) => smooth(u / 0.1) * (4 + 34 * Math.exp(-(((u - 0.22) / 0.07) ** 2)) + 21 * Math.exp(-(((u - 0.42) / 0.12) ** 2)) + 27 * Math.exp(-(((u - 0.8) / 0.16) ** 2)) + 1.2 * Math.sin(u * 40))), -235, "#1a2150"));
  g.add(morro(perfil(-210, -92, (u) => 1 + 12 * Math.exp(-(((u - 0.35) / 0.2) ** 2)) + 7 * Math.exp(-(((u - 0.75) / 0.13) ** 2))), -240, "#1d2456"));
  const P: [number, number, number, number, number, number][] = [];
  for (let i = 0; i < 44; i++) { const u = i / 43, x = lerp(27, 5, u ** 1.4) + 16 * u + (R() - 0.5) * 3, z = lerp(-14, -150, u ** 1.15); P.push([x + 9 + R() * 7, z, 5 + R() * 5, 7 + R() * 15 * (1 - 0.2 * u), 6, (R() - 0.5) * 0.3]); }
  g.add(predios(P, 0.75));
  for (let i = 0; i < 30; i++) { const u = i / 29, x = lerp(27, 5, u ** 1.4) + 16 * u + 3.5, z = lerp(-14, -150, u ** 1.15), e = lerp(1.5, 5.5, u); g.add(ponto([x, 1.6 + u * 1.2, z], e, i % 6 === 3 ? "#ffe9c8" : "#ffb35c", 0.95)); if (i % 2 === 0) g.add(risco(x, z, 0.5 + u * 1.9, 1.5 + u * 4.2, "#ffb35c", 0.4)); }
  for (let i = 0; i < 12; i++) { const x = -150 + i * 5.2 + R() * 3; g.add(ponto([x, 1.4 + R() * 2, -236], 4.6, "#ffc27a", 0.7)); }
  // o calçadão, do lado da câmera: aparece quando a câmera olha do mar para a areia
  const cal = new THREE.Group(); const mureta = bloco(40, 0.75, 0.5, std("#b9ad9c", 0.9), 0.05); mureta.position.set(0, 0.35, 14.2); const piso = bloco(40, 0.2, 7, std("#6b6474", 0.9)); piso.position.set(0, 0.6, 17.6); cal.add(mureta, piso);
  [[-10.5, 6.4], [-6.2, 7.4], [-2.9, 6.1], [3.4, 7.1], [7.1, 6.2], [11.2, 7.6]].forEach(([x, h], i) => { const c = coqueiro(h, 50 + i); c.position.set(x, 0.3, 13.1 + (i % 2) * 0.9); c.rotation.y = i * 1.3; cal.add(c); });
  for (let i = 0; i < 9; i++) { const x = -14 + i * 3.5; const p = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 4.2, 10), std("#3a4052", 0.6)); p.position.set(x, 2.8, 14.9); cal.add(p, ponto([x, 4.95, 14.9], 2.1, "#ffcf8c", 0.95)); }
  cal.add(predios(Array.from({ length: 16 }, (_, i) => [-44 + i * 5.9 + R(), 52 + R() * 8, 4.8 + R() * 1.6, 12 + R() * 17, 6, 0] as [number, number, number, number, number, number]), 0.62));
  { // o quiosque de palha, com luzinhas
    const q = new THREE.Group(); q.position.set(-4.6, 0, 11.2); const ba = bloco(2.6, 1.0, 1.0, std("#8a5a34", 0.7), 0.04); ba.position.y = 0.5; const te = new THREE.Mesh(new THREE.ConeGeometry(2.2, 1.1, 22), std("#b08a4c", 0.95)); te.position.y = 3.0; q.add(ba, te); for (const x of [-1.2, 1.2]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.6, 8), std("#6b4a2c")); c.position.set(x, 1.3, 0); q.add(c); } for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2; q.add(ponto([Math.cos(a) * 2.1, 2.42 + 0.08 * Math.sin(i * 2), Math.sin(a) * 2.1], 0.5, "#ffd08a", 0.9)); } const l = new THREE.PointLight("#ffb866", 8, 8, 1.7); l.position.set(0, 2.2, 0); q.add(l); cal.add(q); }
  for (const [x, z, k, r] of [[1.9, 5.2, "#2d7fb8", 0.3], [3.0, 5.6, "#e0a23a", -0.25]] as [number, number, string, number][]) { // as cadeiras de praia
    const c = new THREE.Group(); c.position.set(x, 0.03, z); c.rotation.y = Math.PI + r; const as = bloco(0.55, 0.04, 0.5, k); as.position.set(0, 0.25, 0); const en = bloco(0.55, 0.72, 0.04, k); en.position.set(0, 0.58, -0.38); en.rotation.x = -0.45; c.add(as, en); for (const s of [-1, 1]) { const t = bloco(0.035, 0.035, 0.95, "#d9d6cf", 0.015); t.position.set(s * 0.3, 0.24, -0.05); t.rotation.x = 0.35; const u = bloco(0.035, 0.035, 0.95, "#d9d6cf", 0.015); u.position.set(s * 0.3, 0.24, -0.05); u.rotation.x = -0.35; const b = bloco(0.06, 0.035, 0.5, "#d9d6cf", 0.015); b.position.set(s * 0.3, 0.44, -0.02); c.add(t, u, b); } cal.add(c); }
  { const gs = new THREE.Group(); gs.position.set(-2.6, 0, 5.4); const h = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 2.3, 10), std("#d9d6cf", 0.4)); h.position.y = 1.15; gs.add(h); for (let i = 0; i < 8; i++) { const s = new THREE.Mesh(new THREE.ConeGeometry(1.25, 0.5, 8, 1, true, (i * Math.PI) / 4, Math.PI / 4), std(i % 2 ? "#e9e3d6" : "#d8503c", 0.75, { side: THREE.DoubleSide })); s.position.y = 2.3; gs.add(s); } gs.rotation.z = 0.12; cal.add(gs); }
  cal.traverse((x) => { if ((x as THREE.Mesh).isMesh) x.castShadow = false; }); g.add(cal);
  // as tochas
  const T = (o.tochas ?? [[-1.72, -0.75, 1.5], [1.98, -1.0, 1.62]]).map(([x, z, h], i) => tocha(x, z, h, 1 + i * 3)); T.forEach((t) => g.add(t.g));
  // os barquinhos com vela, apagados até acenderem um por um
  const NV = o.quantasVelas ?? 46, [ac0, ac1] = o.velas ?? [1e9, 1e9 + 1], B = Array.from({ length: o.velas ? NV : 0 }, (_, i) => { const u = i / Math.max(1, NV - 1), z = -8.5 - 25 * u ** 1.2 - R() * 1.5, x = (R() * 2 - 1) * (3.2 + -z * 0.34), b = barquinho(); b.scale.setScalar(0.8 + 0.5 * u); b.userData.e = 0.8 + 0.5 * u; g.add(b); const c = ponto([0, 0.25, 0], 0.95, "#ffb04a", 0), n = ponto([0, 0.24, 0], 0.42, "#ffe9b8", 0), r = risco(x, z, 0.34, 0.95 + 0.6 * u, "#ffa94a", 0); g.add(c, n, r); return { b, c, n, r, x, z, em: ac0 + ((i * 17) % NV) / Math.max(1, NV - 1) * (ac1 - ac0), s: i * 1.7 }; });
  const F = o.fogos?.length ? new Fogos(o.fogos, true, uni) : null; if (F) g.add(F.grupo);
  /** `pes`: até dois pontos [x, z, raio] em que a espuma contorna quem está na água; `luzFogos`: a força da luz dos fogos nos personagens (1,05; use uns 2,7 quando eles olham para o mar e a câmera os vê de frente) */
  const posar = (f: number, x: { pes?: [number, number, number][]; luzFogos?: number } = {}) => {
    if (f < troca + 40) SA.desenhar(antes.map((e) => e.em(f).toFixed(3)).join("-") || "nada", antes.map((e) => [e.tracos, e.em(f)]));
    uni.uTroca.value = f >= troca ? 1 : 0; uni.uPreso.value = f >= troca ? 1 - 0.55 * smooth((f - troca - 110) / 60) : 0;
    const es = antes.find((e) => e.ate > e.de + 1 && f >= e.de && f < e.ate + 40); gr.visible = !!es;
    if (es) { const tam = Math.min(1, es.larg / 0.052); for (let i = 0; i < NG; i++) { const nasce = es.de + (i / NG) * (es.ate - es.de), t = f - nasce; if (t < 0) { gr.setMatrixAt(i, mt.compose(zero, q0, zero)); continue; } const p = es.ponta(nasce), a = ale(i) * 6.28, v = (0.045 + 0.05 * ale(i + 50)) * tam, u = Math.min(1, t / 9); gr.setMatrixAt(i, mt.compose(new THREE.Vector3(p.x + Math.cos(a) * v * u, 0.2 * tam * u * (1 - u) + 0.004, p.z + Math.sin(a) * v * u), q0, new THREE.Vector3().setScalar((0.005 + 0.008 * ale(i + 9)) * tam))); } gr.instanceMatrix.needsUpdate = true; }
    const A = frenteEm(ondas, f); uni.uT.value = f; uni.uFrente.value = A.z; uni.uMolh.value = A.molh; uni.uEsp.value = A.esp;
    const C = cristas(ondas, f); for (let i = 0; i < 4; i++) uni.uC.value[i].copy(C[i] ?? new THREE.Vector4(-99, 0, 1, 0));
    [0, 1].forEach((i) => uni.uPe.value[i].set(...((x.pes?.[i] ?? [9, 9, 0]) as [number, number, number])));
    T.forEach((t) => t.posar(f)); if (F) { F.poder = x.luzFogos ?? 1.05; F.posar(f); }
    B.forEach((q) => { const y = NIVEL + 0.03 * Math.sin(f * 0.07 + q.s), px = q.x + 0.12 * Math.sin(f * 0.013 + q.s), k = smooth((f - q.em) / 12), t = 1 + 0.1 * Math.sin(f * 0.4 + q.s); q.b.position.set(px, y, q.z); q.b.rotation.set(0.05 * Math.sin(f * 0.06 + q.s), q.s, 0.07 * Math.sin(f * 0.08 + q.s * 2)); const e = q.b.userData.e as number; q.b.visible = k > 0.01; q.b.scale.setScalar(e * (0.6 + 0.4 * k)); q.c.position.set(px, y + 0.24 * e, q.z); q.n.position.set(px, y + 0.24 * e, q.z); q.c.scale.setScalar(2.1 * e * (0.4 + 0.6 * k) * (1 + 0.5 * Math.exp(-Math.max(0, f - q.em) / 7) * k)); (q.c.material as THREE.SpriteMaterial).opacity = 0.95 * k * t; (q.n.material as THREE.SpriteMaterial).opacity = k; q.r.position.x = px; (q.r.material as THREE.MeshBasicMaterial).opacity = 0.85 * k * t; });
  };
  return { grupo: g, posar, fogos: F, /** a altura da água num ponto (-9 onde é areia seca): para o que boia */ agua: (f: number, x: number, z: number) => aguaY(ondas, f, x, z), /** até onde a água chega no meio da praia (z) */ frente: (f: number) => frenteEm(ondas, f).z };
};

// ---------------- a lista de papel que desenrola ----------------
const LARG = 0.42;
/** a lista de exemplo: sem item repetido. A sua entra em `itens`; se faltar item para o papel, o resto fica pautado e vazio */
const COMPRAS = ["Arroz", "Feijão", "Macarrão", "Café", "Açúcar", "Leite", "Pão", "Manteiga", "Ovos", "Queijo", "Tomate", "Cebola", "Alho", "Batata", "Cenoura", "Banana", "Maçã", "Laranja", "Limão", "Alface", "Farinha", "Fermento", "Azeite", "Sal", "Orégano", "Milho", "Ervilha", "Sabão", "Esponja", "Guardanapo", "Vela", "Pilha", "Barbante", "Fita adesiva", "Lâmpada", "Vassoura"];
const papelTex = (compr: number, titulo: string[], itens: string[], metros: boolean) => {
  const W = 640, px = W / LARG, H = Math.min(8000, Math.round(compr * px)), c = document.createElement("canvas"); c.width = W; c.height = H; const g = c.getContext("2d")!, R = rng(5), ky = H / (compr * px); g.scale(1, ky); const HT = compr * px;
  g.fillStyle = "#e6dfcf"; g.fillRect(0, 0, W, HT); for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(${R() > 0.5 ? "255,255,255" : "120,96,66"},${R() * 0.07})`; g.fillRect(R() * W, R() * HT, 2 + R() * 26, 1 + R() * 3); }
  g.strokeStyle = "rgba(190,96,84,0.5)"; g.lineWidth = 3; g.beginPath(); g.moveTo(74, 0); g.lineTo(74, HT); g.stroke(); g.textBaseline = "middle"; g.textAlign = "center";
  titulo.slice(0, 2).forEach((t, i) => { let s = 104; g.font = `900 ${s}px "Inter"`; while (g.measureText(t).width > W - 60) { s -= 4; g.font = `900 ${s}px "Inter"`; } g.fillStyle = i ? "#cf4a36" : "#26324f"; g.fillText(t, W / 2, 150 + i * 108); });
  let y = 382, n = 0; const faixas = metros ? Array.from({ length: Math.floor(compr) }, (_, i) => (i + 1) * px) : [];
  while (y < HT - 60) { const f = faixas.find((q) => Math.abs(q - y) < 128); if (f) { y = f + 160; continue; } if (n < itens.length) { g.font = `600 74px "Caveat"`; g.fillStyle = "#cf4a36"; g.textAlign = "right"; g.fillText(`${n + 1}`, 64, y); g.textAlign = "left"; g.fillStyle = "#26324f"; let s = 74; while (g.measureText(itens[n]).width > W - 112 && s > 30) { s -= 2; g.font = `600 ${s}px "Caveat"`; } g.fillText(itens[n], 92, y); } g.strokeStyle = "rgba(70,96,150,0.22)"; g.lineWidth = 2; g.beginPath(); g.moveTo(0, y + 46); g.lineTo(W, y + 46); g.stroke(); y += 118; n++; }
  faixas.forEach((q, i) => { g.fillStyle = "#f2b632"; g.fillRect(0, q - 84, W, 168); g.fillStyle = "#241c10"; g.fillRect(0, q - 84, W, 8); g.fillRect(0, q + 76, W, 8); for (let k = 0; k < 21; k++) { g.fillRect(10 + k * 31, q + 76 - (k % 5 ? 20 : 36), 5, k % 5 ? 20 : 36); g.fillRect(10 + k * 31, q - 78, 5, k % 5 ? 14 : 26); } g.textAlign = "center"; g.font = `900 118px "Inter"`; g.fillText(`${i + 1} m`, W / 2, q - 2); });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; return t;
};
export type PoseLista = { /** o meio da vara */ vara: V3; giro?: number; tomba?: number; /** quanto já desenrolou (m) */ solto: number; /** a altura da água (ou -9) num ponto */ agua?: (x: number, z: number) => number; f: number; /** o quanto o papel ondula no chão */ onda?: number };
/**
 * A lista de papel presa numa vara: cai da mão, dobra no chão e corre para trás (-z), escrita dos dois lados. `titulo`: até duas linhas; `itens`: os seus (sem
 * repetir); `comprimento` em metros; `metros`: as faixas de fita métrica (1 m, 2 m...). Chame `posar({ vara, solto, agua, f })` em todo quadro: `vara` é o
 * meio dela, `solto` quanto já desenrolou.
 */
export const listaQueDesenrola = (cfg: { titulo?: string[]; itens?: string[]; comprimento?: number; metros?: boolean } = {}) => {
  const COMPR = cfg.comprimento ?? 3.3, itens = cfg.itens ?? COMPRAS;
  const g = new THREE.Group(), NU = 170, NW = 6, pos = new Float32Array((NU + 1) * (NW + 1) * 3), uvA: number[] = [], uvB: number[] = [], idx: number[] = [];
  for (let i = 0; i <= NU; i++) for (let j = 0; j <= NW; j++) { uvA.push(j / NW, 1 - i / NU); uvB.push(1 - j / NW, 1 - i / NU); }
  for (let i = 0; i < NU; i++) for (let j = 0; j < NW; j++) { const a = i * (NW + 1) + j, b = a + 1, c = a + NW + 1, d = c + 1; idx.push(a, c, b, b, c, d); }
  const A = new THREE.BufferGeometry(), at = new THREE.BufferAttribute(pos, 3); A.setAttribute("position", at); A.setAttribute("uv", new THREE.Float32BufferAttribute(uvA, 2)); A.setIndex(idx);
  const B = new THREE.BufferGeometry(); B.setAttribute("position", at); B.setAttribute("uv", new THREE.Float32BufferAttribute(uvB, 2)); B.setIndex(idx);
  const T = papelTex(COMPR, cfg.titulo ?? ["LISTA", "DE COMPRAS"], itens, cfg.metros ?? true), mk = (s: THREE.Side) => std("#ffffff", 0.88, { map: T, side: s }), a = new THREE.Mesh(A, mk(THREE.FrontSide)), b = new THREE.Mesh(B, mk(THREE.BackSide));
  for (const m of [a, b]) { m.frustumCulled = false; m.receiveShadow = true; m.layers.set(NOINK); m.renderOrder = 0; g.add(m); } a.castShadow = true;
  const mad = std("#8a5630", 0.5), vara = new THREE.Group(), pau = new THREE.Mesh(new THREE.CylinderGeometry(0.021, 0.021, LARG + 0.12, 16), mad); pau.rotation.z = Math.PI / 2; vara.add(pau); for (const s of [-1, 1]) { const k = new THREE.Mesh(new THREE.SphereGeometry(0.036, 18, 14), std("#d9a441", 0.35, { metalness: 0.4 })); k.position.x = s * (LARG / 2 + 0.075); vara.add(k); } vara.traverse((o) => { o.castShadow = true; }); g.add(vara);
  const rolo = new THREE.Group(), tubo = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, LARG, 30, 1, true), std("#ddd5c3", 0.88)); tubo.rotation.z = Math.PI / 2; rolo.add(tubo);
  const esp = document.createElement("canvas"); esp.width = esp.height = 128; const x = esp.getContext("2d")!; x.fillStyle = "#e9e2d2"; x.fillRect(0, 0, 128, 128); x.strokeStyle = "#a3977d"; x.lineWidth = 3; x.beginPath(); for (let i = 0; i < 260; i++) { const q = i * 0.17, r = 4 + q * 1.35; x.lineTo(64 + Math.cos(q) * r, 64 + Math.sin(q) * r); } x.stroke(); const te = new THREE.CanvasTexture(esp); te.colorSpace = THREE.SRGBColorSpace;
  for (const s of [-1, 1]) { const t = new THREE.Mesh(new THREE.CircleGeometry(1, 30), std("#ffffff", 0.88, { map: te })); t.position.x = s * LARG / 2; t.rotation.y = (s * Math.PI) / 2; rolo.add(t); } rolo.traverse((o) => { o.castShadow = true; }); g.add(rolo);
  const desvio = (z: number) => 0.05 * Math.sin(Math.max(0, -z) * 1.1);
  /** raio do rolo com o que falta desenrolar */
  const raio = (falta: number) => Math.sqrt(0.034 ** 2 + Math.max(0, falta) * 0.0072);
  const posar = (o: PoseLista) => {
    const [vx, vy, vz] = o.vara, c = Math.cos(o.giro ?? 0), s = Math.sin(o.giro ?? 0), chao = (x: number, z: number) => Math.max(areiaY(z), o.agua?.(x, z) ?? -9) + 0.011;
    const pts: V3[] = [], du = COMPR / NU; let p: V3 = [0, vy, 0], ang = -Math.PI / 2; const RC = 0.13; // ang: direção no plano (z para trás, y), -90 graus = para baixo
    for (let i = 0; i <= NU; i++) {
      const u = i * du, x = vx + desvio(p[2]), z = vz + p[2], h = chao(x, z);
      const noChao = p[1] - h; let yy = p[1]; if (ang > -0.02) { yy = h + (o.onda ?? 0.004) * (0.5 + 0.5 * Math.sin(z * 9 + o.f * 0.12)); p[1] = h; }
      pts.push([p[2], yy, ang > -0.02 ? 0 : 0.012 * Math.sin(u * 7 + o.f * 0.09) * Math.min(1, u * 2)]);
      if (ang < -0.02 && noChao < RC) ang = Math.min(0, ang + du / RC * (noChao < RC * 0.5 ? 1.35 : 1)); // a curva perto do chão
      if (ang < -0.02 && noChao <= 0) ang = 0;
      p = [0, p[1] + Math.sin(ang) * du, p[2] - Math.cos(ang) * du];
      void u;
    }
    const iFim = Math.min(NU, Math.max(1, Math.floor(o.solto / du))), res = Math.min(1, Math.max(0, o.solto / du - iFim)), fim = iFim >= NU ? pts[NU] : ([0, 1, 2].map((k) => lerp(pts[iFim][k], pts[iFim + 1][k], res)) as V3);
    for (let i = 0; i <= NU; i++) { const q = i > iFim ? fim : pts[i]; for (let j = 0; j <= NW; j++) { const w = (j / NW - 0.5) * LARG, k = (i * (NW + 1) + j) * 3, xx = vx + desvio(q[0]) + w * c - (q[0] - q[2]) * s * 0, zz = vz + q[0] + q[2] + w * -s; pos[k] = xx; pos[k + 1] = Math.max(q[1], i > iFim ? -9 : -9) + 0.004 * Math.cos(w * 9); pos[k + 2] = zz; } }
    at.needsUpdate = true; A.computeVertexNormals(); B.computeVertexNormals();
    vara.position.set(...o.vara); vara.rotation.set(0, o.giro ?? 0, o.tomba ?? 0);
    const falta = COMPR - o.solto, r = raio(falta); rolo.scale.set(1, r, r); rolo.position.set(vx + desvio(fim[0]), fim[1] + r * 0.96, vz + fim[0]); rolo.rotation.set(-(o.solto / 0.085), 0, 0);
    return { fim: [rolo.position.x, fim[1], rolo.position.z] as V3, r };
  };
  return { g, posar, comprimento: COMPR };
};
/** a vara que a onda arranca da mão no quadro `sai` e leva para o mar: devolve o que vai no posar da lista. Antes de `sai`, fica em `casa` */
export const varaLevada = (f: number, sai: number, casa: V3, agua: (x: number, z: number) => number): { vara: V3; tomba: number; giro: number; onda: number } => {
  if (f < sai) return { vara: [casa[0], casa[1] + 0.006 * Math.sin(f * 0.11), casa[2]], tomba: 0.012 * Math.sin(f * 0.08), giro: 0, onda: 0.004 };
  const onda = 0.018 + 0.05 * smooth((f - sai) / 14), t = f - sai - 6;
  if (t < 0) { const u = (t + 6) / 6; return { vara: [casa[0] - 0.02 * u, casa[1] - 0.1 * u, casa[2] - 0.12 * u * u], tomba: 0.14 * Math.sin(u * 5), giro: 0.1 * u, onda }; } // o tranco
  const q = Math.min(t, 45), x = casa[0] - 0.02 - 0.14 * (1 - Math.exp(-t / 40)), z = casa[2] - 0.12 - (0.05 * q + 0.0032 * q * q) - (t > 45 ? 2.7 * (1 - Math.exp(-(t - 45) / 8)) : 0);
  return { vara: [x, Math.max(Math.max(areiaY(z), agua(x, z)) + 0.04, casa[1] - 0.1 - 0.0085 * t * t), z], tomba: 0.12 * Math.exp(-t / 14) * Math.sin(t * 0.6), giro: 0.1 + 0.25 * (1 - Math.exp(-t / 50)), onda };
};

// ---------------- o graveto, o lápis e a caixa térmica (a ponta na origem, para cima em +y) ----------------
export const graveto = (l = 1.25) => {
  const g = new THREE.Group(), m = std("#7a573a", 0.9), pts = [[0, 0, 0], [0.012, 0.25, 0.01], [-0.012, 0.55, -0.008], [0.014, 0.85, 0.006], [0, 1, 0]].map((p) => new THREE.Vector3(p[0] * l, p[1] * l, p[2] * l)), c = new THREE.CatmullRomCurve3(pts);
  const t = new THREE.Mesh(new THREE.TubeGeometry(c, 40, 0.02, 9), m); const p = t.geometry.attributes.position as THREE.BufferAttribute, v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const u = v.y / l, q = c.getPoint(Math.min(1, Math.max(0, u))), k = lerp(0.5, 1.15, Math.min(1, u * 1.4)); p.setXYZ(i, lerp(q.x, v.x, k), v.y, lerp(q.z, v.z, k)); } t.geometry.computeVertexNormals(); g.add(t);
  const b = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[0, 0.62, 0], [0.06, 0.69, 0.02], [0.13, 0.73, 0.02]].map((q) => new THREE.Vector3(q[0] * l, q[1] * l, q[2] * l))), 12, 0.011, 7), m); g.add(b); g.traverse((o) => { o.castShadow = true; }); return g;
};
export const lapisGrande = (l = 0.5) => {
  const g = new THREE.Group(), r = 0.034, ad = (geo: THREE.BufferGeometry, cor: string, y: number, ro = 0.45) => { const m = new THREE.Mesh(geo, std(cor, ro)); m.position.y = y; m.castShadow = true; g.add(m); };
  ad(new THREE.ConeGeometry(0.0125, 0.034, 12).rotateX(Math.PI), "#26262a", 0.017); ad(new THREE.CylinderGeometry(r, 0.0125, 0.07, 6), "#e8c79a", 0.069, 0.8); ad(new THREE.CylinderGeometry(r, r, l - 0.2, 6), "#f2b632", 0.104 + (l - 0.2) / 2); ad(new THREE.CylinderGeometry(r * 1.06, r * 1.06, 0.045, 14), "#b9bdc4", l - 0.075, 0.3); ad(new THREE.CylinderGeometry(r, r, 0.05, 14), "#e58a86", l - 0.03, 0.7); return g;
};
/** a caixa térmica (0,35 m de altura): o Claude fica em cima dela, para os olhos chegarem perto dos do outro */
export const caixaTermica = (cor = "#2a78a8") => {
  const g = new THREE.Group(), b = (l: number, a: number, p: number, cor: string, x: number, y: number, z: number, r = 0.04) => { const m = new THREE.Mesh(new RoundedBoxGeometry(l, a, p, 5, r), new THREE.MeshPhysicalMaterial({ color: cor, roughness: 0.45, clearcoat: 0.35, clearcoatRoughness: 0.4 })); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; g.add(m); return m; };
  b(1.12, 0.27, 0.66, cor, 0, 0.135, 0, 0.05); b(1.17, 0.09, 0.71, "#e4e0d6", 0, 0.3, 0, 0.04); for (const s of [-1, 1]) { const a = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.018, 10, 20, Math.PI), std("#e4e0d6", 0.5)); a.position.set(s * 0.57, 0.17, 0); a.rotation.set(0, Math.PI / 2, 0); a.castShadow = true; g.add(a); } return g;
};
/** leva um objeto com a ponta em `ponta` e o cabo na direção de `mao` */
export const apontar = (o: THREE.Object3D, ponta: THREE.Vector3, mao: THREE.Vector3) => { o.position.copy(ponta); o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), mao.clone().sub(ponta).normalize()); };
/** o chapéu panamá no Claude (precisa da peça chapeu_detetive em PECAS): já veste, e não esconde a forma dele */
export const chapeuPanama = (kit: Kit, claude: THREE.Object3D, o: { cor?: string; fita?: string } = {}) => { const ch = peca(kit, "chapeu_detetive", { escala: 0.92, cores: { chd_feltro: o.cor ?? "#e2dccd", chd_fita: o.fita ?? "#2f7a6a" } }); ch.position.set(0, 0.34, -0.02); no(claude, "claude_corpo").add(ch); return ch; };
