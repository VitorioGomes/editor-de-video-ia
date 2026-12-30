// A luz e o céu do estilo: sol quente (o único que faz sombra), céu frio de preenchimento (luz em dois tons),
// luz de recorte fria por trás, ambiente suave e neblina da cor do horizonte. Valores do vídeo do /btw.
// Luz pensada para o personagem em cada plano: com `luz: "frente"` (o padrão), a principal gira com a câmera e fica
// de três quartos pela frente do assunto (uns 43 graus para o lado, 36 de altura), e o recorte fica sempre atrás
// dele. Com `luz: "contra"`, o sol fica onde o look manda (o contraluz do fim de tarde, para plano aberto).
import * as THREE from "three";
import { NOINK } from "./fx/ink";

export type Look = {
  skyTop: string; skyMid: string; horizon: string; sunGlow: string; fog: string; fogNear: number; fogFar: number;
  sun: string; sunI: number; sunDir: [number, number, number]; hemiSky: string; hemiGround: string; hemiI: number; env: number; rim: number;
  /** estrelas no céu (0 = nenhuma, 1 = muitas) */
  estrelas?: number;
  /** a cor da luz de lado nos closes (`luz: "lado"`): na noite, a lâmpada quente do terraço */
  ladoCor?: string;
  /** quanto o Claude brilha na própria cor (0 a 0,3). À noite, a luz principal é a lua fria, e laranja sob luz azul
   *  vira vinho escuro: um pouco de cor própria segura o laranja da marca (o Claude nunca sai vinho) */
  claudeProprio?: number;
};

