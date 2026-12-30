// Cenários prontos com cara de lugar (fundo escuro, luz de cena, chão com textura), para o Estilo Conversa.
//   terraco(kit, o)   o terraço de um prédio à noite: piso de cimento com rejunte, mureta em volta, caixa d'água,
//                     antena, condensadoras, vasos, banco, um cordão de lâmpadas quentes, a cidade acesa embaixo e
//                     uma lua enorme. Use com LOOKS.noite.
//   deposito(kit, o)  um galpão de arquivo enorme e escuro: estantes altas cheias de caixas em corredores,
//                     luminárias industriais com a luz caindo em cone, poeira no ar, piso de concreto com faixas.
//                     Use com LOOKS.interior. Serve a "perdido no meio de muita coisa", arquivo, memória, estoque.
//   estudio(o)        fundo infinito escuro, círculo de luz no chão, principal de estúdio e recorte colorido.
//                     Use com LOOKS.estudio. Serve a "apresentar uma coisa só" (um produto, um objeto).
//   escritorio(kit,o) escritório de dia ou de tarde: mesas com monitor e notebook, cadeiras, janelas com a cidade,
//                     quadro branco, estante, plantas. Use com LOOKS.escritorio.
//   quarto(kit, o)    o quarto de quem trabalha com IA, à noite: mesa com o monitor aceso, cadeira gamer, cama, fita
//                     de LED, prateleira, pôster, janela com a cidade. Use com LOOKS.quarto.
//   cafe(kit, o)      cafeteria de tarde: balcão com a máquina de espresso, cardápio de giz, mesinhas, banquetas,
//                     luminárias quentes, tijolinho. Use com LOOKS.cafe.
//   salaDeAula(kit,o) sala de aula de dia: lousa (ou quadro branco) escrita, carteiras, mesa do professor, janelas,
//                     cartazes. Use com LOOKS.sala.
//   oficina(kit, o)   oficina mecânica à noite: bancada e painel de ferramentas, carro de capô aberto, portão de
//                     enrolar meio aberto para a rua molhada, chuva, luminárias quentes. Use com LOOKS.oficina.
//   cartorio(kit, o)  cartório antigo no fim da tarde: balcão de mogno com carimbos e processos, estantes de livros de
//                     registro, arquivos de aço, painel de senha, janela dourada. Use com LOOKS.cartorio.
//   escola(kit, o)    sala de aula antiga, de manhã, com o acabamento da oficina e do cartório: lousa larga a giz, mesa
//                     do professor, carteiras, janela, estante e mapa. Use com LOOKS.escola.
//   consultorio(kit, o)  consultório médico à noite: armário de prontuários no centro, maca, biombo e janela com persiana,
//                     caixa de raio-x acesa, quadro de letras, balança e esqueleto. Use com LOOKS.consultorio.
//   conveniencia(kit, o) loja de conveniência 24 horas, de madrugada: geladeira de bebidas acesa no centro, letreiro,
//                     vitrine com neon, gôndola, balcão com caixa, estufa e raspadinha. Use com LOOKS.conveniencia.
//   barbearia(kit, o)    barbearia no começo da noite: bancada, dois espelhos com lâmpadas, letreiro, poste listrado que
//                     gira, segunda cadeira e tabela de preços. Use com LOOKS.barbearia.
//   restaurante(kit, o)  restaurante à luz de velas: adega acesa com letreiro no centro, janela com cortina de veludo, mesas
//                     postas, quadros e arandelas. Use com LOOKS.restaurante.
//   cinema(kit, o)       sala de cinema vazia: fileiras em degraus com fita de luz, feixe da projeção, telão do lado da
//                     câmera (desenhado a cada quadro). Use com LOOKS.cinema.
//   festa(kit, o)        festa de casamento à noite: arco de flores, neon, mesa do bolo, cortina de luzinhas, lustre, mesas
//                     postas e pista clara. As luzes apagam pelo posar(f, forca). Use com LOOKS.festa.
//   posto(kit)           posto de gasolina à noite, no Natal: cobertura acesa, bomba no centro, colunas com luzinhas, pinheiro,
//                     totem, loja acesa e cidade. O visor da bomba dispara pelo posar(f, forca, bombeia). Use com LOOKS.posto.
//   banca(kit)           banca de jornal na calçada, de manhã cedo: a banca acesa no centro com as revistas e o toldo listrado,
//                     pilhas de jornal, postes ainda acesos, a rua e o céu amanhecendo. Use com LOOKS.banca.
//   obra(kit)            obra no sertão, no pôr do sol: a parede de tijolo que sobe torta, andaime, betoneira, areia, mandacaru,
//                     lâmpadas e o rio. A parede cresce e o tijolo cai pelo posar(f, fiadas, cai). Use com LOOKS.obra.
//   equipe(kit)          escritório de dois andares, à noite, em que todo funcionário é um Claude: mezanino, mural do funcionário do
//                     mês e a cidade nas janelas. Todos param e acenam pelo posar(f, acena). Use com LOOKS.equipe.
//   biblioteca(kit, o)   biblioteca pequena, à noite: a estante cheia de notas contadas (cada assunto com a sua cor e plaquinha), a
//                     escada de rodinhas, a janela com a lua. Notas saem da estante e voltam pelas `vagas`. Use com LOOKS.biblioteca.
//   portaria(kit, o)     portaria de um prédio, à noite: a porta de vidro acesa com o elevador, a guarita com o mural de bilhetes, a
//                     cancela que cai e sobe (cancelaEm), o jardim e, do lado da câmera, a rua. Use com LOOKS.portaria.
//   cozinha(kit, o)      cozinha à noite: a geladeira cheia de potes, que abre e acende, a janela com a cidade, a bancada, o relógio
//                     e, com `ilha`, a ilha com o fogão. Use com LOOKS.cozinha.
//   feira(kit, o)        feira livre de manhã: a banca de dois lados, que gira num tablado e troca os vídeos dos caixotes (bancaEm), o balcão
//                     do feirante, as bancas de fruta e a rua. Use com LOOKS.feira. Os objetos servem em qualquer cena: videoFruta,
//                     frutaAberta, balancaFeira (vigaEm), embrulho, plaquinha e aventalFeirante.
//   salaDoGato(kit, o)  o apartamento de um gato, à noite: a mesa no centro, o sofá, o arranhador, a janela com a cidade, o abajur e, com `cama`,
//                     a cama com os pés para fora. Use com LOOKS.salaDoGato. Servem em qualquer cena: CopoQueQuebra, estanteDaSemana,
//                     caixaPapelao, maoCarimbo, cartaoDesenhado e blocoRedondo. O gato é o motor/gato.ts.
//   salaInterrogatorio(kit, o) sala de interrogatório, à noite: o quadro de cortiça com doze fichas que voam e acendem, a janela de persiana, a porta de
//                     vidro fosco e o relógio. Use com LOOKS.interrogatorio. Servem em qualquer cena: folhaPrancheta, balaoMensagem e claraoLampada.
//   lojaVestidos(kit, o) loja de vestidos de festa, no fim da tarde: araras, manequins, espelho de lâmpadas, provador, letreiro e a porta com sino que abre
//                     para a rua. Use com LOOKS.loja. Servem em qualquer cena: vestidoFesta, vestidoQueAnda, manequim, arara, etiquetaValor, carimboPalavra,
//                     tabletBotao, maoAponta e fitaMetrica.
//   praiaNoite(o)        a praia na noite da virada, em motor/praia.ts: areia que se escreve, a onda que apaga e revela, fogos. Use com LOOKS.praia.
// As partes também servem soltas: pisoTextura(), pisoMadeira(), paisagem(), cartaz(), telaCodigo(), telaGrafico(),
// cidade(), lua(), cordaoDeLuzes(), PoeiraNoAr, volumeDeLuz().
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { NOINK } from "./fx/ink";
import { Kit, peca, escrever, no, texto, materiais } from "./kit";
import { clamp01, lerp, rng, smooth, V3, spring, achata, easeOut } from "./tempo";
import { animarClaude } from "./bonecos";
import { caraDeGato, CoresGato } from "./gato";

const tex = (w: number, h: number, desenho: (g: CanvasRenderingContext2D) => void) => {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  desenho(c.getContext("2d")!);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
};

/** piso de placas de cimento com rejunte, manchas e grão (textura de verdade, que pega luz e sombra) */
export const pisoTextura = (largura = 16, profundidade = 16, placa = 0.6, cor = "#7d7770") => {
  const R = rng(17);
  const map = tex(1024, 1024, (g) => {
    g.fillStyle = cor; g.fillRect(0, 0, 1024, 1024);
    for (let i = 0; i < 9000; i++) { const v = R(); g.fillStyle = `rgba(${v > 0.5 ? "255,255,255" : "0,0,0"},${0.025 + R() * 0.05})`; g.fillRect(R() * 1024, R() * 1024, 2 + R() * 6, 2 + R() * 6); }
    for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(0,0,0,${0.04 + R() * 0.05})`; g.beginPath(); g.ellipse(R() * 1024, R() * 1024, 30 + R() * 90, 20 + R() * 60, R() * 3, 0, 7); g.fill(); }
    g.strokeStyle = "rgba(25,22,20,0.75)"; g.lineWidth = 5;
    const n = 4; // 4 placas por textura
    for (let i = 0; i <= n; i++) { g.beginPath(); g.moveTo(i * 1024 / n, 0); g.lineTo(i * 1024 / n, 1024); g.stroke(); g.beginPath(); g.moveTo(0, i * 1024 / n); g.lineTo(1024, i * 1024 / n); g.stroke(); }
  });
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(largura / (placa * 4), profundidade / (placa * 4));
  const m = new THREE.Mesh(new THREE.PlaneGeometry(largura, profundidade), new THREE.MeshStandardMaterial({ map, roughness: 0.92 }));
  m.rotation.x = -Math.PI / 2; m.receiveShadow = true;
  return m;
};

/** a cidade acesa lá embaixo: prédios com janelas que brilham (sem contorno, com neblina), num anel em volta */
export const cidade = (o: { centro?: V3; abaixo?: number; raioMin?: number; raioMax?: number; quantos?: number; semente?: number } = {}) => {
  const R = rng(o.semente ?? 23), g = new THREE.Group();
  const cen = o.centro ?? [0, 0, 0], abaixo = o.abaixo ?? 42;
  const janelas = [0, 1, 2].map((k) => tex(128, 256, (c) => {
    c.fillStyle = "#0d1020"; c.fillRect(0, 0, 128, 256);
    const r2 = rng(100 + k);
    for (let y = 6; y < 256; y += 14) for (let x = 6; x < 128; x += 14) {
      const v = r2();
      if (v < 0.42) { c.fillStyle = v < 0.08 ? "#9fd0ff" : v < 0.3 ? "#ffcf7a" : "#ffe7b0"; c.globalAlpha = 0.55 + r2() * 0.45; c.fillRect(x, y, 8, 9); c.globalAlpha = 1; }
    }
  }));
  const mats = janelas.map((t) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; return new THREE.MeshStandardMaterial({ color: "#1b2033", emissive: "#ffffff", emissiveMap: t, emissiveIntensity: 1.25, roughness: 0.8 }); });
  const telhado = new THREE.MeshStandardMaterial({ color: "#161a2a", roughness: 0.9 });
  for (let i = 0; i < (o.quantos ?? 260); i++) {
    const a = R() * Math.PI * 2, r = (o.raioMin ?? 26) + Math.pow(R(), 0.7) * ((o.raioMax ?? 260) - (o.raioMin ?? 26));
    // perto, o topo fica abaixo do terraço (estamos no alto); longe, alguns passam (o horizonte da cidade)
    const w = 8 + R() * 16, d = 8 + R() * 16, h = Math.min(20 + R() * 70, r < 80 ? abaixo - 4 : r < 150 ? abaixo + 8 : abaixo + 30);
    const geo = new THREE.BoxGeometry(w, h, d);
    const mat = mats[i % 3].clone();
    (mat.emissiveMap as THREE.Texture) = janelas[i % 3].clone(); mat.emissiveMap!.needsUpdate = true;
    mat.emissiveMap!.repeat.set(w / 10, h / 18);
    const m = new THREE.Mesh(geo, [mat, mat, telhado, telhado, mat, mat]);
    m.position.set(cen[0] + Math.cos(a) * r, cen[1] - abaixo + h / 2, cen[2] + Math.sin(a) * r);
    m.rotation.y = R() * Math.PI;
    m.layers.set(NOINK);
    g.add(m);
  }
  // o brilho da cidade no chão lá embaixo
  const chaoCidade = new THREE.Mesh(new THREE.CircleGeometry(400, 48), new THREE.MeshStandardMaterial({ color: "#0c0e18", emissive: "#3a2a20", emissiveIntensity: 0.6 }));
  chaoCidade.rotation.x = -Math.PI / 2; chaoCidade.position.set(cen[0], cen[1] - abaixo, cen[2]); chaoCidade.layers.set(NOINK);
  g.add(chaoCidade);
  return g;
};

/** a lua: um disco grande com crateras, que brilha (passa do limite do bloom) e tem um halo; sem neblina */
export const lua = (direcao: V3, o: { distancia?: number; raio?: number; brilho?: number } = {}) => {
  const R = rng(5);
  const map = tex(512, 512, (g) => {
    const grd = g.createRadialGradient(220, 210, 20, 256, 256, 256);
    grd.addColorStop(0, "#fffaf0"); grd.addColorStop(0.7, "#e9e2d2"); grd.addColorStop(1, "#cfc6b4");
    g.fillStyle = grd; g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 70; i++) { const r = 6 + Math.pow(R(), 2) * 50; g.fillStyle = `rgba(120,112,100,${0.12 + R() * 0.18})`; g.beginPath(); g.arc(R() * 512, R() * 512, r, 0, 7); g.fill(); }
    for (let i = 0; i < 4000; i++) { g.fillStyle = `rgba(0,0,0,${R() * 0.05})`; g.fillRect(R() * 512, R() * 512, 2, 2); }
  });
  const dist = o.distancia ?? 650, raio = o.raio ?? 85;
  const d = new THREE.Vector3(...direcao).normalize();
  const g = new THREE.Group();
  const disco = new THREE.Mesh(new THREE.SphereGeometry(raio, 48, 32), new THREE.MeshBasicMaterial({ map, color: new THREE.Color(1, 1, 1).multiplyScalar(o.brilho ?? 1.9), fog: false }));
  disco.position.copy(d.clone().multiplyScalar(dist)); disco.layers.set(NOINK);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex(256, 256, (c) => { const r = c.createRadialGradient(128, 128, 30, 128, 128, 128); r.addColorStop(0, "rgba(190,205,255,0.55)"); r.addColorStop(1, "rgba(190,205,255,0)"); c.fillStyle = r; c.fillRect(0, 0, 256, 256); }), blending: THREE.AdditiveBlending, depthWrite: false, fog: false, transparent: true }));
  halo.scale.setScalar(raio * 4.2); halo.position.copy(disco.position); halo.layers.set(NOINK);
  g.add(halo, disco);
  return g;
};

/** um cordão de lâmpadas quentes entre dois pontos, com a curva do fio; acende de verdade com `luzes` pontuais */
export const cordaoDeLuzes = (a: V3, b: V3, o: { lampadas?: number; caida?: number; luzes?: number; cor?: string } = {}) => {
  const g = new THREE.Group();
  const n = o.lampadas ?? 14, caida = o.caida ?? 0.6, cor = new THREE.Color(o.cor ?? "#ffb866");
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= 40; i++) { const u = i / 40; pts.push(new THREE.Vector3(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u - caida * 4 * u * (1 - u), a[2] + (b[2] - a[2]) * u)); }
  const fio = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, 0.012, 6), new THREE.MeshStandardMaterial({ color: "#151515", roughness: 0.7 }));
  g.add(fio);
  const geo = new THREE.SphereGeometry(0.06, 12, 8);
  const mat = new THREE.MeshStandardMaterial({ color: "#ffe0b0", emissive: cor, emissiveIntensity: 5 });
  for (let i = 1; i < n; i++) { const p = pts[Math.round((i / n) * 40)]; const l = new THREE.Mesh(geo, mat); l.position.copy(p).y -= 0.07; l.layers.set(NOINK); g.add(l); }
  for (let i = 0; i < (o.luzes ?? 2); i++) {
    const p = pts[Math.round(((i + 0.5) / (o.luzes ?? 2)) * 40)];
    const luz = new THREE.PointLight(cor, 6, 9, 1.6); luz.position.copy(p).y -= 0.2; g.add(luz);
  }
  return g;
};

/**
 * O terraço noturno inteiro, centrado na origem: piso de `lado` m, mureta em volta, as peças do kit nos cantos,
 * o cordão de luzes, a cidade embaixo e a lua na `direcaoLua`. Os personagens ficam perto do centro.
 * `livre`: pontos onde nada do terraço entra (onde a câmera passa).
 */
export const terraco = (kit: Kit, o: { lado?: number; direcaoLua?: V3; livre?: V3[] } = {}) => {
  const L = o.lado ?? 14, g = new THREE.Group();
  g.add(pisoTextura(L + 1, L + 1));
  // mureta em volta (segmentos de 4 m)
  const nSeg = Math.ceil(L / 4);
  for (let i = 0; i < nSeg; i++) {
    const x = -L / 2 + 2 + i * 4;
    for (const [px, pz, ry] of [[x, -L / 2, 0], [x, L / 2, 0], [-L / 2, x, Math.PI / 2], [L / 2, x, Math.PI / 2]] as [number, number, number][]) {
      const p = peca(kit, "parapeito"); p.position.set(px, 0, pz); p.rotation.y = ry; g.add(p);
    }
  }
  const livre = o.livre ?? [];
  const pos = (x: number, z: number) => !livre.some((l) => Math.hypot(l[0] - x, l[2] - z) < 2.5);
  const coisas: [string, number, number, number][] = [
    ["caixa_dagua", -L / 2 + 2.2, -L / 2 + 2.2, 0.3], ["antena", L / 2 - 1.6, -L / 2 + 1.8, 0], ["ar_condicionado", L / 2 - 1.2, -1.5, -Math.PI / 2],
    ["ar_condicionado", L / 2 - 1.2, -0.3, -Math.PI / 2], ["vaso_planta", -L / 2 + 1.0, 1.5, 0], ["vaso_planta", -2.2, -L / 2 + 0.9, 0.5],
    ["vaso_planta", 2.6, -L / 2 + 0.9, 1.2], ["banco", 0.3, -L / 2 + 1.2, 0], ["vaso_planta", L / 2 - 1.0, 2.8, 2],
  ];
  for (const [n, x, z, r] of coisas) if (kit[n] && pos(x, z)) { const p = peca(kit, n); p.position.set(x, 0, z); p.rotation.y = r; g.add(p); }
  // dois postes de madeira e o cordão de luzes em zigue-zague por cima
  const altura = 2.9;
  const postes: V3[] = [[-L / 2 + 0.6, 0, -L / 2 + 0.6], [L / 2 - 0.6, 0, -L / 2 + 0.6], [L / 2 - 0.6, 0, L / 2 - 2.5], [-L / 2 + 0.6, 0, L / 2 - 2.5]];
  for (const p of postes) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(0.1, altura, 0.1), new THREE.MeshStandardMaterial({ color: "#5a3c26", roughness: 0.85 }));
    m.position.set(p[0], altura / 2, p[2]); m.castShadow = true; g.add(m);
  }
  const topo = (p: V3): V3 => [p[0], altura, p[2]];
  g.add(cordaoDeLuzes(topo(postes[0]), topo(postes[2]), { lampadas: 18, luzes: 2 }), cordaoDeLuzes(topo(postes[1]), topo(postes[3]), { lampadas: 18, luzes: 2 }));
  g.add(cidade({ abaixo: 42 }));
  g.add(lua(o.direcaoLua ?? [0.42, 0.3, -0.85]));
  return g;
};


// ---------------- o depósito ----------------
/** poeira no ar: pontinhos macios que flutuam devagar dentro da luz. Chame posar(f) a cada quadro (sem estado:
 *  a posição sai só do quadro, então o render em paralelo dá o mesmo resultado) */
export class PoeiraNoAr {
  readonly grupo = new THREE.Group();
  private p: { s: THREE.Sprite; x: number; y: number; z: number; fase: number; v: number }[] = [];
  constructor(centros: V3[], o: { porCentro?: number; raio?: number; altura?: number; cor?: string } = {}) {
    const R = rng(77);
    const map = tex(64, 64, (c) => { const r = c.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, "rgba(255,235,200,1)"); r.addColorStop(0.4, "rgba(255,235,200,0.5)"); r.addColorStop(1, "rgba(255,235,200,0)"); c.fillStyle = r; c.fillRect(0, 0, 64, 64); });
    const mat = new THREE.SpriteMaterial({ map, color: o.cor ?? "#ffe2b8", transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.55, fog: false });
    for (const c of centros) for (let i = 0; i < (o.porCentro ?? 40); i++) {
      const s = new THREE.Sprite(mat.clone());
      s.layers.set(NOINK); s.scale.setScalar(0.02 + R() * 0.025);
      const a = R() * Math.PI * 2, r = Math.sqrt(R()) * (o.raio ?? 1.6);
      this.p.push({ s, x: c[0] + Math.cos(a) * r, y: 0.5 + R() * (o.altura ?? 5), z: c[2] + Math.sin(a) * r, fase: R() * 6, v: 0.004 + R() * 0.006 });
      this.grupo.add(s);
    }
  }
  posar(f: number) {
    for (const q of this.p) {
      q.s.position.set(q.x + Math.sin(f * 0.01 + q.fase) * 0.25, q.y + Math.sin(f * q.v + q.fase) * 0.35, q.z + Math.cos(f * 0.008 + q.fase) * 0.25);
      (q.s.material as THREE.SpriteMaterial).opacity = 0.3 + 0.25 * Math.sin(f * 0.03 + q.fase * 3);
    }
  }
}

/**
 * O volume de luz que desce da luminária (a luz no ar com poeira). Não é um cone chapado: a força cai nas bordas
 * (onde a superfície fica de lado para a câmera), ao longo do comprimento e perto da lâmpada, então não sobra
 * silhueta de triângulo, só um brilho macio. Aditivo e fraco. `forca` de 0 a 1 (0,3 é o padrão).
 */
export const volumeDeLuz = (altura: number, raio: number, o: { cor?: string; forca?: number } = {}) => {
  const mat = new THREE.ShaderMaterial({
    uniforms: { cor: { value: new THREE.Color(o.cor ?? "#ffc98a") }, forca: { value: o.forca ?? 0.3 }, altura: { value: altura } },
    vertexShader: [
      "varying vec3 vN; varying vec3 vV; varying float vH;",
      "uniform float altura;",
      "void main() {",
      "  vec4 mv = modelViewMatrix * vec4(position, 1.0);",
      "  vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz);",
      "  vH = position.y / altura + 0.5;",
      "  gl_Position = projectionMatrix * mv;",
      "}",
    ].join(String.fromCharCode(10)),
    fragmentShader: [
      "varying vec3 vN; varying vec3 vV; varying float vH;",
      "uniform vec3 cor; uniform float forca;",
      "void main() {",
      "  float frente = pow(abs(dot(normalize(vN), normalize(vV))), 2.5);",
      "  float comprimento = pow(clamp(vH, 0.0, 1.0), 1.6) * smoothstep(1.0, 0.9, vH);",
      "  float a = frente * comprimento * forca * 0.25;",
      "  gl_FragColor = vec4(cor * a, 1.0);",
      "}",
    ].join(String.fromCharCode(10)),
    transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false,
  });
  const m = new THREE.Mesh(new THREE.ConeGeometry(raio, altura, 48, 1, true), mat);
  m.layers.set(NOINK);
  return m;
};
const coneDeLuz = (altura: number, raio: number) => volumeDeLuz(altura, raio);

/**
 * O depósito de arquivos: um galpão enorme e escuro, com estantes de 3,2 m cheias de caixas em corredores,
 * luminárias industriais penduradas (a luz cai em cone, com poeira no ar), vigas no teto, paredes escuras e piso de
 * concreto com faixas amarelas em volta das áreas livres. Use com LOOKS.interior.
 *  - `livres`: as áreas abertas no meio das estantes ({p, r}), onde a história acontece. Cada uma ganha uma
 *    luminária que ilumina de verdade (SpotLight, no máximo 6) e a faixa no chão.
 *  - `luzes`: troque os pontos das luminárias que iluminam (padrão: o centro de cada área livre).
 * Devolve { grupo, posar(f) }: chame posar(f) a cada quadro (a poeira).
 */
const CUPULA = new THREE.MeshStandardMaterial({ color: "#3a2c22", roughness: 0.55, metalness: 0.15 });
export const deposito = (kit: Kit, o: { largura?: number; fundo?: number; centro?: V3; livres?: { p: V3; r: number }[]; luzes?: V3[]; alturaLuz?: number; forcaLuz?: number } = {}) => {
  const g = new THREE.Group();
  const cen = o.centro ?? [0, 0, 0], L = o.largura ?? 90, F = o.fundo ?? 90, H = o.alturaLuz ?? 6.5;
  const piso = pisoTextura(L, F, 1.5, "#57524b");
  piso.position.set(cen[0], 0, cen[2]); g.add(piso);
  const livres = o.livres ?? [{ p: cen, r: 8 }];
  const livre = (x: number, z: number, folga: number) => livres.some((l) => Math.hypot(x - l.p[0], z - l.p[2]) < l.r + folga);
  // faixas amarelas no chão em volta de cada área livre (o desenho de galpão de verdade)
  const faixa = new THREE.MeshStandardMaterial({ color: "#c9981f", roughness: 0.85 });
  for (const l of livres) {
    const anel = new THREE.Mesh(new THREE.RingGeometry(l.r + 0.2, l.r + 0.38, 96), faixa);
    anel.rotation.x = -Math.PI / 2; anel.position.set(l.p[0], 0.006, l.p[2]); anel.receiveShadow = true; anel.layers.set(NOINK); g.add(anel);
  }
  // as estantes em fileiras: cada fileira é um corredor ao longo de z; nada entra nas áreas livres
  const R = rng(9);
  if (kit.estante) {
    const passoX = 3.4, passoZ = 2.45;
    for (let x = cen[0] - L / 2 + 3; x < cen[0] + L / 2 - 3; x += passoX) {
      const ry = Math.round((x - cen[0]) / passoX) % 2 === 0 ? Math.PI / 2 : -Math.PI / 2;
      for (let z = cen[2] - F / 2 + 3; z < cen[2] + F / 2 - 3; z += passoZ) {
        if (livre(x, z, 1.4)) continue;
        if (R() < 0.05) continue; // um vão aqui e ali, para não parecer carimbado
        const e = peca(kit, "estante"); e.position.set(x, 0, z); e.rotation.y = ry + (R() < 0.5 ? 0 : Math.PI); g.add(e);
      }
    }
  }
  // paredes escuras de bloco e as vigas do teto (somem na neblina)
  const parede = new THREE.MeshStandardMaterial({ color: "#2c251f", roughness: 0.95 });
  for (const [px, pz, ry, w] of [[cen[0], cen[2] - F / 2, 0, L], [cen[0], cen[2] + F / 2, Math.PI, L], [cen[0] - L / 2, cen[2], Math.PI / 2, F], [cen[0] + L / 2, cen[2], -Math.PI / 2, F]] as [number, number, number, number][]) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, 14), parede); m.position.set(px, 7, pz); m.rotation.y = ry; m.receiveShadow = true; m.layers.set(NOINK); g.add(m);
  }
  const viga = new THREE.MeshStandardMaterial({ color: "#1b1816", roughness: 0.7, metalness: 0.4 });
  for (let x = cen[0] - L / 2; x <= cen[0] + L / 2; x += 6) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.5, F), viga); b.position.set(x, H + 6.5, cen[2]); b.layers.set(NOINK); g.add(b); }
  // as luminárias: as das áreas livres iluminam de verdade; as outras, espalhadas sobre os corredores, só acesas
  const luzes = (o.luzes ?? livres.map((l) => l.p)).slice(0, 6);
  const pendurar = (x: number, z: number, real: boolean) => {
    if (kit.luminaria_pendente) {
      const l = peca(kit, "luminaria_pendente"); l.position.set(x, H, z); g.add(l);
      // a cúpula esmaltada escura e quente: o aço escuro metálico refletia o céu e saía azul no quadro
      l.traverse((m) => { const me = m as THREE.Mesh; if (me.isMesh && /cupula/.test(me.name)) me.material = CUPULA; });
    }
    const c = coneDeLuz(H - 0.1, real ? 3.0 : 2.2); c.position.set(x, (H - 0.1) / 2, z); g.add(c);
    if (real) {
      const s = new THREE.SpotLight("#ffc27a", o.forcaLuz ?? 70, 22, 0.7, 0.6, 1.5);
      s.position.set(x, H - 0.1, z); s.target.position.set(x, 0, z); g.add(s, s.target);
    } else {
      const pl = new THREE.PointLight("#ffb866", 4, 7, 1.6); pl.position.set(x, H - 1.2, z); g.add(pl);
    }
  };
  luzes.forEach((p) => pendurar(p[0], p[2], true));
  let soltas = 0;
  for (let x = cen[0] - L / 2 + 6; x < cen[0] + L / 2 - 4; x += 10.2) for (let z = cen[2] - F / 2 + 7; z < cen[2] + F / 2 - 6; z += 11) {
    if (luzes.some((p) => Math.hypot(p[0] - x, p[2] - z) < 7)) continue;
    pendurar(x, z, soltas++ < 10); // as 10 primeiras dão uma luz fraca de verdade nos corredores (o resto só brilha)
  }
  const poeira = new PoeiraNoAr(luzes, { porCentro: 55, raio: 2.6, altura: H - 1 });
  g.add(poeira.grupo);
  return { grupo: g, posar: (f: number) => poeira.posar(f) };
};

// ---------------- o estúdio ----------------
/**
 * O estúdio: um fundo infinito (o chão vira parede numa curva, sem quina), escuro em degradê, com o círculo de luz
 * no chão, a principal de estúdio (faz sombra) e um recorte colorido por trás. Para apresentar uma coisa só (um
 * produto, um objeto da metáfora, o Claude explicando). Use com LOOKS.estudio. Frente da câmera: +z.
 */
export const estudio = (o: { centro?: V3; cor?: string; corRecorte?: string; raio?: number } = {}) => {
  const g = new THREE.Group();
  const cen = o.centro ?? [0, 0, 0], R = o.raio ?? 9;
  const mapa = tex(16, 512, (c) => { const gr = c.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, "#04060a"); gr.addColorStop(0.6, o.cor ?? "#1c2538"); gr.addColorStop(1, "#283249"); c.fillStyle = gr; c.fillRect(0, 0, 16, 512); });
  const mat = new THREE.MeshStandardMaterial({ map: mapa, roughness: 0.6, metalness: 0.02, side: THREE.DoubleSide });
  // o perfil do fundo infinito (girado em volta do centro): chão reto, curva de 4 m e a parede subindo
  // o perfil começa no centro: o chão e a parede são a mesma superfície (sem a emenda de um disco por cima, que
  // marcava uma linha clara no horizonte)
  const pts: THREE.Vector2[] = [new THREE.Vector2(0.001, 0)];
  for (let i = 1; i <= 8; i++) pts.push(new THREE.Vector2((R * i) / 8, 0));
  for (let i = 1; i <= 16; i++) { const a = (i / 16) * Math.PI / 2; pts.push(new THREE.Vector2(R + Math.sin(a) * 4, 4 - Math.cos(a) * 4)); }
  pts.push(new THREE.Vector2(R + 4, 26));
  const fundo = new THREE.Mesh(new THREE.LatheGeometry(pts.map((v) => new THREE.Vector2(v.x, v.y)), 128), mat);
  fundo.position.set(cen[0], 0, cen[2]); fundo.receiveShadow = true; fundo.layers.set(NOINK); g.add(fundo);
  // o fundo gira os 360 graus: a câmera fica dentro dele, e o chão e a parede são uma superfície só
  const circ = new THREE.Mesh(new THREE.CircleGeometry(3.2, 64), new THREE.MeshBasicMaterial({ map: tex(256, 256, (c) => { const r = c.createRadialGradient(128, 128, 10, 128, 128, 128); r.addColorStop(0, "rgba(255,236,210,0.3)"); r.addColorStop(1, "rgba(255,236,210,0)"); c.fillStyle = r; c.fillRect(0, 0, 256, 256); }), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  circ.rotation.x = -Math.PI / 2; circ.position.set(cen[0], 0.01, cen[2]); circ.layers.set(NOINK); g.add(circ);
  const chave = new THREE.SpotLight("#fff0dc", 50, 30, 0.45, 0.5, 1.4); chave.position.set(cen[0] - 4, 9, cen[2] + 6); chave.target.position.set(cen[0], 0.5, cen[2]); chave.castShadow = true;
  chave.shadow.mapSize.set(2048, 2048); chave.shadow.bias = -0.0004;
  const rec = new THREE.SpotLight(o.corRecorte ?? "#7fb6ff", 80, 30, 0.5, 0.6, 1.4); rec.position.set(cen[0] + 3, 6, cen[2] - 7); rec.target.position.set(cen[0], 1, cen[2]);
  // o halo no fundo, atrás de quem está no centro: a luz de fundo dos estúdios
  const halo = new THREE.SpotLight(o.corRecorte ?? "#7fb6ff", 45, 30, 0.42, 0.9, 1.2); halo.position.set(cen[0], 0.25, cen[2] - 2.2); halo.target.position.set(cen[0], 2.2, cen[2] - R - 3);
  g.add(chave, chave.target, rec, rec.target, halo, halo.target);
  return g;
};


// ---------------- os cômodos (2026-11-21): escritório, quarto, café, sala de aula ----------------
// Todos seguem o mesmo jeito: a sala aberta para a câmera (que fica em +z), a parede do fundo em z = -fundo/2, as
// paredes dos lados, o teto com as luzes, o piso com textura, as janelas com a paisagem da hora do dia e os móveis
// em volta das áreas `livres` (onde os personagens ficam). Os personagens ficam perto da origem, de frente para +z.
export type Hora = "dia" | "tarde" | "noite";
type Livre = { p: V3; r: number };
const livreEm = (livres: Livre[], x: number, z: number, folga = 0.4) => livres.some((l) => Math.hypot(x - l.p[0], z - l.p[2]) < l.r + folga);

/** piso de tábuas de madeira (as emendas, os veios e o brilho do verniz) */
export const pisoMadeira = (largura: number, fundo: number, cor = "#9a6a42", tabua = 0.18) => {
  const R = rng(23);
  const map = tex(1024, 1024, (g) => {
    const n = 8, h = 1024 / n;
    for (let i = 0; i < n; i++) {
      let x = -R() * 600;
      while (x < 1024) {
        const w = 380 + R() * 420, v = 0.85 + R() * 0.3;
        const c = new THREE.Color(cor).multiplyScalar(v);
        g.fillStyle = `#${c.getHexString()}`; g.fillRect(x, i * h, w, h);
        for (let k = 0; k < 10; k++) { g.strokeStyle = `rgba(40,20,5,${0.05 + R() * 0.06})`; g.lineWidth = 1 + R() * 2; g.beginPath(); const y = i * h + R() * h; g.moveTo(x, y); g.bezierCurveTo(x + w * 0.3, y + (R() - 0.5) * 10, x + w * 0.7, y + (R() - 0.5) * 10, x + w, y + (R() - 0.5) * 6); g.stroke(); }
        g.fillStyle = "rgba(30,15,5,0.55)"; g.fillRect(x, i * h, 3, h);
        x += w;
      }
      g.fillStyle = "rgba(30,15,5,0.6)"; g.fillRect(0, i * h, 1024, 3);
    }
  });
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(largura / (tabua * 8 * 3.4), fundo / (tabua * 8));
  map.rotation = Math.PI / 2;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(largura, fundo), new THREE.MeshStandardMaterial({ map, roughness: 0.55 }));
  m.rotation.x = -Math.PI / 2; m.receiveShadow = true;
  return m;
};

/** a paisagem atrás da janela, na hora do dia: o céu em degradê, os prédios recortados e, à tarde e à noite, as
 *  janelas acesas. Acende sozinha (é a luz que entra), sem contorno. */
export const paisagem = (largura: number, altura: number, hora: Hora, semente = 3) => {
  const R = rng(semente);
  const ceu: Record<Hora, [string, string, string]> = { dia: ["#5d9be0", "#a9cdf2", "#e6f0f7"], tarde: ["#4a6fb0", "#f0a868", "#ffd7a0"], noite: ["#070b1c", "#141f45", "#2c2850"] };
  const predio: Record<Hora, string> = { dia: "#9fb3c8", tarde: "#5a4a5e", noite: "#141a30" };
  const map = tex(512, 512, (g) => {
    const gr = g.createLinearGradient(0, 0, 0, 512); const c = ceu[hora];
    gr.addColorStop(0, c[0]); gr.addColorStop(0.6, c[1]); gr.addColorStop(1, c[2]); g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
    if (hora === "noite") for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(255,255,255,${0.4 + R() * 0.5})`; g.fillRect(R() * 512, R() * 220, 2, 2); }
    for (const [camada, esc] of [[0, 0.7], [1, 1]] as [number, number][]) {
      let x = -20;
      while (x < 530) {
        const w = 40 + R() * 70, h = (120 + R() * 220) * esc;
        g.fillStyle = camada ? predio[hora] : new THREE.Color(predio[hora]).lerp(new THREE.Color(ceu[hora][2]), 0.45).getStyle();
        g.fillRect(x, 512 - h, w, h);
        if (camada) for (let yy = 512 - h + 10; yy < 500; yy += 16) for (let xx = x + 6; xx < x + w - 8; xx += 12) {
          const acesa = hora === "dia" ? R() < 0.15 : R() < (hora === "noite" ? 0.55 : 0.3);
          g.fillStyle = acesa ? (hora === "dia" ? "rgba(220,235,250,0.7)" : `rgba(255,${200 + R() * 40},120,0.95)`) : "rgba(0,0,0,0.18)";
          g.fillRect(xx, yy, 6, 8);
        }
        x += w + R() * 8;
      }
    }
    // o reflexo no vidro
    const rf = g.createLinearGradient(0, 0, 512, 512); rf.addColorStop(0.3, "rgba(255,255,255,0)"); rf.addColorStop(0.45, "rgba(255,255,255,0.12)"); rf.addColorStop(0.55, "rgba(255,255,255,0)");
    g.fillStyle = rf; g.fillRect(0, 0, 512, 512);
  });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(largura, altura), new THREE.MeshBasicMaterial({ map, toneMapped: true }));
  m.layers.set(NOINK);
  return m;
};

/** um cartaz ou quadro de parede: o desenho do canvas numa placa fina com moldura */
export const cartaz = (largura: number, altura: number, desenho: (g: CanvasRenderingContext2D, W: number, H: number) => void, moldura = "#2a2a2e") => {
  const g = new THREE.Group();
  const W = 512, H = Math.round(512 * altura / largura);
  const map = tex(W, H, (c) => desenho(c, W, H));
  const fr = new THREE.Mesh(new THREE.BoxGeometry(largura + 0.04, altura + 0.04, 0.025), new THREE.MeshStandardMaterial({ color: moldura, roughness: 0.5 }));
  const p = new THREE.Mesh(new THREE.PlaneGeometry(largura, altura), new THREE.MeshStandardMaterial({ map, roughness: 0.7 }));
  p.position.z = 0.014; p.layers.set(NOINK);
  fr.castShadow = true; g.add(fr, p);
  return g;
};

/** a sala: piso, as três paredes (fundo e lados) com rodapé, o teto com as luzes, e as janelas com a paisagem */
const sala = (o: { largura: number; fundo: number; altura: number; piso: THREE.Mesh; parede: string; teto?: string; hora: Hora;
  janelas?: { parede: "fundo" | "esquerda" | "direita"; pos: number }[]; kit: Kit; luzesTeto?: V3[]; corLuz?: string; forcaLuz?: number }) => {
  const g = new THREE.Group();
  const { largura: L, fundo: F, altura: A } = o;
  o.piso.position.set(0, 0, F / 2 - F / 2); g.add(o.piso);
  const R = rng(41);
  const tinta = tex(512, 512, (c) => { c.fillStyle = o.parede; c.fillRect(0, 0, 512, 512); for (let i = 0; i < 5000; i++) { c.fillStyle = `rgba(${R() > 0.5 ? "255,255,255" : "0,0,0"},${0.015 + R() * 0.02})`; c.fillRect(R() * 512, R() * 512, 3, 3); } });
  tinta.wrapS = tinta.wrapT = THREE.RepeatWrapping; tinta.repeat.set(3, 2);
  const matP = new THREE.MeshStandardMaterial({ map: tinta, roughness: 0.9 });
  const zFundo = -F / 2;
  const paredes: [V3, number, number][] = [[[0, A / 2, zFundo], 0, L], [[-L / 2, A / 2, 0], Math.PI / 2, F], [[L / 2, A / 2, 0], -Math.PI / 2, F]];
  const rod = new THREE.MeshStandardMaterial({ color: "#efe9df", roughness: 0.6 });
  for (const [p, ry, w] of paredes) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, A), matP); m.position.set(...p); m.rotation.y = ry; m.receiveShadow = true; m.layers.set(NOINK); g.add(m);
    const r = new THREE.Mesh(new THREE.BoxGeometry(w, 0.1, 0.02), rod); r.position.set(p[0], 0.05, p[2]); r.rotation.y = ry; r.translateZ(0.01); g.add(r);
  }
  const teto = new THREE.Mesh(new THREE.PlaneGeometry(L, F), new THREE.MeshStandardMaterial({ color: o.teto ?? "#e8e4dc", roughness: 0.95 }));
  teto.rotation.x = Math.PI / 2; teto.position.set(0, A, 0); teto.layers.set(NOINK); g.add(teto);
  // as janelas: o batente do kit e a paisagem logo atrás, encostada na parede
  for (const j of o.janelas ?? []) {
    const jan = o.kit.janela ? peca(o.kit, "janela") : new THREE.Group();
    const pais = paisagem(1.42, 1.42, o.hora, 3 + Math.round(j.pos * 10));
    if (j.parede === "fundo") { jan.position.set(j.pos, 0.75, zFundo + 0.07); pais.position.set(j.pos, 1.5, zFundo + 0.012); }
    else { const sx = j.parede === "esquerda" ? -1 : 1; jan.position.set(sx * (L / 2 - 0.07), 0.75, j.pos); jan.rotation.y = -sx * Math.PI / 2; pais.position.set(sx * (L / 2 - 0.012), 1.5, j.pos); pais.rotation.y = -sx * Math.PI / 2; }
    g.add(jan, pais);
  }
  // as luzes do teto: a luminária (um disco aceso) e a luz de verdade
  for (const p of o.luzesTeto ?? []) {
    const d = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.03, 32), new THREE.MeshStandardMaterial({ color: "#fff6e8", emissive: new THREE.Color(o.corLuz ?? "#fff1dc"), emissiveIntensity: 2.2 }));
    d.position.set(p[0], A - 0.02, p[2]); d.layers.set(NOINK); g.add(d);
    const l = new THREE.PointLight(o.corLuz ?? "#fff1dc", o.forcaLuz ?? 9, 9, 1.4); l.position.set(p[0], A - 0.4, p[2]); g.add(l);
  }
  return g;
};
const por = (g: THREE.Group, kit: Kit, nome: string, p: V3, ry = 0, livres: Livre[] = [], esc = 1) => {
  if (!kit[nome] || livreEm(livres, p[0], p[2])) return null;
  const o = peca(kit, nome, esc !== 1 ? { escala: esc } : {}); o.position.set(...p); o.rotation.y = ry; g.add(o); return o;
};

/** a tela do computador com o Claude Code (o terminal, as linhas de código e o cursor) */
export const telaCodigo = (titulo = "> Claude Code") => (g: CanvasRenderingContext2D, W: number, H: number) => {
  g.fillStyle = "#14161c"; g.fillRect(0, 0, W, H);
  g.fillStyle = "#d97757"; g.font = `600 ${H * 0.07}px "JetBrains Mono", monospace`; g.textBaseline = "top"; g.fillText(titulo, W * 0.05, H * 0.06);
  const R = rng(5), cores = ["#c792ea", "#82aaff", "#c3e88d", "#f2f2f2", "#ffcb6b"];
  for (let i = 0; i < 9; i++) { let x = W * 0.05 + (i % 3) * W * 0.04; const y = H * (0.2 + i * 0.085); for (let k = 0; k < 3; k++) { const w = W * (0.08 + R() * 0.2); g.fillStyle = cores[Math.floor(R() * cores.length)]; g.fillRect(x, y, w, H * 0.035); x += w + W * 0.02; } }
  g.fillStyle = "#f2f2f2"; g.fillRect(W * 0.05, H * 0.93, W * 0.02, H * 0.045);
};
/** a tela com um gráfico subindo (o escritório) */
export const telaGrafico = (g: CanvasRenderingContext2D, W: number, H: number) => {
  g.fillStyle = "#f4f6fa"; g.fillRect(0, 0, W, H);
  g.fillStyle = "#dfe5ee"; g.fillRect(0, 0, W, H * 0.12);
  const R = rng(9);
  for (let i = 0; i < 7; i++) { const h = H * (0.15 + i * 0.08 + R() * 0.05); g.fillStyle = i === 6 ? "#d97757" : "#4f86c6"; g.fillRect(W * (0.08 + i * 0.12), H * 0.9 - h, W * 0.08, h); }
  g.strokeStyle = "#2a2430"; g.lineWidth = H * 0.008; g.beginPath(); g.moveTo(W * 0.06, H * 0.9); g.lineTo(W * 0.94, H * 0.9); g.stroke();
};

/**
 * O escritório: piso de porcelanato claro, paredes claras, janelas grandes no fundo com a cidade (dia ou tarde), o
 * quadro branco entre elas, mesas com monitor (o Claude Code e um gráfico) e notebook, cadeiras, a estante de
 * livros, plantas, luminárias no teto e um quadro de parede. Use com LOOKS.escritorio.
 */
export const escritorio = (kit: Kit, o: { livres?: Livre[]; hora?: "dia" | "tarde"; parede?: string; quadro?: (g: CanvasRenderingContext2D, W: number, H: number) => void } = {}) => {
  const hora = o.hora ?? "dia", livres = o.livres ?? [{ p: [0, 0, 0], r: 1.6 }];
  const L = 9, F = 7.5, A = 3.0;
  const g = sala({ kit, largura: L, fundo: F, altura: A, hora, parede: o.parede ?? "#d6d9d4", piso: pisoTextura(L, F, 0.6, "#b4b0a8"),
    janelas: [{ parede: "fundo", pos: -2.6 }, { parede: "fundo", pos: 2.6 }, { parede: "esquerda", pos: -1.2 }],
    luzesTeto: [[-2, 0, -1.5], [2, 0, -1.5], [0, 0, 1.2]], forcaLuz: hora === "dia" ? 7 : 9 });
  const z = -F / 2;
  const qb = por(g, kit, "quadro_branco", [0, 1.02, z + 0.06], 0, []);
  if (qb) escrever(qb, "quadro_face", o.quadro ?? ((c, W, H) => {
    c.fillStyle = "#fbfbf8"; c.fillRect(0, 0, W, H);
    c.strokeStyle = "#2f5d8a"; c.lineWidth = H * 0.012; c.font = `700 ${H * 0.1}px "Caveat", "Inter", sans-serif`; c.fillStyle = "#2f5d8a"; c.textBaseline = "top";
    c.fillText("PLANO DO TRIMESTRE", W * 0.06, H * 0.07);
    [["1. automatizar o atendimento", "#2f5d8a"], ["2. lançar o curso", "#c94a3c"], ["3. dobrar os clientes", "#3f7d5a"]].forEach(([t, cor], k) => { c.fillStyle = cor; c.font = `600 ${H * 0.075}px "Caveat", "Inter", sans-serif`; c.fillText(t, W * 0.08, H * (0.3 + k * 0.15)); });
    c.strokeStyle = "#c94a3c"; c.beginPath(); c.moveTo(W * 0.62, H * 0.85); c.lineTo(W * 0.72, H * 0.7); c.lineTo(W * 0.8, H * 0.76); c.lineTo(W * 0.92, H * 0.5); c.stroke();
  }));
  // o lambri de madeira na parte de baixo da parede do fundo (o acabamento que tira a cara de sala vazia)
  const lam = pisoMadeira(L, 1.05, "#7a5236", 0.12); lam.rotation.set(0, 0, 0); lam.position.set(0, 0.525, z + 0.012); lam.layers.set(NOINK); g.add(lam);
  // as mesas: duas no fundo, de frente para a câmera (os monitores acesos aparecem atrás dos personagens), e as dos lados
  for (const [x, zz, ry, tela] of [[-1.9, -2.35, 0, 1], [1.9, -2.35, 0, 0], [-3.2, -0.2, Math.PI / 2, 0], [3.2, -0.2, -Math.PI / 2, 1]] as [number, number, number, number][]) {
    if (livreEm(livres, x, zz, 0.6)) continue;
    const m = por(g, kit, "mesa_escritorio", [x, 0, zz], ry); if (!m) continue;
    const pc = peca(kit, "computador"); pc.position.set(0, 0.755, 0.12); m.add(pc);
    escrever(pc, "computador_tela", tela ? telaCodigo() : telaGrafico);
    if (kit.luminaria_mesa) { const lm = peca(kit, "luminaria_mesa"); lm.position.set(-0.55, 0.755, 0.1); lm.rotation.y = 0.4; m.add(lm); }
    if (kit.notebook && tela) { const nb = peca(kit, "notebook"); nb.position.set(0.42, 0.755, -0.05); nb.rotation.y = -0.3; m.add(nb); escrever(nb, "notebook_tela", telaCodigo("~/projeto")); }
    const cd = peca(kit, "cadeira_escritorio"); cd.position.set(0.1, 0, 0.75); cd.rotation.y = 0.25; m.add(cd);
  }
  por(g, kit, "estante_livros", [3.75, 0, z + 0.2], 0, livres);
  for (const p of [[-4.1, 0, z + 0.45], [4.1, 0, 1.6], [-1.3, 0, z + 0.4], [1.3, 0, z + 0.4]] as V3[]) por(g, kit, "vaso_planta", p, 0, livres, 1.25);
  // o quadro de parede (uma pintura abstrata) na parede da direita
  const art = cartaz(1.0, 0.7, (c, W, H) => { c.fillStyle = "#f0e9dc"; c.fillRect(0, 0, W, H); const cs = ["#d97757", "#2f5d8a", "#f0c25a", "#3f7d5a"]; cs.forEach((cor, k) => { c.fillStyle = cor; c.beginPath(); c.arc(W * (0.25 + k * 0.17), H * (0.5 + (k % 2 ? -0.12 : 0.12)), H * (0.22 - k * 0.03), 0, 7); c.fill(); }); }, "#d8cfc0");
  art.position.set(L / 2 - 0.02, 1.7, 0.2); art.rotation.y = -Math.PI / 2; g.add(art);
  return g;
};

/**
 * O quarto de quem trabalha com IA, à noite: piso de madeira, parede escura, a mesa com o monitor aceso (o Claude
 * Code), a cadeira gamer, a cama ao fundo, a prateleira com livros e o bonequinho do Claude, o pôster, a janela com
 * a cidade à noite e a fita de LED colorida que acende o fundo. Use com LOOKS.quarto. `led`: a cor da fita.
 */
export const quarto = (kit: Kit, o: { livres?: Livre[]; led?: string; parede?: string; poster?: (g: CanvasRenderingContext2D, W: number, H: number) => void } = {}) => {
  const livres = o.livres ?? [{ p: [0, 0, 0], r: 1.6 }], led = o.led ?? "#8a5cff";
  const L = 7.5, F = 6.5, A = 2.8, z = -F / 2;
  const g = sala({ kit, largura: L, fundo: F, altura: A, hora: "noite", parede: o.parede ?? "#3a3f52", teto: "#2a2d38", piso: pisoMadeira(L, F, "#8a5a38"),
    janelas: [{ parede: "fundo", pos: 2.3 }], luzesTeto: [], forcaLuz: 0 });
  // a fita de LED: no alto da parede do fundo e da esquerda, acesa, com luz de verdade
  const fita = new THREE.MeshStandardMaterial({ color: led, emissive: new THREE.Color(led), emissiveIntensity: 3.5 });
  for (const [p, ry, w] of [[[0, A - 0.06, z + 0.03], 0, L], [[-L / 2 + 0.03, A - 0.06, 0], Math.PI / 2, F]] as [V3, number, number][]) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.03, 0.02), fita); m.position.set(...p); m.rotation.y = ry; m.layers.set(NOINK); g.add(m);
  }
  for (const x of [-2.5, 0, 2.5]) { const l = new THREE.PointLight(led, 4, 6, 1.4); l.position.set(x, A - 0.3, z + 0.4); g.add(l); }
  const lL = new THREE.PointLight(led, 3, 6, 1.4); lL.position.set(-L / 2 + 0.4, A - 0.3, -0.5); g.add(lL);
  // a cama encostada no fundo, à direita
  por(g, kit, "cama", [1.6, 0, z + 1.12], 0, livres);
  // a mesa na parede da esquerda, com o monitor aceso e a cadeira gamer
  const m = livreEm(livres, -2.9, -1.4, 0.6) ? null : por(g, kit, "mesa_escritorio", [-2.95, 0, -1.4], Math.PI / 2);
  if (m) {
    const pc = peca(kit, "computador"); pc.position.set(0, 0.755, 0.12); m.add(pc); escrever(pc, "computador_tela", telaCodigo());
    const tela = new THREE.PointLight("#a8c8ff", 2.5, 3, 1.5); tela.position.set(0, 1.1, -0.3); m.add(tela);
    const cg = peca(kit, "cadeira_gamer"); cg.position.set(0.15, 0, -0.8); cg.rotation.y = Math.PI + 0.35; m.add(cg);
    if (kit.luminaria_mesa) { const lm = peca(kit, "luminaria_mesa"); lm.position.set(-0.55, 0.755, 0.1); lm.rotation.y = 0.4; m.add(lm); }
  }
  const pr = por(g, kit, "prateleira", [-L / 2 + 0.12, 0.1, -1.4], Math.PI / 2, []); void pr;
  const pr2 = por(g, kit, "prateleira", [-L / 2 + 0.12, 0.6, -1.4], Math.PI / 2, []); void pr2;
  // o pôster no fundo, à esquerda
  const pst = cartaz(0.8, 1.1, o.poster ?? ((c, W, H) => {
    const gr = c.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, "#1a1033"); gr.addColorStop(1, "#d97757"); c.fillStyle = gr; c.fillRect(0, 0, W, H);
    c.fillStyle = "#f4efe6"; c.font = `900 ${H * 0.09}px "Inter", sans-serif`; c.textAlign = "center"; c.fillText("BUILD", W / 2, H * 0.2); c.fillText("WITH AI", W / 2, H * 0.3);
    c.fillStyle = "#d97757"; c.fillRect(W * 0.3, H * 0.5, W * 0.4, W * 0.32); c.fillStyle = "#141210"; c.fillRect(W * 0.4, H * 0.56, W * 0.05, W * 0.1); c.fillRect(W * 0.55, H * 0.56, W * 0.05, W * 0.1);
  }), "#141416");
  pst.position.set(-1.2, 1.55, z + 0.02); g.add(pst);
  por(g, kit, "vaso_planta", [3.2, 0, z + 0.4], 0, livres, 1.2);
  return g;
};

/**
 * O café de tarde: piso de madeira escura, parede de tijolinho claro, o balcão de mármore com a máquina de espresso
 * e as xícaras, o cardápio de giz atrás, as luminárias pendentes quentes, mesinhas com cadeiras e xícaras, banquetas,
 * plantas e as janelas da esquerda com a luz da tarde. Use com LOOKS.cafe. `cardapio`: o desenho da lousa.
 */
export const cafe = (kit: Kit, o: { livres?: Livre[]; hora?: "dia" | "tarde"; parede?: string; cardapio?: (g: CanvasRenderingContext2D, W: number, H: number) => void } = {}) => {
  const livres = o.livres ?? [{ p: [0, 0, 0], r: 1.6 }], hora = o.hora ?? "tarde";
  const L = 9, F = 7.5, A = 3.1, z = -F / 2;
  const g = sala({ kit, largura: L, fundo: F, altura: A, hora, parede: o.parede ?? "#d8c3a8", teto: "#3a2a20", piso: pisoMadeira(L, F, "#6a4428", 0.16),
    janelas: [{ parede: "esquerda", pos: -1.8 }, { parede: "esquerda", pos: 0.6 }], luzesTeto: [], forcaLuz: 0 });
  // o tijolinho na parede do fundo
  const tij = tex(512, 512, (c) => { c.fillStyle = "#c98f6a"; c.fillRect(0, 0, 512, 512); const R = rng(4); for (let y = 0; y < 512; y += 32) for (let x = (y / 32) % 2 ? -32 : 0; x < 512; x += 64) { const v = 0.88 + R() * 0.2; c.fillStyle = `rgb(${200 * v},${140 * v},${105 * v})`; c.fillRect(x + 2, y + 2, 60, 28); } });
  tij.wrapS = tij.wrapT = THREE.RepeatWrapping; tij.repeat.set(L / 2, A / 2);
  const parede = new THREE.Mesh(new THREE.PlaneGeometry(L, A), new THREE.MeshStandardMaterial({ map: tij, roughness: 0.9 }));
  parede.position.set(0, A / 2, z + 0.01); parede.receiveShadow = true; parede.layers.set(NOINK); g.add(parede);
  const balc = por(g, kit, "balcao", [0.6, 0, z + 1.0], 0, []);
  if (balc) {
    const mq = peca(kit, "maquina_cafe"); mq.position.set(0.1, 1.05, 0.08); balc.add(mq);
    for (const x of [-0.25, 0.55]) { const x2 = peca(kit, "xicara"); x2.position.set(x, 1.05, -0.2); balc.add(x2); }
  }
  for (const x of [-0.5, 0.2, 0.9]) por(g, kit, "banqueta", [x + 0.6, 0, z + 1.65], 0, livres);
  const cd = por(g, kit, "lousa_cardapio", [0.6, 1.2, z + 0.03], 0, []);
  if (cd) escrever(cd, "lousa_cardapio_face", o.cardapio ?? ((c, W, H) => {
    c.fillStyle = "#2c4a3a"; c.fillRect(0, 0, W, H);
    c.fillStyle = "#f4efe6"; c.textAlign = "center"; c.font = `700 ${H * 0.1}px "Caveat", "Inter", sans-serif`; c.fillText("CARDÁPIO", W / 2, H * 0.14);
    c.textAlign = "left"; c.font = `600 ${H * 0.065}px "Caveat", "Inter", sans-serif`;
    [["espresso", "6"], ["cappuccino", "9"], ["latte", "10"], ["pão de queijo", "7"], ["bolo do dia", "12"]].forEach(([t, p], k) => { c.fillStyle = "#f4efe6"; c.fillText(t, W * 0.1, H * (0.32 + k * 0.13)); c.fillStyle = "#f0c25a"; c.textAlign = "right"; c.fillText(p, W * 0.9, H * (0.32 + k * 0.13)); c.textAlign = "left"; });
  }));
  // as luminárias pendentes quentes sobre o balcão e as mesas
  for (const p of [[-0.4, 0, z + 1.0], [1.6, 0, z + 1.0], [-2.9, 0, 0.2], [2.9, 0, 0.2]] as V3[]) {
    if (kit.luminaria_pendente) { const lp = peca(kit, "luminaria_pendente"); lp.position.set(p[0], A - 1.75, p[2]); g.add(lp); }
    const l = new THREE.PointLight("#ffbf7a", 6, 6, 1.4); l.position.set(p[0], A - 1.9, p[2]); g.add(l);
  }
  // as mesinhas com cadeiras e xícaras
  for (const [x, zz] of [[-2.9, 0.2], [2.9, 0.2], [-2.9, 2.4], [2.9, 2.4], [-3.0, -2.0]] as [number, number][]) {
    if (livreEm(livres, x, zz, 0.8)) continue;
    const ms = por(g, kit, "mesinha", [x, 0, zz]); if (!ms) continue;
    const xc = peca(kit, "xicara"); xc.position.set(0.1, 0.75, 0.05); ms.add(xc);
    for (const a of [0.3, Math.PI + 0.3]) { const c2 = peca(kit, "cadeira_cafe"); c2.position.set(Math.sin(a) * 0.55, 0, Math.cos(a) * 0.55); c2.rotation.y = a + Math.PI; ms.add(c2); }
  }
  for (const p of [[-4.1, 0, z + 0.45], [4.1, 0, z + 0.45], [4.1, 0, 1.4]] as V3[]) por(g, kit, "vaso_planta", p, 0, livres, 1.3);
  const pr = por(g, kit, "prateleira", [3.0, 0.35, z + 0.12], 0, []); void pr;
  return g;
};

/**
 * A sala de aula de dia: piso vinílico claro, paredes de duas cores, a lousa verde (ou o quadro branco) no fundo
 * com o que você escrever, a mesa do professor, as carteiras em fileiras nos lados, as janelas da esquerda com a luz
 * do dia, cartazes na parede da direita e o relógio. Use com LOOKS.sala. `quadro`: "lousa" ou "branco"; `texto`: o
 * desenho do quadro (o padrão é uma aula de IA).
 */
export const salaDeAula = (kit: Kit, o: { livres?: Livre[]; quadro?: "lousa" | "branco"; texto?: (g: CanvasRenderingContext2D, W: number, H: number) => void } = {}) => {
  const livres = o.livres ?? [{ p: [0, 0, 0], r: 1.6 }];
  const L = 9.5, F = 8, A = 3.1, z = -F / 2;
  const g = sala({ kit, largura: L, fundo: F, altura: A, hora: "dia", parede: "#efe6d2", piso: pisoMadeira(L, F, "#b98f62", 0.14),
    janelas: [{ parede: "esquerda", pos: -2.2 }, { parede: "esquerda", pos: 0.0 }, { parede: "esquerda", pos: 2.2 }],
    luzesTeto: [[-2.2, 0, -2], [2.2, 0, -2], [-2.2, 0, 1.5], [2.2, 0, 1.5]], forcaLuz: 6 });
  // a barra de baixo da parede, de outra cor (sala de escola)
  const barra = new THREE.MeshStandardMaterial({ color: "#7fa59a", roughness: 0.85 });
  for (const [p, ry, w] of [[[0, 0.55, z + 0.006], 0, L], [[L / 2 - 0.006, 0.55, 0], -Math.PI / 2, F]] as [V3, number, number][]) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, 1.1), barra); m.position.set(...p); m.rotation.y = ry; m.layers.set(NOINK); g.add(m);
  }
  const branco = o.quadro === "branco";
  const q = branco ? por(g, kit, "quadro_branco", [0, 1.0, z + 0.06], 0, []) : por(g, kit, "lousa", [0, 0.9, z + 0.06], 0, []);
  if (q) escrever(q, branco ? "quadro_face" : "lousa_face", o.texto ?? ((c, W, H) => {
    c.fillStyle = branco ? "#fbfbf8" : "#2c4a3a"; c.fillRect(0, 0, W, H);
    const giz = branco ? "#2f5d8a" : "#f4efe6";
    c.fillStyle = giz; c.font = `700 ${H * 0.11}px "Caveat", "Inter", sans-serif`; c.textBaseline = "top"; c.fillText("Aula 3: o que é um agente de IA", W * 0.05, H * 0.08);
    c.font = `600 ${H * 0.08}px "Caveat", "Inter", sans-serif`;
    ["ele lê o pedido", "planeja os passos", "usa as ferramentas", "confere o resultado"].forEach((t, k) => c.fillText(`${k + 1}. ${t}`, W * 0.07, H * (0.32 + k * 0.14)));
    c.strokeStyle = giz; c.lineWidth = H * 0.01; c.beginPath(); c.arc(W * 0.78, H * 0.6, H * 0.2, 0, 7); c.stroke();
    c.fillText("IA", W * 0.745, H * 0.55);
  }));
  // a mesa do professor
  const mp = por(g, kit, "mesa_escritorio", [2.75, 0, z + 1.15], -0.2, livres);
  if (mp && kit.notebook) { const nb = peca(kit, "notebook"); nb.position.set(-0.2, 0.755, 0); mp.add(nb); escrever(nb, "notebook_tela", telaCodigo()); }
  // as carteiras nos lados, em fileiras (o meio fica livre para os personagens)
  for (const x of [-3.6, -2.5, 2.5, 3.6]) for (const zz of [-1.6, -0.2, 1.2, 2.6]) por(g, kit, "carteira", [x, 0, zz], Math.PI, livres);
  // os cartazes da parede da direita e o relógio
  const cart = [
    (c: CanvasRenderingContext2D, W: number, H: number) => { c.fillStyle = "#f0c25a"; c.fillRect(0, 0, W, H); c.fillStyle = "#2a2430"; c.font = `900 ${H * 0.16}px Inter`; c.textAlign = "center"; c.fillText("A B C", W / 2, H * 0.4); c.fillText("D E F", W / 2, H * 0.72); },
    (c: CanvasRenderingContext2D, W: number, H: number) => { c.fillStyle = "#e8f0f7"; c.fillRect(0, 0, W, H); c.fillStyle = "#4f86c6"; c.beginPath(); c.ellipse(W * 0.35, H * 0.5, W * 0.25, H * 0.3, 0.3, 0, 7); c.fill(); c.fillStyle = "#5aa469"; c.beginPath(); c.ellipse(W * 0.7, H * 0.45, W * 0.18, H * 0.25, -0.4, 0, 7); c.fill(); },
    (c: CanvasRenderingContext2D, W: number, H: number) => { c.fillStyle = "#f4efe6"; c.fillRect(0, 0, W, H); c.fillStyle = "#c94a3c"; c.font = `900 ${H * 0.2}px Inter`; c.textAlign = "center"; c.fillText("1+1", W / 2, H * 0.45); c.fillStyle = "#2f5d8a"; c.fillText("= 2", W / 2, H * 0.75); },
  ];
  cart.forEach((d, k) => { const p = cartaz(0.7, 0.9, d, "#f4efe6"); p.position.set(L / 2 - 0.02, 1.75, -2.2 + k * 1.6); p.rotation.y = -Math.PI / 2; g.add(p); });
  const rel = cartaz(0.4, 0.4, (c, W, H) => { c.fillStyle = "#f4efe6"; c.beginPath(); c.arc(W / 2, H / 2, W * 0.48, 0, 7); c.fill(); c.strokeStyle = "#2a2430"; c.lineWidth = W * 0.04; c.beginPath(); c.moveTo(W / 2, H / 2); c.lineTo(W / 2, H * 0.2); c.moveTo(W / 2, H / 2); c.lineTo(W * 0.72, H / 2); c.stroke(); }, "#2a2430");
  rel.position.set(2.3, 2.5, z + 0.03); g.add(rel);
  por(g, kit, "estante_livros", [-3.9, 0, z + 0.2], 0, livres);
  por(g, kit, "vaso_planta", [-4.5, 0, z + 1.0], 0, livres, 1.2);
  // o mural de recados na parede do fundo, ao lado da lousa
  const mural = cartaz(1.1, 0.8, (c, W, H) => { c.fillStyle = "#c79a5c"; c.fillRect(0, 0, W, H); const R2 = rng(12); const cs = ["#f0c25a", "#e8f0f7", "#f4b6c2", "#bfe3b4"]; for (let k = 0; k < 7; k++) { c.save(); c.translate(W * (0.15 + (k % 4) * 0.23), H * (0.28 + Math.floor(k / 4) * 0.42)); c.rotate((R2() - 0.5) * 0.3); c.fillStyle = cs[k % 4]; c.fillRect(-W * 0.09, -H * 0.13, W * 0.18, H * 0.26); c.fillStyle = "#c94a3c"; c.beginPath(); c.arc(0, -H * 0.11, W * 0.012, 0, 7); c.fill(); c.restore(); } }, "#7a5032");
  mural.position.set(-2.9, 1.75, z + 0.03); g.add(mural);
  return g;
};


// ---------------- a oficina mecânica (2026-12-15) ----------------
/** a chuva na rua: riscos finos que caem, só do quadro (sem estado, o render em paralelo dá o mesmo resultado) */
const chuva = (x0: number, x1: number, z0: number, z1: number, altura: number, n: number) => {
  const R = rng(61), geo = new THREE.BufferGeometry(), pos = new Float32Array(n * 6);
  const g = Array.from({ length: n }, () => ({ x: x0 + R() * (x1 - x0), z: z0 + R() * (z1 - z0), y: R() * altura, v: 0.3 + R() * 0.12, c: 0.16 + R() * 0.16 }));
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const malha = new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ color: "#a9c6ff", transparent: true, opacity: 0.34, depthWrite: false, fog: false }));
  malha.frustumCulled = false; malha.layers.set(NOINK);
  const posar = (f: number) => {
    g.forEach((q, i) => { const y = altura - ((q.y + q.v * f) % altura); pos.set([q.x, y, q.z, q.x + 0.02, y + q.c, q.z], i * 6); });
    geo.attributes.position.needsUpdate = true;
  };
  posar(0);
  return { malha, posar };
};

/**
 * A oficina mecânica à noite: parede de bloco pintada em duas cores, piso de cimento com manchas de óleo, a bancada com
 * o painel de ferramentas no centro, o carro de capô aberto à esquerda e, à direita, o portão de enrolar meio aberto
 * para a rua azul e molhada, com chuva. Duas luminárias quentes penduradas. Use com LOOKS.oficina e `aoRaio: 0.6`.
 * Nada do cenário faz sombra do sol (só a mancha de contato no chão): num lugar fechado, a sombra de peça alta
 * passava pelos personagens a cada troca de plano.
 *  - `tela`: o desenho do monitor da bancada (o padrão é o Claude Code).
 * Devolve { grupo, posar(f), monitor }: chame posar(f) a cada quadro (a chuva e a poeira).
 */
export const oficina = (kit: Kit, o: { tela?: (g: CanvasRenderingContext2D, W: number, H: number) => void } = {}) => {
  const g = new THREE.Group(), R = rng(88);
  const X = 6, Z = -3.2, Zf = 8, A = 3.9; // meia largura, a parede do fundo, a frente aberta e o pé-direito
  const vao = { x: 4.4, l: 3.2, a: 2.75 };
  // o piso: cimento com manchas de óleo
  const piso = pisoTextura(2 * X + 1.5, Zf - Z, 1.5, "#6b655d"); piso.position.set(0, 0, (Zf + Z) / 2); g.add(piso);
  const oleo = tex(256, 256, (c) => { for (let i = 0; i < 14; i++) { const a = R() * 6.3, r = R() * 60, s = 18 + R() * 44, x = 128 + Math.cos(a) * r, y = 128 + Math.sin(a) * r; const gr = c.createRadialGradient(x, y, 2, x, y, s); gr.addColorStop(0, "rgba(14,11,9,0.6)"); gr.addColorStop(1, "rgba(14,11,9,0)"); c.fillStyle = gr; c.fillRect(0, 0, 256, 256); } });
  for (const [x, z, s, r] of [[-3.4, -0.4, 1.9, 0.4], [1.9, -1.5, 1.3, 2], [-1.6, 2.2, 1.4, 1], [2.9, 1.4, 1.1, 3]]) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(s, s), new THREE.MeshStandardMaterial({ map: oleo, transparent: true, depthWrite: false, roughness: 0.35 }));
    m.rotation.set(-Math.PI / 2, 0, r); m.position.set(x, 0.006, z); m.receiveShadow = true; m.layers.set(NOINK); g.add(m);
  }
  // a parede de bloco em duas cores, com a faixa; a textura cobre 2,4 m de largura por toda a altura
  const mapaParede = (largura: number, desloca = 0) => {
    const r2 = rng(19);
    const t = tex(1024, 1664, (c) => {
      const W = 1024, H = 1664, div = H * (1 - 1.25 / A);
      c.fillStyle = "#a08a6c"; c.fillRect(0, 0, W, H); c.fillStyle = "#2f4b4d"; c.fillRect(0, div, W, H - div);
      const bw = W / 6, bh = H / 19.5;
      for (let j = 0; j < 20; j++) for (let i = -1; i < 7; i++) { const v = r2(); c.fillStyle = `rgba(${v > 0.5 ? "255,240,215" : "0,0,0"},${0.02 + r2() * 0.06})`; c.fillRect((i + (j % 2) * 0.5) * bw, j * bh, bw, bh); }
      c.strokeStyle = "rgba(25,18,12,0.34)"; c.lineWidth = 5;
      for (let j = 0; j < 20; j++) { c.beginPath(); c.moveTo(0, j * bh); c.lineTo(W, j * bh); c.stroke(); for (let i = 0; i < 7; i++) { const x = (i + (j % 2) * 0.5) * bw; c.beginPath(); c.moveTo(x, j * bh); c.lineTo(x, (j + 1) * bh); c.stroke(); } }
      c.fillStyle = "#d9a441"; c.fillRect(0, div - 12, W, 24);
      for (let i = 0; i < 26; i++) { const x = r2() * W, y = div + r2() * (H - div), s = 30 + r2() * 110; const gr = c.createRadialGradient(x, y, 2, x, y, s); gr.addColorStop(0, "rgba(10,8,6,0.28)"); gr.addColorStop(1, "rgba(10,8,6,0)"); c.fillStyle = gr; c.fillRect(0, 0, W, H); }
      const es = c.createLinearGradient(0, 0, 0, H * 0.35); es.addColorStop(0, "rgba(12,8,6,0.6)"); es.addColorStop(1, "rgba(12,8,6,0)"); c.fillStyle = es; c.fillRect(0, 0, W, H * 0.35);
    });
    t.wrapS = THREE.RepeatWrapping; t.repeat.set(largura / 2.4, 1); t.offset.set(desloca, 0);
    return t;
  };
  const parede = (largura: number, x: number, z: number, ry: number) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(largura, A), new THREE.MeshStandardMaterial({ map: mapaParede(largura), roughness: 0.92 }));
    m.position.set(x, A / 2, z); m.rotation.y = ry; m.receiveShadow = true; m.layers.set(NOINK); g.add(m);
  };
  const e = vao.x - vao.l / 2, d = vao.x + vao.l / 2;
  parede(e + X, (e - X) / 2, Z, 0);
  if (X - d > 0.01) parede(X - d, (X + d) / 2, Z, 0);
  parede(Zf - Z, -X, (Zf + Z) / 2, Math.PI / 2); parede(Zf - Z, X, (Zf + Z) / 2, -Math.PI / 2);
  const verga = new THREE.Mesh(new THREE.PlaneGeometry(vao.l, A - vao.a), new THREE.MeshStandardMaterial({ color: "#5d4f3d", roughness: 0.92 }));
  verga.position.set(vao.x, (A + vao.a) / 2, Z); verga.layers.set(NOINK); g.add(verga);
  // o teto escuro com as vigas
  const teto = new THREE.Mesh(new THREE.PlaneGeometry(2 * X, Zf - Z), new THREE.MeshStandardMaterial({ color: "#241d18", roughness: 0.95 }));
  teto.rotation.x = Math.PI / 2; teto.position.set(0, A, (Zf + Z) / 2); teto.layers.set(NOINK); g.add(teto);
  const aco = new THREE.MeshStandardMaterial({ color: "#3a2f27", roughness: 0.7, metalness: 0.3 });
  for (let z = Z + 0.8; z < Zf; z += 1.9) { const b = new THREE.Mesh(new THREE.BoxGeometry(2 * X, 0.24, 0.14), aco); b.position.set(0, A - 0.12, z); b.layers.set(NOINK); g.add(b); }

  // as coisas: fora do contorno e sem sombra do sol; a mancha de contato no chão segura cada uma
  const mancha = tex(128, 128, (c) => { const r = c.createRadialGradient(64, 64, 8, 64, 64, 64); r.addColorStop(0, "rgba(0,0,0,0.75)"); r.addColorStop(0.6, "rgba(0,0,0,0.45)"); r.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = r; c.fillRect(0, 0, 128, 128); });
  const quieta = (ob: THREE.Object3D) => ob.traverse((x) => { const m = x as THREE.Mesh; if (m.isMesh) { m.castShadow = false; m.layers.set(NOINK); } });
  const pe = (n: string, x: number, y: number, z: number, ry = 0, sombra?: [number, number], esc = 1) => {
    const p = peca(kit, n, esc !== 1 ? { escala: esc } : {}); p.position.set(x, y, z); p.rotation.y = ry; quieta(p); g.add(p);
    if (sombra) { const s = new THREE.Mesh(new THREE.PlaneGeometry(...sombra), new THREE.MeshBasicMaterial({ map: mancha, transparent: true, depthWrite: false })); s.rotation.set(-Math.PI / 2, 0, ry); s.position.set(x, 0.01, z); s.layers.set(NOINK); g.add(s); }
    return p;
  };
  pe("bancada", -0.1, 0, Z + 0.42, 0, [3.3, 1.5]);
  pe("painel_ferramentas", -0.1, 1.32, Z + 0.04);
  const monitor = pe("computador", 0.12, 0.92, Z + 0.36, -0.06);
  escrever(monitor, "computador_tela", o.tela ?? telaCodigo());
  pe("carro_oficina", -4.15, 0, -1.35, 0.95, [2.5, 4.6]);
  pe("pneus", -2.15, 0, Z + 0.5, 0.2, [1.5, 1.2]);
  pe("tambor_oleo", -5.5, 0, Z + 0.5, 0, [0.95, 0.95]);
  pe("carrinho_ferramentas", 2.05, 0, Z + 0.55, -0.3, [1.2, 0.95]);
  pe("tambor_oleo", 5.55, 0, -1.3, 0, [0.95, 0.95]); pe("caixote", 5.45, 0, -0.35, 0.3, [1.1, 1.1]);
  pe("cone", 3.05, 0, Z + 0.75, 0, [0.7, 0.7]);
  pe("portao_enrolar", vao.x, 0, Z + 0.06);
  // correias penduradas e o letreiro de chapa
  const correia = new THREE.MeshStandardMaterial({ color: "#1d1d20", roughness: 0.8 });
  for (let i = 0; i < 4; i++) { const c = new THREE.Mesh(new THREE.TorusGeometry(0.17 + i * 0.025, 0.014, 8, 40), correia); c.scale.y = 1.5; c.position.set(-2.75 + i * 0.3, 2.0 - i * 0.04, Z + 0.05); c.layers.set(NOINK); g.add(c); }
  const letreiro = cartaz(1.5, 0.5, (c, W, H) => {
    c.fillStyle = "#b5402f"; c.fillRect(0, 0, W, H); c.strokeStyle = "#f1e3c4"; c.lineWidth = 8; c.strokeRect(12, 12, W - 24, H - 24);
    c.fillStyle = "#f1e3c4"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `900 ${H * 0.5}px "Inter", sans-serif`; c.fillText("OFICINA", W / 2, H * 0.54);
  }, "#4a2a20");
  letreiro.position.set(-0.1, 2.85, Z + 0.04); quieta(letreiro); g.add(letreiro);

  // a rua lá fora: asfalto molhado com o reflexo das luzes, a calçada, os prédios, o poste e a chuva
  const asfalto = new THREE.Mesh(new THREE.PlaneGeometry(40, 12), new THREE.MeshBasicMaterial({ fog: false, map: tex(1024, 512, (c) => {
    const gr = c.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, "#243a6b"); gr.addColorStop(1, "#10182e"); c.fillStyle = gr; c.fillRect(0, 0, 1024, 512);
    for (let i = 0; i < 46; i++) { const x = R() * 1024, w = 5 + R() * 18, cor = ["255,186,104", "120,170,255", "255,214,150", "110,210,225"][Math.floor(R() * 4)]; const l = c.createLinearGradient(0, 0, 0, 420); l.addColorStop(0, `rgba(${cor},${0.25 + R() * 0.4})`); l.addColorStop(1, `rgba(${cor},0)`); c.fillStyle = l; c.fillRect(x, 0, w, 420); }
    for (let i = 0; i < 260; i++) { c.fillStyle = `rgba(8,12,26,${0.15 + R() * 0.3})`; c.fillRect(R() * 1024, R() * 512, 20 + R() * 90, 2 + R() * 3); }
  }) }));
  asfalto.rotation.x = -Math.PI / 2; asfalto.position.set(vao.x + 9, -0.02, Z - 6); asfalto.layers.set(NOINK); g.add(asfalto);
  // do outro lado da rua, uma lojinha acesa, os faróis de um carro parado e o semáforo: de longe, viram manchas de luz
  const brilho = (x: number, y: number, z: number, w: number, h: number, cor: string, k = 1) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(cor).multiplyScalar(k), fog: false })); m.position.set(x, y, z); m.layers.set(NOINK); g.add(m); };
  for (const [x, cor, toldo] of [[7.4, "#ffc579", "#b5402f"], [11.0, "#8fe0d6", "#2f6f7a"], [14.6, "#ffb05f", "#c9981f"], [18.2, "#ffd9a0", "#7a3f6a"]] as [number, string, string][]) {
    brilho(x, 1.05, Z - 7.6, 2.5, 1.5, cor, 0.85); brilho(x, 2.05, Z - 7.5, 2.9, 0.42, toldo, 0.8); brilho(x, 0.14, Z - 7.55, 2.9, 0.3, "#141a30");
    for (const dx of [-0.5, 0.45]) brilho(x + dx, 0.75, Z - 7.5, 0.5, 0.8, "#3a2c30");
  }
  for (const [x, y, cor, k] of [[8.9, 0.55, "#ff3b2a", 3], [9.9, 0.55, "#ff3b2a", 3], [13.0, 1.75, "#41e08a", 2.6], [6.3, 1.9, "#ffd9a0", 3], [16.2, 0.5, "#fff0cf", 3], [17.0, 0.5, "#fff0cf", 3]] as [number, number, string, number][]) brilho(x, y, Z - 6.2, 0.16, 0.16, cor, k);
  const rua = paisagem(40, 12, "noite", 12); rua.position.set(vao.x + 9, 5.4, Z - 11.5); (rua.material as THREE.MeshBasicMaterial).color.setScalar(1.25); (rua.material as THREE.MeshBasicMaterial).fog = false; g.add(rua);
  const ch = chuva(vao.x - 3, vao.x + 12, Z - 7, Z - 0.5, 4, 420); g.add(ch.malha);

  // as luzes: duas luminárias quentes penduradas e o azul da rua que entra pelo portão
  const luzes: V3[] = [[-1.45, 2.5, Z + 1.0], [1.25, 2.5, Z + 1.0], [-3.6, 2.7, -0.6]];
  for (const p of luzes) {
    const l = pe("luminaria_pendente", p[0], p[1], p[2]);
    l.traverse((m) => { const me = m as THREE.Mesh; if (me.isMesh && /cupula/.test(me.name)) me.material = CUPULA; });
    const s = new THREE.SpotLight("#ffc98f", 30, 9, 0.95, 0.8, 1.4); s.position.set(p[0], p[1] + 0.05, p[2]); s.target.position.set(p[0], 0, p[2] - 0.2); g.add(s, s.target);
    const pl = new THREE.PointLight("#ffc08a", 3.5, 5, 1.5); pl.position.set(p[0], p[1] - 0.2, p[2]); g.add(pl);
  }
  const azul = new THREE.PointLight("#6f9dff", 16, 7, 1.4); azul.position.set(vao.x, 1.1, Z + 0.7); g.add(azul);
  const poeira = new PoeiraNoAr([[-1.45, 0, Z + 1.0], [1.25, 0, Z + 1.0]], { porCentro: 26, raio: 1.1, altura: 2.2 }); g.add(poeira.grupo);
  return { grupo: g, monitor, posar: (f: number) => { ch.posar(f); poeira.posar(f); } };
};


// ---------------- o cartório (2026-12-15) ----------------
/**
 * O cartório antigo no fim da tarde: parede verde com lambri de mogno, piso xadrez, o balcão de mármore com carimbos,
 * processos e a luminária de banqueiro no centro, com o letreiro e o painel de senha; à esquerda, a janela dourada e os
 * arquivos de aço; à direita, as estantes de livros de registro. Use com LOOKS.cartorio e `aoRaio: 0.6`.
 * Como na oficina, nada do cenário faz sombra do sol: só a mancha de contato no chão.
 *  - `letreiro`: o nome na parede; `senha`: [o número, o guichê].
 * Devolve { grupo, posar(f) }: chame posar(f) a cada quadro (a poeira na luz da janela).
 */
export const cartorio = (kit: Kit, o: { letreiro?: string; senha?: [string, string] } = {}) => {
  const g = new THREE.Group(), R = rng(52);
  const X = 5.2, Z = -3.2, Zf = 8, A = 3.7;
  const plano = (w: number, h: number, mat: THREE.Material, p: V3, rot: V3 = [0, 0, 0]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(...p); m.rotation.set(...rot); m.layers.set(NOINK); g.add(m); return m; };
  // o piso xadrez, de pouco contraste, com desgaste
  const xadrez = tex(1024, 1024, (c) => {
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const v = R() * 10 - 5; const b = (i + j) % 2 ? [128, 114, 92] : [66, 74, 64]; c.fillStyle = `rgb(${b.map((n) => n + v).join(",")})`; c.fillRect(i * 256, j * 256, 256, 256); }
    for (let i = 0; i < 46; i++) { c.strokeStyle = `rgba(235,225,200,${0.03 + R() * 0.05})`; c.lineWidth = 1 + R() * 3; c.beginPath(); let x = R() * 1024, y = R() * 1024; c.moveTo(x, y); for (let k = 0; k < 5; k++) { x += (R() - 0.5) * 220; y += (R() - 0.5) * 220; c.lineTo(x, y); } c.stroke(); }
    for (let i = 0; i < 6000; i++) { c.fillStyle = `rgba(${R() > 0.5 ? "255,245,225" : "0,0,0"},${0.02 + R() * 0.04})`; c.fillRect(R() * 1024, R() * 1024, 2 + R() * 5, 2 + R() * 5); }
    c.strokeStyle = "rgba(22,18,14,0.6)"; c.lineWidth = 4; for (let i = 0; i <= 4; i++) { c.beginPath(); c.moveTo(i * 256, 0); c.lineTo(i * 256, 1024); c.moveTo(0, i * 256); c.lineTo(1024, i * 256); c.stroke(); }
  });
  xadrez.wrapS = xadrez.wrapT = THREE.RepeatWrapping; xadrez.repeat.set((2 * X) / 2.4, (Zf - Z) / 2.4);
  plano(2 * X, Zf - Z, new THREE.MeshStandardMaterial({ map: xadrez, roughness: 0.55 }), [0, 0, (Zf + Z) / 2], [-Math.PI / 2, 0, 0]).receiveShadow = true;
  // a parede: verde em cima, a moldura e o lambri de mogno embaixo
  const mapaParede = (largura: number) => {
    const r2 = rng(9);
    const t = tex(1024, 1578, (c) => {
      const W = 1024, H = 1578, div = H * (1 - 1.2 / A);
      c.fillStyle = "#5f7a66"; c.fillRect(0, 0, W, div);
      for (let i = 0; i < 7000; i++) { c.fillStyle = `rgba(${r2() > 0.5 ? "255,250,230" : "0,0,0"},${0.012 + r2() * 0.025})`; c.fillRect(r2() * W, r2() * div, 4, 4); }
      for (let i = 0; i < 12; i++) { const x = r2() * W, y = r2() * div, s = 80 + r2() * 160, gr = c.createRadialGradient(x, y, 4, x, y, s); gr.addColorStop(0, "rgba(20,26,18,0.14)"); gr.addColorStop(1, "rgba(20,26,18,0)"); c.fillStyle = gr; c.fillRect(0, 0, W, div); }
      c.fillStyle = "#5a3020"; c.fillRect(0, div, W, H - div);
      for (let i = 0; i < 240; i++) { c.fillStyle = `rgba(${r2() > 0.5 ? "20,8,4" : "190,120,80"},${0.03 + r2() * 0.06})`; c.fillRect(r2() * W, div, 1 + r2() * 4, H - div); }
      for (let i = 0; i < 4; i++) { const x = i * 256 + 34, w = 188, y = div + 74, h = H - div - 150; c.strokeStyle = "rgba(18,8,4,0.75)"; c.lineWidth = 10; c.strokeRect(x, y, w, h); c.strokeStyle = "rgba(214,146,100,0.35)"; c.lineWidth = 4; c.strokeRect(x + 8, y + 8, w - 8, h - 8); }
      c.fillStyle = "#3d1f13"; c.fillRect(0, div - 8, W, 34); c.fillRect(0, H - 48, W, 48); c.fillStyle = "rgba(226,160,110,0.45)"; c.fillRect(0, div - 8, W, 5);
      const es = c.createLinearGradient(0, 0, 0, H * 0.3); es.addColorStop(0, "rgba(12,14,10,0.5)"); es.addColorStop(1, "rgba(12,14,10,0)"); c.fillStyle = es; c.fillRect(0, 0, W, H * 0.3);
    });
    t.wrapS = THREE.RepeatWrapping; t.repeat.set(largura / 2.4, 1); return t;
  };
  const parede = (w: number, p: V3, ry: number) => { plano(w, A, new THREE.MeshStandardMaterial({ map: mapaParede(w), roughness: 0.85 }), p, [0, ry, 0]).receiveShadow = true; };
  parede(2 * X, [0, A / 2, Z], 0); parede(Zf - Z, [-X, A / 2, (Zf + Z) / 2], Math.PI / 2); parede(Zf - Z, [X, A / 2, (Zf + Z) / 2], -Math.PI / 2);
  plano(2 * X, Zf - Z, new THREE.MeshStandardMaterial({ color: "#4a4436", roughness: 0.95 }), [0, A, (Zf + Z) / 2], [Math.PI / 2, 0, 0]);
  const viga = new THREE.MeshBasicMaterial({ color: "#2b170d" }); // sem luz: o recorte frio deixava a viga roxa
  const trave = (w: number, d: number, x: number, z: number) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, 0.2, d), viga); b.position.set(x, A - 0.1, z); b.layers.set(NOINK); g.add(b); };
  for (let z = Z + 0.1; z < Zf; z += 1.15) trave(2 * X, 0.16, 0, z); for (const x of [-3.2, -1.1, 1.1, 3.2]) trave(0.16, Zf - Z, x, (Zf + Z) / 2);

  // as coisas: fora do contorno e sem sombra do sol; a mancha de contato segura cada uma no chão
  const mancha = tex(128, 128, (c) => { const r = c.createRadialGradient(64, 64, 8, 64, 64, 64); r.addColorStop(0, "rgba(0,0,0,0.75)"); r.addColorStop(0.6, "rgba(0,0,0,0.45)"); r.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = r; c.fillRect(0, 0, 128, 128); });
  const quieta = (ob: THREE.Object3D) => ob.traverse((x) => { const m = x as THREE.Mesh; if (m.isMesh) { m.castShadow = false; m.layers.set(NOINK); } });
  const pe = (n: string, x: number, y: number, z: number, ry = 0, sombra?: [number, number], esc = 1) => {
    const p = peca(kit, n, esc !== 1 ? { escala: esc } : {}); p.position.set(x, y, z); p.rotation.y = ry; quieta(p); g.add(p);
    if (sombra) plano(...sombra, new THREE.MeshBasicMaterial({ map: mancha, transparent: true, depthWrite: false }), [x, 0.01, z], [-Math.PI / 2, 0, ry]);
    return p;
  };
  // o centro: o balcão e o que tem em cima
  const zb = Z + 0.95, t = 1.1;
  pe("balcao_cartorio", 0, 0, zb, 0, [4.2, 1.6]);
  pe("pilha_processos", -1.35, t, zb, 0.2); pe("pilha_processos", 1.38, t, zb + 0.02, -0.35, undefined, 0.8);
  pe("luminaria_banqueiro", 0.86, t, zb - 0.06, -0.25, undefined, 1.15);
  pe("almofada_carimbo", 0.3, t, zb + 0.1, 0.15, undefined, 1.5);
  pe("carimbo", 0.02, t, zb + 0.14, 0.3, undefined, 1.8); pe("carimbo", -0.28, t, zb + 0.06, -0.4, undefined, 1.5); pe("carimbo", 0.56, t, zb + 0.16, 0.8, undefined, 1.5);
  // o letreiro de latão e o painel de senha
  const placa = cartaz(2.3, 0.46, (c, W, H) => {
    c.fillStyle = "#33190f"; c.fillRect(0, 0, W, H); c.strokeStyle = "#a07c3c"; c.lineWidth = 5; c.strokeRect(9, 9, W - 18, H - 18);
    c.fillStyle = "#b8924c"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `900 ${H * 0.56}px "Inter", sans-serif`; c.fillText(o.letreiro ?? "CARTÓRIO", W / 2, H * 0.54);
  }, "#8a6a30");
  placa.position.set(0, 2.82, Z + 0.04); quieta(placa); g.add(placa);
  const senha = pe("painel_senha", 0.12, 1.92, Z + 0.1, 0, undefined, 1.25);
  escrever(senha, "painel_senha_tela", (c, W, H) => {
    c.fillStyle = "#0c1210"; c.fillRect(0, 0, W, H); c.textBaseline = "middle"; c.fillStyle = "#ff8f3f"; c.font = `700 ${H * 0.2}px "Inter", sans-serif`; c.fillText("SENHA", W * 0.07, H * 0.22); c.textAlign = "right"; c.fillText("GUICHÊ", W * 0.94, H * 0.22);
    c.font = `900 ${H * 0.52}px "Inter", sans-serif`; c.fillText(o.senha?.[1] ?? "2", W * 0.9, H * 0.64); c.textAlign = "left"; c.fillText(o.senha?.[0] ?? "020", W * 0.06, H * 0.64);
  });
  // a direita: as estantes de livros de registro e os processos no chão
  pe("estante_livros_registro", 2.72, 0, Z + 0.28, 0, [2.1, 1.1]); pe("estante_livros_registro", 4.3, 0, Z + 0.28, 0, [2.1, 1.1]);
  pe("pilha_processos_alta", 2.2, 0, Z + 1.15, 0.5, [0.8, 0.7]); pe("pilha_processos", 2.72, 0, Z + 1.05, -0.3, [0.8, 0.7]); pe("pilha_processos_alta", 4.6, 0, -1.6, 1.2, [0.8, 0.7]);
  // a esquerda: a janela com o fim de tarde, os arquivos de aço e mais processos
  const pais = paisagem(1.75, 1.9, "tarde", 7); pais.position.set(-3.75, 2.05, Z + 0.012); (pais.material as THREE.MeshBasicMaterial).color.setRGB(1.75, 0.98, 0.5); quieta(pais); g.add(pais);
  const mogno = new THREE.MeshStandardMaterial({ color: "#4a2818", roughness: 0.55 });
  const pau = (w: number, h: number, x: number, y: number, pz = 0.09) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, pz), mogno); m.position.set(x, y, Z + 0.06); m.layers.set(NOINK); g.add(m); };
  for (const dx of [-0.9, 0.9]) pau(0.12, 2.05, -3.75 + dx, 2.05, 0.14); for (const y of [1.06, 3.04]) pau(1.95, 0.12, -3.75, y, 0.16); pau(0.06, 1.95, -3.75, 2.05); pau(1.75, 0.06, -3.75, 2.45);
  for (const [x, k] of [[-2.52, 0], [-2.03, 1]]) { pe("arquivo_aco_gavetas", x, 0, Z + 0.34, 0, [0.9, 1]); pe("pilha_processos", x, 1.34, Z + 0.34, k ? -0.2 : 0.4, undefined, k ? 0.62 : 0.85); }
  pe("pilha_processos_alta", -3.35, 0, Z + 0.5, 0.2, [0.8, 0.7]); pe("pilha_processos", -3.95, 0, Z + 0.55, -0.2, [0.8, 0.7]); pe("pilha_processos_alta", -4.7, 0, Z + 0.55, -0.5, [0.8, 0.7], 0.8);
  pe("fila_poste", -4.3, 0, -1.15, 0, [0.6, 0.6]); pe("fila_poste", -3.0, 0, -1.15, Math.PI / 2, [0.6, 0.6]);
  // os editais na parede da esquerda e da direita, e o relógio
  const edital = (x: number, y: number, z: number, ry: number, s: number) => { const r3 = rng(s); const e = cartaz(0.42, 0.58, (c, W, H) => { c.fillStyle = "#ddd2ba"; c.fillRect(0, 0, W, H); c.fillStyle = "#4a4236"; c.fillRect(W * 0.2, H * 0.08, W * 0.6, H * 0.035); for (let k = 0; k < 13; k++) c.fillRect(W * 0.12, H * (0.19 + k * 0.052), W * (0.5 + r3() * 0.26), H * 0.014); c.strokeStyle = "#a2382c"; c.lineWidth = 7; c.beginPath(); c.arc(W * 0.72, H * 0.86, W * 0.1, 0, 7); c.stroke(); }, "#3d1f13"); e.position.set(x, y, z); e.rotation.y = ry; quieta(e); g.add(e); };
  for (let k = 0; k < 4; k++) { edital(-X + 0.03, 1.9 + (k % 2) * 0.1, -2.2 + k * 0.62, Math.PI / 2, 30 + k); edital(X - 0.03, 1.9 + (k % 2) * 0.1, -1.9 + k * 0.62, -Math.PI / 2, 40 + k); }
  const rel = cartaz(0.42, 0.42, (c, W, H) => { c.fillStyle = "#33190f"; c.fillRect(0, 0, W, H); c.fillStyle = "#e3dac6"; c.beginPath(); c.arc(W / 2, H / 2, W * 0.42, 0, 7); c.fill(); c.strokeStyle = "#2a2430"; c.lineCap = "round"; c.lineWidth = W * 0.045; c.beginPath(); c.moveTo(W / 2, H / 2); c.lineTo(W * 0.5, H * 0.2); c.moveTo(W / 2, H / 2); c.lineTo(W * 0.6, H * 0.7); c.stroke(); }, "#8a6a30");
  rel.position.set(-1.62, 2.82, Z + 0.04); quieta(rel); g.add(rel);

  // as luzes: os globos de vidro pendurados (a fonte à vista) e o dourado que entra pela janela
  const latao = new THREE.MeshStandardMaterial({ color: "#b98f3f", roughness: 0.35, metalness: 0.7 });
  const vidro = new THREE.MeshStandardMaterial({ color: "#fff0d2", emissive: new THREE.Color("#ffd9a0"), emissiveIntensity: 1.5, roughness: 0.4 });
  for (const p of [[-1.5, 2.95, Z + 1.5], [1.5, 2.95, Z + 1.5], [3.7, 2.95, -0.6]] as V3[]) {
    const bola = new THREE.Mesh(new THREE.SphereGeometry(0.15, 32, 24), vidro), hst = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, A - p[1], 10), latao), cp = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.07, 24), latao);
    bola.position.set(...p); hst.position.set(p[0], (A + p[1]) / 2, p[2]); cp.position.set(p[0], p[1] + 0.15, p[2]);
    for (const m of [bola, hst, cp]) { m.layers.set(NOINK); g.add(m); }
    const l = new THREE.PointLight("#ffd3a0", 7, 6, 1.4); l.position.set(p[0], p[1] - 0.25, p[2]); g.add(l);
  }
  const ouro = new THREE.PointLight("#ffab52", 13, 6.5, 1.4); ouro.position.set(-3.75, 2.0, Z + 0.9); g.add(ouro);
  const banq = new THREE.PointLight("#ffe0a8", 1.6, 1.8, 1.5); banq.position.set(0.86, t + 0.3, zb + 0.12); g.add(banq);
  // o desenho da janela deitado no chão, em luz
  const luzChao = tex(256, 256, (c) => { c.clearRect(0, 0, 256, 256); c.filter = "blur(7px)"; c.fillStyle = "rgba(255,186,104,0.55)"; for (const [x, y, w, h] of [[34, 30, 86, 66], [136, 30, 86, 66], [34, 112, 86, 114], [136, 112, 86, 114]]) c.fillRect(x, y, w, h); });
  plano(1.9, 2.5, new THREE.MeshBasicMaterial({ map: luzChao, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.55, fog: false }), [-2.75, 0.012, -1.0], [-Math.PI / 2, 0, 0.42]);
  const poeira = new PoeiraNoAr([[-3.1, 0, Z + 1.5], [0.9, 0, Z + 1.5]], { porCentro: 26, raio: 1.1, altura: 2.4 }); g.add(poeira.grupo);
  return { grupo: g, posar: (f: number) => poeira.posar(f) };
};


// ---------------- a sala de aula antiga (2026-12-15) ----------------
/**
 * A sala de aula de escola antiga, de manhã: parede azul-petróleo com lambri de madeira, piso de taco, a lousa larga no
 * centro, escrita a giz, com a mesa do professor; à esquerda, a janela com o dia e as carteiras; à direita, a estante,
 * o mapa e os cartazes. É a salaDeAula com o acabamento da oficina e do cartório. Use com LOOKS.escola e `aoRaio: 0.6`.
 * Nada do cenário faz sombra do sol: só a mancha de contato no chão.
 *  - `texto`: o desenho da lousa.
 * Devolve { grupo, posar(f) }: chame posar(f) a cada quadro (a poeira na luz da janela).
 */
export const escola = (kit: Kit, o: { texto?: (g: CanvasRenderingContext2D, W: number, H: number) => void } = {}) => {
  const g = new THREE.Group();
  const X = 5.2, Z = -3.2, Zf = 8, A = 3.7;
  const plano = (w: number, h: number, mat: THREE.Material, p: V3, rot: V3 = [0, 0, 0]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(...p); m.rotation.set(...rot); m.layers.set(NOINK); g.add(m); return m; };
  const piso = pisoMadeira(2 * X, Zf - Z, "#8f6238", 0.16); piso.position.z = (Zf + Z) / 2; piso.layers.set(NOINK); g.add(piso);
  const mapaParede = (largura: number) => {
    const r2 = rng(13);
    const t = tex(1024, 1578, (c) => {
      const W = 1024, H = 1578, div = H * (1 - 1.1 / A);
      c.fillStyle = "#3f6f80"; c.fillRect(0, 0, W, div);
      for (let i = 0; i < 7000; i++) { c.fillStyle = `rgba(${r2() > 0.5 ? "240,250,255" : "0,0,0"},${0.012 + r2() * 0.025})`; c.fillRect(r2() * W, r2() * div, 4, 4); }
      for (let i = 0; i < 10; i++) { const x = r2() * W, y = r2() * div, s = 80 + r2() * 160, gr = c.createRadialGradient(x, y, 4, x, y, s); gr.addColorStop(0, "rgba(10,24,30,0.14)"); gr.addColorStop(1, "rgba(10,24,30,0)"); c.fillStyle = gr; c.fillRect(0, 0, W, div); }
      c.fillStyle = "#a8713f"; c.fillRect(0, div, W, H - div);
      for (let i = 0; i < 260; i++) { c.fillStyle = `rgba(${r2() > 0.5 ? "70,36,14" : "235,180,120"},${0.03 + r2() * 0.06})`; c.fillRect(r2() * W, div, 1 + r2() * 4, H - div); }
      for (let i = 0; i < 12; i++) { c.fillStyle = "rgba(50,24,8,0.6)"; c.fillRect(i * (W / 12), div, 6, H - div); c.fillStyle = "rgba(255,214,160,0.25)"; c.fillRect(i * (W / 12) + 6, div, 3, H - div); }
      c.fillStyle = "#6e4320"; c.fillRect(0, div - 10, W, 36); c.fillRect(0, H - 52, W, 52); c.fillStyle = "rgba(255,210,150,0.4)"; c.fillRect(0, div - 10, W, 5);
      const es = c.createLinearGradient(0, 0, 0, H * 0.3); es.addColorStop(0, "rgba(6,14,18,0.45)"); es.addColorStop(1, "rgba(6,14,18,0)"); c.fillStyle = es; c.fillRect(0, 0, W, H * 0.3);
    });
    t.wrapS = THREE.RepeatWrapping; t.repeat.set(largura / 2.4, 1); return t;
  };
  const parede = (w: number, p: V3, ry: number) => { plano(w, A, new THREE.MeshStandardMaterial({ map: mapaParede(w), roughness: 0.88 }), p, [0, ry, 0]).receiveShadow = true; };
  parede(2 * X, [0, A / 2, Z], 0); parede(Zf - Z, [-X, A / 2, (Zf + Z) / 2], Math.PI / 2); parede(Zf - Z, [X, A / 2, (Zf + Z) / 2], -Math.PI / 2);
  plano(2 * X, Zf - Z, new THREE.MeshStandardMaterial({ color: "#5d6a6c", roughness: 0.95 }), [0, A, (Zf + Z) / 2], [Math.PI / 2, 0, 0]);
  const viga = new THREE.MeshBasicMaterial({ color: "#4a2f1a" });
  const trave = (w: number, d: number, x: number, z: number) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, 0.2, d), viga); b.position.set(x, A - 0.1, z); b.layers.set(NOINK); g.add(b); };
  for (let z = Z + 0.1; z < Zf; z += 1.15) trave(2 * X, 0.16, 0, z); for (const x of [-3.2, -1.1, 1.1, 3.2]) trave(0.16, Zf - Z, x, (Zf + Z) / 2);

  const mancha = tex(128, 128, (c) => { const r = c.createRadialGradient(64, 64, 8, 64, 64, 64); r.addColorStop(0, "rgba(0,0,0,0.75)"); r.addColorStop(0.6, "rgba(0,0,0,0.45)"); r.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = r; c.fillRect(0, 0, 128, 128); });
  const quieta = (ob: THREE.Object3D) => ob.traverse((x) => { const m = x as THREE.Mesh; if (m.isMesh) { m.castShadow = false; m.layers.set(NOINK); } });
  const pe = (n: string, x: number, y: number, z: number, ry = 0, sombra?: [number, number], esc = 1) => {
    const p = peca(kit, n, esc !== 1 ? { escala: esc } : {}); p.position.set(x, y, z); p.rotation.y = ry; quieta(p); g.add(p);
    if (sombra) plano(...sombra, new THREE.MeshBasicMaterial({ map: mancha, transparent: true, depthWrite: false }), [x, 0.01, z], [-Math.PI / 2, 0, ry]);
    return p;
  };
  const quadro = (w: number, h: number, x: number, y: number, z: number, ry: number, des: (c: CanvasRenderingContext2D, W: number, H: number) => void, mol = "#6e4320") => { const q = cartaz(w, h, des, mol); q.position.set(x, y, z); q.rotation.y = ry; quieta(q); g.add(q); return q; };
  // a lousa larga, com o pó de giz e a calha de madeira
  quadro(3.5, 1.5, 0, 2.12, Z + 0.05, 0, (c, W, H) => {
    const r3 = rng(3); c.fillStyle = "#234a3a"; c.fillRect(0, 0, W, H);
    for (let i = 0; i < 26; i++) { c.save(); c.translate(r3() * W, r3() * H); c.rotate(-0.25 + r3() * 0.5); c.fillStyle = `rgba(230,240,232,${0.012 + r3() * 0.03})`; c.fillRect(-W * 0.16, -H * 0.05, W * 0.32, H * 0.1); c.restore(); }
    (o.texto ?? ((k, w, h) => { k.fillStyle = "#f1ede2"; k.font = `700 ${h * 0.2}px "Caveat", "Inter", sans-serif`; k.textAlign = "center"; k.fillText("Prova de leitura", w / 2, h * 0.28); }))(c, W, H);
  }, "#8a5a30");
  const calha = new THREE.Mesh(new THREE.BoxGeometry(3.5, 0.05, 0.14), new THREE.MeshStandardMaterial({ color: "#8a5a30", roughness: 0.6 })); calha.position.set(0, 1.33, Z + 0.1); calha.layers.set(NOINK); g.add(calha);
  for (const [x, cor, w] of [[-1.1, "#f4f0e6", 0.09], [-0.92, "#f0d27a", 0.07], [1.0, "#3a3f48", 0.2], [0.6, "#f4f0e6", 0.08]] as [number, string, number][]) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, w > 0.15 ? 0.06 : 0.022, w > 0.15 ? 0.07 : 0.022), new THREE.MeshStandardMaterial({ color: cor, roughness: 0.9 })); m.position.set(x, w > 0.15 ? 1.385 : 1.367, Z + 0.12); m.layers.set(NOINK); g.add(m); }
  // a mesa do professor, com a pilha de provas e os livros
  pe("mesa_escritorio", 0.1, 0, Z + 1.05, 0, [2.3, 1.3]);
  pe("pilha_processos", -0.42, 0.75, Z + 1.0, 0.25, undefined, 0.62); pe("xicara", 0.2, 0.75, Z + 1.15, 0.6);
  // a esquerda: a janela com o dia e as carteiras
  const pais = paisagem(1.75, 1.8, "dia", 7); pais.position.set(-3.75, 2.15, Z + 0.012); (pais.material as THREE.MeshBasicMaterial).color.setRGB(1.1, 1.08, 1.0); quieta(pais); g.add(pais);
  const mad = new THREE.MeshStandardMaterial({ color: "#d8cdb6", roughness: 0.6 });
  const pau = (w: number, h: number, x: number, y: number, d = 0.09) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mad); m.position.set(x, y, Z + 0.06); m.layers.set(NOINK); g.add(m); };
  for (const dx of [-0.9, 0.9]) pau(0.12, 1.95, -3.75 + dx, 2.15, 0.14); for (const y of [1.2, 3.1]) pau(1.95, 0.12, -3.75, y, 0.16); pau(0.06, 1.85, -3.75, 2.15); pau(1.75, 0.06, -3.75, 2.5);
  for (const [x, z, r] of [[-2.75, -1.75, 0.35], [-3.95, -1.6, 0.35], [-3.4, -0.2, 0.35], [-4.55, 0.0, 0.35]] as [number, number, number][]) pe("carteira", x, 0, z, Math.PI + r, [1.0, 1.0]);
  // a direita: a estante, o mapa e mais carteiras
  pe("estante_livros", 2.75, 0, Z + 0.24, 0, [1.4, 0.9]); pe("estante_livros", 4.55, 0, Z + 0.24, 0, [1.4, 0.9]);
  pe("pilha_processos_alta", 2.1, 0, Z + 0.5, 0.4, [0.8, 0.7], 0.8);
  for (const [x, z, r] of [[3.1, -1.55, -0.35], [4.3, -1.5, -0.35], [3.9, -0.1, -0.35]] as [number, number, number][]) pe("carteira", x, 0, z, Math.PI + r, [1.0, 1.0]);
  quadro(0.92, 1.1, 3.65, 2.15, Z + 0.03, 0, (c, W, H) => { c.fillStyle = "#e3d3a8"; c.fillRect(0, 0, W, H); const b = (pts: number[][], cor: string) => { c.fillStyle = cor; c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(W * x, H * y) : c.moveTo(W * x, H * y))); c.closePath(); c.fill(); }; c.fillStyle = "#a9c6c4"; c.fillRect(W * 0.07, H * 0.06, W * 0.86, H * 0.88); b([[0.4, 0.12], [0.6, 0.14], [0.66, 0.24], [0.88, 0.36], [0.86, 0.46], [0.74, 0.58], [0.7, 0.7], [0.56, 0.82], [0.5, 0.92], [0.42, 0.78], [0.46, 0.66], [0.34, 0.52], [0.16, 0.42], [0.14, 0.32], [0.28, 0.26], [0.3, 0.14]], "#7fa05a"); b([[0.6, 0.2], [0.66, 0.24], [0.88, 0.36], [0.86, 0.46], [0.74, 0.52], [0.64, 0.4]], "#d59a4a"); b([[0.5, 0.64], [0.7, 0.66], [0.56, 0.82], [0.5, 0.92], [0.42, 0.78]], "#b8604a"); });
  const letras = (t: [string, string], f: string, tinta: string) => (c: CanvasRenderingContext2D, W: number, H: number) => { c.fillStyle = f; c.fillRect(0, 0, W, H); c.fillStyle = tinta; c.textAlign = "center"; c.font = `900 ${H * 0.2}px "Inter", sans-serif`; c.fillText(t[0], W / 2, H * 0.42); c.fillText(t[1], W / 2, H * 0.74); };
  [["A B C", "D E F", "#d9a83e", "#2a2430"], ["1 + 1", "= 2", "#c8553d", "#f4ead2"], ["LER", "É BOM", "#e3d3a8", "#2f5d6a"]].forEach(([a, b, f, t], k) => { quadro(0.7, 0.9, X - 0.03, 2.05, -2.0 + k * 1.15, -Math.PI / 2, letras([a, b], f, t)); quadro(0.7, 0.9, -X + 0.03, 2.05, -1.6 + k * 1.15, Math.PI / 2, letras([a, b], f, t)); });
  quadro(0.42, 0.42, -2.25, 2.75, Z + 0.04, 0, (c, W, H) => { c.fillStyle = "#e9e2d0"; c.beginPath(); c.fillRect(0, 0, W, H); c.strokeStyle = "#2a2430"; c.lineCap = "round"; c.lineWidth = W * 0.05; c.beginPath(); c.moveTo(W / 2, H / 2); c.lineTo(W * 0.5, H * 0.17); c.moveTo(W / 2, H / 2); c.lineTo(W * 0.28, H * 0.4); c.stroke(); }, "#2a2430");

  // as luzes: os globos pendurados e o dia que entra pela janela
  const ferro = new THREE.MeshStandardMaterial({ color: "#2f3438", roughness: 0.5, metalness: 0.4 });
  const vidro = new THREE.MeshStandardMaterial({ color: "#fff4de", emissive: new THREE.Color("#ffe6bf"), emissiveIntensity: 1.35, roughness: 0.4 });
  for (const p of [[-1.6, 3.05, Z + 1.5], [1.6, 3.05, Z + 1.5], [3.8, 3.05, -0.6]] as V3[]) {
    const bola = new THREE.Mesh(new THREE.SphereGeometry(0.17, 32, 24), vidro), hst = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, A - p[1], 10), ferro), cp = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.07, 24), ferro);
    bola.position.set(...p); hst.position.set(p[0], (A + p[1]) / 2, p[2]); cp.position.set(p[0], p[1] + 0.17, p[2]);
    for (const m of [bola, hst, cp]) { m.layers.set(NOINK); g.add(m); }
    const l = new THREE.PointLight("#ffe2b8", 6.5, 6, 1.4); l.position.set(p[0], p[1] - 0.25, p[2]); g.add(l);
  }
  const dia = new THREE.PointLight("#dcebff", 12, 6.5, 1.4); dia.position.set(-3.75, 2.1, Z + 0.9); g.add(dia);
  const luzChao = tex(256, 256, (c) => { c.clearRect(0, 0, 256, 256); c.filter = "blur(7px)"; c.fillStyle = "rgba(255,244,214,0.55)"; for (const [x, y, w, h] of [[34, 30, 86, 66], [136, 30, 86, 66], [34, 112, 86, 114], [136, 112, 86, 114]]) c.fillRect(x, y, w, h); });
  plano(1.9, 2.5, new THREE.MeshBasicMaterial({ map: luzChao, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.5, fog: false }), [-2.5, 0.012, -0.7], [-Math.PI / 2, 0, 0.42]);
  const poeira = new PoeiraNoAr([[-3.0, 0, Z + 1.5], [0.9, 0, Z + 1.5]], { porCentro: 22, raio: 1.1, altura: 2.4, cor: "#fff2d8" }); g.add(poeira.grupo);
  return { grupo: g, posar: (f: number) => poeira.posar(f) };
};


// ---------------- o consultório (2026-12-16) ----------------
/**
 * O consultório médico, à noite: parede azul-lavanda com azulejo embaixo, piso de ladrilho, o armário de prontuários no
 * centro, com o letreiro; à esquerda, a janela com persiana, a maca e o biombo; à direita, a caixa de raio-x acesa, o
 * quadro de letras, a mesa, a balança e o esqueleto. Use com LOOKS.consultorio e `aoRaio: 0.6`. Nada faz sombra do sol.
 *  - `letreiro`: o texto em cima do armário ("PRONTUÁRIOS").
 *  - `raioX`: o desenho da caixa de raio-x (o padrão: o raio-x do Claude, com uma pasta dentro).
 * Devolve { grupo, posar(f) }: chame posar(f) a cada quadro (a poeira).
 */
export const consultorio = (kit: Kit, o: { letreiro?: string; raioX?: (g: CanvasRenderingContext2D, W: number, H: number) => void } = {}) => {
  const g = new THREE.Group(), R = rng(61);
  const X = 5.2, Z = -3.2, Zf = 8, A = 3.7;
  const plano = (w: number, h: number, mat: THREE.Material, p: V3, rot: V3 = [0, 0, 0]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(...p); m.rotation.set(...rot); m.layers.set(NOINK); g.add(m); return m; };
  // o piso: ladrilho claro com o losango escuro nos cantos, gasto
  const ladrilho = tex(1024, 1024, (c) => {
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const v = R() * 10 - 5; c.fillStyle = `rgb(${[118, 122, 121].map((n) => n + v).join(",")})`; c.fillRect(i * 256, j * 256, 256, 256); }
    for (let i = 0; i < 6000; i++) { c.fillStyle = `rgba(${R() > 0.5 ? "245,250,255" : "0,0,0"},${0.02 + R() * 0.04})`; c.fillRect(R() * 1024, R() * 1024, 2 + R() * 5, 2 + R() * 5); }
    c.strokeStyle = "rgba(40,48,56,0.55)"; c.lineWidth = 4; for (let i = 0; i <= 4; i++) { c.beginPath(); c.moveTo(i * 256, 0); c.lineTo(i * 256, 1024); c.moveTo(0, i * 256); c.lineTo(1024, i * 256); c.stroke(); }
    c.fillStyle = "#44546a"; for (let i = 0; i <= 4; i++) for (let j = 0; j <= 4; j++) { c.beginPath(); c.moveTo(i * 256, j * 256 - 52); c.lineTo(i * 256 + 52, j * 256); c.lineTo(i * 256, j * 256 + 52); c.lineTo(i * 256 - 52, j * 256); c.fill(); }
    for (let i = 0; i < 30; i++) { c.strokeStyle = `rgba(235,240,245,${0.03 + R() * 0.05})`; c.lineWidth = 1 + R() * 3; c.beginPath(); let x = R() * 1024, y = R() * 1024; c.moveTo(x, y); for (let k = 0; k < 5; k++) { x += (R() - 0.5) * 220; y += (R() - 0.5) * 220; c.lineTo(x, y); } c.stroke(); }
  });
  ladrilho.wrapS = ladrilho.wrapT = THREE.RepeatWrapping; ladrilho.repeat.set((2 * X) / 2.2, (Zf - Z) / 2.2);
  plano(2 * X, Zf - Z, new THREE.MeshStandardMaterial({ map: ladrilho, roughness: 0.5 }), [0, 0, (Zf + Z) / 2], [-Math.PI / 2, 0, 0]).receiveShadow = true;
  // a parede: azul-lavanda em cima, o friso e o azulejo embaixo
  const mapaParede = (largura: number) => {
    const r2 = rng(19);
    const t = tex(1024, 1578, (c) => {
      const W = 1024, H = 1578, div = H * (1 - 1.25 / A), q = 102.4;
      c.fillStyle = "#5b6c90"; c.fillRect(0, 0, W, div);
      for (let i = 0; i < 7000; i++) { c.fillStyle = `rgba(${r2() > 0.5 ? "240,245,255" : "0,0,0"},${0.012 + r2() * 0.025})`; c.fillRect(r2() * W, r2() * div, 4, 4); }
      for (let i = 0; i < 12; i++) { const x = r2() * W, y = r2() * div, s = 80 + r2() * 160, gr = c.createRadialGradient(x, y, 4, x, y, s); gr.addColorStop(0, "rgba(14,18,34,0.14)"); gr.addColorStop(1, "rgba(14,18,34,0)"); c.fillStyle = gr; c.fillRect(0, 0, W, div); }
      for (let y = div; y < H; y += q * 0.5) for (let x = -1; x < 10; x++) { const fi = Math.round((y - div) / (q * 0.5)) % 2, v = r2() * 12 - 6, px = x * q + fi * q * 0.5; c.fillStyle = `rgb(${[128, 147, 154].map((n) => n + v).join(",")})`; c.fillRect(px + 2, y + 2, q - 4, q * 0.5 - 4); c.fillStyle = "rgba(255,255,255,0.14)"; c.fillRect(px + 5, y + 5, q - 12, 5); c.strokeStyle = "rgba(44,58,72,0.7)"; c.lineWidth = 4; c.strokeRect(px, y, q, q * 0.5); }
      c.fillStyle = "#34455f"; c.fillRect(0, div - 8, W, 30); c.fillRect(0, H - 48, W, 48); c.fillStyle = "rgba(190,210,235,0.4)"; c.fillRect(0, div - 8, W, 5);
      const es = c.createLinearGradient(0, 0, 0, H * 0.3); es.addColorStop(0, "rgba(8,10,22,0.5)"); es.addColorStop(1, "rgba(8,10,22,0)"); c.fillStyle = es; c.fillRect(0, 0, W, H * 0.3);
    });
    t.wrapS = THREE.RepeatWrapping; t.repeat.set(largura / 2.4, 1); return t;
  };
  const parede = (w: number, p: V3, ry: number) => { plano(w, A, new THREE.MeshStandardMaterial({ map: mapaParede(w), roughness: 0.8 }), p, [0, ry, 0]).receiveShadow = true; };
  parede(2 * X, [0, A / 2, Z], 0); parede(Zf - Z, [-X, A / 2, (Zf + Z) / 2], Math.PI / 2); parede(Zf - Z, [X, A / 2, (Zf + Z) / 2], -Math.PI / 2);
  // o teto de placas
  const forro = tex(512, 512, (c) => { c.fillStyle = "#5c6474"; c.fillRect(0, 0, 512, 512); c.strokeStyle = "#39404e"; c.lineWidth = 12; c.strokeRect(0, 0, 512, 512); for (let i = 0; i < 500; i++) { c.fillStyle = `rgba(20,24,34,${0.1 + R() * 0.2})`; c.fillRect(R() * 512, R() * 512, 4, 4); } });
  forro.wrapS = forro.wrapT = THREE.RepeatWrapping; forro.repeat.set((2 * X) / 0.9, (Zf - Z) / 0.9);
  plano(2 * X, Zf - Z, new THREE.MeshStandardMaterial({ map: forro, roughness: 0.95 }), [0, A, (Zf + Z) / 2], [Math.PI / 2, 0, 0]);

  // as coisas: fora do contorno e sem sombra do sol; a mancha de contato segura cada uma no chão
  const mancha = tex(128, 128, (c) => { const r = c.createRadialGradient(64, 64, 8, 64, 64, 64); r.addColorStop(0, "rgba(0,0,0,0.75)"); r.addColorStop(0.6, "rgba(0,0,0,0.45)"); r.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = r; c.fillRect(0, 0, 128, 128); });
  const quieta = (ob: THREE.Object3D) => ob.traverse((x) => { const m = x as THREE.Mesh; if (m.isMesh) { m.castShadow = false; m.layers.set(NOINK); } });
  const pe = (n: string, x: number, y: number, z: number, ry = 0, sombra?: [number, number], esc = 1) => {
    const p = peca(kit, n, esc !== 1 ? { escala: esc } : {}); p.position.set(x, y, z); p.rotation.y = ry; quieta(p); g.add(p);
    if (sombra) plano(...sombra, new THREE.MeshBasicMaterial({ map: mancha, transparent: true, depthWrite: false }), [x, 0.01, z], [-Math.PI / 2, 0, ry]);
    return p;
  };
  const quadro = (w: number, h: number, x: number, y: number, z: number, ry: number, des: (c: CanvasRenderingContext2D, W: number, H: number) => void, mol = "#2f3846") => { const q = cartaz(w, h, des, mol); q.position.set(x, y, z); q.rotation.y = ry; quieta(q); g.add(q); return q; };
  // o centro: o armário de prontuários e o letreiro
  pe("armario_prontuarios", 0, 0, Z + 0.28, 0, [3.6, 1.2]);
  quadro(2.1, 0.4, 0, 2.72, Z + 0.04, 0, (c, W, H) => { c.fillStyle = "#26374f"; c.fillRect(0, 0, W, H); c.fillStyle = "#c9d3dc"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `900 ${H * 0.52}px "Inter", sans-serif`; c.fillText(o.letreiro ?? "PRONTUÁRIOS", W / 2, H * 0.54); }, "#8b97a6");
  // a esquerda: a janela com a persiana, a maca, o biombo e o banco
  const pais = paisagem(1.75, 1.7, "noite", 7); pais.position.set(-3.6, 2.15, Z + 0.012); (pais.material as THREE.MeshBasicMaterial).color.setRGB(1.5, 1.5, 1.7); quieta(pais); g.add(pais);
  const bran = new THREE.MeshStandardMaterial({ color: "#a9b0b6", roughness: 0.6 });
  const pau = (w: number, h: number, x: number, y: number, pz = 0.09, dz = 0.06) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, pz), bran); m.position.set(x, y, Z + dz); m.layers.set(NOINK); g.add(m); return m; };
  for (const dx of [-0.9, 0.9]) pau(0.1, 1.85, -3.6 + dx, 2.15, 0.14); for (const y of [1.25, 3.05]) pau(1.95, 0.1, -3.6, y, 0.16);
  for (let k = 0; k < 11; k++) { const l = pau(1.72, 0.012, -3.6, 2.98 - k * 0.085, 0.07, 0.1); l.rotation.x = 0.5; }
  pe("maca", -3.75, 0, -1.75, 0.1, [2.5, 1.3]); pe("biombo", -2.2, 0, Z + 0.55, 0.15, [1.8, 0.8]); pe("banco_giratorio", -2.45, 0, -1.35, 0, [0.7, 0.7]);
  // a direita: o quadro de letras, a caixa de raio-x acesa, a mesa, a balança e o esqueleto
  quadro(0.5, 0.95, 1.98, 1.98, Z + 0.04, 0, (c, W, H) => { c.fillStyle = "#d3d2c6"; c.fillRect(0, 0, W, H); c.fillStyle = "#23262c"; c.textAlign = "center"; c.textBaseline = "middle"; ["E", "F P", "T O Z", "L P E D", "P E C F D"].forEach((t, i) => { c.font = `900 ${H * [0.22, 0.15, 0.11, 0.08, 0.06][i]}px "Inter", sans-serif`; c.fillText(t, W / 2, H * [0.17, 0.4, 0.58, 0.73, 0.85][i]); }); });
  const neg = pe("negatoscopio", 4.05, 1.72, Z + 0.09, 0);
  escrever(neg, "negatoscopio_tela", (c, W, H) => {
    if (o.raioX) return o.raioX(c, W, H);
    c.fillStyle = "#a9cfe0"; c.fillRect(0, 0, W, H);
    const filme = (x: number, w: number) => { const gr = c.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, "#10202f"); gr.addColorStop(1, "#0a1522"); c.fillStyle = gr; c.fillRect(x, H * 0.07, w, H * 0.86); };
    const rr = (x: number, y: number, w: number, h: number, r: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
    filme(W * 0.03, W * 0.56); filme(W * 0.63, W * 0.34);
    // o raio-x do Claude, com a pasta dentro
    const bx = W * 0.14, by = H * 0.2, bw = W * 0.34, bh = H * 0.42; c.fillStyle = "rgba(150,205,230,0.3)"; c.strokeStyle = "rgba(200,235,250,0.85)"; c.lineWidth = H * 0.014;
    rr(bx, by, bw, bh, H * 0.08); c.fill(); c.stroke(); for (let k = 0; k < 4; k++) { rr(bx + bw * (0.1 + k * 0.235), by + bh, bw * 0.09, H * 0.17, H * 0.02); c.fill(); c.stroke(); } for (const x of [bx - W * 0.045, bx + bw]) { rr(x, by + bh * 0.4, W * 0.045, H * 0.1, H * 0.02); c.fill(); c.stroke(); }
    c.fillStyle = "#0a1522"; for (const x of [0.2, 0.7]) { rr(bx + bw * x, by + bh * 0.12, bw * 0.09, bh * 0.24, H * 0.012); c.fill(); }
    c.fillStyle = "rgba(235,250,255,0.95)"; const px = bx + bw * 0.28, py = by + bh * 0.5, pw = bw * 0.44, ph = bh * 0.38; rr(px, py - ph * 0.16, pw * 0.42, ph * 0.3, H * 0.012); c.fill(); rr(px, py, pw, ph, H * 0.014); c.fill();
    // as costelas do outro filme
    c.strokeStyle = "rgba(205,232,245,0.8)"; c.lineCap = "round"; c.lineWidth = H * 0.026; const cx = W * 0.8; c.beginPath(); c.moveTo(cx, H * 0.16); c.lineTo(cx, H * 0.84); c.stroke(); c.lineWidth = H * 0.018;
    for (let k = 0; k < 6; k++) for (const s of [-1, 1]) { c.beginPath(); c.moveTo(cx, H * (0.22 + k * 0.085)); c.quadraticCurveTo(cx + s * W * 0.15, H * (0.2 + k * 0.085), cx + s * W * 0.11, H * (0.31 + k * 0.085)); c.stroke(); }
  });
  pe("mesa_escritorio", 4.1, 0, Z + 0.62, 0, [2.3, 1.2]); pe("luminaria_mesa", 4.7, 0.75, Z + 0.55, -0.5); pe("pilha_processos", 3.6, 0.75, Z + 0.55, 0.25, undefined, 0.7); pe("xicara", 4.1, 0.75, Z + 0.75, 0.6);
  pe("balanca_medica", 1.95, 0, Z + 0.55, -0.15, [0.9, 1.0]); pe("esqueleto", 2.78, 0, Z + 0.6, -0.3, [0.8, 0.8], 1.12);
  // os diplomas nas laterais
  const diploma = (x: number, y: number, z: number, ry: number) => quadro(0.62, 0.46, x, y, z, ry, (c, W, H) => { c.fillStyle = "#d3ccb8"; c.fillRect(0, 0, W, H); c.strokeStyle = "#8a7a52"; c.lineWidth = 6; c.strokeRect(16, 16, W - 32, H - 32); c.fillStyle = "#3f3a30"; c.fillRect(W * 0.28, H * 0.22, W * 0.44, H * 0.07); for (let k = 0; k < 4; k++) c.fillRect(W * (0.2 + k * 0.03), H * (0.4 + k * 0.09), W * (0.6 - k * 0.06), H * 0.025); c.fillStyle = "#a2382c"; c.beginPath(); c.arc(W * 0.78, H * 0.78, H * 0.08, 0, 7); c.fill(); }, "#3a2c22");
  for (let k = 0; k < 3; k++) { diploma(-X + 0.03, 1.95 + (k % 2) * 0.3, -2.0 + k * 0.85, Math.PI / 2); diploma(X - 0.03, 1.95 + (k % 2) * 0.3, -2.0 + k * 0.85, -Math.PI / 2); }

  // as luzes: as luminárias do teto (a fonte à vista), o frio do raio-x e o abajur da mesa
  const tubo = new THREE.MeshStandardMaterial({ color: "#eef3f5", emissive: new THREE.Color("#dfeaf2"), emissiveIntensity: 1.1, roughness: 0.4 });
  for (const p of [[-1.7, Z + 1.5], [1.7, Z + 1.5], [-3.6, -0.4], [3.7, -0.4]] as [number, number][]) {
    const cx = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.07, 0.34), bran), lz = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.03, 0.26), tubo); cx.position.set(p[0], A - 0.04, p[1]); lz.position.set(p[0], A - 0.085, p[1]); for (const m of [cx, lz]) { m.layers.set(NOINK); g.add(m); }
    const l = new THREE.PointLight("#fff0da", 6.5, 6, 1.4); l.position.set(p[0], A - 0.5, p[1]); g.add(l);
  }
  const frio = new THREE.PointLight("#9fdcff", 6, 4, 1.4); frio.position.set(4.05, 2.1, Z + 0.7); g.add(frio);
  const abaj = new THREE.PointLight("#ffcf8f", 2.2, 2, 1.5); abaj.position.set(4.6, 1.15, Z + 0.75); g.add(abaj);
  const poeira = new PoeiraNoAr([[-3.0, 0, Z + 1.5], [0.9, 0, Z + 1.5]], { porCentro: 18, raio: 1.1, altura: 2.4, cor: "#e6eefa" }); g.add(poeira.grupo);
  return { grupo: g, posar: (f: number) => poeira.posar(f) };
};

// ---------------- a loja de conveniência (2026-12-21) ----------------
/**
 * A loja de conveniência 24 horas, de madrugada: parede petróleo com as faixas da loja, piso xadrez, a geladeira de bebidas
 * acesa no centro, com o letreiro; à esquerda, a vitrine para a rua, o neon "24h", a gôndola e o freezer; à direita, o relógio,
 * o cardápio aceso e o balcão com o caixa, a estufa e a raspadinha. Use com LOOKS.conveniencia e `aoRaio: 0.6`.
 *  - `letreiro`: o texto aceso em cima da geladeira ("ABERTO 24 HORAS").
 *  - `hora`: o relógio da parede ([3, 12]).
 * Devolve { grupo, posar(f) }: chame posar(f) a cada quadro (a poeira e o neon).
 */
export const conveniencia = (kit: Kit, o: { letreiro?: string; hora?: [number, number] } = {}) => {
  const g = new THREE.Group(), R = rng(73);
  const X = 5.2, Z = -3.2, Zf = 8, A = 3.7;
  const plano = (w: number, h: number, mat: THREE.Material, p: V3, rot: V3 = [0, 0, 0]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(...p); m.rotation.set(...rot); m.layers.set(NOINK); g.add(m); return m; };
  // o piso: xadrez de vinil, creme e petróleo, riscado de tanto passar gente
  const xadrez = tex(1024, 1024, (c) => {
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const v = R() * 10 - 5; c.fillStyle = `rgb(${((i + j) % 2 ? [122, 118, 106] : [50, 78, 84]).map((n) => n + v).join(",")})`; c.fillRect(i * 256, j * 256, 256, 256); }
    for (let i = 0; i < 7000; i++) { c.fillStyle = `rgba(${R() > 0.5 ? "245,250,250" : "0,0,0"},${0.02 + R() * 0.04})`; c.fillRect(R() * 1024, R() * 1024, 2 + R() * 5, 2 + R() * 5); }
    c.strokeStyle = "rgba(24,32,36,0.55)"; c.lineWidth = 4; for (let i = 0; i <= 4; i++) { c.beginPath(); c.moveTo(i * 256, 0); c.lineTo(i * 256, 1024); c.moveTo(0, i * 256); c.lineTo(1024, i * 256); c.stroke(); }
    for (let i = 0; i < 34; i++) { c.strokeStyle = `rgba(${R() > 0.5 ? "240,245,245" : "10,14,16"},${0.03 + R() * 0.05})`; c.lineWidth = 1 + R() * 3; c.beginPath(); let x = R() * 1024, y = R() * 1024; c.moveTo(x, y); for (let k = 0; k < 4; k++) { x += (R() - 0.5) * 260; y += (R() - 0.5) * 260; c.lineTo(x, y); } c.stroke(); }
  });
  xadrez.wrapS = xadrez.wrapT = THREE.RepeatWrapping; xadrez.repeat.set((2 * X) / 2.0, (Zf - Z) / 2.0);
  plano(2 * X, Zf - Z, new THREE.MeshStandardMaterial({ map: xadrez, roughness: 0.42 }), [0, 0, (Zf + Z) / 2], [-Math.PI / 2, 0, 0]).receiveShadow = true;
  // a parede: petróleo, com as três faixas da loja (vermelha, amarela, vermelha) e o rodapé
  const mapaParede = (largura: number) => {
    const r2 = rng(29);
    const t = tex(1024, 1578, (c) => {
      const W = 1024, H = 1578, y0 = H * (1 - 2.62 / A);
      c.fillStyle = "#31565c"; c.fillRect(0, 0, W, H);
      for (let i = 0; i < 9000; i++) { c.fillStyle = `rgba(${r2() > 0.5 ? "235,250,250" : "0,0,0"},${0.012 + r2() * 0.025})`; c.fillRect(r2() * W, r2() * H, 4, 4); }
      for (let i = 0; i < 14; i++) { const x = r2() * W, y = r2() * H, q = 80 + r2() * 170, gr = c.createRadialGradient(x, y, 4, x, y, q); gr.addColorStop(0, "rgba(6,16,20,0.16)"); gr.addColorStop(1, "rgba(6,16,20,0)"); c.fillStyle = gr; c.fillRect(0, 0, W, H); }
      c.fillStyle = "#97362a"; c.fillRect(0, y0, W, 60); c.fillStyle = "#b98f30"; c.fillRect(0, y0 + 68, W, 24); c.fillStyle = "#97362a"; c.fillRect(0, y0 + 100, W, 14);
      c.fillStyle = "rgba(255,255,255,0.12)"; c.fillRect(0, y0, W, 5);
      c.fillStyle = "#1d3136"; c.fillRect(0, H - 56, W, 56);
      const es = c.createLinearGradient(0, 0, 0, H * 0.28); es.addColorStop(0, "rgba(4,10,14,0.55)"); es.addColorStop(1, "rgba(4,10,14,0)"); c.fillStyle = es; c.fillRect(0, 0, W, H * 0.28);
    });
    t.wrapS = THREE.RepeatWrapping; t.repeat.set(largura / 2.4, 1); return t;
  };
  const parede = (w: number, p: V3, ry: number) => { plano(w, A, new THREE.MeshStandardMaterial({ map: mapaParede(w), roughness: 0.8 }), p, [0, ry, 0]).receiveShadow = true; };
  parede(2 * X, [0, A / 2, Z], 0); parede(Zf - Z, [-X, A / 2, (Zf + Z) / 2], Math.PI / 2); parede(Zf - Z, [X, A / 2, (Zf + Z) / 2], -Math.PI / 2);
  // o forro de placas
  const forro = tex(512, 512, (c) => { c.fillStyle = "#4d5a5e"; c.fillRect(0, 0, 512, 512); c.strokeStyle = "#2f393c"; c.lineWidth = 12; c.strokeRect(0, 0, 512, 512); for (let i = 0; i < 500; i++) { c.fillStyle = `rgba(16,22,26,${0.1 + R() * 0.2})`; c.fillRect(R() * 512, R() * 512, 4, 4); } });
  forro.wrapS = forro.wrapT = THREE.RepeatWrapping; forro.repeat.set((2 * X) / 0.9, (Zf - Z) / 0.9);
  plano(2 * X, Zf - Z, new THREE.MeshStandardMaterial({ map: forro, roughness: 0.95 }), [0, A, (Zf + Z) / 2], [Math.PI / 2, 0, 0]);

  // as coisas: fora do contorno e sem sombra do sol; a mancha de contato segura cada uma no chão
  const mancha = tex(128, 128, (c) => { const r = c.createRadialGradient(64, 64, 8, 64, 64, 64); r.addColorStop(0, "rgba(0,0,0,0.75)"); r.addColorStop(0.6, "rgba(0,0,0,0.45)"); r.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = r; c.fillRect(0, 0, 128, 128); });
  const quieta = (ob: THREE.Object3D) => ob.traverse((x) => { const m = x as THREE.Mesh; if (m.isMesh) { m.castShadow = false; m.layers.set(NOINK); } });
  const pe = (n: string, x: number, y: number, z: number, ry = 0, sombra?: [number, number], esc = 1) => {
    const p = peca(kit, n, esc !== 1 ? { escala: esc } : {}); p.position.set(x, y, z); p.rotation.y = ry; quieta(p); g.add(p);
    if (sombra) plano(...sombra, new THREE.MeshBasicMaterial({ map: mancha, transparent: true, depthWrite: false }), [x, 0.01, z], [-Math.PI / 2, 0, ry]);
    return p;
  };
  const quadro = (w: number, h: number, x: number, y: number, z: number, ry: number, des: (c: CanvasRenderingContext2D, W: number, H: number) => void, mol = "#20282c") => { const q = cartaz(w, h, des, mol); q.position.set(x, y, z); q.rotation.y = ry; quieta(q); g.add(q); return q; };
  // letreiro aceso: a mesma placa, com a cor própria (não depende da luz da cena)
  const aceso = (q: THREE.Group, k: number) => q.traverse((x) => { const m = x as THREE.Mesh; const mt = m.material as THREE.MeshStandardMaterial; if (m.isMesh && mt.map) { mt.emissive = new THREE.Color("#ffffff"); mt.emissiveMap = mt.map; mt.emissiveIntensity = k; } });

  // o centro: a geladeira acesa e o letreiro
  pe("geladeira_bebidas", 0, 0, Z + 0.42, 0, [3.8, 1.5]);
  aceso(quadro(2.7, 0.5, 0, 2.86, Z + 0.1, 0, (c, W, H) => {
    c.fillStyle = "#a83224"; c.fillRect(0, 0, W, H); c.fillStyle = "#e2b13a"; c.fillRect(0, H * 0.86, W, H * 0.14);
    c.fillStyle = "#fff3dc"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `900 ${H * 0.5}px "Inter", sans-serif`; c.fillText(o.letreiro ?? "ABERTO 24 HORAS", W / 2, H * 0.46);
  }), 0.62);
  // a esquerda: a vitrine para a rua, o neon, a gôndola e o freezer
  const pais = paisagem(2.3, 1.8, "noite", 11); pais.position.set(-3.7, 1.85, Z + 0.012); (pais.material as THREE.MeshBasicMaterial).color.setRGB(1.35, 1.35, 1.6); quieta(pais); g.add(pais);
  const alu = new THREE.MeshStandardMaterial({ color: "#7f8a8e", roughness: 0.45, metalness: 0.4 });
  const pau = (w: number, h: number, x: number, y: number, pz = 0.12) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, pz), alu); m.position.set(x, y, Z + 0.06); m.layers.set(NOINK); g.add(m); };
  for (const dx of [-1.18, 0, 1.18]) pau(0.08, 1.9, -3.7 + dx, 1.85); for (const y of [0.92, 2.78]) pau(2.44, 0.09, -3.7, y, 0.15);
  const neon = tex(640, 1024, (c) => {
    c.clearRect(0, 0, 640, 1024); c.lineJoin = c.lineCap = "round"; c.textAlign = "center"; c.textBaseline = "middle";
    const tubo = (cor: string, des: () => void) => { for (const [w, a, b] of [[34, 0.16, 42], [20, 0.4, 22], [11, 1, 8]] as [number, number, number][]) { c.globalAlpha = a; c.strokeStyle = cor; c.shadowColor = cor; c.shadowBlur = b; c.lineWidth = w; des(); } c.globalAlpha = 1; c.shadowBlur = 0; c.strokeStyle = "rgba(255,250,245,0.95)"; c.lineWidth = 4; des(); };
    tubo("#ff4f86", () => { c.beginPath(); c.roundRect(64, 64, 512, 896, 90); c.stroke(); });
    c.font = '900 350px "Inter", sans-serif'; tubo("#38d6e8", () => { c.strokeText("24", 316, 330); c.strokeText("h", 320, 694); });
  });
  const nm = plano(0.6, 0.96, new THREE.MeshBasicMaterial({ map: neon, transparent: true, depthWrite: false, toneMapped: false }), [-2.66, 2.22, Z + 0.24]);
  pe("gondola_salgadinhos", -2.95, 0, Z + 0.72, 0.12, [2.4, 1.2]); pe("freezer_sorvete", -4.45, 0, -1.2, Math.PI / 2 - 0.15, [1.7, 1.2]);
  // a direita: o cardápio aceso, o relógio, o balcão com o caixa, a estufa, e a raspadinha
  aceso(quadro(2.1, 0.78, 3.75, 2.62, Z + 0.06, 0, (c, W, H) => {
    c.fillStyle = "#1c2a2e"; c.fillRect(0, 0, W, H); c.textBaseline = "middle"; c.font = `900 ${H * 0.17}px "Inter", sans-serif`;
    ([["CAFÉ", "4,00", "#f0d9a8"], ["COXINHA", "7,00", "#eab04a"], ["RASPADINHA", "9,00", "#8fd2e4"]] as [string, string, string][]).forEach(([a, b, cor], i) => { const y = H * (0.2 + i * 0.3); c.fillStyle = cor; c.textAlign = "left"; c.fillText(a, W * 0.07, y); c.textAlign = "right"; c.fillText(b, W * 0.93, y); });
  }), 0.5);
  const hr = o.hora ?? [3, 12];
  quadro(0.62, 0.62, 2.1, 2.62, Z + 0.06, 0, (c, W, H) => {
    c.fillStyle = "#20282c"; c.fillRect(0, 0, W, H); c.fillStyle = "#d9d6c8"; c.beginPath(); c.arc(W / 2, H / 2, W * 0.45, 0, 7); c.fill();
    c.strokeStyle = "#23282b"; c.lineCap = "round"; for (let k = 0; k < 12; k++) { const a = (k / 12) * Math.PI * 2; c.lineWidth = k % 3 ? 8 : 16; c.beginPath(); c.moveTo(W / 2 + Math.sin(a) * W * 0.4, H / 2 - Math.cos(a) * W * 0.4); c.lineTo(W / 2 + Math.sin(a) * W * 0.34, H / 2 - Math.cos(a) * W * 0.34); c.stroke(); }
    const mao = (v: number, l: number, w: number, cor: string) => { c.strokeStyle = cor; c.lineWidth = w; c.beginPath(); c.moveTo(W / 2, H / 2); c.lineTo(W / 2 + Math.sin(v * Math.PI * 2) * W * l, H / 2 - Math.cos(v * Math.PI * 2) * W * l); c.stroke(); };
    mao((hr[0] + hr[1] / 60) / 12, 0.22, 24, "#23282b"); mao(hr[1] / 60, 0.33, 15, "#23282b"); c.fillStyle = "#b43a2c"; c.beginPath(); c.arc(W / 2, H / 2, 16, 0, 7); c.fill();
  });
  const yB = 0.98;
  pe("balcao_loja", 3.45, 0, Z + 0.95, -0.06, [3.0, 1.5]);
  pe("maquina_raspadinha", 4.25, yB, Z + 0.98, -0.12); pe("estufa_salgados", 3.42, yB, Z + 1.0, -0.06);
  const cx = pe("caixa_registradora", 2.72, yB, Z + 1.0, 0.1); escrever(cx, "caixa_registradora_tela", (c, W, H) => { c.fillStyle = "#0f2f25"; c.fillRect(0, 0, W, H); c.fillStyle = "#7df0b4"; c.textAlign = "right"; c.textBaseline = "middle"; c.font = `700 ${H * 0.5}px "JetBrains Mono", monospace`; c.fillText("7,00", W * 0.92, H * 0.52); });

  // as luzes: os tubos do teto (a fonte à vista), o frio da geladeira, o rosa do neon e o quente da estufa
  const tuboL = new THREE.MeshStandardMaterial({ color: "#eef6f5", emissive: new THREE.Color("#dcf0f0"), emissiveIntensity: 1.1, roughness: 0.4 });
  for (const p of [[-1.7, Z + 1.5], [1.7, Z + 1.5], [-3.6, -0.4], [3.7, -0.4]] as [number, number][]) {
    const c1 = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.06, 0.24), alu), lz = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.035, 0.12), tuboL); c1.position.set(p[0], A - 0.04, p[1]); lz.position.set(p[0], A - 0.085, p[1]); for (const m of [c1, lz]) { m.layers.set(NOINK); g.add(m); }
    const l = new THREE.PointLight("#f2f1e2", 6, 6, 1.4); l.position.set(p[0], A - 0.5, p[1]); g.add(l);
  }
  const frio = new THREE.PointLight("#9fe6f5", 5, 3.6, 1.4); frio.position.set(0, 1.5, Z + 1.35); g.add(frio);
  const rosa = new THREE.PointLight("#ff6a9a", 3.2, 3, 1.5); rosa.position.set(-3.2, 2.1, Z + 0.7); g.add(rosa);
  const estufa = new THREE.PointLight("#ffb765", 2.4, 2, 1.5); estufa.position.set(3.4, 1.5, Z + 1.6); g.add(estufa);
  const poeira = new PoeiraNoAr([[-3.0, 0, Z + 1.7], [0.9, 0, Z + 1.7]], { porCentro: 16, raio: 1.1, altura: 2.4, cor: "#e2f2f2" }); g.add(poeira.grupo);
  // o neon falha de vez em quando, sem piscar forte
  return { grupo: g, posar: (f: number) => { poeira.posar(f); const m = nm.material as THREE.MeshBasicMaterial; const q = f % 190; m.opacity = q > 150 && q < 154 ? 0.72 : 1; } };
};

// ---------------- a barbearia (2026-12-21) ----------------
/**
 * A barbearia no começo da noite: parede azul-marinho com azulejo até a cintura, piso xadrez, a bancada com frascos e toalhas,
 * os dois espelhos com lâmpadas e o letreiro aceso no centro; à esquerda, a vitrine para a rua, o poste listrado que gira e a
 * segunda cadeira; à direita, a tabela de preços, o banco de espera e a planta. Use com LOOKS.barbearia e `aoRaio: 0.6`.
 *  - `letreiro`: o texto aceso em cima dos espelhos ("BARBEARIA").
 *  - `precos`: as linhas da tabela.
 * Devolve { grupo, posar(f) }: chame posar(f) a cada quadro (a poeira e o poste). As peças de cena (cadeira_barbeiro,
 * capa_barbeiro, tesoura_barbeiro, espelho_mao, degrau_barbeiro) ficam por conta do cena.tsx.
 */
export const barbearia = (kit: Kit, o: { letreiro?: string; precos?: [string, string][] } = {}) => {
  const g = new THREE.Group(), R = rng(91);
  const X = 5.2, Z = -3.2, Zf = 8, A = 3.7;
  const plano = (w: number, h: number, mat: THREE.Material, p: V3, rot: V3 = [0, 0, 0]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(...p); m.rotation.set(...rot); m.layers.set(NOINK); g.add(m); return m; };
  // o piso: xadrez de ladrilho, creme e grafite, gasto de tanto varrer
  const xadrez = tex(1024, 1024, (c) => {
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const v = R() * 10 - 5; c.fillStyle = `rgb(${((i + j) % 2 ? [148, 138, 120] : [44, 46, 54]).map((n) => n + v).join(",")})`; c.fillRect(i * 256, j * 256, 256, 256); }
    for (let i = 0; i < 7000; i++) { c.fillStyle = `rgba(${R() > 0.5 ? "250,245,235" : "0,0,0"},${0.02 + R() * 0.04})`; c.fillRect(R() * 1024, R() * 1024, 2 + R() * 5, 2 + R() * 5); }
    c.strokeStyle = "rgba(24,24,28,0.6)"; c.lineWidth = 5; for (let i = 0; i <= 4; i++) { c.beginPath(); c.moveTo(i * 256, 0); c.lineTo(i * 256, 1024); c.moveTo(0, i * 256); c.lineTo(1024, i * 256); c.stroke(); }
    for (let i = 0; i < 26; i++) { c.strokeStyle = `rgba(${R() > 0.5 ? "250,245,235" : "10,10,12"},${0.03 + R() * 0.05})`; c.lineWidth = 1 + R() * 3; c.beginPath(); let x = R() * 1024, y = R() * 1024; c.moveTo(x, y); for (let k = 0; k < 4; k++) { x += (R() - 0.5) * 260; y += (R() - 0.5) * 260; c.lineTo(x, y); } c.stroke(); }
  });
  xadrez.wrapS = xadrez.wrapT = THREE.RepeatWrapping; xadrez.repeat.set((2 * X) / 1.6, (Zf - Z) / 1.6);
  plano(2 * X, Zf - Z, new THREE.MeshStandardMaterial({ map: xadrez, roughness: 0.4 }), [0, 0, (Zf + Z) / 2], [-Math.PI / 2, 0, 0]).receiveShadow = true;
  // a parede: azul-marinho em cima, um friso de latão e o azulejo embaixo
  const mapaParede = (largura: number) => {
    const r2 = rng(37);
    const t = tex(1024, 1578, (c) => {
      const W = 1024, H = 1578, y0 = H * (1 - 1.42 / A);
      c.fillStyle = "#2a3850"; c.fillRect(0, 0, W, H);
      for (let i = 0; i < 9000; i++) { c.fillStyle = `rgba(${r2() > 0.5 ? "235,240,250" : "0,0,0"},${0.012 + r2() * 0.025})`; c.fillRect(r2() * W, r2() * H, 4, 4); }
      for (let i = 0; i < 14; i++) { const x = r2() * W, y = r2() * H * 0.6, q = 80 + r2() * 170, gr = c.createRadialGradient(x, y, 4, x, y, q); gr.addColorStop(0, "rgba(6,10,20,0.16)"); gr.addColorStop(1, "rgba(6,10,20,0)"); c.fillStyle = gr; c.fillRect(0, 0, W, y0); }
      const al = 52, la = 128;
      for (let j = 0; y0 + j * al < H; j++) for (let i = -1; i < 9; i++) { const v = r2() * 12 - 6; c.fillStyle = `rgb(${[74, 92, 112].map((n) => n + v).join(",")})`; c.fillRect(i * la + (j % 2) * la / 2 + 2, y0 + j * al + 2, la - 4, al - 4); c.fillStyle = "rgba(255,255,255,0.09)"; c.fillRect(i * la + (j % 2) * la / 2 + 4, y0 + j * al + 4, la - 8, 5); }
      c.fillStyle = "#a27a3e"; c.fillRect(0, y0 - 26, W, 26); c.fillStyle = "rgba(255,240,200,0.35)"; c.fillRect(0, y0 - 24, W, 6);
      c.fillStyle = "#1a2231"; c.fillRect(0, H - 56, W, 56);
      const es = c.createLinearGradient(0, 0, 0, H * 0.28); es.addColorStop(0, "rgba(4,7,14,0.55)"); es.addColorStop(1, "rgba(4,7,14,0)"); c.fillStyle = es; c.fillRect(0, 0, W, H * 0.28);
    });
    t.wrapS = THREE.RepeatWrapping; t.repeat.set(largura / 2.4, 1); return t;
  };
  const parede = (w: number, p: V3, ry: number) => { plano(w, A, new THREE.MeshStandardMaterial({ map: mapaParede(w), roughness: 0.7 }), p, [0, ry, 0]).receiveShadow = true; };
  parede(2 * X, [0, A / 2, Z], 0); parede(Zf - Z, [-X, A / 2, (Zf + Z) / 2], Math.PI / 2); parede(Zf - Z, [X, A / 2, (Zf + Z) / 2], -Math.PI / 2);
  plano(2 * X, Zf - Z, new THREE.MeshStandardMaterial({ color: "#39414f", roughness: 0.95 }), [0, A, (Zf + Z) / 2], [Math.PI / 2, 0, 0]);

  // as coisas: fora do contorno e sem sombra do sol; a mancha de contato segura cada uma no chão
  const mancha = tex(128, 128, (c) => { const r = c.createRadialGradient(64, 64, 8, 64, 64, 64); r.addColorStop(0, "rgba(0,0,0,0.75)"); r.addColorStop(0.6, "rgba(0,0,0,0.45)"); r.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = r; c.fillRect(0, 0, 128, 128); });
  const quieta = (ob: THREE.Object3D) => ob.traverse((x) => { const m = x as THREE.Mesh; if (m.isMesh) { m.castShadow = false; m.layers.set(NOINK); } });
  const pe = (n: string, x: number, y: number, z: number, ry = 0, sombra?: [number, number], esc = 1) => {
    const p = peca(kit, n, esc !== 1 ? { escala: esc } : {}); p.position.set(x, y, z); p.rotation.y = ry; quieta(p); g.add(p);
    if (sombra) plano(...sombra, new THREE.MeshBasicMaterial({ map: mancha, transparent: true, depthWrite: false }), [x, 0.01, z], [-Math.PI / 2, 0, ry]);
    return p;
  };
  const quadro = (w: number, h: number, x: number, y: number, z: number, ry: number, des: (c: CanvasRenderingContext2D, W: number, H: number) => void, mol = "#4a2d1c") => { const q = cartaz(w, h, des, mol); q.position.set(x, y, z); q.rotation.y = ry; quieta(q); g.add(q); return q; };
  const aceso = (q: THREE.Group, k: number) => q.traverse((x) => { const m = x as THREE.Mesh; const mt = m.material as THREE.MeshStandardMaterial; if (m.isMesh && mt.map) { mt.emissive = new THREE.Color("#ffffff"); mt.emissiveMap = mt.map; mt.emissiveIntensity = k; } });

  // o centro: a bancada, os dois espelhos com o reflexo da sala e o letreiro
  pe("bancada_barbeiro", 0, 0, Z + 0.34, 0, [4.2, 1.4]);
  for (const x of [-0.86, 0.86]) {
    const e = pe("espelho_lampadas", x, 1.12, Z + 0.06);
    escrever(e, "espelho_lampadas_tela", (c, W, H) => {
      const gr = c.createLinearGradient(0, 0, W, H); gr.addColorStop(0, "#53657f"); gr.addColorStop(0.5, "#33435a"); gr.addColorStop(1, "#222d40"); c.fillStyle = gr; c.fillRect(0, 0, W, H);
      c.fillStyle = "rgba(20,26,38,0.6)"; c.fillRect(0, H * 0.72, W, H * 0.28);
      for (const [px, py, q, a] of [[0.3, 0.2, 0.2, 0.5], [0.74, 0.26, 0.15, 0.4]] as [number, number, number, number][]) { const l = c.createRadialGradient(W * px, H * py, 2, W * px, H * py, W * q); l.addColorStop(0, `rgba(255,222,165,${a})`); l.addColorStop(1, "rgba(255,222,165,0)"); c.fillStyle = l; c.fillRect(0, 0, W, H); }
      c.fillStyle = "rgba(235,242,255,0.1)"; c.beginPath(); c.moveTo(W * 0.08, H); c.lineTo(W * 0.42, 0); c.lineTo(W * 0.6, 0); c.lineTo(W * 0.26, H); c.fill();
    }, 900);
  }
  aceso(quadro(2.5, 0.5, 0, 2.98, Z + 0.1, 0, (c, W, H) => {
    c.fillStyle = "#7d2722"; c.fillRect(0, 0, W, H); c.strokeStyle = "#d9b26a"; c.lineWidth = 9; c.strokeRect(14, 14, W - 28, H - 28);
    c.fillStyle = "#ffeccb"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `900 ${H * 0.54}px "Inter", sans-serif`; c.fillText(o.letreiro ?? "BARBEARIA", W / 2, H * 0.53);
  }), 0.6);
  // a esquerda: a vitrine para a rua, o poste listrado e a segunda cadeira
  const pais = paisagem(2.0, 1.9, "noite", 17); pais.position.set(-3.95, 1.85, Z + 0.012); (pais.material as THREE.MeshBasicMaterial).color.setRGB(1.35, 1.35, 1.6); quieta(pais); g.add(pais);
  const mad = new THREE.MeshStandardMaterial({ color: "#5a3622", roughness: 0.6 });
  const pau = (w: number, h: number, x: number, y: number, pz = 0.12) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, pz), mad); m.position.set(x, y, Z + 0.06); m.layers.set(NOINK); g.add(m); };
  for (const dx of [-1.03, 0, 1.03]) pau(0.08, 2.0, -3.95 + dx, 1.85); for (const y of [0.88, 2.84]) pau(2.16, 0.1, -3.95, y, 0.16);
  pe("poste_barbeiro", -2.4, 1.45, Z + 0.32);
  const listra = tex(256, 512, (c) => {
    c.fillStyle = "#e9e3d6"; c.fillRect(0, 0, 256, 512);
    for (let k = -2; k < 6; k++) for (const [cor, d] of [["#b4342b", 0], ["#33508f", 64]] as [string, number][]) { const y = k * 128 + d; c.fillStyle = cor; c.beginPath(); c.moveTo(0, y); c.lineTo(256, y + 128); c.lineTo(256, y + 128 + 34); c.lineTo(0, y + 34); c.fill(); }
  });
  listra.wrapS = listra.wrapT = THREE.RepeatWrapping;
  const tubo = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.72, 32, 1, true), new THREE.MeshStandardMaterial({ map: listra, emissive: new THREE.Color("#ffffff"), emissiveMap: listra, emissiveIntensity: 0.5, roughness: 0.3 }));
  tubo.position.set(-2.4, 2.0, Z + 0.32); tubo.layers.set(NOINK); g.add(tubo);
  pe("cadeira_barbeiro", -3.35, 0, Z + 1.5, 0.65, [1.7, 1.6]);
  // a direita: a tabela de preços, o banco de espera e a planta
  aceso(quadro(1.7, 1.2, 3.45, 2.3, Z + 0.06, 0, (c, W, H) => {
    c.fillStyle = "#20242c"; c.fillRect(0, 0, W, H); c.textBaseline = "middle"; c.font = `900 ${H * 0.13}px "Inter", sans-serif`;
    (o.precos ?? [["CORTE", "40"], ["BARBA", "30"], ["PEZINHO", "15"]]).forEach(([a, b], i) => { const y = H * (0.22 + i * 0.28); c.fillStyle = i ? "#e8dcc4" : "#e3b25c"; c.textAlign = "left"; c.fillText(a, W * 0.1, y); c.textAlign = "right"; c.fillText(b, W * 0.9, y); });
  }), 0.4);
  pe("banco", 3.4, 0, Z + 0.75, 0, [2.4, 1.0]); pe("vaso_planta", 4.7, 0, Z + 0.8, 0.3, [1.0, 1.0], 1.2);

  // as luzes: as cúpulas penduradas (a fonte à vista), o quente dos espelhos e o frio da rua
  for (const [x, z] of [[-1.75, Z + 1.7], [1.75, Z + 1.7]] as [number, number][]) { pe("luminaria_pendente", x, 2.55, z); const l = new THREE.PointLight("#ffdca8", 7, 6, 1.4); l.position.set(x, 2.35, z); g.add(l); }
  for (const x of [-3.6, 3.7]) { const l = new THREE.PointLight("#ffe2ba", 5, 6, 1.4); l.position.set(x, 3.1, -0.4); g.add(l); }
  const quente = new THREE.PointLight("#ffcf8c", 6, 4, 1.4); quente.position.set(0, 2.0, Z + 1.0); g.add(quente);
  const rua = new THREE.PointLight("#8fb0ff", 3.5, 3.2, 1.5); rua.position.set(-3.95, 2.0, Z + 0.8); g.add(rua);
  const poeira = new PoeiraNoAr([[-3.0, 0, Z + 1.7], [0.9, 0, Z + 1.7]], { porCentro: 16, raio: 1.1, altura: 2.4, cor: "#ffeccb" }); g.add(poeira.grupo);
  return { grupo: g, posar: (f: number) => { poeira.posar(f); listra.offset.y = (f * 0.004) % 1; } };
};

// ---------------- o restaurante (2026-12-21) ----------------
/**
 * O restaurante à luz de velas: parede verde-garrafa com lambri de nogueira, piso de madeira em espinha, a adega acesa e o
 * letreiro no centro; à esquerda, a janela com cortina para a rua e uma mesa posta; à direita, os quadros, outra mesa e a planta.
 * Use com LOOKS.restaurante e `aoRaio: 0.6`.
 *  - `letreiro`: o texto aceso em cima da adega ("CANTINA").
 * Devolve { grupo, posar(f) }: chame posar(f) a cada quadro (a poeira e as velas do fundo). As peças de cena (mesa_restaurante,
 * cadeira_restaurante, castical, taca_restaurante, prato_posto, vaso_rosa, conta_restaurante) ficam por conta do cena.tsx.
 */
export const restaurante = (kit: Kit, o: { letreiro?: string } = {}) => {
  const g = new THREE.Group(), R = rng(57);
  const X = 5.2, Z = -3.2, Zf = 8, A = 3.7;
  const plano = (w: number, h: number, mat: THREE.Material, p: V3, rot: V3 = [0, 0, 0]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(...p); m.rotation.set(...rot); m.layers.set(NOINK); g.add(m); return m; };
  // o piso: tacos em espinha de peixe, cada um num tom
  const taco = tex(1024, 1024, (c) => {
    c.fillStyle = "#3a2619"; c.fillRect(0, 0, 1024, 1024);
    const l = 256, w = 64;
    const um = (x: number, y: number, deitado: boolean) => { const v = 0.82 + R() * 0.36, [W, H] = deitado ? [l, w] : [w, l]; c.fillStyle = `rgb(${[104, 68, 43].map((n) => Math.round(n * v)).join(",")})`; c.fillRect(x + 1.5, y + 1.5, W - 3, H - 3); for (let k = 0; k < 9; k++) { c.fillStyle = `rgba(${R() > 0.5 ? "255,220,180" : "10,5,0"},${0.03 + R() * 0.05})`; if (deitado) c.fillRect(x + 3, y + 4 + R() * (H - 10), W - 6, 1 + R() * 2); else c.fillRect(x + 4 + R() * (W - 10), y + 3, 1 + R() * 2, H - 6); } };
    for (let d = -20; d < 36; d++) for (let k = -6; k < 8; k++) { const x = d * w + k * l * 1.0, y = d * w - k * l; um(x, y, true); um(x + l, y - l + w, false); }
  });
  taco.wrapS = taco.wrapT = THREE.RepeatWrapping; taco.repeat.set((2 * X) / 2.0, (Zf - Z) / 2.0);
  plano(2 * X, Zf - Z, new THREE.MeshStandardMaterial({ map: taco, roughness: 0.5 }), [0, 0, (Zf + Z) / 2], [-Math.PI / 2, 0, 0]).receiveShadow = true;
  // a parede: verde-garrafa em cima, o friso e o lambri de nogueira embaixo
  const mapaParede = (largura: number) => {
    const r2 = rng(41);
    const t = tex(1024, 1578, (c) => {
      const W = 1024, H = 1578, y0 = H * (1 - 1.2 / A);
      c.fillStyle = "#2c4a3f"; c.fillRect(0, 0, W, H);
      for (let i = 0; i < 9000; i++) { c.fillStyle = `rgba(${r2() > 0.5 ? "235,250,240" : "0,0,0"},${0.012 + r2() * 0.025})`; c.fillRect(r2() * W, r2() * H, 4, 4); }
      for (let i = 0; i < 14; i++) { const x = r2() * W, y = r2() * H * 0.6, q = 80 + r2() * 170, gr = c.createRadialGradient(x, y, 4, x, y, q); gr.addColorStop(0, "rgba(4,16,12,0.18)"); gr.addColorStop(1, "rgba(4,16,12,0)"); c.fillStyle = gr; c.fillRect(0, 0, W, y0); }
      c.fillStyle = "#4b2f20"; c.fillRect(0, y0, W, H - y0);
      for (let i = 0; i < 260; i++) { c.fillStyle = `rgba(${r2() > 0.5 ? "255,215,170" : "10,4,0"},${0.02 + r2() * 0.04})`; c.fillRect(0, y0 + r2() * (H - y0), W, 1 + r2() * 3); }
      for (let i = 0; i < 2; i++) { const x = i * 512 + 46, y = y0 + 74, w = 420, h = H - y0 - 180; c.fillStyle = "rgba(0,0,0,0.32)"; c.fillRect(x, y, w, h); c.fillStyle = "#5a3a28"; c.fillRect(x + 9, y + 9, w - 13, h - 13); c.fillStyle = "rgba(255,220,180,0.12)"; c.fillRect(x + 9, y + h - 8, w - 13, 4); }
      c.fillStyle = "#6d4730"; c.fillRect(0, y0 - 12, W, 34); c.fillStyle = "rgba(255,225,180,0.3)"; c.fillRect(0, y0 - 12, W, 5);
      c.fillStyle = "#2e1c13"; c.fillRect(0, H - 60, W, 60);
      const es = c.createLinearGradient(0, 0, 0, H * 0.28); es.addColorStop(0, "rgba(2,10,8,0.55)"); es.addColorStop(1, "rgba(2,10,8,0)"); c.fillStyle = es; c.fillRect(0, 0, W, H * 0.28);
    });
    t.wrapS = THREE.RepeatWrapping; t.repeat.set(largura / 2.4, 1); return t;
  };
  const parede = (w: number, p: V3, ry: number) => { plano(w, A, new THREE.MeshStandardMaterial({ map: mapaParede(w), roughness: 0.75 }), p, [0, ry, 0]).receiveShadow = true; };
  parede(2 * X, [0, A / 2, Z], 0); parede(Zf - Z, [-X, A / 2, (Zf + Z) / 2], Math.PI / 2); parede(Zf - Z, [X, A / 2, (Zf + Z) / 2], -Math.PI / 2);
  plano(2 * X, Zf - Z, new THREE.MeshStandardMaterial({ color: "#2f2a25", roughness: 0.95 }), [0, A, (Zf + Z) / 2], [Math.PI / 2, 0, 0]);

  // as coisas: fora do contorno e sem sombra do sol; a mancha de contato segura cada uma no chão
  const mancha = tex(128, 128, (c) => { const r = c.createRadialGradient(64, 64, 8, 64, 64, 64); r.addColorStop(0, "rgba(0,0,0,0.75)"); r.addColorStop(0.6, "rgba(0,0,0,0.45)"); r.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = r; c.fillRect(0, 0, 128, 128); });
  const quieta = (ob: THREE.Object3D) => ob.traverse((x) => { const m = x as THREE.Mesh; if (m.isMesh) { m.castShadow = false; m.layers.set(NOINK); } });
  const pe = (n: string, x: number, y: number, z: number, ry = 0, sombra?: [number, number], esc = 1) => {
    const p = peca(kit, n, esc !== 1 ? { escala: esc } : {}); p.position.set(x, y, z); p.rotation.y = ry; quieta(p); g.add(p);
    if (sombra) plano(...sombra, new THREE.MeshBasicMaterial({ map: mancha, transparent: true, depthWrite: false }), [x, 0.01, z], [-Math.PI / 2, 0, ry]);
    return p;
  };
  const quadro = (w: number, h: number, x: number, y: number, z: number, ry: number, des: (c: CanvasRenderingContext2D, W: number, H: number) => void, mol = "#6d4a2c") => { const q = cartaz(w, h, des, mol); q.position.set(x, y, z); q.rotation.y = ry; quieta(q); g.add(q); return q; };
  const aceso = (q: THREE.Group, k: number) => q.traverse((x) => { const m = x as THREE.Mesh; const mt = m.material as THREE.MeshStandardMaterial; if (m.isMesh && mt.map) { mt.emissive = new THREE.Color("#ffffff"); mt.emissiveMap = mt.map; mt.emissiveIntensity = k; } });

  // o centro: a adega e o letreiro
  pe("adega_parede", 0, 0, Z + 0.26, 0, [3.4, 1.2]);
  aceso(quadro(2.1, 0.5, 0, 2.92, Z + 0.1, 0, (c, W, H) => {
    c.fillStyle = "#5e1f28"; c.fillRect(0, 0, W, H); c.strokeStyle = "#d9b26a"; c.lineWidth = 9; c.strokeRect(14, 14, W - 28, H - 28);
    c.fillStyle = "#ffeccb"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `900 ${H * 0.54}px "Inter", sans-serif`; c.fillText(o.letreiro ?? "CANTINA", W / 2, H * 0.53);
  }), 0.6);
  // a janela para a rua, com a cortina de veludo
  const pais = paisagem(1.7, 1.9, "noite", 23); pais.position.set(-3.55, 1.95, Z + 0.012); (pais.material as THREE.MeshBasicMaterial).color.setRGB(1.3, 1.3, 1.55); quieta(pais); g.add(pais);
  const mad = new THREE.MeshStandardMaterial({ color: "#5a3826", roughness: 0.6 });
  const pau = (w: number, h: number, x: number, y: number, pz = 0.12) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, pz), mad); m.position.set(x, y, Z + 0.06); m.layers.set(NOINK); g.add(m); };
  for (const dx of [-0.88, 0, 0.88]) pau(0.07, 2.0, -3.55 + dx, 1.95); for (const y of [0.98, 1.95, 2.94]) pau(1.84, 0.08, -3.55, y, 0.14);
  const veludo = tex(256, 64, (c) => { for (let x = 0; x < 256; x++) { const v = 0.55 + 0.45 * Math.sin((x / 256) * Math.PI * 14); c.fillStyle = `rgb(${[122, 38, 48].map((n) => Math.round(n * (0.5 + 0.6 * v))).join(",")})`; c.fillRect(x, 0, 1, 64); } });
  const pano = new THREE.MeshStandardMaterial({ map: veludo, roughness: 0.9 });
  for (const s of [-1, 1]) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.42, 2.5, 0.1), pano); m.position.set(-3.55 + s * 1.02, 1.85, Z + 0.17); m.layers.set(NOINK); g.add(m); }
  { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 2.7, 16), new THREE.MeshStandardMaterial({ color: "#b98d4a", metalness: 0.6, roughness: 0.35 })); m.rotation.z = Math.PI / 2; m.position.set(-3.55, 3.14, Z + 0.17); m.layers.set(NOINK); g.add(m); }
  // as mesas do fundo, postas, cada uma com a sua vela
  const chamas: { c: THREE.Object3D; l: THREE.PointLight; s: number }[] = [];
  for (const [x, z, a] of [[-3.0, Z + 1.75, 0.5], [3.1, Z + 1.7, -0.4], [-4.2, 1.3, 1.1], [4.2, 1.2, -1.0]] as V3[]) {
    pe("mesa_redonda_restaurante", x, 0, z, 0, [1.9, 1.9]);
    for (const k of [0, Math.PI]) pe("cadeira_restaurante", x + Math.sin(a + k + Math.PI / 2) * 0.78, 0, z + Math.cos(a + k + Math.PI / 2) * 0.78, a + k + Math.PI * 1.5, [0.9, 0.9]);
    const v = pe("castical", x, 0.77, z); pe("taca_restaurante", x - 0.24, 0.77, z + 0.1); pe("taca_restaurante", x + 0.24, 0.77, z - 0.1);
    const l = new THREE.PointLight("#ffb866", 2.2, 2.6, 1.6); l.position.set(x, 1.3, z); g.add(l); chamas.push({ c: v.getObjectByName("castical_chama") ?? v, l, s: x * 3 });
  }
  // a direita: os quadros e a planta
  const natureza = (cor: string, frutas: [number, number, number, string][]) => (c: CanvasRenderingContext2D, W: number, H: number) => { c.fillStyle = cor; c.fillRect(0, 0, W, H); c.fillStyle = "rgba(0,0,0,0.28)"; c.fillRect(0, H * 0.7, W, H * 0.3); for (const [x, y, q, k] of frutas) { c.fillStyle = k; c.beginPath(); c.arc(W * x, H * y, H * q, 0, 7); c.fill(); c.fillStyle = "rgba(255,255,255,0.22)"; c.beginPath(); c.arc(W * x - H * q * 0.35, H * y - H * q * 0.35, H * q * 0.28, 0, 7); c.fill(); } };
  quadro(0.95, 0.75, 2.75, 2.5, Z + 0.05, 0, natureza("#3f3226", [[0.36, 0.6, 0.15, "#7d3226"], [0.54, 0.64, 0.13, "#8f6428"], [0.68, 0.6, 0.11, "#4d5e33"]]));
  quadro(0.7, 0.9, 3.95, 2.45, Z + 0.05, 0, natureza("#2a3a4a", [[0.42, 0.52, 0.13, "#8f7440"], [0.6, 0.58, 0.12, "#6d3128"]]));
  pe("vaso_planta", 4.7, 0, Z + 0.7, 0.3, [1.0, 1.0], 1.25); pe("vaso_planta", -4.75, 0, Z + 0.6, 1.2, [1.0, 1.0], 1.15);
  // as luzes: as arandelas (a fonte à vista), a adega acesa por dentro e o frio da janela
  for (const x of [-1.85, 1.85]) { pe("arandela", x, 1.95, Z + 0.16); const l = new THREE.PointLight("#ffcb8a", 5.5, 4.6, 1.4); l.position.set(x, 2.25, Z + 0.7); g.add(l); }
  for (const [x, z] of [[-1.7, Z + 1.9], [1.7, Z + 1.9]] as [number, number][]) { pe("luminaria_pendente", x, 2.6, z); const l = new THREE.PointLight("#ffd29a", 5, 5.5, 1.4); l.position.set(x, 2.4, z); g.add(l); }
  const ad = new THREE.PointLight("#ffbe78", 5, 3.4, 1.4); ad.position.set(0, 1.5, Z + 1.0); g.add(ad);
  const rua = new THREE.PointLight("#8fb0ff", 2.6, 3, 1.5); rua.position.set(-3.55, 2.0, Z + 0.8); g.add(rua);
  const poeira = new PoeiraNoAr([[-2.6, 0, Z + 1.7], [1.2, 0, Z + 1.7]], { porCentro: 16, raio: 1.1, altura: 2.4, cor: "#ffe2b4" }); g.add(poeira.grupo);
  return { grupo: g, posar: (f: number) => { poeira.posar(f); chamas.forEach(({ c, l, s }) => { const k = 1 + 0.07 * Math.sin(f * 0.31 + s) + 0.05 * Math.sin(f * 0.73 + s * 2); c.scale.set(1, k, 1); l.intensity = 2.2 * (0.96 + 0.04 * k); }); } };
};

// ---------------- o cinema (2026-12-22) ----------------
/**
 * A sala de cinema vazia: fileiras de veludo que sobem em degraus com fita de luz, a janela da projeção no alto, com o feixe
 * e a poeira passando por cima dos dois, paredes de tecido pregueado com arandelas e a placa de SAÍDA. A tela fica do lado da
 * câmera (z = 7,4): aparece num plano por trás deles. Use com LOOKS.cinema e `aoRaio: 0.6`.
 *  - `tela(c, W, H, f)`: desenha o que passa na tela no quadro f (1280 x 720). É redesenhada quando `posar` recebe `telaViva`.
 *  - `fila`: as poltronas da fileira deles, em x (padrão: de -2,8 a 2,8, com uma vazia no meio).
 * Devolve { grupo, posar(f, telaViva?) }: chame posar(f) a cada quadro (a poeira, o feixe e a tela). As peças de cena
 * (balde_pipoca, copo_refri) ficam por conta do cena.tsx.
 */
export const cinema = (kit: Kit, o: { tela?: (c: CanvasRenderingContext2D, W: number, H: number, f: number) => void; fila?: number[] } = {}) => {
  const g = new THREE.Group(), R = rng(64);
  const X = 4.6, Z = -4.7, Zf = 7.6, A = 4.9;
  const liso = (m: THREE.Mesh) => { m.layers.set(NOINK); g.add(m); return m; };
  const plano = (w: number, h: number, mat: THREE.Material, p: V3, rot: V3 = [0, 0, 0]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(...p); m.rotation.set(...rot); return liso(m); };
  const caixa = (w: number, h: number, d: number, mat: THREE.Material, p: V3) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(...p); m.receiveShadow = true; return liso(m); };
  // o carpete: azul-escuro com o desenho miúdo de cinema
  const carpete = tex(1024, 1024, (c) => {
    c.fillStyle = "#1c2036"; c.fillRect(0, 0, 1024, 1024);
    for (let i = 0; i < 16000; i++) { c.fillStyle = `rgba(${R() > 0.5 ? "190,200,255" : "0,0,0"},${0.02 + R() * 0.05})`; c.fillRect(R() * 1024, R() * 1024, 3, 3); }
    const cs = ["#5a2b48", "#2c4a6e", "#6b5a2e"];
    for (let i = 0; i < 90; i++) { c.save(); c.translate(R() * 1024, R() * 1024); c.rotate(R() * 6); c.strokeStyle = cs[i % 3]; c.lineWidth = 7; c.lineCap = "round"; c.beginPath(); if (i % 2) { c.arc(0, 0, 14 + R() * 14, 0, 3.6); } else { c.moveTo(-20, 0); c.quadraticCurveTo(0, -24, 20, 0); } c.stroke(); c.restore(); }
  });
  carpete.wrapS = carpete.wrapT = THREE.RepeatWrapping; carpete.repeat.set(4, 1.2);
  const chao = new THREE.MeshStandardMaterial({ map: carpete, roughness: 0.95 });
  const espelho = new THREE.MeshStandardMaterial({ color: "#14172a", roughness: 0.9 });
  const fita = new THREE.MeshStandardMaterial({ color: "#ffca7a", emissive: new THREE.Color("#ffb14e"), emissiveIntensity: 1.5, roughness: 0.6 });
  // os degraus: cada fileira 1,1 m atrás e 0,36 m acima; para a frente, desce
  const PASSO = 1.12, SOBE = 0.37;
  const quieta = (ob: THREE.Object3D) => ob.traverse((x) => { const m = x as THREE.Mesh; if (m.isMesh) { m.castShadow = false; m.layers.set(NOINK); } });
  const pe = (n: string, x: number, y: number, z: number, ry = 0, esc = 1) => { const p = peca(kit, n, esc !== 1 ? { escala: esc } : {}); p.position.set(x, y, z); p.rotation.y = ry; quieta(p); g.add(p); return p; };
  for (let k = -3; k <= 5; k++) { // k > 0: para a tela, descendo; k < 0: para trás, subindo
    const y = -k * SOBE, frente = k * PASSO + 0.62;
    caixa(2 * X, 0.5, PASSO, chao, [0, y - 0.25, frente - PASSO / 2]);
    if (k < 0) { plano(2 * X, SOBE, espelho, [0, y - SOBE / 2, frente + 0.002]); caixa(2 * X, 0.022, 0.02, fita, [0, y - 0.02, frente + 0.008]); }
    if (k === 0) continue;
    for (let i = -4; i <= 4; i++) pe("poltrona_cinema", i * 0.76 + (k % 2 ? 0.38 : 0), y, k * PASSO);
  }
  for (const x of o.fila ?? [-3.0, -2.25, 2.25, 3.0]) pe("poltrona_cinema", x, 0, 0);
  // as paredes: tecido pregueado, mais escuro em cima
  const pregas = tex(1024, 1024, (c) => {
    for (let x = 0; x < 1024; x++) { const v = 0.5 + 0.5 * Math.sin((x / 1024) * Math.PI * 2 * 14); c.fillStyle = `rgb(${[34, 40, 74].map((n) => Math.round(n * (0.5 + 0.75 * v))).join(",")})`; c.fillRect(x, 0, 1, 1024); }
    const e = c.createLinearGradient(0, 0, 0, 1024); e.addColorStop(0, "rgba(3,4,12,0.75)"); e.addColorStop(0.5, "rgba(3,4,12,0.1)"); e.addColorStop(1, "rgba(3,4,12,0.45)"); c.fillStyle = e; c.fillRect(0, 0, 1024, 1024);
  });
  pregas.wrapS = THREE.RepeatWrapping;
  const parede = (w: number, p: V3, ry: number) => { const t = pregas.clone(); t.repeat.set(w / 3.2, 1); t.needsUpdate = true; plano(w, A + 2.4, new THREE.MeshStandardMaterial({ map: t, roughness: 0.95 }), p, [0, ry, 0]); };
  parede(2 * X, [0, A / 2 - 0.4, Z], 0); parede(Zf - Z, [-X, A / 2 - 0.4, (Zf + Z) / 2], Math.PI / 2); parede(Zf - Z, [X, A / 2 - 0.4, (Zf + Z) / 2], -Math.PI / 2);
  plano(2 * X, Zf - Z, new THREE.MeshStandardMaterial({ color: "#0f1120", roughness: 1 }), [0, A, (Zf + Z) / 2], [Math.PI / 2, 0, 0]);
  // o fundo: a faixa da cabine, com a janela da projeção acesa no meio
  const mold = new THREE.MeshStandardMaterial({ color: "#0c0d17", roughness: 0.6 });
  caixa(1.0, 0.7, 0.1, mold, [0, 3.75, Z + 0.06]);
  const vidro = new THREE.MeshBasicMaterial({ color: "#e9f1ff", fog: false });
  plano(0.72, 0.42, vidro, [0, 3.75, Z + 0.13]);
  const brilho = tex(256, 256, (c) => { const r = c.createRadialGradient(128, 128, 0, 128, 128, 128); r.addColorStop(0, "rgba(225,236,255,0.95)"); r.addColorStop(0.18, "rgba(180,205,255,0.4)"); r.addColorStop(0.5, "rgba(120,150,230,0.1)"); r.addColorStop(1, "rgba(120,150,230,0)"); c.fillStyle = r; c.fillRect(0, 0, 256, 256); });
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: brilho, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); halo.position.set(0, 3.75, Z + 0.4); halo.scale.set(3.6, 3.6, 1); halo.layers.set(NOINK); g.add(halo);
  // o feixe: sai da janela e vai para a tela, por cima da cabeça deles
  const comp = 12.2, feixe = volumeDeLuz(comp, 1.7, { cor: "#a9c4ff", forca: 1.0 });
  const eixo = new THREE.Vector3(0, 3.75 - 2.3, Z - Zf).normalize(); feixe.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), eixo);
  feixe.position.set(0, (3.75 + 2.3) / 2, (Z + Zf) / 2); g.add(feixe);
  const mf = feixe.material as THREE.ShaderMaterial;
  // a placa de saída e as arandelas
  const saida = cartaz(0.86, 0.32, (c, W, H) => { c.fillStyle = "#0b3b25"; c.fillRect(0, 0, W, H); c.fillStyle = "#8dffc0"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `900 ${H * 0.62}px "Inter", sans-serif`; c.fillText("SAÍDA", W / 2, H * 0.54); }, "#0a0b12");
  saida.position.set(-2.9, 3.0, Z + 0.08); quieta(saida); saida.traverse((x) => { const m = (x as THREE.Mesh).material as THREE.MeshStandardMaterial; if (m?.map) { m.emissive = new THREE.Color("#ffffff"); m.emissiveMap = m.map; m.emissiveIntensity = 0.9; } }); g.add(saida);
  for (const s of [-1, 1]) for (const z of [-3.2, -0.6, 2.4]) {
    caixa(0.1, 0.34, 0.16, fita, [s * (X - 0.08), 4.1, z]);
    plano(1.5, 3.0, new THREE.MeshBasicMaterial({ map: brilho, color: "#c06a2c", transparent: true, opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }), [s * (X - 0.03), 3.9, z], [0, -s * Math.PI / 2, 0]);
  }
  for (const [x, z] of [[-3.4, -2.6], [3.4, -2.6]] as [number, number][]) { const l = new THREE.PointLight("#ff9d57", 7, 5, 1.4); l.position.set(x, 2.6, z); g.add(l); }
  const costas = new THREE.PointLight("#b8ccff", 9, 7, 1.3); costas.position.set(0, 3.5, -2.2); g.add(costas); // a luz da cabine pega no alto das poltronas e da cabeça
  // a tela: do lado da câmera, com a moldura preta
  const cv = document.createElement("canvas"); cv.width = 1280; cv.height = 720;
  const cx = cv.getContext("2d")!; const filme = new THREE.CanvasTexture(cv); filme.colorSpace = THREE.SRGBColorSpace;
  const desenha = (f: number) => { cx.fillStyle = "#0b0d18"; cx.fillRect(0, 0, 1280, 720); o.tela?.(cx, 1280, 720, f); filme.needsUpdate = true; };
  desenha(0);
  const lona = plano(6.4, 3.6, new THREE.MeshBasicMaterial({ map: filme, fog: false, toneMapped: false }), [0, 2.2, Zf - 0.2], [0, Math.PI, 0]);
  plano(2 * X, A + 2.4, new THREE.MeshStandardMaterial({ color: "#07080f", roughness: 1 }), [0, A / 2 - 0.4, Zf - 0.1], [0, Math.PI, 0]);
  lona.renderOrder = 1;
  const poeira = new PoeiraNoAr([[0, 0, Z + 2.2], [0, 0, -0.6], [0, 0, 1.6]], { porCentro: 22, raio: 0.9, altura: 3.0, cor: "#d5e2ff" }); poeira.grupo.position.y = 1.2; g.add(poeira.grupo);
  return { grupo: g, posar: (f: number, telaViva = false) => {
    poeira.posar(f);
    const pisca = 0.9 + 0.06 * Math.sin(f * 0.9) + 0.05 * Math.sin(f * 2.3 + 1), liga = Math.min(1, Math.max(0, (f - 3) / 7)) * (f > 5 && f < 8 ? 0.45 : 1);
    mf.uniforms.forca.value = 1.0 * pisca * liga; halo.material.opacity = (0.75 + 0.2 * pisca) * liga; vidro.color.set("#e9f1ff").multiplyScalar(0.12 + 0.88 * liga); costas.intensity = 9 * liga * pisca;
    if (telaViva) desenha(f);
  } };
};

// ---------------- a festa de casamento (2026-12-22) ----------------
/**
 * O salão de festa de casamento, à noite: parede ameixa com molduras, a cortina de luzinhas e o arco de flores no centro, com o
 * letreiro de neon e a mesa do bolo; mesas postas com arranjo e cadeira dourada dos dois lados; a pista clara no chão, o lustre
 * e os cordões de luz no teto. Use com LOOKS.festa e `aoRaio: 0.6`.
 *  - `neon`: o texto aceso dentro do arco ("sim!").
 * Devolve { grupo, posar(f, forca?) }: chame posar(f) a cada quadro (as luzinhas e a poeira); `forca` de 0 a 1 apaga o salão.
 */
export const festa = (kit: Kit, o: { neon?: string } = {}) => {
  const g = new THREE.Group(), R = rng(83);
  const X = 5.0, Z = -3.5, Zf = 8, A = 4.1;
  const plano = (w: number, h: number, mat: THREE.Material, p: V3, rot: V3 = [0, 0, 0]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(...p); m.rotation.set(...rot); m.layers.set(NOINK); g.add(m); return m; };
  // o chão: carpete ameixa e a pista redonda, clara, com o anel dourado
  const chao = tex(1024, 1024, (c) => {
    c.fillStyle = "#33202f"; c.fillRect(0, 0, 1024, 1024);
    for (let i = 0; i < 14000; i++) { c.fillStyle = `rgba(${R() > 0.5 ? "255,220,235" : "0,0,0"},${0.02 + R() * 0.04})`; c.fillRect(R() * 1024, R() * 1024, 3, 3); }
  });
  chao.wrapS = chao.wrapT = THREE.RepeatWrapping; chao.repeat.set(4, 4);
  plano(2 * X, Zf - Z, new THREE.MeshStandardMaterial({ map: chao, roughness: 0.95 }), [0, 0, (Zf + Z) / 2], [-Math.PI / 2, 0, 0]).receiveShadow = true;
  const pista = tex(1024, 1024, (c) => {
    c.clearRect(0, 0, 1024, 1024); c.save(); c.beginPath(); c.arc(512, 512, 508, 0, 7); c.clip(); c.fillStyle = "#a8917f"; c.fillRect(0, 0, 1024, 1024);
    for (let i = 0; i < 26; i++) { c.strokeStyle = `rgba(255,245,230,${0.05 + R() * 0.12})`; c.lineWidth = 1 + R() * 3; c.beginPath(); let x = R() * 1024, y = 0; c.moveTo(x, y); while (y < 1024) { x += (R() - 0.5) * 120; y += 60; c.lineTo(x, y); } c.stroke(); }
    c.strokeStyle = "rgba(60,35,40,0.35)"; c.lineWidth = 3; for (let k = 0; k < 16; k++) { const a = (k / 16) * Math.PI * 2; c.beginPath(); c.moveTo(512 + 170 * Math.cos(a), 512 + 170 * Math.sin(a)); c.lineTo(512 + 508 * Math.cos(a), 512 + 508 * Math.sin(a)); c.stroke(); }
    c.strokeStyle = "#c79a4b"; for (const [q, l] of [[490, 16], [170, 9], [330, 5]]) { c.lineWidth = l; c.beginPath(); c.arc(512, 512, q, 0, 7); c.stroke(); } c.restore();
  });
  plano(5.4, 5.4, new THREE.MeshStandardMaterial({ map: pista, transparent: true, roughness: 0.35 }), [0, 0.006, 0.3], [-Math.PI / 2, 0, 0]).receiveShadow = true;
  // a parede: ameixa, com molduras e o rodapé
  const mapaParede = (largura: number) => {
    const r2 = rng(29);
    const t = tex(1024, 1578, (c) => {
      const W = 1024, H = 1578; c.fillStyle = "#4a2b45"; c.fillRect(0, 0, W, H);
      for (let i = 0; i < 9000; i++) { c.fillStyle = `rgba(${r2() > 0.5 ? "255,225,245" : "0,0,0"},${0.012 + r2() * 0.022})`; c.fillRect(r2() * W, r2() * H, 4, 4); }
      for (let i = 0; i < 2; i++) for (const [y, h] of [[130, 820], [1040, 380]]) { const x = i * 512 + 52, w = 408; c.strokeStyle = "rgba(20,6,18,0.5)"; c.lineWidth = 12; c.strokeRect(x + 4, y + 5, w, h); c.strokeStyle = "#7b5573"; c.lineWidth = 8; c.strokeRect(x, y, w, h); }
      c.fillStyle = "#7b5573"; c.fillRect(0, 980, W, 18); c.fillStyle = "#2a1626"; c.fillRect(0, H - 70, W, 70);
      const e = c.createLinearGradient(0, 0, 0, H * 0.35); e.addColorStop(0, "rgba(14,4,14,0.6)"); e.addColorStop(1, "rgba(14,4,14,0)"); c.fillStyle = e; c.fillRect(0, 0, W, H * 0.35);
    });
    t.wrapS = THREE.RepeatWrapping; t.repeat.set(largura / 2.6, 1); return t;
  };
  const parede = (w: number, p: V3, ry: number) => { plano(w, A, new THREE.MeshStandardMaterial({ map: mapaParede(w), roughness: 0.8 }), p, [0, ry, 0]).receiveShadow = true; };
  parede(2 * X, [0, A / 2, Z], 0); parede(Zf - Z, [-X, A / 2, (Zf + Z) / 2], Math.PI / 2); parede(Zf - Z, [X, A / 2, (Zf + Z) / 2], -Math.PI / 2);
  plano(2 * X, Zf - Z, new THREE.MeshStandardMaterial({ color: "#2b1a29", roughness: 1 }), [0, A, (Zf + Z) / 2], [Math.PI / 2, 0, 0]);

  const mancha = tex(128, 128, (c) => { const r = c.createRadialGradient(64, 64, 8, 64, 64, 64); r.addColorStop(0, "rgba(0,0,0,0.7)"); r.addColorStop(0.6, "rgba(0,0,0,0.4)"); r.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = r; c.fillRect(0, 0, 128, 128); });
  const quieta = (ob: THREE.Object3D) => ob.traverse((x) => { const m = x as THREE.Mesh; if (m.isMesh) { m.castShadow = false; m.layers.set(NOINK); } });
  const pe = (n: string, x: number, y: number, z: number, ry = 0, sombra?: [number, number], esc = 1) => {
    const p = peca(kit, n, esc !== 1 ? { escala: esc } : {}); p.position.set(x, y, z); p.rotation.y = ry; quieta(p); g.add(p);
    if (sombra) plano(...sombra, new THREE.MeshBasicMaterial({ map: mancha, transparent: true, depthWrite: false }), [x, 0.012, z], [-Math.PI / 2, 0, ry]);
    return p;
  };
  // as luzinhas: a cortina atrás do arco e os cordões do teto
  const ponto = tex(64, 64, (c) => { const r = c.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, "rgba(255,250,235,1)"); r.addColorStop(0.2, "rgba(255,220,160,0.85)"); r.addColorStop(0.5, "rgba(255,180,90,0.22)"); r.addColorStop(1, "rgba(255,170,80,0)"); c.fillStyle = r; c.fillRect(0, 0, 64, 64); });
  const luzes: { s: THREE.Sprite; fase: number; v: number }[] = [];
  const luz = (x: number, y: number, z: number, t: number) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: ponto, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); s.position.set(x, y, z); s.scale.setScalar(t); s.layers.set(NOINK); g.add(s); luzes.push({ s, fase: R() * 6.3, v: 0.05 + R() * 0.09 }); };
  for (let i = 0; i < 15; i++) for (let k = 0; k < 11; k++) luz(-2.1 + i * 0.3, 3.95 - k * 0.3 - (i % 2) * 0.15, Z + 0.1, 0.12 + R() * 0.05);
  for (const a of [-1, -0.55, 0.55, 1]) for (let k = 1; k <= 12; k++) { const u = k / 12; luz(a * 4.4 * u, 3.75 - Math.sin(Math.PI * u) * 0.35 + 0.2 * u, -1.0 + (Math.abs(a) < 0.9 ? 2.2 : -1.6) * u, 0.17); }
  for (const s of [-1, 1]) for (let i = 0; i < 16; i++) for (let k = 0; k < 9; k++) luz(s * (X - 0.12), 3.9 - k * 0.32 - (i % 2) * 0.16, Z + 0.5 + i * 0.42, 0.12 + R() * 0.05);
  // o centro: o arco, o neon e a mesa do bolo
  pe("arco_flores", 0, 0, Z + 0.5, 0, [3.0, 0.9], 1.12);
  const neon = tex(1024, 512, (c) => { c.clearRect(0, 0, 1024, 512); c.textAlign = "center"; c.textBaseline = "middle"; c.font = '700 330px "Caveat", "Inter", cursive'; c.lineJoin = "round"; for (const [l, cor, b] of [[34, "rgba(255,90,150,0.35)", 60], [16, "#ff8fb8", 26], [6, "#fff2f6", 6]] as [number, string, number][]) { c.shadowColor = "#ff5a96"; c.shadowBlur = b; c.strokeStyle = cor; c.lineWidth = l; c.strokeText(o.neon ?? "sim!", 512, 260); } });
  const mn = new THREE.MeshBasicMaterial({ map: neon, transparent: true, depthWrite: false, fog: false });
  plano(1.7, 0.85, mn, [0, 2.12, Z + 0.42]);
  pe("mesa_redonda_restaurante", 0, 0, Z + 1.35, 0, [1.9, 1.9], 1.08); pe("bolo_casamento", 0, 0.83, Z + 1.35, 0.1);
  // as mesas dos convidados
  for (const [x, z, a] of [[-3.3, Z + 1.5, 0.4], [3.3, Z + 1.5, -0.4], [-4.0, 1.2, 1.2], [4.0, 1.2, -1.2]] as V3[]) {
    pe("mesa_redonda_restaurante", x, 0, z, 0, [2.0, 2.0]); pe("centro_flores", x, 0.77, z, R() * 3);
    for (let k = 0; k < 4; k++) { const b = a + (k * Math.PI) / 2; pe("cadeira_festa", x + Math.sin(b) * 0.85, 0, z + Math.cos(b) * 0.85, b, [0.7, 0.7]); }
    for (const [dx, dz] of [[-0.28, 0.16], [0.28, -0.16]]) pe("taca_restaurante", x + dx, 0.77, z + dz);
  }
  pe("lustre_festa", 0, 3.05, -1.0, 0.2, undefined, 1.25);
  const pontos: [THREE.PointLight, number][] = [];
  const pl = (cor: string, i: number, d: number, p: V3) => { const l = new THREE.PointLight(cor, i, d, 1.4); l.position.set(...p); g.add(l); pontos.push([l, i]); };
  pl("#ffd9a0", 9, 6, [0, 2.7, -1.0]); pl("#ff9dc0", 4, 3.4, [0, 2.1, Z + 0.9]); pl("#ffcf94", 6, 4.4, [-3.2, 2.4, Z + 1.6]); pl("#ffcf94", 6, 4.4, [3.2, 2.4, Z + 1.6]);
  const poeira = new PoeiraNoAr([[-2.2, 0, Z + 2.0], [1.6, 0, Z + 2.0]], { porCentro: 14, raio: 1.2, altura: 2.6, cor: "#ffe6c4" }); g.add(poeira.grupo);
  return { grupo: g, posar: (f: number, forca = 1) => {
    poeira.posar(f); poeira.grupo.visible = forca > 0.3;
    luzes.forEach(({ s, fase, v }) => { (s.material as THREE.SpriteMaterial).opacity = forca * (0.72 + 0.28 * Math.sin(f * v + fase)); });
    pontos.forEach(([l, i]) => { l.intensity = i * forca; }); mn.opacity = 0.12 + 0.88 * forca * (0.95 + 0.05 * Math.sin(f * 0.8));
  } };
};

// ---------------- a sala de Natal (2026-12-22) ----------------
/**
 * A sala de estar na noite de Natal: a árvore acesa no centro, com os presentes embaixo, a janela com a cidade à noite e a
 * cortina à direita, o sofá com os quadros e a guirlanda à esquerda, os cordões de luzinhas no alto e o tapete redondo.
 * Use com LOOKS.natal e `aoRaio: 0.6`.
 * Devolve { grupo, posar(f, forca?) }: chame posar(f) a cada quadro (as luzinhas e a poeira); `forca` de 0 a 1 acende a árvore.
 */
export const natal = (kit: Kit) => {
  const g = new THREE.Group(), R = rng(41);
  const X = 4.3, Z = -3.2, Zf = 7.5, A = 3.3;
  const plano = (w: number, h: number, mat: THREE.Material, p: V3, rot: V3 = [0, 0, 0]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(...p); m.rotation.set(...rot); m.layers.set(NOINK); g.add(m); return m; };
  const piso = pisoMadeira(2 * X, Zf - Z, "#7d5137"); piso.position.set(0, 0, (Zf + Z) / 2); piso.layers.set(NOINK); g.add(piso);
  // o tapete: redondo, creme, com as faixas vermelha e verde
  const tapete = tex(1024, 1024, (c) => {
    c.clearRect(0, 0, 1024, 1024); c.save(); c.beginPath(); c.arc(512, 512, 506, 0, 7); c.clip(); c.fillStyle = "#b3a28a"; c.fillRect(0, 0, 1024, 1024);
    for (let i = 0; i < 16000; i++) { c.fillStyle = `rgba(${R() > 0.5 ? "255,240,215" : "60,30,20"},${0.03 + R() * 0.06})`; c.fillRect(R() * 1024, R() * 1024, 4, 4); }
    for (const [q, l, cor] of [[478, 40, "#8c3a33"], [430, 14, "#3c6a50"], [250, 12, "#8c3a33"]] as [number, number, string][]) { c.strokeStyle = cor; c.lineWidth = l; c.beginPath(); c.arc(512, 512, q, 0, 7); c.stroke(); }
    c.restore();
  });
  plano(4.6, 4.6, new THREE.MeshStandardMaterial({ map: tapete, transparent: true, roughness: 1 }), [0, 0.008, 0.25], [-Math.PI / 2, 0, 0]).receiveShadow = true;
  // a parede: verde-azulada escura, com o lambri embaixo
  const mapaParede = (largura: number) => {
    const r2 = rng(17);
    const t = tex(1024, 1300, (c) => {
      const W = 1024, H = 1300; c.fillStyle = "#2c4650"; c.fillRect(0, 0, W, H);
      for (let i = 0; i < 9000; i++) { c.fillStyle = `rgba(${r2() > 0.5 ? "215,240,245" : "0,0,0"},${0.012 + r2() * 0.022})`; c.fillRect(r2() * W, r2() * H, 4, 4); }
      const y0 = 900; c.fillStyle = "#35545f"; c.fillRect(0, y0, W, H - y0);
      for (let i = 0; i < 8; i++) { c.fillStyle = "rgba(8,18,22,0.45)"; c.fillRect(i * 128, y0, 5, H - y0); }
      c.fillStyle = "#4b6f7b"; c.fillRect(0, y0 - 16, W, 18); c.fillStyle = "#1c2f36"; c.fillRect(0, H - 60, W, 60);
      const e = c.createLinearGradient(0, 0, 0, H * 0.35); e.addColorStop(0, "rgba(4,12,16,0.6)"); e.addColorStop(1, "rgba(4,12,16,0)"); c.fillStyle = e; c.fillRect(0, 0, W, H * 0.35);
    });
    t.wrapS = THREE.RepeatWrapping; t.repeat.set(largura / 2.6, 1); return t;
  };
  const parede = (w: number, p: V3, ry: number) => { plano(w, A, new THREE.MeshStandardMaterial({ map: mapaParede(w), roughness: 0.85 }), p, [0, ry, 0]).receiveShadow = true; };
  parede(2 * X, [0, A / 2, Z], 0); parede(Zf - Z, [-X, A / 2, (Zf + Z) / 2], Math.PI / 2); parede(Zf - Z, [X, A / 2, (Zf + Z) / 2], -Math.PI / 2);
  plano(2 * X, Zf - Z, new THREE.MeshStandardMaterial({ color: "#1f2f35", roughness: 1 }), [0, A, (Zf + Z) / 2], [Math.PI / 2, 0, 0]);

  const mancha = tex(128, 128, (c) => { const r = c.createRadialGradient(64, 64, 8, 64, 64, 64); r.addColorStop(0, "rgba(0,0,0,0.7)"); r.addColorStop(0.6, "rgba(0,0,0,0.4)"); r.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = r; c.fillRect(0, 0, 128, 128); });
  const quieta = (ob: THREE.Object3D) => ob.traverse((x) => { const m = x as THREE.Mesh; if (m.isMesh) { m.castShadow = false; m.layers.set(NOINK); } });
  const pe = (n: string, x: number, y: number, z: number, ry = 0, sombra?: [number, number], esc = 1) => {
    const p = peca(kit, n, esc !== 1 ? { escala: esc } : {}); p.position.set(x, y, z); p.rotation.y = ry; quieta(p); g.add(p);
    if (sombra) plano(...sombra, new THREE.MeshBasicMaterial({ map: mancha, transparent: true, depthWrite: false }), [x, 0.014, z], [-Math.PI / 2, 0, ry]);
    return p;
  };
  // as luzinhas: halos aditivos na árvore, na janela e nos cordões do alto
  const ponto = tex(64, 64, (c) => { const r = c.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, "rgba(255,250,235,1)"); r.addColorStop(0.2, "rgba(255,220,160,0.85)"); r.addColorStop(0.5, "rgba(255,180,90,0.22)"); r.addColorStop(1, "rgba(255,170,80,0)"); c.fillStyle = r; c.fillRect(0, 0, 64, 64); });
  const luzes: { s: THREE.Sprite; fase: number; v: number }[] = [];
  const luz = (x: number, y: number, z: number, t: number, cor = "#ffffff") => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: ponto, color: cor, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); s.position.set(x, y, z); s.scale.setScalar(t); s.layers.set(NOINK); g.add(s); luzes.push({ s, fase: R() * 6.3, v: 0.05 + R() * 0.09 }); };
  // a árvore, no centro
  const tx = 0, tz = Z + 1.15;
  pe("arvore_natal", tx, 0, tz, 0.2, [2.4, 2.4], 1.08);
  const CORES = ["#ffffff", "#ffc9a0", "#ffe3a8", "#ff9d8a"];
  for (let i = 0; i < 74; i++) { const u = (i + 0.5) / 74, a = i * 2.4, q = 0.98 * (1 - u) + 0.08; if (Math.sin(a) < -0.35) continue; luz(tx + q * Math.cos(a), 0.5 + u * 2.15, tz + q * Math.sin(a) + 0.05, 0.14 + R() * 0.07, CORES[i % 4]); }
  luz(tx, 2.81, tz + 0.12, 0.95, "#ffd890");
  // os presentes, embaixo dela
  pe("embrulho_a", -0.95, 0, tz + 0.75, 0.35, [0.7, 0.6], 1.15); pe("embrulho_c", 0.98, 0, tz + 0.7, -0.3, [0.8, 0.6], 1.15); pe("embrulho_b", 1.42, 0, tz + 0.25, 0.5, [0.6, 0.6], 1.2); pe("embrulho_b", -1.42, 0, tz + 0.3, -0.2, [0.6, 0.6], 1.0); pe("embrulho_c", -0.98, 0.45, tz + 0.7, 0.1, undefined, 0.8);
  // à direita: a janela com a cidade, a cortina e a guirlanda de luz
  const jan = paisagem(1.7, 1.75, "noite", 9); jan.position.set(2.85, 1.72, Z + 0.03); g.add(jan);
  const mold = new THREE.MeshStandardMaterial({ color: "#d9cfbd", roughness: 0.6 });
  const caixa = (w: number, h: number, d: number, p: V3, m: THREE.Material) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(...p); b.layers.set(NOINK); g.add(b); return b; };
  for (const [w, h, x, y] of [[1.86, 0.09, 0, 0.9], [1.86, 0.09, 0, -0.9], [0.09, 1.86, -0.89, 0], [0.09, 1.86, 0.89, 0], [0.06, 1.75, 0, 0], [1.7, 0.06, 0, 0]] as [number, number, number, number][]) caixa(w, h, 0.08, [2.85 + x, 1.72 + y, Z + 0.06], mold);
  const pano = tex(256, 512, (c) => { for (let i = 0; i < 256; i++) { const v = 0.5 + 0.5 * Math.sin((i / 256) * Math.PI * 10); c.fillStyle = `rgb(${Math.round(96 + 60 * v)},${Math.round(34 + 22 * v)},${Math.round(32 + 20 * v)})`; c.fillRect(i, 0, 1, 512); } });
  for (const s of [-1, 1]) plano(0.62, 2.55, new THREE.MeshStandardMaterial({ map: pano, roughness: 0.95 }), [2.85 + s * 1.16, 1.45, Z + 0.16]).receiveShadow = true;
  caixa(3.1, 0.05, 0.05, [2.85, 2.75, Z + 0.18], new THREE.MeshStandardMaterial({ color: "#c79a4b", metalness: 0.6, roughness: 0.35 }));
  for (let i = 0; i < 7; i++) for (let k = 0; k < 6 - (i % 2) * 2; k++) luz(2.1 + i * 0.25, 2.55 - k * 0.2, Z + 0.14, 0.11);
  // à esquerda: o sofá, os quadros e a guirlanda
  pe("sofa_natal", -2.95, 0, Z + 0.95, 0.25, [2.3, 1.2], 1.08);
  pe("guirlanda_natal", -2.95, 1.55, Z + 0.1, 0, undefined, 1.35);
  for (const s of [-1, 1]) { const q = cartaz(0.44, 0.56, (c, W, H) => { c.fillStyle = "#e9dfcc"; c.fillRect(0, 0, W, H); c.fillStyle = s < 0 ? "#b5483b" : "#3f7355"; if (s < 0) { c.beginPath(); c.arc(W / 2, H * 0.56, W * 0.26, 0, 7); c.fill(); c.fillRect(W * 0.46, H * 0.2, W * 0.08, H * 0.14); } else { for (const [y, w] of [[0.24, 0.24], [0.4, 0.34], [0.56, 0.44]]) { c.beginPath(); c.moveTo(W / 2, H * (y - 0.08)); c.lineTo(W * (0.5 - w / 1.4), H * (y + 0.2)); c.lineTo(W * (0.5 + w / 1.4), H * (y + 0.2)); c.fill(); } } }, "#c79a4b"); q.position.set(-2.95 + s * 0.88, 1.95, Z + 0.03); g.add(q); }
  pe("vaso_planta", 3.75, 0, Z + 0.65, 0, [0.8, 0.8], 1.3);
  // os cordões do alto, nas três paredes
  for (let v = 0; v < 4; v++) for (let k = 0; k <= 9; k++) { const u = k / 9; luz(-X + 0.15 + (v + u) * ((2 * X - 0.3) / 4), 3.08 - Math.sin(Math.PI * u) * 0.24, Z + 0.12, 0.16); }
  for (const s of [-1, 1]) for (let v = 0; v < 3; v++) for (let k = 0; k <= 9; k++) { const u = k / 9; luz(s * (X - 0.12), 3.0 - Math.sin(Math.PI * u) * 0.24, Z + 0.2 + (v + u) * 2.2, 0.16); }
  const pontos: [THREE.PointLight, number][] = [];
  const pl = (cor: string, i: number, d: number, p: V3) => { const l = new THREE.PointLight(cor, i, d, 1.4); l.position.set(...p); g.add(l); pontos.push([l, i]); };
  pl("#ffc98a", 9, 4.6, [0, 1.6, tz + 1.15]); pl("#ffcf94", 5, 4, [-2.9, 2.4, Z + 1.2]); pl("#9db8ff", 3.5, 3.6, [2.85, 1.9, Z + 0.9]);
  const poeira = new PoeiraNoAr([[-1.8, 0, Z + 1.9], [1.8, 0, Z + 1.9]], { porCentro: 12, raio: 1.1, altura: 2.4, cor: "#ffe6c4" }); g.add(poeira.grupo);
  return { grupo: g, posar: (f: number, forca = 1) => {
    poeira.posar(f);
    luzes.forEach(({ s, fase, v }) => { (s.material as THREE.SpriteMaterial).opacity = forca * (0.7 + 0.3 * Math.sin(f * v + fase)); });
    pontos.forEach(([l, i], k) => { l.intensity = i * (k ? 1 : forca); });
  } };
};

// ---------------- o posto de gasolina no Natal (2026-12-22) ----------------
/**
 * Um posto de gasolina à noite, na véspera do Natal: a cobertura com os painéis de luz e a testeira verde, a bomba na ilha entre
 * os dois, as colunas enroladas de luzinhas, o pinheiro enfeitado, o totem, a loja acesa e a cidade no fundo.
 * Use com LOOKS.posto e `aoRaio: 0.6`.
 * Devolve { grupo, bomba, posar(f, forca?, bombeia?) }: chame posar(f) a cada quadro (as luzinhas e a poeira); `forca` de 0 a 1
 * acende o posto; `bombeia` é o quadro em que o visor da bomba dispara.
 */
export const posto = (kit: Kit) => {
  const g = new THREE.Group(), R = rng(91);
  const TETO = 3.72, ZB = -4.4, ZF = 7;
  const plano = (w: number, h: number, mat: THREE.Material, p: V3, rot: V3 = [0, 0, 0]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(...p); m.rotation.set(...rot); m.layers.set(NOINK); g.add(m); return m; };
  const bloco = (l: number, a: number, p: number, cor: string, pos: V3, brilho = 0) => { const m = new THREE.Mesh(new THREE.BoxGeometry(l, a, p), new THREE.MeshStandardMaterial({ color: cor, roughness: 0.6, emissive: cor, emissiveIntensity: brilho })); m.position.set(...pos); m.layers.set(NOINK); m.receiveShadow = true; g.add(m); return m; };
  // o chão: placas de concreto debaixo da cobertura, o asfalto depois
  const chao = tex(2048, 2048, (c) => {
    c.fillStyle = "#5d666b"; c.fillRect(0, 0, 2048, 2048);
    for (let i = 0; i < 26000; i++) { c.fillStyle = `rgba(${R() > 0.5 ? "235,245,250" : "0,0,0"},${0.02 + R() * 0.045})`; c.fillRect(R() * 2048, R() * 2048, 4, 4); }
    for (let i = 0; i < 18; i++) { const x = R() * 2048, y = R() * 2048, q = 40 + R() * 150; const r = c.createRadialGradient(x, y, 4, x, y, q); r.addColorStop(0, "rgba(16,20,26,0.2)"); r.addColorStop(1, "rgba(16,20,26,0)"); c.fillStyle = r; c.fillRect(x - q, y - q, 2 * q, 2 * q); }
    c.strokeStyle = "rgba(24,30,36,0.55)"; c.lineWidth = 7; for (let i = 0; i <= 5; i++) { const p = (i / 5) * 2048; c.beginPath(); c.moveTo(p, 0); c.lineTo(p, 2048); c.moveTo(0, p); c.lineTo(2048, p); c.stroke(); }
  });
  plano(11.4, 11.4, new THREE.MeshStandardMaterial({ map: chao, roughness: 0.7 }), [0, 0, ZB + 5.7], [-Math.PI / 2, 0, 0]).receiveShadow = true;
  plano(60, 24, new THREE.MeshStandardMaterial({ color: "#262d36", roughness: 0.75 }), [0, -0.01, ZB - 11], [-Math.PI / 2, 0, 0]);
  // a faixa amarela da pista e a ilha
  const faixa = tex(512, 64, (c) => { c.fillStyle = "#d9a838"; c.fillRect(0, 0, 512, 64); for (let i = 0; i < 700; i++) { c.fillStyle = `rgba(80,84,86,${R() * 0.5})`; c.fillRect(R() * 512, R() * 64, 3, 3); } });
  plano(9, 0.11, new THREE.MeshStandardMaterial({ map: faixa, roughness: 0.8 }), [0, 0.006, 1.15], [-Math.PI / 2, 0, 0]).receiveShadow = true;
  bloco(6.6, 0.16, 1.0, "#a7a79f", [0, 0.08, -1.75]); bloco(6.64, 0.06, 0.04, "#d9a838", [0, 0.12, -1.24]);
  // a cobertura: o forro claro, os painéis acesos e a testeira
  plano(11, ZF - ZB, new THREE.MeshStandardMaterial({ color: "#a3adc0", roughness: 0.9 }), [0, TETO, (ZF + ZB) / 2], [Math.PI / 2, 0, 0]);
  const painel = tex(256, 256, (c) => { const r = c.createRadialGradient(128, 128, 30, 128, 128, 170); r.addColorStop(0, "#fffdf4"); r.addColorStop(1, "#ffe9c2"); c.fillStyle = r; c.fillRect(0, 0, 256, 256); });
  const mp = new THREE.MeshBasicMaterial({ map: painel, fog: false });
  for (const x of [-2.7, 0, 2.7]) for (const z of [-3.1, -0.9, 1.6]) { bloco(1.16, 0.05, 0.8, "#4f5a5e", [x, TETO - 0.03, z]); plano(1.0, 0.64, mp, [x, TETO - 0.06, z], [Math.PI / 2, 0, 0]); }
  bloco(11.4, 0.62, 0.14, "#1f8a80", [0, TETO + 0.12, ZB]); bloco(11.4, 0.12, 0.17, "#eeb53a", [0, TETO - 0.14, ZB], 0.25);
  // as luzinhas
  const ponto = tex(64, 64, (c) => { const r = c.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(0.2, "rgba(255,255,255,0.8)"); r.addColorStop(0.5, "rgba(255,255,255,0.2)"); r.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = r; c.fillRect(0, 0, 64, 64); });
  const CORES_L = ["#ffd27a", "#ff6a5c", "#7fe0a2", "#7db8ff"];
  const luzes: { s: THREE.Sprite; i: number }[] = [];
  const luz = (x: number, y: number, z: number, t: number, cor: string, i: number) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: ponto, color: cor, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); s.position.set(x, y, z); s.scale.setScalar(t); s.layers.set(NOINK); g.add(s); luzes.push({ s, i }); };
  const fio = new THREE.MeshStandardMaterial({ color: "#1a2226", roughness: 0.8 });
  const cordao = (a: V3, b: V3, caida: number, n: number, t: number) => {
    const p = (u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u - caida * 4 * u * (1 - u), a[2] + (b[2] - a[2]) * u];
    const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 21 }, (_, k) => new THREE.Vector3(...p(k / 20)))), 40, 0.009, 5), fio); m.layers.set(NOINK); g.add(m);
    for (let k = 0; k < n; k++) { const q = p((k + 0.5) / n); luz(q[0], q[1] - 0.05, q[2], t, CORES_L[k % 4], luzes.length); }
  };
  for (let i = 0; i < 6; i++) cordao([-4.5 + i * 1.5, TETO - 0.2, ZB + 0.12], [-3 + i * 1.5, TETO - 0.2, ZB + 0.12], 0.32, 8, 0.24);
  for (const s of [-1, 1]) { cordao([s * 4.4, 3.3, -1.75], [0, TETO - 0.08, -2.4], 0.22, 11, 0.2); cordao([s * 4.4, 3.3, -1.75], [s * 4.6, TETO - 0.1, 0.6], 0.25, 10, 0.2); }

  const mancha = tex(128, 128, (c) => { const r = c.createRadialGradient(64, 64, 8, 64, 64, 64); r.addColorStop(0, "rgba(0,0,0,0.7)"); r.addColorStop(0.6, "rgba(0,0,0,0.4)"); r.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = r; c.fillRect(0, 0, 128, 128); });
  const quieta = (ob: THREE.Object3D) => ob.traverse((x) => { const m = x as THREE.Mesh; if (m.isMesh) { m.castShadow = false; m.layers.set(NOINK); } });
  const pe = (n: string, x: number, y: number, z: number, ry = 0, sombra?: [number, number], esc = 1) => {
    const p = peca(kit, n, esc !== 1 ? { escala: esc } : {}); p.position.set(x, y, z); p.rotation.y = ry; quieta(p); g.add(p);
    if (sombra) plano(...sombra, new THREE.MeshBasicMaterial({ map: mancha, transparent: true, depthWrite: false }), [x, y + 0.013, z], [-Math.PI / 2, 0, ry]);
    return p;
  };
  // a bomba no centro e as colunas com luzinhas enroladas
  const bomba = pe("bomba_posto", 0, 0.16, -1.75, 0, [1.7, 0.98], 1.08);
  const visor = (n: number) => (c: CanvasRenderingContext2D, W: number, H: number) => {
    c.fillStyle = "#0f1f1f"; c.fillRect(0, 0, W, H); c.fillStyle = "#8ff5d2"; c.textAlign = "right"; c.textBaseline = "middle"; c.font = `800 ${H * 0.52}px "JetBrains Mono", monospace`;
    c.fillText(n.toFixed(2).replace(".", ",").padStart(5, "0"), W * 0.93, H * 0.4); c.font = `800 ${H * 0.17}px "Inter", sans-serif`; c.fillText("LITROS", W * 0.93, H * 0.82);
  };
  const tela = escrever(bomba, "bomba_visor_tela", visor(0));
  for (const s of [-1, 1]) {
    pe("coluna_posto", s * 4.4, 0.16, -1.75, 0, [0.9, 0.9]);
    for (let k = 0; k < 34; k++) { const a = k * 0.62, q = 0.25, y = 1.35 + k * 0.066, x = Math.cos(a), z = Math.sin(a), e = Math.max(Math.abs(x), Math.abs(z)); luz(s * 4.4 + (x / e) * q, y, -1.75 + (z / e) * q, 0.17, CORES_L[k % 4], k); }
  }
  // o pinheiro, o carro parado, os pneus e o totem
  pe("pinheiro_posto", -1.95, 0, -3.35, 0.3, [2.0, 2.0], 1.08);
  for (let k = 0; k < 44; k++) { const u = k / 43, a = u * 21, q = 0.86 * (1 - u) + 0.08; luz(-1.95 + q * Math.cos(a), 0.72 + u * 1.95, -3.35 + q * Math.sin(a), 0.2, CORES_L[k % 4], k); }
  luz(-1.95, 2.86, -3.3, 0.95, "#ffd27a", 0);
  const totem = pe("totem_posto", 2.35, 0, -5.6, -0.22, [2.0, 1.0], 1.05);
  escrever(totem, "totem_face", (c, W, H) => {
    c.fillStyle = "#1f8a80"; c.fillRect(0, 0, W, H * 0.44); c.fillStyle = "#eeb53a"; c.beginPath(); c.moveTo(W / 2, H * 0.07); c.bezierCurveTo(W * 0.86, H * 0.24, W * 0.74, H * 0.36, W / 2, H * 0.36); c.bezierCurveTo(W * 0.26, H * 0.36, W * 0.14, H * 0.24, W / 2, H * 0.07); c.fill();
    c.fillStyle = "#17343a"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `900 ${W * 0.4}px "Inter", sans-serif`; c.fillText("24h", W / 2, H * 0.57); c.font = `900 ${W * 0.17}px "Inter", sans-serif`; c.fillText("COMUM", W / 2, H * 0.76); c.fillText("ADITIVADA", W / 2, H * 0.88, W * 0.86);
  }, 900);
  // a loja acesa, atrás
  const loja = tex(2048, 700, (c) => {
    const W = 2048, H = 700; c.fillStyle = "#24454a"; c.fillRect(0, 0, W, H); c.fillStyle = "#1a3438"; c.fillRect(0, 0, W, 130);
    c.fillStyle = "#fff0cf"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = '900 84px "Inter", sans-serif'; c.shadowColor = "#ffc56b"; c.shadowBlur = 30; c.fillText("CONVENIÊNCIA", W / 2, 68); c.shadowBlur = 0;
    for (let i = 0; i < 6; i++) {
      const x = 40 + i * 332, w = 306; const l = c.createLinearGradient(0, 160, 0, 640); l.addColorStop(0, "#ffe7b4"); l.addColorStop(1, "#d99a55"); c.fillStyle = l; c.fillRect(x, 165, w, 470);
      for (let p = 0; p < 4; p++) { c.fillStyle = "rgba(98,56,34,0.55)"; c.fillRect(x + 14, 290 + p * 92, w - 28, 10); for (let k = 0; k < 11; k++) { const h = 34 + R() * 34; c.fillStyle = ["#c9574a", "#4f9a86", "#e0b04f", "#f0e3c8", "#5b7fb5"][Math.floor(R() * 5)]; c.globalAlpha = 0.8; c.fillRect(x + 20 + k * 25, 290 + p * 92 - h, 19, h); c.globalAlpha = 1; } }
      c.strokeStyle = "#17343a"; c.lineWidth = 14; c.strokeRect(x, 165, w, 470);
    }
  });
  const ml = new THREE.MeshBasicMaterial({ map: loja, fog: false }); plano(9.4, 3.2, ml, [-1.2, 1.6, -9.2]);
  // o céu com a cidade e a lua
  const ceu = tex(2048, 1024, (c) => {
    const W = 2048, H = 1024, l = c.createLinearGradient(0, 0, 0, H); l.addColorStop(0, "#0d1a38"); l.addColorStop(0.6, "#1d3a5e"); l.addColorStop(1, "#3f6478"); c.fillStyle = l; c.fillRect(0, 0, W, H);
    for (let i = 0; i < 260; i++) { c.fillStyle = `rgba(235,242,255,${0.25 + R() * 0.7})`; c.beginPath(); c.arc(R() * W, R() * H * 0.62, 0.8 + R() * 1.7, 0, 7); c.fill(); }
    for (const [cor, base, n] of [["#1b3350", 330, 30], ["#12243c", 230, 34]] as [string, number, number][]) for (let i = 0; i < n; i++) {
      const x = (i / n) * W + R() * 30, w = 46 + R() * 60, h = base * (0.5 + R() * 0.7); c.fillStyle = cor; c.fillRect(x, H - h, w, h);
      for (let y = H - h + 14; y < H; y += 22) for (let k = x + 9; k < x + w - 10; k += 17) if (R() < 0.36) { c.fillStyle = R() < 0.8 ? "rgba(255,206,122,0.85)" : "rgba(150,205,255,0.8)"; c.fillRect(k, y, 8, 11); }
    }
  });
  plano(34, 17, new THREE.MeshBasicMaterial({ map: ceu, fog: false }), [0, 7.2, -17]);
  const lados = new THREE.MeshBasicMaterial({ map: ceu, fog: false }); plano(34, 17, lados, [-14, 7.2, -2], [0, Math.PI / 2, 0]); plano(34, 17, lados, [14, 7.2, -2], [0, -Math.PI / 2, 0]);

  const pontos: [THREE.PointLight, number][] = [];
  const pl = (cor: string, i: number, d: number, p: V3) => { const l = new THREE.PointLight(cor, i, d, 1.4); l.position.set(...p); g.add(l); pontos.push([l, i]); };
  pl("#ffe6bd", 9, 6, [0, 3.1, -1.0]); pl("#ffd08a", 6, 4.2, [-1.6, 2.4, -2.2]); pl("#ffe2b4", 6, 4.4, [2.4, 2.9, -3.2]); pl("#ffd9a0", 5, 4.5, [-2.8, 3.0, -0.4]);
  const poeira = new PoeiraNoAr([[-2.2, 0, -2.4], [1.8, 0, -2.4]], { porCentro: 14, raio: 1.2, altura: 2.6, cor: "#dcecff" }); g.add(poeira.grupo);
  return { grupo: g, bomba, posar: (f: number, forca = 1, bombeia = 1e9) => {
    poeira.posar(f);
    luzes.forEach(({ s, i }) => { (s.material as THREE.SpriteMaterial).opacity = Math.min(1, forca * 1.2) * (0.42 + 0.58 * Math.pow(0.5 + 0.5 * Math.sin(f * 0.16 - i * 0.8), 1.4)); });
    pontos.forEach(([l, i]) => { l.intensity = i * forca; }); mp.color.setScalar(0.12 + 0.88 * forca);
    const n = Math.round(Math.max(0, f - bombeia) * 0.83 * 100) / 100; tela.redesenhar(String(n), visor(n));
  } };
};

// ---------------- a banca de jornal de manhã cedo (2026-12-23) ----------------
/**
 * Uma banca de jornal na calçada, no comecinho da manhã: a banca acesa por dentro no centro, com quatro prateleiras de revistas e o
 * toldo listrado; pilhas de jornal em volta; os postes ainda acesos; a rua, os prédios e o céu amanhecendo no fundo.
 * Use com LOOKS.banca e `aoRaio: 0.6`. Devolve { grupo, posar(f) }: chame posar(f) a cada quadro (a poeira).
 */
export const banca = (kit: Kit) => {
  const g = new THREE.Group(), R = rng(57), ZB = -2.75;
  const plano = (w: number, h: number, mat: THREE.Material, p: V3, rot: V3 = [0, 0, 0]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(...p); m.rotation.set(...rot); m.layers.set(NOINK); g.add(m); return m; };
  const bloco = (l: number, a: number, p: number, cor: string, pos: V3) => { const m = new THREE.Mesh(new THREE.BoxGeometry(l, a, p), new THREE.MeshStandardMaterial({ color: cor, roughness: 0.8 })); m.position.set(...pos); m.layers.set(NOINK); m.receiveShadow = true; g.add(m); return m; };
  // a calçada de pedra portuguesa, com as ondas
  const chao = tex(1024, 1024, (c) => {
    c.fillStyle = "#85807a"; c.fillRect(0, 0, 1024, 1024);
    const n = 40, q = 1024 / n;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const onda = Math.sin((i / n) * Math.PI * 2) * 3.4, esc = (((j + onda) % 20) + 20) % 20 < 8, v = R() * 16 - 8;
      c.fillStyle = `rgb(${(esc ? [62, 64, 72] : [150, 143, 133]).map((x) => x + v).join(",")})`;
      c.beginPath(); const a = () => (R() - 0.5) * 5; c.moveTo(i * q + 2 + a() * 0.3, j * q + 2); c.lineTo(i * q + q - 2, j * q + 2 + a() * 0.4); c.lineTo(i * q + q - 2 + a() * 0.3, j * q + q - 2); c.lineTo(i * q + 2, j * q + q - 2 + a() * 0.4); c.fill();
    }
    for (let i = 0; i < 6000; i++) { c.fillStyle = `rgba(${R() > 0.5 ? "255,250,240" : "0,0,0"},${0.02 + R() * 0.04})`; c.fillRect(R() * 1024, R() * 1024, 3, 3); }
  });
  chao.wrapS = chao.wrapT = THREE.RepeatWrapping; chao.repeat.set(7, 5);
  plano(17.5, 12.5, new THREE.MeshStandardMaterial({ map: chao, roughness: 0.75 }), [0, 0, 2.25], [-Math.PI / 2, 0, 0]).receiveShadow = true;
  bloco(17.5, 0.16, 0.22, "#8d8a86", [0, -0.05, -4.08]);
  plano(60, 12, new THREE.MeshStandardMaterial({ color: "#2f3442", roughness: 0.7 }), [0, -0.1, -10], [-Math.PI / 2, 0, 0]);
  for (let i = -4; i < 5; i++) plano(1.1, 0.12, new THREE.MeshStandardMaterial({ color: "#9b978c", roughness: 0.8 }), [i * 2.3, -0.09, -6.4], [-Math.PI / 2, 0, 0]);
  // os prédios do outro lado da rua, com o comércio fechado, e o céu amanhecendo
  const rua = tex(2048, 1024, (c) => {
    const W = 2048, H = 1024, l = c.createLinearGradient(0, 0, 0, H); l.addColorStop(0, "#4f74ad"); l.addColorStop(0.3, "#8d93bd"); l.addColorStop(0.5, "#d9a5a0"); l.addColorStop(0.7, "#f3bd8c"); l.addColorStop(1, "#f6c890"); c.fillStyle = l; c.fillRect(0, 0, W, H);
    for (let i = 0; i < 20; i++) { const x = R() * W, y = 150 + R() * 330, w = 130 + R() * 260; for (let k = 0; k < 7; k++) { c.fillStyle = "rgba(255,222,205,0.13)"; c.beginPath(); c.ellipse(x + (R() - 0.5) * w, y + (R() - 0.5) * 22, w * (0.25 + R() * 0.3), 9 + R() * 13, 0, 0, 7); c.fill(); } }
    for (let i = 0; i < 26; i++) { const h = 300 + R() * 270, w = 60 + R() * 70; c.fillStyle = "rgba(112,108,146,0.8)"; c.fillRect((i / 26) * W, H - h, w, h); }
    const cores = ["#66688a", "#7d6573", "#5a7486", "#84707a", "#5f7f86"];
    for (let i = 0, x = -30; x < W; i++) {
      const w = 210 + R() * 90, h = 410 + R() * 170, y0 = H - h; c.fillStyle = cores[i % 5]; c.fillRect(x, y0, w, h); c.fillStyle = "rgba(255,225,190,0.16)"; c.fillRect(x, y0, w, 12); c.fillStyle = "rgba(10,14,30,0.28)"; c.fillRect(x + w - 12, y0, 12, h);
      for (let y = y0 + 44; y < H - 260; y += 92) for (let k = 0; k < 3; k++) { const jx = x + 26 + k * (w - 52) / 3, jw = (w - 52) / 3 - 18; const on = R() < 0.22; c.fillStyle = on ? "#ffca7c" : "#2b3450"; c.fillRect(jx, y, jw, 58); c.fillStyle = "rgba(255,240,220,0.25)"; c.fillRect(jx - 4, y + 58, jw + 8, 6); }
      c.fillStyle = ["#7a3f3a", "#3a6660", "#7a6238"][i % 3]; c.fillRect(x + 12, H - 226, w - 24, 44); // a marquise
      c.fillStyle = "#6b6f7c"; c.fillRect(x + 22, H - 182, w - 44, 182); for (let y = H - 176; y < H; y += 13) { c.fillStyle = "rgba(20,24,38,0.35)"; c.fillRect(x + 22, y, w - 44, 4); }
      x += w;
    }
  });
  const mr = new THREE.MeshBasicMaterial({ map: rua, fog: false }); mr.color.setScalar(0.8);
  plano(24, 12, mr, [0, 5.0, -11.5]); plano(24, 12, mr, [-10.5, 5.0, 0.5], [0, Math.PI / 2, 0]); plano(24, 12, mr, [10.5, 5.0, 0.5], [0, -Math.PI / 2, 0]);

  const mancha = tex(128, 128, (c) => { const r = c.createRadialGradient(64, 64, 8, 64, 64, 64); r.addColorStop(0, "rgba(0,0,0,0.7)"); r.addColorStop(0.6, "rgba(0,0,0,0.4)"); r.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = r; c.fillRect(0, 0, 128, 128); });
  const pe = (n: string, x: number, z: number, ry = 0, sombra?: [number, number], esc = 1) => {
    const p = peca(kit, n, esc !== 1 ? { escala: esc } : {}); p.position.set(x, 0, z); p.rotation.y = ry; p.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh) { m.castShadow = false; m.layers.set(NOINK); } }); g.add(p);
    if (sombra) plano(...sombra, new THREE.MeshBasicMaterial({ map: mancha, transparent: true, depthWrite: false }), [x, 0.012, z], [-Math.PI / 2, 0, ry]);
    return p;
  };
  // a banca e as revistas: doze capas desenhadas, sem marca de verdade
  pe("banca_jornal", 0, ZB, 0, [5.6, 2.4]);
  const PAR = [["#c8503f", "#f3dfb6"], ["#2f6f8f", "#f4e6cf"], ["#e0a53c", "#3a2a2a"], ["#5a4a86", "#f2d9e4"], ["#3f7f5c", "#f6ecd2"], ["#d9768a", "#fff1e2"], ["#274060", "#f0b75a"], ["#a8433a", "#ffe4b0"], ["#7fae9e", "#26384a"], ["#e6dcc6", "#b23a30"], ["#364152", "#9ed0c4"], ["#d98a48", "#fff0d6"]];
  const NOMES = ["BOLO", "CASA", "GOL", "MODA", "PLANTA", "FESTA", "CARRO", "RECEITA", "SAÚDE", "TRICÔ", "VIAGEM", "PRAIA"];
  const capas = PAR.map(([a, b], i) => new THREE.MeshStandardMaterial({ roughness: 0.55, map: tex(256, 340, (c) => {
    c.fillStyle = a; c.fillRect(0, 0, 256, 340); c.fillStyle = b; c.textAlign = "center"; c.textBaseline = "middle"; c.font = '900 62px "Inter", sans-serif'; c.fillText(NOMES[i], 128, 44, 232);
    c.globalAlpha = 0.9; c.beginPath(); if (i % 3 === 0) c.arc(128, 186, 74, 0, 7); else if (i % 3 === 1) c.rect(48, 106, 160, 150); else { c.moveTo(128, 100); c.lineTo(218, 262); c.lineTo(38, 262); } c.fill(); c.globalAlpha = 1;
    c.fillStyle = a; c.beginPath(); c.arc(128, 196, 30, 0, 7); c.fill(); c.fillStyle = b; c.fillRect(30, 286, 196, 11); c.fillRect(30, 308, 130, 11);
  }) }));
  const folha = new THREE.MeshStandardMaterial({ roughness: 0.8, map: tex(256, 340, (c) => {
    c.fillStyle = "#d8d1bf"; c.fillRect(0, 0, 256, 340); c.fillStyle = "#2a2a2e"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = '900 50px "Inter", sans-serif'; c.fillText("JORNAL", 128, 40); c.fillRect(18, 74, 220, 6); c.fillStyle = "#8b8577"; c.fillRect(18, 96, 126, 96); for (let y = 100; y < 190; y += 17) c.fillRect(156, y, 82, 8); for (let y = 212; y < 326; y += 17) { c.fillRect(18, y, 102, 8); c.fillRect(134, y, 104, 8); }
  }) });
  const lado = new THREE.MeshStandardMaterial({ color: "#cfc6b2", roughness: 0.9 });
  for (let k = 0; k < 4; k++) { const n = 13; for (let i = 0; i < n; i++) {
    const frente = k === 0 ? folha : capas[(i * 5 + k * 7) % 12], w = 0.29, h = 0.38;
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.03), [lado, lado, lado, lado, frente, lado]);
    m.position.set(-2.05 + (i * 4.1) / (n - 1), 0.445 + 0.5 * k + h / 2 + 0.005, ZB - (0.07 + 0.13 * k)); m.rotation.set(-0.16, (R() - 0.5) * 0.05, (R() - 0.5) * 0.035); m.layers.set(NOINK); g.add(m);
  } }
  const placa = cartaz(3.0, 0.52, (c, W, H) => { c.fillStyle = "#1f5345"; c.fillRect(0, 0, W, H); c.strokeStyle = "#e6c98a"; c.lineWidth = 6; c.strokeRect(9, 9, W - 18, H - 18); c.fillStyle = "#ffefcf"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `900 ${H * 0.56}px "Inter", sans-serif`; c.fillText("BANCA DO BAIRRO", W / 2, H * 0.53, W * 0.88); }, "#143a31");
  placa.position.set(0, 3.2, ZB + 0.5); placa.traverse((x) => { const m = x as THREE.Mesh, mt = m.material as THREE.MeshStandardMaterial; if (m.isMesh) { m.castShadow = false; m.layers.set(NOINK); if (mt.map) { mt.emissive = new THREE.Color("#ffffff"); mt.emissiveMap = mt.map; mt.emissiveIntensity = 0.45; } } }); g.add(placa);
  // as pilhas de jornal em volta
  for (const [n, x, z, r] of [["pilha_jornal", -2.05, -1.15, 0.2], ["pilha_jornal_baixa", -1.5, -1.45, -0.25], ["pilha_jornal", 1.95, -1.05, -0.3], ["pilha_jornal_baixa", 2.3, -0.3, 0.35], ["pilha_jornal_baixa", 0.05, -1.35, 0.1], ["pilha_jornal", -2.75, -0.35, 0.5], ["pilha_jornal", 2.9, -1.2, 0.15], ["pilha_jornal_baixa", -3.2, 0.7, 0.2], ["pilha_jornal", 3.3, 0.6, -0.4]] as [string, number, number, number][]) pe(n, x, z, r, [1.05, 0.95]);
  // os postes, ainda acesos
  const ferro = new THREE.MeshStandardMaterial({ color: "#20252f", roughness: 0.5, metalness: 0.3 }), vidro = new THREE.MeshBasicMaterial({ color: "#ffe2ad", fog: false });
  const halo = tex(128, 128, (c) => { const r = c.createRadialGradient(64, 64, 2, 64, 64, 64); r.addColorStop(0, "rgba(255,214,150,0.8)"); r.addColorStop(0.35, "rgba(255,200,130,0.24)"); r.addColorStop(1, "rgba(255,200,130,0)"); c.fillStyle = r; c.fillRect(0, 0, 128, 128); });
  for (const [x, z] of [[-3.5, -3.7], [3.5, -3.7], [-6.2, 1.6], [6.2, 1.6]]) {
    for (const [r0, r1, h, y] of [[0.045, 0.06, 3.2, 1.6], [0.11, 0.15, 0.36, 0.18], [0.1, 0.07, 0.1, 3.22]]) { const m = new THREE.Mesh(new THREE.CylinderGeometry(r0, r1, h, 20), ferro); m.position.set(x, y, z); m.layers.set(NOINK); g.add(m); }
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.19, 28, 20), vidro); b.position.set(x, 3.43, z); b.layers.set(NOINK); g.add(b);
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: halo, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); s.position.set(x, 3.43, z); s.scale.setScalar(1.7); s.layers.set(NOINK); g.add(s);
  }
  const pl = (cor: string, i: number, d: number, p: V3) => { const l = new THREE.PointLight(cor, i, d, 1.4); l.position.set(...p); g.add(l); };
  pl("#ffd49a", 5, 3.4, [-1.2, 2.25, ZB + 0.75]); pl("#ffd49a", 5, 3.4, [1.2, 2.25, ZB + 0.75]); pl("#ffc98e", 3, 4, [-3.2, 2.6, -1.6]); pl("#ffc98e", 3, 4, [3.2, 2.6, -1.6]);
  const poeira = new PoeiraNoAr([[-2.4, 0, -1.6], [1.9, 0, -1.6]], { porCentro: 14, raio: 1.2, altura: 2.4, cor: "#ffe6c4" }); g.add(poeira.grupo);
  return { grupo: g, posar: (f: number) => poeira.posar(f) };
};

// ---------------- a obra no fim da tarde (2026-12-23) ----------------
/**
 * Uma obra no sertão, no pôr do sol: a parede de tijolo baiano entre os dois, que sobe torta a cada corte, o andaime, os pilares com
 * vergalhão, a betoneira, a areia, os sacos de cimento, o mandacaru, a gambiarra de lâmpadas e o rio com a cidade acendendo no fundo.
 * Use com LOOKS.obra e `aoRaio: 0.6`.
 * Devolve { grupo, posar(f, fiadas, cai?) }: chame a cada quadro; `fiadas` é quantas fiadas a parede tem agora; `cai` é o quadro em
 * que o tijolo solto de cima escorrega e cai.
 */
export const obra = (kit: Kit) => {
  const g = new THREE.Group(), R = rng(37), PI2 = Math.PI * 2;
  const plano = (w: number, h: number, mat: THREE.Material, p: V3, rot: V3 = [0, 0, 0]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(...p); m.rotation.set(...rot); m.layers.set(NOINK); g.add(m); return m; };
  // o chão de terra batida, com marca de roda e respingo de cimento
  const chao = tex(2048, 2048, (c) => {
    c.fillStyle = "#86674f"; c.fillRect(0, 0, 2048, 2048);
    for (let i = 0; i < 90; i++) { const x = R() * 2048, y = R() * 2048, q = 60 + R() * 240, r = c.createRadialGradient(x, y, 4, x, y, q), cor = R() > 0.5 ? "190,134,88" : "78,48,32"; r.addColorStop(0, `rgba(${cor},0.28)`); r.addColorStop(1, `rgba(${cor},0)`); c.fillStyle = r; c.fillRect(x - q, y - q, 2 * q, 2 * q); }
    for (let i = 0; i < 24000; i++) { c.fillStyle = R() > 0.5 ? `rgba(230,180,130,${0.05 + R() * 0.16})` : `rgba(50,28,18,${0.05 + R() * 0.18})`; const t = 2 + R() * 5; c.fillRect(R() * 2048, R() * 2048, t, t); }
    c.strokeStyle = "rgba(70,42,28,0.35)"; c.lineWidth = 34; for (const x of [560, 700]) { c.beginPath(); c.moveTo(x, 0); c.bezierCurveTo(x + 160, 600, x - 120, 1300, x + 90, 2048); c.stroke(); }
    for (let i = 0; i < 46; i++) { c.fillStyle = `rgba(178,172,160,${0.25 + R() * 0.4})`; c.beginPath(); c.ellipse(900 + R() * 700, 700 + R() * 600, 6 + R() * 26, 4 + R() * 15, R() * 3, 0, 7); c.fill(); }
  });
  plano(13, 13, new THREE.MeshStandardMaterial({ map: chao, roughness: 0.95 }), [0, 0, 0.6], [-Math.PI / 2, 0, 0]).receiveShadow = true;
  plano(60, 26, new THREE.MeshStandardMaterial({ color: "#5e3d2c", roughness: 1 }), [0, -0.02, -12], [-Math.PI / 2, 0, 0]);
  const mancha = tex(256, 256, (c) => { const r = c.createRadialGradient(128, 128, 20, 128, 128, 126); r.addColorStop(0, "rgba(30,14,10,0.62)"); r.addColorStop(0.6, "rgba(30,14,10,0.34)"); r.addColorStop(1, "rgba(30,14,10,0)"); c.fillStyle = r; c.fillRect(0, 0, 256, 256); });
  const quieta = (ob: THREE.Object3D) => ob.traverse((x) => { const m = x as THREE.Mesh; if (m.isMesh) { m.castShadow = false; m.layers.set(NOINK); } });
  const sombra = (l: number, p: number, x: number, z: number, ry = 0, y = 0.012) => plano(l, p, new THREE.MeshBasicMaterial({ map: mancha, transparent: true, depthWrite: false }), [x, y, z], [-Math.PI / 2, 0, ry]);
  const pe = (n: string, x: number, y: number, z: number, ry = 0, s?: [number, number], esc = 1) => { const p = peca(kit, n, esc !== 1 ? { escala: esc } : {}); p.position.set(x, y, z); p.rotation.y = ry; quieta(p); g.add(p); if (s) sombra(...s, x, z, ry); return p; };
  // o que fica atrás do Vitório (à esquerda) e do Claude (à direita)
  pe("andaime", -2.75, 0, -2.7, 0.42, [2.5, 1.7]);
  pe("betoneira", -1.55, 0, -1.55, 0.5, [1.9, 1.7]);
  pe("sacos_cimento", -3.0, 0, -0.75, 0.5, [1.5, 1.1]);
  pe("monte_areia", -4.1, -0.52, -2.3, -0.3, [2.7, 2.2]);
  pe("carrinho_mao", 3.7, 0, -1.2, -0.9, [1.2, 2.0]);
  pe("tijolos_pilha", 3.5, 0, -2.9, -0.35, [1.8, 1.4]);
  for (const [x, z] of [[-1.75, -4.3], [0.55, -4.5], [2.75, -4.3]]) pe("pilar_obra", x, 0, z, 0, [0.9, 0.9]);
  pe("mandacaru", 4.3, 0, -5.6, 0.2, [1.4, 1.0], 1.25); pe("mandacaru", -4.7, 0, -5.4, -0.5, [1.4, 1.0], 1.1);
  pe("refletor_obra", 1.75, 0, -3.3, -0.35, [1.1, 1.0], 1.1);
  // a parede: tijolo por tijolo, cada fiada com a massa embaixo e mais torta que a de baixo
  const FIADAS = 10, N = 6, H = 0.215, X0 = -0.62, Z0 = -1.95, fiadas: THREE.Group[] = [];
  const massa = new THREE.MeshStandardMaterial({ color: "#a39f95", roughness: 0.95 });
  for (let c = 0; c < FIADAS; c++) {
    const fi = new THREE.Group(), torto = 0.0052 * c * c; fi.position.set(torto * 0.85, c * H, 0); fi.rotation.z = Math.sin(c * 1.9) * 0.012 - 0.0042 * c;
    const meia = c % 2 ? 0.2 : 0, n = c >= 8 ? N - 2 : N;
    for (let k = 0; k < n; k++) {
      const t = peca(kit, "tijolo_baiano"); t.position.set(k * 0.405 + meia + (R() - 0.5) * 0.02, 0.012 + R() * 0.008, (R() - 0.5) * (0.02 + 0.008 * c)); t.rotation.set(0, (R() - 0.5) * (0.03 + 0.018 * c), (R() - 0.5) * (0.012 + 0.009 * c)); quieta(t); fi.add(t);
    }
    const m = new THREE.Mesh(new THREE.BoxGeometry(n * 0.405 - 0.02, H, 0.15), massa); m.position.set((n - 1) * 0.2025 + meia, H / 2, 0); m.layers.set(NOINK); fi.add(m);
    fiadas.push(fi);
  }
  const parede = new THREE.Group(); parede.position.set(X0, 0, Z0); fiadas.forEach((x) => parede.add(x)); g.add(parede); sombra(3.4, 1.3, X0 + 1.05, Z0 + 0.12);
  const solto = peca(kit, "tijolo_baiano", { cores: { obra_tijolo: "#e8cdb0", obra_tijolo_escuro: "#a5805f" }, escala: 1.12 }); quieta(solto); parede.add(solto);
  // o céu: o sol já baixo, a serra, o rio e a cidade acendendo do outro lado
  const ceu = tex(2048, 1024, (c) => {
    const W = 2048, H2 = 1024, l = c.createLinearGradient(0, 0, 0, H2); l.addColorStop(0, "#1c2f56"); l.addColorStop(0.34, "#4b4a78"); l.addColorStop(0.56, "#a9607a"); l.addColorStop(0.7, "#cf8368"); l.addColorStop(0.78, "#e6b07a"); l.addColorStop(1, "#c77a4e"); c.fillStyle = l; c.fillRect(0, 0, W, H2);
    const s = c.createRadialGradient(1240, 770, 10, 1240, 770, 420); s.addColorStop(0, "rgba(255,226,160,0.95)"); s.addColorStop(0.16, "rgba(255,200,120,0.55)"); s.addColorStop(1, "rgba(255,170,100,0)"); c.fillStyle = s; c.fillRect(0, 300, W, 724);
    for (let i = 0; i < 26; i++) { const x = R() * W, y = 250 + R() * 400, w = 120 + R() * 340; c.fillStyle = `rgba(${y > 480 ? "255,190,140" : "210,130,150"},${0.1 + R() * 0.16})`; c.beginPath(); c.ellipse(x, y, w, 7 + R() * 14, 0, 0, 7); c.fill(); }
    for (let i = 0; i < 70; i++) { c.fillStyle = `rgba(255,240,220,${0.2 + R() * 0.5})`; c.beginPath(); c.arc(R() * W, R() * 260, 1 + R() * 1.4, 0, 7); c.fill(); }
    const serra = (base: number, amp: number, cor: string, k: number) => { c.fillStyle = cor; c.beginPath(); c.moveTo(0, H2); for (let x = 0; x <= W; x += 16) c.lineTo(x, base - amp * (0.5 + 0.5 * Math.sin(x * 0.0031 * k + k)) - amp * 0.35 * Math.sin(x * 0.0093 * k)); c.lineTo(W, H2); c.fill(); };
    serra(812, 60, "#7a4660", 1); serra(838, 30, "#5a3450", 1.7);
    for (let i = 0; i < 90; i++) { const x = 180 + R() * 1700, w = 12 + R() * 26, h = 10 + R() * 52 * (1 - Math.abs(x - 1000) / 1100); c.fillStyle = "#40283f"; c.fillRect(x, 852 - h, w, h + 4); for (let y = 852 - h + 5; y < 848; y += 9) for (let q = x + 3; q < x + w - 4; q += 7) if (R() < 0.42) { c.fillStyle = "rgba(255,214,130,0.95)"; c.fillRect(q, y, 3, 4); } }
    const rio = c.createLinearGradient(0, 852, 0, 940); rio.addColorStop(0, "#f0a868"); rio.addColorStop(1, "#8a5068"); c.fillStyle = rio; c.fillRect(0, 852, W, 88);
    for (let i = 0; i < 150; i++) { c.fillStyle = `rgba(255,224,170,${0.15 + R() * 0.45})`; c.fillRect(R() * W, 856 + R() * 80, 20 + R() * 90, 2); }
    c.fillStyle = "#3d2a2a"; c.fillRect(0, 938, W, 90); for (let i = 0; i < 160; i++) { const x = R() * W, h = 8 + R() * 30; c.fillStyle = R() > 0.5 ? "#4a3a2c" : "#38302a"; c.beginPath(); c.ellipse(x, 942, 14 + R() * 26, h, 0, 0, 7); c.fill(); }
  });
  plano(34, 17, new THREE.MeshBasicMaterial({ map: ceu, fog: false, color: "#c4c4d0" }), [0, 6.6, -17]);
  const lados = new THREE.MeshBasicMaterial({ map: ceu, fog: false, color: "#a9a5ae" }); plano(34, 17, lados, [-14, 6.6, -2], [0, Math.PI / 2, 0]); plano(34, 17, lados, [14, 6.6, -2], [0, -Math.PI / 2, 0]);
  // a gambiarra de lâmpadas entre os pilares e o andaime
  const ponto = tex(64, 64, (c) => { const r = c.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(0.2, "rgba(255,255,255,0.85)"); r.addColorStop(0.5, "rgba(255,255,255,0.2)"); r.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = r; c.fillRect(0, 0, 64, 64); });
  const luzes: THREE.Sprite[] = [], fio = new THREE.MeshStandardMaterial({ color: "#1e1a1e", roughness: 0.8 });
  const cordao = (a: V3, b: V3, caida: number, n: number) => {
    const p = (u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u - caida * 4 * u * (1 - u), a[2] + (b[2] - a[2]) * u];
    const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 21 }, (_, k) => new THREE.Vector3(...p(k / 20)))), 40, 0.012, 5), fio); m.layers.set(NOINK); g.add(m);
    for (let k = 0; k < n; k++) { const q = p((k + 0.5) / n), s = new THREE.Sprite(new THREE.SpriteMaterial({ map: ponto, color: "#ffcf86", transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); s.position.set(q[0], q[1] - 0.06, q[2]); s.scale.setScalar(0.42); s.layers.set(NOINK); g.add(s); luzes.push(s); }
  };
  cordao([-3.4, 3.05, -2.9], [-1.75, 2.75, -4.2], 0.22, 4); cordao([-1.75, 2.75, -4.2], [0.55, 2.8, -4.4], 0.3, 6); cordao([0.55, 2.8, -4.4], [2.75, 2.75, -4.2], 0.3, 6); cordao([2.75, 2.75, -4.2], [5.2, 3.1, -3.0], 0.3, 6);
  const pl = (cor: string, i: number, d: number, p: V3) => { const l = new THREE.PointLight(cor, i, d, 1.4); l.position.set(...p); g.add(l); };
  pl("#ffc27a", 7, 5, [0.9, 2.5, -1.0]); pl("#ffb56e", 6, 4.6, [-2.2, 2.6, -1.4]); pl("#ffc88a", 6, 4.6, [2.9, 2.4, -1.2]);
  const poeira = new PoeiraNoAr([[-2.2, 0, -2.2], [1.9, 0, -2.2]], { porCentro: 16, raio: 1.3, altura: 2.4, cor: "#ffdcae" }); g.add(poeira.grupo);
  // o pó que sobe quando o tijolo bate no chão
  const nuvem = tex(128, 128, (c) => { const r = c.createRadialGradient(64, 64, 4, 64, 64, 62); r.addColorStop(0, "rgba(236,206,170,0.85)"); r.addColorStop(1, "rgba(236,206,170,0)"); c.fillStyle = r; c.fillRect(0, 0, 128, 128); });
  const po = Array.from({ length: 9 }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: nuvem, transparent: true, depthWrite: false, fog: false })); s.layers.set(NOINK); parede.add(s); return s; });
  return { grupo: g, posar: (f: number, quantas: number, cai = 1e9) => {
    poeira.posar(f);
    luzes.forEach((s, i) => { (s.material as THREE.SpriteMaterial).opacity = 0.8 + 0.12 * Math.sin(f * 0.09 + i * 1.7); });
    const n = Math.max(1, Math.min(FIADAS, quantas)); fiadas.forEach((x, i) => { x.visible = i < n; });
    // o tijolo solto em cima da última fiada: balança, escorrega para a frente e cai entre os dois
    const topo = fiadas[n - 1].position, t = Math.max(0, f - cai) / 30, antes = f > cai - 12 && f < cai ? Math.sin((f - cai + 12) * 1.1) * 0.05 : 0, escorrega = Math.min(1, t / 0.2), q = Math.max(0, t - 0.2);
    const y0 = topo.y + H + 0.01, e2 = escorrega * escorrega;
    solto.position.set(topo.x + 0.2, Math.max(0.02, y0 - 4.9 * q * q), 0.02 + 0.2 * e2 + 0.55 * Math.min(q, 0.68)); solto.rotation.set(0.35 * e2 + Math.min(PI2 - 0.35, 9.4 * q), 0.16 + antes, antes * 0.6);
    const b = q - Math.sqrt(y0 / 4.9);
    po.forEach((s, i) => { const u = Math.max(0, Math.min(1, b / 0.7)), a = (i / 9) * Math.PI * 2, d = 0.12 + 0.5 * Math.sqrt(u); s.visible = b > 0 && u < 1; s.position.set(topo.x + 0.2 + Math.cos(a) * d, 0.1 + 0.22 * u + 0.05 * (i % 3), 0.62 + Math.sin(a) * d * 0.5); s.scale.setScalar(0.22 + 0.4 * u); (s.material as THREE.SpriteMaterial).opacity = 0.75 * (1 - u); });
  } };
};

// ---------------- o escritório dos Claudes (2026-12-24) ----------------
/** o aceno que se vê de frente: o braço (um toco) sobe pelo LADO do corpo, cresce e balança. O do animarClaude gira para dentro do corpo */
export const acenar = (c: THREE.Object3D, f: number, k: number, dois = false, s = 0, abre = 0) => {
  no(c, "claude_corpo").rotation.z = Math.sin(f * 0.55 + s) * 0.06 * k;
  for (const [n, l] of [["claude_bracoD", 1], ["claude_bracoE", -1]] as [string, number][]) {
    if (l < 0 && !dois) continue;
    const b = no(c, n); b.scale.set(1 + (1.7 + abre * 1.3) * k, 1 + 0.25 * k, 1 + 0.25 * k); b.rotation.z = l * k * (0.85 - abre * 0.45 + Math.sin(f * 0.75 + s + l) * 0.4); b.position.y += 0.06 * k;
  }
};
/**
 * Um escritório de dois andares, à noite, em que todo funcionário é um Claude: mesas no térreo e no mezanino, o mural de
 * funcionário do mês (sempre o mesmo) e a cidade acesa nas janelas. Use com LOOKS.equipe e `aoRaio: 0.6`.
 * Devolve { grupo, posar(f, acena) }: `acena` = [início, fim] em que todos param e acenam juntos.
 */
export const equipe = (kit: Kit) => {
  const g = new THREE.Group(), R = rng(91);
  const X = 5.4, Z = -4.6, Zf = 8, A = 5.4, MZ = 2.02;
  const plano = (w: number, h: number, mat: THREE.Material, p: V3, rot: V3 = [0, 0, 0]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(...p); m.rotation.set(...rot); m.layers.set(NOINK); g.add(m); return m; };
  const bloco = (l: number, a: number, p: number, mat: THREE.Material, pos: V3) => { const m = new THREE.Mesh(new THREE.BoxGeometry(l, a, p), mat); m.position.set(...pos); m.layers.set(NOINK); m.receiveShadow = true; g.add(m); return m; };
  const cor = (c: string, r = 0.75) => new THREE.MeshStandardMaterial({ color: c, roughness: r });
  // o piso: carpete em placas, dois azuis
  const carpete = tex(1024, 1024, (c) => {
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const v = R() * 8 - 4; c.fillStyle = `rgb(${((i + j) % 2 ? [78, 92, 122] : [62, 74, 104]).map((n) => n + v).join(",")})`; c.fillRect(i * 256, j * 256, 256, 256); c.strokeStyle = "rgba(255,255,255,0.035)"; c.lineWidth = 5; for (let k = 8; k < 256; k += 16) { c.beginPath(); if ((i + j) % 2) { c.moveTo(i * 256 + k, j * 256); c.lineTo(i * 256 + k, j * 256 + 256); } else { c.moveTo(i * 256, j * 256 + k); c.lineTo(i * 256 + 256, j * 256 + k); } c.stroke(); } }
    for (let i = 0; i < 9000; i++) { c.fillStyle = `rgba(${R() > 0.5 ? "235,240,255" : "0,0,0"},${0.02 + R() * 0.045})`; c.fillRect(R() * 1024, R() * 1024, 3, 3); }
  });
  carpete.wrapS = carpete.wrapT = THREE.RepeatWrapping; carpete.repeat.set((2 * X) / 2.4, (Zf - Z) / 2.4);
  plano(2 * X, Zf - Z, new THREE.MeshStandardMaterial({ map: carpete, roughness: 0.95 }), [0, 0, (Zf + Z) / 2], [-Math.PI / 2, 0, 0]).receiveShadow = true;
  // as paredes: azul-tinta, com ripas de madeira no térreo
  const tinta = (w: number) => { const t = tex(1024, 1024, (c) => { c.fillStyle = "#33496b"; c.fillRect(0, 0, 1024, 1024); for (let i = 0; i < 8000; i++) { c.fillStyle = `rgba(${R() > 0.5 ? "230,240,255" : "0,0,0"},${0.012 + R() * 0.022})`; c.fillRect(R() * 1024, R() * 1024, 4, 4); } const e = c.createLinearGradient(0, 0, 0, 330); e.addColorStop(0, "rgba(6,10,22,0.6)"); e.addColorStop(1, "rgba(6,10,22,0)"); c.fillStyle = e; c.fillRect(0, 0, 1024, 330); }); t.wrapS = THREE.RepeatWrapping; t.repeat.set(w / 5.4, 1); return new THREE.MeshStandardMaterial({ map: t, roughness: 0.85 }); };
  plano(2 * X, A, tinta(2 * X), [0, A / 2, Z]); plano(Zf - Z, A, tinta(Zf - Z), [-X, A / 2, (Zf + Z) / 2], [0, Math.PI / 2, 0]); plano(Zf - Z, A, tinta(Zf - Z), [X, A / 2, (Zf + Z) / 2], [0, -Math.PI / 2, 0]);
  plano(2 * X, Zf - Z, cor("#1f2940", 0.95), [0, A, (Zf + Z) / 2], [Math.PI / 2, 0, 0]);
  const ripa = tex(512, 512, (c) => { c.fillStyle = "#1d2233"; c.fillRect(0, 0, 512, 512); for (let i = 0; i < 8; i++) { const v = R() * 16 - 8; c.fillStyle = `rgb(${[146, 116, 84].map((n) => n + v).join(",")})`; c.fillRect(i * 64 + 6, 0, 44, 512); for (let k = 0; k < 14; k++) { c.fillStyle = `rgba(50,28,10,${0.05 + R() * 0.08})`; c.fillRect(i * 64 + 6 + R() * 42, 0, 1 + R() * 2, 512); } c.fillStyle = "rgba(255,235,205,0.16)"; c.fillRect(i * 64 + 6, 0, 4, 512); } });
  ripa.wrapS = ripa.wrapT = THREE.RepeatWrapping; ripa.repeat.set((2 * X) / 1.1, 1);
  plano(2 * X, MZ - 0.2, new THREE.MeshStandardMaterial({ map: ripa, roughness: 0.7 }), [0, (MZ - 0.2) / 2, Z + 0.02]);
  // o mezanino: laje, testeira clara com a fita de luz embaixo, guarda-corpo de vidro
  bloco(2 * X, 0.22, 1.56, cor("#2a3247", 0.9), [0, MZ - 0.11, Z + 0.78]);
  bloco(2 * X, 0.3, 0.08, cor("#d8cdb8", 0.6), [0, MZ - 0.11, Z + 1.6]);
  const fita = new THREE.MeshBasicMaterial({ color: "#ffdca0", fog: false }); bloco(2 * X, 0.035, 0.05, fita, [0, MZ - 0.285, Z + 1.6]).receiveShadow = false;
  const aco = cor("#c9cfd8", 0.4); bloco(2 * X, 0.05, 0.06, aco, [0, MZ + 0.42, Z + 1.6]);
  for (let i = -4; i <= 4; i++) bloco(0.045, 0.4, 0.045, aco, [i * 1.35 + 0.675, MZ + 0.2, Z + 1.6]);
  plano(2 * X, 0.36, new THREE.MeshBasicMaterial({ color: "#9fc4e8", transparent: true, opacity: 0.1, depthWrite: false }), [0, MZ + 0.22, Z + 1.62]);
  // o mural: cinco funcionários do mês, sempre o mesmo
  const aceso = (q: THREE.Object3D, k: number) => q.traverse((x) => { const m = x as THREE.Mesh, mt = m.material as THREE.MeshStandardMaterial; if (m.isMesh) { m.castShadow = false; m.layers.set(NOINK); if (mt.map) { mt.emissive = new THREE.Color("#ffffff"); mt.emissiveMap = mt.map; mt.emissiveIntensity = k; } } });
  const placa = cartaz(3.3, 0.36, (c, W, H) => { c.fillStyle = "#e0a83e"; c.fillRect(0, 0, W, H); c.fillStyle = "#1d2540"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `900 ${H * 0.62}px "Inter", sans-serif`; c.fillText("FUNCIONÁRIO DO MÊS", W / 2, H * 0.54, W * 0.93); }, "#1d2540");
  placa.position.set(0, 4.04, Z + 0.05); aceso(placa, 0.5); g.add(placa);
  ["#4f8f8a", "#c98a3c", "#6d78b8", "#a85a6a", "#5b8a58"].forEach((fundo, i) => {
    const q = cartaz(0.62, 0.78, (c, W, H) => {
      c.fillStyle = "#efe7d6"; c.fillRect(0, 0, W, H); c.fillStyle = fundo; c.fillRect(W * 0.08, H * 0.06, W * 0.84, H * 0.68);
      c.fillStyle = "#d97757"; c.beginPath(); c.roundRect(W * 0.24, H * 0.22, W * 0.52, H * 0.32, W * 0.09); c.fill(); c.fillRect(W * 0.16, H * 0.36, W * 0.1, H * 0.09); c.fillRect(W * 0.74, H * 0.36, W * 0.1, H * 0.09); for (const x of [0.3, 0.4, 0.54, 0.64]) c.fillRect(W * x, H * 0.52, W * 0.065, H * 0.12);
      c.fillStyle = "#161b33"; c.fillRect(W * 0.36, H * 0.32, W * 0.06, H * 0.1); c.fillRect(W * 0.58, H * 0.32, W * 0.06, H * 0.1);
      c.textAlign = "center"; c.textBaseline = "middle"; c.font = `900 ${H * 0.15}px "Inter", sans-serif`; c.fillText(["JAN", "FEV", "MAR", "ABR", "MAI"][i], W / 2, H * 0.875);
    }, "#1d2540");
    q.scale.setScalar(0.88); q.position.set((i - 2) * 0.82, 3.47, Z + 0.05); aceso(q, 0.34); g.add(q);
  });
  // as janelas do alto, com a cidade acesa
  for (const [x, z, ry] of [[-3.85, Z + 0.03, 0], [3.85, Z + 0.03, 0], [-X + 0.03, -1.6, Math.PI / 2], [X - 0.03, -1.6, -Math.PI / 2]] as V3[]) {
    const pj = new THREE.Group(); const v = paisagem(2.0, 2.0, "noite", 5 + Math.round(x)); (v.material as THREE.MeshBasicMaterial).color.setRGB(1.35, 1.35, 1.6); v.layers.set(NOINK); pj.add(v);
    for (const [w, h, a, b] of [[2.12, 0.08, 0, 1.0], [2.12, 0.08, 0, -1.0], [0.08, 2.08, -1.02, 0], [0.08, 2.08, 1.02, 0], [0.06, 2.0, 0, 0]]) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.09), aco); m.position.set(a, b, 0.03); m.layers.set(NOINK); pj.add(m); }
    pj.position.set(x, 3.7, z); pj.rotation.y = ry; g.add(pj);
  }
  const mancha = tex(128, 128, (c) => { const r = c.createRadialGradient(64, 64, 8, 64, 64, 64); r.addColorStop(0, "rgba(0,0,0,0.7)"); r.addColorStop(0.6, "rgba(0,0,0,0.4)"); r.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = r; c.fillRect(0, 0, 128, 128); });
  const quieta = (ob: THREE.Object3D) => ob.traverse((x) => { const m = x as THREE.Mesh; if (m.isMesh) { m.castShadow = false; m.layers.set(NOINK); } });
  const pe = (n: string, x: number, y: number, z: number, ry = 0, sombra?: [number, number], esc = 1) => {
    const p = peca(kit, n, esc !== 1 ? { escala: esc } : {}); p.position.set(x, y, z); p.rotation.y = ry; quieta(p); g.add(p);
    if (sombra) plano(...sombra, new THREE.MeshBasicMaterial({ map: mancha, transparent: true, depthWrite: false }), [x, y + 0.012, z], [-Math.PI / 2, 0, ry]);
    return p;
  };
  // os funcionários: um digita, o do lado confere com a lupa
  type Func = { c: THREE.Object3D; lupa: THREE.Object3D | null; s: number };
  const turma: Func[] = [], papel = [cor("#e9e3d4", 0.9), cor("#d6cfbd", 0.9)];
  const posto = (x: number, y: number, z: number, confere: boolean, i: number) => {
    const m = pe("mesa_claude", x, y, z, 0, y < 1 ? [1.9, 1.2] : undefined);
    const c = pe("claude", x, y, z - 0.74, 0, y < 1 ? [1.6, 1.1] : undefined);
    let lupa: THREE.Object3D | null = null;
    if (confere) { lupa = peca(kit, "lupa", { escala: 2.3 }); quieta(lupa); c.add(lupa); }
    else { const nb = peca(kit, "notebook", { escala: 0.95 }); quieta(nb); nb.position.set(i % 2 ? 0.4 : -0.4, 0.5, 0.02); nb.rotation.y = Math.PI + (i % 2 ? -0.75 : 0.75); m.add(nb); }
    const n = 3 + (i % 4); for (let k = 0; k < n; k++) { const f = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.03, 0.22), papel[k % 2]); f.position.set(i % 2 ? -0.38 : 0.38, 0.515 + k * 0.03, 0.05); f.rotation.y = (R() - 0.5) * 0.35; f.layers.set(NOINK); m.add(f); }
    turma.push({ c, lupa, s: i * 1.7 + 2 });
  };
  [-3.5, -1.95, -0.2, 1.95, 3.5].forEach((x, i) => posto(x, 0, -2.42, i % 2 === 1, i));
  [-3.0, -1.5, 0, 1.5, 3.0].forEach((x, i) => posto(x, MZ, Z + 1.18, i % 2 === 0, i + 5));
  pe("vaso_planta", -2.75, 0, -1.2, 0.4, [1.1, 1.1], 1.15); pe("vaso_planta", 2.85, 0, -1.0, 1.4, [1.1, 1.1], 1.2); pe("vaso_planta", -4.7, 0, 0.6, 0, [1.1, 1.1], 1.3); pe("vaso_planta", 4.7, 0, 0.8, 2, [1.1, 1.1], 1.3);
  for (const x of [-4.55, -2.7, 0.75, 2.75, 4.55]) pe("estante_livros", x, 0, Z + 0.24, 0, undefined, 0.94);
  for (const [x, y] of [[-2.35, 3.35], [2.35, 3.35]]) pe("luminaria_pendente", x, y, -2.1);
  // as luzes de cena: a fita do mezanino, as mesas de cima e os pendentes
  const pl = (c: string, i: number, d: number, p: V3) => { const l = new THREE.PointLight(c, i, d, 1.4); l.position.set(...p); g.add(l); };
  pl("#ffd9a0", 4.5, 4.2, [-2.6, 1.6, -2.9]); pl("#ffd9a0", 4.5, 4.2, [0.1, 1.6, -2.9]); pl("#ffd9a0", 4.5, 4.2, [2.7, 1.6, -2.9]);
  pl("#ffe2b8", 5, 4.4, [-1.9, 3.3, -2.7]); pl("#ffe2b8", 5, 4.4, [1.9, 3.3, -2.7]);
  // o avião de papel, que cruza o escritório no começo
  const av = new THREE.Group(), geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute([0, 0, 0.3, -0.17, 0.05, -0.2, -0.02, 0.05, -0.2, 0, 0, 0.3, 0.02, 0.05, -0.2, 0.17, 0.05, -0.2, 0, 0, 0.3, -0.02, 0.05, -0.2, 0, -0.08, -0.2, 0, 0, 0.3, 0, -0.08, -0.2, 0.02, 0.05, -0.2], 3)); geo.computeVertexNormals();
  const am = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: "#f1ebdd", roughness: 0.8, side: THREE.DoubleSide, emissive: new THREE.Color("#8f8a7c"), emissiveIntensity: 0.35 })); am.layers.set(NOINK); av.add(am); av.scale.setScalar(1.25); g.add(av);
  const rota = new THREE.CatmullRomCurve3([[2.1, 3.0, -2.9], [1.15, 3.05, -1.9], [0.1, 2.35, -1.0], [-0.75, 2.45, -0.9], [-1.9, 2.0, -1.4], [-3.4, 1.5, -2.2]].map((p) => new THREE.Vector3(...(p as V3))));
  const poeira = new PoeiraNoAr([[-2, 0, -1.4], [2, 0, -1.4]], { porCentro: 12, raio: 1.3, altura: 2.8, cor: "#ffe6c4" }); g.add(poeira.grupo);
  const posar = (f: number, acena: [number, number]) => {
    poeira.posar(f);
    const u = clamp01((f + 4) / 88); av.visible = u < 1; const p = rota.getPointAt(u), q = rota.getPointAt(Math.min(1, u + 0.02)); av.position.copy(p); av.up.set(0, 1, 0); if (u < 0.98) av.lookAt(q); am.rotation.z = Math.sin(f * 0.16) * 0.3;
    const [a, b] = acena, k = Math.min(smooth(clamp01((f - a + 5) / 5)), 1 - smooth(clamp01((f - b) / 8)));
    turma.forEach(({ c, lupa, s }, i) => {
      const on = f >= a && f < b + 6;
      animarClaude(c, f, { semente: s, olhar: [lerp(Math.sin(f * 0.05 + s * 2) * 0.7, 0, k), lerp(-0.9, 0.25, k)], ...(on ? { aceno: [a, b + 6] as [number, number] } : {}), viradas: [a - 4, b + 4] });
      if (on) acenar(c, f, k, i % 2 === 1, i);
      const bE = no(c, "claude_bracoE"), bD = no(c, "claude_bracoD"), t = (1 - k) * (lupa ? 0.3 : 1);
      bE.rotation.z -= t * (0.25 + 0.3 * Math.sin(f * 0.75 + s)); if (!on) bD.rotation.z += t * (0.25 + 0.3 * Math.sin(f * 0.75 + s + 2.2));
      if (lupa) { const v = Math.sin(f * 0.07 + s) * (1 - k); lupa.position.set(lerp(0.2 + v * 0.16, -0.5, k), lerp(0.16, 0.05, k), 0.46); lupa.rotation.z = lerp(-0.1 + v * 0.18, 0.25, k); }
      c.position.y = (i < 5 ? 0 : MZ + 0.14) + (on ? Math.abs(Math.sin((f - a) * 0.3 + i * 0.6)) * 0.3 * k : 0);
    });
  };
  return { grupo: g, posar };
};

// ---------------- a biblioteca (2026-12-25) ----------------
/**
 * Estica o braço (um toco) do Claude até o ponto `alvo` (no espaço dele, em metros), com k de 0 a 1: carimbar, pegar, levantar,
 * jogar. Chame em todo quadro, depois do animarClaude (com k 0, o braço volta ao normal). Esticado, o material de brilho aveludado
 * estoura em branco quando o braço aponta para baixo: por isso ele ganha um material fosco só dele, mais escuro para baixo.
 */
export const alcancar = (c: THREE.Object3D, lado: "E" | "D", alvo: V3, k: number) => {
  const b = no(c, `claude_braco${lado}`), v = new THREE.Vector3(alvo[0] - b.position.x, alvo[1] - b.position.y, alvo[2] - b.position.z), d = v.length(); v.normalize();
  b.traverse((x) => {
    const m = x as THREE.Mesh; if (!m.isMesh) return;
    let mt = m.material as THREE.MeshPhysicalMaterial;
    if (!mt.userData.fosco) { mt = mt.clone(); mt.userData = { fosco: mt.color.clone() }; mt.sheen = 0; mt.clearcoat = 0; mt.roughness = 0.95; mt.metalness = 0; mt.normalMap = null; mt.roughnessMap = null; mt.specularIntensity = 0.15; mt.envMapIntensity = 0.4; m.material = mt; }
    mt.color.copy(mt.userData.fosco as THREE.Color).multiplyScalar(lerp(1, 0.72 - 0.36 * clamp01(-v.y * 1.3), k));
  });
  if (k <= 0) return;
  b.quaternion.slerp(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(lado === "D" ? 1 : -1, 0, 0), v), k); b.scale.set(lerp(1, Math.max(0.9, d / 0.18), k), 1, 1);
};
/** uma nota: o caderno de lombada para a frente (largura = a espessura dela). `frente`: o desenho da capa, no lado de +x */
export const nota = (cor: string, e = 0.085, h = 0.35, p = 0.26, titulo?: string) => {
  const g = new THREE.Group(), papel = new THREE.MeshStandardMaterial({ color: "#efe7d6", roughness: 0.9 }), capa = new THREE.MeshStandardMaterial({ color: cor, roughness: 0.6 });
  const cx = (l: number, a: number, q: number, m: THREE.Material | THREE.Material[], x: number, y: number, z: number) => { const o = new THREE.Mesh(new THREE.BoxGeometry(l, a, q), m); o.position.set(x, y, z); o.layers.set(NOINK); g.add(o); return o; };
  cx(e, h, p, capa, 0, h / 2, 0); cx(e * 0.72, 0.006, p * 0.92, papel, 0, h + 0.001, -0.004);
  cx(e * 0.66, h * 0.36, 0.006, papel, 0, h * 0.62, p / 2 + 0.001);
  if (titulo) { const t = new THREE.MeshStandardMaterial({ color: "#c4bdae", roughness: 0.95, map: tex(384, 256, (c) => { c.fillStyle = "#efe7d6"; c.fillRect(0, 0, 384, 256); c.fillStyle = "#0c1026"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = '900 74px "Inter", sans-serif'; c.fillText(titulo, 192, 88, 356); c.fillStyle = "#b9ae9a"; for (const [y, w] of [[150, 270], [186, 200]]) c.fillRect(192 - w / 2, y, w, 14); }) }); cx(p * 0.84, h * 0.44, 0.004, t, 0, h * 0.6, 0).rotation.y = Math.PI / 2; g.children[g.children.length - 1].position.x = e / 2 + 0.003; }
  return g;
};
/**
 * Uma biblioteca pequena, à noite: a estante de nogueira cobre a parede do fundo e a da direita, com `total` notas contadas de
 * verdade, uma cor por assunto e uma plaquinha de latão em cada um (`areas`: sete pares [nome, cor]; `letreiro`: a placa do alto); à esquerda, a janela com a lua, a planta e o cartaz de
 * silêncio. Use com LOOKS.biblioteca e `aoRaio: 0.6`.
 * Devolve { grupo, posar(f), escada, vagas, corNota }: `vagas` são os lugares das `soltas` notas tiradas da
 * estante, as mais próximas de `perto`: ponha nelas uma nota() para cada vaga.
 */
export const biblioteca = (kit: Kit, o: { total?: number; soltas?: number; perto?: V3; areas?: [string, string][]; letreiro?: string } = {}) => {
  const g = new THREE.Group(), R = rng(33), total = o.total ?? 600, soltas = o.soltas ?? 0, perto = o.perto ?? [3.55, 1.8, 0];
  const X = 4.4, Z = -3.1, Zf = 8, A = 3.9, P = 0.34, Y0 = 0.2, PASSO = 0.47, N = 5;
  const plano = (w: number, h: number, mat: THREE.Material, p: V3, rot: V3 = [0, 0, 0]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(...p); m.rotation.set(...rot); m.layers.set(NOINK); g.add(m); return m; };
  const bloco = (l: number, a: number, p: number, mat: THREE.Material, pos: V3, pai: THREE.Object3D = g) => { const m = new THREE.Mesh(new THREE.BoxGeometry(l, a, p), mat); m.position.set(...pos); m.layers.set(NOINK); m.receiveShadow = true; pai.add(m); return m; };
  const cor = (c: string, r = 0.75, metal = 0) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: metal });
  const quieta = (ob: THREE.Object3D) => ob.traverse((x) => { const m = x as THREE.Mesh; if (m.isMesh) { m.castShadow = false; m.layers.set(NOINK); } });
  // o piso de tábua e o tapete
  const chao = pisoMadeira(2 * X, Zf - Z, "#7b5236", 0.2); chao.position.z += (Zf + Z) / 2; chao.traverse((x) => x.layers.set(NOINK)); g.add(chao);
  const tapete = tex(1024, 768, (c) => {
    c.fillStyle = "#244a5e"; c.fillRect(0, 0, 1024, 768); c.strokeStyle = "#d3a350"; c.lineWidth = 12; c.strokeRect(46, 46, 932, 676); c.strokeStyle = "#8fb7b0"; c.lineWidth = 5; c.strokeRect(76, 76, 872, 616);
    c.fillStyle = "#2d5a70"; for (let i = 0; i < 9; i++) for (let j = 0; j < 6; j++) { c.save(); c.translate(152 + i * 90, 160 + j * 90); c.rotate(Math.PI / 4); c.fillRect(-20, -20, 40, 40); c.restore(); }
    for (let i = 0; i < 9000; i++) { c.fillStyle = `rgba(${R() > 0.5 ? "240,235,220" : "0,0,0"},${0.02 + R() * 0.05})`; c.fillRect(R() * 1024, R() * 768, 4, 3); }
  });
  const tp = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 3.4), new THREE.MeshStandardMaterial({ map: tapete, roughness: 0.95 })); tp.rotation.x = -Math.PI / 2; tp.position.set(0, 0.012, 0.55); tp.receiveShadow = true; tp.layers.set(NOINK); g.add(tp);
  // as paredes: verde-azulado escuro, com o rodateto
  const tinta = (w: number) => { const t = tex(1024, 1024, (c) => { c.fillStyle = "#3d5f69"; c.fillRect(0, 0, 1024, 1024); for (let i = 0; i < 8000; i++) { c.fillStyle = `rgba(${R() > 0.5 ? "230,245,240" : "0,0,0"},${0.012 + R() * 0.022})`; c.fillRect(R() * 1024, R() * 1024, 4, 4); } const e = c.createLinearGradient(0, 0, 0, 300); e.addColorStop(0, "rgba(6,12,18,0.55)"); e.addColorStop(1, "rgba(6,12,18,0)"); c.fillStyle = e; c.fillRect(0, 0, 1024, 300); }); t.wrapS = THREE.RepeatWrapping; t.repeat.set(w / 4, 1); return new THREE.MeshStandardMaterial({ map: t, roughness: 0.88 }); };
  plano(2 * X, A, tinta(2 * X), [0, A / 2, Z]); plano(Zf - Z, A, tinta(Zf - Z), [-X, A / 2, (Zf + Z) / 2], [0, Math.PI / 2, 0]); plano(Zf - Z, A, tinta(Zf - Z), [X, A / 2, (Zf + Z) / 2], [0, -Math.PI / 2, 0]);
  plano(2 * X, Zf - Z, cor("#2b3338", 0.95), [0, A, (Zf + Z) / 2], [Math.PI / 2, 0, 0]);
  // a nogueira, com veio
  const veio = tex(512, 512, (c) => { c.fillStyle = "#6a4129"; c.fillRect(0, 0, 512, 512); for (let i = 0; i < 260; i++) { c.fillStyle = `rgba(${R() > 0.55 ? "25,10,4" : "214,150,98"},${0.03 + R() * 0.07})`; c.fillRect(0, R() * 512, 512, 1 + R() * 4); } });
  const nog = new THREE.MeshStandardMaterial({ map: veio, roughness: 0.6 }), fundo = cor("#2a1910", 0.9), latao = cor("#c79a45", 0.35, 0.6);
  const lado = nog.clone(); lado.map = veio.clone(); lado.map.rotation = Math.PI / 2; lado.map.needsUpdate = true;
  for (const [w, p, ry] of [[2 * X, [0, A - 0.07, Z + 0.05], 0], [Zf - Z, [-X + 0.05, A - 0.07, (Zf + Z) / 2], Math.PI / 2], [Zf - Z, [X - 0.05, A - 0.07, (Zf + Z) / 2], Math.PI / 2]] as [number, V3, number][]) { const m = bloco(w, 0.14, 0.1, nog, p); m.rotation.y = ry; }

  // as estantes: a do fundo, em cinco vãos, e a da direita, em dois; um assunto por vão
  const AREAS = o.areas ?? [["CONTEÚDO", "#3f8f8a"], ["PRODUTOS", "#d3a03f"], ["MARKETING", "#c4685a"], ["ESTUDOS", "#5f7fb8"], ["CLIENTES", "#4f9a86"], ["FINANCEIRO", "#8f79b0"], ["PENDÊNCIAS", "#cf8a4a"]];
  type Vao = { c: [number, number]; l: number; ry: number; cor: string; nome: string };
  const L = 1.35, vaos: Vao[] = [0, 1, 2, 3, 4].map((i) => ({ c: [-2.35 + L * (i + 0.5), Z + P / 2] as [number, number], l: L, ry: 0, cor: AREAS[i][1], nome: AREAS[i][0] }));
  for (const i of [0, 1]) vaos.push({ c: [X - P / 2, Z + P + 1.5 * (i + 0.5)], l: 1.5, ry: -Math.PI / 2, cor: AREAS[5 + i][1], nome: AREAS[5 + i][0] });
  const alto = Y0 + N * PASSO;
  const grupos = vaos.map((v) => {
    const q = new THREE.Group(); q.position.set(v.c[0], 0, v.c[1]); q.rotation.y = v.ry; g.add(q);
    bloco(v.l, alto, 0.03, fundo, [0, alto / 2, -P / 2 + 0.02], q); bloco(v.l, Y0 - 0.02, P, nog, [0, (Y0 - 0.02) / 2, 0], q);
    for (let r = 0; r <= N; r++) bloco(v.l, 0.045, P, nog, [0, Y0 + r * PASSO - 0.0225, 0], q);
    for (const s of [-1, 1]) bloco(0.07, alto, P + 0.05, lado, [s * v.l / 2, alto / 2, 0.02], q);
    bloco(v.l + 0.08, 0.13, P + 0.12, nog, [0, alto + 0.05, 0.03], q);
    const pl = cartaz(0.64, 0.115, (c, W, H) => { c.fillStyle = "#d8ad57"; c.fillRect(0, 0, W, H); c.fillStyle = "#2a1910"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `900 ${H * 0.68}px "Inter", sans-serif`; c.fillText(v.nome, W / 2, H * 0.54, W * 0.9); }, "#7a5a22");
    pl.position.set(0, Y0 + 4 * PASSO - 0.02, P / 2 + 0.015); quieta(pl); q.add(pl);
    return q;
  });
  // as notas: `total` contadas, repartidas pelo comprimento das prateleiras
  const filas: { v: number; r: number; l: number; n: number }[] = []; vaos.forEach((v, i) => { for (let r = 0; r < N; r++) filas.push({ v: i, r, l: v.l - 0.09, n: 0 }); });
  const soma = filas.reduce((a, x) => a + x.l, 0); let posto = 0; filas.forEach((x) => { x.n = Math.floor((x.l / soma) * total); posto += x.n; }); for (let i = 0; posto < total; i = (i + 7) % filas.length) { filas[i].n++; posto++; }
  type Lugar = { p: V3; ry: number; rz: number; e: number; h: number; cor: string; area: string; d: number };
  const lugares: Lugar[] = []; const cc = new THREE.Color();
  for (const x of filas) {
    const v = vaos[x.v], pesos = Array.from({ length: x.n }, () => 0.75 + R() * 0.5), s = pesos.reduce((a, b) => a + b, 0); let u = -x.l / 2;
    for (const w of pesos) {
      const e = (w / s) * x.l, h = 0.31 + R() * 0.07, lx = u + e / 2, lz = 0.02 + R() * 0.022; u += e;
      const cs = Math.cos(v.ry), sn = Math.sin(v.ry), claro = R();
      cc.set(claro < 0.2 ? "#e5dbc6" : v.cor); cc.offsetHSL((R() - 0.5) * 0.025, -0.06 + (R() - 0.5) * 0.08, claro < 0.2 ? -0.05 + (R() - 0.5) * 0.05 : -0.045 + (R() - 0.5) * 0.13);
      const p: V3 = [v.c[0] + lx * cs + lz * sn, Y0 + x.r * PASSO + 0.001, v.c[1] - lx * sn + lz * cs];
      lugares.push({ p, ry: v.ry, rz: 0, e: e * 0.93, h, cor: `#${cc.getHexString()}`, area: v.cor, d: v.ry ? 99 : Math.hypot(p[0] - perto[0], (p[1] + 0.17 - perto[1]) * 3) });
    }
  }
  const ordem = lugares.map((l, i) => [l.d, i]).sort((a, b) => a[0] - b[0]).slice(0, soltas).map((x) => x[1]).sort((a, b) => lugares[a].p[0] - lugares[b].p[0]);
  ordem.forEach((i, k) => { lugares[i].cor = "#" + cc.set(lugares[i].area).multiplyScalar(k % 2 ? 0.82 : 0.9).getHexString(); }); // as tiradas têm sempre a cor do assunto
  const fixas = lugares.filter((_, i) => !ordem.includes(i));
  const lomb = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.62 }), fixas.length);
  const rabisco = (s: number) => new THREE.MeshStandardMaterial({ roughness: 0.85, map: tex(64, 128, (c) => { const q = rng(s); c.fillStyle = "#efe7d6"; c.fillRect(0, 0, 64, 128); c.fillStyle = "#3a4058"; c.fillRect(20, 16, 24, 40 + q() * 14); c.fillStyle = "#a59b88"; c.fillRect(18, 78, 9, 26 + q() * 14); c.fillRect(36, 78, 9, 18 + q() * 18); }) });
  const etq = [5, 6, 7].map((s) => new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), rabisco(s), Math.ceil(fixas.length / 3)));
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), EU = new THREE.Euler(), S = new THREE.Vector3(), PV = new THREE.Vector3(); const conta = [0, 0, 0];
  fixas.forEach((l, i) => {
    EU.set(0, l.ry, 0); Q.setFromEuler(EU); PV.set(l.p[0], l.p[1] + l.h / 2, l.p[2]); S.set(l.e, l.h, 0.26); M.compose(PV, Q, S); lomb.setMatrixAt(i, M); lomb.setColorAt(i, cc.set(l.cor));
    const k = i % 3, a = 0.1305; PV.set(l.p[0] + Math.sin(l.ry) * a, l.p[1] + l.h * 0.62, l.p[2] + Math.cos(l.ry) * a); S.set(l.e * 0.66, l.h * 0.36, 0.006); M.compose(PV, Q, S); etq[k].setMatrixAt(conta[k]++, M);
  });
  etq.forEach((m, k) => { m.count = conta[k]; }); for (const m of [lomb, ...etq]) { m.instanceMatrix.needsUpdate = true; m.frustumCulled = false; m.layers.set(NOINK); m.receiveShadow = true; g.add(m); }
  if (fixas.length + ordem.length !== total) throw new Error(`biblioteca: ${fixas.length + ordem.length} notas, e não ${total}`);

  // o letreiro, aceso
  const aceso = (q: THREE.Object3D, k: number) => q.traverse((x) => { const m = x as THREE.Mesh, mt = m.material as THREE.MeshStandardMaterial; if (m.isMesh) { m.castShadow = false; m.layers.set(NOINK); if (mt.map) { mt.emissive = new THREE.Color("#ffffff"); mt.emissiveMap = mt.map; mt.emissiveIntensity = k; } } });
  const placa = cartaz(2.1, 0.36, (c, W, H) => { c.fillStyle = "#1c3038"; c.fillRect(0, 0, W, H); c.strokeStyle = "#d3a350"; c.lineWidth = 5; c.strokeRect(8, 8, W - 16, H - 16); c.fillStyle = "#ffe9bd"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `900 ${H * 0.56}px "Inter", sans-serif`; c.fillText(o.letreiro ?? "BIBLIOTECA", W / 2, H * 0.54, W * 0.86); }, "#d3a350");
  placa.position.set(0.1, alto + 0.36, Z + 0.3); aceso(placa, 0.55); g.add(placa);
  // a esquerda: a janela com a lua, o cartaz de silêncio, a planta e uma pilha de livros
  const jan = new THREE.Group(); const ceu = tex(512, 768, (c) => {
    const l = c.createLinearGradient(0, 0, 0, 768); l.addColorStop(0, "#15264f"); l.addColorStop(0.65, "#35508a"); l.addColorStop(1, "#5d74a6"); c.fillStyle = l; c.fillRect(0, 0, 512, 768);
    for (let i = 0; i < 70; i++) { c.fillStyle = `rgba(255,255,255,${0.3 + R() * 0.6})`; const s = 1.5 + R() * 2.5; c.fillRect(R() * 512, R() * 430, s, s); }
    const h = c.createRadialGradient(330, 210, 40, 330, 210, 190); h.addColorStop(0, "rgba(255,244,214,0.55)"); h.addColorStop(1, "rgba(255,244,214,0)"); c.fillStyle = h; c.fillRect(0, 0, 512, 500); c.fillStyle = "#fff3d3"; c.beginPath(); c.arc(330, 210, 62, 0, 7); c.fill();
    for (let i = 0, x = -10; x < 512; i++) { const w = 60 + R() * 60, al = 150 + R() * 170; c.fillStyle = "#1a2748"; c.fillRect(x, 768 - al, w, al); for (let y = 768 - al + 18; y < 750; y += 30) for (let k = 10; k < w - 16; k += 22) if (R() < 0.4) { c.fillStyle = "#ffcf85"; c.fillRect(x + k, y, 9, 13); } x += w + 3; }
  });
  const vd = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.95), new THREE.MeshBasicMaterial({ map: ceu, fog: false })); vd.layers.set(NOINK); jan.add(vd);
  for (const [w, h, a, b] of [[1.5, 0.11, 0, 1.0], [1.56, 0.1, 0, -1.01], [0.11, 2.1, -0.7, 0], [0.11, 2.1, 0.7, 0], [0.05, 1.95, 0, 0], [1.3, 0.05, 0, 0.3], [1.3, 0.05, 0, -0.4]]) bloco(w, h, 0.12, nog, [a, b, 0.05], jan);
  jan.position.set(-3.42, 1.98, Z + 0.03); g.add(jan);
  const sil = cartaz(0.92, 0.46, (c, W, H) => { c.fillStyle = "#efe6d2"; c.fillRect(0, 0, W, H); c.fillStyle = "#a8433a"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `900 ${H * 0.36}px "Inter", sans-serif`; c.fillText("SILÊNCIO", W / 2, H * 0.53, W * 0.86); }, "#5a3a24");
  sil.position.set(-X + 0.04, 2.1, -1.35); sil.rotation.y = Math.PI / 2; aceso(sil, 0.2); g.add(sil);
  const mancha = tex(128, 128, (c) => { const r = c.createRadialGradient(64, 64, 8, 64, 64, 64); r.addColorStop(0, "rgba(0,0,0,0.7)"); r.addColorStop(0.6, "rgba(0,0,0,0.4)"); r.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = r; c.fillRect(0, 0, 128, 128); });
  const pe = (n: string, x: number, y: number, z: number, ry = 0, sombra?: [number, number], esc = 1) => { const p = peca(kit, n, esc !== 1 ? { escala: esc } : {}); p.position.set(x, y, z); p.rotation.y = ry; quieta(p); g.add(p); if (sombra) plano(...sombra, new THREE.MeshBasicMaterial({ map: mancha, transparent: true, depthWrite: false }), [x, y + 0.02, z], [-Math.PI / 2, 0, ry]); return p; };
  pe("vaso_planta", -2.95, 0, -2.35, 0.4, [1.1, 1.1], 1.25); pe("vaso_planta", -3.95, 0, -0.6, 1.4, [1.1, 1.1], 1.35);
  for (let k = 0; k < 7; k++) { const c0 = ["#3f8f8a", "#d3a03f", "#c4685a", "#5f7fb8"][k % 4], q = nota(c0, 0.08, 0.38, 0.28); q.rotation.set(0, 0.3 + (R() - 0.5) * 0.7, Math.PI / 2); q.position.set(-3.75 + 0.19, 0.04 + k * 0.081, -2.3); g.add(q); }
  // as luzes: três globos pendurados, a fita quente debaixo da cornija e o azul da lua
  const vidro = new THREE.MeshStandardMaterial({ color: "#fff0d2", emissive: new THREE.Color("#ffd9a0"), emissiveIntensity: 1.5, roughness: 0.4 });
  for (const p of [[-1.75, 3.1, -1.5], [1.75, 3.1, -1.5]] as V3[]) {
    const bola = new THREE.Mesh(new THREE.SphereGeometry(0.17, 32, 24), vidro), hst = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.013, A - p[1], 10), latao), cp = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.1, 0.08, 24), latao);
    bola.position.set(...p); hst.position.set(p[0], (A + p[1]) / 2, p[2]); cp.position.set(p[0], p[1] + 0.17, p[2]); for (const m of [bola, hst, cp]) { m.layers.set(NOINK); g.add(m); }
  }
  const pl = (c: string, i: number, d: number, p: V3) => { const l = new THREE.PointLight(c, i, d, 1.4); l.position.set(...p); g.add(l); };
  pl("#ffd9a4", 5.2, 5, [-1.6, 2.4, -1.35]); pl("#ffd9a4", 5.2, 5, [0.5, 2.4, -1.35]); pl("#ffd9a4", 15, 7.5, [2.9, 3.4, 0.7]); pl("#8fb2ff", 5, 4, [-3.4, 2.1, -2.3]);
  const poeira = new PoeiraNoAr([[-2.0, 0, -1.3], [1.6, 0, -1.3]], { porCentro: 16, raio: 1.3, altura: 2.6, cor: "#ffe6c4" }); g.add(poeira.grupo);
  const escada = peca(kit, "escada_biblioteca"); quieta(escada); g.add(escada);
  // o trilho de latão da escada
  bloco(6.6, 0.035, 0.035, latao, [0.98, alto + 0.05, Z + P + 0.12]);
  return { grupo: g, posar: (f: number) => poeira.posar(f), escada, vagas: ordem.map((i) => lugares[i]) };
};

// ---------------- a portaria (2026-12-25) ----------------
/** um bilhete de papel: folha curvada, escrita à mão em maiúsculas, com a fita em cima. Frente para +z, pivô no meio */
export const bilhete = (linhas: string[], cor: string, w: number, h: number, o: { tinta?: string; fita?: boolean; curva?: number; tachinha?: string; corpo?: number; forte?: number } = {}) => {
  const g = new THREE.Group(), px = Math.min(1000, 1500 / Math.max(w, h));
  const t = tex(Math.round(w * px), Math.round(h * px), (c) => {
    const W = w * px, H = h * px; c.fillStyle = cor; c.fillRect(0, 0, W, H);
    const l = c.createLinearGradient(0, 0, 0, H); l.addColorStop(0, "rgba(0,0,0,0.10)"); l.addColorStop(0.2, "rgba(0,0,0,0)"); l.addColorStop(1, "rgba(255,255,255,0.10)"); c.fillStyle = l; c.fillRect(0, 0, W, H);
    c.fillStyle = o.tinta ?? "#20243a"; c.strokeStyle = o.tinta ?? "#20243a"; c.textAlign = "center"; c.textBaseline = "middle"; c.lineJoin = "round";
    let corpo = (H * 0.86) / linhas.length / 1.06 * (o.corpo ?? 1); c.font = `italic 600 ${corpo}px "Mali", sans-serif`;
    const larg = Math.max(...linhas.map((x) => c.measureText(x).width)); if (larg > W * 0.87) { corpo *= (W * 0.87) / larg; c.font = `italic 600 ${corpo}px "Mali", sans-serif`; }
    c.lineWidth = corpo * (o.forte ?? 0.06);
    linhas.forEach((x, i) => { const y = H * 0.52 + (i - (linhas.length - 1) / 2) * corpo * 1.1; c.fillText(x, W / 2, y); c.strokeText(x, W / 2, y); });
  });
  const geo = new THREE.PlaneGeometry(w, h, 6, 10), p = geo.attributes.position as THREE.BufferAttribute, cv = o.curva ?? 0.05;
  for (let i = 0; i < p.count; i++) { const u = Math.max(0, (h / 2 - p.getY(i)) / h); p.setZ(i, cv * u ** 2.2 * h * 2 + Math.sin((p.getX(i) / w) * 5) * 0.002); }
  geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: t, roughness: 0.92, side: THREE.DoubleSide })); m.castShadow = m.receiveShadow = true; if (!o.fita) m.layers.set(NOINK); g.add(m);
  if (o.fita) { const f = new THREE.Mesh(new THREE.PlaneGeometry(Math.min(0.22, w * 0.4), 0.055), new THREE.MeshStandardMaterial({ color: "#e9dfb4", roughness: 0.5, transparent: true, opacity: 0.86 })); f.position.set(0, h / 2 - 0.006, 0.006); f.rotation.z = 0.05; f.layers.set(NOINK); g.add(f); }
  if (o.tachinha) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.019, 18, 14), new THREE.MeshStandardMaterial({ color: o.tachinha, roughness: 0.3 })); s.position.set(0, h / 2 - 0.03, 0.012); s.layers.set(NOINK); g.add(s); }
  return g;
};
/** os momentos de uma cancela: "cai" e "sobe" animam a partir do quadro; "alto" e "baixo" trocam na hora (num corte) */
export type MomentoCancela = [number, "cai" | "sobe" | "alto" | "baixo"];
/** onde está o braço no quadro f (1 = em pé, 0 = embaixo), para o `girar`: antes de cair, sobe um pouco; bate no quadro + 8 e quica */
export const cancelaEm = (momentos: MomentoCancela[], f: number) => {
  let a = 1; const Q = 8;
  for (const [q, t] of momentos) {
    if (t === "alto" && f >= q) a = 1; if (t === "baixo" && f >= q) a = 0;
    if (t === "cai" && f >= q - 5) { const u = f - q; a = u < 0 ? 1 + 0.035 * Math.sin(((u + 5) / 5) * Math.PI) : u < Q ? 1 - (u / Q) ** 2 : 0.085 * Math.abs(Math.sin((u - Q) * 0.42)) * Math.exp(-(u - Q) / 5); }
    if (t === "sobe" && f >= q) { const u = f - q; a = u < 3 ? -0.02 * Math.sin((u / 3) * Math.PI) : smooth((u - 3) / 9) + 0.05 * Math.sin(clamp01((u - 9) / 9) * Math.PI); }
  }
  return a;
};
/**
 * A cancela: a caixa (`visor`: até duas linhas) e o braço listrado, que sai para -x (`placa`: o aviso pendurado nele).
 * `girar(a)`: 0 = embaixo, 1 = em pé (use o cancelaEm). `luz("verde" | "vermelha" | "amarela")`: a lâmpada e a barra do visor.
 */
export const cancela = (kit: Kit, o: { visor?: string[]; placa?: string[]; comprimento?: number } = {}) => {
  const g = new THREE.Group(), L = o.comprimento ?? 2.55, base = peca(kit, "cancela_base"); g.add(base);
  const visor = (cor: string) => (c: CanvasRenderingContext2D, W: number, H: number) => {
    c.fillStyle = "#10151c"; c.fillRect(0, 0, W, H); c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = "#f4efe6"; const l = o.visor ?? ["PORTARIA"];
    c.font = `900 ${H * 0.27}px "Inter", sans-serif`; l.forEach((x, i) => c.fillText(x, W / 2, H * (l.length === 1 ? 0.42 : 0.27 + i * 0.27), W * 0.86)); c.fillStyle = cor; c.beginPath(); c.roundRect(W * 0.12, H * 0.8, W * 0.76, H * 0.08, H * 0.04); c.fill();
  };
  const tela = escrever(base, "cancela_visor_tela", visor("#4eba65"));
  const domo = new THREE.MeshStandardMaterial({ color: "#4eba65", emissive: new THREE.Color("#4eba65"), emissiveIntensity: 1.6, roughness: 0.35 });
  no(base, "cancela_luz").traverse((x) => { if ((x as THREE.Mesh).isMesh) (x as THREE.Mesh).material = domo; });
  const listra = tex(1024, 64, (c) => { c.fillStyle = "#f0e9db"; c.fillRect(0, 0, 1024, 64); c.fillStyle = "#d13d35"; for (let i = 0; i < 7; i++) { const x = i * 146 + 36; c.beginPath(); c.moveTo(x, 0); c.lineTo(x + 73, 0); c.lineTo(x + 73, 64); c.lineTo(x, 64); c.fill(); } });
  const braco = new THREE.Group(); braco.position.set(0, 0.8, 0.29); g.add(braco);
  const cx = (l: number, a: number, p: number, m: THREE.Material, x: number, y = 0, z = 0) => { const q = new THREE.Mesh(new RoundedBoxGeometry(l, a, p, 4, Math.min(a, p) * 0.3), m); q.position.set(x, y, z); q.castShadow = q.receiveShadow = true; braco.add(q); return q; };
  const ml = new THREE.MeshStandardMaterial({ map: listra, roughness: 0.4 }), cinza = new THREE.MeshStandardMaterial({ color: "#3a404c", roughness: 0.5 });
  const barra = cx(L, 0.115, 0.07, ml, -L / 2 + 0.05); { const uv = barra.geometry.attributes.uv as THREE.BufferAttribute, ps = barra.geometry.attributes.position as THREE.BufferAttribute; for (let i = 0; i < uv.count; i++) uv.setXY(i, ps.getX(i) / L + 0.5, 0.5); }
  cx(0.26, 0.18, 0.1, cinza, 0.03);
  if (o.placa) {
    const w = 0.78, h = 0.32, t = tex(1170, 480, (c) => { c.fillStyle = "#f0e9db"; c.fillRect(0, 0, 1170, 480); c.strokeStyle = "#d13d35"; c.lineWidth = 26; c.strokeRect(26, 26, 1118, 428); c.fillStyle = "#b3302a"; c.textAlign = "center"; c.textBaseline = "middle"; const l = o.placa!; l.forEach((x, i) => { c.font = `900 ${i ? 134 : 150}px "Inter", sans-serif`; c.fillText(x, 585, 480 * (l.length === 1 ? 0.52 : 0.32 + i * 0.36), 1000); }); });
    const cor = new THREE.MeshStandardMaterial({ color: "#d9d0bf", roughness: 0.6 }), face = new THREE.MeshStandardMaterial({ map: t, roughness: 0.6 });
    const p = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.03), [cor, cor, cor, cor, face, face]); p.position.set(-0.66, -0.235, 0.0); p.castShadow = true; p.layers.set(NOINK); braco.add(p);
    for (const s of [-1, 1]) cx(0.03, 0.06, 0.02, cinza, -0.66 + s * 0.26, -0.07);
  }
  const CORES_C = { verde: "#4eba65", vermelha: "#f0483e", amarela: "#ffc94a" } as const;
  return { grupo: g, braco, girar: (a: number) => { braco.rotation.z = -a * 1.45; }, luz: (c: keyof typeof CORES_C, k = 1.6) => { domo.color.set(CORES_C[c]); domo.emissive.set(CORES_C[c]); domo.emissiveIntensity = k; tela.redesenhar(c, visor(CORES_C[c])); } };
};
/**
 * A portaria de um prédio, à noite: no centro, a porta de vidro acesa, com o elevador lá dentro, a marquise com o nome do prédio e
 * dois degraus; à direita, a guarita do porteiro, com o balcão e o mural cheio de bilhetes; entre os dois, a cancela; à esquerda, o
 * jardim e a cidade. Do lado da câmera, a rua (para o plano visto de dentro). Use com LOOKS.portaria e `aoRaio: 0.6`.
 * `pos` e `giro`: onde fica o porteiro. `mural` e `regras`: o título e os 15 bilhetes; `solta`: o bilhete por cima, que se anima à parte
 * (`casa` é o lugar dele no mural). `visor` e `placa`: os textos da cancela. `nome`: o do prédio.
 * Devolve { grupo, guarita, balcao, mural, solta, casa, cancela, posar(f, dentro?) }: com `dentro`, a câmera está atrás da porta,
 * olhando para a rua, e a fachada e a guarita somem.
 */
export const portaria = (kit: Kit, o: { pos?: V3; giro?: number; nome?: string; mural?: string; regras?: string[][]; solta?: string[]; visor?: string[]; placa?: string[] } = {}) => {
  const g = new THREE.Group(), R = rng(77), POS = o.pos ?? [0.74, 0.3, 0.05], GIRO = o.giro ?? -0.7;
  const fachada = new THREE.Group(), rua = new THREE.Group(), guarita = new THREE.Group(); g.add(fachada, rua, guarita);
  const plano = (w: number, h: number, mat: THREE.Material, p: V3, rot: V3 = [0, 0, 0], pai: THREE.Object3D = g) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(...p); m.rotation.set(...rot); m.layers.set(NOINK); pai.add(m); return m; };
  const cor = (c: string, r = 0.7, metal = 0) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: metal });
  const bloco = (l: number, a: number, p: number, mat: THREE.Material, pos: V3, pai: THREE.Object3D = g) => { const m = new THREE.Mesh(new THREE.BoxGeometry(l, a, p), mat); m.position.set(...pos); m.layers.set(NOINK); m.receiveShadow = true; pai.add(m); return m; };
  const quieta = (ob: THREE.Object3D) => ob.traverse((x) => { const m = x as THREE.Mesh; if (m.isMesh) { m.castShadow = false; m.layers.set(NOINK); } });
  const mancha = tex(128, 128, (c) => { const r = c.createRadialGradient(64, 64, 8, 64, 64, 64); r.addColorStop(0, "rgba(0,0,0,0.7)"); r.addColorStop(0.6, "rgba(0,0,0,0.4)"); r.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = r; c.fillRect(0, 0, 128, 128); });
  const sombra = (w: number, p: number, x: number, y: number, z: number, ry = 0, pai: THREE.Object3D = g) => plano(w, p, new THREE.MeshBasicMaterial({ map: mancha, transparent: true, depthWrite: false }), [x, y + 0.012, z], [-Math.PI / 2, 0, ry], pai);

  // o chão: a calçada de placas, o meio-fio e o asfalto da rua
  const piso = tex(2048, 2048, (c) => {
    c.fillStyle = "#5a5f78"; c.fillRect(0, 0, 2048, 2048);
    for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { c.fillStyle = `rgba(${R() > 0.5 ? "210,215,240" : "10,12,30"},${0.02 + R() * 0.06})`; c.fillRect(i * 256, j * 256, 256, 256); }
    for (let i = 0; i < 24000; i++) { c.fillStyle = `rgba(${R() > 0.5 ? "235,240,255" : "0,0,10"},${0.02 + R() * 0.045})`; c.fillRect(R() * 2048, R() * 2048, 4, 4); }
    c.strokeStyle = "rgba(26,28,48,0.6)"; c.lineWidth = 8; for (let i = 0; i <= 8; i++) { const p = i * 256; c.beginPath(); c.moveTo(p, 0); c.lineTo(p, 2048); c.moveTo(0, p); c.lineTo(2048, p); c.stroke(); }
  });
  plano(9, 9, new THREE.MeshStandardMaterial({ map: piso, roughness: 0.75 }), [0, 0, -0.9], [-Math.PI / 2, 0, 0]).receiveShadow = true;
  plano(60, 40, cor("#2a2e42", 0.8), [0, -0.012, 8], [-Math.PI / 2, 0, 0]); plano(60, 14, cor("#232a3a", 0.9), [0, -0.014, -12], [-Math.PI / 2, 0, 0]);
  const faixa = tex(512, 64, (c) => { c.fillStyle = "#dfae3d"; c.fillRect(0, 0, 512, 64); for (let i = 0; i < 700; i++) { c.fillStyle = `rgba(80,84,110,${R() * 0.5})`; c.fillRect(R() * 512, R() * 64, 3, 3); } });
  plano(7.6, 0.13, new THREE.MeshStandardMaterial({ map: faixa, roughness: 0.8 }), [-0.4, 0.007, 1.55], [-Math.PI / 2, 0, 0]).receiveShadow = true;

  // ---- a fachada: pedra roxa-azulada, janelas acesas em cima, a porta de vidro e o saguão
  const ZF = -3.4, XD = -1.15, PLAT = 0.4, X0 = -2.75, X1 = 5;
  const pedra = tex(1536, 1024, (c) => {
    c.fillStyle = "#554e74"; c.fillRect(0, 0, 1536, 1024); const h = 64;
    for (let y = 0, j = 0; y < 1024; y += h, j++) for (let x = -(j % 2) * 96; x < 1536; x += 192) { c.fillStyle = `rgba(${R() > 0.5 ? "225,205,240" : "8,6,28"},${0.03 + R() * 0.07})`; c.fillRect(x + 3, y + 3, 186, h - 6); }
    c.strokeStyle = "rgba(24,18,46,0.45)"; c.lineWidth = 5; for (let y = 0, j = 0; y < 1024; y += h, j++) { c.beginPath(); c.moveTo(0, y); c.lineTo(1536, y); for (let x = -(j % 2) * 96; x < 1536; x += 192) { c.moveTo(x, y); c.lineTo(x, y + h); } c.stroke(); }
  });
  const mp = new THREE.MeshStandardMaterial({ map: pedra, roughness: 0.88 });
  const parede = (x0: number, x1: number, y0: number, y1: number) => { const m = plano(x1 - x0, y1 - y0, mp.clone(), [(x0 + x1) / 2, (y0 + y1) / 2, ZF], [0, 0, 0], fachada); const u = m.geometry.attributes.uv as THREE.BufferAttribute; for (let i = 0; i < 4; i++) u.setXY(i, (u.getX(i) ? x1 : x0) / 6, (u.getY(i) ? y1 : y0) / 4); const t = pedra.clone(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.needsUpdate = true; (m.material as THREE.MeshStandardMaterial).map = t; m.receiveShadow = true; };
  const DL = 1.7, DA = 2.3; parede(X0, XD - DL / 2, 0, 7); parede(XD + DL / 2, X1, 0, 7); parede(XD - DL / 2, XD + DL / 2, PLAT + DA, 7);
  bloco(0.02, 7, 1.6, cor("#3d3758", 0.9), [X0, 3.5, ZF - 0.8], fachada); // a lateral do prédio
  const saguao = tex(1050, 1150, (c) => {
    const W = 1050, H = 1150, l = c.createLinearGradient(0, 0, 0, H); l.addColorStop(0, "#ffe9bf"); l.addColorStop(0.75, "#f0bf7c"); l.addColorStop(1, "#b9804a"); c.fillStyle = l; c.fillRect(0, 0, W, H);
    c.fillStyle = "#9c6a40"; c.fillRect(0, H - 150, W, 150); c.fillStyle = "rgba(255,240,200,0.35)"; for (let i = 0; i < 6; i++) c.fillRect(i * 190 - 30, H - 150, 90, 150);
    for (let i = 0; i < 9; i++) { c.fillStyle = "rgba(140,86,46,0.18)"; c.fillRect(i * 124, 0, 8, H - 150); }
    c.fillStyle = "#6e4a34"; c.fillRect(530, 250, 420, 760); c.fillStyle = "#aeb6c4"; c.fillRect(556, 278, 368, 732); const m = c.createLinearGradient(556, 0, 924, 0); m.addColorStop(0, "rgba(255,255,255,0.5)"); m.addColorStop(0.3, "rgba(80,90,120,0.2)"); m.addColorStop(0.5, "rgba(255,255,255,0.35)"); m.addColorStop(1, "rgba(60,70,100,0.35)"); c.fillStyle = m; c.fillRect(556, 278, 368, 732); c.fillStyle = "#4c5468"; c.fillRect(736, 278, 8, 732);
    c.fillStyle = "#1d2230"; c.beginPath(); c.roundRect(650, 170, 180, 66, 14); c.fill(); c.fillStyle = "#ff7d5c"; c.beginPath(); c.moveTo(690, 218); c.lineTo(712, 186); c.lineTo(734, 218); c.fill(); c.font = '900 46px "Inter", sans-serif'; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("T", 780, 205);
    c.fillStyle = "#1d2230"; c.beginPath(); c.roundRect(970, 600, 44, 96, 12); c.fill(); c.fillStyle = "#ffd36b"; c.beginPath(); c.arc(992, 632, 11, 0, 7); c.arc(992, 666, 11, 0, 7); c.fill();
    c.fillStyle = "#c8573f"; c.fillRect(110, 900, 150, 130); c.fillStyle = "#2f7a52"; for (let i = 0; i < 17; i++) { c.save(); c.translate(185, 905); c.rotate(-1.35 + i * 0.17); c.beginPath(); c.ellipse(0, -160, 25, 165, 0, 0, 7); c.fill(); c.restore(); }
    c.fillStyle = "#6e4a34"; c.fillRect(300, 420, 170, 220); for (let i = 0; i < 3; i++) for (let k = 0; k < 4; k++) { c.fillStyle = "#e9cf9c"; c.fillRect(312 + i * 52, 432 + k * 50, 44, 40); }
  });
  const ms = new THREE.MeshBasicMaterial({ map: saguao, fog: false }); ms.color.setScalar(0.92); plano(DL + 0.7, DA + 0.45, ms, [XD, PLAT + (DA + 0.45) / 2 - 0.03, ZF - 0.7], [0, 0, 0], fachada);
  const metal = cor("#2a2540", 0.35, 0.5), dourado = cor("#dba94a", 0.3, 0.6);
  for (const x of [-DL / 2, -0.03, DL / 2]) bloco(0.09, DA, 0.12, metal, [XD + x, PLAT + DA / 2, ZF + 0.03], fachada);
  bloco(DL + 0.09, 0.12, 0.13, metal, [XD, PLAT + DA, ZF + 0.03], fachada); bloco(DL, 0.09, 0.12, metal, [XD, PLAT + 0.045, ZF + 0.03], fachada);
  for (const s of [-1, 1]) bloco(0.035, 0.6, 0.05, dourado, [XD - 0.03 + s * 0.13, PLAT + 1.05, ZF + 0.13], fachada);
  // os degraus e o tapete
  const granito = cor("#7a7592", 0.6); bloco(2.1, PLAT, 2.12, granito, [XD - 0.2, PLAT / 2, ZF + 1.06], fachada); bloco(2.0, 0.2, 0.24, granito, [XD - 0.25, 0.1, ZF + 2.2], fachada);
  bloco(1.5, 0.02, 1.0, cor("#8f3b3f", 0.95), [XD, PLAT + 0.01, ZF + 0.75], fachada);
  // a marquise, com o nome do prédio aceso
  bloco(3.0, 0.32, 1.45, cor("#3a3458", 0.7), [XD - 0.05, 3.08, ZF + 0.72], fachada); bloco(3.04, 0.05, 1.49, dourado, [XD - 0.05, 2.915, ZF + 0.72], fachada);
  const nome = tex(1500, 150, (c) => { c.clearRect(0, 0, 1500, 150); c.textAlign = "center"; c.textBaseline = "middle"; c.font = '900 104px "Inter", sans-serif'; c.shadowColor = "#ffbf62"; c.shadowBlur = 22; c.fillStyle = "#fff0cc"; c.fillText(o.nome ?? "ED. AURORA", 750, 80, 1400); });
  plano(2.3, 0.23, new THREE.MeshBasicMaterial({ map: nome, transparent: true, fog: false }), [XD + 0.22, 3.09, ZF + 1.46], [0, 0, 0], fachada);
  const painel = new THREE.MeshBasicMaterial({ color: "#ffedc6", fog: false }); for (const x of [-0.95, 0, 0.95]) for (const z of [0.4, 1.05]) plano(0.26, 0.26, painel, [XD + x - 0.05, 2.885, ZF + z], [Math.PI / 2, 0, 0], fachada);
  // as janelas de cima, algumas acesas
  const jan = (aceso: number) => tex(256, 256, (c) => { const l = c.createLinearGradient(0, 0, 0, 256); l.addColorStop(0, aceso ? "#ffdf9e" : "#2b3560"); l.addColorStop(1, aceso ? "#e59a4e" : "#1a2244"); c.fillStyle = l; c.fillRect(0, 0, 256, 256); if (aceso === 2) { c.fillStyle = "rgba(120,60,40,0.5)"; c.fillRect(0, 0, 70, 256); c.fillRect(186, 0, 70, 256); } c.fillStyle = "#2a2540"; c.fillRect(122, 0, 12, 256); });
  const mj = [0, 1, 2].map((k) => new THREE.MeshBasicMaterial({ map: jan(k), fog: false }));
  for (const y of [4.3, 5.9]) for (let i = 0; i < 5; i++) { const x = -2.0 + i * 1.45, k = [1, 0, 2, 0, 1, 0, 2, 1, 0, 0][i + (y > 5 ? 5 : 0)]; plano(0.86, 0.95, mj[k], [x, y, ZF + 0.03], [0, 0, 0], fachada); bloco(1.0, 0.08, 0.14, granito, [x, y - 0.52, ZF + 0.06], fachada); }
  // o número do prédio e a arandela, à esquerda da porta
  const num = cartaz(0.36, 0.26, (c, W, H) => { c.fillStyle = "#22365f"; c.fillRect(0, 0, W, H); c.fillStyle = "#ffe6b0"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `900 ${H * 0.62}px "Inter", sans-serif`; c.fillText("210", W / 2, H * 0.54); }, "#dba94a"); num.position.set(X0 + 0.38, 1.95, ZF + 0.04); quieta(num); fachada.add(num);

  // ---- o jardim, à esquerda: a floreira, os arbustos e uma árvore
  const pe = (n: string, x: number, y: number, z: number, ry = 0, esc = 1, pai: THREE.Object3D = g, s?: [number, number]) => { const p = peca(kit, n, esc !== 1 ? { escala: esc } : {}); p.position.set(x, y, z); p.rotation.y = ry; quieta(p); pai.add(p); if (s) sombra(...s, x, y, z, ry, pai); return p; };
  bloco(3.4, 0.42, 0.95, cor("#6a6488", 0.7), [-4.55, 0.21, -3.0]); bloco(3.44, 0.06, 1.0, cor("#8f89ab", 0.6), [-4.55, 0.44, -3.0]);
  for (let i = 0; i < 5; i++) pe(i % 2 ? "arbusto_b" : "arbusto", -3.15 - i * 0.68, 0.42, -3.0 + (i % 2) * 0.12, i * 1.3, 0.62 + (i % 3) * 0.08);
  pe("arvore_redonda", -5.1, 0, -5.2, 0.5, 0.95); pe("vaso_planta", XD - 1.0, PLAT, ZF + 0.5, 0.4, 1.0, fachada, [0.9, 0.9]);
  // as luzinhas do jardim
  const vidro = new THREE.MeshStandardMaterial({ color: "#fff0d2", emissive: new THREE.Color("#ffcf8a"), emissiveIntensity: 1.7, roughness: 0.4 });
  for (const [x, z] of [[-3.05, -2.1], [-4.4, -2.1]]) { const h = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.04, 0.6, 14), metal), b = new THREE.Mesh(new THREE.SphereGeometry(0.11, 24, 18), vidro); h.position.set(x, 0.3, z); b.position.set(x, 0.68, z); for (const m of [h, b]) { m.layers.set(NOINK); g.add(m); } }

  // ---- o céu com a cidade: atrás, dos lados e do lado da rua
  const ceu = (s: number, comLua: boolean) => tex(2048, 1024, (c) => {
    const Q = rng(s), W = 2048, H = 1024, l = c.createLinearGradient(0, 0, 0, H); l.addColorStop(0, "#0c1338"); l.addColorStop(0.6, "#1e2b63"); l.addColorStop(1, "#51518c"); c.fillStyle = l; c.fillRect(0, 0, W, H);
    for (let i = 0; i < 240; i++) { c.fillStyle = `rgba(235,240,255,${0.25 + Q() * 0.7})`; c.beginPath(); c.arc(Q() * W, Q() * H * 0.62, 0.8 + Q() * 1.7, 0, 7); c.fill(); }
    if (comLua) { const h = c.createRadialGradient(560, 330, 40, 560, 330, 210); h.addColorStop(0, "rgba(255,244,214,0.5)"); h.addColorStop(1, "rgba(255,244,214,0)"); c.fillStyle = h; c.fillRect(300, 90, 520, 480); c.fillStyle = "#fff3d3"; c.beginPath(); c.arc(560, 330, 56, 0, 7); c.fill(); }
    for (const [k, base, n] of [["#25305f", 380, 26], ["#171f47", 270, 30]] as [string, number, number][]) for (let i = 0; i < n; i++) {
      const x = (i / n) * W + Q() * 30, w = 52 + Q() * 60, h = base * (0.5 + Q() * 0.7); c.fillStyle = k; c.fillRect(x, H - h, w, h);
      for (let y = H - h + 14; y < H; y += 23) for (let q = x + 9; q < x + w - 10; q += 18) if (Q() < 0.38) { c.fillStyle = Q() < 0.8 ? "rgba(255,206,122,0.9)" : "rgba(150,205,255,0.8)"; c.fillRect(q, y, 9, 12); }
    }
  });
  const fundo = new THREE.MeshBasicMaterial({ map: ceu(5, true), fog: false }), fl = new THREE.MeshBasicMaterial({ map: ceu(9, false), fog: false });
  plano(34, 17, fundo, [-4, 7.0, -13]); plano(34, 17, fl, [-15, 7.0, 0], [0, Math.PI / 2, 0]); plano(34, 17, fl, [15, 7.0, 0], [0, -Math.PI / 2, 0]);
  // a rua, do lado da câmera: as lojas fechadas, os carros parados e os postes
  const calcada = tex(2048, 900, (c) => {
    const Q = rng(21), W = 2048, H = 900; c.clearRect(0, 0, W, H);
    for (let i = 0; i < 6; i++) { const x = i * 345, h = 560 + Q() * 300, k = ["#3a3568", "#2f4272", "#4b3a63", "#2c3a5e"][i % 4]; c.fillStyle = k; c.fillRect(x, H - h, 340, h); for (let y = H - h + 40; y < H - 330; y += 96) for (let q = 0; q < 3; q++) { c.fillStyle = Q() < 0.5 ? "#ffcf86" : "#212a55"; c.fillRect(x + 40 + q * 98, y, 62, 62); }
      c.fillStyle = ["#d9604a", "#3f9a8e", "#e2ab45", "#6b7fd0"][i % 4]; c.fillRect(x + 14, H - 300, 312, 50); c.fillStyle = i % 2 ? "#ffd99a" : "#454b70"; c.fillRect(x + 26, H - 245, 288, 195); if (!(i % 2)) for (let y = H - 240; y < H - 55; y += 16) { c.fillStyle = "rgba(255,255,255,0.10)"; c.fillRect(x + 26, y, 288, 5); } }
    for (const [x, k] of [[150, "#c94f46"], [860, "#d8d3e4"], [1500, "#3f8fb0"]] as [number, string][]) { c.fillStyle = k; c.beginPath(); c.roundRect(x, H - 165, 420, 105, 40); c.fill(); c.beginPath(); c.roundRect(x + 80, H - 235, 250, 110, 50); c.fill(); c.fillStyle = "#1a2145"; c.beginPath(); c.roundRect(x + 104, H - 218, 96, 62, 16); c.roundRect(x + 212, H - 218, 94, 62, 16); c.fill(); c.fillStyle = "#12142a"; for (const r of [95, 325]) { c.beginPath(); c.arc(x + r, H - 62, 44, 0, 7); c.fill(); } c.fillStyle = "#ffe7a8"; c.beginPath(); c.arc(x + 404, H - 122, 14, 0, 7); c.fill(); }
  });
  plano(34, 17, new THREE.MeshBasicMaterial({ map: ceu(13, true), fog: false }), [0, 6.6, 15], [0, Math.PI, 0], rua); plano(16, 7.0, new THREE.MeshBasicMaterial({ map: calcada, transparent: true, fog: false }), [-1.2, 3.45, 9.5], [0, Math.PI, 0], rua);
  for (const x of [-3.1, 0.9]) { const h = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 4, 14), metal), b = new THREE.Mesh(new THREE.SphereGeometry(0.2, 24, 18), vidro); h.position.set(x, 2, 6.6); b.position.set(x, 4.05, 6.6); for (const m of [h, b]) { m.layers.set(NOINK); rua.add(m); } }

  // ---- a guarita: tudo no giro do porteiro. Fundo com o mural, telhado em balanço com o letreiro
  guarita.position.set(POS[0], 0, POS[2]); guarita.rotation.y = GIRO;
  const naval = cor("#274069", 0.75), clara = cor("#3d5c8c", 0.7), madeira = cor("#a06a3e", 0.5);
  bloco(2.9, 2.62, 0.1, naval, [0, 1.31, -1.0], guarita); bloco(2.92, 0.95, 0.03, clara, [0, 0.475, -0.94], guarita); bloco(2.94, 0.06, 0.06, madeira, [0, 0.97, -0.93], guarita);
  bloco(2.45, 0.12, 1.5, cor("#1b2a49", 0.6), [0.3, 2.72, -0.35], guarita); bloco(0.08, 2.7, 0.1, cor("#efb535", 0.5), [-1.42, 1.35, -0.93], guarita);
  const let_ = cartaz(1.75, 0.3, (c, W, H) => { c.fillStyle = "#16233f"; c.fillRect(0, 0, W, H); c.fillStyle = "#ffe6b0"; c.shadowColor = "#ffb85a"; c.shadowBlur = 16; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `900 ${H * 0.68}px "Inter", sans-serif`; c.fillText("PORTARIA", W / 2, H * 0.55, W * 0.9); }, "#efb535");
  let_.position.set(0.0, 2.66, 0.44); let_.traverse((x) => { const m = x as THREE.Mesh, mt = m.material as THREE.MeshStandardMaterial; if (m.isMesh) { m.castShadow = false; m.layers.set(NOINK); if (mt.map) { mt.emissive = new THREE.Color("#ffffff"); mt.emissiveMap = mt.map; mt.emissiveIntensity = 0.75; } } }); guarita.add(let_);
  // o mural
  const mural = new THREE.Group(); mural.position.set(-0.12, 1.78, -0.93); guarita.add(mural);
  const feltro = tex(1024, 640, (c) => { c.fillStyle = "#1f4f5c"; c.fillRect(0, 0, 1024, 640); for (let i = 0; i < 16000; i++) { c.fillStyle = `rgba(${R() > 0.5 ? "200,240,240" : "0,10,20"},${0.03 + R() * 0.06})`; c.fillRect(R() * 1024, R() * 640, 3, 3); } });
  bloco(2.06, 1.24, 0.04, madeira, [0, 0, 0], mural); plano(1.94, 1.12, new THREE.MeshStandardMaterial({ map: feltro, roughness: 0.95 }), [0, 0, 0.024], [0, 0, 0], mural);
  const tit = cartaz(0.86, 0.2, (c, W, H) => { c.fillStyle = "#cfc6b4"; c.fillRect(0, 0, W, H); c.fillStyle = "#7d2a14"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `800 ${H * 0.66}px "JetBrains Mono", monospace`; c.fillText(o.mural ?? "REGRAS", W / 2, H * 0.55); }, "#d97757"); tit.position.set(0, 0.6, 0.05); quieta(tit); mural.add(tit);
  const REG = o.regras ?? [["RESPONDE", "CURTO"], ["EM", "PORTUGUÊS"], ["SEM", "EMOJI"], ["NÃO", "INVENTA"], ["PERGUNTA", "ANTES"], ["TOM", "LEVE"], ["CONFERE", "A CONTA"], ["SALVA NA", "PASTA CERTA"], ["SEM", "JARGÃO"], ["TÍTULO", "CURTO"], ["NÃO MEXE", "NO SITE"], ["UM PASSO", "POR VEZ"], ["SEM", "TRAVESSÃO"], ["DATA NO", "NOME"], ["MOSTRA", "ANTES"]];
  const PAPEIS = ["#e8c04f", "#e08d80", "#d9d0bb", "#7fbf9f", "#8fa8dc"], TACH = ["#e0483e", "#3b6fd8", "#efb535"];
  REG.forEach((l, i) => { const cx = i % 5, li = Math.floor(i / 5), b = bilhete(l, PAPEIS[(i * 3 + li) % 5], 0.35, 0.27, { tachinha: TACH[i % 3], curva: 0.03 + R() * 0.05 }); b.position.set(-0.76 + cx * 0.38 + (R() - 0.5) * 0.05, 0.3 - li * 0.34 + (R() - 0.5) * 0.05, 0.035 + (i % 3) * 0.006); b.rotation.z = (R() - 0.5) * 0.24; mural.add(b); });
  // o bilhete que se solta: fica por cima, no alto, à esquerda do porteiro
  const solta = bilhete(o.solta ?? ["ME AVISA", "ANTES"], "#efc64f", 0.38, 0.3, { curva: 0.06 }), casa: { p: V3; rz: number } = { p: [-0.8, 1.98, -0.87], rz: -0.1 }; solta.position.set(...casa.p); solta.rotation.z = casa.rz; guarita.add(solta);
  // a tela das câmeras e as chaves, à direita do mural
  const cftv = cartaz(0.5, 0.36, (c, W, H) => { c.fillStyle = "#0c1420"; c.fillRect(0, 0, W, H); for (let i = 0; i < 4; i++) { const x = (i % 2) * W * 0.49 + W * 0.02, y = Math.floor(i / 2) * H * 0.49 + H * 0.02; c.fillStyle = "#5d86a0"; c.fillRect(x, y, W * 0.47, H * 0.47); c.fillStyle = "#33566e"; c.fillRect(x, y + H * 0.3, W * 0.47, H * 0.17); c.fillStyle = "#cfe6ee"; c.fillRect(x + W * (0.08 + i * 0.06), y + H * 0.12, W * 0.09, H * 0.22); } }, "#12151c"); cftv.position.set(1.17, 1.75, -0.92); cftv.traverse((x) => { const m = x as THREE.Mesh, mt = m.material as THREE.MeshStandardMaterial; if (m.isMesh) { m.castShadow = false; m.layers.set(NOINK); if (mt.map) { mt.emissive = new THREE.Color("#ffffff"); mt.emissiveMap = mt.map; mt.emissiveIntensity = 0.6; } } }); guarita.add(cftv);
  // o balcão (num grupo só dele, para sair do quadro quando precisa), o degrau e o interfone
  const balcao = new THREE.Group(); guarita.add(balcao);
  const deg = new THREE.Mesh(new RoundedBoxGeometry(1.3, 0.3, 0.86, 4, 0.04), cor("#8a5c38", 0.55)); deg.position.y = 0.15; deg.castShadow = deg.receiveShadow = true; balcao.add(deg);
  const bal = peca(kit, "balcao_portaria"); bal.position.set(0, 0, 0.74); balcao.add(bal);
  const itf = peca(kit, "interfone_portaria", { escala: 1.1 }); itf.position.set(0.48, 0.52, 0.74); itf.rotation.y = 0.15; balcao.add(itf);

  // ---- a cancela, entre a calçada e a porta
  const canc = cancela(kit, { visor: o.visor, placa: o.placa ?? ["SÓ COM", "AUTORIZAÇÃO"] }); canc.grupo.position.set(0.05, 0, -1.18); g.add(canc.grupo); sombra(1.0, 0.9, 0.05, 0, -1.18);

  // ---- as luzes: a guarita, a marquise, o jardim e a rua
  const pl = (c: string, i: number, d: number, p: V3, pai: THREE.Object3D = g) => { const l = new THREE.PointLight(c, i, d, 1.4); l.position.set(...p); pai.add(l); };
  const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.05, 32), vidro); lamp.position.set(-0.1, 2.64, -0.4); lamp.layers.set(NOINK); guarita.add(lamp);
  pl("#ffdca6", 5.5, 4.4, [-0.1, 2.3, 0.75], guarita); pl("#ffd9a0", 9, 5, [XD, 2.6, ZF + 1.0]); pl("#ffce8c", 4.5, 3.6, [-3.6, 1.1, -2.0]); pl("#ffe3b8", 5, 5, [XD, 2.2, 0.4]);
  const poeira = new PoeiraNoAr([[-2.4, 0, -1.6], [0.4, 0, -1.5]], { porCentro: 12, raio: 1.3, altura: 2.6, cor: "#ffe6c4" }); g.add(poeira.grupo);
  return { grupo: g, guarita, balcao, mural, solta, casa, cancela: canc, posar: (f: number, dentro = false) => { poeira.posar(f); fachada.visible = guarita.visible = !dentro; rua.visible = dentro; } };
};

// ---------------- a cozinha (2026-12-25) ----------------
/**
 * Uma cozinha à noite: azulejo petróleo, a janela com a cidade no centro, a geladeira cheia de potes à esquerda, a bancada do
 * fundo, o relógio e as luminárias quentes. Use com LOOKS.cozinha e `aoRaio: 0.6`.
 *  - `ilha`: a ilha com o fogão embutido, na frente, à direita (o curta comum). Sem ela, o centro fica livre (a conversa).
 *  - `etiqueta`: as duas linhas de cada pote; `potes`: quantos na geladeira (até 18); `hora`: a do relógio (23,83 = 23h50).
 * Devolve { grupo, geladeira, ilha, potes, posar(f, porta, cheia) }: `porta` de 0 (fechada) a 1 (aberta), com a luz de dentro;
 * `cheia` false esvazia a geladeira.
 */
export const cozinha = (kit: Kit, o: { ilha?: boolean; etiqueta?: [string, string]; potes?: number; hora?: number } = {}) => {
  const g = new THREE.Group(), L = 9.6, F = 9, A = 3.3, Z = -3.0, zc = Z + F / 2, R = rng(12);
  const piso = pisoTextura(L, F, 0.6, "#7d5440"); piso.position.set(0, 0, zc); g.add(piso);
  const rep = (t: THREE.Texture, x: number, y: number) => { const c = t.clone(); c.wrapS = c.wrapT = THREE.RepeatWrapping; c.needsUpdate = true; c.repeat.set(x, y); return c; };
  const azulejo = tex(512, 512, (c) => {
    c.fillStyle = "#1c4048"; c.fillRect(0, 0, 512, 512);
    for (let y = 0; y < 512; y += 64) for (let x = (y / 64) % 2 ? -64 : 0; x < 512; x += 128) { const v = 0.92 + R() * 0.14; c.fillStyle = `rgb(${52 * v},${108 * v},${112 * v})`; c.fillRect(x + 3, y + 3, 122, 58); c.fillStyle = "rgba(255,255,255,0.10)"; c.fillRect(x + 8, y + 6, 60, 6); }
  });
  const tinta = tex(256, 256, (c) => { c.fillStyle = "#2d5660"; c.fillRect(0, 0, 256, 256); for (let i = 0; i < 3000; i++) { c.fillStyle = `rgba(${R() > 0.5 ? "255,255,255" : "0,0,0"},0.03)`; c.fillRect(R() * 256, R() * 256, 2, 2); } });
  // o azulejo até 1,65 m, o friso e a tinta em cima, nas três paredes
  for (const [p, ry, w] of [[[0, 0, Z], 0, L], [[-L / 2, 0, zc], Math.PI / 2, F], [[L / 2, 0, zc], -Math.PI / 2, F]] as [V3, number, number][])
    for (const [alt, y, dz, mat] of [[1.65, 0.825, 0, { map: rep(azulejo, w / 1.1, 3), roughness: 0.4 }], [A - 1.65, 1.65 + (A - 1.65) / 2, 0, { map: rep(tinta, w / 3, 1), roughness: 0.92 }], [0.07, 1.65, 0.004, { color: "#c99a5a", roughness: 0.5 }]] as [number, number, number, THREE.MeshStandardMaterialParameters][]) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, alt), new THREE.MeshStandardMaterial(mat)); m.position.set(p[0], y, p[2]); m.rotation.y = ry; m.translateZ(dz); m.receiveShadow = true; m.layers.set(NOINK); g.add(m);
    }
  const teto = new THREE.Mesh(new THREE.PlaneGeometry(L, F), new THREE.MeshStandardMaterial({ color: "#1d353c", roughness: 0.95 })); teto.rotation.x = Math.PI / 2; teto.position.set(0, A, zc); teto.layers.set(NOINK); g.add(teto);
  const pe = (n: string, p: V3, esc = 1) => { const x = peca(kit, n, { escala: esc }); x.position.set(...p); g.add(x); return x; };
  pe("janela", [0.4, 1.1, Z + 0.08], 1.15); const pais = paisagem(1.62, 1.62, "noite", 5); pais.position.set(0.4, 1.95, Z + 0.012); g.add(pais);
  pe("bancada_cozinha", [0.7, 0, Z + 0.36]); pe("bancada_cozinha", [3.16, 0, Z + 0.36]); pe("vaso_planta", [-3.9, 0, Z + 0.6], 1.3); pe("panela", [2.3, 0.93, Z + 0.36], 0.6);
  // o relógio de parede
  const caixaR = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.1, 56), new THREE.MeshStandardMaterial({ color: "#c9793a", roughness: 0.4 })); caixaR.rotation.x = Math.PI / 2; caixaR.position.set(-1.02, 2.4, Z + 0.06); g.add(caixaR);
  const h = o.hora ?? 23.83, mostra = new THREE.Mesh(new THREE.CircleGeometry(0.3, 56), new THREE.MeshStandardMaterial({ roughness: 0.8, map: tex(512, 512, (c) => {
    c.fillStyle = "#efe7d6"; c.fillRect(0, 0, 512, 512); c.translate(256, 256); c.lineCap = "round";
    const risco = (a: number, de: number, ate: number, e: number, cor: string) => { c.save(); c.rotate(a); c.strokeStyle = cor; c.lineWidth = e; c.beginPath(); c.moveTo(0, -de); c.lineTo(0, -ate); c.stroke(); c.restore(); };
    for (let i = 0; i < 12; i++) risco((i * Math.PI) / 6, 226, i % 3 ? 208 : 190, 14, "#1d1f2b");
    risco(((h % 12) / 12) * Math.PI * 2, -18, 118, 30, "#1d1f2b"); risco((h % 1) * Math.PI * 2, -18, 184, 20, "#1d1f2b"); c.fillStyle = "#c8382c"; c.beginPath(); c.arc(0, 0, 22, 0, 7); c.fill();
  }) })); mostra.position.set(-1.02, 2.4, Z + 0.114); mostra.layers.set(NOINK); g.add(mostra);
  // a geladeira e os potes
  const gel = pe("geladeira", [-2.1, 0, Z + 0.6]), portaG = no(gel, "geladeira_porta"), [l1, l2] = o.etiqueta ?? ["SOBRAS", "vence hoje"];
  const etiqueta = (c: CanvasRenderingContext2D, W: number, H: number) => { c.textAlign = "center"; c.textBaseline = "middle"; for (const [t, y, px, cor] of [[l1, 0.3, 0.42, "#1d1f2b"], [l2, 0.71, 0.32, "#c8382c"]] as [string, number, number, string][]) { c.font = `900 ${H * px}px "Inter", sans-serif`; c.fillStyle = cor; c.fillText(t, W / 2, H * y, W * 0.86); } };
  const potes = Array.from({ length: Math.min(18, o.potes ?? 18) }, (_, i) => { const x = pe("pote_comida", [-2.1 + ((i % 3) - 1) * 0.385, [0.4, 0.95, 1.5][Math.floor(i / 6)] + (Math.floor(i / 3) % 2) * 0.241, Z + 0.7], 0.88); escrever(x, "pote_comida_face", etiqueta); return x; });
  const luz = (c: string, i: number, d: number, p: V3) => { const l = new THREE.PointLight(c, i, d, 1.4); l.position.set(...p); g.add(l); return l; };
  const dentro = [luz("#fff0d2", 0, 2.2, [-2.1, 1.95, Z + 1.45]), luz("#fff0d2", 0, 2.2, [-2.1, 1.0, Z + 1.6])];
  const ilha = o.ilha ? pe("ilha_cozinha", [1.1, 0, Z + 2.2]) : null;
  // as luminárias pendentes, o preenchimento e o azul da janela
  for (const x of [0.15, 2.0]) { const lp = pe("luminaria_pendente", [x, A - 0.75, Z + 0.85], 0.8); lp.traverse((m) => { const me = m as THREE.Mesh; if (me.isMesh && /cupula/.test(me.name)) me.material = new THREE.MeshStandardMaterial({ color: "#c9793a", roughness: 0.45, metalness: 0.2 }); }); luz("#ffbe78", 7, 7, [x, A - 0.95, Z + 0.9]); }
  luz("#ffc890", 3.5, 6, [-1.1, 2.5, Z + 1.4]); luz("#7fa6ff", 3, 5, [0.4, 1.9, Z + 0.5]);
  const poeira = new PoeiraNoAr([[0.15, 0.4, Z + 1.4], [2.0, 0.4, Z + 1.4]], { porCentro: 16, raio: 1.0, altura: 1.8 }); g.add(poeira.grupo);
  return { grupo: g, geladeira: gel, ilha, potes, posar: (f: number, porta = 0, cheia = true) => { poeira.posar(f); portaG.rotation.y = -1.95 * porta; dentro.forEach((l, i) => { l.intensity = (i ? 0.7 : 0.8) * clamp01(porta * 4); }); for (const x of potes) x.visible = cheia; } };
};

// ---------------- a feira livre, de manhã (2026-12-25) ----------------
type IconeCapa = "planilha" | "site" | "agenda" | "carta" | "foto" | "robo" | "relogio" | "grafico" | "pote" | "brigadeiro" | "bolo" | "cupcake" | "torta" | "cookie" | "rosca" | "sorvete";
/** o desenho do meio da capa, num quadrado de lado s centrado em (x, y) */
const iconeCapa = (c: CanvasRenderingContext2D, n: IconeCapa, x: number, y: number, s: number, a: string, b: string) => {
  c.save(); c.translate(x, y); c.scale(s / 100, s / 100); c.lineJoin = c.lineCap = "round";
  const R = (k: string, X: number, Y: number, w: number, h: number, r = 6) => { c.fillStyle = k; c.beginPath(); c.roundRect(X, Y, w, h, r); c.fill(); };
  const O = (k: string, X: number, Y: number, r: number, ry = r) => { c.fillStyle = k; c.beginPath(); c.ellipse(X, Y, r, ry, 0, 0, 7); c.fill(); };
  if (n === "planilha") { R(a, -44, -38, 88, 76, 9); for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) R(b, -36 + j * 25, -30 + i * 21, 21, 16, 3); }
  if (n === "site") { R(a, -46, -36, 92, 72, 9); R(b, -38, -16, 40, 42, 4); R(b, 8, -16, 30, 10, 3); R(b, 8, 0, 30, 10, 3); for (let i = 0; i < 3; i++) O(b, -34 + i * 12, -27, 4); }
  if (n === "agenda") { R(a, -40, -36, 80, 78, 9); R(b, -40, -36, 80, 20, 7); for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) R(i === 1 && j === 2 ? "#ffd45e" : b, -33 + j * 18, -8 + i * 16, 12, 11, 3); }
  if (n === "carta") { R(a, -46, -30, 92, 62, 8); c.strokeStyle = b; c.lineWidth = 8; c.beginPath(); c.moveTo(-40, -22); c.lineTo(0, 8); c.lineTo(40, -22); c.stroke(); }
  if (n === "foto") { R(a, -46, -26, 92, 62, 11); R(a, -20, -40, 40, 22, 6); O(b, 0, 5, 23); O(a, 0, 5, 13); }
  if (n === "robo") { R(a, -36, -26, 72, 58, 14); R(a, -4, -46, 8, 22, 3); O(a, 0, -46, 8); O(b, -15, 0, 8); O(b, 15, 0, 8); R(b, -14, 15, 28, 7, 3); }
  if (n === "relogio") { O(a, 0, 0, 44); O(b, 0, 0, 34); c.strokeStyle = a; c.lineWidth = 9; c.beginPath(); c.moveTo(0, -22); c.lineTo(0, 0); c.lineTo(16, 10); c.stroke(); }
  if (n === "grafico") { for (let i = 0; i < 4; i++) R(i === 3 ? "#ffd45e" : a, -44 + i * 23, 38 - (22 + i * 18), 18, 22 + i * 18, 4); }
  if (n === "pote") { R(a, -32, -24, 64, 64, 12); R(b, -32, -4, 64, 12, 0); R(b, -32, 18, 64, 10, 0); R("#7a4326", -36, -36, 72, 16, 7); }
  if (n === "brigadeiro") { O("#5a2f1a", 0, 0, 34); for (let i = 0; i < 13; i++) { c.save(); c.rotate(i * 2.4); R(["#ffd45e", "#ff7aa8", "#fff"][i % 3], 8 + (i % 4) * 5, -2, 10, 4, 2); c.restore(); } c.fillStyle = a; c.beginPath(); c.moveTo(-40, 14); c.lineTo(40, 14); c.lineTo(28, 42); c.lineTo(-28, 42); c.fill(); }
  if (n === "bolo") { R(a, -42, 0, 84, 38, 7); R("#7a4326", -42, 14, 84, 9, 0); R(b, -30, -28, 60, 30, 7); R("#ffd45e", -3, -48, 6, 20, 2); O("#ff8a3c", 0, -51, 5, 7); }
  if (n === "cupcake") { c.fillStyle = "#c98a4e"; c.beginPath(); c.moveTo(-30, 6); c.lineTo(30, 6); c.lineTo(21, 42); c.lineTo(-21, 42); c.fill(); O(a, 0, 2, 38, 17); O(a, 0, -14, 27, 15); O(a, 0, -28, 15, 12); O("#d5322f", 0, -42, 8); }
  if (n === "torta") { c.fillStyle = a; c.beginPath(); c.moveTo(-44, 20); c.lineTo(36, -18); c.lineTo(44, 20); c.fill(); R("#c98a4e", -44, 18, 88, 18, 5); O("#d5322f", 16, -14, 10); O("#d5322f", -8, 0, 8); }
  if (n === "cookie") { O("#c98a4e", 0, 0, 40); for (const [X, Y] of [[-16, -12], [12, -18], [18, 10], [-6, 16], [-22, 12], [2, -2]]) O("#4a2716", X, Y, 6.5); }
  if (n === "rosca") { O(a, 0, 0, 42); O(b, 0, 0, 14); for (let i = 0; i < 11; i++) { c.save(); c.rotate(i * 0.571); R(["#ffd45e", "#5aa9e6", "#fff"][i % 3], 24, -3, 11, 5, 2); c.restore(); } }
  if (n === "sorvete") { c.fillStyle = "#c98a4e"; c.beginPath(); c.moveTo(-22, 0); c.lineTo(22, 0); c.lineTo(0, 48); c.fill(); O(a, 0, -12, 28); O("#d5322f", 0, -42, 7); }
  c.restore();
};
export type Capa = { linhas: string[]; cor: string; claro: string; icone: IconeCapa; /** a pessoa do perfil, no alto */ perfil?: string; /** o que vai na faixa de baixo (as visualizações) */ vistas?: string };
/** a capa de um vídeo da banca: título, desenho e a barra com o play. Tudo inventado */
export const desenharCapa = (o: Capa) => (c: CanvasRenderingContext2D, W: number, H: number) => {
  const l = c.createLinearGradient(0, 0, W * 0.4, H); l.addColorStop(0, o.claro); l.addColorStop(1, o.cor);
  c.fillStyle = o.cor; c.fillRect(0, 0, W, H); c.fillStyle = l; c.beginPath(); c.roundRect(W * 0.03, H * 0.02, W * 0.94, H * 0.96, W * 0.09); c.fill();
  c.textAlign = "center"; c.textBaseline = "middle"; let y = H * 0.1;
  if (o.perfil) {
    const r = W * 0.085; c.fillStyle = "#fff6e6"; c.beginPath(); c.arc(W * 0.17, H * 0.095, r * 1.12, 0, 7); c.fill(); c.fillStyle = "#e8b48f"; c.beginPath(); c.arc(W * 0.17, H * 0.1, r * 0.72, 0, 7); c.fill(); c.fillStyle = "#6b2f5a"; c.beginPath(); c.arc(W * 0.17, H * 0.088, r * 0.78, Math.PI, 0); c.fill();
    c.fillStyle = "#fff6e6"; c.textAlign = "left"; c.font = `900 ${W * 0.125}px "Inter", sans-serif`; c.fillText(o.perfil, W * 0.3, H * 0.1); c.textAlign = "center"; y = H * 0.235;
  }
  c.fillStyle = "#fff6e6"; let t = W * 0.2; c.font = `900 ${t}px "Inter", sans-serif`; const m = Math.max(...o.linhas.map((x) => c.measureText(x).width)); if (m > W * 0.84) { t *= (W * 0.84) / m; c.font = `900 ${t}px "Inter", sans-serif`; }
  t = Math.min(t, W * 0.2); o.linhas.forEach((x, i) => c.fillText(x, W / 2, y + i * t * 1.06));
  const base = y + (o.linhas.length - 0.5) * t * 1.06, faixa = H * (o.vistas === undefined ? 0.86 : 0.79);
  iconeCapa(c, o.icone, W / 2, (base + faixa) / 2 + H * 0.005, Math.min(W * 0.62, (faixa - base) * 0.94), "#fff6e6", o.cor);
  c.fillStyle = "rgba(20,16,22,0.78)"; c.beginPath(); c.roundRect(W * 0.08, faixa, W * 0.84, H * 0.955 - faixa, W * 0.06); c.fill();
  const my = (faixa + H * 0.955) / 2, k = (H * 0.955 - faixa) * 0.3; c.fillStyle = "#fff6e6";
  if (o.vistas) { c.font = `900 ${W * 0.185}px "Inter", sans-serif`; const w = c.measureText(o.vistas).width; if (w > W * 0.76) c.font = `900 ${(W * 0.185 * W * 0.76) / w}px "Inter", sans-serif`; c.fillStyle = "#ffd45e"; c.fillText(o.vistas, W / 2, my + H * 0.004); }
  else { c.beginPath(); c.moveTo(W * 0.15, my - k); c.lineTo(W * 0.15 + k * 1.7, my); c.lineTo(W * 0.15, my + k); c.fill(); c.globalAlpha = 0.45; c.beginPath(); c.roundRect(W * 0.32, my - k * 0.4, W * 0.52, k * 0.8, 9); c.fill(); c.globalAlpha = 1; c.fillStyle = "#ff5a4a"; c.beginPath(); c.roundRect(W * 0.32, my - k * 0.4, W * 0.2, k * 0.8, 9); c.fill(); }
};
const TALO = new THREE.CylinderGeometry(0.1, 0.14, 0.6, 10), FOLHA = new THREE.SphereGeometry(0.5, 18, 12);
const mTalo = new THREE.MeshStandardMaterial({ color: "#6b4426", roughness: 0.9 }), mFolha = new THREE.MeshStandardMaterial({ color: "#4fae4a", roughness: 0.6 });
/** o cabinho e a folha, que fazem do vídeo uma fruta. `l` é a largura do vídeo */
export const folhinha = (l: number) => {
  const g = new THREE.Group(), k = l * 0.24, t = new THREE.Mesh(TALO, mTalo), f = new THREE.Mesh(FOLHA, mFolha), f2 = new THREE.Mesh(FOLHA, mFolha);
  t.scale.setScalar(k); t.position.y = k * 0.2; t.rotation.z = -0.15; f.scale.set(k * 1.25, k * 0.5, k * 0.42); f.position.set(k * 0.62, k * 0.5, 0); f.rotation.z = 0.35; f2.scale.set(k * 0.8, k * 0.34, k * 0.34); f2.position.set(-k * 0.42, k * 0.38, 0); f2.rotation.z = -0.4;
  for (const m of [t, f, f2]) { m.castShadow = true; g.add(m); } return g;
};
const GEOS: Record<string, RoundedBoxGeometry> = {};
const geoFruta = (l: number, a: number, p: number) => (GEOS[`${l}|${a}|${p}`] ??= new RoundedBoxGeometry(l, a, p, 4, Math.min(p * 0.48, l * 0.12)));
/** um vídeo da banca: a placa em pé, com a capa na frente e a folha em cima. A origem fica no meio da base */
export const videoFruta = (capa: THREE.Texture, cor: string, o: { l?: number; a?: number; p?: number; quieta?: boolean } = {}) => {
  const l = o.l ?? 0.26, a = o.a ?? l * 1.47, p = o.p ?? l * 0.24, g = new THREE.Group();
  const m = new THREE.Mesh(geoFruta(l, a, p), new THREE.MeshPhysicalMaterial({ color: cor, roughness: 0.5, clearcoat: 0.4, clearcoatRoughness: 0.3 })); m.position.y = a / 2; g.add(m);
  const f = new THREE.Mesh(new THREE.PlaneGeometry(l * 0.9, a * 0.93), new THREE.MeshStandardMaterial({ map: capa, roughness: 0.6 })); f.position.set(0, a / 2, p / 2 + 0.0025); f.layers.set(NOINK); g.add(f);
  const h = folhinha(l); h.position.y = a - 0.004; g.add(h);
  m.castShadow = m.receiveShadow = f.receiveShadow = true;
  if (o.quieta) g.traverse((x) => { if ((x as THREE.Mesh).isMesh) { x.castShadow = false; x.layers.set(NOINK); } });
  return Object.assign(g, { folha: h, frente: f, corpo: m });
};
export const CAPAS_FEIRA: Capa[] = [
  { linhas: ["PLANILHA", "SOZINHA"], cor: "#1f8a5a", claro: "#3fb87c", icone: "planilha" }, { linhas: ["SITE EM", "1 TARDE"], cor: "#d2452f", claro: "#f0735a", icone: "site" },
  { linhas: ["AGENDA", "CHEIA"], cor: "#d98a1c", claro: "#f6b848", icone: "agenda" }, { linhas: ["E-MAIL", "ZERADO"], cor: "#5b49a8", claro: "#8674d6", icone: "carta" },
  { linhas: ["FOTO", "NOVA"], cor: "#c2387a", claro: "#ea6aa4", icone: "foto" }, { linhas: ["ROBÔ QUE", "ATENDE"], cor: "#2273a8", claro: "#4aa3da", icone: "robo" },
  { linhas: ["VENDAS", "SUBINDO"], cor: "#7a9a1e", claro: "#a9ca3e", icone: "grafico" }, { linhas: ["1 HORA", "LIVRE"], cor: "#b5521c", claro: "#e58440", icone: "relogio" }];
export const CAPAS_BOLO: Capa[] = [
  { linhas: ["BOLO NO", "POTE"], cor: "#d1477f", claro: "#f283ae", icone: "pote" }, { linhas: ["BRIGADEIRO"], cor: "#8a4a2a", claro: "#bd7647", icone: "brigadeiro" },
  { linhas: ["BOLO DE", "FESTA"], cor: "#3f8fb8", claro: "#74bfe0", icone: "bolo" }, { linhas: ["CUPCAKE"], cor: "#8a55b5", claro: "#b888dc", icone: "cupcake" },
  { linhas: ["TORTA", "FÁCIL"], cor: "#d98a1c", claro: "#f6b848", icone: "torta" }, { linhas: ["COOKIE"], cor: "#2f9a80", claro: "#5cc7ab", icone: "cookie" },
  { linhas: ["ROSCA", "DOCE"], cor: "#c93a4a", claro: "#ef6f78", icone: "rosca" }, { linhas: ["GELADO"], cor: "#d96a48", claro: "#f79a78", icone: "sorvete" }];

/** os momentos da banca, em ordem, no jeito da cancelaEm: [quadro, "vira" | "volta"], ou "lado A" e "lado B" num corte, sem movimento */
export type MomentoBanca = [number, "vira" | "volta" | "lado A" | "lado B"];
const GIRO_BANCA = 23;
/** o ângulo da banca (0 mostra o lado A; pi, o B): recua antes de sair, dá meia volta, passa um pouco e assenta */
export const bancaEm = (momentos: MomentoBanca[], f: number) => {
  let a = 0;
  for (const [q, t] of momentos) {
    if (t === "lado A" || t === "lado B") { if (f >= q) a = t === "lado B" ? Math.PI : 0; continue; }
    const de = t === "vira" ? 0 : Math.PI, u = (f - q) / GIRO_BANCA; if (f < q - 6) continue;
    a = de + (u < 0 ? -0.13 * smooth((f - q + 6) / 6) : u < 1 ? lerp(-0.13, Math.PI + 0.1, smooth(u) ** 0.9) : Math.PI + 0.1 * Math.exp(-(f - q - GIRO_BANCA) / 5) * Math.cos((f - q - GIRO_BANCA) * 0.45));
  }
  return a;
};
/**
 * Uma feira livre de manhã: no centro, a banca de dois lados num tablado redondo, com o letreiro que vira; na frente, à direita, o balcão do
 * feirante, com a toalha xadrez e três caixotes cheios de vídeos (cada vídeo é uma fruta: uma placa em pé, com cabinho e folha); dos lados, as
 * bancas de fruta; no fundo, a rua com as casas, as árvores e o céu da manhã. Use com LOOKS.feira e `aoRaio: 0.6`.
 * `posar(f, momentos, enche)`, a cada quadro: a banca gira nos `momentos` e os caixotes da frente viram junto (cada vídeo salta e pousa com a capa
 * do outro lado); com `enche` (um quadro), os vídeos caem nos caixotes a partir dele, e `cai(i, enche)` diz quando cada um pousa, para o som.
 * `pos` e `giro` são os do feirante; `capasA` e `capasB`, os vídeos de cada lado (oito); `letreiros`, o do lado A, o de trás dele e o do lado B;
 * `placas`, as duas espetadas na banca. Devolve também `posto` (o balcão, no giro do feirante: ponha nele o que fica em cima, com o tampo a
 * 0,52 m), `letreiro(k)` (0 a 1: vira a tábua do lado A), `placas` e `videos`.
 */
export const feira = (kit: Kit, o: { pos?: V3; giro?: number; capasA?: Capa[]; capasB?: Capa[]; letreiros?: [string, string, string]; placas?: [string, string] } = {}) => {
  const g = new THREE.Group(), R = rng(83), POS = o.pos ?? [0.74, 0.3, 0.05], GIRO = o.giro ?? -0.7, ZB = -3.05;
  const quieta = (x: THREE.Object3D) => x.traverse((y) => { const m = y as THREE.Mesh; if (m.isMesh) { m.castShadow = false; m.layers.set(NOINK); } });
  const plano = (w: number, h: number, mat: THREE.Material, p: V3, rot: V3 = [0, 0, 0], pai: THREE.Object3D = g) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(...p); m.rotation.set(...rot); m.layers.set(NOINK); pai.add(m); return m; };
  const mancha = tex(128, 128, (c) => { const r = c.createRadialGradient(64, 64, 8, 64, 64, 64); r.addColorStop(0, "rgba(0,0,0,0.62)"); r.addColorStop(0.6, "rgba(0,0,0,0.34)"); r.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = r; c.fillRect(0, 0, 128, 128); });
  const sombra = (w: number, d: number, x: number, y: number, z: number, ry = 0, pai: THREE.Object3D = g) => plano(w, d, new THREE.MeshBasicMaterial({ map: mancha, transparent: true, depthWrite: false }), [x, y, z], [-Math.PI / 2, 0, ry], pai);

  // ---- o chão: o asfalto da rua fechada, com a faixa gasta e as folhas que caíram das bancas
  const chao = tex(1024, 1024, (c) => {
    c.fillStyle = "#5c6172"; c.fillRect(0, 0, 1024, 1024);
    for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(${R() > 0.5 ? "120,126,150" : "40,42,58"},${0.06 + R() * 0.07})`; c.beginPath(); c.ellipse(R() * 1024, R() * 1024, 60 + R() * 160, 40 + R() * 90, R() * 3, 0, 7); c.fill(); }
    for (let i = 0; i < 9000; i++) { c.fillStyle = `rgba(${R() > 0.5 ? "230,232,245" : "18,20,32"},${0.05 + R() * 0.08})`; const s = 2 + R() * 4; c.fillRect(R() * 1024, R() * 1024, s, s); }
    c.strokeStyle = "rgba(30,32,46,0.5)"; c.lineWidth = 4; for (let i = 0; i < 4; i++) { let x = R() * 1024, y = R() * 1024; c.beginPath(); c.moveTo(x, y); for (let k = 0; k < 7; k++) { x += (R() - 0.5) * 150; y += 30 + R() * 50; c.lineTo(x, y); } c.stroke(); }
  });
  chao.wrapS = chao.wrapT = THREE.RepeatWrapping; chao.repeat.set(6, 6);
  plano(26, 26, new THREE.MeshStandardMaterial({ map: chao, roughness: 0.85 }), [0, 0, 0], [-Math.PI / 2, 0, 0]).receiveShadow = true;
  const faixa = new THREE.MeshStandardMaterial({ color: "#d9d3bd", roughness: 0.9, transparent: true, opacity: 0.8 });
  for (let i = 0; i < 5; i++) plano(0.42, 2.0, faixa, [-3.3 + i * 0.82, 0.006, 2.75], [-Math.PI / 2, 0, 0]).receiveShadow = true;
  const gf = new THREE.SphereGeometry(1, 12, 8), mf = [["#6fb54a"], ["#8fc75a"], ["#d9a13c"]].map(([k]) => new THREE.MeshStandardMaterial({ color: k, roughness: 0.8 }));
  for (const [x, z] of [[-1.5, 1.05], [-0.35, 1.5], [0.55, 2.1], [-2.0, -0.35], [1.9, 1.5], [-0.95, 2.3], [0.1, 1.05], [2.4, 0.2], [-2.5, 1.7]]) { const m = new THREE.Mesh(gf, mf[Math.floor(R() * 3)]); m.scale.set(0.085, 0.012, 0.045); m.position.set(x, 0.014, z); m.rotation.y = R() * 6; m.layers.set(NOINK); m.receiveShadow = true; g.add(m); }

  // ---- o fundo: o céu da manhã, as casas da rua, as árvores e as lonas das outras bancas
  const rua = (s: number) => tex(2048, 1024, (c) => {
    const Q = rng(s), W = 2048, H = 1024, l = c.createLinearGradient(0, 0, 0, H); l.addColorStop(0, "#3f86c9"); l.addColorStop(0.45, "#7db8e0"); l.addColorStop(0.72, "#f3dcae"); l.addColorStop(1, "#f7cf94"); c.fillStyle = l; c.fillRect(0, 0, W, H);
    for (let i = 0; i < 11; i++) { const x = Q() * W, y = 60 + Q() * 330, w = 90 + Q() * 130; for (let k = 0; k < 7; k++) { c.fillStyle = "rgba(255,248,232,0.34)"; c.beginPath(); c.ellipse(x + (Q() - 0.5) * w * 1.7, y - Q() * w * 0.22, w * (0.25 + Q() * 0.24), w * (0.13 + Q() * 0.1), 0, 0, 7); c.fill(); } }
    for (let i = 0; i < 22; i++) { const h = 330 + Q() * 200, w = 80 + Q() * 70; c.fillStyle = "rgba(126,150,188,0.7)"; c.fillRect((i / 22) * W, H - h, w, h); }
    const cs = ["#d98058", "#4f9a94", "#d8ab4e", "#7c78b4", "#c25f6c", "#5b8fc0"];
    for (let i = 0, x = -40; x < W; i++) {
      const w = 210 + Q() * 90, h = 340 + Q() * 110, y0 = H - h; c.fillStyle = cs[i % 6]; c.fillRect(x, y0, w, h); c.fillStyle = "rgba(20,20,50,0.14)"; c.fillRect(x + w * 0.7, y0, w * 0.3, h); c.fillStyle = "#a4553c"; c.beginPath(); c.moveTo(x - 14, y0 + 6); c.lineTo(x + 20, y0 - 44); c.lineTo(x + w - 20, y0 - 44); c.lineTo(x + w + 14, y0 + 6); c.fill();
      for (let k = 0; k < 2; k++) { const jx = x + 34 + k * (w - 68) * 0.56; c.fillStyle = "#f4e8cf"; c.fillRect(jx - 8, y0 + 46, 74, 92); c.fillStyle = "#35557c"; c.fillRect(jx, y0 + 54, 58, 76); c.fillStyle = "#f4e8cf"; c.fillRect(jx + 26, y0 + 54, 6, 76); }
      x += w + 4;
    }
    for (let i = 0; i < 9; i++) { const x = (i + 0.4 + Q() * 0.4) * (W / 9), y = H - 250 - Q() * 60; c.fillStyle = "#6b4a34"; c.fillRect(x - 9, y, 18, 300); for (let k = 0; k < 9; k++) { c.fillStyle = ["#3f8a52", "#57a55c", "#347a4c"][k % 3]; c.beginPath(); c.arc(x + (Q() - 0.5) * 130, y - 20 + (Q() - 0.5) * 100, 42 + Q() * 26, 0, 7); c.fill(); } }
    const ls = ["#e2762c", "#2f7fb0", "#d2453a", "#e0a92e"];
    for (let i = 0; i < 9; i++) { const x = i * 235 - 20, y = H - 235 + (i % 2) * 14; for (let k = 0; k < 8; k++) { c.fillStyle = k % 2 ? "#f6ead2" : ls[i % 4]; c.beginPath(); c.moveTo(x + 18 + k * 23, y); c.lineTo(x + 41 + k * 23, y); c.lineTo(x + k * 27 + 27, y + 62); c.lineTo(x + k * 27, y + 62); c.fill(); } c.fillStyle = "#4a3a44"; c.fillRect(x + 8, y + 62, 206, 180); for (let k = 0; k < 22; k++) { c.fillStyle = ["#e8832e", "#d2453a", "#e7bf3c", "#5fa84a"][(k + i) % 4]; c.beginPath(); c.arc(x + 24 + (k % 11) * 18, y + 118 + Math.floor(k / 11) * 36, 12, 0, 7); c.fill(); } }
  });
  const fundo = (s: number) => { const m = new THREE.MeshBasicMaterial({ map: rua(s), fog: false }); m.color.setScalar(0.86); return m; };
  plano(30, 15, fundo(4), [0, 6.3, -12.5]); plano(30, 15, fundo(11), [-13, 6.3, 0], [0, Math.PI / 2, 0]); plano(30, 15, fundo(23), [13, 6.3, 0], [0, -Math.PI / 2, 0]); plano(30, 15, fundo(31), [0, 6.3, 13], [0, Math.PI, 0]);

  // ---- as bancas de fruta, dos dois lados
  const frutaGeo = new THREE.SphereGeometry(0.095, 16, 12), mFruta = new THREE.MeshPhysicalMaterial({ roughness: 0.55, clearcoat: 0.3 });
  const vizinha = (x: number, z: number, ry: number, toldo: string, cs: string[]) => {
    const b = peca(kit, "barraca_feira", { cores: { toldo_a: toldo, feira_fundo: "#4a4260" } }); quieta(b); const v = new THREE.Group(); v.add(b); v.position.set(x, 0, z); v.rotation.y = ry; g.add(v); sombra(5, 2.6, 0, 0.012, 0.6, 0, v);
    const n = 5 * 3 * 15, im = new THREE.InstancedMesh(frutaGeo, mFruta, n), M = new THREE.Matrix4(), K = new THREE.Color(); let i = 0;
    for (let t = 0; t < 3; t++) for (let k = 0; k < 5; k++) for (let j = 0; j < 15; j++) { const cam = j < 8 ? 0 : 1, col = j < 8 ? j % 4 : (j - 8) % 4, fi = j < 8 ? Math.floor(j / 4) : Math.floor((j - 8) / 4); M.makeTranslation(-1.9 + 0.38 + k * 0.76 + (col - 1.5) * 0.165 + (cam ? 0.05 : 0) + (R() - 0.5) * 0.02, 0.42 + 0.53 * t + 0.2 + cam * 0.12, 0.66 - 0.22 * t + 0.08 - fi * 0.16 - cam * 0.05); im.setMatrixAt(i, M); K.set(cs[(k + t * 2) % cs.length]).offsetHSL((R() - 0.5) * 0.02, 0, (R() - 0.5) * 0.06); im.setColorAt(i++, K); }
    im.layers.set(NOINK); im.receiveShadow = true; v.add(im);
  };
  vizinha(-4.95, -1.75, 0.95, "#e2762c", ["#e8832e", "#5fa84a", "#d2453a", "#e7bf3c", "#8a4a9a"]); vizinha(4.95, -1.75, -0.95, "#2f7fb0", ["#d2453a", "#e7bf3c", "#5fa84a", "#e8832e", "#b03a5a"]);

  // ---- a banca de dois lados, no tablado redondo
  const palco = new THREE.Group(); palco.position.set(0, 0, ZB); g.add(palco); sombra(6.0, 6.0, 0, 0.01, ZB);
  const disco = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.44, 0.08, 72), new THREE.MeshStandardMaterial({ color: "#a9774a", roughness: 0.8, map: tex(1024, 1024, (c) => { c.fillStyle = "#d8d0c6"; c.fillRect(0, 0, 1024, 1024); for (let i = 0; i < 14; i++) { c.fillStyle = `rgba(60,30,10,${0.05 + R() * 0.14})`; c.fillRect(0, i * 73.2, 1024, 73.2); c.fillStyle = "rgba(40,20,8,0.7)"; c.fillRect(0, i * 73.2, 1024, 5); } }) })); disco.position.y = 0.04; disco.receiveShadow = true; disco.layers.set(NOINK); palco.add(disco);
  const lado = (capas: Capa[], cores: Record<string, string>) => {
    const L = new THREE.Group(); palco.add(L); const b = peca(kit, "barraca_feira", { cores }); b.position.y = 0.08; quieta(b); L.add(b);
    const ts = capas.map((c) => tex(256, 376, (x) => desenharCapa(c)(x, 256, 376)));
    for (let t = 0; t < 3; t++) for (let k = 0; k < 5; k++) for (let j = 0; j < 3; j++) {
      const i = (k * 3 + j + t * 5) % capas.length, v = videoFruta(ts[i], capas[i].cor, { l: 0.25, quieta: true });
      v.position.set(-1.9 + 0.38 + k * 0.76 + (j - 1) * 0.215 + (R() - 0.5) * 0.012, 0.08 + 0.42 + 0.53 * t + 0.125 + (j === 1 ? 0.02 : 0), 0.66 - 0.22 * t + (j === 1 ? 0.02 : 0.09)); v.rotation.set(-0.14, (R() - 0.5) * 0.1, (R() - 0.5) * 0.07); L.add(v);
    }
    return L;
  };
  const A = lado(o.capasA ?? CAPAS_FEIRA, { toldo_a: "#2f8f5b", feira_fundo: "#23503f" }), B = lado(o.capasB ?? CAPAS_BOLO, { toldo_a: "#e0628e", feira_fundo: "#6a3348" }); B.rotation.y = Math.PI;
  // os letreiros: o do lado A é uma tábua que gira na horizontal, com outro nome atrás
  const LT = o.letreiros ?? ["TÁ FRESCO", "É AQUI", "CONFEITARIA"];
  const letra = (t: string, cor: string, fundoL: string, grande = false) => { const m = new THREE.MeshStandardMaterial({ roughness: 0.7, map: tex(1400, 260, (c) => { c.fillStyle = fundoL; c.fillRect(0, 0, 1400, 260); c.strokeStyle = cor; c.lineWidth = 9; c.beginPath(); c.roundRect(16, 16, 1368, 228, 26); c.stroke(); c.fillStyle = cor; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `900 ${grande ? 196 : 138}px "Inter", sans-serif`; c.fillText(t, 700, 138, 1280); }) }); m.emissive = new THREE.Color("#ffffff"); m.emissiveMap = m.map; m.emissiveIntensity = 0.3; return m; };
  const tabua = (pai: THREE.Object3D, moldura: string) => { const t = new THREE.Group(); t.position.set(0, 2.83, 1.12); const m = new THREE.Mesh(new RoundedBoxGeometry(2.66, 0.52, 0.07, 3, 0.025), new THREE.MeshStandardMaterial({ color: moldura, roughness: 0.6 })); m.layers.set(NOINK); t.add(m); pai.add(t); return t; };
  const ta = tabua(A, "#e9c46a"), tb = tabua(B, "#ffe0ea"); plano(2.56, 0.44, letra(LT[0], "#fff1cf", "#1f5a40"), [0, 0, 0.038], [0, 0, 0], ta); plano(2.56, 0.44, letra(LT[1], "#ffe08a", "#8f2415", true), [0, 0, -0.038], [Math.PI, 0, 0], ta); plano(2.56, 0.44, letra(LT[2], "#fff3f6", "#b8406c"), [0, 0, 0.038], [0, 0, 0], tb);
  for (const l of [A, B]) for (const s of [-1, 1]) { const h = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.62, 14), mTalo); h.position.set(s * 1.36, 2.7, 1.12); h.layers.set(NOINK); l.add(h); }
  // as placas "de onde veio", espetadas no degrau de cima
  const PL = o.placas ?? ["BRASIL", "LÁ FORA"];
  const placa = (t: string, x: number, fora: boolean) => { const p = new THREE.Group(), m = new THREE.Mesh(new RoundedBoxGeometry(0.98, 0.34, 0.03, 3, 0.012), new THREE.MeshStandardMaterial({ color: "#f3c23c", roughness: 0.7 })); m.layers.set(NOINK); p.add(m);
    plano(0.94, 0.31, new THREE.MeshStandardMaterial({ roughness: 0.75, map: tex(940, 310, (c) => { c.fillStyle = "#f3c23c"; c.fillRect(0, 0, 940, 310); c.fillStyle = "#2a1c12"; c.textAlign = "left"; c.textBaseline = "middle"; c.font = '900 142px "Inter", sans-serif'; c.fillText(t, 290, 164, 610);
      if (fora) { c.fillStyle = "#2f7fb0"; c.beginPath(); c.arc(150, 155, 104, 0, 7); c.fill(); c.strokeStyle = "#dff1fb"; c.lineWidth = 9; for (const r of [38, 104]) { c.beginPath(); c.ellipse(150, 155, r, 104, 0, 0, 7); c.stroke(); } for (const y of [102, 155, 208]) { c.beginPath(); c.moveTo(56, y); c.lineTo(244, y); c.stroke(); } }
      else { c.fillStyle = "#1f9a4c"; c.fillRect(36, 72, 228, 166); c.fillStyle = "#ffdf3a"; c.beginPath(); c.moveTo(52, 155); c.lineTo(150, 86); c.lineTo(248, 155); c.lineTo(150, 224); c.fill(); c.fillStyle = "#24479c"; c.beginPath(); c.arc(150, 155, 44, 0, 7); c.fill(); } }) }), [0, 0, 0.017], [0, 0, 0], p);
    p.position.set(x, 1.86, 0.5); p.rotation.x = -0.08; A.add(p); return p; };
  const placas = [placa(PL[0], -0.86, false), placa(PL[1], 0.86, true)];

  // ---- o balcão do feirante, no giro dele: o caixote onde ele sobe, a mesa com a toalha xadrez e os três caixotes na frente
  const posto = new THREE.Group(); posto.position.set(POS[0], 0, POS[2]); posto.rotation.y = GIRO; g.add(posto);
  const mad = (k: string) => new THREE.MeshStandardMaterial({ color: k, roughness: 0.75, map: tex(512, 128, (c) => { c.fillStyle = "#e6ddd2"; c.fillRect(0, 0, 512, 128); for (let i = 0; i < 60; i++) { c.fillStyle = `rgba(70,35,10,${0.04 + R() * 0.09})`; c.fillRect(0, R() * 128, 512, 1 + R() * 4); } }) });
  const cx = (l: number, a: number, p: number, k: THREE.Material, pos: V3, r = 0.02) => { const m = new THREE.Mesh(new RoundedBoxGeometry(l, a, p, 3, r), k); m.position.set(...pos); m.castShadow = m.receiveShadow = true; posto.add(m); return m; };
  const mm = mad("#b57a45"), mE = mad("#8a5a34"); cx(1.3, 0.3, 0.8, mE, [0, 0.15, 0], 0.03); sombra(2.9, 2.3, 0.25, 0.013, 0.7, 0, posto);
  const xadrez = tex(1024, 256, (c) => { for (let i = 0; i < 32; i++) for (let j = 0; j < 8; j++) { const n = (i % 2) + (j % 2); c.fillStyle = ["#f4ead6", "#e39a86", "#c9402f"][n]; c.fillRect(i * 32, j * 32, 32, 32); } });
  const pano = new THREE.MeshStandardMaterial({ map: xadrez, roughness: 0.9 }), lisoP = new THREE.MeshStandardMaterial({ color: "#c9402f", roughness: 0.9 });
  cx(2.0, 0.06, 0.66, mm, [0.3, 0.49, 0.74], 0.02); cx(1.9, 0.46, 0.54, mE, [0.3, 0.23, 0.74], 0.02);
  const ab = new THREE.Mesh(new THREE.BoxGeometry(1.96, 0.36, 0.02), [lisoP, lisoP, lisoP, lisoP, pano, lisoP]); ab.position.set(0.3, 0.3, 1.075); ab.castShadow = ab.receiveShadow = true; ab.layers.set(NOINK); posto.add(ab);
  const tabuaM = cx(0.9, 0.03, 0.46, mad("#dcae74"), [0.12, 0.535, 0.76], 0.012);
  const ts = (o.capasA ?? CAPAS_FEIRA).map((c) => tex(384, 564, (x) => desenharCapa(c)(x, 384, 564)));
  const videos: { v: ReturnType<typeof videoFruta>; casa: V3; rot: V3; pai: THREE.Object3D }[] = [];
  const caixotes = [-0.36, 0.3, 0.96].map((x, k) => {
    const c = new THREE.Group(); c.position.set(x, 0.12, 1.42); c.rotation.x = 0.42; const p = peca(kit, "caixote_feira"); c.add(p); posto.add(c); cx(0.56, 0.16, 0.2, mE, [x, 0.08, 1.26], 0.015);
    for (let j = 0; j < 3; j++) { const i = (k * 3 + j + 1) % ts.length, v = videoFruta(ts[i], (o.capasA ?? CAPAS_FEIRA)[i].cor, { l: 0.225 }); const casa: V3 = [(j - 1) * 0.15, 0.03 + (j === 1 ? 0.015 : 0), j === 1 ? 0.06 : -0.03], rot: V3 = [-0.2, 0, (1 - j) * 0.05]; v.position.set(...casa); v.rotation.set(...rot); c.add(v); videos.push({ v, casa, rot, pai: c }); }
    return c;
  });
  sombra(2.3, 1.1, 0.3, 0.014, 1.42, 0, posto);

  const pl = (c: string, i: number, d: number, p: V3) => { const l = new THREE.PointLight(c, i, d, 1.4); l.position.set(...p); g.add(l); };
  pl("#ffe2b0", 6, 4.4, [-1.2, 2.0, ZB + 1.9]); pl("#ffe2b0", 6, 4.4, [1.2, 2.0, ZB + 1.9]);
  const poeira = new PoeiraNoAr([[-2.2, 0, -0.8], [2.0, 0, -0.8]], { porCentro: 12, raio: 1.3, altura: 2.6, cor: "#fff0cf" }); g.add(poeira.grupo);
  // os vídeos da frente: a queda no começo e a troca de lado
  const capB = o.capasB ?? CAPAS_BOLO, tb2 = capB.map((c) => tex(384, 564, (x) => desenharCapa(c)(x, 384, 564))), corA = videos.map((x) => (x.v.corpo.material as THREE.MeshPhysicalMaterial).color.clone()), mapaA = videos.map((x) => (x.v.frente.material as THREE.MeshStandardMaterial).map);
  const cai = (i: number, enche = 0) => enche + 3 + Math.floor(i / 3) * 15 + (i % 3) * 5;
  const posarVideos = (f: number, ms: MomentoBanca[], enche?: number) => videos.forEach((x, i) => {
    let ladoB = false, vt = 0;
    for (const [q, t] of ms) { if (t === "lado A" || t === "lado B") { if (f >= q) ladoB = t === "lado B"; continue; } const u = (f - q - 3 - i * 1.5) / 11; if (u >= 0.45) ladoB = t === "vira"; if (u >= 0 && u < 1) vt = u; }
    const u = enche === undefined ? 1 : clamp01((f - cai(i, enche) + 20) / 20), d = enche === undefined ? 99 : f - cai(i, enche), h = u < 1 ? 3.4 * (1 - u * u) : d < 12 ? 0.05 * Math.abs(Math.sin(d * 0.5)) * Math.exp(-d / 4) : 0, e = d >= 0 && d < 9 ? 1 - 0.2 * Math.exp(-0.47 * d) * Math.cos(d * 0.77) : 1;
    x.v.position.set(x.casa[0] + (1 - u) * [2.8, 1.1, 0.1][Math.floor(i / 3)], x.casa[1] + h + 0.3 * Math.sin(vt * Math.PI), x.casa[2]); x.v.rotation.set(x.rot[0], x.rot[1] + vt * Math.PI * 2, x.rot[2] + (1 - u) * (i % 2 ? 1.2 : -1.2)); x.v.scale.set(1 / Math.sqrt(e), e, 1);
    (x.v.frente.material as THREE.MeshStandardMaterial).map = ladoB ? tb2[i % tb2.length] : mapaA[i]; const c = (x.v.corpo.material as THREE.MeshPhysicalMaterial).color; if (ladoB) c.set(capB[i % capB.length].cor); else c.copy(corA[i]);
  });
  return { grupo: g, palco, placas, posto, caixotes, videos, tabua: tabuaM, cai, letreiro: (k: number) => { ta.rotation.x = Math.PI * k; },
    posar: (f: number, momentos: MomentoBanca[] = [], enche?: number) => { poeira.posar(f); const a = bancaEm(momentos, f); palco.rotation.y = a; A.visible = Math.cos(a) > -0.6; B.visible = Math.cos(a) < 0.6; posarVideos(f, momentos, enche); } };
};

// ---- os objetos da feira, que servem em qualquer cena
const fosco = (color: string, roughness = 0.8) => new THREE.MeshStandardMaterial({ color, roughness });
const caixaR = (l: number, a: number, p: number, m: THREE.Material | THREE.Material[], r = 0.01) => { const x = new THREE.Mesh(r ? new RoundedBoxGeometry(l, a, p, 3, r) : new THREE.BoxGeometry(l, a, p), m); x.castShadow = x.receiveShadow = true; return x; };
const rotulo = (l: number, a: number, W: number, H: number, d: (c: CanvasRenderingContext2D, W: number, H: number) => void, rough = 0.75) => { const x = new THREE.Mesh(new THREE.PlaneGeometry(l, a), new THREE.MeshStandardMaterial({ map: tex(W, H, (c) => d(c, W, H)), roughness: rough })); x.layers.set(NOINK); x.receiveShadow = true; return x; };
/** escreve as linhas centradas em (x, y), com a maior letra que cabe na largura `l`, até `max` */
const linhasEm = (c: CanvasRenderingContext2D, ls: string[], x: number, y: number, l: number, max: number, cor: string) => { c.font = `900 ${max}px "Inter", sans-serif`; const m = Math.max(...ls.map((t) => c.measureText(t).width)), f = m > l ? (max * l) / m : max; c.font = `900 ${f}px "Inter", sans-serif`; c.fillStyle = cor; c.textAlign = "center"; c.textBaseline = "middle"; ls.forEach((t, i) => c.fillText(t, x, y + (i - (ls.length - 1) / 2) * f * 1.16)); };

/** o avental de feirante, já vestido no Claude (com as alças). O nome começa com "claude_" de propósito: roupa vestida não balança como peça pendurada */
export const aventalFeirante = (kit: Kit, claude: THREE.Object3D, o: { cor?: string; faixa?: string } = {}) => {
  const cor = o.cor ?? "#1f6a4a", corpo = no(claude, "claude_corpo"), a = peca(kit, "avental_claude", { cores: { tinta_coz_avental: cor, tinta_coz_faixa: o.faixa ?? "#f0e2bf" } }); a.name = "claude_avental"; a.position.set(0, -0.4, 0.378); a.scale.set(1, 0.68, 1); corpo.add(a);
  for (const l of [-1, 1]) { const c = new THREE.CatmullRomCurve3([[0.345, -0.16, 0.385], [0.345, 0.1, 0.385], [0.345, 0.27, 0.372], [0.342, 0.36, 0.318], [0.338, 0.405, 0.22], [0.335, 0.41, 0]].map(([x, y, z]) => new THREE.Vector3(l * x, y, z))), m = new THREE.Mesh(new THREE.TubeGeometry(c, 40, 0.021, 10), fosco(cor, 0.9)); m.name = "claude_alca"; m.castShadow = true; corpo.add(m); }
  return a;
};

/** a balança de dois pratos: pender(ângulo) (positivo baixa o prato esquerdo), visor(texto) e o ponto de cada prato no mundo, onde a coisa pousa */
export const balancaFeira = (kit: Kit, escala = 1.2) => {
  const g = peca(kit, "balanca_feira", { escala }), viga = no(g, "balanca_viga"), E = no(g, "balanca_pratoE"), D = no(g, "balanca_pratoD");
  const escreve = (t: string) => (c: CanvasRenderingContext2D, W: number, H: number) => { c.fillStyle = "#ffd45e"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `900 ${H * 0.62}px "Inter"`; c.fillText(t, W / 2, H * 0.54, W * 0.9); }, v = escrever(g, "balanca_visor_tela", escreve("0"));
  return { grupo: g, pender: (a: number) => { viga.rotation.z = a; E.rotation.z = D.rotation.z = -a; }, visor: (t: string) => v.redesenhar(t, escreve(t)), prato: (l: "E" | "D") => { g.updateWorldMatrix(true, true); return (l === "E" ? E : D).localToWorld(new THREE.Vector3(0, 0.122, 0)); } };
};
/** o ângulo da viga quando algo leve pousa no prato esquerdo (`leve`) e algo pesado cai no direito (`pesado`): o prato bate embaixo 4 quadros depois e quica */
export const vigaEm = (f: number, leve: number, pesado = 1e9) => { if (f < leve) return 0; if (f < pesado) { const t = f - leve; return 0.16 * (1 - Math.exp(-t / 3.5) * Math.cos(t * 0.4)); } const t = f - pesado; return t < 4 ? lerp(0.16, -0.4, (t / 4) ** 2) : -0.4 + 0.075 * Math.abs(Math.sin((t - 4) * 0.5)) * Math.exp(-(t - 4) / 7); };

/** a polpa de uma metade: a casca, o miolo com sementes, a etiqueta e o texto */
const polpa = (casca: string, miolo: string, tit: string, ls: string[]) => (c: CanvasRenderingContext2D, W: number, H: number) => {
  c.fillStyle = casca; c.fillRect(0, 0, W, H); const r = W * 0.1; c.fillStyle = "#dff0b4"; c.beginPath(); c.roundRect(W * 0.03, H * 0.02, W * 0.94, H * 0.96, r); c.fill(); c.fillStyle = miolo; c.beginPath(); c.roundRect(W * 0.075, H * 0.052, W * 0.85, H * 0.896, r * 0.75); c.fill();
  c.fillStyle = "#2a1512"; for (let i = 0; i < 4; i++) for (const y of [0.095, 0.905]) { c.save(); c.translate((0.2 + i * 0.2) * W, y * H); c.rotate((y < 0.5 ? 1 : -1) * (0.3 - i * 0.2)); c.beginPath(); c.ellipse(0, 0, W * 0.016, W * 0.028, 0, 0, 7); c.fill(); c.restore(); }
  c.fillStyle = "#ffd45e"; c.beginPath(); c.roundRect(W * 0.13, H * 0.155, W * 0.74, H * 0.125, W * 0.05); c.fill(); linhasEm(c, [tit], W / 2, H * 0.221, W * 0.66, W * 0.12, "#3a1712"); linhasEm(c, ls, W / 2, H * 0.575, W * 0.76, W * 0.165, "#fff8ea");
};
/**
 * Um vídeo que abre como fruta, em duas metades: abrir(k), de 0 (fechado, com a capa) a 1 (lado a lado). A dobra fica na borda esquerda. Cada metade é
 * [etiqueta, linhas], com até três linhas curtas. O `facao_feira` desce no meio antes de abrir.
 */
export const frutaAberta = (capa: Capa, esq: [string, string[]], dir: [string, string[]], o: { l?: number; miolo?: string } = {}) => {
  const l = o.l ?? 0.34, a = l * 1.47, p = l * 0.25, miolo = o.miolo ?? "#dd4449", g = new THREE.Group(), pele = new THREE.MeshPhysicalMaterial({ color: capa.cor, roughness: 0.5, clearcoat: 0.4 });
  const tras = caixaR(l, a, p / 2, pele, 0.018); tras.position.set(0, a / 2, -p / 4); g.add(tras); const pd = rotulo(l * 0.985, a * 0.985, 700, 1030, polpa(capa.cor, miolo, ...dir), 0.55); pd.position.set(0, a / 2, 0.003); g.add(pd); const fo = folhinha(l); fo.position.set(0, a - 0.004, -p / 4); g.add(fo);
  const pv = new THREE.Group(); pv.position.x = -l / 2; g.add(pv); const fr = caixaR(l, a, p / 2, pele, 0.018); fr.position.set(l / 2, a / 2, p / 4); pv.add(fr);
  const cp = rotulo(l * 0.9, a * 0.93, 680, 1000, desenharCapa(capa), 0.6); cp.position.set(l / 2, a / 2, p / 2 + 0.0025); pv.add(cp); const pe = rotulo(l * 0.985, a * 0.985, 700, 1030, polpa(capa.cor, miolo, ...esq), 0.55); pe.position.set(l / 2, a / 2, -0.003); pe.rotation.y = Math.PI; pv.add(pe);
  return { grupo: g, abrir: (k: number) => { pv.rotation.y = -Math.PI * 0.93 * k; pd.visible = pe.visible = k > 0.01; } };
};

/** o embrulho: um vídeo no meio e a folha atrás. dobrar(esquerda, direita, barbante), cada um de 0 a 1. Deitado no balcão, gire em x -pi/2. O `titulo` fica na frente depois de dobrado */
export const embrulho = (capa: Capa, titulo: string, o: { l?: number; faixa?: string } = {}) => {
  const l = o.l ?? 0.34, a = l * 1.47, p = l * 0.25, g = new THREE.Group(), T = p + 0.012, L = l + 0.03, A = a + 0.02, papel = fosco("#efe5cf", 0.95);
  const v = videoFruta(tex(680, 1000, (c) => desenharCapa(capa)(c, 680, 1000)), capa.cor, { l, a, p }); v.position.z = p / 2 + 0.006; g.add(v);
  const riscos = (c: CanvasRenderingContext2D, W: number, H: number, y0: number, n: number) => { c.fillStyle = "#8f836c"; for (let i = 0; i < n; i++) { c.beginPath(); c.roundRect(W * 0.1, y0 + i * H * 0.07, W * [0.8, 0.72, 0.78, 0.5][i % 4], H * 0.026, 9); c.fill(); } }, folha = (W: number, H: number, d: (c: CanvasRenderingContext2D) => void) => new THREE.MeshStandardMaterial({ roughness: 0.95, map: tex(W, H, (c) => { c.fillStyle = "#f3ead6"; c.fillRect(0, 0, W, H); d(c); }) });
  const fora = folha(740, 1040, (c) => { c.fillStyle = o.faixa ?? "#c9402f"; c.fillRect(0, 94, 740, 177); linhasEm(c, [titulo], 370, 187, 660, 137, "#fff6e6"); riscos(c, 740, 1040, 364, 8); }), dentro = folha(500, 750, (c) => riscos(c, 500, 750, 90, 9));
  const meio = caixaR(L, A, 0.006, papel, 0); meio.position.set(0, A / 2 - 0.02, 0); g.add(meio);
  const aba = (s: 1 | -1, w: number, z: number, mf: THREE.Material) => { const h1 = new THREE.Group(), h2 = new THREE.Group(); h1.position.set((s * L) / 2, A / 2 - 0.02, 0); h2.position.x = s * (T + z); g.add(h1); h1.add(h2); const la = caixaR(T + z, A, 0.006, papel, 0); la.position.x = (s * (T + z)) / 2; h1.add(la); const t = caixaR(w, A, 0.006, [papel, papel, papel, papel, dentro, mf], 0); t.position.x = (s * w) / 2; h2.add(t); return (k: number) => { h1.rotation.y = -s * (Math.PI / 2) * Math.min(1, k * 1.7); h2.rotation.y = -s * (Math.PI / 2) * clamp01(k * 1.9 - 0.9); }; };
  const e = aba(-1, L * 0.62, 0, papel), d = aba(1, L, 0.008, fora), fita = new THREE.Group(), mb = fosco("#a9743a", 0.9), F = T + 0.02; g.add(fita);
  for (const [w, h, y] of [[L + 0.004, 0.016, A * 0.42], [0.016, A - 0.002, A / 2 - 0.02]]) { const m = caixaR(w, h, 0.014, mb, 0.006); m.position.set(0, y, F); fita.add(m); } for (const s of [-1, 1]) { const m = new THREE.Mesh(new THREE.TorusGeometry(0.036, 0.0085, 10, 24), mb); m.scale.set(1.35, 0.8, 1); m.position.set(s * 0.045, A * 0.42 + 0.012, F + 0.012); m.rotation.z = s * 0.35; fita.add(m); }
  return { grupo: g, dobrar: (ke: number, kd: number, kf: number) => { e(ke); d(kd); fita.visible = kf > 0; fita.scale.set(Math.max(0.01, kf), Math.max(0.01, kf), 1); } };
};

/** a plaquinha de preço no espeto, em pé no chão: a frente, à mão, e o verso, [preço, observação]. girar(a): o verso aparece em pi, 3 pi... */
export const plaquinha = (frente: string[], verso: [string, string?]) => {
  const g = new THREE.Group(), mad = fosco("#8a5a34"), e = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.018, 0.9, 14), mad), b = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.15, 0.06, 32), mad); e.position.y = 0.45; b.position.y = 0.03; e.castShadow = b.castShadow = true; g.add(e, b);
  const c = new THREE.Group(); c.position.y = 1.0; g.add(c); c.add(caixaR(0.54, 0.4, 0.03, fosco("#f3c23c", 0.7), 0.013));
  const f = rotulo(0.52, 0.38, 780, 570, (x, W, H) => { x.fillStyle = "#f3c23c"; x.fillRect(0, 0, W, H); x.fillStyle = "#23603f"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = 'italic 600 190px "Mali", sans-serif'; frente.forEach((t, i) => x.fillText(t, W / 2, H * (0.51 + (i - (frente.length - 1) / 2) * 0.38), W * 0.86)); }); f.position.z = 0.0165; c.add(f);
  const v = rotulo(0.52, 0.38, 780, 570, (x, W, H) => { x.fillStyle = "#fbe7a6"; x.fillRect(0, 0, W, H); x.strokeStyle = "#c9281f"; x.lineWidth = 14; x.strokeRect(20, 20, W - 40, H - 40); linhasEm(x, [verso[0]], W / 2, H * (verso[1] ? 0.42 : 0.52), W * 0.86, 236, "#c9281f"); if (verso[1]) linhasEm(x, [verso[1]], W / 2, H * 0.78, W * 0.8, 78, "#3a1712"); }); v.position.z = -0.0165; v.rotation.y = Math.PI; c.add(v);
  return { grupo: g, cartao: c, girar: (a: number) => { c.rotation.y = a; } };
};

// ---------------- o palco de investidores, à noite (2026-12-27) ----------------
type DesenhoPlacar = (c: CanvasRenderingContext2D, W: number, H: number) => void;
/**
 * O palco de um programa de investidores inventado: a parede curva de ripas azul-índigo com tubos de luz âmbar, a entrada acesa no
 * centro, a plateia dos dois lados, as câmeras de estúdio, a treliça com os refletores, o chão escuro com o anel de luz e o
 * placar pendurado. Sem nome e sem logo. Use com LOOKS.palco e `aoRaio: 0.6`.
 *  - `luz`: o ponto do chão em que o refletor principal acende (o lugar de quem apresenta);
 *  - `poltrona`: o lugar e o giro da poltrona do investidor (o assento fica a 0,5 m: o Claude em y 0,25, com as pernas para a frente).
 * Devolve { grupo, posar(f, { acende, torcida }), poltrona, placar }. `placar.mostrar(chave, desenho)` escreve nele; `placar.mexer(desce, gira)`
 * abaixa (m) e gira (rad, em volta do próprio eixo; em -pi, aparece o outro lado, com o mesmo desenho: troque-o no meio do giro). `placar.ver(false)` o esconde nos planos fechados, em que ele
 * apareceria cortado. `cameras` são as duas câmeras de estúdio.
 */
export const palco = (kit: Kit, o: { luz?: V3; poltrona?: { p: V3; r: number } } = {}) => {
  const g = new THREE.Group(), R = rng(57), L = o.luz ?? [-0.64, 0, 0.05], PO = o.poltrona ?? { p: [0.86, 0, -0.1] as V3, r: -0.66 };
  const plano = (w: number, h: number, mat: THREE.Material, p: V3, rot: V3 = [0, 0, 0]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(...p); m.rotation.set(...rot); m.layers.set(NOINK); g.add(m); return m; };
  const quieta = (ob: THREE.Object3D) => ob.traverse((x) => { const m = x as THREE.Mesh; if (m.isMesh) { m.castShadow = false; m.layers.set(NOINK); } });
  // o chão: escuro e polido, com os anéis de luz do palco
  const chao = tex(2048, 2048, (c) => {
    const W = 2048, e = c.createRadialGradient(1024, 1024, 100, 1024, 1024, 1024); e.addColorStop(0, "#3a3f78"); e.addColorStop(0.42, "#2b2f60"); e.addColorStop(1, "#181a38"); c.fillStyle = e; c.fillRect(0, 0, W, W);
    for (let i = 0; i < 22000; i++) { c.fillStyle = `rgba(${R() > 0.5 ? "190,200,255" : "0,0,0"},${0.015 + R() * 0.035})`; c.fillRect(R() * W, R() * W, 3, 3); }
    c.strokeStyle = "rgba(12,13,32,0.55)"; c.lineWidth = 5; for (let k = 0; k < 24; k++) { const a = (k / 24) * Math.PI * 2; c.beginPath(); c.moveTo(1024 + 250 * Math.cos(a), 1024 + 250 * Math.sin(a)); c.lineTo(1024 + 1400 * Math.cos(a), 1024 + 1400 * Math.sin(a)); c.stroke(); }
    c.strokeStyle = "#c98f3a"; c.lineWidth = 9; for (const r of [250, 262]) { c.beginPath(); c.arc(1024, 1024, r, 0, 7); c.stroke(); }
  });
  plano(14, 14, new THREE.MeshStandardMaterial({ map: chao, roughness: 0.42, metalness: 0.1 }), [0, 0, 0.6], [-Math.PI / 2, 0, 0]).receiveShadow = true;
  const ambar = new THREE.MeshStandardMaterial({ color: "#ffbe63", emissive: new THREE.Color("#ffa63d"), emissiveIntensity: 1.15, roughness: 0.6 });
  const anel = new THREE.Mesh(new THREE.TorusGeometry(3.15, 0.028, 12, 120), ambar); anel.rotation.x = Math.PI / 2; anel.position.set(0, 0.02, 0.6); anel.layers.set(NOINK); g.add(anel);
  // a parede curva: ripas em três tons e um tubo de luz a cada cinco
  const C: V3 = [0, 0, 1.2], RA = 5.6, tons = ["#33387c", "#282c68", "#3d4390"].map((k) => new THREE.MeshStandardMaterial({ color: k, roughness: 0.75 })), tubo = ambar.clone();
  for (let k = -21; k <= 21; k++) {
    const a = (k / 21) * 1.5, x = C[0] + Math.sin(a) * RA, z = C[2] - Math.cos(a) * RA, luz = k % 5 === 0 && k !== 0; 
    const m = new THREE.Mesh(new THREE.BoxGeometry(luz ? 0.1 : 0.4, Math.abs(k) <= 2 ? 2.3 : 5.2, luz ? 0.1 : 0.16 + 0.1 * ((k + 21) % 3)), luz ? tubo : tons[(k + 21) % 3]); m.position.set(x, Math.abs(k) <= 2 ? 4.05 : 2.6, z); m.rotation.y = -a; m.layers.set(NOINK); m.receiveShadow = !luz; g.add(m);
  }
  plano(16, 7, new THREE.MeshStandardMaterial({ color: "#14163a", roughness: 1 }), [0, 3, -4.75]);
  // a entrada, no centro: o arco com a luz atrás
  const porta = tex(512, 768, (c) => { const e = c.createLinearGradient(0, 0, 0, 768); e.addColorStop(0, "#ffdf9c"); e.addColorStop(0.55, "#f5a94a"); e.addColorStop(1, "#c86a2c"); c.fillStyle = e; c.fillRect(0, 0, 512, 768); c.fillStyle = "rgba(120,50,20,0.35)"; c.fillRect(250, 0, 12, 768); });
  plano(1.75, 2.5, new THREE.MeshBasicMaterial({ map: porta, color: "#c8a888", fog: false }), [0, 1.25, -4.3]);
  const mold = new THREE.MeshStandardMaterial({ color: "#23265a", roughness: 0.6 });
  for (const [w, h, x, y] of [[0.26, 2.9, -1.0, 1.45], [0.26, 2.9, 1.0, 1.45], [2.26, 0.34, 0, 2.72]]) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.4), mold); m.position.set(x, y, -4.2); m.layers.set(NOINK); g.add(m); }
  // a plateia: três fileiras de cada lado, em degraus
  const pele = ["#e2b18f", "#b97f58", "#8a5638", "#f0c7a6"], cab = ["#241a18", "#4b2f20", "#a3743c", "#1a1a20", "#6d3a26"], rou = ["#6a3a66", "#2c5f7a", "#8a4a3c", "#44529a", "#4d6a4a", "#8a7440", "#733d58"];
  const mt = (k: string) => new THREE.MeshStandardMaterial({ color: k, roughness: 0.9 }), M = { p: pele.map(mt), c: cab.map(mt), r: rou.map(mt) }, gente: { o: THREE.Group; y: number; fase: number }[] = [], degrau = mt("#1f2250");
  const gc = new THREE.SphereGeometry(0.15, 20, 14), gh = new THREE.SphereGeometry(0.162, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.55), gb = new THREE.CapsuleGeometry(0.17, 0.3, 6, 16), go = new THREE.SphereGeometry(0.021, 10, 8), mo = mt("#17131a");
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) {
    const b = new THREE.Group(); b.position.set(s * 3.05, 0, -1.65); b.rotation.y = -s * 0.82; g.add(b);
    const d = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.36 * (i + 1), 0.62), degrau); d.position.set(0, 0.18 * (i + 1), -0.62 * i); d.layers.set(NOINK); b.add(d);
    for (let k = 0; k < 7; k++) {
      { const lx = -1.5 + k * 0.5, lz = -0.62 * i, a = -s * 0.82, wx = b.position.x + lx * Math.cos(a) + lz * Math.sin(a), wz = b.position.z - lx * Math.sin(a) + lz * Math.cos(a); if (Math.hypot(wx, wz - 1.2) > 4.95) continue; } // quem ficaria dentro da parede curva não entra
      const p = new THREE.Group(), y = 0.36 * (i + 1), bo = new THREE.Mesh(gb, M.r[Math.floor(R() * 7)]), ca = new THREE.Mesh(gc, M.p[Math.floor(R() * 4)]), he = new THREE.Mesh(gh, M.c[Math.floor(R() * 5)]);
      bo.position.y = 0.3; bo.scale.z = 0.75; ca.position.y = 0.74; he.position.set(0, 0.765, -0.018); he.rotation.x = -0.22; p.add(bo, ca, he); for (const e of [-1, 1]) { const ol = new THREE.Mesh(go, mo); ol.position.set(e * 0.052, 0.75, 0.14); ol.scale.z = 0.5; p.add(ol); } p.position.set(-1.5 + k * 0.5 + (R() - 0.5) * 0.12, y, -0.62 * i); p.rotation.y = (R() - 0.5) * 0.3; quieta(p); b.add(p); gente.push({ o: p, y, fase: R() * 6.3 });
    }
  }
  const cams: THREE.Object3D[] = [];
  // as câmeras de estúdio, a treliça e os refletores
  for (const [x, z, r] of [[-2.05, -1.35, 0.95], [2.6, 0.7, -1.35]] as V3[]) { const p = peca(kit, "camera_tv"); cams.push(p); p.position.set(x, 0, z); p.rotation.y = r; quieta(p); g.add(p); }
  const aco = new THREE.MeshStandardMaterial({ color: "#4b5068", roughness: 0.5, metalness: 0.4 }), barra = (a: V3, b: V3, r: number) => { const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, d.length(), 10), aco); m.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); m.layers.set(NOINK); g.add(m); };
  const TY = 4.15, TZ = -1.9; for (const dy of [0, 0.3]) barra([-5, TY + dy, TZ], [5, TY + dy, TZ], 0.035); for (let k = 0; k < 24; k++) barra([-4.8 + k * 0.4, TY + (k % 2 ? 0.3 : 0), TZ], [-4.4 + k * 0.4, TY + (k % 2 ? 0 : 0.3), TZ], 0.018);
  const feixes: THREE.ShaderMaterial[] = [];
  [-3.4, -2.3, 2.3, 3.4].forEach((x, i) => { const p = peca(kit, "refletor_palco"); p.position.set(x, TY - 0.6, TZ); p.rotation.z = -x * 0.09; quieta(p); g.add(p); const v = volumeDeLuz(4.2, 0.85, { cor: i % 2 ? "#ffd59a" : "#b9c4ff", forca: 0.5 }); v.position.set(x + x * 0.09 * 2.0 * -1, TY - 0.6 - 2.05, TZ); v.rotation.z = -x * 0.09; g.add(v); feixes.push(v.material as THREE.ShaderMaterial); });
  // o refletor de quem apresenta
  const foco = volumeDeLuz(4.6, 1.0, { cor: "#fff0cf", forca: 0.55 }); foco.position.set(L[0], 2.3, L[2]); g.add(foco); const mf = foco.material as THREE.ShaderMaterial;
  const roda = tex(256, 256, (c) => { const r = c.createRadialGradient(128, 128, 10, 128, 128, 128); r.addColorStop(0, "rgba(255,240,205,0.85)"); r.addColorStop(0.72, "rgba(255,228,170,0.5)"); r.addColorStop(0.86, "rgba(255,220,150,0.12)"); r.addColorStop(1, "rgba(255,220,150,0)"); c.fillStyle = r; c.fillRect(0, 0, 256, 256); });
  const chaoLuz = new THREE.MeshBasicMaterial({ map: roda, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, opacity: 0.4 }); plano(2.1, 2.1, chaoLuz, [L[0], 0.012, L[2]], [-Math.PI / 2, 0, 0]);
  const pls: [THREE.PointLight, number][] = [], pl = (cor: string, i: number, d: number, p: V3) => { const l = new THREE.PointLight(cor, i, d, 1.4); l.position.set(...p); g.add(l); pls.push([l, i]); };
  pl("#ffb35c", 7, 5, [0, 1.7, -3.3]); pl("#ffcf94", 6, 4.6, [-3.0, 2.8, -1.2]); pl("#ffcf94", 6, 4.6, [3.0, 2.8, -1.2]);
  // a poltrona
  const poltrona = peca(kit, "poltrona_investidor"); poltrona.position.set(...PO.p); poltrona.rotation.y = PO.r; g.add(poltrona);
  // o placar: pendurado em dois cabos, com lâmpadas em volta; gira no próprio eixo
  const PW = 2.3, PH = 1.16, placar = new THREE.Group(), giro = new THREE.Group(); placar.position.set(0, 2.68, -2.0); g.add(placar); placar.add(giro);
  const caixa = new THREE.Mesh(new RoundedBoxGeometry(PW + 0.22, PH + 0.22, 0.14, 4, 0.05), new THREE.MeshStandardMaterial({ color: "#1b1d3c", roughness: 0.5 })); giro.add(caixa);
  const cv = document.createElement("canvas"); cv.width = 1380; cv.height = 696; const cx = cv.getContext("2d")!, tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 16;
  const led = new THREE.MeshBasicMaterial({ map: tx, toneMapped: false, fog: false }); for (const s of [0, 1]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(PW, PH), led); m.position.z = s ? -0.073 : 0.073; m.rotation.x = s ? Math.PI : 0; m.layers.set(NOINK); giro.add(m); }
  const lamp = new THREE.MeshStandardMaterial({ color: "#ffd890", emissive: new THREE.Color("#ffc05a"), emissiveIntensity: 1.6 }), lamp2 = lamp.clone(), gl = new THREE.SphereGeometry(0.026, 14, 10);
  const pt: [number, number][] = []; for (let k = 0; k < 14; k++) for (const s of [-1, 1]) pt.push([-PW / 2 + (PW * k) / 13, s * (PH / 2 + 0.055)]); for (let k = 1; k < 7; k++) for (const s of [-1, 1]) pt.push([s * (PW / 2 + 0.055), -PH / 2 + (PH * k) / 7]);
  pt.forEach(([x, y], i) => { for (const z of [0.075, -0.075]) { const m = new THREE.Mesh(gl, i % 2 ? lamp : lamp2); m.position.set(x, y, z); m.layers.set(NOINK); giro.add(m); } });
  for (const s of [-1, 1]) { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 3, 8), aco); m.position.set(s * (PW / 2 + 0.16), 1.5, 0); m.layers.set(NOINK); placar.add(m); const e = new THREE.Mesh(new THREE.SphereGeometry(0.045, 14, 10), aco); e.position.set(s * (PW / 2 + 0.16), 0, 0); e.layers.set(NOINK); placar.add(e); }
  let chave = "";
  cx.fillStyle = "#0e1026"; cx.fillRect(0, 0, 1380, 696);
  const mostrar = (k: string, d: DesenhoPlacar) => { if (k === chave) return; chave = k; cx.fillStyle = "#0e1026"; cx.fillRect(0, 0, 1380, 696); d(cx, 1380, 696); cx.fillStyle = "rgba(8,9,24,0.2)"; for (let y = 0; y < 696; y += 6) cx.fillRect(0, y, 1380, 1.6); for (let x = 0; x < 1380; x += 6) cx.fillRect(x, 0, 1.6, 696); tx.needsUpdate = true; };
  const poeira = new PoeiraNoAr([[L[0], 0, L[2] - 0.6], [1.9, 0, -1.2]], { porCentro: 16, raio: 0.9, altura: 2.6, cor: "#ffe9c4" }); g.add(poeira.grupo);
  return { grupo: g, poltrona, cameras: cams, placar: { mostrar, mexer: (desce: number, gira: number, torto = 0) => { placar.position.y = 2.68 - desce; giro.rotation.set(gira, 0, torto); }, ver: (v: boolean) => { placar.visible = v; } },
    posar: (f: number, q: { acende?: number; torcida?: number } = {}) => {
      poeira.posar(f); const a = q.acende ?? 1; mf.uniforms.forca.value = 0.55 * a; chaoLuz.opacity = 0.4 * a; feixes.forEach((m, i) => { m.uniforms.forca.value = 0.5 + 0.1 * Math.sin(f * 0.04 + i); });
      lamp.emissiveIntensity = 1.2 + 0.7 * Math.sin(f * 0.22); lamp2.emissiveIntensity = 1.2 - 0.7 * Math.sin(f * 0.22);
      gente.forEach((p) => { p.o.position.y = p.y + 0.012 * Math.sin(f * 0.08 + p.fase) + 0.16 * (q.torcida ?? 0) * Math.abs(Math.sin(f * 0.26 + p.fase)); p.o.rotation.z = 0.03 * Math.sin(f * 0.05 + p.fase * 2); });
    } };
};

/** o que vai no placar: linhas de texto, de cima para baixo: [texto, cor, tamanho (fração da altura)]. `placar.mostrar("a", linhasDoPlacar([["2 VENDAS", "#f3b7b0", 0.17], ["R$ 90", "#5dff80", 0.42]]))` */
export const linhasDoPlacar = (linhas: [string, string, number][]): DesenhoPlacar => (c, W, H) => {
  const tot = linhas.reduce((a, l) => a + l[2], 0), vao = (0.9 - tot) / (linhas.length + 1); let y = 0.05 + vao;
  for (const [t, cor, h] of linhas) { linhasEm(c, [t], W / 2, (y + h / 2) * H, W * 0.92, h * H, cor); y += h + vao; }
};
/** o Claude sentado: as quatro pernas para a frente, na beira do assento. Chame em todo quadro, depois do animarClaudeFala, com ele 0,25 m abaixo do assento */
export const sentarClaude = (claude: THREE.Object3D, f: number) => { for (let i = 0; i < 4; i++) { const p = no(claude, `claude_perna${i}`); p.position.set(p.position.x, 0.315, 0.29); p.rotation.x = -1.5 + 0.05 * Math.sin(f * 0.1 + i); } };

/**
 * Um guarda-chuva que abre e fecha de verdade: `abrir(k)`, de 0 (fechado) a 1 (aberto; até 1,1 no estouro). O pivô é a mão, no cabo; o
 * bico fica a 0,82 m. `aperta` limita o quanto ele fecha (0,3: para na cabeça de alguém). `pintar(chave, desenho)` escreve no pano, num
 * quadrado de 1024 px com o bico no meio.
 */
export const guardaChuva = (cores: [string, string], cabo = "#5a3422", raio = 0.64) => {
  const g = new THREE.Group(), G = 8, S = 10, N = 12, nv = (G * S + 1) * (N + 1), pos = new Float32Array(nv * 3), uv = new Float32Array(nv * 2), idx: number[] = [], TOPO = 0.82;
  const cv = document.createElement("canvas"); cv.width = cv.height = 1024; const c = cv.getContext("2d")!, t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16;
  let chave = ""; const pintar = (k: string, d?: DesenhoPlacar) => { if (k === chave) return; chave = k; for (let i = 0; i < G; i++) { c.fillStyle = cores[i % 2]; c.beginPath(); c.moveTo(512, 512); c.arc(512, 512, 740, (i / G) * Math.PI * 2, ((i + 1) / G) * Math.PI * 2 + 0.01); c.fill(); } c.strokeStyle = "rgba(30,20,20,0.25)"; c.lineWidth = 4; for (let i = 0; i < G; i++) { const a = (i / G) * Math.PI * 2; c.beginPath(); c.moveTo(512, 512); c.lineTo(512 + 740 * Math.cos(a), 512 + 740 * Math.sin(a)); c.stroke(); } d?.(c, 1024, 1024); t.needsUpdate = true; };
  pintar("liso");
  for (let i = 0; i <= G * S; i++) for (let j = 0; j <= N; j++) { const a = (i / (G * S)) * Math.PI * 2, s = j / N, k = i * (N + 1) + j; uv[k * 2] = 0.5 + 0.49 * s * Math.cos(a); uv[k * 2 + 1] = 0.5 - 0.49 * s * Math.sin(a); if (i < G * S && j < N) { const b = k + N + 1; idx.push(k, b, k + 1, b, b + 1, k + 1); } }
  const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(pos, 3)); geo.setAttribute("uv", new THREE.BufferAttribute(uv, 2)); geo.setIndex(idx);
  const pano = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: t, roughness: 0.7, side: THREE.DoubleSide })); pano.castShadow = pano.receiveShadow = true; pano.frustumCulled = false; g.add(pano);
  const mc = new THREE.MeshStandardMaterial({ color: "#b9bec8", roughness: 0.3, metalness: 0.6 }), mm = new THREE.MeshPhysicalMaterial({ color: cabo, roughness: 0.5, clearcoat: 0.5 });
  const haste = new THREE.Mesh(new THREE.CylinderGeometry(0.0115, 0.0115, TOPO - 0.02, 14), mc); haste.position.y = TOPO / 2 + 0.03; haste.castShadow = true; g.add(haste);
  const bico = new THREE.Mesh(new THREE.ConeGeometry(0.02, 0.085, 16), mm); bico.position.y = TOPO + 0.04; g.add(bico);
  const j = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[0, 0.09, 0], [0, -0.08, 0], [0, -0.13, 0], [0.02, -0.175, 0], [0.065, -0.19, 0], [0.105, -0.165, 0], [0.112, -0.125, 0]].map((p) => new THREE.Vector3(...(p as V3)))), 40, 0.021, 14), mm); j.castShadow = true; g.add(j);
  const varas: THREE.Mesh[] = []; for (let i = 0; i < G; i++) { const v = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 1, 8), mc); g.add(v); varas.push(v); } // as varetas de baixo, do anel ao meio do pano
  let ultimo = -9;
  const abrir = (k0: number, aperta = 0) => {
    if (k0 === ultimo) return; ultimo = k0; const k = k0, L = raio;
    for (let i = 0; i <= G * S; i++) { const a = (i / (G * S)) * Math.PI * 2, u = (i % S) / S, meio = 4 * u * (1 - u), dobra = 1 - meio * lerp(0.62, 0.07, clamp01(k)); let r = 0.012, y = TOPO;
      for (let q = 0; q <= N; q++) { const s = q / N, m = i * (N + 1) + q, rr = Math.max(r * dobra, aperta * smooth(s * 1.9)), sobe = meio * 0.05 * s * clamp01(k); pos[m * 3] = Math.cos(a) * rr; pos[m * 3 + 1] = y + sobe; pos[m * 3 + 2] = Math.sin(a) * rr; const th = lerp(0.07 + 0.05 * s, 1.5 - 0.82 * s * s, k); r += (L / N) * Math.sin(th); y -= (L / N) * Math.cos(th); } }
    geo.attributes.position.needsUpdate = true; geo.computeVertexNormals();
    // a emenda da volta: a primeira e a última coluna com a mesma normal
    const nn = geo.attributes.normal as THREE.BufferAttribute; for (let q = 0; q <= N; q++) { const a = q, b = G * S * (N + 1) + q, x = nn.getX(a) + nn.getX(b), y = nn.getY(a) + nn.getY(b), z = nn.getZ(a) + nn.getZ(b), l = Math.hypot(x, y, z) || 1; nn.setXYZ(a, x / l, y / l, z / l); nn.setXYZ(b, x / l, y / l, z / l); }
    const an = lerp(0.1, 0.5, clamp01(k)), q = Math.round(N * 0.55); varas.forEach((v, i) => { const m = (i * S) * (N + 1) + q, p = new THREE.Vector3(pos[m * 3] * 0.985, pos[m * 3 + 1] - 0.006, pos[m * 3 + 2] * 0.985), b = new THREE.Vector3(0, TOPO - lerp(0.62, 0.32, clamp01(k)), 0), d = p.clone().sub(b), l = d.length(); v.visible = k > 0.15 && !aperta; v.position.copy(b).addScaledVector(d, 0.5); v.scale.set(1, l, 1); v.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); }); void an;
  };
  abrir(0);
  return { grupo: g, abrir, pintar };
};

/**
 * A conta de uma venda, em fatias: o preço sai de dentro da `marmita_fit` como uma torre, cada custo pula para o lado e o que sobra fica nela.
 *  - `preco`: o que vai na etiqueta; `custos`: [nome, valor, cor], na ordem em que a fala diz (até uns cinco); `aviso`: o escrito na mesa ("estimativa").
 * posar(f, { sobe, pula, mostra }): os quadros em que a torre sobe, em que cada custo pula (10 ou mais entre um e outro, senão se cruzam no ar) e em
 * que o "?" da sobra vira o valor. Cada um pousa 11 quadros depois do `pula`: ponha ali a `batida`. O tampo fica a 0,4 m.
 */
export const contaEmFatias = (kit: Kit, preco: number, custos: [string, number, string][], o: { aviso?: string; sobra?: string } = {}) => {
  const g = new THREE.Group(), L = 0.42, P = 0.25, PX = -0.29, CX = 0.24, Y0 = 0.4, PY = Y0 + 0.115, din = (v: number) => (v < 0 ? "−" : "") + Math.abs(v).toFixed(2).replace(".", ",");
  const mesa = new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.6, Y0, 64), new THREE.MeshPhysicalMaterial({ color: "#2a2d5e", roughness: 0.4, clearcoat: 0.4 })); mesa.position.y = Y0 / 2; mesa.castShadow = mesa.receiveShadow = true; g.add(mesa);
  const anel = new THREE.Mesh(new THREE.TorusGeometry(0.655, 0.014, 12, 90), new THREE.MeshStandardMaterial({ color: "#ffbe63", emissive: new THREE.Color("#ffa63d"), emissiveIntensity: 1.1 })); anel.rotation.x = Math.PI / 2; anel.position.y = Y0 - 0.005; anel.layers.set(NOINK); g.add(anel);
  if (o.aviso) { const av = o.aviso, f = new THREE.Mesh(new THREE.CylinderGeometry(0.6545, 0.6395, 0.1, 40, 1, true, -0.36, 0.72), new THREE.MeshBasicMaterial({ map: tex(900, 200, (c) => linhasEm(c, [av], 450, 100, 810, 124, "#cfd3f5")), transparent: true, depthWrite: false })); f.position.y = 0.25; f.layers.set(NOINK); g.add(f); }
  const pote = peca(kit, "marmita_fit", { escala: 1.12 }); pote.position.set(PX, Y0, 0); no(pote, "marmita_fit_comida").visible = false; no(pote, "marmita_fit_tampa").rotation.x = -1.9; escrever(pote, "marmita_fit_face", texto(`R$ ${din(preco).replace(",00", "")}`, { cor: "#c9362c", linhas: 1 })); g.add(pote);
  const resto = Math.round((preco - custos.reduce((a, c) => a + c[1], 0)) * 100) / 100, lista: [string, number, string][] = [...custos, [o.sobra ?? "SOBRA", resto, resto < 0 ? "#b3302a" : "#3f8f4a"]], n = custos.length, alt = lista.map(([, v], i) => (i === n ? Math.max(0.2, (v / preco) * 0.64) : Math.max(0.075, (v / preco) * 0.64)));
  const pilha = custos.map((_, i) => alt.slice(0, i).reduce((a, b) => a + b, 0)), torre = lista.map((_, i) => alt.slice(i + 1).reduce((a, b) => a + b, 0));
  const fatias = lista.map(([nome, v, cor], i) => {
    const a = alt[i], x = new THREE.Group(), b = caixaR(L, a, P, new THREE.MeshPhysicalMaterial({ color: cor, roughness: 0.5, clearcoat: 0.4 }), 0.016), cv = document.createElement("canvas"); b.position.y = a / 2; x.add(b); cv.width = 1260; cv.height = Math.round((1260 * a) / L);
    const c = cv.getContext("2d")!, t = new THREE.CanvasTexture(cv), H = cv.height; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; let chave = "";
    const mostra = (s: string) => { if (s === chave) return; chave = s; c.clearRect(0, 0, 1260, H); if (a > 0.15) { linhasEm(c, [nome], 630, H * 0.28, 1060, H * 0.25, "#fff6e4"); linhasEm(c, [s], 630, H * 0.66, 1060, H * 0.46, "#fff08a"); } else { linhasEm(c, [nome], 440, H * 0.53, 740, H * 0.6, "#fff6e4"); linhasEm(c, [s], 1015, H * 0.53, 350, H * 0.62, "#ffe58a"); } t.needsUpdate = true; };
    mostra(i === n ? "?" : a > 0.15 ? `R$ ${din(v)}` : din(v)); const f = new THREE.Mesh(new THREE.PlaneGeometry(L, a), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, color: "#f0f0f0" })); f.position.set(0, a / 2, P / 2 + 0.002); f.layers.set(NOINK); x.add(f); g.add(x); return { x, mostra };
  });
  return { grupo: g, sobra: fatias[n].x, resto, posar: (f: number, q: { sobe: number; pula: number[]; mostra: number }) => fatias.forEach(({ x, mostra }, i) => {
    const vez = 1 + (n - i) * 2.2, up = f - q.sobe, s = spring(up, vez, 9, 0.22), z = 0.008 * (n - i) * (1 - clamp01((up - 14) / 5)); let p: V3 = [PX, lerp(PY, PY + torre[i], clamp01(s)), z], e: [number, number] = [1, 1]; x.rotation.z = 0; x.visible = up >= vez;
    if (i < n) { const u = clamp01((f - q.pula[i]) / 11), k = 1 - (1 - u) ** 1.25; if (u > 0) { const y1 = Y0 + pilha[i]; p = [lerp(PX, CX, k), lerp(p[1], y1, k) + 4 * (0.16 + 0.05 * (n - 1 - i)) * k * (1 - k), 0]; x.rotation.z = -0.35 * Math.sin(u * Math.PI); if (u >= 1) e = achata(f, q.pula[i] + 11, 0.2, 9); } else if (f > q.pula[i] - 4) { const a = (f - q.pula[i] + 4) / 4; e = [1 + 0.03 * a, 1 - 0.07 * a]; } }
    else { mostra(f < q.mostra ? "?" : `R$ ${din(resto)}`); if (f >= q.mostra) { const b = Math.exp(-(f - q.mostra) / 7) * Math.sin((f - q.mostra) * 0.55); e = [1 + 0.05 * b, 1 + 0.14 * b]; } }
    x.position.set(...p); x.scale.set(e[0], e[1], e[0]);
  }) };
};

/**
 * A moto de entrega com o piloto, de frente para +x. `andar(f, x, z)`: põe no lugar, gira as rodas e balança o piloto; `freia` (rad) levanta a traseira;
 * `tampa(k)`: abre o baú (0 a 1); `letreiro(linha, valor)` e `cor(hex)`: o lado do baú; `vaga(i)`: no mundo, o lugar da i-ésima marmita pequena lá dentro (cabem 12).
 */
export const motoEntrega = (kit: Kit, escala = 0.6) => {
  const g = peca(kit, "moto_entrega", { escala }), rF = no(g, "moto_rodaF"), rT = no(g, "moto_rodaT"), pil = no(g, "moto_piloto"), cab = no(g, "moto_cabeca"), tp = no(g, "moto_bau_tampa"), pinta = materiais(g, "moto_bau");
  const lado = (a: string, b: string): DesenhoPlacar => (c, W, H) => { linhasEm(c, [a], W / 2, H * 0.27, W * 0.92, H * 0.28, "#4a2c08"); linhasEm(c, [b], W / 2, H * 0.68, W * 0.92, H * 0.52, "#b3261c"); }, esc = escrever(g, "moto_bau_face", lado("ENTREGA", ""));
  return { grupo: g, andar: (f: number, x: number, z: number, freia = 0, olha = 0) => { g.position.set(x, 0.006 * Math.abs(Math.sin(x * 9)), z); g.rotation.set(0, 0, -freia); rF.rotation.z = rT.rotation.z = -x / (0.272 * escala); pil.position.y = 0.88 + 0.006 * Math.sin(f * 0.7); cab.rotation.set(0, olha, 0.03 * Math.sin(f * 0.3)); },
    tampa: (k: number) => { tp.rotation.x = -1.95 * k; }, letreiro: (a: string, b: string) => esc.redesenhar(`${a}|${b}`, lado(a, b)), cor: (h: string) => pinta.forEach((m) => m.color.set(h)),
    vaga: (i: number): V3 => { g.updateMatrixWorld(true); const v = g.localToWorld(new THREE.Vector3(-0.7 + ((i % 2) - 0.5) * 0.263, 0.935 + Math.floor(i / 4) * 0.126, (Math.floor((i % 4) / 2) - 0.5) * 0.225)); return [v.x, v.y, v.z]; } };
};

/** uma folha que dobra no meio, em pé, com o pivô no meio dela (0,27 x 0,36 m): `titulo` em uma ou duas linhas; dobrar(k): 0 aberta, 1 dobrada (a metade de cima desce pela frente) */
export const folhaQueDobra = (titulo: string[]) => {
  const g = new THREE.Group(), W = 0.27, H = 0.36, papel = fosco("#efe9da"), t = tex(810, 1080, (c) => { c.fillStyle = "#f3eddf"; c.fillRect(0, 0, 810, 1080); linhasEm(c, titulo, 405, 200, 690, 124, "#c9362c"); c.fillStyle = "#a59c88"; [0.8, 0.74, 0.8, 0.5].forEach((l, i) => { c.beginPath(); c.roundRect(81, 410 + i * 81, 810 * l, 26, 10); c.fill(); }); c.strokeStyle = "#23305c"; c.lineWidth = 9; c.lineCap = "round"; c.beginPath(); c.moveTo(340, 929); c.bezierCurveTo(405, 778, 421, 1058, 486, 896); c.bezierCurveTo(535, 821, 567, 1026, 697, 886); c.stroke(); });
  const metade = (alto: boolean) => { const p = new THREE.Group(), geo = new THREE.PlaneGeometry(W, H / 2), u = geo.attributes.uv as THREE.BufferAttribute; for (let i = 0; i < 4; i++) u.setY(i, u.getY(i) * 0.5 + (alto ? 0.5 : 0)); const q = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: t, roughness: 0.9 })); q.position.z = 0.0032; q.layers.set(NOINK); q.receiveShadow = true; p.add(caixaR(W, H / 2, 0.005, papel, 0), q); return p; };
  const baixo = metade(false), dob = new THREE.Group(), cima = metade(true); baixo.position.y = -H / 4; cima.position.y = H / 4; dob.add(cima); g.add(baixo, dob);
  return { grupo: g, dobrar: (k: number) => { dob.rotation.x = Math.PI * 0.985 * k; dob.position.z = 0.006 * k; } };
};

// ---------------- a sala do gato, à noite (2026-12-27) ----------------
const verniz = (cor: string, o: Partial<THREE.MeshPhysicalMaterialParameters> = {}) => new THREE.MeshPhysicalMaterial({ color: cor, roughness: 0.75, ...o });
/** bloco de quinas redondas, com a base em y = 0 */
export const blocoRedondo = (w: number, h: number, d: number, cor: string | THREE.Material, r = 0.03) => { const m = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, Math.min(r, w / 2.1, h / 2.1, d / 2.1)).translate(0, h / 2, 0), typeof cor === "string" ? verniz(cor) : cor); m.castShadow = m.receiveShadow = true; return m; };
export type CartaoDesenhado = THREE.Group & { redesenhar: (chave: string, d: (c: CanvasRenderingContext2D, W: number, H: number) => void) => void };
/** cartão com o desenho na própria face da frente. Pivô na base (`centro`: no meio). `redesenhar(chave, d)` troca o desenho */
export const cartaoDesenhado = (w: number, h: number, e: number, cor: string, d: (c: CanvasRenderingContext2D, W: number, H: number) => void, o: { px?: number; centro?: boolean; brilho?: number; r?: number } = {}): CartaoDesenhado => {
  const g = new THREE.Group() as CartaoDesenhado, px = Math.min(o.px ?? 1000, 1800 / Math.max(w, h)), c = document.createElement("canvas"); c.width = Math.round(w * px); c.height = Math.round(h * px);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; const lado = verniz(cor), k = o.brilho ?? 0.22, fr = new THREE.MeshStandardMaterial({ map: t, roughness: 0.75, emissive: new THREE.Color(k, k, k), emissiveMap: t });
  const m = new THREE.Mesh(new RoundedBoxGeometry(w, h, e, 3, Math.min(o.r ?? 0.02, e / 2.1)), [lado, lado, lado, lado, fr, lado]); m.position.y = o.centro ? 0 : h / 2; m.castShadow = m.receiveShadow = true; g.add(m);
  let ch = ""; g.redesenhar = (q, dd) => { if (q === ch) return; ch = q; const x = c.getContext("2d")!; x.clearRect(0, 0, c.width, c.height); dd(x, c.width, c.height); t.needsUpdate = true; }; g.redesenhar("ini", d); return g;
};
/**
 * O apartamento de um gato, à noite: parede petróleo com lambri, a janela com a cidade, o sofá, o arranhador, a estante de livros, o abajur aceso e a mesa no
 * centro (2,6 x 1,2 m, tampo a 0,72 m, borda esquerda em x -1,3). `cama: true`: à esquerda, em x -5,4, a cama com os pés de quem dorme para fora da coberta.
 * `quadros`: as cores dos dois pôsteres. Use com LOOKS.salaDoGato e `aoRaio: 0.6`. Devolve { grupo, posar(f), pes, mesa }: `pes` são os dois pés, para mexer.
 */
export const salaDoGato = (kit: Kit, o: { cama?: boolean; quadros?: [string, string]; gato?: CoresGato } = {}) => {
  const Z0 = -2.7, T = 0.72, BX = -5.4, SX = 5.4, pares = o.quadros ?? ["#f0c25a", "#c4693f"];
  const g = new THREE.Group(), L = 16, F = 9, A = 3.6, zc = Z0 + F / 2; const piso = pisoMadeira(L, F, "#8a5a3c"); piso.position.set(0, 0, zc); g.add(piso);
  for (const [p, ry, w] of [[[0, 0, Z0], 0, L], [[-L / 2, 0, zc], Math.PI / 2, F], [[L / 2, 0, zc], -Math.PI / 2, F]] as [V3, number, number][]) for (const [y, h, cor, dz] of [[0.55, 1.1, "#1f454c", 0], [2.35, 2.5, "#2f6a70", 0], [1.1, 0.07, "#c99a5a", 0.004]] as [number, number, string, number][]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), verniz(cor, { roughness: 0.92 })); m.position.set(p[0], y, p[2]); m.rotation.y = ry; m.translateZ(dz); m.receiveShadow = true; m.layers.set(NOINK); g.add(m); }
  const teto = new THREE.Mesh(new THREE.PlaneGeometry(L, F), verniz("#1d3a40")); teto.rotation.x = Math.PI / 2; teto.position.set(0, A, zc); teto.layers.set(NOINK); g.add(teto);
  const por = (n: string, p: V3, ry = 0, e = 1) => { const o = peca(kit, n, { escala: e }); o.position.set(...p); o.rotation.y = ry; g.add(o); return o; };
  for (const x of [1.15, -4.1]) { por("janela", [x, 1.25, Z0 + 0.08], 0, 1.2); const v = paisagem(1.7, 1.7, "noite", x > 0 ? 5 : 8); v.position.set(x, 2.13, Z0 + 0.012); g.add(v); const l = new THREE.PointLight("#7fa6ff", 3, 4.5, 1.6); l.position.set(x, 2, Z0 + 0.5); g.add(l); }
  por("sofa_natal", [-1.25, 0, Z0 + 0.75]); por("estante_livros", [3.0, 0, Z0 + 0.3]); por("vaso_planta", [2.05, 0, Z0 + 0.5], 0, 1.35); por("vaso_planta", [-7.2, 0, Z0 + 0.6], 0, 1.5);
  // o arranhador: três plataformas, a corda e a casinha
  const ar = new THREE.Group(), corda = verniz("#d2b184", { roughness: 0.95 }), pel = verniz("#c4693f", { roughness: 0.95 }); for (const [x, h] of [[-0.24, 1.5], [0.26, 0.95]]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, h, 24), corda); c.position.set(x, h / 2, 0); c.castShadow = true; ar.add(c); } for (const [x, y, w] of [[0, 0, 0.95], [0.26, 0.95, 0.5], [-0.24, 1.5, 0.55]]) { const b = blocoRedondo(w, 0.1, w * 0.85, pel, 0.045); b.position.set(x, y, 0); ar.add(b); } ar.position.set(-3.05, 0, Z0 + 0.6); g.add(ar);
  const q = cartaz(0.62, 0.78, (c, W, H) => { c.fillStyle = pares[0]; c.fillRect(0, 0, W, H); caraDeGato(c, W / 2, H * 0.55, W * 0.3, { olho: "deboche", cores: o.gato }); }, "#3a2a20"); q.position.set(2.45, 2.5, Z0 + 0.04); g.add(q);
  const q2 = cartaz(0.5, 0.62, (c, W, H) => { c.fillStyle = pares[1]; c.fillRect(0, 0, W, H); caraDeGato(c, W / 2, H * 0.55, W * 0.3, { olho: "dorme", cores: o.gato }); }, "#3a2a20"); q2.position.set(SX - 0.72, 2.5, Z0 + 0.04); g.add(q2);
  // o abajur de pé, com luz de verdade
  for (const [x, z] of [[-2.35, Z0 + 0.45], [-6.6, Z0 + 0.5], [7.0, Z0 + 0.5]]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 1.6, 12), verniz("#c99a5a", { metalness: 0.5, roughness: 0.4 })); p.position.set(x, 0.8, z); g.add(p); const b = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.19, 0.04, 28), p.material); b.position.set(x, 0.02, z); g.add(b); const c = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.27, 0.34, 36, 1, true), new THREE.MeshStandardMaterial({ color: "#ffcf8a", emissive: new THREE.Color("#ffb45e"), emissiveIntensity: 0.95, side: THREE.DoubleSide })); c.position.set(x, 1.72, z); g.add(c); const l = new THREE.PointLight("#ffb870", 6, 6, 1.5); l.position.set(x, 1.65, z + 0.25); g.add(l); }
  const l2 = new THREE.PointLight("#ffc890", 4, 7, 1.5); l2.position.set(0.3, 2.9, -1); g.add(l2); const l3 = new THREE.PointLight("#ffc890", 5, 7, 1.5); l3.position.set(SX, 3.0, 0); g.add(l3); if (o.cama) { const l4 = new THREE.PointLight("#ffb870", 3, 6, 1.5); l4.position.set(BX + 0.5, 2.6, -0.6); g.add(l4); }
  const tap = new THREE.Mesh(new THREE.CircleGeometry(2.1, 64), verniz("#7a3b3f", { roughness: 1 })); tap.rotation.x = -Math.PI / 2; tap.position.set(0, 0.006, 0.4); tap.receiveShadow = true; tap.layers.set(NOINK); g.add(tap); const tap2 = new THREE.Mesh(new THREE.RingGeometry(1.75, 1.88, 64), verniz("#e0b070", { roughness: 1 })); tap2.rotation.x = -Math.PI / 2; tap2.position.set(0, 0.01, 0.4); tap2.layers.set(NOINK); tap2.receiveShadow = true; g.add(tap2);
  // a mesa
  const mesa = new THREE.Group(), mad = "#b9763f"; const tp = blocoRedondo(2.6, 0.11, 1.2, mad, 0.045); tp.position.y = T - 0.11; mesa.add(tp); for (const x of [-1.12, 1.12]) for (const z of [-0.42, 0.42]) { const p = blocoRedondo(0.13, T - 0.1, 0.13, "#8a5230", 0.03); p.position.set(x, 0, z); mesa.add(p); } g.add(mesa);
  const pes: THREE.Group[] = [];
  if (o.cama) {
  // a cama, com o pé de quem dorme para fora da coberta
  const cama = new THREE.Group(); cama.position.set(BX, 0, -0.95); const est = blocoRedondo(1.75, 0.34, 2.5, "#8a5230", 0.05), col = blocoRedondo(1.66, 0.24, 2.44, "#ece3d4", 0.1), cab = blocoRedondo(1.85, 1.25, 0.14, "#7a4529", 0.06), tra = blocoRedondo(0.95, 0.2, 0.5, "#f2ebdf", 0.095); col.position.y = 0.3; cab.position.z = -1.3; tra.position.set(0, 0.52, -0.9); cama.add(est, col, cab, tra);
  const geo = new THREE.PlaneGeometry(1.82, 1.75, 90, 90); geo.rotateX(-Math.PI / 2); const gp = geo.getAttribute("position"); for (let i = 0; i < gp.count; i++) { const x = gp.getX(i), z = gp.getZ(i), b = (c: number, l: number) => Math.exp(-(((x - c) / l) ** 2)), bord = Math.max(0, Math.abs(x) - 0.8) / 0.11; gp.setY(i, 0.575 + 0.15 * Math.max(b(-0.2, 0.17), b(0.2, 0.17)) * (0.85 + 0.15 * Math.cos(z * 3)) + 0.008 * Math.sin(x * 13 + z * 7) - 0.2 * bord * bord); } geo.computeVertexNormals(); const cob = new THREE.Mesh(geo, verniz("#c4693f", { side: THREE.DoubleSide, roughness: 0.95, sheen: 0.4 })); cob.position.z = 0.22; cob.castShadow = cob.receiveShadow = true; cama.add(cob);
  const barra = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 41 }, (_, i) => { const x = -0.88 + i * 0.044, b = (c: number) => Math.exp(-(((x - c) / 0.17) ** 2)); return new THREE.Vector3(x, 0.565 + 0.15 * Math.max(b(-0.2), b(0.2)) - (Math.abs(x) > 0.8 ? 0.1 : 0), 1.095); })), 90, 0.045, 14), verniz("#e8c9a0", { roughness: 0.95 })); barra.castShadow = true; cama.add(barra);
  pes.push(...[-0.2, 0.2].map((x) => { const p = new THREE.Group(), m = verniz("#e0a27c", { roughness: 0.7, sheen: 0.3 }), b = (r: V3, q: V3) => { const o = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 20), m); o.scale.set(...r); o.position.set(...q); o.castShadow = true; p.add(o); }, sg = x < 0 ? 1 : -1; b([0.078, 0.085, 0.075], [0, 0.07, 0]); b([0.07, 0.15, 0.052], [0, 0.17, -0.005]); b([0.1, 0.075, 0.06], [0, 0.255, 0.004]); b([0.043, 0.05, 0.042], [sg * 0.062, 0.355, 0.01]); [[0.008, 0.36, 0.031], [-0.034, 0.348, 0.028], [-0.069, 0.328, 0.026], [-0.098, 0.3, 0.024]].forEach(([a, y, r]) => b([r, r * 1.2, r], [sg * a, y, 0.01])); const c = new THREE.Mesh(new THREE.CapsuleGeometry(0.066, 0.24, 8, 18), m); c.rotation.x = Math.PI / 2; c.position.set(0, 0.08, -0.14); p.add(c); p.position.set(x, 0.62, 1.2); cama.add(p); return p; })); g.add(cama);
  }
  const poeira = new PoeiraNoAr([[0.75, 0.4, -1.2], [-2, 0.4, -1.2]], { porCentro: 16, raio: 1.2, altura: 1.8 }); g.add(poeira.grupo);
  return { grupo: g, pes, mesa, posar: (f: number) => poeira.posar(f) };
};
const QUEDA_COPO = 11;
/**
 * Copo de vidro oco, com água: desliza pelos empurrões, tomba na borda esquerda da mesa, cai e estoura em cacos, gotas e poça. `emp`: [quadro, x] em ordem, e o
 * último passa da borda (-1,3 na salaDoGato): [[0, -1.0], [12, -1.15], [24, -1.33]]. `toque(f)`: onde a pata encosta. `tomba` e `bate`: os quadros do tombo e do
 * chão; ponha o som no `bate`. `mesa`: a altura do tampo.
 */
export class CopoQueQuebra {
  readonly grupo = new THREE.Group(); readonly tomba: number; readonly bate: number; private copo = new THREE.Group(); private agua: THREE.Mesh; private cacos: { m: THREE.Mesh; d: V3; g: V3 }[] = []; private gotas: { m: THREE.Mesh; d: V3 }[] = []; private poca: THREE.Mesh;
  /** `emp`: [quadro, x] em ordem; o último passa da borda (-1,3) */
  constructor(private emp: [number, number][], private z = 0.28, private mesa = 0.72) {
    this.tomba = emp[emp.length - 1][0]; this.bate = this.tomba + 6 + QUEDA_COPO;
    const v = new THREE.MeshPhysicalMaterial({ color: "#d8f1ff", roughness: 0.05, transparent: true, opacity: 0.36, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false });
    const perfil = [[0, 0], [0.082, 0], [0.088, 0.01], [0.112, 0.3], [0.1, 0.3], [0.078, 0.03], [0, 0.028]].map(([x, y]) => new THREE.Vector2(x, y)); const c = new THREE.Mesh(new THREE.LatheGeometry(perfil, 40), v); this.copo.add(c);
    this.agua = new THREE.Mesh(new THREE.CylinderGeometry(0.0935, 0.078, 0.18, 36), new THREE.MeshPhysicalMaterial({ color: "#5cc0ea", roughness: 0.1, transparent: true, opacity: 0.78, clearcoat: 1 })); this.agua.position.y = 0.122; this.agua.layers.set(NOINK); this.copo.add(this.agua);
    const aro = new THREE.Mesh(new THREE.TorusGeometry(0.106, 0.0065, 8, 44), new THREE.MeshBasicMaterial({ color: "#f4fbff" })); aro.rotation.x = Math.PI / 2; aro.position.y = 0.3; aro.layers.set(NOINK); this.copo.add(aro); this.grupo.add(this.copo);
    const R = rng(emp[0][0] + 31), mc = new THREE.MeshPhysicalMaterial({ color: "#bfe8fb", roughness: 0.08, transparent: true, opacity: 0.8, clearcoat: 1, side: THREE.DoubleSide, flatShading: true }), mg = new THREE.MeshPhysicalMaterial({ color: "#5cc0ea", roughness: 0.1, clearcoat: 1 });
    for (let i = 0; i < 18; i++) { const s = 0.05 + R() * 0.07, sh = new THREE.Shape([new THREE.Vector2(-s, -s * 0.5), new THREE.Vector2(s * (0.5 + R() * 0.5), -s * 0.6), new THREE.Vector2(s * (R() - 0.3), s)]); const m = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.01, bevelEnabled: false }), mc); const a = R() * Math.PI * 2, r = 0.25 + R() * 0.6; this.cacos.push({ m, d: [Math.cos(a) * r, 0.35 + R() * 0.75, Math.sin(a) * r * 0.8], g: [R() * 9, R() * 9, R() * 6] }); this.grupo.add(m); }
    for (let i = 0; i < 22; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.014 + R() * 0.022, 12, 8), mg); m.layers.set(NOINK); const a = R() * Math.PI * 2, r = 0.2 + R() * 0.7; this.gotas.push({ m, d: [Math.cos(a) * r, 0.5 + R() * 0.9, Math.sin(a) * r * 0.8] }); this.grupo.add(m); }
    const f = new THREE.Shape(); for (let i = 0; i <= 40; i++) { const a = (i / 40) * Math.PI * 2, r = 0.34 * (1 + 0.16 * Math.sin(a * 3 + 1) + 0.08 * Math.sin(a * 5)); if (i) f.lineTo(Math.cos(a) * r, Math.sin(a) * r * 0.75); else f.moveTo(Math.cos(a) * r, Math.sin(a) * r * 0.75); }
    this.poca = new THREE.Mesh(new THREE.ShapeGeometry(f, 24), new THREE.MeshPhysicalMaterial({ color: "#4f9fc4", roughness: 0.06, clearcoat: 1, transparent: true, opacity: 0.75, depthWrite: false })); this.poca.rotation.x = -Math.PI / 2; this.poca.layers.set(NOINK); this.grupo.add(this.poca);
  }
  x(f: number) { const e = this.emp; let x = e[0][1]; for (let i = 1; i < e.length; i++) { const [f1, x1] = e[i], d = i === e.length - 1 ? 5 : 6; if (f >= f1) x = x1; else if (f > f1 - d) x = lerp(e[i - 1][1], x1, easeOut((f - f1 + d) / d, 2)); else break; } return x; }
  /** o lado de dentro do copo, onde a pata encosta (mundo) */
  toque(f: number): V3 { return [this.x(Math.min(f, this.tomba)) + 0.155, this.mesa + 0.17, this.z + 0.02]; }
  posar(f: number) {
    const t = f - this.tomba, x = this.x(f), xf = this.emp[this.emp.length - 1][1]; this.copo.visible = f < this.bate; this.copo.rotation.set(0, 0, 0); this.copo.position.set(x, this.mesa, this.z);
    if (t >= 0) { const a = clamp01(t / 6), q = Math.max(0, t - 6) / QUEDA_COPO, ang = 0.75 * a * a + 1.35 * q; this.copo.rotation.z = ang; this.copo.position.set(xf - 0.05 * a - 0.24 * q, this.mesa - 0.02 * a - (this.mesa - 0.14) * q * q, this.z); }
    const b = f - this.bate, cx = xf - 0.36;
    this.cacos.forEach(({ m, d, g }) => { m.visible = b >= 0; const vida = (d[1] * 2) / 3.4 * 10, u = Math.min(b, vida) / 30 * 2.6; m.position.set(cx + d[0] * Math.min(1, 0.3 + b / vida) * 0.95, Math.max(0.025, 0.05 + d[1] * u * 1.6 - 2.45 * u * u), this.z + d[2] * Math.min(1, 0.3 + b / vida)); const w = Math.min(b, vida); if (b >= vida) m.rotation.set(-Math.PI / 2, 0, g[2]); else m.rotation.set(g[0] * w * 0.05, g[1] * w * 0.05, g[2]); });
    this.gotas.forEach(({ m, d }) => { const u = b / 30 * 2.4, y = 0.05 + d[1] * u * 1.8 - 2.6 * u * u; m.visible = b >= 0 && y > 0.01; m.position.set(cx + d[0] * u * 1.3, y, this.z + d[2] * u * 1.3); });
    this.poca.visible = b >= 0; this.poca.position.set(cx, 0.016, this.z); this.poca.scale.setScalar(0.25 + 0.95 * easeOut(b / 14)); 
  }
}
/** o punho que segura o carimbo, com a manga para a direita. Pivô: a base do carimbo. Desça até a folha no quadro da palavra e troque o desenho dela ali */
export const maoCarimbo = (o: { pele?: string; manga?: string; punho?: string; tinta?: string } = {}) => {
  const g = new THREE.Group(), pele = verniz(o.pele ?? "#d99a73", { roughness: 0.7, sheen: 0.3 }), mad = verniz("#7a4529", { roughness: 0.4, clearcoat: 0.5 }), cap = (r: number, l: number, p: V3, rot: V3, m = pele) => { const d = new THREE.Mesh(new THREE.CapsuleGeometry(r, l, 10, 20), m); d.position.set(...p); d.rotation.set(...rot); d.castShadow = true; g.add(d); return d; };
  const base = blocoRedondo(0.24, 0.07, 0.24, o.tinta ?? "#2f9a62", 0.03); g.add(base); const col = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.05, 0.1, 24), mad); col.position.y = 0.115; g.add(col); const pun = new THREE.Mesh(new THREE.CapsuleGeometry(0.043, 0.3, 10, 24), mad); pun.position.y = 0.32; pun.castShadow = true; g.add(pun);
  // a palma atrás do cabo, os quatro dedos que dão a volta (com unha) e o polegar por cima
  const palma = blocoRedondo(0.15, 0.33, 0.2, pele, 0.07); palma.position.set(0.1, 0.165, -0.035); g.add(palma); const unha = verniz("#f3c6ab", { roughness: 0.4, clearcoat: 0.6 });
  for (let i = 0; i < 4; i++) { const y = 0.2 + i * 0.074, l = [0.1, 0.125, 0.13, 0.12][i]; const junta = new THREE.Mesh(new THREE.SphereGeometry(0.045, 20, 14), pele); junta.position.set(0.09, y, 0.066); junta.castShadow = true; g.add(junta); cap(0.037, l, [0.09 - l / 2, y, 0.079], [0, 0, Math.PI / 2]); const u = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 10), unha); u.scale.set(0.02, 0.018, 0.01); u.position.set(0.085 - l, y, 0.112); u.layers.set(NOINK); g.add(u); }
  cap(0.043, 0.1, [0.035, 0.52, 0.02], [0.15, 0, 1.25]);
  const punho = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.09, 0.2, 28), pele); punho.position.set(0.2, 0.36, -0.07); punho.rotation.z = -1.25; g.add(punho);
  const br = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.15, 1.3, 32), verniz(o.manga ?? "#3a4254", { roughness: 0.95, sheen: 0.4 })); br.position.set(0.93, 0.6, -0.1); br.rotation.z = -1.25; br.castShadow = true; g.add(br); const man = new THREE.Mesh(new THREE.TorusGeometry(0.115, 0.026, 12, 36), verniz(o.punho ?? "#e6dccb", { roughness: 0.9 })); man.position.set(0.315, 0.395, -0.1); man.rotation.set(0, Math.PI / 2, 0); man.rotation.z = 0.32; g.add(man);
  g.scale.setScalar(1.1); return g;
};
/** caixa de papelão oca: fundo, quatro paredes, o lado de dentro mais escuro e as abas abertas. Pivô no chão. `userData.abas`: as duas de lado, para fechar (rotation.z = s * 2.65) */
export const caixaPapelao = (w: number, h: number, d: number) => {
  const g = new THREE.Group(), fora = verniz("#c99a62", { roughness: 0.92 }), dentro = verniz("#8f6a40", { roughness: 0.95 }), e = 0.035; const cx = (a: number, b: number, c: number, p: V3, m: THREE.Material | THREE.Material[]) => { const o = new THREE.Mesh(new THREE.BoxGeometry(a, b, c), m); o.position.set(...p); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
  cx(w, e, d, [0, e / 2, 0], [fora, fora, dentro, fora, fora, fora]); cx(w, h, e, [0, h / 2, d / 2 - e / 2], [fora, fora, fora, fora, fora, dentro]); cx(w, h, e, [0, h / 2, -d / 2 + e / 2], [fora, fora, fora, fora, dentro, fora]); cx(e, h, d - 2 * e, [-w / 2 + e / 2, h / 2, 0], [dentro, fora, fora, fora, fora, fora]); cx(e, h, d - 2 * e, [w / 2 - e / 2, h / 2, 0], [fora, dentro, fora, fora, fora, fora]);
  const abas: THREE.Group[] = []; for (const [s, l] of [[-1, d], [1, d]] as [number, number][]) { const a = new THREE.Group(); a.position.set(s * (w / 2 - e / 2), h, 0); const p = new THREE.Mesh(new THREE.BoxGeometry(0.24, e, l - 0.02), s < 0 ? dentro : dentro); p.position.set(s * 0.12, 0, 0); p.castShadow = true; a.add(p); a.rotation.z = s * -0.5; a.userData.s = s; g.add(a); abas.push(a); }
  const fr = new THREE.Group(); fr.position.set(0, h, d / 2 - e / 2); const pf = new THREE.Mesh(new THREE.BoxGeometry(w - 0.02, e, 0.2), dentro); pf.position.z = 0.1; pf.castShadow = true; fr.add(pf); fr.rotation.x = 0.85; g.add(fr); g.userData.abas = abas; return g;
};
/**
 * A estante da semana: um móvel com oito vagas etiquetadas (`nomes`), quatro em cima e quatro embaixo, e a última em destaque. Pivô no chão, frente para +z, 2 x 1,55 m;
 * o tampo, a 1,55 m, aguenta um gato deitado. `vaga(i)`: o centro da vaga, no espaço do grupo (um cartão de 0,33 x 0,44 cabe). `fio(i, k)`: o fio colorido que sai da
 * vaga i (0 a 6) pelo vão entre as colunas e chega embaixo da última, sem cruzar etiqueta (k de 0 a 1).
 */
export const estanteDaSemana = (o: { nomes?: string[]; cores?: string[]; madeira?: string; etiqueta?: string; destaque?: string } = {}) => {
  const W = 1.9, H = 1.5, g = new THREE.Group(), nomes = o.nomes ?? ["SEG", "TER", "QUA", "QUI", "SEX", "SÁB", "DOM", "FIM"], cor = o.etiqueta ?? "#4a3f63";
  const movel = blocoRedondo(W + 0.12, H + 0.05, 0.75, o.madeira ?? "#8a5230", 0.04); movel.position.z = -0.4; g.add(movel);
  const f = cartaoDesenhado(W, H, 0.03, "#d8c7a4", (c, L, A) => { c.fillStyle = "#e6d9c0"; c.fillRect(0, 0, L, A); for (let i = 0; i < 8; i++) { const x = L * (0.025 + (i % 4) * 0.2425), y = A * (0.03 + Math.floor(i / 4) * 0.485), w = L * 0.2225, h = A * 0.455, r = (yy: number, hh: number, cc: string) => { c.beginPath(); c.roundRect(x, yy, w, hh, L * 0.012); c.fillStyle = cc; c.fill(); }; r(y, h, i < 7 ? "#c9b794" : o.destaque ?? "#f1c35c"); r(y, h * 0.17, i < 7 ? cor : "#1f2230"); linhasEm(c, [nomes[i] ?? ""], x + w / 2, y + h * 0.09, w * 0.86, h * 0.125, "#ffffff"); } }, { px: 900 }); f.position.y = 0.02; g.add(f);
  const vaga = (i: number): V3 => [-W / 2 + W * (0.025 + (i % 4) * 0.2425 + 0.11125), H - H * (0.03 + Math.floor(i / 4) * 0.485 + 0.455 * 0.585), 0.05], v8 = vaga(7);
  const fios = (o.cores ?? ["#e2574c", "#f08a3c", "#f2c84b", "#58b56b", "#4aa3d8", "#7c6fd6", "#e07aa8"]).map((c, i) => {
    const a = vaga(i), pista = 0.112 - i * 0.0185, vao = W * 0.121 + 0.001, fx = v8[0] + (i - 3) * 0.034, z = 0.034, zb = 0.045, x = i < 3 ? a[0] + vao - (i === 2 ? 0.009 : 0) : a[0] - vao + 0.011;
    const pts: V3[] = i < 4 ? [[a[0] + (i < 3 ? 0.15 : -0.15), a[1], z + 0.01], [x + (i < 3 ? -0.02 : 0.02), a[1] - 0.01, z], [x, a[1] - 0.09, z], [x, 0.42, z], [x, pista + 0.06, z]] : [[a[0] + (i - 5) * 0.02, a[1] - 0.2, zb], [a[0] + (i - 5) * 0.02, pista + 0.02, zb]], xs = pts[pts.length - 1][0];
    pts.push([xs + 0.05, pista, zb], [Math.max(xs + 0.07, (xs + fx) / 2), pista, zb], [fx - 0.03, pista, zb + 0.01], [fx, pista + 0.035, zb + 0.05], [fx, v8[1] - 0.17, zb + 0.06]);
    const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), 90, 0.0088, 10), verniz(c, { roughness: 0.95 })); m.castShadow = true; m.visible = false; g.add(m); return m;
  });
  return { grupo: g, topo: H + 0.05, vaga, fio: (i: number, k: number) => { const m = fios[i]; m.visible = k > 0; m.geometry.setDrawRange(0, Math.floor(clamp01(k) * 90) * 60); } };
};
// ---------------- fim da sala do gato ----------------

// ---------------- a sala de interrogatório, à noite (2026-12-27) ----------------
/**
 * A sala do detetive: parede petróleo com azulejo até a cintura, piso de cimento, canos no teto e, no centro, o quadro de investigação de cortiça,
 * com doze fichas sem rosto que voam até o lugar e acendem. À esquerda, a janela de persiana com o poste da rua e os arquivos; à direita, a porta de vidro fosco, o relógio e o
 * cabideiro. Sem nada de polícia. Use com LOOKS.interrogatorio e `aoRaio: 0.6`.
 *  - `porta`: o que está escrito no vidro; `titulo`: o papel no alto do quadro; `rodape`: a linha de baixo de cada ficha; `folhinha`: [nome, antes, depois].
 * Devolve { grupo, posar(f), quadro }. O quadro tem o pivô na base da cortiça, no meio (`quadro.g.position`): `fichas[i]` ({ g, casa, acender(k), voar(f, sai, de) }),
 * `titulo` e `fechadas` (os três vistos verdes: esconda o que não usar), `barbante(k)` (de 0 a 1), `folha` e `folhinha(k)` (0 a 1: vira a folhinha).
 */
export const salaInterrogatorio = (kit: Kit, o: { porta?: string; titulo?: string; rodape?: string; folhinha?: [string, string, string] } = {}) => {
  const g = new THREE.Group(), R = rng(91), X = 3.7, Z = -2.45, A = 4.1;
  const plano = (w: number, h: number, mat: THREE.Material, p: V3, rot: V3 = [0, 0, 0], pai: THREE.Object3D = g) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(...p); m.rotation.set(...rot); m.layers.set(NOINK); pai.add(m); return m; };
  const bloco = (w: number, h: number, d: number, mat: THREE.Material | THREE.Material[], p: V3, pai: THREE.Object3D = g, r = 0.012) => { const m = new THREE.Mesh(r ? new RoundedBoxGeometry(w, h, d, 3, r) : new THREE.BoxGeometry(w, h, d), mat); m.position.set(...p); m.layers.set(NOINK); pai.add(m); return m; };
  const quieta = (ob: THREE.Object3D) => ob.traverse((x) => { const m = x as THREE.Mesh; if (m.isMesh) { m.castShadow = false; m.layers.set(NOINK); } });
  const cor = (k: string, rough = 0.6, metal = 0) => new THREE.MeshStandardMaterial({ color: k, roughness: rough, metalness: metal });
  // o piso de cimento, com junta e manchas
  const piso = tex(1024, 1024, (c) => {
    c.fillStyle = "#4b5557"; c.fillRect(0, 0, 1024, 1024);
    for (let i = 0; i < 12000; i++) { c.fillStyle = `rgba(${R() > 0.5 ? "220,240,240" : "0,0,0"},${0.02 + R() * 0.04})`; c.fillRect(R() * 1024, R() * 1024, 4, 4); }
    for (let i = 0; i < 26; i++) { const x = R() * 1024, y = R() * 1024, q = 50 + R() * 150, e = c.createRadialGradient(x, y, 4, x, y, q); e.addColorStop(0, "rgba(10,20,22,0.2)"); e.addColorStop(1, "rgba(10,20,22,0)"); c.fillStyle = e; c.fillRect(0, 0, 1024, 1024); }
    c.strokeStyle = "rgba(15,22,24,0.7)"; c.lineWidth = 6; c.strokeRect(0, 0, 1024, 1024);
  }); piso.wrapS = piso.wrapT = THREE.RepeatWrapping; piso.repeat.set(4, 5);
  plano(2 * X, 11, new THREE.MeshStandardMaterial({ map: piso, roughness: 0.55 }), [0, 0, Z + 5.5], [-Math.PI / 2, 0, 0]).receiveShadow = true;
  // a parede: reboco petróleo em cima, o friso e o azulejo embaixo
  const mapa = (larg: number) => { const r2 = rng(17), t = tex(1024, 1750, (c) => {
    const W = 1024, H = 1750, y0 = H * (1 - 1.18 / A); c.fillStyle = "#2f5158"; c.fillRect(0, 0, W, H);
    for (let i = 0; i < 9000; i++) { c.fillStyle = `rgba(${r2() > 0.5 ? "225,250,250" : "0,0,0"},${0.012 + r2() * 0.025})`; c.fillRect(r2() * W, r2() * H, 4, 4); }
    for (let i = 0; i < 16; i++) { const x = r2() * W, y = r2() * y0, q = 90 + r2() * 190, e = c.createRadialGradient(x, y, 4, x, y, q); e.addColorStop(0, "rgba(6,20,24,0.2)"); e.addColorStop(1, "rgba(6,20,24,0)"); c.fillStyle = e; c.fillRect(0, 0, W, y0); }
    c.fillStyle = "#16282c"; c.fillRect(0, y0, W, H - y0); const lw = 128, lh = 63;
    for (let j = 0; j * lh < H - y0; j++) for (let k = -1; k < 9; k++) { const v = 0.84 + r2() * 0.3; c.fillStyle = `rgb(${[38, 74, 76].map((n) => Math.round(n * v)).join(",")})`; c.fillRect(k * lw + (j % 2 ? lw / 2 : 0) + 3, y0 + 22 + j * lh + 3, lw - 6, lh - 6); c.fillStyle = "rgba(210,255,250,0.10)"; c.fillRect(k * lw + (j % 2 ? lw / 2 : 0) + 3, y0 + 22 + j * lh + 3, lw - 6, 5); }
    c.fillStyle = "#8d3a2c"; c.fillRect(0, y0 - 8, W, 30); c.fillStyle = "rgba(255,220,190,0.25)"; c.fillRect(0, y0 - 8, W, 5);
    const e = c.createLinearGradient(0, 0, 0, H * 0.32); e.addColorStop(0, "rgba(3,10,14,0.65)"); e.addColorStop(1, "rgba(3,10,14,0)"); c.fillStyle = e; c.fillRect(0, 0, W, H * 0.32);
  }); t.wrapS = THREE.RepeatWrapping; t.repeat.set(larg / 2.4, 1); return t; };
  const parede = (w: number, p: V3, ry: number) => { plano(w, A, new THREE.MeshStandardMaterial({ map: mapa(w), roughness: 0.72 }), p, [0, ry, 0]).receiveShadow = true; };
  parede(2 * X, [0, A / 2, Z], 0); parede(11, [-X, A / 2, Z + 5.5], Math.PI / 2); parede(11, [X, A / 2, Z + 5.5], -Math.PI / 2);
  plano(2 * X, 11, cor("#111c20", 1), [0, A, Z + 5.5], [Math.PI / 2, 0, 0]);
  const ferro = cor("#26383d", 0.45, 0.4), cobre = cor("#9a5a3a", 0.35, 0.6);
  const cano = (a: V3, b: V3, r: number, m: THREE.Material) => { const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), x = new THREE.Mesh(new THREE.CylinderGeometry(r, r, d.length(), 18), m); x.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); x.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); x.layers.set(NOINK); g.add(x); };
  cano([-X, 3.82, Z + 0.22], [X, 3.82, Z + 0.22], 0.07, ferro); cano([-X, 3.62, Z + 0.16], [X, 3.62, Z + 0.16], 0.04, cobre); cano([1.62, 3.62, Z + 0.12], [1.62, 0, Z + 0.12], 0.04, cobre); for (const x of [-2.6, -0.9, 0.9, 2.7]) bloco(0.07, 0.3, 0.16, ferro, [x, 3.72, Z + 0.14]);
  // a janela da esquerda: a noite, o poste âmbar e a persiana
  const jan = (p: V3, ry: number, w = 1.25, h = 1.5) => {
    const j = new THREE.Group(); j.position.set(...p); j.rotation.y = ry; g.add(j);
    const rua = tex(512, 614, (c) => { const e = c.createLinearGradient(0, 0, 0, 614); e.addColorStop(0, "#16264d"); e.addColorStop(0.6, "#2c4577"); e.addColorStop(1, "#8a6a4a"); c.fillStyle = e; c.fillRect(0, 0, 512, 614); const r3 = rng(8); for (let i = 0; i < 9; i++) { const x = i * 60 - 10, a = 150 + r3() * 220; c.fillStyle = i % 2 ? "#0f1a34" : "#132143"; c.fillRect(x, 614 - a, 66, a); for (let q = 0; q < 14; q++) if (r3() > 0.45) { c.fillStyle = r3() > 0.3 ? "#ffcf7a" : "#9fc4ff"; c.fillRect(x + 9 + (q % 3) * 17, 614 - a + 16 + Math.floor(q / 3) * 34, 9, 14); } } const l = c.createRadialGradient(150, 190, 6, 150, 190, 170); l.addColorStop(0, "rgba(255,214,140,1)"); l.addColorStop(0.15, "rgba(255,190,100,0.7)"); l.addColorStop(1, "rgba(255,170,80,0)"); c.fillStyle = l; c.fillRect(0, 0, 512, 614); });
    plano(w, h, new THREE.MeshBasicMaterial({ map: rua, fog: false }), [0, 0, 0.02], [0, 0, 0], j); const mad = cor("#1b2c30", 0.6);
    for (const s of [-1, 1]) { bloco(0.1, h + 0.2, 0.12, mad, [s * (w / 2 + 0.05), 0, 0.05], j); bloco(w + 0.2, 0.1, 0.12, mad, [0, s * (h / 2 + 0.05), 0.05], j); }
    const lam = cor("#c7b78e", 0.7); for (let i = 0; i < 15; i++) { const m = bloco(w - 0.02, 0.012, 0.075, lam, [0, h / 2 - 0.06 - i * ((h - 0.1) / 15), 0.1], j, 0.004); m.rotation.x = 0.55; }
    for (const s of [-1, 1]) bloco(0.012, h, 0.012, cor("#8d3a2c"), [s * w * 0.32, 0, 0.145], j, 0);
  };
  jan([-2.45, 2.25, Z + 0.01], 0); jan([-X + 0.01, 2.25, -0.4], Math.PI / 2);
  // a porta da direita, de vidro fosco aceso, e o relógio
  const mad = cor("#5b3a28", 0.55), por = new THREE.Group(); por.position.set(2.55, 0, Z + 0.02); g.add(por);
  bloco(1.18, 2.5, 0.08, cor("#2a1b14", 0.7), [0, 1.25, 0], por); bloco(1.0, 2.38, 0.1, mad, [0, 1.19, 0.02], por);
  const vid = tex(640, 700, (c) => { const e = c.createLinearGradient(0, 0, 640, 700); e.addColorStop(0, "#ffdf9f"); e.addColorStop(1, "#d99a50"); c.fillStyle = e; c.fillRect(0, 0, 640, 700); const r3 = rng(5); for (let i = 0; i < 5000; i++) { c.fillStyle = `rgba(255,255,255,${r3() * 0.09})`; c.fillRect(r3() * 640, r3() * 700, 6, 6); } c.fillStyle = "#4a2415"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = '900 118px "Inter"'; (o.porta ?? "SALA 3").split("\n").forEach((x, i) => c.fillText(x, 320, 350 + i * 130)); });
  plano(0.76, 0.92, new THREE.MeshBasicMaterial({ map: vid, color: "#d8c0a0", fog: false }), [0, 1.75, 0.075], [0, 0, 0], por); const lat = cor("#d9a846", 0.3, 0.7); const mac = new THREE.Mesh(new THREE.SphereGeometry(0.05, 20, 14), lat); mac.position.set(-0.4, 1.08, 0.12); mac.layers.set(NOINK); por.add(mac);
  const rel = tex(512, 512, (c) => { c.fillStyle = "#f3ead4"; c.beginPath(); c.arc(256, 256, 250, 0, 7); c.fill(); c.strokeStyle = "#20303a"; c.lineCap = "round"; for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; c.lineWidth = i % 3 ? 10 : 20; c.beginPath(); c.moveTo(256 + 190 * Math.sin(a), 256 - 190 * Math.cos(a)); c.lineTo(256 + 222 * Math.sin(a), 256 - 222 * Math.cos(a)); c.stroke(); } for (const [a, l, w] of [[5.95, 110, 24], [4.2, 165, 15]]) { c.lineWidth = w; c.beginPath(); c.moveTo(256, 256); c.lineTo(256 + l * Math.sin(a), 256 - l * Math.cos(a)); c.stroke(); } });
  const aro = new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.035, 14, 48), cor("#20303a", 0.4)); aro.position.set(2.55, 3.0, Z + 0.07); aro.layers.set(NOINK); g.add(aro); const mr = new THREE.Mesh(new THREE.CircleGeometry(0.26, 48), new THREE.MeshStandardMaterial({ map: rel, roughness: 0.6 })); mr.position.set(2.55, 3.0, Z + 0.06); mr.layers.set(NOINK); g.add(mr);
  // o espelho falso, na parede da direita
  const esp = tex(512, 300, (c) => { const e = c.createLinearGradient(0, 0, 512, 300); e.addColorStop(0, "#16303a"); e.addColorStop(0.5, "#35606a"); e.addColorStop(1, "#122830"); c.fillStyle = e; c.fillRect(0, 0, 512, 300); c.fillStyle = "rgba(200,240,250,0.12)"; for (const x of [90, 150, 330]) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x + 40, 0); c.lineTo(x - 80, 300); c.lineTo(x - 120, 300); c.fill(); } });
  const ge = new THREE.Group(); ge.position.set(X - 0.01, 2.2, -0.3); ge.rotation.y = -Math.PI / 2; g.add(ge); plano(1.9, 1.1, new THREE.MeshBasicMaterial({ map: esp, fog: false }), [0, 0, 0.02], [0, 0, 0], ge); for (const s of [-1, 1]) { bloco(0.09, 1.28, 0.1, ferro, [s * 0.99, 0, 0.03], ge); bloco(2.07, 0.09, 0.1, ferro, [0, s * 0.6, 0.03], ge); }
  // os arquivos e o cabideiro
  const poe = (n: string, p: V3, ry: number, e = 1) => { const x = peca(kit, n, { escala: e }); x.position.set(...p); x.rotation.y = ry; quieta(x); g.add(x); return x; };
  poe("arquivo_aco_gavetas", [-1.78, 0, Z + 0.38], 0); poe("arquivo_aco_gavetas", [-2.32, 0, Z + 0.38], 0); poe("arquivo_aco_gavetas", [-3.3, 0, -1.2], Math.PI / 2); poe("cabideiro", [3.2, 0, -1.35], -0.7, 1.08);
  const arq = poe("arquivo_aco_gavetas", [1.92, 0, Z + 0.62], 0, 1.0); poe("arquivo_aco_gavetas", [1.42, 0, Z + 0.62], 0, 1.0);
  // caixas de papelão em cima dos arquivos
  for (const [x, w, a, r] of [[-1.82, 0.4, 0.26, 0.1], [-2.34, 0.42, 0.3, -0.08]]) { const m = bloco(w, a, 0.42, cor("#a87c4a", 0.9), [x, 1.35 + a / 2, Z + 0.38], g, 0.01); m.rotation.y = r; const t = bloco(w + 0.03, 0.05, 0.45, cor("#c19660", 0.9), [x, 1.36 + a, Z + 0.38], g, 0.01); t.rotation.y = r; }

  // o quadro de investigação
  const QW = 2.62, QH = 2.04, q = new THREE.Group(); q.position.set(0.02, 1.36, Z + 0.1); g.add(q);
  const cort = tex(1572, 1224, (c) => { c.fillStyle = "#b98550"; c.fillRect(0, 0, 1572, 1224); const r3 = rng(33); for (let i = 0; i < 15000; i++) { const v = r3(); c.fillStyle = v > 0.66 ? `rgba(80,46,20,${0.08 + r3() * 0.16})` : v > 0.33 ? `rgba(230,180,120,${0.08 + r3() * 0.14})` : `rgba(130,84,44,${0.1 + r3() * 0.15})`; c.beginPath(); c.ellipse(r3() * 1572, r3() * 1224, 3 + r3() * 6, 2 + r3() * 4, r3() * 3, 0, 7); c.fill(); } const e = c.createRadialGradient(786, 540, 300, 786, 612, 1050); e.addColorStop(0, "rgba(30,14,4,0)"); e.addColorStop(1, "rgba(30,14,4,0.45)"); c.fillStyle = e; c.fillRect(0, 0, 1572, 1224); });
  plano(QW, QH, new THREE.MeshStandardMaterial({ map: cort, roughness: 0.95 }), [0, QH / 2, 0.03], [0, 0, 0], q).receiveShadow = true;
  for (const s of [-1, 1]) { bloco(0.09, QH + 0.18, 0.11, mad, [s * (QW / 2 + 0.03), QH / 2, 0.02], q); bloco(QW + 0.15, 0.09, 0.11, mad, [0, QH / 2 + s * (QH / 2 + 0.045), 0.02], q); }
  const papel = (w: number, h: number, d: (c: CanvasRenderingContext2D, W: number, H: number) => void, px = 900) => { const t = tex(Math.round(w * px), Math.round(h * px), (c) => d(c, w * px, h * px)), m = new THREE.MeshStandardMaterial({ map: t, roughness: 0.9, emissive: new THREE.Color("#ffffff"), emissiveMap: t, emissiveIntensity: 0 }), x = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.012), [m, m, m, m, m, m].map((_, i) => (i === 4 ? m : bord))); x.layers.set(NOINK); x.castShadow = true; x.userData.m = m; return x; };
  const bord = cor("#d8ccb0", 0.9), escr = (c: CanvasRenderingContext2D, t: string, x: number, y: number, px: number, l: number, k: string, peso = 900) => { c.fillStyle = k; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `${peso} ${px}px "Inter"`; const w = c.measureText(t).width; if (w > l) c.font = `${peso} ${(px * l) / w}px "Inter"`; c.fillText(t, x, y); };
  const pino = (k: string, pai: THREE.Object3D, y: number) => { const m = new THREE.MeshStandardMaterial({ color: k, roughness: 0.3, emissive: new THREE.Color("#ffb03a"), emissiveIntensity: 0 }), s = new THREE.Mesh(new THREE.SphereGeometry(0.027, 20, 14), m); s.position.set(0, y, 0.025); s.layers.set(NOINK); pai.add(s); return m; };
  const poeQ = (x: THREE.Object3D, p: V3, rz = 0) => { const h = new THREE.Group(); h.add(x); h.position.set(...p); h.rotation.z = rz; q.add(h); return h; };
  const titulo = poeQ(papel(0.76, 0.28, (c, W, H) => { c.fillStyle = "#f4ead2"; c.fillRect(0, 0, W, H); escr(c, o.titulo ?? "CASO ABERTO", W / 2, H * 0.55, H * 0.42, W * 0.86, "#1d2f3a"); }), [-0.55, 1.8, 0.05], 0.02); pino("#d8362c", titulo, 0.12);
  const fechadas = [0, 1, 2].map((i) => { const h = poeQ(papel(0.24, 0.24, (c, W, H) => { c.fillStyle = "#3f9a55"; c.fillRect(0, 0, W, H); c.strokeStyle = "#f4fff0"; c.lineWidth = W * 0.13; c.lineCap = c.lineJoin = "round"; c.beginPath(); c.moveTo(W * 0.25, H * 0.56); c.lineTo(W * 0.43, H * 0.74); c.lineTo(W * 0.76, H * 0.34); c.stroke(); }), [0.01 + i * 0.27, 1.8, 0.05], [0.04, -0.03, 0.05][i]); pino("#f0c34a", h, 0.115); return h; });
  const CORES = ["#e2574c", "#2f8fc4", "#f0a52e", "#4fa35b", "#9a5fb8", "#e27aa0", "#2fa39a", "#d9742b", "#4b62c9", "#b4a02c", "#c2453c", "#5a8f3c"];
  const busto = (c: CanvasRenderingContext2D, W: number, H: number, k: string) => { c.fillStyle = k; c.beginPath(); c.arc(W / 2, H * 0.36, W * 0.155, 0, 7); c.fill(); c.beginPath(); c.moveTo(W * 0.2, H * 0.76); c.quadraticCurveTo(W * 0.2, H * 0.53, W * 0.5, H * 0.53); c.quadraticCurveTo(W * 0.8, H * 0.53, W * 0.8, H * 0.76); c.fill(); };
  const fichas = CORES.map((k, i) => {
    const h = new THREE.Group(), col = i % 4, lin = Math.floor(i / 4), casa: V3 = [-0.81 + col * 0.54, 1.33 - lin * 0.505, 0.05], rz = (R() - 0.5) * 0.09; h.position.set(...casa); h.rotation.z = rz; q.add(h);
    const rod = (c: CanvasRenderingContext2D, W: number, H: number, t: string) => escr(c, o.rodape ?? "sem resposta", W / 2, H * 0.885, H * 0.105, W * 0.88, t, 800);
    const apagada = papel(0.43, 0.46, (c, W, H) => { c.fillStyle = "#b9b4a6"; c.fillRect(0, 0, W, H); c.fillStyle = "#a29d90"; c.fillRect(W * 0.07, H * 0.1, W * 0.86, H * 0.68); busto(c, W, H, "#6e6c67"); escr(c, "?", W / 2, H * 0.52, H * 0.4, W, "#e9e4d6"); rod(c, W, H, "#4c4a45"); });
    const acesa = papel(0.43, 0.46, (c, W, H) => { c.fillStyle = "#fff3d2"; c.fillRect(0, 0, W, H); c.fillStyle = "#ffdc8f"; c.fillRect(W * 0.07, H * 0.1, W * 0.86, H * 0.68); busto(c, W, H, k); rod(c, W, H, "#5a1f12"); });
    h.add(apagada, acesa); acesa.visible = false; const p = pino("#d8362c", h, 0.2), m = acesa.userData.m as THREE.MeshStandardMaterial;
    return { g: h, casa, rz,
      /** voa da mão (`de`, no espaço da cena) até o lugar em 9 quadros, a partir de `sai`, e se prega; antes disso, não aparece */
      voar: (f: number, sai: number, de: V3) => {
        const u = clamp01((f - sai) / 9), k = easeOut(u, 1.4), d = f - sai - 9, a: V3 = [de[0] - q.position.x, de[1] - q.position.y, de[2] - q.position.z]; h.visible = f >= sai;
        h.position.set(lerp(a[0], casa[0], k), lerp(a[1], casa[1], k) + 0.88 * k * (1 - k), lerp(a[2], casa[2], k)); h.rotation.set(u < 1 ? -1.1 * (1 - k) : 0, 0, rz + (u < 1 ? (1 - u) * (i % 2 ? 4 : -4) : 0.12 * Math.exp(-d / 4) * Math.sin(d * 0.9)));
        const [sx, sy] = d >= 0 && d < 12 ? achata(f, sai + 9, 0.14, 8) : [1, 1], c = u < 1 ? Math.min(1, 0.2 + u * 2.6) : 1; h.scale.set(sx * c, sy * c, 1);
      },
      acender: (v: number, brilho = 0) => { acesa.visible = v > 0.02; apagada.visible = !acesa.visible; m.emissiveIntensity = 0.1 * v + brilho; p.emissiveIntensity = 1.6 * v; } };
  });
  // o barbante vermelho, de pino em pino
  const ORD = [0, 5, 2, 7, 10, 4, 9, 6, 11], pts = ORD.map((i) => new THREE.Vector3(fichas[i].casa[0], fichas[i].casa[1] + 0.2, 0.085)), fio = new THREE.CurvePath<THREE.Vector3>(); for (let i = 1; i < pts.length; i++) fio.add(new THREE.LineCurve3(pts[i - 1], pts[i]));
  const gb = new THREE.TubeGeometry(fio as unknown as THREE.Curve<THREE.Vector3>, 320, 0.0065, 8), barb = new THREE.Mesh(gb, cor("#d2342a", 0.8)); barb.layers.set(NOINK); q.add(barb); const nI = gb.index!.count;
  // a folhinha da semana
  const fol = new THREE.Group(); fol.position.set(0.85, 1.8, 0.05); q.add(fol);
  const [FN, FA, FD] = o.folhinha ?? ["SEMANA", "1", "2"], sem = (n: string) => papel(0.3, 0.3, (c, W, H) => { c.fillStyle = "#fbf5e6"; c.fillRect(0, 0, W, H); c.fillStyle = "#c93a2e"; c.fillRect(0, 0, W, H * 0.34); escr(c, FN, W / 2, H * 0.185, H * 0.19, W * 0.86, "#fff4e4"); escr(c, n, W / 2, H * 0.69, H * 0.56, W, "#1d2f3a"); });
  const s2 = sem(FD), s1 = sem(FA), dob = new THREE.Group(); fol.add(s2, dob); dob.position.set(0, 0.15, 0.012); s1.position.y = -0.15; dob.add(s1);

  const pl = (k: string, i: number, d: number, p: V3) => { const l = new THREE.PointLight(k, i, d, 1.4); l.position.set(...p); g.add(l); };
  pl("#ffd9a0", 5.2, 4.6, [0, 3.3, -0.9]); pl("#ffbf74", 5, 3.6, [2.55, 1.9, -1.5]); pl("#6fa0ff", 5, 4, [-2.7, 2.4, -1.3]); pl("#ffb45e", 3, 3, [-3.0, 1.6, 0.2]);
  const poeira = new PoeiraNoAr([[-0.3, 0, -0.6], [1.6, 0, -1.2]], { porCentro: 16, raio: 1.1, altura: 2.6, cor: "#ffe9c4" }); g.add(poeira.grupo);
  void arq;
  return { grupo: g, posar: (f: number) => poeira.posar(f), quadro: { g: q, titulo, fechadas, fichas, folha: fol, barbante: (k: number) => { barb.visible = k > 0; gb.setDrawRange(0, Math.floor((nI * clamp01(k)) / 3) * 3); }, folhinha: (vira: number) => { dob.rotation.x = -2.7 * vira; dob.position.y = 0.15 + 0.03 * Math.sin(vira * Math.PI); dob.visible = vira < 0.98; } } };
};
/** uma folha presa no alto, que vira por cima (k de 0 a 1), curvando */
export const folhaPrancheta = (l: number, a: number, d: (c: CanvasRenderingContext2D, W: number, H: number) => void) => {
  const N = 14, t = tex(Math.round(l * 1800), Math.round(a * 1800), (c) => d(c, l * 1800, a * 1800)), g = new THREE.PlaneGeometry(l, a, 1, N), p = g.attributes.position as THREE.BufferAttribute, m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: t, roughness: 0.9, side: THREE.DoubleSide })); m.castShadow = true; m.layers.set(NOINK);
  const virar = (k: number) => { let y = 0, z = 0.003; for (let j = 0; j <= N; j++) { const s = j / N; for (let i = 0; i < 2; i++) { p.setY(j * 2 + i, y); p.setZ(j * 2 + i, z); } const b = Math.sin(k * Math.PI) * 1.7 * (0.5 - s), an = -Math.PI / 2 + k * Math.PI * 1.97 + b; y += (a / N) * Math.sin(an); z += (a / N) * Math.cos(an) * (k > 0 ? 1 : 0); } p.needsUpdate = true; g.computeVertexNormals(); };
  virar(0); return { folha: m, virar: (k: number) => { virar(Math.min(k, 0.999)); m.visible = k < 0.93; } };
};
/** balão de mensagem em pé, com o rabinho embaixo à esquerda. `corpo`: a altura da letra, em parte da altura do balão */
export const balaoMensagem = (l: number, a: number, cor: string, linhas: string[], tinta: string, corpo = 0.3, brilho = 0.16) => {
  const g = new THREE.Group(), m = new THREE.MeshStandardMaterial({ color: cor, roughness: 0.55, emissive: new THREE.Color(cor), emissiveIntensity: brilho }), b = new THREE.Mesh(new RoundedBoxGeometry(l, a, 0.03, 4, Math.min(0.045, a * 0.3)), m); b.castShadow = true; g.add(b);
  const r = new THREE.Mesh(new THREE.ConeGeometry(a * 0.16, a * 0.36, 3), m); r.position.set(-l * 0.32, -a * 0.56, 0); r.rotation.z = Math.PI - 0.35; r.scale.z = 0.3; g.add(r);
  const t = tex(Math.round(l * 1500), Math.round(a * 1500), (c) => { const W = l * 1500, H = a * 1500; linhas.forEach((x, i) => { c.fillStyle = tinta; c.textAlign = "center"; c.textBaseline = "middle"; c.font = `800 ${H * corpo}px "Inter"`; const w = c.measureText(x).width; if (w > W * 0.9) c.font = `800 ${(H * corpo * W * 0.9) / w}px "Inter"`; c.fillText(x, W / 2, H * (0.5 + (i - (linhas.length - 1) / 2) * corpo * 1.18)); }); }), f = new THREE.Mesh(new THREE.PlaneGeometry(l, a), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false })); f.position.z = 0.019; f.layers.set(NOINK); g.add(f);
  g.traverse((x) => x.layers.set(NOINK)); return g;
};
/** o clarão de uma lâmpada virada para a câmera: uma mancha de luz (aumente a escala e a opacidade aos poucos; até 0,75, o rosto ao lado ainda se lê) */
export const claraoLampada = () => {
  const t = tex(512, 512, (c) => { const e = c.createRadialGradient(256, 256, 4, 256, 256, 256); e.addColorStop(0, "rgba(255,250,230,1)"); e.addColorStop(0.16, "rgba(255,236,185,0.85)"); e.addColorStop(0.45, "rgba(255,205,120,0.28)"); e.addColorStop(1, "rgba(255,190,90,0)"); c.fillStyle = e; c.fillRect(0, 0, 512, 512); });
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, fog: false })); s.layers.set(NOINK); s.renderOrder = 9; return s;
};
// ---------------- fim da sala de interrogatório ----------------

// ---------------- a loja de vestidos de festa, no fim da tarde (2026-12-29) ----------------
/** a silhueta de um vestido, do chão ao decote: [altura (0 a 1), meia largura, meia profundidade] */
const CORTES_VESTIDO: Record<string, [number, number, number][]> = {
  princesa: [[0, 0.5, 0.46], [0.12, 0.47, 0.43], [0.3, 0.4, 0.37], [0.48, 0.3, 0.27], [0.6, 0.2, 0.17], [0.655, 0.158, 0.13], [0.7, 0.162, 0.132], [0.8, 0.198, 0.158], [0.89, 0.215, 0.172], [0.95, 0.208, 0.155], [1, 0.198, 0.142]],
  sereia: [[0, 0.42, 0.38], [0.1, 0.34, 0.31], [0.22, 0.215, 0.2], [0.36, 0.2, 0.18], [0.5, 0.225, 0.195], [0.58, 0.215, 0.18], [0.67, 0.158, 0.13], [0.8, 0.196, 0.158], [0.89, 0.212, 0.17], [0.95, 0.205, 0.152], [1, 0.196, 0.14]],
  reto: [[0, 0.33, 0.29], [0.2, 0.3, 0.265], [0.42, 0.26, 0.225], [0.58, 0.215, 0.18], [0.67, 0.16, 0.132], [0.8, 0.196, 0.158], [0.89, 0.212, 0.17], [0.95, 0.205, 0.152], [1, 0.196, 0.14]],
};
const noCorte = (c: [number, number, number][], t: number): [number, number] => {
  let i = 1; while (i < c.length - 1 && t > c[i][0]) i++;
  const p = (k: number) => c[Math.max(0, Math.min(c.length - 1, k))], u = clamp01((t - p(i - 1)[0]) / (p(i)[0] - p(i - 1)[0]));
  const cr = (j: 1 | 2) => { const a = p(i - 2)[j], b = p(i - 1)[j], d = p(i)[j], e = p(i + 1)[j]; return 0.5 * (2 * b + (d - a) * u + (2 * a - 5 * b + 4 * d - e) * u * u + (3 * b - a - 3 * d + e) * u * u * u); };
  return [cr(1), cr(2)];
};
export type PoseVestido = { /** a saia vai para o lado (m na barra) */ lado?: number; /** e para trás */ tras?: number; /** passo: fase em radianos; e a força (0 a 1) */ passo?: number; forca?: number; /** abre ou fecha a saia */ abre?: number; /** o corpo inclina (m no decote) */ inclina?: number; /** a cintura rebola (m) */ quadril?: number };
/**
 * Um vestido de festa oco, feito em malha: a saia tem pregas, balança e dá passos. `corte`: "princesa", "sereia" ou "reto".
 * `alto` é a altura da barra ao decote. `pose(p)` deforma (chame com {} para voltar ao repouso). Pivô na barra, no centro.
 */
export const vestidoFesta = (cor: string, o: { corte?: string; alto?: number; laco?: string; pregas?: number; brilho?: boolean; magro?: number; tinta?: boolean } = {}) => {
  const C = CORTES_VESTIDO[o.corte ?? "princesa"], H = o.alto ?? 1.24, N = 96, M = 44, P = o.pregas ?? 13, mg = o.magro ?? 1, g = new THREE.Group();
  const pos = new Float32Array((N + 1) * (M + 1) * 3), uv = new Float32Array((N + 1) * (M + 1) * 2), idx: number[] = [];
  for (let j = 0; j <= M; j++) for (let i = 0; i <= N; i++) { const k = j * (N + 1) + i; uv[k * 2] = (i / N) * 4; uv[k * 2 + 1] = (j / M) * 3; if (j < M && i < N) idx.push(k, k + 1, k + N + 2, k, k + N + 2, k + N + 1); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(pos, 3)); geo.setAttribute("uv", new THREE.BufferAttribute(uv, 2)); geo.setIndex(idx);
  const c = new THREE.Color(cor), m = new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.5, sheen: 0.7, sheenRoughness: 0.4, sheenColor: c.clone().lerp(new THREE.Color("#ffffff"), 0.45), side: THREE.FrontSide });
  const forro = new THREE.MeshStandardMaterial({ color: c.clone().multiplyScalar(0.34), roughness: 0.95, side: THREE.BackSide });
  const fora = new THREE.Mesh(geo, m), dentro = new THREE.Mesh(geo, forro); fora.castShadow = true; fora.receiveShadow = true; g.add(fora, dentro);
  const alca = new THREE.Group(), faixa = new THREE.Group(); g.add(alca, faixa);
  for (const s of [-1, 1]) { const t = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(s * 0.12 * mg, -0.03, 0.125), new THREE.Vector3(s * 0.135 * mg, 0.09, 0.075), new THREE.Vector3(s * 0.135 * mg, 0.12, -0.01), new THREE.Vector3(s * 0.12 * mg, 0.03, -0.1), new THREE.Vector3(s * 0.11 * mg, -0.03, -0.125)]), 24, 0.013, 8), m); t.castShadow = true; alca.add(t); }
  if (o.laco) {
    const ml = new THREE.MeshPhysicalMaterial({ color: o.laco, roughness: 0.45, sheen: 0.6 }), cint = new THREE.Mesh(new THREE.TorusGeometry(1, 0.17, 10, 64), ml); cint.scale.set(0.163 * mg, 0.137, 0.16); cint.rotation.x = Math.PI / 2; faixa.add(cint);
    for (const s of [-1, 1]) { const l = new THREE.Mesh(new THREE.SphereGeometry(0.075, 24, 16), ml); l.scale.set(1.15, 0.72, 0.42); l.position.set(0.075 + s * 0.07, 0.012 + 0.012 * s, 0.155); l.rotation.z = s * 0.35; faixa.add(l); const r = new THREE.Mesh(new RoundedBoxGeometry(0.05, 0.27, 0.014, 3, 0.006), ml); r.position.set(0.075 + s * 0.04, -0.15, 0.185); r.rotation.set(-0.36, 0, s * 0.15); faixa.add(r); }
    const n = new THREE.Mesh(new THREE.SphereGeometry(0.036, 20, 14), ml); n.position.set(0.075, 0.012, 0.18); faixa.add(n);
  }
  const pose = (p: PoseVestido = {}) => {
    const fo = p.forca ?? 0, fs = p.passo ?? 0; let topo: V3 = [0, H, 0], cint: V3 = [0, 0, 0];
    for (let j = 0; j <= M; j++) {
      const t = j / M, [rx0, rz0] = noCorte(C, t), sa = (1 - smooth(t / 0.66)), ab = 1 + (p.abre ?? 0) * sa, dx = (p.lado ?? 0) * sa ** 1.4 + (p.quadril ?? 0) * Math.exp(-(((t - 0.55) / 0.2) ** 2)) + 0.25 * (p.inclina ?? 0) * t * 0, dz = -(p.tras ?? 0) * sa ** 1.4 + (p.inclina ?? 0) * t * t;
      for (let i = 0; i <= N; i++) {
        const a = (i / N) * Math.PI * 2, s = Math.sin(a), co = Math.cos(a), pr = 1 + 0.085 * sa ** 0.8 * Math.cos(P * a + 0.7 * Math.sin(2 * a)) + 0.022 * sa * Math.cos((P * 2 + 1) * a);
        const pe = (q: number, f0: number) => { const e = Math.max(0, Math.cos(a - q)); return fo * 0.26 * e ** 5 * Math.max(0, Math.sin(fs + f0)) * sa * (1 - 0.35 * sa); }; const jo = pe(0.42, 0) + pe(-0.42, Math.PI);
        const k = (j * (N + 1) + i) * 3, dec = j === M ? 0.028 * Math.max(0, co) * Math.cos(2 * (a > Math.PI ? 2 * Math.PI - a : a) * 1.6 - 1.1) - 0.035 * Math.max(0, -co) : 0;
        pos[k] = (rx0 * mg * pr * ab + jo * 0.5) * s + dx; pos[k + 1] = t * H + dec + jo * 0.12; pos[k + 2] = (rz0 * pr * ab + jo) * co + dz;
      }
      if (j === M) topo = [dx, H, dz]; if (Math.abs(t - 0.668) < 0.5 / M) cint = [dx, t * H, dz];
    }
    (geo.attributes.position as THREE.BufferAttribute).needsUpdate = true; geo.computeVertexNormals();
    const nr = geo.attributes.normal as THREE.BufferAttribute; for (let j = 0; j <= M; j++) { const a = j * (N + 1), b = a + N, v = new THREE.Vector3(nr.getX(a) + nr.getX(b), nr.getY(a) + nr.getY(b), nr.getZ(a) + nr.getZ(b)).normalize(); nr.setXYZ(a, v.x, v.y, v.z); nr.setXYZ(b, v.x, v.y, v.z); }
    alca.position.set(...topo); faixa.position.set(...cint); geo.computeBoundingSphere();
  };
  pose();
  if (o.tinta === false) g.traverse((x) => { x.layers.set(NOINK); });
  return { g, pose, alto: H };
};
/**
 * O vestido que tem vida própria: sacode e se agacha no manequim, pula para o chão, anda pelo caminho `ida` e some no fim dele; com `volta`, vem correndo
 * e pula de novo no manequim. Todos os tempos são quadros, e os pontos são da barra ([x, 0, z] no chão).
 *  - `casa`: [x, barra, z] do manequim; `sai`: o quadro do pulo (ele leva `voo` quadros, padrão 23); `ida` e `volta`: [quadro, ponto], em ordem.
 * Devolve { posar(f), pousos, andado(f, "ida" | "volta") }: chame `posar` em todo quadro (ele move, gira e deforma o vestido, e devolve
 * { p, solto, largo, ver }, para prender a etiqueta); ponha a `batida` nos `pousos` e use `andado` no `passos()` do contatos.ts.
 */
export const vestidoQueAnda = (v: ReturnType<typeof vestidoFesta>, o: { casa: V3; sai: number; ida: [number, V3][]; volta?: [number, V3][]; giro?: number; voo?: number }) => {
  const { casa, sai, ida, volta } = o, voo = o.voo ?? 23, giro = o.giro ?? 0.12, cai = sai + voo, chao = ida[0][1], some = ida[ida.length - 1][0], salta = volta ? volta[volta.length - 1][0] + 2 : 0, pousa = salta + voo;
  const onde = (r: [number, V3][], f: number): V3 => { if (f <= r[0][0]) return r[0][1]; for (let i = 1; i < r.length; i++) if (f <= r[i][0]) { const u = (f - r[i - 1][0]) / (r[i][0] - r[i - 1][0]); return [0, 1, 2].map((k) => lerp(r[i - 1][1][k], r[i][1][k], u)) as V3; } return r[r.length - 1][1]; };
  const soma = (r: [number, V3][], f: number) => { let d = 0, a = r[0][1]; for (let q = r[0][0]; q <= Math.min(f, r[r.length - 1][0]); q++) { const b = onde(r, q); d += Math.hypot(b[0] - a[0], b[2] - a[2]); a = b; } return d; };
  const pulo = (a: number, de: V3, para: V3, f: number): [V3, number] => { const u = clamp01((f - a) / voo), sobe = casa[1] + v.alto + 0.25, k = u < 0.5 ? 0 : smooth((u - 0.5) / 0.42), y = u < 0.52 ? lerp(de[1], sobe, easeOut(u / 0.52, 2)) : lerp(sobe, para[1], ((u - 0.52) / 0.48) ** 2); return [[lerp(de[0], para[0], k), y, lerp(de[2], para[2], k)], u]; };
  const em = (f: number): { p: V3; ry: number; pose: PoseVestido; e: [number, number]; ver: boolean; solto: boolean } => {
    if (f < sai) { const m = smooth((f - sai + 14) / 6), ag = smooth((f - sai + 7) / 6), q = (f - sai + 14) * 0.75; return { p: casa, ry: giro, pose: { lado: 0.008 * Math.sin(f * 0.06) + 0.05 * m * Math.sin(q), quadril: 0.014 * m * Math.sin(q + 0.6), abre: 0.12 * ag }, e: [1 + 0.13 * m + 0.14 * ag, 1 - 0.1 * ag], ver: true, solto: false }; }
    // ao rebolar, agachar e pular, ele alarga: justo no corpo, o manequim fura a cintura e o decote
    if (f < cai) { const [p, u] = pulo(sai, casa, chao, f); return { p, ry: lerp(giro, 0.5, u), pose: { abre: u < 0.5 ? -0.22 * smooth(u * 5) : 0.35 * smooth((u - 0.5) * 3) }, e: u < 0.5 ? [lerp(1.27, 1.32, smooth(u * 9)), 1.05] : [lerp(1.3, 1, smooth((u - 0.55) / 0.3)), 1], ver: true, solto: true }; }
    if (f < some) { const p = onde(ida, f), q = onde(ida, f + 3), fo = f >= ida[0][0] ? 1 : 0, fs = soma(ida, f) * 9.5, alvo = Math.atan2(q[0] - p[0], q[2] - p[2] || -1); return { p: [p[0], 0.05 * Math.abs(Math.sin(fs)) * fo, p[2]], ry: lerp(0.5, alvo, smooth((f - cai) / 9)), pose: { passo: fs, forca: fo, quadril: 0.055 * Math.sin(fs) * fo, lado: -0.09 * Math.sin(fs - 0.7) * fo, tras: 0.12 * fo, inclina: 0.1 * fo }, e: f < cai + 10 ? achata(f, cai, 0.22, 10) : [1, 1], ver: true, solto: true }; }
    if (!volta || f < volta[0][0]) return { p: casa, ry: giro, pose: {}, e: [1, 1], ver: false, solto: false };
    if (f < salta) { const p = onde(volta, f), q = onde(volta, Math.min(f + 2, salta - 2)), ag = smooth((f - salta + 4) / 4), fs = soma(volta, f) * 7; return { p: [p[0], 0.12 * Math.abs(Math.sin(fs)), p[2]], ry: f < salta - 4 ? Math.atan2(q[0] - p[0], q[2] - p[2] || 0.01) : 0.1, pose: { passo: fs, forca: 1.5, lado: 0.07 * Math.sin(fs), tras: 0.34 * (1 - ag), inclina: 0.24 * (1 - ag), abre: 0.1 }, e: [1 + 0.1 * ag, 1 - 0.2 * ag], ver: true, solto: true }; }
    if (f < pousa) { const [p, u] = pulo(salta, volta[volta.length - 1][1], casa, f); return { p, ry: lerp(0.1, giro, u), pose: { abre: u < 0.5 ? -0.24 * smooth(u * 5) : 0.42 * smooth((u - 0.5) * 3) }, e: u < 0.5 ? [0.94, 1.1] : [lerp(1, 1.32, smooth((u - 0.5) / 0.2)), 1], ver: true, solto: true }; }
    const t = f - pousa, ac = achata(f, pousa, 0.09, 14); return { p: casa, ry: giro, pose: { lado: 0.1 * Math.exp(-t / 16) * Math.sin(t * 0.42), quadril: 0.03 * Math.exp(-t / 16) * Math.sin(t * 0.42 + 0.8), abre: 0.1 * Math.exp(-t / 9) }, e: [ac[0] + 0.32 * (1 - smooth(t / 7)), ac[1]], ver: true, solto: t < 30 };
  };
  return { pousos: volta ? [cai, pousa] : [cai], salta, andado: (f: number, r: "ida" | "volta" = "ida") => soma(r === "ida" ? ida : volta ?? ida, f), posar: (f: number) => { const q = em(f); v.g.visible = q.ver; v.g.position.set(...q.p); v.g.rotation.y = q.ry; v.g.scale.set(q.e[0], q.e[1], q.e[0]); v.pose(q.pose); return { p: q.p, solto: q.solto, ver: q.ver, alto: q.e[1], largo: q.e[0] * (1 + 0.45 * Math.max(0, q.pose.abre ?? 0)) - 1, lado: q.pose.lado ?? 0 }; } };
};
/** o busto de costura no pedestal: o vestido de `alto` m encaixa com a barra em `barra`. Pivô no chão */
export const manequim = (alto = 1.24, barra = 0.14, o: { cor?: string; tinta?: boolean } = {}) => {
  const g = new THREE.Group(), C = CORTES_VESTIDO.reto, pano = new THREE.MeshStandardMaterial({ color: o.cor ?? "#e9d9bd", roughness: 0.9 }), lat = new THREE.MeshStandardMaterial({ color: "#c79a4b", roughness: 0.3, metalness: 0.75 }), mad = new THREE.MeshStandardMaterial({ color: "#6e4327", roughness: 0.5 });
  const N = 64, pts: number[] = [], idx: number[] = [], L: [number, number, number][] = []; for (let j = 0; j <= 30; j++) { const t = 0.5 + (j / 30) * 0.5, [a, b] = noCorte(C, t); L.push([t * alto, a * 0.93, b * 0.93]); }
  L.unshift([0.5 * alto - 0.03, 0.17, 0.14]); L.push([alto + 0.05, 0.185, 0.12], [alto + 0.09, 0.14, 0.095], [alto + 0.12, 0.075, 0.07], [alto + 0.2, 0.062, 0.062]);
  L.forEach(([y, a, b]) => { for (let i = 0; i <= N; i++) { const q = (i / N) * Math.PI * 2; pts.push(a * Math.sin(q), y, b * Math.cos(q)); } }); for (let j = 0; j < L.length - 1; j++) for (let i = 0; i < N; i++) { const k = j * (N + 1) + i; idx.push(k, k + 1, k + N + 2, k, k + N + 2, k + N + 1); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3)); geo.setIndex(idx); geo.computeVertexNormals();
  const add = (gm: THREE.BufferGeometry, m: THREE.Material, p: V3) => { const x = new THREE.Mesh(gm, m); x.position.set(...p); x.castShadow = true; g.add(x); return x; };
  add(geo, pano, [0, barra, 0]); add(new THREE.CylinderGeometry(0.064, 0.064, 0.022, 32), mad, [0, barra + alto + 0.21, 0]); add(new THREE.SphereGeometry(0.034, 24, 16), lat, [0, barra + alto + 0.245, 0]);
  add(new THREE.CylinderGeometry(0.02, 0.02, 0.5 * alto + barra, 20), lat, [0, (0.5 * alto + barra) / 2, 0]); add(new THREE.CylinderGeometry(0.17, 0.2, 0.05, 48), mad, [0, 0.045, 0]); add(new THREE.CylinderGeometry(0.05, 0.075, 0.05, 32), lat, [0, 0.09, 0]);
  if (o.tinta === false) g.traverse((x) => x.layers.set(NOINK));
  return g;
};
/** uma arara de latão, com um vestido por cor, de lado. `balanca(f)` mexe os vestidos. Pivô no chão, no meio */
export const arara = (cores: [string, string, number][], o: { largura?: number; altura?: number; tinta?: boolean } = {}) => {
  const L = o.largura ?? 1.6, A = o.altura ?? 1.82, g = new THREE.Group(), lat = new THREE.MeshStandardMaterial({ color: "#cfa255", roughness: 0.28, metalness: 0.75 }), mad = new THREE.MeshStandardMaterial({ color: "#7a4c2c", roughness: 0.55 });
  const tubo = (a: V3, b: V3, r: number, m: THREE.Material) => { const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), x = new THREE.Mesh(new THREE.CylinderGeometry(r, r, d.length(), 16), m); x.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); x.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); x.castShadow = true; g.add(x); };
  tubo([-L / 2, A, 0], [L / 2, A, 0], 0.024, lat); for (const s of [-1, 1]) { tubo([s * L / 2, 0.05, 0], [s * L / 2, A, 0], 0.024, lat); tubo([s * L / 2, 0.05, -0.26], [s * L / 2, 0.05, 0.26], 0.024, lat); const b = new THREE.Mesh(new THREE.SphereGeometry(0.042, 20, 14), lat); b.position.set(s * L / 2, A, 0); g.add(b); }
  const itens = cores.map(([cor, corte, alto], i) => {
    const h = new THREE.Group(), v = vestidoFesta(cor, { corte, alto, pregas: 9 }); v.g.position.y = -0.2 - alto; v.g.scale.set(0.92, 1, 0.42); h.add(v.g); h.position.set(-L / 2 + 0.17 + (i * (L - 0.34)) / Math.max(1, cores.length - 1), A, 0); h.rotation.y = Math.PI / 2 + ((i * 37) % 7 - 3) * 0.035; g.add(h);
    const gan = new THREE.Mesh(new THREE.TorusGeometry(0.035, 0.007, 8, 20, Math.PI * 1.5), lat); gan.position.set(0, 0.0, 0); gan.rotation.set(0, Math.PI / 2, 0); h.add(gan); const br = new THREE.Mesh(new RoundedBoxGeometry(0.36, 0.028, 0.03, 3, 0.012), mad); br.position.y = -0.115; h.add(br); const ha = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 0.08, 10), lat); ha.position.y = -0.07; h.add(ha);
    return h;
  });
  g.traverse((x) => { if (o.tinta === false) x.layers.set(NOINK); });
  return { g, itens, balanca: (f: number, forca = 1) => itens.forEach((h, i) => { h.rotation.z = 0.012 * forca * Math.sin(f * 0.05 + i * 1.3); h.rotation.x = 0.02 * forca * Math.sin(f * 0.043 + i * 0.9); }) };
};
/**
 * A loja de vestidos de festa, no fim da tarde: parede sálvia com molduras, piso de madeira em espinha, tapete redondo, o letreiro dourado,
 * a porta de vidro que abre para a rua dourada (com o sino), o espelho de lâmpadas, o provador de veludo, duas araras e dois manequins vestidos.
 *  - `letreiro`: o nome na parede; `placa`: o aviso da porta; `araras`: [cor, corte, altura] de cada vestido, da esquerda e da direita;
 *    `vestidos: false` tira os dois manequins do fundo.
 * Use com LOOKS.loja e `aoRaio: 0.6`. Devolve { grupo, posar(f), porta(k), sino(a), araras, PORTA }: `porta` vai de 0 (fechada) a 1 (aberta), e `sino`
 * é o ângulo do balanço (use uma mola depois de a porta mexer).
 */
export const lojaVestidos = (kit: Kit, o: { letreiro?: string; placa?: string; araras?: [[string, string, number][], [string, string, number][]]; vestidos?: boolean } = {}) => {
  const g = new THREE.Group(), R = rng(29), X = 3.7, Z = -3.2, A = 4.1, PX = 0.78, PL = 1.16, PA = 2.42;
  const plano = (w: number, h: number, mat: THREE.Material, p: V3, rot: V3 = [0, 0, 0], pai: THREE.Object3D = g) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(...p); m.rotation.set(...rot); m.layers.set(NOINK); pai.add(m); return m; };
  const bloco = (w: number, h: number, d: number, mat: THREE.Material, p: V3, pai: THREE.Object3D = g, r = 0.012) => { const m = new THREE.Mesh(r ? new RoundedBoxGeometry(w, h, d, 3, r) : new THREE.BoxGeometry(w, h, d), mat); m.position.set(...p); m.layers.set(NOINK); pai.add(m); return m; };
  const cor = (k: string, rough = 0.6, metal = 0) => new THREE.MeshStandardMaterial({ color: k, roughness: rough, metalness: metal });
  const lat = cor("#cfa255", 0.28, 0.75), creme = cor("#cdbf9f", 0.7), mad = cor("#5a3622", 0.5);
  // o piso de madeira em espinha
  const piso = tex(1024, 1024, (c) => {
    c.fillStyle = "#6b4529"; c.fillRect(0, 0, 1024, 1024); const l = 64, q = 256;
    for (let y = -4; y < 24; y++) for (let x = -1; x < 5; x++) for (const s of [0, 1]) { const v = 0.8 + R() * 0.38; c.save(); c.translate(x * q + (s ? q / 2 : 0), y * l + (s ? 0 : 0)); c.transform(1, s ? -0.5 : 0.5, 0, 1, 0, s ? 64 : 0); c.fillStyle = `rgb(${[134, 88, 54].map((n) => Math.round(n * v)).join(",")})`; c.fillRect(1.5, 1.5, q / 2 - 3, l - 3); c.fillStyle = "rgba(50,24,8,0.10)"; for (let k = 0; k < 4; k++) c.fillRect(0, R() * l, q / 2, 2.5); c.restore(); }
  }); piso.wrapS = piso.wrapT = THREE.RepeatWrapping; piso.repeat.set(5, 6.6);
  plano(2 * X, 10, new THREE.MeshStandardMaterial({ map: piso, roughness: 0.45 }), [0, 0, Z + 5], [-Math.PI / 2, 0, 0]).receiveShadow = true;
  // a parede sálvia, com molduras e rodapé
  const mapa = (w: number, h: number, molduras: number, y0 = 0) => tex(Math.round(w * 260), Math.round(h * 260), (c) => {
    const W = w * 260, H = h * 260, r2 = rng(7 + Math.round(w * 10)); c.fillStyle = "#567a6c"; c.fillRect(0, 0, W, H);
    for (let i = 0; i < 3000 * w; i++) { c.fillStyle = `rgba(${r2() > 0.5 ? "235,255,240" : "0,20,10"},${0.01 + r2() * 0.02})`; c.fillRect(r2() * W, r2() * H, 4, 4); }
    const e = c.createLinearGradient(0, 0, 0, H * 0.5); e.addColorStop(0, "rgba(14,30,24,0.6)"); e.addColorStop(1, "rgba(14,30,24,0)"); c.fillStyle = e; c.fillRect(0, 0, W, H * 0.5);
    if (molduras) { const u = W / molduras; for (let i = 0; i < molduras; i++) for (const [a, b] of [[0.27, 1.0], [1.22, 3.55]]) { const yb = H - (b - y0) * 260, yt = H - (a - y0) * 260; c.lineWidth = 15; c.strokeStyle = "#7d9c8c"; c.strokeRect(i * u + 34, yb, u - 68, yt - yb); c.lineWidth = 5; c.strokeStyle = "rgba(20,44,36,0.55)"; c.strokeRect(i * u + 43, yb + 9, u - 86, yt - yb - 18); } }
    if (!y0) { c.fillStyle = "#cdbf9f"; c.fillRect(0, H - 40, W, 40); c.fillStyle = "rgba(60,40,20,0.35)"; c.fillRect(0, H - 40, W, 4); }
  });
  const parede = (w: number, h: number, p: V3, ry: number, n: number, y0 = 0) => { plano(w, h, new THREE.MeshStandardMaterial({ map: mapa(w, h, n, y0), roughness: 0.78 }), p, [0, ry, 0]).receiveShadow = true; };
  const e0 = -X, e1 = PX - PL / 2, d0 = PX + PL / 2, d1 = X; parede(e1 - e0, A, [(e0 + e1) / 2, A / 2, Z], 0, 3); parede(d1 - d0, A, [(d0 + d1) / 2, A / 2, Z], 0, 2); parede(PL, A - PA, [PX, PA + (A - PA) / 2, Z], 0, 0, PA);
  parede(10, A, [-X, A / 2, Z + 5], Math.PI / 2, 8); parede(10, A, [X, A / 2, Z + 5], -Math.PI / 2, 8);
  plano(2 * X, 10, cor("#26332d", 1), [0, A, Z + 5], [Math.PI / 2, 0, 0]); bloco(2 * X, 0.16, 0.12, creme, [0, A - 0.08, Z + 0.06]); bloco(2 * X, 0.05, 0.18, creme, [0, A - 0.19, Z + 0.09]);
  // a rua atrás da porta: o fim da tarde
  const rua = tex(900, 1100, (c) => {
    const e = c.createLinearGradient(0, 0, 0, 760); e.addColorStop(0, "#e88f5a"); e.addColorStop(0.45, "#ffc277"); e.addColorStop(1, "#ffe6ae"); c.fillStyle = e; c.fillRect(0, 0, 900, 1100); const r3 = rng(12);
    const s = c.createRadialGradient(520, 520, 10, 520, 520, 380); s.addColorStop(0, "rgba(255,250,220,1)"); s.addColorStop(0.2, "rgba(255,240,190,0.8)"); s.addColorStop(1, "rgba(255,220,150,0)"); c.fillStyle = s; c.fillRect(0, 0, 900, 1100);
    for (let i = 0; i < 6; i++) { const x = i * 160 - 30, a = 150 + r3() * 190; c.fillStyle = ["#b5684a", "#8f5a52", "#c07a4e", "#7d5658", "#a8634c", "#94605a"][i]; c.fillRect(x, 830 - a, 152, a); for (let q = 0; q < 8; q++) { c.fillStyle = r3() > 0.35 ? "#ffdf9a" : "#5b3a40"; c.fillRect(x + 24 + (q % 2) * 62, 830 - a + 34 + Math.floor(q / 2) * 82, 40, a > 40 + Math.floor(q / 2) * 82 + 50 ? 50 : 0); } }
    c.fillStyle = "#c9a07c"; c.fillRect(0, 830, 900, 60); c.fillStyle = "#8a6a62"; c.fillRect(0, 890, 900, 210); c.fillStyle = "rgba(255,226,160,0.5)"; for (let i = 0; i < 6; i++) c.fillRect(i * 190 - 20, 975, 110, 16);
  }); plano(4.4, 4.4, new THREE.MeshBasicMaterial({ map: rua, color: "#e6d2bc", fog: false }), [PX, 1.75, Z - 2.6]); plano(4.4, 2.6, cor("#a98468", 0.9), [PX, 0, Z - 1.3], [-Math.PI / 2, 0, 0]);
  // a porta de vidro, o batente e o sino
  for (const s of [-1, 1]) bloco(0.12, PA + 0.1, 0.22, creme, [PX + s * (PL / 2 + 0.04), PA / 2, Z + 0.02]); bloco(PL + 0.34, 0.16, 0.24, creme, [PX, PA + 0.06, Z + 0.02]);
  const por = new THREE.Group(); por.position.set(PX + PL / 2 - 0.03, 0, Z + 0.02); g.add(por); const w = PL - 0.08;
  for (const x of [-0.055, -w + 0.055]) bloco(0.11, PA - 0.04, 0.07, mad, [x, PA / 2, 0], por); bloco(w, 0.13, 0.07, mad, [-w / 2, PA - 0.085, 0], por); bloco(w, 0.42, 0.07, mad, [-w / 2, 0.23, 0], por);
  const vid = plano(w - 0.2, PA - 0.6, new THREE.MeshStandardMaterial({ color: "#fff0d0", transparent: true, opacity: 0.13, roughness: 0.1, depthWrite: false }), [-w / 2, 1.36, 0.005], [0, 0, 0], por); void vid;
  const pl = tex(512, 210, (c) => { c.fillStyle = "#f4e9d0"; c.beginPath(); c.roundRect(4, 4, 504, 202, 30); c.fill(); c.strokeStyle = "#b9893c"; c.lineWidth = 10; c.stroke(); c.fillStyle = "#3b5a4e"; c.font = '900 104px "Inter"'; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(o.placa ?? "ABERTO", 256, 112, 440); });
  plano(0.5, 0.205, new THREE.MeshStandardMaterial({ map: pl, transparent: true, roughness: 0.7 }), [-w / 2, 1.62, 0.05], [0, 0, 0], por);
  const mac = new THREE.Mesh(new THREE.CapsuleGeometry(0.022, 0.26, 6, 16), lat); mac.position.set(-w + 0.06, 1.12, 0.08); mac.layers.set(NOINK); por.add(mac);
  const sino = new THREE.Group(); sino.position.set(PX - 0.32, PA - 0.03, Z + 0.24); g.add(sino); const cs = new THREE.Mesh(new THREE.LatheGeometry([[0.018, 0], [0.05, -0.03], [0.062, -0.1], [0.092, -0.15]].map(([a, b]) => new THREE.Vector2(a, b)), 32), new THREE.MeshStandardMaterial({ color: "#e0b256", roughness: 0.25, metalness: 0.75, side: THREE.DoubleSide })), bs = new THREE.Mesh(new THREE.SphereGeometry(0.026, 16, 12), lat); bs.position.y = -0.155; sino.add(cs, bs); bloco(0.03, 0.03, 0.22, lat, [PX - 0.32, PA + 0.0, Z + 0.16], g, 0.008); sino.traverse((x) => x.layers.set(NOINK));
  // o letreiro dourado
  const lt = tex(1800, 300, (c) => { c.textAlign = "center"; c.textBaseline = "middle"; c.font = '900 176px "Inter"'; const t = o.letreiro ?? "VESTIDOS DE FESTA", q = Math.min(1, 1740 / c.measureText(t).width); c.font = `900 ${176 * q}px "Inter"`; c.fillStyle = "rgba(20,30,24,0.6)"; c.fillText(t, 900, 158); const e = c.createLinearGradient(0, 70, 0, 230); e.addColorStop(0, "#fff0bd"); e.addColorStop(0.55, "#f0c56a"); e.addColorStop(1, "#c98f3a"); c.fillStyle = e; c.fillText(t, 900, 150); });
  plano(2.5, 0.417, new THREE.MeshBasicMaterial({ map: lt, transparent: true, fog: false }), [0.3, 3.02, Z + 0.09]);
  // o espelho de lâmpadas, à direita
  const esp = new THREE.Group(); esp.position.set(2.35, 0, Z + 0.12); g.add(esp); const forma = (a: number, b: number) => { const s = new THREE.Shape(); s.moveTo(-a, 0); s.lineTo(-a, b); s.absarc(0, b, a, Math.PI, 0, true); s.lineTo(a, 0); s.closePath(); return s; };
  const mol = new THREE.Mesh(new THREE.ExtrudeGeometry(forma(0.56, 1.62), { depth: 0.08, bevelSize: 0.015, bevelThickness: 0.015, bevelSegments: 3, curveSegments: 40 }), lat); mol.position.y = 0.14; mol.layers.set(NOINK); esp.add(mol);
  const ref = tex(512, 1024, (c) => { const e = c.createLinearGradient(0, 0, 512, 1024); e.addColorStop(0, "#9db8ad"); e.addColorStop(0.5, "#dfe6d6"); e.addColorStop(1, "#86a294"); c.fillStyle = e; c.fillRect(0, 0, 512, 1024); c.filter = "blur(16px)"; for (const [k, x, q] of [["#c43a72", 90, 90], ["#e9a83a", 200, 80], ["#3a6fb0", 300, 90], ["#e7e0cf", 410, 90]] as [string, number, number][]) { c.fillStyle = k; c.beginPath(); c.moveTo(x - 22, 470); c.lineTo(x + 22, 470); c.lineTo(x + q / 2 + 14, 900); c.lineTo(x - q / 2 - 14, 900); c.fill(); } c.filter = "none"; c.fillStyle = "rgba(255,255,255,0.3)"; c.beginPath(); c.moveTo(60, 0); c.lineTo(190, 0); c.lineTo(0, 520); c.lineTo(0, 170); c.fill(); });
  const vg = new THREE.ShapeGeometry(forma(0.49, 1.6), 40), up = vg.attributes.position, uu = vg.attributes.uv as THREE.BufferAttribute; for (let i = 0; i < up.count; i++) uu.setXY(i, (up.getX(i) + 0.49) / 0.98, up.getY(i) / 2.09); const vi = new THREE.Mesh(vg, new THREE.MeshBasicMaterial({ map: ref, color: "#b9c0b0", fog: false })); vi.position.set(0, 0.19, 0.1); vi.layers.set(NOINK); esp.add(vi);
  const lamp = new THREE.MeshStandardMaterial({ color: "#fff0c8", emissive: new THREE.Color("#ffdf9c"), emissiveIntensity: 1.9 }); for (let i = 0; i < 13; i++) { const u = i / 12, a = Math.PI * u, p: V3 = u === 0 ? [-0.52, 1.0, 0.13] : u === 1 ? [0.52, 1.0, 0.13] : [-0.52 * Math.cos(a), 1.76 + 0.52 * Math.sin(a), 0.13], l = new THREE.Mesh(new THREE.SphereGeometry(0.042, 18, 12), lamp); l.position.set(...p); l.layers.set(NOINK); esp.add(l); }
  // o provador de veludo, à esquerda
  const vel = (n: number, w0: number, h0: number) => { const q = new THREE.PlaneGeometry(w0, h0, n * 10, 1), p = q.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, 0.055 * Math.sin(((p.getX(i) + w0 / 2) / w0) * n * Math.PI * 2)); q.computeVertexNormals(); return q; };
  const cv = new THREE.Mesh(vel(8, 1.25, 2.45), new THREE.MeshPhysicalMaterial({ color: "#7d2745", roughness: 0.8, sheen: 0.8, sheenColor: new THREE.Color("#e58aa8"), side: THREE.DoubleSide })); cv.position.set(-2.75, 1.27, Z + 0.3); cv.layers.set(NOINK); g.add(cv); const vara = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.5, 16), lat); vara.rotation.z = Math.PI / 2; vara.position.set(-2.75, 2.52, Z + 0.3); vara.layers.set(NOINK); g.add(vara);
  // a prateleira de caixas de chapéu, no alto, à direita, e os quadros, à esquerda
  bloco(1.5, 0.05, 0.36, mad, [2.35, 2.86, Z + 0.22]); [["#d9744f", 0.17, 0.2, 1.85], ["#e8d7a8", 0.2, 0.26, 2.27], ["#9b3f63", 0.16, 0.17, 2.7]].forEach(([k, r, h, x]) => { const c1 = new THREE.Mesh(new THREE.CylinderGeometry(r as number, r as number, h as number, 40), cor(k as string, 0.7)); c1.position.set(x as number, 2.885 + (h as number) / 2, Z + 0.24); c1.layers.set(NOINK); g.add(c1); const t = new THREE.Mesh(new THREE.CylinderGeometry((r as number) + 0.012, (r as number) + 0.012, 0.06, 40), creme); t.position.set(x as number, 2.885 + (h as number), Z + 0.24); t.layers.set(NOINK); g.add(t); });
  const figurino = (k: string, k2: string) => tex(420, 560, (c) => { c.fillStyle = "#efe3c8"; c.fillRect(0, 0, 420, 560); c.fillStyle = k; c.beginPath(); c.moveTo(170, 150); c.lineTo(250, 150); c.quadraticCurveTo(262, 220, 236, 262); c.quadraticCurveTo(330, 400, 350, 490); c.lineTo(70, 490); c.quadraticCurveTo(90, 400, 184, 262); c.quadraticCurveTo(158, 220, 170, 150); c.fill(); c.fillStyle = k2; c.fillRect(180, 250, 60, 18); c.strokeStyle = "#3a2a20"; c.lineWidth = 6; c.beginPath(); c.arc(210, 96, 30, 0, 7); c.stroke(); });
  [[-1.98, 2.5, "#c8a03a", "#7d2745"], [-1.34, 2.68, "#7d2745", "#e8c25a"]].forEach(([x, y, a, b]) => { bloco(0.5, 0.64, 0.05, lat, [x as number, y as number, Z + 0.03]); plano(0.42, 0.56, new THREE.MeshStandardMaterial({ map: figurino(a as string, b as string), roughness: 0.8 }), [x as number, y as number, Z + 0.062]); });
  // as luminárias de globo
  for (const [x, z, y] of [[-1.5, -1.9, 3.05], [0.05, -2.3, 3.42], [1.75, -1.9, 3.1]]) { const gl = new THREE.Mesh(new THREE.SphereGeometry(0.15, 32, 20), new THREE.MeshStandardMaterial({ color: "#fff1d2", emissive: new THREE.Color("#ffdca0"), emissiveIntensity: 1.15 })); gl.position.set(x, y, z); gl.layers.set(NOINK); g.add(gl); const ca = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.07, 0.07, 24), lat); ca.position.set(x, y + 0.16, z); ca.layers.set(NOINK); g.add(ca); const fi = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, A - y - 0.18, 10), lat); fi.position.set(x, (A + y + 0.18) / 2, z); fi.layers.set(NOINK); g.add(fi); }
  // as araras e os manequins vestidos do fundo
  const a1 = arara(o.araras?.[0] ?? [["#f0b63a", "reto", 1.3], ["#c23b5e", "princesa", 1.2], ["#2f7fb8", "sereia", 1.34], ["#f2e4d0", "princesa", 1.25], ["#3f9a6a", "reto", 1.32], ["#8a4fa8", "sereia", 1.28], ["#e2663f", "reto", 1.22]], { largura: 1.75 }); a1.g.position.set(-1.95, 0, -1.75); a1.g.rotation.y = 0.38; g.add(a1.g);
  const a2 = arara(o.araras?.[1] ?? [["#2f6fa8", "reto", 1.3], ["#f0cf5a", "sereia", 1.26], ["#a63a86", "princesa", 1.22], ["#efe0cc", "reto", 1.34], ["#2f8f86", "sereia", 1.3], ["#c8402f", "princesa", 1.2], ["#5a4fa0", "reto", 1.28]], { largura: 1.75 }); a2.g.position.set(2.2, 0, -1.45); a2.g.rotation.y = -0.34; g.add(a2.g);
  const vx = (k: string, corte: string, p: V3, ry: number, laco?: string) => { const m = manequim(1.24, 0.14), v = vestidoFesta(k, { corte, laco }); v.g.position.y = 0.14; const q = new THREE.Group(); q.add(m, v.g); q.position.set(...p); q.rotation.y = ry; g.add(q); return q; };
  if (o.vestidos !== false) { vx("#2f9a78", "sereia", [-1.05, 0, -2.6], 0.25, "#e8c25a"); vx("#f0a93a", "princesa", [3.05, 0, -2.35], -0.5); }
  const pv = peca(kit, "vaso_planta", { escala: 1.05 }); pv.position.set(1.72, 0, -2.85); pv.traverse((x) => { x.layers.set(NOINK); }); g.add(pv);
  // o tapete redondo
  const tp = tex(1024, 1024, (c) => { c.clearRect(0, 0, 1024, 1024); [["#d8c7a2", 508], ["#2b4058", 470], ["#d8c7a2", 440], ["#3a5674", 420]].forEach(([k, r]) => { c.fillStyle = k as string; c.beginPath(); c.arc(512, 512, r as number, 0, 7); c.fill(); }); const r4 = rng(3); for (let i = 0; i < 9000; i++) { const a = r4() * 6.3, q = r4() * 505; c.fillStyle = `rgba(${r4() > 0.5 ? "255,240,220" : "40,0,20"},0.05)`; c.fillRect(512 + q * Math.cos(a), 512 + q * Math.sin(a), 5, 5); } }), tm = plano(3.3, 3.3, new THREE.MeshStandardMaterial({ map: tp, transparent: true, roughness: 0.95 }), [0, 0.006, 0.05], [-Math.PI / 2, 0, 0]); tm.receiveShadow = true;
  g.traverse((x) => { const m = x as THREE.Mesh; if (m.isMesh && m.layers.isEnabled(NOINK)) m.castShadow = false; });
  const lp = (k: string, i: number, d: number, p: V3) => { const l = new THREE.PointLight(k, i, d, 1.4); l.position.set(...p); g.add(l); }; lp("#ffd9a0", 4.2, 4.6, [0, 2.9, -1.9]); lp("#ffb562", 6, 3.6, [PX, 1.6, Z + 0.5]); lp("#ffe2b0", 3.4, 3.2, [2.35, 1.8, -2.3]); lp("#ffd2a0", 3.2, 3.4, [-1.9, 2.4, -1.3]);
  const poeira = new PoeiraNoAr([[0.6, 0, -2.0], [-0.6, 0, -0.9]], { porCentro: 16, raio: 1.1, altura: 2.6, cor: "#ffe3ae" }); g.add(poeira.grupo);
  return { grupo: g, araras: [a1, a2], PORTA: [PX, 0, Z] as V3, porta: (k: number) => { por.rotation.y = -1.35 * k; }, sino: (a: number) => { sino.rotation.z = a; bs.position.x = -a * 0.06; }, posar: (f: number) => { poeira.posar(f); a1.balanca(f); a2.balanca(f + 40); } };
};
// ---- os objetos da loja, que servem em qualquer cena
/** desenho num canvas que troca só quando a chave muda */
const telaDaLoja = (W: number, H: number, d: (c: CanvasRenderingContext2D, W: number, H: number) => void) => {
  const k = document.createElement("canvas"); k.width = Math.round(W); k.height = Math.round(H); const c = k.getContext("2d")!, t = new THREE.CanvasTexture(k); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16;
  let ch = ""; const pinta = (q: string, x: typeof d) => { if (q === ch) return; ch = q; c.clearRect(0, 0, W, H); x(c, W, H); t.needsUpdate = true; }; pinta("inicio", d); return { tex: t, pinta };
};
const escLoja = (c: CanvasRenderingContext2D, t: string, x: number, y: number, px: number, l: number, cor: string, al: CanvasTextAlign = "center", peso = 900) => { c.fillStyle = cor; c.textAlign = al; c.textBaseline = "middle"; c.font = `${peso} ${px}px "Inter"`; const w = c.measureText(t).width; if (w > l) c.font = `${peso} ${(px * l) / w}px "Inter"`; c.fillText(t, x, y); };
const caixaLoja = (c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number, cor: string) => { c.fillStyle = cor; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const peLoja = (g: THREE.BufferGeometry, m: THREE.Material, p: V3, pai: THREE.Object3D) => { const x = new THREE.Mesh(g, m); x.position.set(...p); x.castShadow = x.receiveShadow = true; pai.add(x); return x; };
const corLoja = (k: string, rough = 0.6, metal = 0) => new THREE.MeshStandardMaterial({ color: k, roughness: rough, metalness: metal });
/**
 * A etiqueta de papelão com um valor que sobe e trava, 0,42 x 0,6 m, com o cordão. Pivô no furo.
 *  - `titulo`: em cima ("MULTA"); `dia(n)`: a linha grande; `valor(n)`: o que vai no visor depois de n passos; `casas`: quantos passos até travar;
 *    `limite`: o escrito da placa vermelha.
 * `contar(n, valor, forca, trava)`: `n` vai para `dia`; `valor` de 0 a `casas` (com fração, o número rola); depois de travar, `forca` (0 a 0,3) é o número
 * tentando subir; `trava` (0 a 1) mostra a placa. `escrever(chave, desenho)` troca tudo. `prender(q, camera, balanco)` a pendura na cintura do vestido, virada
 * para a câmera: `q` é o que o `posar` do vestidoQueAnda devolve.
 */
export const etiquetaValor = (o: { titulo?: string; dia?: (n: number) => string; valor?: (n: number) => string; casas?: number; limite?: string } = {}) => {
  const l = 0.42, a = 0.6, N = o.casas ?? 5, dia = o.dia ?? ((n: number) => `DIA ${n}`), val = o.valor ?? ((n: number) => `R$ ${n * 10}`), raiz = new THREE.Group(), g = new THREE.Group(), s = new THREE.Shape(), q = l * 0.24, W0 = l / 2; raiz.add(g);
  s.moveTo(-W0, -a); s.lineTo(W0, -a); s.lineTo(W0, -q); s.lineTo(W0 - q, 0); s.lineTo(-W0 + q, 0); s.lineTo(-W0, -q); s.closePath(); const fu = new THREE.Path(); fu.absarc(0, -l * 0.115, l * 0.045, 0, Math.PI * 2, true); s.holes.push(fu);
  peLoja(new THREE.ExtrudeGeometry(s, { depth: 0.012, bevelSize: 0.006, bevelThickness: 0.004, bevelSegments: 3, curveSegments: 24 }), corLoja("#e9cf9d", 0.85), [0, l * 0.115, -0.006], g);
  const desenho = (n: number, v: number, forca: number, trava: number) => (c: CanvasRenderingContext2D, W: number, H: number) => {
    escLoja(c, o.titulo ?? "MULTA", W / 2, H * 0.215, W * 0.15, W * 0.8, "#7a4a26"); escLoja(c, dia(n), W / 2, H * 0.36, W * 0.27, W * 0.86, "#3a2116");
    const x0 = W * 0.08, y0 = H * 0.46, w = W * 0.84, h = H * 0.23; caixaLoja(c, x0, y0, w, h, W * 0.05, "#2a1a16"); c.save(); c.beginPath(); c.roundRect(x0, y0, w, h, W * 0.05); c.clip();
    const b = Math.min(N, Math.floor(v)), sob = v >= N ? forca : v - b; for (const [k, d] of [[b, 0], [b + 1, 1]]) escLoja(c, val(k), W / 2, y0 + h * (0.53 + d - sob), W * 0.25, w * 0.88, v >= N && d === 0 ? "#ff8a70" : "#ffe9b8");
    const e = c.createLinearGradient(0, y0, 0, y0 + h); e.addColorStop(0, "rgba(0,0,0,0.6)"); e.addColorStop(0.25, "rgba(0,0,0,0)"); e.addColorStop(0.78, "rgba(0,0,0,0)"); e.addColorStop(1, "rgba(0,0,0,0.6)"); c.fillStyle = e; c.fillRect(x0, y0, w, h); c.restore();
    const u = w / N; for (let i = 0; i < N; i++) { const k = clamp01(v - i); caixaLoja(c, x0 + i * u + 5, H * 0.735, u - 10, H * 0.06, 12, "#cbb58c"); if (k > 0) caixaLoja(c, x0 + i * u + 5, H * 0.735, (u - 10) * k, H * 0.06, 12, "#d8412f"); }
    if (trava > 0) { const p = w * lerp(0.6, 1, trava); caixaLoja(c, W / 2 - p / 2, H * 0.825, p, H * 0.115, W * 0.04, "#d8412f"); if (trava > 0.6) escLoja(c, o.limite ?? "LIMITE", W / 2, H * 0.886, W * 0.15, w * 0.85, "#fff3df"); }
  };
  const t = telaDaLoja(1050, 1500, desenho(1, 0, 0, 0)), p = peLoja(new THREE.PlaneGeometry(l, a), new THREE.MeshStandardMaterial({ map: t.tex, transparent: true, roughness: 0.85, polygonOffset: true, polygonOffsetFactor: -2 }), [0, l * 0.115 - a / 2, 0.014], g); p.castShadow = false; p.layers.set(NOINK);
  const fio = new THREE.Mesh(new THREE.BufferGeometry(), corLoja("#7a4a26", 0.8)); fio.layers.set(NOINK); raiz.add(fio);
  return { g: raiz, etiqueta: g, contar: (n: number, v: number, forca = 0, trava = 0) => t.pinta(`${n}|${v.toFixed(2)}|${forca.toFixed(2)}|${trava.toFixed(2)}`, desenho(n, v, forca, trava)), escrever: (ch: string, d: (c: CanvasRenderingContext2D, W: number, H: number) => void) => t.pinta(ch, d),
    prender: (q: { p: V3; solto: boolean; ver: boolean; alto: number; largo: number; lado: number }, camera: V3, balanco = 0) => { raiz.visible = q.ver; const az = Math.atan2(camera[0] - q.p[0], camera[2] - q.p[2]), hy = q.p[1] + 0.8 * q.alto, r = 0.31 + 0.42 * q.largo + (q.solto ? 0.05 : 0), A = new THREE.Vector3(q.p[0] + 0.165 * Math.sin(az), hy, q.p[2] + 0.165 * Math.cos(az)), B = new THREE.Vector3(q.p[0] + q.lado * 0.7 + r * Math.sin(az), hy - 0.09, q.p[2] + r * Math.cos(az)); g.position.copy(B); g.rotation.set(-0.5 - 0.35 * Math.max(0, q.largo), az, balanco, "YXZ"); fio.geometry.dispose(); fio.geometry = new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(A, A.clone().add(B).multiplyScalar(0.5).add(new THREE.Vector3(0, -0.015, 0)), B), 14, 0.0065, 8); } };
};
/** um carimbo de cabo torneado, com a palavra na frente (uma ou duas linhas): 0,37 x 0,2 x 0,44 m. Pivô na borracha */
export const carimboPalavra = (cor: string, borracha: string, linhas: string[]) => {
  const g = new THREE.Group(), lat = corLoja("#d2a24c", 0.28, 0.75), nog = new THREE.MeshPhysicalMaterial({ color: "#6b3f24", roughness: 0.35, clearcoat: 0.7 });
  peLoja(new RoundedBoxGeometry(0.33, 0.03, 0.17, 3, 0.008), corLoja(borracha, 0.85), [0, 0.015, 0], g); peLoja(new RoundedBoxGeometry(0.37, 0.16, 0.2, 5, 0.03), new THREE.MeshPhysicalMaterial({ color: cor, roughness: 0.4, clearcoat: 0.7 }), [0, 0.105, 0], g);
  peLoja(new THREE.CylinderGeometry(0.052, 0.07, 0.035, 36), lat, [0, 0.2, 0], g); peLoja(new THREE.LatheGeometry([[0, 0.2], [0.04, 0.205], [0.03, 0.25], [0.027, 0.29], [0.05, 0.325], [0.072, 0.365], [0.066, 0.405], [0.035, 0.43], [0, 0.435]].map(([a, b]) => new THREE.Vector2(a, b)), 40), nog, [0, 0, 0], g);
  const t = tex(1040, 400, (c) => { c.strokeStyle = "rgba(255,248,230,0.9)"; c.lineWidth = 12; c.beginPath(); c.roundRect(16, 16, 1008, 368, 40); c.stroke(); linhas.forEach((x, i) => escLoja(c, x, 520, 400 * (0.53 + (i - (linhas.length - 1) / 2) * 0.4), linhas.length > 1 ? 152 : 200, 894, "#fff8e6")); }), p = peLoja(new THREE.PlaneGeometry(0.325, 0.125), new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: 0.6 }), [0, 0.105, 0.1022], g); p.castShadow = false; p.layers.set(NOINK); return g;
};
/** um tablet com a lista já marcada e um botão enorme (`botao`: uma ou duas linhas), 0,51 x 0,57 m, em pé, com o pivô no centro. `brilhar(k)` acende a volta do botão. O centro do botão fica em y -0,117 */
export const tabletBotao = (o: { titulo?: string; itens?: string[]; botao?: string[] } = {}) => {
  const l = 0.46, a = 0.52, B = o.botao ?? ["APROVAR"], g = new THREE.Group(); peLoja(new RoundedBoxGeometry(l + 0.05, a + 0.05, 0.026, 5, 0.012), corLoja("#2b2b30", 0.75), [0, 0, 0], g);
  const d = (k: number) => (c: CanvasRenderingContext2D, W: number, H: number) => {
    c.fillStyle = "#f7f0e2"; c.fillRect(0, 0, W, H); caixaLoja(c, 0, 0, W, H * 0.17, 0, "#2f4b41"); escLoja(c, o.titulo ?? "PLANO", W / 2, H * 0.09, H * 0.085, W * 0.86, "#fff6e2");
    (o.itens ?? []).slice(0, 4).forEach((t, i) => { const x = W * (i % 2 ? 0.55 : 0.09), y = H * (0.27 + Math.floor(i / 2) * 0.125), q = H * 0.038, cx = x + H * 0.036; caixaLoja(c, x, y - H * 0.036, H * 0.072, H * 0.072, 10, "#3f9a6a"); c.strokeStyle = "#fffdf4"; c.lineWidth = q * 0.26; c.lineCap = c.lineJoin = "round"; c.beginPath(); c.moveTo(cx - q * 0.45, y); c.lineTo(cx - q * 0.1, y + q * 0.34); c.lineTo(cx + q * 0.5, y - q * 0.38); c.stroke(); escLoja(c, t, x + H * 0.105, y + 2, H * 0.072, W * 0.32, "#33261e", "left", 800); });
    const y = H * 0.725, h = H * 0.33, w = W * 0.86; caixaLoja(c, W / 2 - w / 2, y - h / 2 + 14, w, h, 60, "#9c4a2f"); caixaLoja(c, W / 2 - w / 2, y - h / 2, w, h, 60, "#d97757"); caixaLoja(c, W / 2 - w / 2 + 20, y - h / 2 + 14, w - 40, h * 0.2, 30, "rgba(255,255,255,0.22)");
    if (k > 0) { c.strokeStyle = `rgba(255,240,205,${0.9 * k})`; c.lineWidth = 16; c.beginPath(); c.roundRect(W / 2 - w / 2 - 12, y - h / 2 - 12, w + 24, h + 24, 70); c.stroke(); }
    B.forEach((t, i) => escLoja(c, t, W / 2, y + h * (i - (B.length - 1) / 2) * 0.43 + h * 0.015, H * 0.12, w * 0.86, "#fffaf0"));
  }, t = telaDaLoja(1100, (1100 * a) / l, d(0)), p = peLoja(new THREE.PlaneGeometry(l, a), new THREE.MeshBasicMaterial({ map: t.tex, color: "#ded8cc" }), [0, 0, 0.0145], g); p.castShadow = false; p.layers.set(NOINK);
  return { g, brilhar: (k: number) => t.pinta(k.toFixed(2), d(k)) };
};
/** a mão que aponta, em tamanho de plano de perto. Pivô na ponta do dedo, que desce em -y; o braço sobe e vai para trás. `manga`: a cor da roupa */
export const maoAponta = (pele: string, manga: string, o: { punho?: string; unha?: string } = {}) => {
  const g = new THREE.Group(), m = corLoja(pele, 0.62), un = new THREE.MeshPhysicalMaterial({ color: o.unha ?? "#a32a4e", roughness: 0.3, clearcoat: 0.8 });
  const osso = (a: V3, b: V3, r: number, mt: THREE.Material = m) => { const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), x = peLoja(new THREE.CapsuleGeometry(r, d.length(), 10, 24), mt, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], g); x.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); return x; };
  osso([0, 0.034, 0], [0.004, 0.1, -0.012], 0.032); osso([0.004, 0.1, -0.012], [0.012, 0.2, -0.045], 0.035); const u = peLoja(new THREE.SphereGeometry(0.024, 20, 14), un, [0, 0.03, 0.024], g); u.scale.set(1.05, 1.4, 0.62);
  const pal = peLoja(new RoundedBoxGeometry(0.2, 0.18, 0.1, 8, 0.045), m, [0.075, 0.27, -0.065], g); pal.rotation.x = 0.25;
  for (let i = 0; i < 3; i++) { const x = 0.068 + i * 0.052, r = 0.031 - i * 0.002; osso([x, 0.225 + i * 0.006, -0.02], [x, 0.175 + i * 0.012, 0.012], r); osso([x, 0.175 + i * 0.012, 0.012], [x - 0.004, 0.19 + i * 0.01, -0.05], r * 0.94); }
  osso([-0.02, 0.27, -0.02], [0.02, 0.2, 0.032], 0.03); osso([0.02, 0.2, 0.032], [0.06, 0.185, 0.045], 0.027);
  osso([0.08, 0.33, -0.09], [0.1, 0.45, -0.16], 0.068); osso([0.1, 0.45, -0.16], [0.108, 0.48, -0.178], 0.09, corLoja(o.punho ?? "#efe3cc", 0.8)); osso([0.112, 0.52, -0.2], [0.2, 0.95, -0.46], 0.108, corLoja(manga, 0.85));
  return g;
};
/** a fita métrica no pescoço, com as pontas no peito: filha do `boneco_tronco`, no corpo médio (`y` e `z`: a gola e a frente da roupa) */
export const fitaMetrica = (y = 0.47, z = 0.2, x = 0.135) => {
  const g = new THREE.Group(), t = tex(128, 2048, (c) => { const W = 128, H = 2048; c.fillStyle = "#f2c53d"; c.fillRect(0, 0, W, H); for (let i = 0; i < 34; i++) { const yy = (i + 0.5) * (H / 34); c.fillStyle = "#4a3312"; c.fillRect(0, yy, i % 2 ? W * 0.34 : W * 0.56, 11); } });
  const m = new THREE.MeshStandardMaterial({ map: t, roughness: 0.55, side: THREE.DoubleSide }), L = 0.052;
  const faixa = (pts: V3[]) => { const cu = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), N = 60, ps: number[] = [], uv: number[] = [], id: number[] = []; for (let i = 0; i <= N; i++) { const p = cu.getPoint(i / N); for (const s of [0, 1]) { ps.push(p.x + (s - 0.5) * L, p.y, p.z); uv.push(s, i / N); } if (i < N) { const k = i * 2; id.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); } } const ge = new THREE.BufferGeometry(); ge.setAttribute("position", new THREE.Float32BufferAttribute(ps, 3)); ge.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); ge.setIndex(id); ge.computeVertexNormals(); const q = peLoja(ge, m, [0, 0, 0], g); q.layers.set(NOINK); };
  faixa([[-x, y + 0.03, z - 0.14], [-x, y + 0.028, z - 0.05], [-x * 1.03, y - 0.03, z + 0.012], [-x * 1.03, y - 0.16, z + 0.022], [-x, y - 0.33, z + 0.02]]); faixa([[x, y + 0.03, z - 0.14], [x, y + 0.028, z - 0.05], [x * 1.03, y - 0.03, z + 0.012], [x * 1.03, y - 0.14, z + 0.022], [x, y - 0.24, z + 0.02]]); return g;
};
// ---------------- fim da loja de vestidos ----------------