/** "tarde": o fim de tarde do /btw (sol baixo e quente). "dia": meio da manhã, mais neutro. */
export const LOOKS: Record<string, Look> = {
  tarde: {
    skyTop: "#4f8ddc", skyMid: "#8fbdf0", horizon: "#f7e6cf", sunGlow: "#ffd9a8", fog: "#e9e2d6", fogNear: 70, fogFar: 430,
    sun: "#ffd7a6", sunI: 3.1, sunDir: [-0.45, 0.42, -0.79], hemiSky: "#a9c9ff", hemiGround: "#6d8c4b", hemiI: 0.95, env: 0.38, rim: 0.9,
  },
  dia: {
    skyTop: "#3e7fd2", skyMid: "#86b6ec", horizon: "#dfeaf4", sunGlow: "#fff1d6", fog: "#dde6ee", fogNear: 60, fogFar: 380,
    sun: "#fff0dc", sunI: 3.0, sunDir: [-0.4, 0.62, -0.68], hemiSky: "#b8d4ff", hemiGround: "#6f8f50", hemiI: 1.0, env: 0.4, rim: 0.7,
  },
  /** noite com lua (o Estilo Conversa, o terraço): céu azul-marinho com estrelas, horizonte aceso pela cidade,
   *  a lua como luz principal fria (girada para a frente do assunto no plano de personagem), recorte frio forte;
   *  a luz quente vem das luzes da cena (cordão, poste), que a cena acende com luzes de verdade. */
  noite: {
    skyTop: "#070b1c", skyMid: "#111a38", horizon: "#3a2f4a", sunGlow: "#9fb4ff", fog: "#151b33", fogNear: 35, fogFar: 320,
    sun: "#c4d2ff", sunI: 2.2, sunDir: [0.42, 0.33, -0.84], hemiSky: "#3a4a80", hemiGround: "#2a1e18", hemiI: 0.42, env: 0.22, rim: 1.5, estrelas: 1, ladoCor: "#ffb062", claudeProprio: 0.26,
  },
  /** dentro de um galpão escuro (o depósito): sem céu (o alto some no escuro, como um teto), neblina morna e
   *  escura que apaga os fundos, principal quente (a das luminárias) e recorte frio por trás */
  interior: {
    skyTop: "#0b0908", skyMid: "#120e0b", horizon: "#22190f", sunGlow: "#000000", fog: "#1c150f", fogNear: 12, fogFar: 70,
    sun: "#ffc98a", sunI: 2.4, sunDir: [-0.3, 0.75, -0.55], hemiSky: "#6a5440", hemiGround: "#22180f", hemiI: 0.55, env: 0.22, rim: 1.3, ladoCor: "#ffb062",
  },
  /** os cômodos (escritório, quarto, café, sala de aula): o "sol" é a luz principal do cômodo, girada para a frente
   *  do assunto; o céu não aparece (as paredes fecham); a neblina, longe, só tira o duro do fundo */
  escritorio: {
    skyTop: "#cfd8e2", skyMid: "#dfe6ec", horizon: "#eef0f0", sunGlow: "#000000", fog: "#d6dbe0", fogNear: 25, fogFar: 140,
    sun: "#fff4e6", sunI: 2.1, sunDir: [-0.5, 0.6, 0.6], hemiSky: "#e2eaf3", hemiGround: "#7a7468", hemiI: 0.6, env: 0.28, rim: 0.9, ladoCor: "#ffe2c0",
  },
  quarto: {
    skyTop: "#0c0b16", skyMid: "#141228", horizon: "#201a33", sunGlow: "#000000", fog: "#1a1628", fogNear: 20, fogFar: 90,
    sun: "#c9d2ff", sunI: 1.7, sunDir: [0.4, 0.5, 0.75], hemiSky: "#4a4074", hemiGround: "#2a2018", hemiI: 0.5, env: 0.2, rim: 1.4, ladoCor: "#b48cff", claudeProprio: 0.22,
  },
  cafe: {
    skyTop: "#e9c9a2", skyMid: "#f0d8b8", horizon: "#f6e4cc", sunGlow: "#000000", fog: "#e4cfb4", fogNear: 25, fogFar: 140,
    sun: "#ffd2a0", sunI: 2.6, sunDir: [-0.7, 0.45, 0.4], hemiSky: "#ffdcb0", hemiGround: "#6a4a30", hemiI: 0.75, env: 0.3, rim: 1.1, ladoCor: "#ffb062",
  },
  sala: {
    skyTop: "#dfe8f0", skyMid: "#e8eef2", horizon: "#f2f2ee", sunGlow: "#000000", fog: "#e2e6e6", fogNear: 25, fogFar: 140,
    sun: "#fff6ea", sunI: 2.6, sunDir: [-0.7, 0.55, 0.3], hemiSky: "#e6eef5", hemiGround: "#9a9080", hemiI: 1.0, env: 0.38, rim: 0.7, ladoCor: "#fff0d8",
  },
  /** a oficina à noite: principal quente (a luminária), recorte azul da rua e o fundo mais escuro */
  oficina: {
    skyTop: "#0a0b12", skyMid: "#10131f", horizon: "#191a24", sunGlow: "#000000", fog: "#1b1916", fogNear: 14, fogFar: 60,
    sun: "#ffdcb4", sunI: 1.7, sunDir: [0.4, 0.5, 0.75], hemiSky: "#5a5f78", hemiGround: "#2a2018", hemiI: 0.55, env: 0.22, rim: 1.4, ladoCor: "#ffc084", claudeProprio: 0.12,
  },
  /** o cartório no fim da tarde: principal creme, recorte dourado da janela e o fundo verde mais escuro que os dois */
  cartorio: {
    skyTop: "#2a2c24", skyMid: "#33352b", horizon: "#3d3c30", sunGlow: "#000000", fog: "#3a3a2e", fogNear: 14, fogFar: 70,
    sun: "#ffe6c6", sunI: 1.75, sunDir: [0.4, 0.5, 0.75], hemiSky: "#8f9a86", hemiGround: "#3a2a1c", hemiI: 0.55, env: 0.22, rim: 1.2, ladoCor: "#ffca8e", claudeProprio: 0.08,
  },
  /** a escola de manhã: principal clara e neutra, recorte frio da janela e a parede petróleo mais escura que os dois */
  escola: {
    skyTop: "#26343a", skyMid: "#2f3f45", horizon: "#3c4a4c", sunGlow: "#000000", fog: "#33454b", fogNear: 14, fogFar: 70,
    sun: "#fff1dc", sunI: 1.8, sunDir: [0.4, 0.5, 0.75], hemiSky: "#a3bcc6", hemiGround: "#4a3420", hemiI: 0.55, env: 0.22, rim: 1.2, ladoCor: "#ffddb0", claudeProprio: 0.08,
  },
  /** o consultório à noite: principal quase neutra, recorte frio do raio-x e a parede azul-lavanda mais escura que os dois */
  consultorio: {
    skyTop: "#1c2233", skyMid: "#262d40", horizon: "#31394c", sunGlow: "#000000", fog: "#2b3346", fogNear: 14, fogFar: 70,
    sun: "#fff0dd", sunI: 1.8, sunDir: [0.4, 0.5, 0.75], hemiSky: "#98a6c2", hemiGround: "#3a3634", hemiI: 0.55, env: 0.22, rim: 1.2, ladoCor: "#ffddb8", claudeProprio: 0.08,
  },
  /** a loja de conveniência de madrugada: principal quase neutra, recorte frio da geladeira e a parede petróleo mais escura que os dois */
  conveniencia: {
    skyTop: "#141f24", skyMid: "#1d2c31", horizon: "#263a40", sunGlow: "#000000", fog: "#22343a", fogNear: 14, fogFar: 70,
    sun: "#fff0dd", sunI: 1.8, sunDir: [0.4, 0.5, 0.75], hemiSky: "#93aeb2", hemiGround: "#3a3530", hemiI: 0.55, env: 0.22, rim: 1.2, ladoCor: "#ffddb8", claudeProprio: 0.08,
  },
  /** a barbearia no começo da noite: principal quente das lâmpadas do espelho, recorte frio da rua e a parede azul-marinho mais escura que os dois */
  barbearia: {
    skyTop: "#141a28", skyMid: "#1c2536", horizon: "#263044", sunGlow: "#000000", fog: "#222b3e", fogNear: 14, fogFar: 70,
    sun: "#ffeed8", sunI: 1.8, sunDir: [0.4, 0.5, 0.75], hemiSky: "#8f9cb8", hemiGround: "#3d3028", hemiI: 0.55, env: 0.22, rim: 1.2, ladoCor: "#ffd6a6", claudeProprio: 0.13,
  },
  /** o restaurante à luz de velas: principal quente e baixa, recorte frio da janela e a parede verde-garrafa mais escura que os dois */
  restaurante: {
    skyTop: "#121a18", skyMid: "#18241f", horizon: "#22302a", sunGlow: "#000000", fog: "#1f2c27", fogNear: 14, fogFar: 70,
    sun: "#ffdfb8", sunI: 1.7, sunDir: [0.4, 0.45, 0.75], hemiSky: "#8d9c94", hemiGround: "#4a3322", hemiI: 0.5, env: 0.22, rim: 1.2, ladoCor: "#ffc27e", claudeProprio: 0.13,
  },
  /** o cinema: principal fria, que vem da tela, recorte da cabine por trás e a sala azul-escura, mais escura que os dois */
  cinema: {
    skyTop: "#0b0d1a", skyMid: "#101428", horizon: "#161b33", sunGlow: "#000000", fog: "#141830", fogNear: 14, fogFar: 70,
    sun: "#e6edff", sunI: 1.75, sunDir: [0.35, 0.4, 0.8], hemiSky: "#7f8cc0", hemiGround: "#3a2a38", hemiI: 0.5, env: 0.2, rim: 1.3, ladoCor: "#cfdcff", claudeProprio: 0.14,
  },
  /** a festa de casamento: principal quente do lustre, recorte rosado do neon e a parede ameixa mais escura que os dois */
  festa: {
    skyTop: "#1e1220", skyMid: "#2b1a2c", horizon: "#3a2439", sunGlow: "#000000", fog: "#33202f", fogNear: 14, fogFar: 70,
    sun: "#ffeedb", sunI: 1.75, sunDir: [0.4, 0.5, 0.75], hemiSky: "#b79ab6", hemiGround: "#4a3230", hemiI: 0.5, env: 0.22, rim: 1.3, ladoCor: "#ffd5ae", claudeProprio: 0.13,
  },
  /** a sala de Natal: principal quente da árvore e do abajur, recorte frio da janela e a parede petróleo mais escura que os dois */
  natal: {
    skyTop: "#101c21", skyMid: "#182930", horizon: "#20363e", sunGlow: "#000000", fog: "#1d3037", fogNear: 14, fogFar: 70,
    sun: "#ffe9cf", sunI: 1.75, sunDir: [0.4, 0.5, 0.75], hemiSky: "#8fa9b0", hemiGround: "#4a3428", hemiI: 0.5, env: 0.22, rim: 1.25, ladoCor: "#ffcf9c", claudeProprio: 0.13,
  },
  /** o posto de gasolina no Natal: principal quente dos painéis da cobertura, recorte azul da noite e o fundo petróleo mais escuro que os dois */
  posto: {
    skyTop: "#0f1b33", skyMid: "#1a3148", horizon: "#2b4a5c", sunGlow: "#000000", fog: "#23394a", fogNear: 14, fogFar: 70,
    sun: "#ffefd8", sunI: 1.75, sunDir: [0.4, 0.5, 0.75], hemiSky: "#9db9cc", hemiGround: "#4a4038", hemiI: 0.52, env: 0.22, rim: 1.35, ladoCor: "#ffdcb4", claudeProprio: 0.13,
  },
  /** a banca de jornal de manhã cedo: principal quente do sol baixo, recorte rosado do céu e a rua azulada mais escura que os dois */
  banca: {
    skyTop: "#24375e", skyMid: "#4c5680", horizon: "#a57a74", sunGlow: "#000000", fog: "#4a4f6c", fogNear: 14, fogFar: 70,
    sun: "#ffe8c8", sunI: 1.65, sunDir: [0.4, 0.5, 0.75], hemiSky: "#a3b0d0", hemiGround: "#4c4038", hemiI: 0.5, env: 0.22, rim: 1.3, ladoCor: "#ffcfa6", claudeProprio: 0.13,
  },
  /** a obra no fim da tarde: principal morna e baixa, recorte laranja do sol que se põe e o fundo mais escuro que os dois */
  obra: {
    skyTop: "#1c2f56", skyMid: "#8a5674", horizon: "#e08a5c", sunGlow: "#000000", fog: "#8a5a55", fogNear: 14, fogFar: 80,
    sun: "#ffe9cc", sunI: 1.75, sunDir: [0.4, 0.5, 0.75], hemiSky: "#a9a6c8", hemiGround: "#6a4630", hemiI: 0.52, env: 0.22, rim: 1.45, ladoCor: "#ffb070", claudeProprio: 0.13,
  },
  /** o escritório dos Claudes, à noite: principal quente, paredes azul-tinta, recorte azulado da cidade */
  equipe: {
    skyTop: "#111a30", skyMid: "#1b2742", horizon: "#263350", sunGlow: "#000000", fog: "#24304a", fogNear: 14, fogFar: 70,
    sun: "#fff0dc", sunI: 1.6, sunDir: [0.4, 0.5, 0.75], hemiSky: "#9fb2dc", hemiGround: "#40383a", hemiI: 0.55, env: 0.22, rim: 1.3, ladoCor: "#ffdcb4", claudeProprio: 0.12,
  },
  /** a biblioteca, à noite: principal creme, nogueira e parede verde-azulada mais escuras que os dois, recorte da lua */
  biblioteca: {
    skyTop: "#141d28", skyMid: "#1c2a36", horizon: "#263844", sunGlow: "#000000", fog: "#24343e", fogNear: 14, fogFar: 70,
    sun: "#ffeed6", sunI: 1.45, sunDir: [0.4, 0.5, 0.75], hemiSky: "#9db3c4", hemiGround: "#43342a", hemiI: 0.55, env: 0.22, rim: 1.25, ladoCor: "#ffd6a6", claudeProprio: 0.1,
  },
  /** a portaria de um prédio, à noite: principal quente da guarita, recorte azul da noite e a pedra roxa mais escura que os dois */
  portaria: {
    skyTop: "#0c1338", skyMid: "#1a2658", horizon: "#3c3f72", sunGlow: "#000000", fog: "#262d55", fogNear: 14, fogFar: 70,
    sun: "#ffeeda", sunI: 1.6, sunDir: [0.4, 0.5, 0.75], hemiSky: "#9fb0e4", hemiGround: "#463a44", hemiI: 0.52, env: 0.22, rim: 1.35, ladoCor: "#ffd9ac", claudeProprio: 0.12,
  },
  /** a cozinha à noite: principal quente das luminárias, azulejo petróleo mais escuro que os personagens e recorte frio da janela */
  cozinha: {
    skyTop: "#10202a", skyMid: "#173039", horizon: "#1f3f48", sunGlow: "#000000", fog: "#1b343c", fogNear: 14, fogFar: 70,
    sun: "#ffe8cc", sunI: 1.75, sunDir: [0.4, 0.5, 0.75], hemiSky: "#8fb0b6", hemiGround: "#54382a", hemiI: 0.55, env: 0.22, rim: 1.25, ladoCor: "#ffcf9c", claudeProprio: 0.13,
  },
  /** a feira livre, de manhã: principal morna, céu azul claro de recorte e o fundo colorido mais escuro que os dois */
  feira: {
    skyTop: "#3f86c9", skyMid: "#7db8e0", horizon: "#f3dcae", sunGlow: "#000000", fog: "#b9b6b4", fogNear: 16, fogFar: 110,
    sun: "#ffeccb", sunI: 1.85, sunDir: [0.4, 0.5, 0.75], hemiSky: "#b4cdec", hemiGround: "#6a5648", hemiI: 0.62, env: 0.24, rim: 1.25, ladoCor: "#ffdcae", claudeProprio: 0.1,
  },
  /** o palco de investidores, à noite: principal quente dos refletores, parede índigo mais escura que os dois e recorte frio */
  palco: {
    skyTop: "#0c0e26", skyMid: "#14173a", horizon: "#1f2350", sunGlow: "#000000", fog: "#1c2048", fogNear: 14, fogFar: 60,
    sun: "#fff0da", sunI: 1.75, sunDir: [0.4, 0.5, 0.75], hemiSky: "#a3abe6", hemiGround: "#3c3346", hemiI: 0.55, env: 0.22, rim: 1.4, ladoCor: "#ffd9a8", claudeProprio: 0.12,
  },
  /** a sala do gato, à noite: principal quente do abajur, parede petróleo mais escura que os personagens e recorte frio da janela */
  salaDoGato: {
    skyTop: "#10202a", skyMid: "#173039", horizon: "#1f3f48", sunGlow: "#000000", fog: "#1b343c", fogNear: 14, fogFar: 70,
    sun: "#ffe8cc", sunI: 1.85, sunDir: [0.4, 0.5, 0.75], hemiSky: "#8fb0b6", hemiGround: "#54382a", hemiI: 0.62, env: 0.22, rim: 1.25, ladoCor: "#ffcf9c", claudeProprio: 0.13,
  },
  /** a sala de interrogatório, à noite: principal quente da luminária, recorte frio da janela e a parede petróleo mais escura que os dois */
  interrogatorio: {
    skyTop: "#0b1518", skyMid: "#101e22", horizon: "#172a2f", sunGlow: "#000000", fog: "#15272c", fogNear: 13, fogFar: 60,
    sun: "#ffe6c0", sunI: 1.7, sunDir: [0.4, 0.5, 0.75], hemiSky: "#7f9ea6", hemiGround: "#3a2f28", hemiI: 0.45, env: 0.2, rim: 1.4, ladoCor: "#ffca8c", claudeProprio: 0.13,
  },
  /** a loja de vestidos, no fim da tarde: principal clara e quente, recorte da porta e a parede sálvia mais escura que os dois */
  loja: {
    skyTop: "#1c2822", skyMid: "#25342c", horizon: "#33463c", sunGlow: "#000000", fog: "#33463c", fogNear: 16, fogFar: 80,
    sun: "#ffeed6", sunI: 1.75, sunDir: [0.4, 0.5, 0.75], hemiSky: "#a9c0b4", hemiGround: "#6a4632", hemiI: 0.6, env: 0.24, rim: 1.3, ladoCor: "#ffd2a0", claudeProprio: 0.12,
  },
  /** a praia, na noite da virada: principal quente das tochas, recorte azul da lua e o mar mais escuro que os dois */
  praia: {
    skyTop: "#060a20", skyMid: "#142252", horizon: "#46467c", sunGlow: "#000000", fog: "#232c5a", fogNear: 26, fogFar: 260,
    sun: "#ffe8cc", sunI: 1.42, sunDir: [0.4, 0.5, 0.75], hemiSky: "#8fa3e0", hemiGround: "#5c4738", hemiI: 0.5, env: 0.2, rim: 1.3, estrelas: 1, ladoCor: "#ffd2a0", claudeProprio: 0.13,
  },
  /** estúdio: fundo infinito escuro em degradê, luz principal de estúdio e recorte forte (uma coisa no centro) */
  estudio: {
    skyTop: "#0b0e15", skyMid: "#121722", horizon: "#1d2433", sunGlow: "#000000", fog: "#141925", fogNear: 25, fogFar: 120,
    sun: "#fff1de", sunI: 2.0, sunDir: [-0.45, 0.7, 0.55], hemiSky: "#5a6688", hemiGround: "#1a1a22", hemiI: 0.45, env: 0.25, rim: 1.6, ladoCor: "#ffd2a0",
  },
};

export class Mundo {
  readonly root = new THREE.Group();
  readonly sol: THREE.DirectionalLight;
  readonly sunDir: THREE.Vector3;
  readonly fog: THREE.Fog;
  private ceu: THREE.Mesh;
  private rim: THREE.DirectionalLight;
  private dir = new THREE.Vector3();
  private lado: number;
  constructor(readonly look: Look) {
    this.sunDir = new THREE.Vector3(...look.sunDir).normalize();
    this.fog = new THREE.Fog(look.fog, look.fogNear, look.fogFar);
    this.sol = new THREE.DirectionalLight(look.sun, look.sunI);
    this.sol.castShadow = true;
    this.sol.shadow.mapSize.set(4096, 4096);
    this.sol.shadow.bias = -0.0003; this.sol.shadow.normalBias = 0.025; this.sol.shadow.radius = 3.5;
    this.sol.shadow.camera.near = 1; this.sol.shadow.camera.far = 260;
    this.root.add(this.sol, this.sol.target);
    this.root.add(new THREE.HemisphereLight(look.hemiSky, look.hemiGround, look.hemiI));
    this.rim = new THREE.DirectionalLight("#a9c8ff", look.rim * 1.3);
    this.rim.position.set(-this.sunDir.x, 0.5, -this.sunDir.z).multiplyScalar(100);
    this.root.add(this.rim, this.rim.target);
    this.lado = this.sunDir.x >= 0 ? 1 : -1;
    const c = (h: string) => new THREE.Color(h);
    const mat = new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false,
      uniforms: { top: { value: c(look.skyTop) }, mid: { value: c(look.skyMid) }, hor: { value: c(look.horizon) }, glow: { value: c(look.sunGlow) }, sunDir: { value: this.sunDir }, quadro: { value: 0 }, estrelas: { value: look.estrelas ?? 0 } },
      vertexShader: `varying vec3 vD; void main(){ vD = normalize(position); vec4 p = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * p; gl_Position.z = gl_Position.w; }`,
      fragmentShader: `uniform vec3 top; uniform vec3 mid; uniform vec3 hor; uniform vec3 glow; uniform vec3 sunDir; uniform float quadro; uniform float estrelas; varying vec3 vD;
        void main(){ float y = max(vD.y, 0.0);
          vec3 col = mix(hor, mid, smoothstep(0.0, 0.16, y)); col = mix(col, top, smoothstep(0.12, 0.6, y));
          float s = max(dot(normalize(vD), sunDir), 0.0); col += glow * (pow(s, 6.0) * 0.35 + pow(s, 60.0) * 0.8);
          if (vD.y < 0.0) col = hor;
          if (estrelas > 0.0 && vD.y > 0.04) {
            vec3 q = floor(normalize(vD) * 700.0);
            float h = fract(sin(dot(q, vec3(12.9898, 78.233, 37.719))) * 43758.5453);
            float tw = 0.6 + 0.4 * sin(quadro * 0.37 + h * 40.0);
            col += vec3(1.0, 0.97, 0.9) * step(1.0 - 0.0016 * estrelas, h) * tw * smoothstep(0.04, 0.25, vD.y) * 1.6;
          }
          // dither de 1 nível de cor, que muda com o quadro: o degradê grande não vira degraus depois da compressão
          float n = fract(sin(dot(gl_FragCoord.xy + quadro * vec2(17.0, 31.0), vec2(12.9898, 78.233))) * 43758.5453);
          col += (n - 0.5) / 255.0;
          gl_FragColor = vec4(col, 1.0); }`,
    });
    this.ceu = new THREE.Mesh(new THREE.SphereGeometry(1400, 48, 24), mat);
    this.ceu.layers.set(NOINK);
    this.ceu.frustumCulled = false;
    this.ceu.renderOrder = -10;
    this.root.add(this.ceu);
  }

  /** a cada quadro: o céu acompanha a câmera e a sombra do sol cobre o ponto de foco (encaixada na grade, sem tremer) */
  /**
   * `luz`: "frente" (três quartos pela frente), "contra" (o sol do look) ou "lado" (o close de rosto: a principal
   * quente bem de lado e mais baixa, com o outro lado do rosto na sombra, como o sol da referência).
   */
  seguir(cam: THREE.Camera, foco: THREE.Vector3, f = 0, luz: "frente" | "contra" | "lado" = "frente", luzDe?: THREE.Vector3) {
    this.ceu.position.copy(cam.position);
    (this.ceu.material as THREE.ShaderMaterial).uniforms.quadro.value = f % 97;
    // a direção da principal sai de uma câmera fixa do plano (`luzDe`, quando a cena passa), não da câmera do quadro:
    // assim a luz e as sombras não giram enquanto a câmera anda dentro do plano
    const v = new THREE.Vector3().subVectors(luzDe ?? cam.position, foco).setY(0);
    this.sol.color.set(luz === "lado" ? this.look.ladoCor ?? this.look.sun : this.look.sun);
    this.sol.intensity = this.look.sunI * (luz === "lado" ? 1.8 : 1);
    // o recorte frio por trás separa o personagem do fundo escuro; no close, mais forte
    this.rim.intensity = this.look.rim * 1.3 * (luz === "lado" ? 1.8 : 1);
    if (luz !== "contra" && v.lengthSq() > 1e-6) {
      v.normalize();
      const az = Math.atan2(v.x, v.z) + (luz === "lado" ? 1.32 : 0.75) * this.lado, el = luz === "lado" ? 0.38 : 0.62;
      this.dir.set(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el));
      // recorte: atrás do assunto em relação à câmera, um pouco para o outro lado, alto
      const azr = Math.atan2(-v.x, -v.z) - 0.45 * this.lado;
      this.rim.position.set(foco.x + Math.sin(azr) * 80, foco.y + 55, foco.z + Math.cos(azr) * 80);
      this.rim.target.position.copy(foco);
    } else {
      this.dir.copy(this.sunDir);
      this.rim.position.set(foco.x - this.sunDir.x * 100, foco.y + 50, foco.z - this.sunDir.z * 100);
      this.rim.target.position.copy(foco);
    }
    this.rim.target.updateMatrixWorld();
    const dist = foco.distanceTo(cam.position);
    // a área da sombra cobre bem mais que o quadro (no mínimo 44 m de lado), para peça alta perto, como as estantes do
    // depósito, sempre ter sombra. Com 4096 px, ainda dá ~1 cm por texel.
    const half = THREE.MathUtils.clamp(dist * 1.15, 22, 46);
    const sc = this.sol.shadow.camera;
    if (sc.right !== half) { sc.left = -half; sc.right = half; sc.top = half; sc.bottom = -half; sc.updateProjectionMatrix(); }
    const texel = (2 * half) / 4096;
    const zA = this.dir.clone().negate(), xA = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 1, 0), zA).normalize(), yA = new THREE.Vector3().crossVectors(zA, xA);
    const fx = Math.round(foco.dot(xA) / texel) * texel, fy = Math.round(foco.dot(yA) / texel) * texel, fz = foco.dot(zA);
    const p = xA.multiplyScalar(fx).add(yA.multiplyScalar(fy)).add(zA.multiplyScalar(fz));
    this.sol.target.position.copy(p);
    this.sol.position.copy(p).addScaledVector(this.dir, 120);
    this.sol.target.updateMatrixWorld();
  }
}
