# O kit de peças do Estilo Curta 3D: cada função modela uma peça e cada peça vira um GLB em ../glb/NOME.glb.
#
# Rodar (o Blender é gratuito, blender.org; no Mac o executável fica em /Applications/Blender.app/Contents/MacOS/Blender):
#   blender -b -P pecas.py                  todas as peças
#   blender -b -P pecas.py -- claude lupa   só essas
#   blender -b -P pecas.py -- --saida PASTA (grava os GLB em outra pasta)
# No projeto, o mais fácil é: node scripts/blender.mjs (acha o Blender no Windows e no Mac).
#
# Regras de toda peça: estilo.py. Medidas em metros, pivô no chão, frente para -Y (vira +Z no three.js).
# As peças da ferrovia, da natureza e o Claude vieram do vídeo do /btw do Vitório (2026-11-15).
import bpy, math, os, random, sys
from mathutils import Vector

AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, AQUI)
import estilo as E
from estilo import casca, cuba, tampa_rente, box, cyl, sphere, torus, tube, arc, prism, extrude, empty, pivot, adopt, screen, finish, dome, active

PI = math.pi


# ---------------- personagens ----------------
def claude():
    """O Claude: bloco laranja chanfrado, olhos pretos, dois braços e quatro perninhas (1,02 m)."""
    root = empty("claude")
    # bisel largo e redondo (0,17 m em 8 segmentos): a quina pega a luz e dá volume ao bloco
    box((1.0, 0.72, 0.8), (0, 0, 0.67), E.CLAUDE, bevel=0.17, seg=8, parent=root, name="claude_corpo")
    olhos = empty("claude_olhos", (0, -0.362, 0.75), root)
    for sx, nm in ((-1, "E"), (1, "D")):
        e = box((0.11, 0.04, 0.22), (sx * 0.2, -0.356, 0.75), E.OLHO, bevel=0.022, seg=3, name=f"claude_olho{nm}")
        adopt(e, olhos)
    for sx, nm in ((-1, "E"), (1, "D")):
        p = pivot(f"claude_braco{nm}", (sx * 0.5, 0, 0.6), root)
        a = box((0.2, 0.2, 0.16), (sx * 0.58, 0, 0.6), E.CLAUDE, bevel=0.05, seg=4)
        adopt(a, p)
    for i, x in enumerate((-0.33, -0.11, 0.11, 0.33)):
        p = pivot(f"claude_perna{i}", (x, 0, 0.3), root)
        l = box((0.11, 0.14, 0.29), (x, 0, 0.145), E.CLAUDE, bevel=0.035, seg=3)
        adopt(l, p)
    return root


def _pessoa(nome, cabelo_longo=False):
    root = empty(nome)
    for sx, nm in ((-1, "E"), (1, "D")):
        p = pivot(f"{nome}_perna{nm}", (sx * 0.11, 0, 0.82), root)
        adopt(box((0.17, 0.19, 0.74), (sx * 0.11, 0, 0.45), E.CALCA, bevel=0.06), p)
        adopt(box((0.19, 0.3, 0.11), (sx * 0.11, -0.04, 0.055), E.SAPATO, bevel=0.045), p)
    box((0.52, 0.3, 0.62), (0, 0, 1.12), E.ROUPA, bevel=0.12, seg=5, parent=root, name=f"{nome}_tronco")
    for sx, nm in ((-1, "E"), (1, "D")):
        p = pivot(f"{nome}_braco{nm}", (sx * 0.31, 0, 1.36), root)
        adopt(box((0.13, 0.15, 0.52), (sx * 0.33, 0, 1.12), E.ROUPA, bevel=0.06), p)
        adopt(sphere(0.075, (sx * 0.33, 0, 0.83), E.PELE, sub=3), p)
    cab = pivot(f"{nome}_cabeca", (0, 0, 1.42), root)
    adopt(cyl(0.07, 0.1, (0, 0, 1.45), E.PELE, verts=16, bevel=0.01), cab)
    adopt(sphere(0.2, (0, 0, 1.62), E.PELE, scale=(1, 0.95, 1.06), sub=4), cab)
    adopt(sphere(0.214, (0, 0.035, 1.69), E.CABELO, scale=(1.02, 1.0, 0.72), sub=4), cab)
    if cabelo_longo:
        adopt(box((0.4, 0.16, 0.42), (0, 0.13, 1.5), E.CABELO, bevel=0.07), cab)
    olhos = empty(f"{nome}_olhos", (0, -0.19, 1.62), cab)
    for sx in (-1, 1):
        adopt(box((0.04, 0.03, 0.08), (sx * 0.075, -0.188, 1.62), E.OLHO, bevel=0.015, seg=2), olhos)
    return root


def pessoa():
    """Pessoa simples de brinquedo (1,84 m), cabelo curto. Cores trocáveis: pele, roupa, calca, cabelo, sapato."""
    return _pessoa("pessoa")


def pessoa_b():
    """A mesma pessoa com cabelo comprido."""
    return _pessoa("pessoa_b", cabelo_longo=True)


# ---------------- ferramenta, escritório ----------------
def computador():
    """Monitor com teclado e mouse. A tela (computador_tela) recebe o desenho do three.js."""
    root = empty("computador")
    box((0.3, 0.22, 0.03), (0, 0.04, 0.015), E.CARCACA, bevel=0.012, parent=root)
    box((0.07, 0.05, 0.3), (0, 0.06, 0.18), E.CARCACA, bevel=0.015, parent=root)
    box((0.74, 0.06, 0.47), (0, 0.0, 0.55), E.CARCACA, bevel=0.03, seg=4, parent=root, name="computador_moldura")
    screen((0.68, 0.012, 0.41), (0, -0.031, 0.555), E.TELA, root, "computador_tela")
    box((0.48, 0.16, 0.025), (0, -0.3, 0.0125), E.GRAFITE, bevel=0.01, parent=root)
    for r in range(3):
        for c in range(11):
            box((0.032, 0.03, 0.012), (-0.2 + c * 0.04, -0.35 + r * 0.04, 0.028), E.CARCACA, bevel=0.004, seg=1, parent=root)
    sphere(0.035, (0.34, -0.3, 0.012), E.CARCACA, scale=(0.8, 1.2, 0.5), sub=3, parent=root)
    return root


def notebook():
    """Notebook aberto. A tampa gira em notebook_tampa (rotação x); a tela é notebook_tela."""
    root = empty("notebook")
    box((0.46, 0.32, 0.025), (0, 0, 0.0125), E.GRAFITE, bevel=0.01, parent=root)
    box((0.4, 0.15, 0.004), (0, 0.03, 0.026), E.ESCURO, bevel=0.0015, seg=1, parent=root)
    box((0.14, 0.08, 0.003), (0, -0.1, 0.026), E.ESCURO, bevel=0.0012, seg=1, parent=root)
    tampa = pivot("notebook_tampa", (0, 0.155, 0.025), root)
    adopt(box((0.46, 0.018, 0.3), (0, 0.155, 0.175), E.GRAFITE, bevel=0.01), tampa)
    adopt(screen((0.42, 0.004, 0.26), (0, 0.145, 0.178), E.TELA, root, "notebook_tela"), tampa)
    tampa.rotation_euler.x = -0.26
    return root


def celular():
    """Celular em pé (15 cm). A tela é celular_tela. Para ser protagonista, aumente no three.js (escala 4 a 8)."""
    root = empty("celular")
    box((0.078, 0.01, 0.158), (0, 0, 0.079), E.ESCURO, bevel=0.009, seg=4, parent=root)
    screen((0.07, 0.002, 0.148), (0, -0.0055, 0.079), E.TELA, root, "celular_tela")
    return root


def mesa():
    """Mesa de 1,4 x 0,75 m, tampo a 0,75 m."""
    root = empty("mesa")
    box((1.4, 0.75, 0.05), (0, 0, 0.725), E.MADEIRA, bevel=0.015, parent=root, name="mesa_tampo")
    for sx in (-1, 1):
        for sy in (-1, 1):
            box((0.06, 0.06, 0.7), (sx * 0.62, sy * 0.3, 0.35), E.MADEIRA_ESC, bevel=0.012, parent=root)
    return root


def caixa_arquivo():
    """Caixa de arquivo de papelão, oca: fundo e quatro paredes com 1,5 cm de espessura, o lado de dentro mais
    escuro e o ponto caixa_conteudo no fundo (o que vai dentro). A tampa gira em caixa_tampa: a dobradiça é a
    borda de trás, no alto (y +0,165, z 0,28); rotação x negativa abre para trás (-1,9 = aberta em pé).
    A etiqueta é caixa_face, na parede da frente."""
    root = empty("caixa_arquivo")
    e = 0.015
    box((0.42, 0.32, e), (0, 0, e / 2), E.PAPELAO, bevel=0.005, parent=root)                       # fundo
    for sy in (-1, 1):
        box((0.42, e, 0.28), (0, sy * (0.16 - e / 2), 0.14), E.PAPELAO, bevel=0.006, parent=root)  # frente e trás
    for sx in (-1, 1):
        box((e, 0.32 - 2 * e, 0.28), (sx * (0.21 - e / 2), 0, 0.14), E.PAPELAO, bevel=0.006, parent=root)  # lados
        box((0.012, 0.1, 0.035), (sx * 0.211, 0, 0.22), E.MADEIRA_ESC, bevel=0.004, parent=root)   # alças
    # o lado de dentro, mais escuro (a sombra do fundo da caixa)
    box((0.42 - 2 * e - 0.002, 0.32 - 2 * e - 0.002, 0.004), (0, 0, e + 0.002), E.PAPELAO_ESC, bevel=0.0, parent=root)
    for sy in (-1, 1):
        box((0.42 - 2 * e - 0.002, 0.003, 0.26), (0, sy * (0.16 - e - 0.0015), 0.145), E.PAPELAO_ESC, bevel=0.0, parent=root)
    for sx in (-1, 1):
        box((0.003, 0.32 - 2 * e - 0.002, 0.26), (sx * (0.21 - e - 0.0015), 0, 0.145), E.PAPELAO_ESC, bevel=0.0, parent=root)
    empty("caixa_conteudo", (0, 0, e + 0.005), root)
    tampa = pivot("caixa_tampa", (0, 0.165, 0.28), root)
    adopt(box((0.44, 0.34, 0.012), (0, 0, 0.286), E.PAPELAO, bevel=0.004), tampa)
    for sy in (-1, 1):
        adopt(box((0.44, 0.012, 0.05), (0, sy * 0.164, 0.267), E.PAPELAO, bevel=0.004), tampa)
    for sx in (-1, 1):
        adopt(box((0.012, 0.34, 0.05), (sx * 0.214, 0, 0.267), E.PAPELAO, bevel=0.004), tampa)
    screen((0.22, 0.004, 0.1), (0, -0.162, 0.15), E.PAPEL, root, "caixa_face")
    return root


def documento():
    """Folha A4 em pé (com a ponta dobrada). O texto vai em documento_face."""
    root = empty("documento")
    box((0.21, 0.006, 0.297), (0, 0, 0.1485), E.PAPEL, bevel=0.002, seg=1, parent=root)
    screen((0.19, 0.001, 0.25), (0, -0.0035, 0.14), E.PAPEL, root, "documento_face")
    extrude([(0.105, 0.297), (0.06, 0.297), (0.105, 0.252)], -0.006, -0.003, E.LINHA, bevel=0.0, parent=root)
    return root


def pasta():
    """Pasta de papel fechada, em pé, com a aba. A etiqueta vai em pasta_face."""
    root = empty("pasta")
    box((0.32, 0.025, 0.24), (0, 0, 0.12), E.PASTA, bevel=0.008, parent=root)
    box((0.11, 0.024, 0.03), (-0.09, 0.0, 0.25), E.PASTA, bevel=0.008, parent=root)
    screen((0.2, 0.002, 0.07), (0, -0.0135, 0.17), E.PAPEL, root, "pasta_face")
    return root


def cadeado():
    """Cadeado de 0,5 m. A haste (cadeado_haste) sobe e gira em z para abrir."""
    root = empty("cadeado")
    box((0.36, 0.16, 0.3), (0, 0, 0.15), E.LATAO, bevel=0.05, seg=5, parent=root, name="cadeado_corpo")
    cyl(0.035, 0.02, (0, -0.08, 0.18), E.ESCURO, rot=(PI / 2, 0, 0), verts=16, bevel=0.005, parent=root)
    box((0.022, 0.02, 0.06), (0, -0.08, 0.135), E.ESCURO, bevel=0.006, parent=root)
    h = pivot("cadeado_haste", (0.11, 0, 0.3), root)
    pts = [(-0.11, 0, 0.27), (-0.11, 0, 0.4)] + arc(0, 0.4, 0.11, 180, 0, 20)[1:-1] + [(0.11, 0, 0.4), (0.11, 0, 0.27)]
    adopt(tube(pts, 0.032, E.ACO), h)
    return root


def lupa():
    """Lupa de 30 cm em pé no cabo. Vidro meio transparente."""
    root = empty("lupa")
    cyl(0.018, 0.15, (0, 0, 0.075), E.ESCURO, verts=16, bevel=0.006, parent=root)
    cyl(0.022, 0.03, (0, 0, 0.16), E.LATAO, verts=16, bevel=0.005, parent=root)
    torus(0.075, 0.014, (0, 0, 0.25), E.ESCURO, rot=(PI / 2, 0, 0), parent=root)
    cyl(0.072, 0.006, (0, 0, 0.25), E.VIDRO, rot=(PI / 2, 0, 0), verts=40, bevel=0.0, parent=root, name="lupa_vidro")
    return root


def seta():
    """Seta grossa de 1 m apontando para +X (vira com rotação y no three.js). Cor trocável: amarelo."""
    root = empty("seta")
    xz = [(-0.5, 0.16), (0.12, 0.16), (0.12, 0.0), (0.5, 0.25), (0.12, 0.5), (0.12, 0.34), (-0.5, 0.34)]
    extrude(xz, -0.07, 0.07, E.AMARELO, bevel=0.03, parent=root)
    return root


FONTE_SINAL = os.path.join(AQUI, "fontes", "Inter-Black.ttf")  # Inter (OFL), a mesma da legenda


def _sinal(nome, char, m, altura=0.8):
    """Um sinal sólido feito da letra da fonte (gancho e ponto já alinhados), extrudado e chanfrado."""
    root = empty(nome)
    fnt = bpy.data.fonts.load(FONTE_SINAL)
    cu = bpy.data.curves.new(nome, 'FONT'); cu.body = char; cu.font = fnt
    cu.size = altura / 0.73; cu.extrude = 0.06; cu.bevel_depth = 0.022; cu.bevel_resolution = 4
    cu.align_x = 'CENTER'; cu.align_y = 'BOTTOM_BASELINE'
    o = bpy.data.objects.new(nome + "_corpo", cu); bpy.context.scene.collection.objects.link(o)
    o.rotation_euler = (PI / 2, 0, 0)
    active(o); bpy.ops.object.convert(target='MESH')
    o = bpy.context.active_object
    finish(o, m, 0, smooth_angle=35, parent=root, name=nome + "_corpo")
    bpy.context.view_layer.update()
    xs = [(o.matrix_world @ v.co).x for v in o.data.vertices]
    o.location.x -= (max(xs) + min(xs)) / 2  # centrado no pivô
    return root


def interrogacao():
    """Um "?" sólido de 0,8 m, da fonte Inter Black (o ponto alinhado com o gancho)."""
    return _sinal("interrogacao", "?", E.AMARELO)


def exclamacao():
    """Um "!" sólido de 0,8 m, da fonte Inter Black."""
    return _sinal("exclamacao", "!", E.VERMELHO)


# ---------------- depósito (2026-11-20) ----------------
def estante():
    """Estante de depósito de 2,4 x 0,6 x 3,2 m: montantes de aço, quatro prateleiras e caixas de papelão de
    tamanhos variados, cada uma com a etiqueta. Fica de frente para -Y; em fila, faz os corredores."""
    root = empty("estante")
    random.seed(31)
    for sx in (-1, 1):
        for sy in (-1, 1):
            box((0.07, 0.07, 3.2), (sx * 1.17, sy * 0.27, 1.6), E.ACO_ESCURO, bevel=0.012, parent=root)
    for k, z in enumerate((0.12, 0.92, 1.72, 2.52, 3.16)):
        box((2.42, 0.62, 0.04), (0, 0, z), E.MADEIRA, bevel=0.01, parent=root)
        box((2.42, 0.04, 0.08), (0, -0.3, z - 0.02), E.LARANJA, bevel=0.01, parent=root)  # a viga laranja da frente
        if z > 3:
            continue
        x = -1.1
        while x < 1.05:
            w = random.uniform(0.32, 0.6); h = random.uniform(0.34, 0.62); d = random.uniform(0.36, 0.52)
            if x + w > 1.12:
                break
            if random.random() < 0.88:
                cx = x + w / 2
                box((w, d, h), (cx, random.uniform(-0.05, 0.05), z + 0.02 + h / 2), E.PAPELAO if random.random() < 0.8 else E.PAPELAO_ESC, bevel=0.012, parent=root, rot=(0, 0, random.uniform(-0.06, 0.06)))
                box((w * 0.45, 0.004, h * 0.22), (cx, -d / 2 - 0.002, z + 0.02 + h * 0.55), E.PAPEL, bevel=0.0, parent=root)
            x += w + random.uniform(0.02, 0.06)
    return root


def luminaria_pendente():
    """Luminária industrial pendurada: a cúpula de metal, a lâmpada acesa e 1,5 m de fio. O pivô fica embaixo da
    cúpula; pendure no three.js pela altura (a lâmpada fica a uns 0,15 m do pivô)."""
    root = empty("luminaria_pendente")
    cyl(0.32, 0.3, (0, 0, 0.17), E.ACO_ESCURO, verts=32, bevel=0.01, r2=0.08, parent=root, name="luminaria_cupula")
    sphere(0.1, (0, 0, 0.1), E.LAMPADA, sub=3, parent=root, name="luminaria_lampada")
    cyl(0.012, 1.5, (0, 0, 1.07), E.ESCURO, verts=8, bevel=0.0, parent=root)
    return root


def balao():
    """Balão de mensagem em pé, de frente (-Y). O texto vai em balao_face."""
    root = empty("balao")
    box((1.6, 0.32, 1.0), (0, 0, 0.78), E.BALAO, bevel=0.22, seg=6, parent=root, name="balao_corpo")
    bpy.ops.mesh.primitive_cone_add(radius1=0.16, radius2=0.0, depth=0.34, vertices=4, location=(-0.45, 0, 0.17), rotation=(0, -0.5, PI / 4))
    t = bpy.context.active_object; t.scale = (1, 0.6, 1)
    finish(t, E.BALAO, 0.03, parent=root)
    screen((1.3, 0.004, 0.72), (0, -0.161, 0.78), E.BALAO, root, "balao_face")
    return root


# ---------------- placas ----------------
def placa():
    """Placa de madeira num poste (a do /btw). O texto vai em placa_face."""
    root = empty("placa")
    cyl(0.07, 1.6, (0, 0, 0.8), E.MADEIRA_ESC, verts=10, bevel=0.02, parent=root)
    box((1.5, 0.1, 0.62), (0, -0.09, 1.45), E.MADEIRA, bevel=0.04, parent=root, name="placa_tabua")
    screen((1.36, 0.004, 0.5), (0, -0.142, 1.45), E.MADEIRA, root, "placa_face")
    return root


def placa_seta():
    """Placa em forma de seta (para +X) num poste. O texto vai em placa_seta_face."""
    root = empty("placa_seta")
    cyl(0.06, 1.8, (0, 0, 0.9), E.MADEIRA_ESC, verts=10, bevel=0.02, parent=root)
    xz = [(-0.55, 1.3), (0.45, 1.3), (0.75, 1.52), (0.45, 1.74), (-0.55, 1.74)]
    extrude(xz, -0.14, -0.07, E.CREME, bevel=0.025, parent=root, name="placa_seta_tabua")
    screen((0.92, 0.004, 0.36), (-0.06, -0.142, 1.52), E.CREME, root, "placa_seta_face")
    return root


# ---------------- construções ----------------
def casa():
    """Casa térrea de 4 x 3,2 m, porta de 2 m. Janelas acesas (janela)."""
    root = empty("casa")
    box((4.15, 3.35, 0.2), (0, 0, 0.1), E.PEDRA_CLARA, bevel=0.04, parent=root)
    box((4.0, 3.2, 2.6), (0, 0, 1.5), E.PAREDE, bevel=0.06, parent=root, name="casa_parede")
    rf = prism([(-2.35, 2.75), (2.35, 2.75), (0, 4.2)], -1.9, 1.9, E.TELHADO)
    finish(rf, E.TELHADO, 0.07, seg=3, parent=root, name="casa_telhado")
    box((0.45, 0.45, 1.1), (1.2, 0.6, 3.75), E.TELHADO, bevel=0.04, parent=root)
    box((0.95, 0.1, 2.05), (0.85, -1.6, 1.22), E.MADEIRA_ESC, bevel=0.03, parent=root, name="casa_porta")
    sphere(0.05, (1.17, -1.67, 1.2), E.LATAO, sub=2, parent=root)
    box((1.3, 0.5, 0.15), (0.85, -1.85, 0.12), E.PEDRA_CLARA, bevel=0.03, parent=root)
    for x in (-1.05,):
        box((1.0, 0.08, 1.0), (x, -1.6, 1.65), E.BRANCO, bevel=0.03, parent=root)
        box((0.82, 0.1, 0.82), (x, -1.61, 1.65), E.JANELA, bevel=0.02, parent=root, name="casa_janela")
    for y in (-0.6, 0.7):
        box((0.08, 0.8, 0.8), (2.0, y, 1.65), E.BRANCO, bevel=0.03, parent=root)
        box((0.1, 0.62, 0.62), (2.01, y, 1.65), E.JANELA, bevel=0.02, parent=root)
    return root


def predio():
    """Prédio de 4 andares (13 m), janelas de vidro e toldo na entrada."""
    root = empty("predio")
    vid = E.mat("vidro_predio", "#8fb9dc", 0.18, 0.1)
    box((5.2, 5.2, 0.3), (0, 0, 0.15), E.PEDRA_CLARA, bevel=0.05, parent=root)
    box((5.0, 5.0, 12.4), (0, 0, 6.5), E.PAREDE2, bevel=0.08, parent=root, name="predio_parede")
    box((5.2, 5.2, 0.4), (0, 0, 12.9), E.ESCURO, bevel=0.06, parent=root)
    for andar in range(1, 4):
        z = 1.2 + andar * 2.9
        for c in (-1.6, 0, 1.6):
            box((1.0, 0.1, 1.5), (c, -2.5, z), vid, bevel=0.03, parent=root)
            box((1.15, 0.12, 0.1), (c, -2.52, z - 0.82), E.BRANCO, bevel=0.03, parent=root)
            box((0.1, 1.0, 1.5), (2.5, c, z), vid, bevel=0.03, parent=root)
    box((1.6, 0.12, 2.3), (0, -2.52, 1.45), vid, bevel=0.03, parent=root, name="predio_porta")
    box((2.4, 1.0, 0.12), (0, -2.95, 2.85), E.AMARELO, bevel=0.04, parent=root, name="predio_toldo")
    for c in (-1.6, 1.6):
        box((1.0, 0.1, 1.5), (c, -2.5, 1.7), vid, bevel=0.03, parent=root)
    return root


# ---------------- ferrovia (do vídeo do /btw) ----------------
def _roda(r, x, y, z, m, nm, parent, w=0.12):
    p = pivot(nm, (x, y, z), parent)
    adopt(cyl(r, w, (x, y, z), m, rot=(0, PI / 2, 0), verts=28, bevel=0.025), p)
    adopt(cyl(r * 0.35, w + 0.04, (x + (0.02 if x > 0 else -0.02), y, z), E.LATAO, rot=(0, PI / 2, 0), verts=16, bevel=0.015), p)
    adopt(box((w + 0.03, r * 1.6, r * 0.22), (x + (0.03 if x > 0 else -0.03), y, z), E.ESCURO, bevel=0.02), p)
    return p


def locomotiva():
    """Locomotiva a vapor com cabine aberta (o maquinista aparece). Rodas em locomotiva_roda*, frente -Y."""
    root = empty("locomotiva")
    box((1.25, 3.2, 0.26), (0, 0, 0.52), E.ESCURO, bevel=0.06, parent=root)
    box((1.42, 0.22, 0.3), (0, -1.66, 0.5), E.VERMELHO, bevel=0.06, parent=root)
    for sx in (-1, 1):
        cyl(0.09, 0.14, (sx * 0.45, -1.82, 0.5), E.ACO, rot=(PI / 2, 0, 0), verts=16, bevel=0.02, parent=root)
    bpy.ops.mesh.primitive_cone_add(radius1=0.75, radius2=0.08, depth=0.5, vertices=4, location=(0, -1.95, 0.34), rotation=(PI / 2, 0, PI / 4))
    cc = bpy.context.active_object; cc.scale = (1.0, 0.45, 1.0)
    finish(cc, E.ESCURO, 0.03, parent=root)
    cyl(0.56, 1.75, (0, -0.72, 1.12), E.AZUL, rot=(PI / 2, 0, 0), verts=40, bevel=0.05, parent=root)
    cyl(0.58, 0.1, (0, -1.62, 1.12), E.ESCURO, rot=(PI / 2, 0, 0), verts=40, bevel=0.03, parent=root)
    for y in (-1.3, -0.72, -0.12):
        cyl(0.585, 0.07, (0, y, 1.12), E.LATAO, rot=(PI / 2, 0, 0), verts=40, bevel=0.02, parent=root)
    cyl(0.17, 0.62, (0, -1.25, 1.85), E.ESCURO, verts=24, bevel=0.03, r2=0.22, parent=root, name="locomotiva_chamine")
    cyl(0.27, 0.12, (0, -1.25, 2.18), E.ESCURO, verts=24, bevel=0.04, parent=root)
    sphere(0.24, (0, -0.55, 1.66), E.LATAO, scale=(1, 1, 0.8), parent=root)
    cyl(0.15, 0.2, (0, -1.72, 1.62), E.ESCURO, rot=(PI / 2, 0, 0), verts=20, bevel=0.03, parent=root)
    cyl(0.11, 0.06, (0, -1.83, 1.62), E.LAMPADA, rot=(PI / 2, 0, 0), verts=20, bevel=0.01, parent=root, name="locomotiva_farol")
    box((1.36, 1.3, 0.62), (0, 0.85, 0.95), E.AZUL, bevel=0.06, parent=root)
    box((1.36, 0.12, 0.7), (0, 0.24, 0.98), E.AZUL, bevel=0.05, parent=root)
    for sx in (-1, 1):
        for y in (0.28, 1.42):
            box((0.12, 0.12, 0.85), (sx * 0.62, y, 1.65), E.AZUL, bevel=0.04, parent=root)
        box((0.04, 1.2, 0.08), (sx * 0.69, 0.85, 1.22), E.LATAO, bevel=0.02, parent=root)
    box((1.6, 1.62, 0.14), (0, 0.85, 2.12), E.TELHADO, bevel=0.06, seg=5, parent=root, name="locomotiva_teto")
    for sx in (-1, 1):
        for i, y in enumerate((-1.05, -0.25, 0.65)):
            _roda(0.33 if i < 2 else 0.3, sx * 0.66, y, 0.36, E.VERMELHO, f"locomotiva_roda{i}{'E' if sx < 0 else 'D'}", root)
    for sx in (-1, 1):
        box((0.05, 1.75, 0.07), (sx * 0.76, -0.2, 0.36), E.ACO, bevel=0.02, parent=root, name=f"locomotiva_biela{'E' if sx < 0 else 'D'}")
    empty("locomotiva_cabine", (0, 0.85, 0.66), root)  # onde o maquinista fica de pé
    return root


def vagao():
    """Vagão plataforma com bordas baixas. O que ele leva vai no ponto vagao_carga."""
    root = empty("vagao")
    box((1.18, 2.4, 0.2), (0, 0, 0.5), E.ESCURO, bevel=0.05, parent=root)
    box((1.3, 2.5, 0.12), (0, 0, 0.66), E.MADEIRA, bevel=0.04, parent=root, name="vagao_piso")
    for sx in (-1, 1):
        box((0.06, 2.4, 0.16), (sx * 0.62, 0, 0.78), E.MADEIRA_ESC, bevel=0.02, parent=root)
    for y in (-1.3, 1.3):
        cyl(0.07, 0.16, (0, y, 0.5), E.ACO, rot=(PI / 2, 0, 0), verts=12, bevel=0.015, parent=root)
    for sx in (-1, 1):
        for i, y in enumerate((-0.72, 0.72)):
            _roda(0.25, sx * 0.6, y, 0.29, E.ESCURO, f"vagao_roda{i}{'E' if sx < 0 else 'D'}", root, w=0.1)
    empty("vagao_carga", (0, 0, 0.72), root)
    return root


def carrinho():
    """Carrinho de linha amarelo (o ajudante do /btw), com a alavanca de bombear (carrinho_bomba)."""
    root = empty("carrinho")
    box((1.2, 1.5, 0.16), (0, 0, 0.55), E.AMARELO, bevel=0.05, parent=root)
    box((1.05, 1.35, 0.18), (0, 0, 0.4), E.ESCURO, bevel=0.05, parent=root)
    for sx in (-1, 1):
        for i, y in enumerate((-0.48, 0.48)):
            _roda(0.22, sx * 0.6, y, 0.25, E.ESCURO, f"carrinho_roda{i}{'E' if sx < 0 else 'D'}", root, w=0.1)
    cyl(0.06, 0.75, (0, 0, 0.98), E.ESCURO, verts=12, bevel=0.015, parent=root)
    p = pivot("carrinho_bomba", (0, 0, 1.36), root)
    adopt(box((0.07, 1.3, 0.07), (0, 0, 1.36), E.AMARELO, bevel=0.025), p)
    for y in (-0.65, 0.65):
        adopt(box((0.6, 0.07, 0.07), (0, y, 1.36), E.ESCURO, bevel=0.025), p)
    return root


def estacao():
    """Estação: plataforma de 6 x 16 m (borda amarela do lado -X, o do trilho) e a casinha."""
    root = empty("estacao")
    box((6.0, 16.0, 0.7), (1.3, 0, 0.35), E.PEDRA_CLARA, bevel=0.08, parent=root)
    box((0.18, 16.0, 0.04), (-1.55, 0, 0.71), E.AMARELO, bevel=0.02, parent=root)
    box((3.0, 4.6, 2.5), (2.6, 1.5, 1.95), E.CREME, bevel=0.06, parent=root)
    rf = prism([(0.75, 3.2), (4.45, 3.2), (2.6, 4.55)], -1.3, 4.3, E.TELHADO)
    finish(rf, E.TELHADO, 0.07, seg=3, parent=root)
    box((0.1, 0.9, 1.5), (1.08, 0.6, 1.45), E.MADEIRA_ESC, bevel=0.03, parent=root)
    for y in (2.1, 3.2):
        box((0.1, 0.8, 0.8), (1.08, y, 2.0), E.JANELA, bevel=0.03, parent=root, name="estacao_janela")
    box((0.5, 1.8, 0.1), (1.5, -2.6, 1.15), E.MADEIRA, bevel=0.03, parent=root)
    for y in (-3.3, -1.9):
        box((0.4, 0.1, 0.45), (1.5, y, 0.92), E.ESCURO, bevel=0.02, parent=root)
    return root


def poste():
    """Poste de luz de 3,1 m com a lâmpada acesa (brilha no bloom)."""
    root = empty("poste")
    cyl(0.16, 0.18, (0, 0, 0.09), E.ESCURO, verts=16, bevel=0.03, parent=root)
    cyl(0.055, 2.6, (0, 0, 1.4), E.ESCURO, verts=12, bevel=0.015, parent=root)
    cyl(0.17, 0.08, (0, 0, 2.72), E.ESCURO, verts=16, bevel=0.02, parent=root)
    cyl(0.12, 0.26, (0, 0, 2.89), E.LAMPADA, verts=16, bevel=0.02, parent=root, name="poste_lampada")
    cyl(0.22, 0.14, (0, 0, 3.07), E.ESCURO, verts=4, bevel=0.03, r2=0.04, parent=root)
    return root


def alavanca():
    """Alavanca de agulha. O braço gira em alavanca_braco (rotação x)."""
    root = empty("alavanca")
    box((0.6, 0.5, 0.5), (0, 0, 0.25), E.VERDE, bevel=0.06, parent=root)
    p = pivot("alavanca_braco", (0, 0, 0.5), root)
    adopt(cyl(0.045, 1.2, (0, 0, 1.1), E.VERMELHO, verts=12, bevel=0.015), p)
    adopt(sphere(0.1, (0, 0, 1.72), E.BRANCO, sub=2), p)
    return root


def caixote():
    """Caixote de madeira de 1 m (o cadeado é uma peça à parte)."""
    root = empty("caixote")
    box((1.0, 1.0, 0.9), (0, 0, 0.45), E.MADEIRA, bevel=0.06, parent=root)
    for z in (0.18, 0.72):
        box((1.04, 1.04, 0.1), (0, 0, z), E.MADEIRA_ESC, bevel=0.03, parent=root)
    return root


# ---------------- natureza ----------------
def _arvore_cone(name, h=3.2, seed=1):
    random.seed(seed)
    root = empty(name)
    cyl(0.14, 0.9, (0, 0, 0.45), E.TRONCO, verts=10, bevel=0.03, parent=root)
    z = 0.7
    for i, (r, d) in enumerate(((1.0, 1.4), (0.78, 1.2), (0.52, 1.0))):
        cyl(r * h / 3.2, d * h / 3.2, (0, 0, z + d * h / 6.4), E.FOLHA3 if i % 2 == 0 else E.FOLHA1, verts=9, bevel=0.06, r2=r * 0.25 * h / 3.2, parent=root, seg=3)
        z += d * h / 3.2 * 0.55
    return root


def _arvore_redonda(name, seed=2):
    random.seed(seed)
    root = empty(name)
    cyl(0.13, 1.3, (0, 0, 0.65), E.TRONCO, verts=10, bevel=0.03, parent=root)
    sphere(0.95, (0, 0, 1.85), E.FOLHA2, scale=(1, 1, 0.9), sub=2, parent=root, smooth=False, jitter=0.06)
    sphere(0.6, (0.45, 0.2, 2.45), E.FOLHA1, scale=(1, 1, 0.9), sub=2, parent=root, smooth=False, jitter=0.06)
    return root


def _arbusto(name, seed=3):
    random.seed(seed)
    root = empty(name)
    for (x, y, r) in ((0, 0, 0.55), (0.45, 0.1, 0.4), (-0.4, -0.05, 0.42)):
        sphere(r, (x, y, r * 0.75), E.FOLHA2 if r > 0.5 else E.FOLHA1, scale=(1, 1, 0.85), sub=2, parent=root, smooth=False, jitter=0.07)
    return root


def _pedra(name, seed=4):
    random.seed(seed)
    root = empty(name)
    sphere(0.5, (0, 0, 0.3), E.PEDRA, scale=(1.2, 0.9, 0.7), sub=1, parent=root, smooth=False, jitter=0.18)
    return root


def _nuvem(name, seed):
    random.seed(seed)
    root = empty(name)
    for i in range(5):
        r = random.uniform(1.2, 2.2)
        sphere(r, (i * 1.7 - 3.4, random.uniform(-0.6, 0.6), r * 0.62), E.NUVEM, scale=(1, 0.8, 0.62), sub=2, parent=root, smooth=True)
    return root



# ---------------- obra e trabalho (2026-11-20, vídeo "O Opus pensa, o Haiku trabalha") ----------------
def capacete():
    """Capacete de obra (cabe em cima do Claude: ponha em y 1,07 dele). Cor trocável: capacete (branco = chefe)."""
    root = empty("capacete")
    dome(0.34, (0, 0, 0.05), E.CAPACETE, scale=(1.0, 1.08, 0.82), parent=root, name="capacete_casco")
    cyl(0.44, 0.05, (0, -0.06, 0.05), E.CAPACETE, verts=40, bevel=0.02, parent=root, name="capacete_aba")
    box((0.08, 0.62, 0.1), (0, 0, 0.3), E.CAPACETE, bevel=0.035, parent=root)
    return root


def prancheta():
    """Prancheta de desenho (mesa inclinada) com a planta em prancheta_face. O tampo gira em prancheta_tampo."""
    root = empty("prancheta")
    for sx in (-1, 1):
        for sy in (-1, 1):
            box((0.05, 0.05, 0.92), (sx * 0.45, sy * 0.26, 0.46), E.MADEIRA_ESC, bevel=0.012, parent=root)
    box((0.95, 0.05, 0.05), (0, 0.26, 0.25), E.MADEIRA_ESC, bevel=0.012, parent=root)
    t = pivot("prancheta_tampo", (0, 0, 0.95), root)
    adopt(box((1.1, 0.04, 0.78), (0, 0, 0.95), E.MADEIRA, bevel=0.015), t)
    adopt(screen((1.0, 0.004, 0.68), (0, -0.022, 0.95), E.PAPEL, root, "prancheta_face"), t)
    adopt(box((1.1, 0.07, 0.04), (0, -0.04, 0.95 - 0.4), E.MADEIRA_ESC, bevel=0.012), t)
    t.rotation_euler.x = math.radians(-58)
    return root


def esteira():
    """Esteira de 3 m ao longo de X, correia a 0,86 m. As taliscas (esteira_taliscas) andam em x para dar o movimento."""
    root = empty("esteira")
    for sy in (-1, 1):
        box((3.1, 0.06, 0.16), (0, sy * 0.36, 0.82), E.AMARELO, bevel=0.02, parent=root)
        for x in (-1.35, 0, 1.35):
            box((0.07, 0.07, 0.76), (x, sy * 0.33, 0.38), E.ESCURO, bevel=0.015, parent=root)
    box((3.0, 0.62, 0.08), (0, 0, 0.8), E.CORREIA, bevel=0.03, parent=root, name="esteira_correia")
    for x in (-1.5, 1.5):
        p = pivot(f"esteira_rolo{'E' if x < 0 else 'D'}", (x, 0, 0.8), root)
        adopt(cyl(0.06, 0.66, (x, 0, 0.8), E.ACO, rot=(PI / 2, 0, 0), verts=20, bevel=0.01), p)
    tal = empty("esteira_taliscas", (0, 0, 0), root)
    x = -1.35
    while x <= 1.06:
        adopt(box((0.05, 0.58, 0.025), (x, 0, 0.85), E.GRAFITE, bevel=0.008, seg=2), tal)
        x += 0.3
    return root


def bau():
    """Baú de ferramentas vermelho. A tampa abre em bau_tampa (rotação x negativa); as ferramentas sobem em bau_ferramentas."""
    root = empty("bau")
    box((0.8, 0.44, 0.38), (0, 0, 0.19), E.VERMELHO, bevel=0.03, parent=root, name="bau_corpo")
    box((0.82, 0.46, 0.04), (0, 0, 0.06), E.ESCURO, bevel=0.012, parent=root)
    for sx in (-1, 1):
        box((0.06, 0.03, 0.08), (sx * 0.25, -0.225, 0.33), E.ACO, bevel=0.01, parent=root)
    f = empty("bau_ferramentas", (0, 0, 0.2), root)
    adopt(tube([(-0.25, 0, 0.22), (0.15, 0, 0.3)], 0.025, E.ACO), f)
    adopt(torus(0.05, 0.02, (0.18, 0, 0.31), E.ACO, rot=(PI / 2, 0, 0)), f)
    adopt(cyl(0.022, 0.36, (0.12, 0.08, 0.28), E.MADEIRA, rot=(0, PI / 2 - 0.3, 0), verts=12, bevel=0.006), f)
    adopt(box((0.07, 0.07, 0.16), (-0.08, 0.08, 0.32), E.ESCURO, bevel=0.015), f)
    t = pivot("bau_tampa", (0, 0.22, 0.38), root)
    adopt(box((0.82, 0.46, 0.1), (0, 0, 0.43), E.VERMELHO, bevel=0.035), t)
    adopt(tube([(-0.16, 0, 0.48), (-0.16, 0, 0.56), (0.16, 0, 0.56), (0.16, 0, 0.48)], 0.02, E.ESCURO), t)
    return root


def tanque():
    """Tanque de vidro (o medidor do limite), 1,6 m. O líquido sobe e desce com a escala y de tanque_nivel (0 a 1)."""
    root = empty("tanque")
    cyl(0.46, 0.18, (0, 0, 0.09), E.ESCURO, verts=40, bevel=0.03, parent=root)
    n = pivot("tanque_nivel", (0, 0, 0.18), root)
    adopt(cyl(0.36, 1.2, (0, 0, 0.78), E.LIQUIDO, verts=40, bevel=0.0), n)
    cyl(0.4, 1.24, (0, 0, 0.8), E.VIDRO, verts=40, bevel=0.0, parent=root, name="tanque_vidro")
    cyl(0.46, 0.12, (0, 0, 1.48), E.ESCURO, verts=40, bevel=0.03, parent=root)
    screen((0.5, 0.004, 0.1), (0, -0.462, 0.09), E.ESCURO, root, "tanque_face")
    return root


def cracha():
    """Crachá com cordão (para pendurar no peito do Claude). O texto vai em cracha_face. Pivô embaixo do cartão."""
    root = empty("cracha")
    box((0.34, 0.015, 0.24), (0, 0, 0.12), E.BRANCO, bevel=0.012, parent=root, name="cracha_cartao")
    box((0.34, 0.017, 0.06), (0, 0, 0.21), E.AZUL, bevel=0.006, parent=root)
    screen((0.3, 0.002, 0.15), (0, -0.009, 0.095), E.BRANCO, root, "cracha_face")
    box((0.05, 0.02, 0.05), (0, 0, 0.26), E.ACO, bevel=0.008, parent=root)
    tube([(0, 0, 0.27), (-0.18, 0.06, 0.42), (-0.3, 0.2, 0.52)], 0.012, E.AZUL, parent=root)
    tube([(0, 0, 0.27), (0.18, 0.06, 0.42), (0.3, 0.2, 0.52)], 0.012, E.AZUL, parent=root)
    return root


def marcador():
    """Marcador de página (o "salva"), 1 m, em pé. Cor trocável: amarelo."""
    root = empty("marcador")
    xz = [(-0.3, 0.0), (0.0, 0.26), (0.3, 0.0), (0.3, 1.0), (-0.3, 1.0)]
    extrude(xz, -0.05, 0.05, E.AMARELO, bevel=0.03, parent=root, name="marcador_corpo")
    return root


def cone():
    """Cone de trânsito de 0,55 m."""
    root = empty("cone")
    box((0.42, 0.42, 0.05), (0, 0, 0.025), E.LARANJA, bevel=0.02, parent=root)
    cyl(0.17, 0.5, (0, 0, 0.3), E.LARANJA, verts=24, bevel=0.01, r2=0.035, parent=root)
    for z, r in ((0.22, 0.142), (0.36, 0.103)):
        cyl(r, 0.06, (0, 0, z), E.BRANCO, verts=24, bevel=0.0, r2=r - 0.012, parent=root)
    return root


def cavalete():
    """Cavalete de obra listrado, 1,2 m de largura."""
    root = empty("cavalete")
    for sx in (-1, 1):
        for sy in (-1, 1):
            box((0.05, 0.05, 1.0), (sx * 0.5, sy * 0.12, 0.48), E.MADEIRA_ESC, bevel=0.012, rot=(sy * 0.25, 0, 0), parent=root)
    for i in range(6):
        box((0.2, 0.05, 0.22), (-0.5 + i * 0.2 + 0.1, 0.0, 0.85), E.VERMELHO if i % 2 == 0 else E.BRANCO, bevel=0.006, parent=root)
    return root


def tabuas():
    """Pilha de tábuas de 2 m."""
    root = empty("tabuas")
    random.seed(5)
    for i in range(5):
        box((2.0, 0.24, 0.06), (random.uniform(-0.08, 0.08), (i % 3 - 1) * 0.25, 0.03 + (i // 3) * 0.065), E.MADEIRA, bevel=0.01, rot=(0, 0, random.uniform(-0.05, 0.05)), parent=root)
    return root



# ---------------- conversa (2026-11-20, Estilo Conversa) ----------------
def _olho(nome, x, z, root):
    g = pivot(nome, (x, -0.282, z), root)
    adopt(box((0.12, 0.02, 0.1), (x, -0.282, z), E.OLHO_BRANCO, bevel=0.012, seg=2), g)
    p = box((0.052, 0.02, 0.064), (x, -0.294, z), E.OLHO, bevel=0.008, seg=2, name=nome.replace("olho", "pupila"))
    adopt(p, g)
    return g


def _cacho(c, d, r, comp, m, parent, voltas=2.2, fio=0.02):
    """Um cacho: uma mola curta (hélice) que nasce em c e sai na direção d."""
    d = Vector(d).normalized()
    a = d.orthogonal().normalized(); b = d.cross(a)
    n = 18
    pts = []
    for i in range(n + 1):
        t = i / n
        ang = t * voltas * 2 * PI
        rr = r * (1 - 0.35 * t)
        p = Vector(c) + d * (comp * t) + (a * math.cos(ang) + b * math.sin(ang)) * rr
        pts.append(tuple(p))
    return adopt(tube(pts, fio, m), parent)


# as proporções do adulto e da criança (a criança não é o adulto em escala: cabeça maior em relação ao corpo, rosto
# mais redondo, olhos maiores, nariz e boca menores, pernas e braços curtos)
PROP = {
    "adulto": dict(quadril=0.5, perna_h=0.42, perna_w=0.17, perna_d=0.19, perna_x=0.11, tronco_z0=0.49, tronco_h=0.5,
                   tronco_w=0.52, tronco_d=0.32, ombro_z=0.94, braco=0.4, braco_x=0.31, pescoco=0.99, cabeca=1.0,
                   olho=1.0, nariz=1.0, boca=1.0, bisel=0.085),
    "crianca": dict(quadril=0.3, perna_h=0.26, perna_w=0.15, perna_d=0.16, perna_x=0.09, tronco_z0=0.3, tronco_h=0.36,
                    tronco_w=0.42, tronco_d=0.27, ombro_z=0.62, braco=0.28, braco_x=0.255, pescoco=0.67, cabeca=0.86,
                    olho=1.3, nariz=0.65, boca=0.8, bisel=0.15),
}


# o corpo: o magro (tronco estreito, ombros estreitos, braços e pernas finos, rosto fino) e o gordo (barriga redonda
# que avança na frente e dos lados, tronco mais curto e largo, pescoço, braços e pernas grossos, rosto cheio com
# bochecha, queixo redondo e papada leve). A roupa acompanha: a barriga é do tecido de cada peça, e os botões da
# camisa, o zíper da jaqueta e o bolso do moletom seguem a curva dela.
CORPOS = {
    "medio": dict(gross=1.0, cabeca_x=1.0, pescoco_w=0.16),
    "magro": dict(tronco_w=0.42, tronco_d=0.25, perna_w=0.13, perna_d=0.15, perna_x=0.085, braco_x=0.255, gross=0.74, cabeca_x=0.88, pescoco_w=0.12),
    "gordo": dict(tronco_w=0.7, tronco_d=0.44, tronco_h=0.47, perna_w=0.225, perna_d=0.25, perna_x=0.128, braco_x=0.4, gross=1.4, cabeca_x=1.08, pescoco_w=0.27, barriga=True),
}


def _boneco(nome="boneco", idade="adulto", corpo="medio"):
    """A pessoa de blocos com rosto que fala. Tudo o que muda de uma pessoa para outra está aqui e o three.js escolhe
    pela ficha (motor/rosto.ts):
      cabelo: boneco_cabelo_padrao, _curto, _topete, _longo, _coque, _cacheado (ou nenhum); boné, óculos, fone,
              bigode, barba, cílios (boneco_ciliosE/D);
      em cima: boneco_cima_moletom, _camiseta, _camisa, _blazer, _jaqueta, _vestido (dentro de boneco_tronco);
               as mangas boneco_mangaLonga{E,D} e boneco_mangaCurta{E,D} (dentro de cada braço);
      embaixo: boneco_calca{E,D}, boneco_shorts{E,D}, boneco_pernaNua{E,D} (em cada perna) e boneco_saia;
      calçado: boneco_tenis{E,D}, boneco_social{E,D}, boneco_bota{E,D}, boneco_sandalia{E,D}.
    Cores pelos materiais pele, cabelo, roupa, roupa2, calca, sapato, oculos, bone, fone.
    O rosto: olhos com pupila (boneco_olhoE/D, boneco_pupilaE/D), sobrancelhas, boca que abre (boneco_boca, escala z =
    abertura), nariz. Cabeça em boneco_cabeca (o pivô no pescoço). A criança (boneco_crianca) tem as proporções dela."""
    P = {**PROP[idade], **CORPOS[corpo]}
    gr = P["gross"]
    root = empty(nome)
    q, ph, pw, pd, px = P["quadril"], P["perna_h"], P["perna_w"], P["perna_d"], P["perna_x"]
    # ---- as pernas: calça, shorts, perna nua e os quatro calçados
    for sx, nm in ((-1, "E"), (1, "D")):
        x = sx * px
        p = pivot(f"boneco_perna{nm}", (x, 0, q), root)
        zc = 0.11 + ph / 2  # o centro da perna (o calçado ocupa os 11 cm de baixo)
        g = pivot(f"boneco_calca{nm}", (x, 0, q), root)
        adopt(box((pw, pd, ph + 0.02), (x, 0, zc), E.CALCA, bevel=0.06 * pw / 0.17, seg=6), g)
        adopt(g, p)
        g = pivot(f"boneco_pernaNua{nm}", (x, 0, q), root)
        adopt(box((pw * 0.78, pd * 0.78, ph + 0.02), (x, 0, zc), E.PELE, bevel=0.045 * pw / 0.17, seg=6), g)
        adopt(g, p)
        g = pivot(f"boneco_shorts{nm}", (x, 0, q), root)
        adopt(box((pw * 1.04, pd * 1.04, ph * 0.42), (x, 0, q - ph * 0.19), E.CALCA, bevel=0.05 * pw / 0.17, seg=6), g)
        adopt(box((pw * 1.06, pd * 1.06, 0.03), (x, 0, q - ph * 0.39), E.ROUPA2, bevel=0.012, seg=3), g)  # a barra
        adopt(g, p)
        k = pw / 0.17
        # tênis: sola clara, cabedal, biqueira e o cadarço
        g = pivot(f"boneco_tenis{nm}", (x, 0, 0.1), root)
        adopt(box((0.2 * k, 0.3 * k, 0.045), (x, -0.04 * k, 0.0225), E.SOLA, bevel=0.018, seg=4), g)
        adopt(box((0.18 * k, 0.27 * k, 0.085), (x, -0.035 * k, 0.085), E.SAPATO, bevel=0.035, seg=5), g)
        adopt(box((0.17 * k, 0.08 * k, 0.06), (x, -0.16 * k, 0.07), E.SOLA, bevel=0.025, seg=4), g)
        for j in range(3):
            adopt(box((0.09 * k, 0.012, 0.012), (x, (-0.13 + j * 0.045) * k, 0.13), E.CADARCO, bevel=0.004, seg=1, rot=(0.5, 0, 0)), g)
        adopt(g, p)
        # sapato social: baixo, bico arredondado, sola fina escura e o salto
        g = pivot(f"boneco_social{nm}", (x, 0, 0.1), root)
        adopt(box((0.17 * k, 0.29 * k, 0.025), (x, -0.045 * k, 0.0125), E.ESCURO, bevel=0.01, seg=3), g)
        adopt(box((0.16 * k, 0.27 * k, 0.075), (x, -0.04 * k, 0.06), E.SAPATO, bevel=0.035, seg=6), g)
        adopt(box((0.15 * k, 0.07 * k, 0.04), (x, 0.06 * k, 0.012), E.ESCURO, bevel=0.008, seg=2), g)    # salto
        adopt(box((0.1 * k, 0.012, 0.03), (x, -0.06 * k, 0.1), E.ESCURO, bevel=0.006, seg=2), g)          # a fivela
        adopt(g, p)
        # bota: o cano até a canela, sola grossa e a costura
        g = pivot(f"boneco_bota{nm}", (x, 0, 0.1), root)
        adopt(box((0.2 * k, 0.31 * k, 0.05), (x, -0.045 * k, 0.025), E.ESCURO, bevel=0.015, seg=3), g)
        adopt(box((0.185 * k, 0.28 * k, 0.1), (x, -0.04 * k, 0.095), E.SAPATO, bevel=0.04, seg=5), g)
        adopt(box(((pw + 0.02), (pd + 0.02), 0.2), (x, 0, 0.2), E.SAPATO, bevel=0.05, seg=5), g)            # o cano
        adopt(box(((pw + 0.03), (pd + 0.03), 0.025), (x, 0, 0.29), E.ESCURO, bevel=0.01, seg=3), g)        # a borda
        adopt(g, p)
        # sandália: a sola, as tiras e o pé à mostra
        g = pivot(f"boneco_sandalia{nm}", (x, 0, 0.1), root)
        adopt(box((0.17 * k, 0.29 * k, 0.03), (x, -0.045 * k, 0.015), E.SOLA, bevel=0.012, seg=3), g)
        adopt(box((0.14 * k, 0.25 * k, 0.07), (x, -0.04 * k, 0.065), E.PELE, bevel=0.03, seg=5), g)       # o pé
        for yy in (-0.12, -0.02):
            adopt(box((0.16 * k, 0.03, 0.03), (x, yy * k, 0.085), E.SAPATO, bevel=0.01, seg=2), g)
        adopt(g, p)
    # a saia (fica no quadril, em volta das duas pernas)
    sa = pivot("boneco_saia", (0, 0, q), root)
    adopt(cyl(P["tronco_w"] * 0.5, ph * 0.55, (0, 0, q - ph * 0.22), E.CALCA, verts=40, bevel=0.02, r2=P["tronco_w"] * 0.47), sa)
    adopt(torus(P["tronco_w"] * 0.47, 0.012, (0, 0, q + ph * 0.05), E.ROUPA2), sa)
    sa.scale = (1, P["tronco_d"] / P["tronco_w"] * 1.15, 1)

    # ---- o tronco: cada modelo de cima num grupo dentro de boneco_tronco (o pivô respira)
    tz0, th, tw, td = P["tronco_z0"], P["tronco_h"], P["tronco_w"], P["tronco_d"]
    zc = tz0 + th / 2
    tr = pivot("boneco_tronco", (0, 0, tz0), root)
    def grupo(n):
        g = pivot(f"boneco_cima_{n}", (0, 0, tz0), root); adopt(g, tr); return g
    pesc = P["pescoco"]
    BR = (tw * 0.5, 0.88, 0.8)              # o raio da barriga e a escala em y (para a frente) e em z
    BC = (td * 0.15, tz0 + th * 0.44)       # o centro: um pouco à frente do meio, abaixo do peito
    def barriga(g, m):
        if P.get("barriga"):
            adopt(sphere(BR[0], (0, -BC[0], BC[1]), m, scale=(1.0, BR[1], BR[2]), sub=4), g)
    def tronco_roupa(g, size, m, bevel):
        """O corpo da roupa. No gordo, a caixa e a barriga viram uma peça só (fundidas e refeitas por voxel, com a
        curva suave entre o peito e a barriga, sem a emenda de uma bola encostada), e o tecido é mapeado de novo."""
        o = box(size, (0, 0, zc), m, bevel=bevel, seg=6)
        if P.get("barriga"):
            b = sphere(BR[0], (0, -BC[0], BC[1]), m, scale=(1.06, BR[1], BR[2]), sub=4)
            active(o); b.select_set(True); bpy.ops.object.join()
            md = o.modifiers.new("rm", 'REMESH'); md.mode = 'VOXEL'; md.voxel_size = 0.011; md.use_smooth_shade = True
            bpy.ops.object.modifier_apply(modifier=md.name)
            md = o.modifiers.new("sm", 'SMOOTH'); md.factor = 0.5; md.iterations = 3
            bpy.ops.object.modifier_apply(modifier=md.name)
            bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT')
            try:
                bpy.ops.uv.cube_project(cube_size=0.5)
            except RuntimeError:
                bpy.ops.uv.smart_project(angle_limit=1.15, island_margin=0.01)
            bpy.ops.object.mode_set(mode='OBJECT')
            bpy.ops.object.shade_smooth()
        adopt(o, g)
        return o
    def frente(z, extra=0.0):
        """o y da frente do tronco na altura z (negativo = para a frente), seguindo a barriga do gordo"""
        y = -td / 2
        if P.get("barriga"):
            u = (z - BC[1]) / (BR[0] * BR[2])
            if abs(u) < 1:
                y = min(y, -BC[0] - BR[0] * BR[1] * math.sqrt(1 - u * u))
        return y - extra
    # moletom: barra e punhos de ribana, bolso canguru com costura, gola e o cordão do capuz
    g = grupo("moletom")
    tronco_roupa(g, (tw, td, th), E.ROUPA, 0.1 * tw / 0.52)
    adopt(box((tw + 0.015, td + 0.015, 0.07), (0, 0, tz0 + 0.03), E.ROUPA2, bevel=0.025, seg=4), g)
    zb = tz0 + th * (0.26 if not P.get("barriga") else 0.2)
    adopt(box((tw * 0.62, 0.02, th * 0.26), (0, frente(zb, 0.002), zb), E.ROUPA, bevel=0.02, seg=3, rot=(0.25 if P.get("barriga") else 0, 0, 0)), g)
    adopt(box((tw * 0.58, 0.008, 0.008), (0, frente(zb + th * 0.12, 0.013), zb + th * 0.12), E.COSTURA, bevel=0.0), g)
    adopt(torus(0.115 * tw / 0.52, 0.034, (0, 0, pesc + 0.005), E.ROUPA2), g)
    for sx in (-1, 1):
        adopt(tube([(sx * 0.05, -0.12 * td / 0.32, pesc), (sx * 0.055, -td / 2 - 0.008, pesc - 0.04), (sx * 0.06, -td / 2 - 0.012, pesc - 0.13)], 0.008, E.CADARCO), g)
        adopt(cyl(0.012, 0.035, (sx * 0.06, -td / 2 - 0.012, pesc - 0.15), E.ACO, verts=10, bevel=0.003), g)
    # camiseta: corpo liso, gola redonda fina e a barra com costura
    g = grupo("camiseta")
    tronco_roupa(g, (tw * 0.97, td * 0.95, th), E.ROUPA, 0.09 * tw / 0.52)
    adopt(torus(0.1 * tw / 0.52, 0.018, (0, 0, pesc - 0.005), E.ROUPA2), g)
    adopt(box((tw * 0.97 + 0.004, td * 0.95 + 0.004, 0.008), (0, 0, tz0 + 0.04), E.COSTURA, bevel=0.0), g)
    # camisa social: corpo, colarinho em pé, a carcela com os botões e o cinto
    g = grupo("camisa")
    tronco_roupa(g, (tw * 0.97, td * 0.95, th), E.ROUPA, 0.09 * tw / 0.52)
    for sx in (-1, 1):
        adopt(box((0.12 * tw / 0.52, 0.03, 0.07), (sx * 0.055, -0.1 * td / 0.32, pesc - 0.02), E.ROUPA, bevel=0.012, seg=2, rot=(0.35, 0, sx * -0.55)), g)
    # a carcela e os botões seguem a curva da frente (no gordo, a barriga)
    adopt(tube([(0, frente(tz0 + th * k / 10, 0.004), tz0 + th * k / 10) for k in range(1, 10)], 0.016, E.ROUPA), g)
    for j in range(4):
        z = tz0 + th * (0.25 + j * 0.2)
        adopt(cyl(0.011, 0.008, (0, frente(z, 0.019), z), E.ROUPA2, rot=(PI / 2, 0, 0), verts=12, bevel=0.002), g)
    adopt(box((tw * 0.98 + 0.01, td * 0.96 + 0.01, 0.04), (0, 0, tz0 + 0.02), E.ESCURO, bevel=0.012, seg=3), g)
    adopt(box((0.06, 0.012, 0.035), (0, -td * 0.49 - 0.008, tz0 + 0.02), E.ACO, bevel=0.006, seg=2), g)
    # blazer (terno): a camisa por baixo no V, as duas frentes com lapela, os botões e o bolso
    g = grupo("blazer")
    tronco_roupa(g, (tw * 0.98, td * 0.96, th), E.ROUPA2, 0.09 * tw / 0.52)   # a camisa (com a barriga, entre as frentes abertas)
    for sx in (-1, 1):
        adopt(box((tw * 0.52, td + 0.03, th + 0.06), (sx * tw * 0.255, 0.008, zc - 0.02), E.ROUPA, bevel=0.06 * tw / 0.52, seg=6), g)
        adopt(box((0.07 * tw / 0.52, 0.025, th * 0.5), (sx * 0.07 * tw / 0.52, -td / 2 - 0.02, tz0 + th * 0.72), E.ROUPA, bevel=0.012, seg=2, rot=(0, sx * 0.35, 0)), g)  # lapela
        adopt(box((0.1 * tw / 0.52, 0.01, 0.012), (sx * tw * 0.3, -td / 2 - 0.02, tz0 + th * 0.5), E.COSTURA, bevel=0.0), g)  # bolso
    adopt(box((0.05, 0.03, th * 0.34), (0, -td / 2 - 0.006, tz0 + th * 0.78), E.ROUPA2, bevel=0.01, seg=2), g)  # a camisa no V
    for j in range(2):
        adopt(cyl(0.013, 0.01, (0.018, -td / 2 - 0.03, tz0 + th * (0.22 + j * 0.18)), E.ESCURO, rot=(PI / 2, 0, 0), verts=12, bevel=0.002), g)
    # jaqueta: mais larga, gola em pé, o zíper, os bolsos e a barra e os punhos de ribana
    g = grupo("jaqueta")
    tronco_roupa(g, (tw + 0.03, td + 0.03, th + 0.02), E.ROUPA, 0.09 * tw / 0.52)
    adopt(torus(0.13 * tw / 0.52, 0.03, (0, 0, pesc - 0.01), E.ROUPA2), g)
    adopt(tube([(0, frente(tz0 + th * k / 10, 0.02 if not P.get("barriga") else 0.006), tz0 + th * k / 10) for k in range(1, 10)], 0.008, E.ACO), g)  # o zíper segue a curva
    adopt(box((tw + 0.04, td + 0.04, 0.06), (0, 0, tz0 + 0.03), E.ROUPA2, bevel=0.022, seg=4), g)
    for sx in (-1, 1):
        adopt(box((0.12 * tw / 0.52, 0.01, 0.012), (sx * tw * 0.27, -td / 2 - 0.018, tz0 + th * 0.36), E.COSTURA, bevel=0.0, rot=(0, sx * 0.9, 0)), g)
    # vestido: o corpo e a saia rodada numa peça só, com a faixa na cintura
    g = grupo("vestido")
    tronco_roupa(g, (tw * 0.95, td * 0.93, th), E.ROUPA, 0.09 * tw / 0.52)
    adopt(cyl(tw * 0.47, ph * 0.72, (0, 0, tz0 - ph * 0.3), E.ROUPA, verts=40, bevel=0.02, r2=tw * 0.44), g)
    adopt(torus(tw * 0.45, 0.016, (0, 0, tz0 + 0.03), E.ROUPA2), g)
    adopt(torus(0.1 * tw / 0.52, 0.016, (0, 0, pesc - 0.008), E.ROUPA2), g)
    for o in g.children:
        if o.type == 'MESH' and o.data.materials and o.data.materials[0] == E.ROUPA and o.location.z < tz0:
            o.scale = (1, td / tw * 1.2, 1)
    adopt(screen((0.3 * tw / 0.52, 0.004, 0.16 * th / 0.5), (0, frente(tz0 + th * 0.55, 0.002), tz0 + th * 0.55), E.ROUPA, None, "boneco_peito_face"), tr)  # adopt: a altura é contada do chão

    # ---- o fone no pescoço
    fone = pivot("boneco_fone", (0, 0, pesc + 0.01), root)
    kz = pesc - 0.99
    pts = [(-0.22, 0.0, 1.1 + kz), (-0.21, 0.1, 1.13 + kz), (-0.13, 0.19, 1.15 + kz), (0.0, 0.22, 1.16 + kz), (0.13, 0.19, 1.15 + kz), (0.21, 0.1, 1.13 + kz), (0.22, 0.0, 1.1 + kz)]
    adopt(tube(pts, 0.032, E.FONE), fone)
    adopt(tube([(x * 0.85, y * 0.85 + 0.005, z - 0.01) for (x, y, z) in pts[1:-1]], 0.022, E.ESCURO), fone)
    for sx in (-1, 1):
        adopt(box((0.025, 0.03, 0.11), (sx * 0.22, -0.03, 1.06 + kz), E.ACO, bevel=0.008, seg=2), fone)
        adopt(cyl(0.115, 0.075, (sx * 0.2, -0.12, 1.0 + kz), E.FONE, rot=(PI / 2 - 0.35, 0, sx * 0.5), verts=36, bevel=0.03, seg=4), fone)
        adopt(torus(0.085, 0.03, (sx * 0.175, -0.085, 1.025 + kz), E.ESCURO, rot=(PI / 2 - 0.35, 0, sx * 0.5)), fone)
        adopt(cyl(0.06, 0.02, (sx * 0.225, -0.155, 0.975 + kz), E.ESCURO, rot=(PI / 2 - 0.35, 0, sx * 0.5), verts=28, bevel=0.006), fone)
    if idade == "crianca":
        fone.scale = (0.8, 0.8, 0.8)

    # ---- os braços: a manga longa (com punho) e a curta (com o antebraço), e a mão
    oz, bl, bx = P["ombro_z"], P["braco"], P["braco_x"]
    kb = bl / 0.4
    for sx, nm in ((-1, "E"), (1, "D")):
        p = pivot(f"boneco_braco{nm}", (sx * bx, 0, oz), root)
        x = sx * (bx + 0.02 * kb)
        lg = pivot(f"boneco_mangaLonga{nm}", (sx * bx, 0, oz), root)
        adopt(box((0.13 * kb ** 0.5 * gr, 0.15 * kb ** 0.5 * gr, bl), (x, 0, oz - bl / 2 + 0.02), E.ROUPA, bevel=0.055 * kb * min(gr, 1), seg=6), lg)
        adopt(box((0.14 * kb ** 0.5 * gr, 0.16 * kb ** 0.5 * gr, 0.06), (x, 0, oz - bl + 0.025), E.ROUPA2, bevel=0.022, seg=4), lg)
        adopt(lg, p)
        ct = pivot(f"boneco_mangaCurta{nm}", (sx * bx, 0, oz), root)
        adopt(box((0.14 * kb ** 0.5 * gr, 0.16 * kb ** 0.5 * gr, bl * 0.38), (x, 0, oz - bl * 0.17), E.ROUPA, bevel=0.05 * kb * min(gr, 1), seg=6), ct)
        adopt(box((0.105 * kb ** 0.5 * gr, 0.12 * kb ** 0.5 * gr, bl * 0.7), (x, 0, oz - bl * 0.6), E.PELE, bevel=0.045 * kb * min(gr, 1), seg=6), ct)
        adopt(ct, p)
        adopt(box((0.12 * kb ** 0.5 * min(gr, 1.15), 0.13 * kb ** 0.5 * min(gr, 1.15), 0.11 * kb), (x, 0, oz - bl - 0.04 * kb), E.PELE, bevel=0.045 * kb, seg=5), p)
        if nm == "D":  # o dedo que aponta (o three.js mostra só no `aponta`)
            d = pivot("boneco_dedoD", (x, 0, oz - bl - 0.09 * kb), root)
            adopt(box((0.035 * kb ** 0.5, 0.04 * kb ** 0.5, 0.11 * kb), (x, -0.01, oz - bl - 0.13 * kb), E.PELE, bevel=0.016 * kb, seg=4), d)
            adopt(d, p)

    # ---- a cabeça (modelada no tamanho do adulto; a da criança é a mesma cabeça mais redonda, depois escalada)
    cab = pivot("boneco_cabeca", (0, 0, 0.99), root)
    adopt(box((P["pescoco_w"], P["pescoco_w"], 0.1), (0, 0, 1.01), E.PELE, bevel=0.03), cab)
    if P.get("barriga"):  # o rosto cheio: bochechas, o queixo redondo e a papada leve
        for sx in (-1, 1):
            adopt(sphere(0.1, (sx * 0.22, -0.2, 1.16), E.PELE, scale=(0.9, 0.75, 0.85), sub=3), cab)
        adopt(sphere(0.2, (0, -0.13, 1.06), E.PELE, scale=(1.05, 0.75, 0.42), sub=4), cab)   # a papada
    adopt(box((0.6, 0.54, 0.58), (0, 0, 1.33), E.PELE, bevel=P["bisel"], seg=8, name="boneco_rosto"), cab)
    for sx in (-1, 1):
        adopt(box((0.04, 0.1, 0.12), (sx * 0.31, 0.0, 1.3), E.PELE, bevel=0.015), cab)  # orelhas
    ko = P["olho"]
    for nm, sx in (("E", -1), ("D", 1)):
        gz = 1.36 if idade == "adulto" else 1.345
        o = pivot(f"boneco_olho{nm}", (sx * 0.13, -0.282, gz), root)
        adopt(box((0.12 * ko, 0.02, 0.1 * ko), (sx * 0.13, -0.282, gz), E.OLHO_BRANCO, bevel=0.012 * ko, seg=2), o)
        adopt(box((0.052 * ko, 0.02, 0.064 * ko), (sx * 0.13, -0.294, gz), E.OLHO, bevel=0.008 * ko, seg=2, name=f"boneco_pupila{nm}"), o)
        if idade == "crianca":
            adopt(sphere(0.012, (sx * 0.13 + 0.012, -0.306, gz + 0.018), E.OLHO_BRANCO, sub=2), o)  # o brilho no olho
        adopt(o, cab)
        ci = pivot(f"boneco_cilios{nm}", (sx * 0.13, -0.292, gz + 0.05 * ko), root)
        for k in (-1, 0, 1):
            adopt(box((0.022, 0.012, 0.04), (sx * 0.13 + k * 0.035 + sx * 0.02, -0.294, gz + 0.065 * ko + abs(k) * -0.006), E.OLHO, bevel=0.005, seg=1, rot=(0, -sx * (0.35 + k * 0.25), 0)), ci)
        adopt(ci, cab)
    for sx, nm in ((-1, "E"), (1, "D")):
        zb = 1.46 if idade == "adulto" else 1.47
        s = pivot(f"boneco_sobrancelha{nm}", (sx * 0.13, -0.285, zb), root)
        adopt(box((0.15, 0.03, 0.036), (sx * 0.13, -0.285, zb), E.CABELO, bevel=0.01, seg=2), s)
        adopt(s, cab)
    kn = P["nariz"]
    adopt(box((0.085 * kn, 0.09 * kn, 0.11 * kn), (0, -0.27 - 0.03 * kn, 1.27 if idade == "adulto" else 1.25), E.PELE, bevel=0.025 * kn, name="boneco_nariz"), cab)
    kbo = P["boca"]; zb = 1.15 if idade == "adulto" else 1.16
    boca = pivot("boneco_boca", (0, -0.28, zb), root)
    adopt(box((0.17 * kbo, 0.02, 0.08 * kbo), (0, -0.28, zb), E.BOCA, bevel=0.008, seg=2), boca)
    adopt(box((0.11 * kbo, 0.021, 0.025 * kbo), (0, -0.285, zb - 0.025 * kbo), E.LINGUA, bevel=0.006, seg=1), boca)
    adopt(box((0.15 * kbo, 0.022, 0.018 * kbo), (0, -0.287, zb + 0.03 * kbo), E.OLHO_BRANCO, bevel=0.004, seg=1), boca)
    adopt(boca, cab)
    if idade == "crianca":
        for sx in (-1, 1):
            adopt(sphere(0.045, (sx * 0.2, -0.27, 1.22), E.BOCHECHA, scale=(1, 0.3, 0.7), sub=2), cab)  # bochechas
    big = pivot("boneco_bigode", (0, -0.29, 1.2), root)
    adopt(box((0.2, 0.03, 0.04), (0, -0.29, 1.2), E.CABELO, bevel=0.012, seg=2), big)
    adopt(big, cab)
    bar = pivot("boneco_barba", (0, -0.27, 1.07), root)
    adopt(box((0.14, 0.04, 0.07), (0, -0.282, 1.075), E.CABELO, bevel=0.012), bar)
    for sx in (-1, 1):
        adopt(box((0.05, 0.3, 0.2), (sx * 0.29, -0.1, 1.17), E.CABELO, bevel=0.012), bar)
    adopt(bar, cab)
    oc = pivot("boneco_oculos", (0, -0.3, 1.36), root)
    for sx in (-1, 1):
        x = sx * 0.13
        for (w, h, dx, dz) in ((0.21, 0.034, 0, 0.08), (0.21, 0.034, 0, -0.08), (0.034, 0.19, -0.088, 0), (0.034, 0.19, 0.088, 0)):
            adopt(box((w, 0.03, h), (x + dx, -0.306, 1.36 + dz), E.OCULOS, bevel=0.01, seg=2), oc)
        adopt(box((0.024, 0.3, 0.024), (sx * 0.305, -0.15, 1.4), E.OCULOS, bevel=0.008, seg=2), oc)
    adopt(box((0.06, 0.024, 0.024), (0, -0.305, 1.39), E.OCULOS, bevel=0.008, seg=2), oc)
    adopt(oc, cab)
    curto = pivot("boneco_cabelo_curto", (0, 0, 1.62), root)
    adopt(box((0.63, 0.57, 0.09), (0, 0.0, 1.63), E.CABELO, bevel=0.035), curto)
    adopt(box((0.63, 0.12, 0.34), (0, 0.24, 1.5), E.CABELO, bevel=0.04), curto)
    for sx in (-1, 1):
        adopt(box((0.04, 0.42, 0.22), (sx * 0.305, 0.05, 1.53), E.CABELO, bevel=0.012), curto)
    adopt(box((0.6, 0.06, 0.07), (0, -0.27, 1.6), E.CABELO, bevel=0.02), curto)
    adopt(curto, cab)
    pad = pivot("boneco_cabelo_padrao", (0, 0, 1.62), root)
    adopt(box((0.64, 0.58, 0.17), (0, 0.01, 1.66), E.CABELO, bevel=0.075, seg=7), pad)
    adopt(box((0.64, 0.17, 0.4), (0, 0.22, 1.5), E.CABELO, bevel=0.07, seg=6), pad)
    for sx in (-1, 1):
        adopt(box((0.05, 0.4, 0.24), (sx * 0.305, 0.06, 1.53), E.CABELO, bevel=0.02, seg=4), pad)
    for x, w, h, y, z, inc, gira in ((-0.18, 0.2, 0.14, -0.262, 1.635, -0.12, 0.1), (0.0, 0.3, 0.19, -0.272, 1.61, -0.2, 0.24),
                                     (0.2, 0.22, 0.16, -0.282, 1.585, -0.26, 0.38), (0.08, 0.16, 0.1, -0.29, 1.66, -0.3, 0.18)):
        adopt(box((w, 0.09, h), (x, y, z), E.CABELO, bevel=0.042, seg=6, rot=(inc, gira, 0)), pad)
    adopt(box((0.012, 0.3, 0.02), (-0.13, -0.02, 1.748), E.COSTURA, bevel=0.004, seg=1), pad)
    adopt(pad, cab)
    top = pivot("boneco_cabelo_topete", (0, 0, 1.7), root)
    adopt(box((0.4, 0.18, 0.08), (0.04, -0.19, 1.7), E.CABELO, bevel=0.035, rot=(0.35, 0, 0.08)), top)
    adopt(top, cab)
    longo = pivot("boneco_cabelo_longo", (0, 0.0, 1.62), root)
    adopt(box((0.66, 0.6, 0.17), (0, 0.01, 1.665), E.CABELO, bevel=0.075, seg=7), longo)
    adopt(box((0.68, 0.17, 0.72), (0, 0.235, 1.3), E.CABELO, bevel=0.075, seg=6), longo)
    for sx in (-1, 1):
        adopt(box((0.085, 0.44, 0.62), (sx * 0.318, 0.03, 1.3), E.CABELO, bevel=0.04, seg=5), longo)
        adopt(box((0.11, 0.3, 0.16), (sx * 0.325, 0.07, 0.99), E.CABELO, bevel=0.05, seg=5, rot=(0, sx * 0.18, 0)), longo)
        adopt(box((0.3, 0.09, 0.15), (sx * 0.155, -0.272, 1.6), E.CABELO, bevel=0.042, seg=6, rot=(-0.15, sx * 0.2, 0)), longo)
    adopt(box((0.012, 0.32, 0.02), (0, -0.02, 1.752), E.COSTURA, bevel=0.004, seg=1), longo)
    adopt(longo, cab)
    coque = pivot("boneco_cabelo_coque", (0, 0, 1.62), root)
    adopt(box((0.645, 0.585, 0.16), (0, 0.01, 1.66), E.CABELO, bevel=0.075, seg=7), coque)
    adopt(box((0.645, 0.16, 0.36), (0, 0.225, 1.51), E.CABELO, bevel=0.07, seg=6), coque)
    for sx in (-1, 1):
        adopt(box((0.05, 0.4, 0.22), (sx * 0.305, 0.06, 1.55), E.CABELO, bevel=0.02, seg=4), coque)
    adopt(box((0.6, 0.07, 0.06), (0, -0.268, 1.63), E.CABELO, bevel=0.028, seg=4), coque)
    adopt(sphere(0.135, (0, 0.13, 1.83), E.CABELO, scale=(1, 1, 0.85), sub=3), coque)
    adopt(cyl(0.1, 0.035, (0, 0.11, 1.75), E.FONE, verts=24, bevel=0.01), coque)
    adopt(coque, cab)
    # o cacheado de verdade: a massa com volume (mais larga que a cabeça, bem redonda, que emoldura o rosto sem
    # tapar), e por cima dela os cachos definidos: molas curtas saindo da superfície em todas as direções
    cach = pivot("boneco_cabelo_cacheado", (0, 0, 1.6), root)
    adopt(box((0.66, 0.6, 0.2), (0, 0.01, 1.66), E.CABELO, bevel=0.09, seg=7), cach)            # a calota (cobre as quinas)
    adopt(sphere(0.42, (0, 0.1, 1.62), E.CABELO, scale=(1.0, 0.9, 0.7), sub=4), cach)
    adopt(box((0.7, 0.26, 0.5), (0, 0.2, 1.38), E.CABELO, bevel=0.12, seg=6), cach)             # a nuca
    for sx in (-1, 1):
        adopt(sphere(0.17, (sx * 0.31, 0.06, 1.42), E.CABELO, scale=(0.75, 1.1, 1.15), sub=3), cach)  # as laterais
    random.seed(52)
    feitos = 0
    for i in range(400):
        if feitos >= 70:
            break
        u = random.uniform(0, 2 * PI); v = random.uniform(-0.35, 1.0)
        nx, ny, nz = math.cos(u) * math.cos(v * PI / 2), math.sin(u) * math.cos(v * PI / 2), math.sin(v * PI / 2)
        cx, cy, cz = nx * 0.42, ny * 0.42 * 0.9 + 0.1, nz * 0.42 * 0.7 + 1.62
        if cy < -0.15 and cz < 1.62:
            continue  # o rosto fica livre
        if cz < 1.3:
            continue
        _cacho((cx, cy, cz), (nx, ny, nz * 0.8 + 0.2), random.uniform(0.022, 0.03), random.uniform(0.06, 0.09), E.CABELO, cach, voltas=random.uniform(1.6, 2.4), fio=random.uniform(0.016, 0.02))
        feitos += 1
    for sx in (-1, 1):  # os cachinhos da franja, na linha da testa
        for k in range(3):
            _cacho((sx * (0.08 + k * 0.08), -0.27, 1.64 - k * 0.02), (sx * 0.2, -1, -0.3), 0.024, 0.06, E.CABELO, cach, voltas=1.8, fio=0.017)
    adopt(cach, cab)
    bone = pivot("boneco_bone", (0, 0, 1.62), root)
    adopt(dome(0.33, (0, 0.02, 1.6), E.BONE, scale=(1.0, 0.95, 0.62)), bone)
    adopt(box((0.5, 0.3, 0.035), (0, -0.36, 1.6), E.BONE, bevel=0.012), bone)
    adopt(bone, cab)
    if idade == "crianca":
        # a cabeça da criança: a mesma, escalada a partir do pescoço, que sobe para o pescoço dela
        bpy.context.view_layer.update()
        cab.location = (0, 0, P["pescoco"]); cab.scale = (P["cabeca"],) * 3
    elif P["cabeca_x"] != 1:
        cab.scale = (P["cabeca_x"], 1, 1)  # o rosto fino do magro e o largo do gordo
    return root


def boneco():
    return _boneco("boneco", "adulto")


def boneco_magro():
    """O boneco magro: os mesmos nós e opções do boneco (a ficha escolhe com corpo: "magro")."""
    return _boneco("boneco_magro", "adulto", "magro")


def boneco_gordo():
    """O boneco gordo: os mesmos nós e opções do boneco (a ficha escolhe com corpo: "gordo")."""
    return _boneco("boneco_gordo", "adulto", "gordo")


def boneco_crianca():
    """A criança: proporção de criança (cabeça grande, rosto redondo, olhos grandes com brilho, nariz e boca pequenos,
    bochecha, pernas e braços curtos). Os mesmos nós e as mesmas opções do boneco."""
    return _boneco("boneco_crianca", "crianca")


def gato():
    """O gato que conversa (sentado, 1,3 m até a ponta da orelha): cara de brinquedo, olhos grandes de íris verde
    com a pupila em fenda, focinho claro, nariz rosa, bigodes, orelhas com o lado de dentro rosa, listras de gato
    malhado, rabo enrolado do lado. CONTRATO DO ROSTO: gato_cabeca, gato_olhoE/D, gato_pupilaE/D,
    gato_sobrancelhaE/D (as listras escuras em cima dos olhos), gato_boca e gato_bracoE/D (as patas da frente, que
    gesticulam). Olhos a 1,06 m, boca a 0,86 m, a cara 0,26 m à frente do centro. Cores trocáveis pelos materiais
    pelo, pelo_claro, pelo_escuro e olho_gato."""
    root = empty("gato")
    sphere(0.34, (0, 0.04, 0.4), E.PELO, scale=(1.0, 0.92, 1.12), sub=4, parent=root, name="gato_corpo")
    sphere(0.22, (0, -0.2, 0.44), E.PELO2, scale=(0.9, 0.5, 1.15), sub=4, parent=root)            # o peito claro
    for sx in (-1, 1):
        sphere(0.17, (sx * 0.22, 0.08, 0.17), E.PELO, scale=(0.75, 1.25, 0.95), sub=3, parent=root)   # as coxas
        sphere(0.07, (sx * 0.2, -0.16, 0.04), E.PELO2, scale=(1.1, 1.5, 0.65), sub=3, parent=root)   # as patas de trás
    for k in range(3):  # as listras nas costas
        box((0.34 - k * 0.04, 0.05, 0.05), (0, 0.32 - k * 0.005, 0.62 - k * 0.12), E.PELO3, bevel=0.024, seg=4, parent=root, rot=(0.35, 0, 0))
    # o rabo: sai de trás, contorna o lado e sobe com a ponta escura
    pts = [(0.08, 0.34, 0.12), (0.3, 0.3, 0.07), (0.44, 0.08, 0.08), (0.46, -0.12, 0.16), (0.42, -0.24, 0.3), (0.38, -0.27, 0.42)]
    tube(pts, 0.055, E.PELO, parent=root)
    sphere(0.058, (0.38, -0.27, 0.44), E.PELO3, scale=(1, 1, 1.3), sub=3, parent=root)
    # as patas da frente (os "braços", que apontam e gesticulam)
    for sx, nm in ((-1, "E"), (1, "D")):
        p = pivot(f"gato_braco{nm}", (sx * 0.15, -0.14, 0.62), root)
        adopt(cyl(0.065, 0.5, (sx * 0.15, -0.17, 0.37), E.PELO, verts=24, bevel=0.03, r2=0.07), p)
        adopt(sphere(0.08, (sx * 0.15, -0.2, 0.08), E.PELO2, scale=(1, 1.25, 0.7), sub=3), p)
        for k in (-1, 0, 1):
            adopt(box((0.012, 0.02, 0.03), (sx * 0.15 + k * 0.03, -0.29, 0.075), E.PELO3, bevel=0.005, seg=1), p)  # os dedos
        if nm == "D":  # o dedinho que aponta: um dedo da pata, comprido, com a almofada rosa
            d = pivot("gato_dedoD", (sx * 0.15, -0.2, 0.04), root)
            adopt(cyl(0.028, 0.075, (sx * 0.15, -0.23, 0.065), E.PELO2, verts=16, bevel=0.012, r2=0.02), d)
            adopt(sphere(0.018, (sx * 0.15, -0.235, 0.035), E.NARIZ, sub=2), d)
            adopt(d, p)
    # a cabeça
    cab = pivot("gato_cabeca", (0, -0.02, 0.76), root)
    adopt(box((0.6, 0.48, 0.46), (0, -0.02, 1.02), E.PELO, bevel=0.17, seg=8, name="gato_rosto"), cab)
    for sx in (-1, 1):
        adopt(sphere(0.12, (sx * 0.2, -0.17, 0.9), E.PELO, scale=(1.1, 0.8, 0.8), sub=3), cab)       # as bochechas
        # as orelhas: pirâmides de bico arredondado, com o lado de dentro rosa
        adopt(cyl(0.13, 0.22, (sx * 0.18, 0.0, 1.29), E.PELO, verts=4, bevel=0.03, r2=0.02, rot=(0, sx * -0.25, PI / 4)), cab)
        adopt(cyl(0.075, 0.15, (sx * 0.175, -0.065, 1.27), E.NARIZ, verts=4, bevel=0.02, r2=0.012, rot=(0, sx * -0.25, PI / 4)), cab)
    for k in (-1, 0, 1):  # as listras da testa
        adopt(box((0.035, 0.03, 0.1 - abs(k) * 0.03), (k * 0.07, -0.26, 1.2 - abs(k) * 0.01), E.PELO3, bevel=0.013, seg=3), cab)
    adopt(sphere(0.15, (0, -0.24, 0.9), E.PELO2, scale=(1.25, 0.6, 0.7), sub=4), cab)               # o focinho
    adopt(box((0.075, 0.04, 0.05), (0, -0.335, 0.95), E.NARIZ, bevel=0.02, seg=4), cab)               # o nariz
    adopt(box((0.012, 0.02, 0.05), (0, -0.34, 0.905), E.PELO3, bevel=0.005, seg=1), cab)             # o risco do nariz à boca
    for sx in (-1, 1):  # os bigodes, três de cada lado (grossos o bastante para não tremular de longe)
        for k, (dz, ang) in enumerate(((0.025, 0.12), (0.0, 0.0), (-0.025, -0.12))):
            x0, z0 = sx * 0.1, 0.91 + dz
            adopt(tube([(x0, -0.32, z0), (x0 + sx * 0.16, -0.31, z0 + ang * 0.6 + 0.01), (x0 + sx * 0.28, -0.29, z0 + ang * 1.3)], 0.0065, E.BIGODE), cab)
    for sx, nm in ((-1, "E"), (1, "D")):
        x = sx * 0.13
        o = pivot(f"gato_olho{nm}", (x, -0.272, 1.05), root)
        adopt(box((0.135, 0.025, 0.155), (x, -0.272, 1.05), E.OLHO_GATO, bevel=0.055, seg=6), o)          # a íris
        adopt(box((0.032, 0.02, 0.125), (x, -0.287, 1.05), E.OLHO, bevel=0.012, seg=3, name=f"gato_pupila{nm}"), o)  # a fenda
        adopt(sphere(0.015, (x + 0.032, -0.296, 1.09), E.OLHO_BRANCO, sub=2), o)                          # o brilho
        adopt(o, cab)
        s = pivot(f"gato_sobrancelha{nm}", (x, -0.272, 1.16), root)
        adopt(box((0.11, 0.025, 0.03), (x, -0.272, 1.16), E.PELO3, bevel=0.012, seg=3), s)
        adopt(s, cab)
    b = pivot("gato_boca", (0, -0.33, 0.845), root)
    adopt(box((0.1, 0.02, 0.05), (0, -0.33, 0.845), E.BOCA, bevel=0.012, seg=3), b)
    adopt(box((0.06, 0.021, 0.02), (0, -0.336, 0.832), E.LINGUA, bevel=0.006, seg=2), b)
    adopt(b, cab)
    return root


def coruja():
    """A coruja que conversa (0,98 m): corpo de ovo, o peito claro com as penas em V, o disco do rosto, os olhos
    enormes de íris amarela, o bico laranja (a parte de baixo é a boca que abre), os tufos da orelha, as asas (os
    "braços", que gesticulam) e os pés. CONTRATO DO ROSTO: coruja_cabeca, coruja_olhoE/D, coruja_pupilaE/D,
    coruja_sobrancelhaE/D, coruja_boca e coruja_bracoE/D. Olhos a 0,8 m, boca a 0,66 m, a cara 0,3 m à frente."""
    root = empty("coruja")
    sphere(0.34, (0, 0.02, 0.4), E.PENA, scale=(1.0, 0.92, 1.12), sub=4, parent=root, name="coruja_corpo")
    sphere(0.24, (0, -0.15, 0.36), E.PENA2, scale=(0.95, 0.55, 1.1), sub=4, parent=root)            # o peito
    random.seed(8)
    for fila, z in enumerate((0.5, 0.42, 0.34, 0.26, 0.18)):  # as penas em V do peito
        for k in range(-2, 3):
            if abs(k) == 2 and fila in (0, 4):
                continue
            x = k * 0.075 + (fila % 2) * 0.035
            for sx in (-1, 1):
                box((0.04, 0.014, 0.012), (x + sx * 0.012, -0.275 + abs(x) * 0.25, z + 0.006), E.PENA3, bevel=0.005, seg=1, parent=root, rot=(0, sx * 0.6, 0))
    for sx in (-1, 1):  # os pés
        for k in (-1, 0, 1):
            sphere(0.032, (sx * 0.1 + k * 0.035, -0.2, 0.03), E.BICO, scale=(0.8, 1.6, 0.7), sub=2, parent=root)
    for sx, nm in ((-1, "E"), (1, "D")):  # as asas
        p = pivot(f"coruja_braco{nm}", (sx * 0.3, 0.0, 0.56), root)
        adopt(sphere(0.2, (sx * 0.33, 0.04, 0.38), E.PENA3, scale=(0.4, 0.85, 1.15), sub=4), p)
        for k in range(3):
            adopt(box((0.03, 0.16, 0.035), (sx * 0.39, 0.04, 0.3 - k * 0.07), E.PENA, bevel=0.015, seg=3, rot=(0.3, 0, 0)), p)
        if nm == "D":  # a pena da ponta da asa, que aponta
            d = pivot("coruja_dedoD", (sx * 0.34, 0.02, 0.2), root)
            adopt(cyl(0.04, 0.2, (sx * 0.34, 0.02, 0.13), E.PENA3, verts=6, bevel=0.012, r2=0.008), d)
            adopt(d, p)
    cab = pivot("coruja_cabeca", (0, 0, 0.6), root)
    adopt(sphere(0.33, (0, 0.0, 0.8), E.PENA, scale=(1.08, 0.92, 0.82), sub=4, name="coruja_rosto"), cab)
    for sx in (-1, 1):
        adopt(cyl(0.14, 0.04, (sx * 0.12, -0.255, 0.8), E.PENA2, rot=(PI / 2, 0, 0), verts=40, bevel=0.018), cab)  # o disco do rosto
        adopt(cyl(0.07, 0.15, (sx * 0.2, -0.02, 1.07), E.PENA3, verts=5, bevel=0.02, r2=0.01, rot=(0, sx * -0.35, 0)), cab)  # os tufos
    for sx, nm in ((-1, "E"), (1, "D")):
        x = sx * 0.12
        o = pivot(f"coruja_olho{nm}", (x, -0.285, 0.8), root)
        adopt(cyl(0.085, 0.02, (x, -0.285, 0.8), E.OLHO_CORUJA, rot=(PI / 2, 0, 0), verts=36, bevel=0.008), o)
        adopt(cyl(0.045, 0.02, (x, -0.297, 0.8), E.OLHO, rot=(PI / 2, 0, 0), verts=28, bevel=0.006, name=f"coruja_pupila{nm}"), o)
        adopt(sphere(0.016, (x + 0.025, -0.31, 0.83), E.OLHO_BRANCO, sub=2), o)
        adopt(o, cab)
        s = pivot(f"coruja_sobrancelha{nm}", (x, -0.27, 0.92), root)
        adopt(box((0.13, 0.035, 0.035), (x, -0.27, 0.92), E.PENA3, bevel=0.014, seg=3, rot=(0, -sx * 0.15, 0)), s)
        adopt(s, cab)
    adopt(cyl(0.045, 0.09, (0, -0.31, 0.7), E.BICO, verts=24, bevel=0.012, r2=0.008, rot=(PI, 0, 0)), cab)  # o bico de cima
    b = pivot("coruja_boca", (0, -0.29, 0.655), root)
    adopt(box((0.07, 0.02, 0.035), (0, -0.29, 0.655), E.BOCA, bevel=0.01, seg=3), b)
    adopt(box((0.05, 0.025, 0.02), (0, -0.3, 0.635), E.BICO, bevel=0.008, seg=2), b)
    adopt(b, cab)
    return root


def robo():
    """O robô que conversa: o personagem não humano de exemplo do Estilo Conversa (1,32 m). Segue o CONTRATO DO ROSTO
    (ver o guia): robo_cabeca (o pivô da cabeça), robo_olhoE/D (escala na altura = piscar e emoção),
    robo_sobrancelhaE/D (sobe e gira com a emoção), robo_boca (escala na altura = abertura da sílaba) e
    robo_bracoE/D. O rosto é uma tela escura com os olhos, a sobrancelha e a boca acesos em ciano.
    Olhos a 1,16 m, boca a 0,99 m, a tela 0,26 m à frente do centro."""
    root = empty("robo")
    for sx, nm in ((-1, "E"), (1, "D")):
        p = pivot(f"robo_perna{nm}", (sx * 0.13, 0, 0.3), root)
        adopt(cyl(0.07, 0.24, (sx * 0.13, 0, 0.2), E.ACO, verts=20, bevel=0.012), p)
        adopt(box((0.17, 0.25, 0.08), (sx * 0.13, -0.03, 0.04), E.ROBO_ESC, bevel=0.03, seg=4), p)
    box((0.56, 0.42, 0.48), (0, 0, 0.56), E.ROBO, bevel=0.09, seg=6, parent=root, name="robo_tronco")
    box((0.3, 0.02, 0.16), (0, -0.212, 0.6), E.ROBO_ESC, bevel=0.03, seg=3, parent=root)            # o painel do peito
    for k, c in enumerate((E.ROBO_LUZ, E.AMARELO, E.VERMELHO)):
        cyl(0.022, 0.02, (-0.08 + k * 0.08, -0.224, 0.6), c, rot=(PI / 2, 0, 0), verts=16, bevel=0.005, parent=root)
    cyl(0.07, 0.1, (0, 0, 0.84), E.ACO, verts=20, bevel=0.01, parent=root)                         # o pescoço
    for sx, nm in ((-1, "E"), (1, "D")):
        p = pivot(f"robo_braco{nm}", (sx * 0.31, 0, 0.74), root)
        adopt(sphere(0.07, (sx * 0.31, 0, 0.74), E.ACO, sub=2), p)
        adopt(cyl(0.05, 0.3, (sx * 0.33, 0, 0.56), E.ROBO, verts=18, bevel=0.015), p)
        adopt(sphere(0.07, (sx * 0.33, 0, 0.38), E.ROBO_ESC, sub=2), p)
        if nm == "D":  # o dedo que aponta: uma ponta fina de aço
            d = pivot("robo_dedoD", (sx * 0.33, 0, 0.33), root)
            adopt(cyl(0.024, 0.13, (sx * 0.33, 0, 0.27), E.ACO, verts=16, bevel=0.008, r2=0.012), d)
            adopt(sphere(0.016, (sx * 0.33, 0, 0.2), E.ROBO_LUZ, sub=2), d)
            adopt(d, p)
    cab = pivot("robo_cabeca", (0, 0, 0.88), root)
    adopt(box((0.62, 0.5, 0.48), (0, 0, 1.12), E.ROBO, bevel=0.1, seg=7, name="robo_rosto"), cab)
    adopt(box((0.52, 0.03, 0.4), (0, -0.245, 1.12), E.TELA, bevel=0.06, seg=5), cab)                # a tela do rosto
    for sx in (-1, 1):
        adopt(cyl(0.07, 0.06, (sx * 0.32, 0, 1.12), E.ROBO_ESC, rot=(0, PI / 2, 0), verts=24, bevel=0.012), cab)  # as orelhas
    adopt(cyl(0.012, 0.16, (0, 0, 1.43), E.ACO, verts=8, bevel=0.0), cab)                         # a antena
    adopt(sphere(0.04, (0, 0, 1.52), E.ROBO_LUZ, sub=2), cab)
    for sx, nm in ((-1, "E"), (1, "D")):
        o = pivot(f"robo_olho{nm}", (sx * 0.12, -0.262, 1.16), root)
        adopt(box((0.1, 0.012, 0.13), (sx * 0.12, -0.262, 1.16), E.ROBO_LUZ, bevel=0.03, seg=3), o)
        adopt(o, cab)
        sb = pivot(f"robo_sobrancelha{nm}", (sx * 0.12, -0.264, 1.25), root)
        adopt(box((0.12, 0.012, 0.025), (sx * 0.12, -0.264, 1.25), E.ROBO_LUZ, bevel=0.008, seg=2), sb)
        adopt(sb, cab)
    b = pivot("robo_boca", (0, -0.262, 0.99), root)
    adopt(box((0.16, 0.012, 0.045), (0, -0.262, 0.99), E.ROBO_LUZ, bevel=0.012, seg=2), b)
    adopt(b, cab)
    return root


def claude_rosto():
    """O Claude que conversa: a peça claude com boca (claude_boca, escala z = abertura), olhos felizes "^ ^"
    (claude_feliz, escondido até a cena mostrar) e bochechas coradas (claude_bochechas)."""
    root = claude()
    root.name = "claude_rosto"
    boca = pivot("claude_boca", (0, -0.366, 0.56), root)
    adopt(box((0.1, 0.02, 0.04), (0, -0.366, 0.56), E.OLHO, bevel=0.01, seg=2), boca)
    feliz = pivot("claude_feliz", (0, -0.37, 0.76), root)
    for sx in (-1, 1):
        for lado in (-1, 1):
            adopt(box((0.12, 0.03, 0.035), (sx * 0.2 + lado * 0.04, -0.37, 0.76), E.OLHO, bevel=0.012, seg=2, rot=(0, lado * 0.75, 0)), feliz)
    boch = pivot("claude_bochechas", (0, -0.366, 0.6), root)
    for sx in (-1, 1):
        adopt(box((0.11, 0.015, 0.05), (sx * 0.31, -0.366, 0.62), E.BOCHECHA, bevel=0.012, seg=2), boch)
    return root


# ---------------- terraço (2026-11-20) ----------------
def parapeito():
    """Mureta de terraço, 4 m de comprimento ao longo de X, 1,05 m de altura, com a pingadeira em cima."""
    root = empty("parapeito")
    box((4.0, 0.24, 0.98), (0, 0, 0.49), E.CONCRETO, bevel=0.03, parent=root, name="parapeito_muro")
    box((4.08, 0.34, 0.08), (0, 0, 1.01), E.PEDRA_CLARA, bevel=0.025, parent=root)
    return root


def caixa_dagua():
    """Caixa d'água redonda sobre quatro pés, 3 m."""
    root = empty("caixa_dagua")
    for sx in (-1, 1):
        for sy in (-1, 1):
            box((0.12, 0.12, 1.2), (sx * 0.6, sy * 0.6, 0.6), E.ACO, bevel=0.02, parent=root)
    box((1.6, 1.6, 0.1), (0, 0, 1.25), E.ACO, bevel=0.03, parent=root)
    cyl(0.85, 1.4, (0, 0, 2.0), E.CAIXA_DAGUA, verts=40, bevel=0.04, parent=root)
    cyl(0.88, 0.12, (0, 0, 2.75), E.CAIXA_DAGUA, verts=40, bevel=0.04, r2=0.5, parent=root)
    for z in (1.6, 2.2):
        cyl(0.87, 0.05, (0, 0, z), E.ESCURO, verts=40, bevel=0.0, parent=root)
    return root


def antena():
    """Antena de topo de prédio, 4,5 m, com a luz vermelha piscando (antena_luz)."""
    root = empty("antena")
    box((0.5, 0.5, 0.15), (0, 0, 0.075), E.CONCRETO, bevel=0.03, parent=root)
    cyl(0.04, 4.2, (0, 0, 2.2), E.ACO, verts=12, bevel=0.01, parent=root)
    for z, w in ((2.6, 1.0), (3.2, 0.8), (3.7, 0.6)):
        box((w, 0.03, 0.03), (0, 0, z), E.ACO, bevel=0.008, parent=root)
    sphere(0.07, (0, 0, 4.35), E.LUZ_VERMELHA, sub=2, parent=root, name="antena_luz")
    return root


def vaso_planta():
    """Vaso de terraço com planta, 1,1 m."""
    root = empty("vaso_planta")
    cyl(0.28, 0.5, (0, 0, 0.25), E.VASO, verts=20, bevel=0.03, r2=0.34, parent=root)
    random.seed(9)
    for (x, y, r) in ((0, 0, 0.32), (0.15, 0.08, 0.24), (-0.14, -0.06, 0.25), (0.02, -0.12, 0.22)):
        sphere(r, (x, y, 0.62 + r * 0.6), E.FOLHA2 if r > 0.3 else E.FOLHA1, scale=(1, 1, 1.1), sub=2, parent=root, smooth=False, jitter=0.08)
    return root


def ar_condicionado():
    """Condensadora de ar-condicionado, 0,9 m."""
    root = empty("ar_condicionado")
    box((0.9, 0.38, 0.62), (0, 0, 0.36), E.CARCACA, bevel=0.03, parent=root)
    cyl(0.22, 0.02, (-0.15, -0.19, 0.38), E.ESCURO, rot=(PI / 2, 0, 0), verts=28, bevel=0.0, parent=root)
    for z in range(5):
        box((0.04, 0.02, 0.5), (0.25 + z * 0.035, -0.19, 0.38), E.GRAFITE, bevel=0.0, parent=root)
    for sx in (-1, 1):
        box((0.08, 0.36, 0.05), (sx * 0.38, 0, 0.025), E.ESCURO, bevel=0.01, parent=root)
    return root


def banco():
    """Banco de madeira de terraço, 1,6 m."""
    root = empty("banco")
    for i in range(3):
        box((1.6, 0.13, 0.04), (0, -0.16 + i * 0.16, 0.45), E.MADEIRA, bevel=0.01, parent=root)
    for sx in (-1, 1):
        box((0.06, 0.45, 0.43), (sx * 0.7, 0, 0.215), E.ESCURO, bevel=0.012, parent=root)
    return root



# ---------------- os lugares (2026-11-21): escritório, quarto, café, sala de aula ----------------
def _rodizios(root, r, z, m):
    """a base de cinco pés com rodízio das cadeiras de escritório"""
    for k in range(5):
        a = k * 2 * PI / 5
        box((r, 0.05, 0.035), (math.cos(a) * r / 2, math.sin(a) * r / 2, z), m, bevel=0.012, seg=2, parent=root, rot=(0, 0, a))
        sphere(0.03, (math.cos(a) * r, math.sin(a) * r, 0.03), E.ESCURO, sub=2, parent=root)


def cadeira_escritorio():
    """Cadeira de escritório (1,05 m): base de cinco pés com rodízio, o pistão, assento e encosto estofados e os braços.
    Frente para -Y. Cor pelo material estofado."""
    root = empty("cadeira_escritorio")
    _rodizios(root, 0.3, 0.07, E.ESCURO)
    cyl(0.03, 0.34, (0, 0, 0.25), E.ACO, verts=16, bevel=0.006, parent=root)
    box((0.5, 0.48, 0.09), (0, 0, 0.47), E.ESTOFADO, bevel=0.04, seg=5, parent=root)
    box((0.46, 0.08, 0.52), (0, 0.24, 0.8), E.ESTOFADO, bevel=0.04, seg=5, parent=root, rot=(-0.12, 0, 0))
    box((0.06, 0.04, 0.32), (0, 0.22, 0.55), E.ESCURO, bevel=0.012, seg=2, parent=root)
    for sx in (-1, 1):
        box((0.04, 0.04, 0.2), (sx * 0.24, 0.05, 0.58), E.ESCURO, bevel=0.012, seg=2, parent=root)
        box((0.07, 0.26, 0.035), (sx * 0.24, 0.02, 0.69), E.ESCURO, bevel=0.015, seg=3, parent=root)
    return root


def cadeira_gamer():
    """Cadeira gamer (1,35 m): encosto alto com as abas, as faixas de cor (material laranja: troque a cor), a almofada
    de pescoço e a de lombar. Frente para -Y."""
    root = empty("cadeira_gamer")
    _rodizios(root, 0.33, 0.07, E.ESCURO)
    cyl(0.032, 0.34, (0, 0, 0.25), E.ACO, verts=16, bevel=0.006, parent=root)
    box((0.54, 0.5, 0.1), (0, 0, 0.47), E.ESTOFADO, bevel=0.045, seg=5, parent=root)
    for sx in (-1, 1):
        box((0.08, 0.46, 0.08), (sx * 0.25, 0, 0.53), E.ESTOFADO, bevel=0.035, seg=4, parent=root)  # as abas do assento
        box((0.08, 0.12, 0.8), (sx * 0.25, 0.27, 0.92), E.ESTOFADO, bevel=0.035, seg=4, parent=root, rot=(-0.1, 0, 0))
        box((0.06, 0.125, 0.78), (sx * 0.18, 0.268, 0.93), E.LARANJA, bevel=0.02, seg=3, parent=root, rot=(-0.1, 0, 0))  # as faixas
        box((0.07, 0.28, 0.035), (sx * 0.29, 0.02, 0.7), E.ESCURO, bevel=0.015, seg=3, parent=root)
        box((0.04, 0.04, 0.2), (sx * 0.29, 0.06, 0.59), E.ESCURO, bevel=0.012, seg=2, parent=root)
    box((0.4, 0.1, 0.84), (0, 0.29, 0.93), E.ESTOFADO, bevel=0.04, seg=5, parent=root, rot=(-0.1, 0, 0))
    box((0.26, 0.08, 0.1), (0, 0.22, 1.24), E.LARANJA, bevel=0.04, seg=4, parent=root, rot=(-0.1, 0, 0))  # o travesseiro
    box((0.28, 0.08, 0.12), (0, 0.22, 0.66), E.LARANJA, bevel=0.045, seg=4, parent=root, rot=(-0.1, 0, 0))  # a lombar
    return root


def mesa_escritorio():
    """Mesa de trabalho de 1,4 x 0,7 m (tampo a 0,75 m): tampo claro, pés de aço e o gaveteiro."""
    root = empty("mesa_escritorio")
    box((1.4, 0.7, 0.035), (0, 0, 0.735), E.CREME, bevel=0.012, seg=3, parent=root)
    for sx in (-1, 1):
        box((0.05, 0.62, 0.04), (sx * 0.64, 0, 0.03), E.GRAFITE, bevel=0.012, seg=2, parent=root)
        box((0.05, 0.05, 0.7), (sx * 0.64, 0, 0.37), E.GRAFITE, bevel=0.012, seg=2, parent=root)
    box((1.24, 0.03, 0.12), (0, 0.3, 0.64), E.GRAFITE, bevel=0.01, seg=2, parent=root)
    box((0.4, 0.55, 0.6), (0.42, -0.02, 0.33), E.CREME, bevel=0.015, seg=3, parent=root)  # o gaveteiro
    for k in range(3):
        box((0.38, 0.01, 0.17), (0.42, -0.3, 0.13 + k * 0.19), E.CREME, bevel=0.006, seg=2, parent=root)
        box((0.12, 0.02, 0.02), (0.42, -0.315, 0.18 + k * 0.19), E.ACO, bevel=0.006, seg=2, parent=root)
    return root


def luminaria_mesa():
    """Luminária de mesa articulada (0,55 m) com a lâmpada acesa."""
    root = empty("luminaria_mesa")
    cyl(0.09, 0.025, (0, 0, 0.0125), E.GRAFITE, verts=28, bevel=0.008, parent=root)
    tube([(0, 0, 0.02), (0.02, 0.05, 0.3), (0.0, -0.12, 0.5)], 0.012, E.GRAFITE, parent=root)
    cyl(0.08, 0.12, (0.0, -0.17, 0.48), E.AMARELO, verts=24, bevel=0.012, r2=0.035, rot=(0.9, 0, 0), parent=root)
    sphere(0.04, (0.0, -0.2, 0.44), E.LAMPADA, sub=2, parent=root, name="luminaria_mesa_lampada")
    return root


def _livros(root, x0, x1, y, z, h0, seed, cores):
    random.seed(seed)
    x = x0
    while x < x1 - 0.03:
        w = random.uniform(0.025, 0.05); h = random.uniform(h0 * 0.7, h0)
        if x + w > x1:
            break
        if random.random() < 0.12 and x + 0.2 < x1:  # um livro deitado de vez em quando
            box((0.18, 0.2, 0.04), (x + 0.09, y, z + 0.02), random.choice(cores), bevel=0.006, seg=2, parent=root)
            x += 0.2
            continue
        box((w, 0.2, h), (x + w / 2, y, z + h / 2), random.choice(cores), bevel=0.005, seg=2, parent=root, rot=(0, random.uniform(-0.04, 0.04), 0))
        x += w + 0.003


def estante_livros():
    """Estante de madeira de 0,9 x 0,32 x 1,9 m: cinco prateleiras com livros de várias cores, uma plantinha e um
    porta-retrato. Frente para -Y."""
    root = empty("estante_livros")
    for sx in (-1, 1):
        box((0.03, 0.32, 1.9), (sx * 0.435, 0, 0.95), E.MADEIRA, bevel=0.008, seg=2, parent=root)
    box((0.9, 0.02, 1.9), (0, 0.15, 0.95), E.MADEIRA_ESC, bevel=0.004, seg=1, parent=root)
    cores = [E.LIVRO1, E.LIVRO2, E.LIVRO3, E.LIVRO4, E.CREME]
    for k, z in enumerate((0.05, 0.42, 0.8, 1.18, 1.56, 1.88)):
        box((0.86, 0.3, 0.025), (0, 0, z), E.MADEIRA, bevel=0.006, seg=2, parent=root)
        if z < 1.8:
            fim = 0.4 if k in (1, 3) else 0.41
            _livros(root, -0.41, fim if k not in (1, 3) else 0.15, -0.02, z + 0.0125, 0.3, 7 + k, cores)
    vaso = cyl(0.06, 0.1, (0.3, -0.03, 0.48), E.CREME, verts=20, bevel=0.01, r2=0.05, parent=root)
    for k in range(5):
        sphere(0.045, (0.3 + math.cos(k) * 0.04, -0.03 + math.sin(k) * 0.03, 0.57 + k * 0.012), E.FOLHA1 if k % 2 else E.FOLHA2, sub=2, parent=root)
    box((0.14, 0.02, 0.18), (0.3, -0.04, 1.29), E.MADEIRA_ESC, bevel=0.008, seg=2, parent=root, rot=(0.12, 0, 0))
    box((0.11, 0.01, 0.14), (0.3, -0.052, 1.29), E.CEU_FOTO, bevel=0.003, seg=1, parent=root, rot=(0.12, 0, 0))
    return root


def quadro_branco():
    """Quadro branco de 1,6 x 1,0 m na parede (o centro a 1,55 m): moldura de alumínio, a bandeja com canetas e a
    face (quadro_face) para o escrever. Fica encostado na parede, de frente para -Y."""
    root = empty("quadro_branco")
    box((1.66, 0.04, 1.06), (0, 0, 1.55), E.ACO, bevel=0.012, seg=2, parent=root)
    screen((1.6, 0.006, 1.0), (0, -0.022, 1.55), E.BRANCO, root, "quadro_face")
    box((0.7, 0.07, 0.03), (0, -0.04, 1.02), E.ACO, bevel=0.008, seg=2, parent=root)
    for k, m in enumerate((E.AZUL, E.VERMELHO, E.VERDE)):
        cyl(0.011, 0.13, (-0.18 + k * 0.08, -0.05, 1.045), m, rot=(0, PI / 2, 0), verts=12, bevel=0.003, parent=root)
    return root


def lousa():
    """Lousa verde de giz de 2,4 x 1,1 m (o centro a 1,5 m), com moldura de madeira, o apagador e o giz na bandeja, e
    a face (lousa_face) para o escrever (letra de giz)."""
    root = empty("lousa")
    box((2.5, 0.05, 1.2), (0, 0, 1.5), E.MADEIRA, bevel=0.012, seg=2, parent=root)
    screen((2.4, 0.006, 1.1), (0, -0.027, 1.5), E.LOUSA, root, "lousa_face")
    box((1.2, 0.08, 0.025), (0, -0.05, 0.93), E.MADEIRA, bevel=0.006, seg=2, parent=root)
    box((0.14, 0.05, 0.04), (0.3, -0.06, 0.96), E.MADEIRA_ESC, bevel=0.008, seg=2, parent=root)
    for k in range(3):
        cyl(0.007, 0.06, (-0.2 + k * 0.04, -0.06, 0.947), E.BRANCO, rot=(0, PI / 2, 0), verts=8, bevel=0.002, parent=root)
    return root


def lousa_cardapio():
    """O cardápio de giz do café (0,9 x 1,1 m), pendurado na parede atrás do balcão, com a face lousa_cardapio_face."""
    root = empty("lousa_cardapio")
    box((0.96, 0.04, 1.16), (0, 0, 1.75), E.MADEIRA_ESC, bevel=0.012, seg=2, parent=root)
    screen((0.9, 0.006, 1.1), (0, -0.022, 1.75), E.LOUSA, root, "lousa_cardapio_face")
    return root


def cama():
    """Cama de casal (1,6 x 2,1 m): estrado de madeira, cabeceira estofada, colchão, o edredom dobrado no pé e dois
    travesseiros. A cabeceira fica em +Y (encoste na parede do fundo)."""
    root = empty("cama")
    box((1.66, 2.1, 0.25), (0, 0, 0.18), E.MADEIRA, bevel=0.02, seg=3, parent=root)
    box((1.7, 0.1, 0.95), (0, 1.06, 0.55), E.ESTOFADO, bevel=0.045, seg=5, parent=root)
    box((1.58, 2.0, 0.2), (0, -0.02, 0.4), E.LENCOL, bevel=0.06, seg=5, parent=root)
    box((1.64, 1.25, 0.1), (0, -0.4, 0.54), E.EDREDOM, bevel=0.05, seg=5, parent=root)
    box((1.66, 0.3, 0.14), (0, -0.92, 0.56), E.EDREDOM, bevel=0.06, seg=5, parent=root)  # a dobra
    for sx in (-1, 1):
        box((0.62, 0.36, 0.14), (sx * 0.38, 0.78, 0.56), E.LENCOL, bevel=0.06, seg=5, parent=root, rot=(0.25, 0, 0))
    return root


def prateleira():
    """Prateleira de parede (0,9 m, a 1,5 m do chão) com livros, um pote com planta e um bonequinho do Claude."""
    root = empty("prateleira")
    box((0.9, 0.22, 0.03), (0, 0, 1.5), E.MADEIRA, bevel=0.008, seg=2, parent=root)
    for sx in (-1, 1):
        box((0.03, 0.18, 0.1), (sx * 0.36, 0.02, 1.45), E.GRAFITE, bevel=0.008, seg=2, parent=root)
    _livros(root, -0.42, 0.05, 0.0, 1.515, 0.24, 33, [E.LIVRO1, E.LIVRO2, E.LIVRO3, E.LIVRO4])
    cyl(0.06, 0.1, (0.18, 0.0, 1.565), E.CREME, verts=20, bevel=0.01, r2=0.05, parent=root)
    for k in range(4):
        sphere(0.04, (0.18 + math.cos(k * 1.6) * 0.035, math.sin(k * 1.6) * 0.03, 1.64 + k * 0.012), E.FOLHA2 if k % 2 else E.FOLHA1, sub=2, parent=root)
    box((0.1, 0.07, 0.08), (0.34, 0.0, 1.555), E.CLAUDE, bevel=0.025, seg=4, parent=root)  # o Claudinho
    for sx in (-1, 1):
        box((0.012, 0.006, 0.022), (0.34 + sx * 0.022, -0.036, 1.565), E.OLHO, bevel=0.003, seg=1, parent=root)
    return root


def balcao():
    """O balcão do café (2,4 x 0,62 x 1,05 m): frente de ripas de madeira, tampo de mármore, a vitrine de doces e a
    caixa registradora. A frente (dos clientes) é -Y."""
    root = empty("balcao")
    box((2.4, 0.6, 1.0), (0, 0, 0.5), E.MADEIRA_ESC, bevel=0.02, seg=3, parent=root)
    for k in range(16):
        box((0.12, 0.02, 0.92), (-1.125 + k * 0.15, -0.305, 0.5), E.MADEIRA, bevel=0.01, seg=2, parent=root)
    box((2.46, 0.68, 0.05), (0, -0.02, 1.025), E.MARMORE, bevel=0.012, seg=3, parent=root)
    box((0.7, 0.42, 0.32), (-0.7, -0.04, 1.21), E.VIDRO, bevel=0.012, seg=2, parent=root)  # a vitrine
    for k in range(3):
        sphere(0.05, (-0.9 + k * 0.2, -0.04, 1.09), (E.CAFE, E.AMARELO, E.VERMELHO)[k], scale=(1, 1, 0.55), sub=2, parent=root)
    box((0.3, 0.26, 0.16), (0.85, 0.05, 1.13), E.GRAFITE, bevel=0.02, seg=3, parent=root)
    box((0.26, 0.16, 0.1), (0.85, -0.02, 1.25), E.TELA, bevel=0.012, seg=2, parent=root, rot=(-0.5, 0, 0))
    return root


def maquina_cafe():
    """Máquina de espresso (0,7 m de largura) de aço, com dois grupos, os porta-filtros, o bico de vapor, o
    manômetro e as xícaras no alto."""
    root = empty("maquina_cafe")
    box((0.7, 0.5, 0.42), (0, 0, 0.21), E.ACO, bevel=0.04, seg=4, parent=root)
    box((0.72, 0.52, 0.04), (0, 0, 0.44), E.ESCURO, bevel=0.012, seg=2, parent=root)
    box((0.6, 0.3, 0.025), (0, -0.12, 0.025), E.GRAFITE, bevel=0.008, seg=2, parent=root)
    for sx in (-1, 1):
        cyl(0.05, 0.05, (sx * 0.16, -0.27, 0.27), E.ACO, verts=24, bevel=0.01, parent=root)
        box((0.025, 0.2, 0.025), (sx * 0.16, -0.38, 0.24), E.ESCURO, bevel=0.008, seg=2, parent=root)
    tube([(0.3, -0.24, 0.3), (0.32, -0.3, 0.18), (0.32, -0.3, 0.1)], 0.01, E.ACO, parent=root)
    cyl(0.045, 0.02, (0, -0.255, 0.33), E.CREME, rot=(PI / 2, 0, 0), verts=24, bevel=0.006, parent=root)
    for k in range(4):
        cyl(0.035, 0.05, (-0.21 + k * 0.14, 0.05, 0.485), E.CERAMICA, verts=20, bevel=0.008, parent=root)
    return root


def xicara():
    """Xícara de café com pires (a xícara 0,08 m), a bebida escura dentro."""
    root = empty("xicara")
    cyl(0.075, 0.012, (0, 0, 0.006), E.CERAMICA, verts=28, bevel=0.004, parent=root)
    cyl(0.045, 0.07, (0, 0, 0.047), E.CERAMICA, verts=28, bevel=0.008, r2=0.038, parent=root)
    cyl(0.04, 0.004, (0, 0, 0.08), E.CAFE, verts=24, bevel=0.0, parent=root)
    torus(0.022, 0.006, (0.05, 0, 0.05), E.CERAMICA, rot=(PI / 2, 0, 0), parent=root)
    return root


def mesinha():
    """Mesinha redonda de café (0,7 m, tampo a 0,74 m) com pé de ferro."""
    root = empty("mesinha")
    cyl(0.35, 0.03, (0, 0, 0.735), E.MADEIRA, verts=40, bevel=0.01, parent=root)
    cyl(0.035, 0.7, (0, 0, 0.37), E.ESCURO, verts=16, bevel=0.006, parent=root)
    cyl(0.22, 0.03, (0, 0, 0.015), E.ESCURO, verts=32, bevel=0.01, parent=root)
    return root


def cadeira_cafe():
    """Cadeira de café de madeira (0,85 m), assento redondo e encosto de ripas curvas. Frente para -Y."""
    root = empty("cadeira_cafe")
    cyl(0.21, 0.04, (0, 0, 0.46), E.MADEIRA, verts=32, bevel=0.012, parent=root)
    for sx in (-1, 1):
        for sy in (-1, 1):
            cyl(0.018, 0.46, (sx * 0.14, sy * 0.14, 0.23), E.MADEIRA_ESC, verts=12, bevel=0.004, parent=root, rot=(sy * 0.08, -sx * 0.08, 0))
    tube([(-0.17, 0.12, 0.47), (-0.19, 0.16, 0.85), (0.0, 0.2, 0.86), (0.19, 0.16, 0.85), (0.17, 0.12, 0.47)], 0.016, E.MADEIRA_ESC, parent=root)
    box((0.34, 0.03, 0.07), (0, 0.19, 0.76), E.MADEIRA, bevel=0.012, seg=2, parent=root)
    return root


def banqueta():
    """Banqueta alta de balcão (0,75 m) com o apoio de pé."""
    root = empty("banqueta")
    cyl(0.18, 0.05, (0, 0, 0.74), E.ESTOFADO, verts=32, bevel=0.02, parent=root)
    for k in range(4):
        a = k * PI / 2 + PI / 4
        cyl(0.015, 0.74, (math.cos(a) * 0.13, math.sin(a) * 0.13, 0.36), E.ESCURO, verts=10, bevel=0.003, parent=root, rot=(-math.sin(a) * 0.12, math.cos(a) * 0.12, 0))
    torus(0.15, 0.01, (0, 0, 0.28), E.ESCURO, parent=root)
    return root


def carteira():
    """Carteira escolar (o tampo a 0,72 m) com a cadeira presa: tampo de madeira, a gaveta embaixo e a estrutura
    de ferro. O aluno senta em +Y, olhando para -Y."""
    root = empty("carteira")
    box((0.62, 0.45, 0.025), (0, -0.05, 0.72), E.MADEIRA, bevel=0.008, seg=2, parent=root)
    box((0.58, 0.38, 0.1), (0, -0.05, 0.64), E.GRAFITE, bevel=0.01, seg=2, parent=root)
    for sx in (-1, 1):
        cyl(0.014, 0.66, (sx * 0.27, -0.22, 0.33), E.GRAFITE, verts=10, bevel=0.003, parent=root)
        cyl(0.014, 0.66, (sx * 0.27, 0.12, 0.33), E.GRAFITE, verts=10, bevel=0.003, parent=root)
        cyl(0.014, 0.46, (sx * 0.2, 0.42, 0.23), E.GRAFITE, verts=10, bevel=0.003, parent=root)
        cyl(0.014, 0.82, (sx * 0.2, 0.62, 0.41), E.GRAFITE, verts=10, bevel=0.003, parent=root)
    box((0.42, 0.38, 0.025), (0, 0.48, 0.45), E.MADEIRA, bevel=0.008, seg=2, parent=root)
    box((0.42, 0.025, 0.22), (0, 0.64, 0.72), E.MADEIRA, bevel=0.008, seg=2, parent=root)
    return root


def janela():
    """Janela de 1,4 x 1,4 m (o centro a 1,5 m) para encaixar na parede: o batente, a divisão em quatro e o
    parapeito. Sem vidro: o three.js põe a paisagem (dia, tarde, noite) atrás dela."""
    root = empty("janela")
    for sx in (-1, 1):
        box((0.08, 0.14, 1.5), (sx * 0.71, 0, 1.5), E.BRANCO, bevel=0.012, seg=2, parent=root)
        box((1.5, 0.14, 0.08), (0, 0, 1.5 + sx * 0.71), E.BRANCO, bevel=0.012, seg=2, parent=root)
    box((0.04, 0.08, 1.4), (0, 0, 1.5), E.BRANCO, bevel=0.008, seg=2, parent=root)
    box((1.4, 0.08, 0.04), (0, 0, 1.5), E.BRANCO, bevel=0.008, seg=2, parent=root)
    box((1.62, 0.24, 0.05), (0, -0.06, 0.765), E.BRANCO, bevel=0.012, seg=2, parent=root)
    return root


# ---------------- a oficina mecânica (2026-12-15) ----------------
def _mats_oficina():
    g = globals()
    g.update(
        LATARIA=E.mat("lataria", "#2c7f86", 0.35, 0.15, coat=0.8),
        CROMO=E.mat("cromo", "#b9c0c6", 0.22, 0.85),
        BORRACHA=E.mat("borracha", "#1f2024", 0.85),
        VIDRO_ESC=E.mat("tinta_vidro", "#16252e", 0.12, 0.2, coat=0.9),
        FAROL=E.mat("farol", "#f3ead2", 0.25, coat=0.9),
        PISCA=E.mat("pisca", "#f08a2a", 0.3, coat=0.8),
        MOTOR=E.mat("motor", "#6d7278", 0.5, 0.6),
        VAO=E.mat("vao", "#17191d", 0.9),
        EUCATEX=E.mat("eucatex", "#3f5a63", 0.8),
        FURO=E.mat("tinta_furo", "#1d2b30", 0.9),
        CABO=E.mat("cabo", "#d8452e", 0.45, coat=0.5),
        CABO2=E.mat("cabo2", "#e8b52c", 0.45, coat=0.5),
        VERMELHO_F=E.mat("vermelho_ferramenta", "#b8352a", 0.4, 0.1, coat=0.7),
        PORTAO=E.mat("portao_chapa", "#7c8890", 0.5, 0.5),
        ESTOPA=E.mat("estopa", "#b9b2a4", 0.95),
        TAMBOR=E.mat("tambor", "#274f8a", 0.45, 0.2, coat=0.5),
    )


def carro_oficina():
    """Hatch antigo de capô aberto, 3,5 x 1,6 x 1,45 m, com o motor à mostra. Frente para -Y. O capô gira em
    carro_capo."""
    _mats_oficina()
    root = empty("carro_oficina")
    v = empty("carro_lado", (0, 0, 0), root)   # modelado de frente para -X e girado
    L = 0.8
    E.extrude([(-1.66, 0.3), (1.66, 0.3), (1.74, 0.5), (1.7, 0.86), (1.5, 0.93), (-0.58, 0.93), (-0.62, 0.6), (-1.66, 0.58)], -L, L, LATARIA, bevel=0.06, parent=v)
    for sy in (-1, 1):  # os para-lamas da frente (o vão do motor fica entre eles)
        E.extrude([(-1.7, 0.36), (-0.52, 0.36), (-0.52, 0.93), (-1.45, 0.88), (-1.68, 0.78)], sy * 0.69 - 0.11, sy * 0.69 + 0.11, LATARIA, bevel=0.04, parent=v)
    box((0.14, 1.5, 0.5), (-1.66, 0, 0.58), LATARIA, bevel=0.05, parent=v)
    box((0.03, 0.8, 0.17), (-1.735, 0, 0.63), VAO, bevel=0.01, parent=v)
    for k in range(4):
        box((0.02, 0.78, 0.014), (-1.752, 0, 0.57 + k * 0.04), CROMO, bevel=0.004, seg=1, parent=v)
    for sy in (-1, 1):
        cyl(0.125, 0.08, (-1.74, sy * 0.57, 0.65), CROMO, rot=(0, PI / 2, 0), bevel=0.015, parent=v)
        cyl(0.105, 0.09, (-1.75, sy * 0.57, 0.65), FAROL, rot=(0, PI / 2, 0), bevel=0.03, parent=v)
        box((0.03, 0.16, 0.05), (-1.745, sy * 0.57, 0.46), PISCA, bevel=0.01, parent=v)
        box((0.04, 0.1, 0.2), (1.735, sy * 0.66, 0.66), E.VERMELHO, bevel=0.015, parent=v)
    box((0.14, 1.66, 0.11), (-1.78, 0, 0.36), CROMO, bevel=0.04, parent=v)
    box((0.14, 1.66, 0.11), (1.78, 0, 0.38), CROMO, bevel=0.04, parent=v)
    box((0.02, 0.4, 0.12), (-1.86, 0, 0.38), E.BRANCO, bevel=0.005, parent=v)
    # a cabine e os vidros
    E.extrude([(-0.6, 0.9), (1.6, 0.9), (1.2, 1.42), (1.0, 1.46), (-0.02, 1.46), (-0.16, 1.42)], -0.68, 0.68, LATARIA, bevel=0.06, parent=v)
    for sy in (-1, 1):
        y = sy * 0.685
        E.extrude([(-0.38, 0.97), (0.42, 0.97), (0.42, 1.37), (-0.06, 1.37)], y - 0.004, y + 0.004, VIDRO_ESC, bevel=0.0, parent=v)
        E.extrude([(0.52, 0.97), (1.36, 0.97), (1.1, 1.37), (0.52, 1.37)], y - 0.004, y + 0.004, VIDRO_ESC, bevel=0.0, parent=v)
        box((0.14, 0.02, 0.025), (0.34, sy * 0.81, 0.8), CROMO, bevel=0.008, parent=v)
        box((0.06, 0.13, 0.1), (-0.36, sy * 0.82, 1.0), LATARIA, bevel=0.03, parent=v)
    ang = math.atan2(0.44, 0.52)
    box((0.6, 1.16, 0.008), (-0.385, 0, 1.165), VIDRO_ESC, bevel=0.0, parent=v, rot=(0, -ang - 0.17, 0))
    # as rodas
    for x in (-1.12, 1.08):
        for sy in (-1, 1):
            cyl(0.36, 0.1, (x, sy * 0.78, 0.36), VAO, rot=(PI / 2, 0, 0), bevel=0.01, parent=v)
            cyl(0.31, 0.2, (x, sy * 0.79, 0.31), BORRACHA, rot=(PI / 2, 0, 0), bevel=0.05, parent=v)
            cyl(0.19, 0.21, (x, sy * 0.795, 0.31), CROMO, rot=(PI / 2, 0, 0), bevel=0.02, parent=v)
            cyl(0.07, 0.23, (x, sy * 0.8, 0.31), E.ESCURO, rot=(PI / 2, 0, 0), bevel=0.02, parent=v)
    # o motor
    box((0.95, 1.14, 0.03), (-1.1, 0, 0.6), VAO, bevel=0.0, parent=v)
    box((0.5, 0.42, 0.26), (-1.08, 0.02, 0.74), MOTOR, bevel=0.03, parent=v)
    box((0.42, 0.2, 0.1), (-1.08, 0.02, 0.9), VERMELHO_F, bevel=0.03, parent=v)
    for k in range(4):
        cyl(0.022, 0.06, (-1.23 + k * 0.1, 0.02, 0.97), E.ESCURO, verts=12, bevel=0.005, parent=v)
        E.tube([(-1.23 + k * 0.1, 0.02, 0.99), (-1.23 + k * 0.1, 0.16, 1.02), (-1.1, 0.34, 0.9)], 0.01, E.ESCURO, parent=v)
    cyl(0.15, 0.1, (-0.82, -0.3, 0.86), E.ESCURO, bevel=0.02, parent=v)
    cyl(0.05, 0.06, (-0.82, -0.3, 0.93), CROMO, bevel=0.01, parent=v)
    box((0.24, 0.18, 0.2), (-1.32, 0.4, 0.74), E.ESCURO, bevel=0.015, parent=v)
    box((0.24, 0.18, 0.03), (-1.32, 0.4, 0.855), CABO2, bevel=0.01, parent=v)
    box((0.06, 0.7, 0.26), (-1.5, 0, 0.72), MOTOR, bevel=0.01, parent=v)
    # o capô aberto, com a vareta
    capo = E.pivot("carro_capo", (-0.56, 0, 0.95), v)
    adopt(box((1.1, 1.36, 0.045), (-1.11, 0, 0.965), LATARIA, bevel=0.02), capo)
    adopt(box((0.9, 1.1, 0.02), (-1.1, 0, 0.935), E.ACO_ESCURO, bevel=0.005), capo)
    capo.rotation_euler = (0, 1.02, 0)
    E.tube([(-1.42, 0.52, 0.86), (-0.98, 0.52, 1.6)], 0.012, CROMO, parent=v)
    v.rotation_euler = (0, 0, PI / 2)
    return root


def pneus():
    """Pilha de quatro pneus e um encostado nela. 0,9 x 0,7 x 0,86 m."""
    _mats_oficina()
    root = empty("pneus")
    for k, (x, y) in enumerate(((0, 0), (0.03, -0.02), (-0.02, 0.02), (0.02, 0.01))):
        z = 0.105 + k * 0.205
        torus(0.225, 0.105, (x, y, z), BORRACHA, parent=root)
        for s in (-0.05, 0, 0.05):
            torus(0.318, 0.012, (x, y, z + s), E.ESCURO, parent=root)
    torus(0.225, 0.105, (0.47, -0.16, 0.315), BORRACHA, rot=(PI / 2, 0, 0.3), parent=root)
    cyl(0.17, 0.12, (0.47, -0.16, 0.315), CROMO, rot=(PI / 2, 0, 0.3), bevel=0.02, parent=root)
    return root


def _chave(x, z, h, m, y, parent):
    """Chave de boca: a haste e as duas bocas."""
    box((h * 0.1, 0.02, h * 0.74), (x, y, z), m, bevel=0.006, seg=2, parent=parent)
    for s, r in ((1, 0.13), (-1, 0.11)):
        cz = z + s * h * 0.43
        for a in (-1, 1):
            box((h * 0.07, 0.022, h * 0.15), (x + a * h * r * 0.62, y, cz + s * h * 0.03), m, bevel=0.005, seg=2, parent=parent, rot=(0, a * s * 0.25, 0))
        box((h * 0.2, 0.022, h * 0.07), (x, y, cz - s * h * 0.04), m, bevel=0.006, seg=2, parent=parent)


def painel_ferramentas():
    """Painel perfurado de 2,6 x 1,1 m com chaves, martelo, chaves de fenda, serrote e alicate. Encosta na parede,
    frente para -Y. Assentado no chão: suba na posição."""
    _mats_oficina()
    root = empty("painel_ferramentas")
    box((2.6, 0.04, 1.1), (0, 0, 0.55), EUCATEX, bevel=0.01, parent=root)
    for sz in (0.02, 1.08):
        box((2.66, 0.06, 0.05), (0, -0.005, sz), E.MADEIRA_ESC, bevel=0.01, parent=root)
    for sx in (-1, 1):
        box((0.05, 0.06, 1.1), (sx * 1.31, -0.005, 0.55), E.MADEIRA_ESC, bevel=0.01, parent=root)
    for i in range(20):
        for j in range(8):
            box((0.014, 0.002, 0.014), (-1.2 + i * 0.126, -0.021, 0.12 + j * 0.125), FURO, bevel=0.0, parent=root)
    for k in range(6):  # as chaves em escada
        h = 0.52 - k * 0.055
        _chave(-1.16 + k * 0.135, 0.94 - h * 0.5, h, CROMO, -0.045, root)
    # o martelo
    cyl(0.018, 0.42, (-0.2, -0.05, 0.66), E.MADEIRA, verts=14, bevel=0.004, parent=root)
    box((0.22, 0.05, 0.06), (-0.2, -0.055, 0.89), E.ACO_ESCURO, bevel=0.012, parent=root)
    # as chaves de fenda
    for k in range(5):
        x = 0.02 + k * 0.095
        cyl(0.022, 0.13, (x, -0.05, 0.9), (CABO, CABO2, CABO, E.AZUL, CABO2)[k], verts=14, bevel=0.008, parent=root)
        cyl(0.007, 0.2 + (k % 3) * 0.04, (x, -0.05, 0.74 - (k % 3) * 0.02), CROMO, verts=10, bevel=0.0, parent=root)
    # o serrote
    E.extrude([(0.56, 0.6), (1.14, 0.72), (1.14, 0.94), (0.56, 0.76)], -0.05, -0.04, CROMO, bevel=0.0, parent=root)
    box((0.1, 0.035, 0.26), (1.19, -0.05, 0.83), E.MADEIRA, bevel=0.015, parent=root, rot=(0, 0.2, 0))
    # o alicate
    for a in (-1, 1):
        box((0.03, 0.025, 0.24), (0.1 + a * 0.035, -0.05, 0.28), CABO, bevel=0.01, parent=root, rot=(0, a * 0.2, 0))
    box((0.05, 0.03, 0.13), (0.1, -0.05, 0.46), E.ACO_ESCURO, bevel=0.01, parent=root)
    # rolo de fita, trena e um cabo enrolado
    torus(0.075, 0.03, (0.42, -0.06, 0.34), CABO2, rot=(PI / 2, 0, 0), parent=root)
    for r in (0.13, 0.15, 0.17):
        torus(r, 0.014, (0.86, -0.05, 0.33), LATARIA, rot=(PI / 2, 0, 0), parent=root)
    _chave(-0.62, 0.24, 0.3, CROMO, -0.045, root)
    _chave(-0.46, 0.24, 0.26, CROMO, -0.045, root)
    return root


def bancada():
    """Bancada de oficina de 2,6 x 0,7 x 0,92 m: tampo grosso de madeira, pés de aço, gaveteiro vermelho, o torno,
    latas, estopa e caixas embaixo. Frente para -Y."""
    _mats_oficina()
    root = empty("bancada")
    box((2.6, 0.74, 0.09), (0, 0, 0.875), E.MADEIRA, bevel=0.015, parent=root)
    for sx in (-1, 1):
        for sy in (-1, 1):
            box((0.08, 0.08, 0.83), (sx * 1.22, sy * 0.3, 0.415), E.ACO_ESCURO, bevel=0.01, parent=root)
    box((2.4, 0.6, 0.04), (0, 0, 0.2), E.MADEIRA_ESC, bevel=0.008, parent=root)
    box((0.62, 0.64, 0.6), (0.82, -0.02, 0.52), VERMELHO_F, bevel=0.02, parent=root)
    for k in range(4):
        z = 0.74 - k * 0.145
        box((0.56, 0.02, 0.115), (0.82, -0.345, z), VERMELHO_F, bevel=0.008, parent=root)
        box((0.3, 0.03, 0.02), (0.82, -0.365, z + 0.02), CROMO, bevel=0.006, parent=root)
    for x, w, h, m in ((-0.9, 0.42, 0.3, E.PAPELAO), (-0.4, 0.36, 0.36, E.PAPELAO_ESC), (0.08, 0.4, 0.24, E.AZUL)):
        box((w, 0.4, h), (x, -0.04, 0.22 + h / 2), m, bevel=0.015, parent=root)
    # o torno
    box((0.2, 0.24, 0.08), (-1.02, -0.16, 0.96), TAMBOR, bevel=0.02, parent=root)
    box((0.14, 0.1, 0.13), (-1.02, -0.1, 1.05), TAMBOR, bevel=0.02, parent=root)
    box((0.16, 0.08, 0.13), (-1.02, -0.3, 1.05), TAMBOR, bevel=0.02, parent=root)
    cyl(0.018, 0.34, (-1.02, -0.36, 1.0), CROMO, rot=(PI / 2, 0, 0), verts=14, bevel=0.004, parent=root)
    cyl(0.009, 0.24, (-1.02, -0.52, 1.0), CROMO, rot=(0, PI / 2, 0), verts=10, bevel=0.0, parent=root)
    # latas, estopa e uma chave largada
    cyl(0.055, 0.15, (1.08, 0.12, 0.995), CABO2, bevel=0.008, parent=root)
    cyl(0.05, 0.19, (0.93, 0.16, 1.015), CABO, bevel=0.008, parent=root)
    cyl(0.012, 0.07, (0.93, 0.16, 1.14), E.ESCURO, verts=10, bevel=0.0, parent=root)
    sphere(0.1, (0.62, -0.18, 0.945), ESTOPA, scale=(1.3, 0.9, 0.35), sub=3, jitter=0.12, parent=root)
    box((0.3, 0.035, 0.016), (-0.62, -0.22, 0.93), CROMO, bevel=0.005, parent=root, rot=(0, 0, 0.35))
    return root


def carrinho_ferramentas():
    """Carrinho vermelho de ferramentas com gavetas e rodízios, 0,74 x 0,5 x 1,02 m. Frente para -Y."""
    _mats_oficina()
    root = empty("carrinho_ferramentas")
    for sx in (-1, 1):
        for sy in (-1, 1):
            cyl(0.055, 0.04, (sx * 0.29, sy * 0.17, 0.055), BORRACHA, rot=(0, PI / 2, 0), verts=18, bevel=0.01, parent=root)
    box((0.7, 0.46, 0.78), (0, 0, 0.51), VERMELHO_F, bevel=0.025, parent=root)
    for k, h in enumerate((0.1, 0.1, 0.13, 0.13, 0.17)):
        z = 0.84 - sum((0.1, 0.1, 0.13, 0.13, 0.17)[:k]) - h / 2 - k * 0.012
        box((0.64, 0.02, h), (0, -0.235, z), VERMELHO_F, bevel=0.008, parent=root)
        box((0.5, 0.03, 0.018), (0, -0.255, z + h * 0.25), CROMO, bevel=0.006, parent=root)
    box((0.74, 0.5, 0.04), (0, 0, 0.92), E.ACO_ESCURO, bevel=0.01, parent=root)
    cyl(0.04, 0.13, (0.22, 0.08, 1.0), CABO2, bevel=0.008, parent=root)
    _m = box((0.28, 0.035, 0.016), (-0.1, -0.05, 0.948), CROMO, bevel=0.005, parent=root, rot=(0, 0, -0.4))
    return root


def portao_enrolar():
    """Portão de enrolar de 3,2 m de vão por 2,7 m, aberto até 1,9 m: as ripas, a barra de baixo, as guias e a caixa
    do rolo. Encosta na parede (o vão é da parede). Frente para -Y."""
    _mats_oficina()
    root = empty("portao_enrolar")
    for sx in (-1, 1):
        box((0.12, 0.14, 2.75), (sx * 1.66, 0, 1.375), E.ACO_ESCURO, bevel=0.015, parent=root)
        for k in range(6):  # a faixa amarela e preta da guia
            box((0.122, 0.004, 0.1), (sx * 1.66, -0.072, 0.2 + k * 0.2), E.AMARELO, bevel=0.0, parent=root)
    n = 8
    for k in range(n):
        box((3.22, 0.045, 0.098), (0, 0, 1.95 + k * 0.1), PORTAO, bevel=0.02, parent=root)
    box((3.22, 0.07, 0.07), (0, 0, 1.87), E.AMARELO, bevel=0.015, parent=root)
    box((0.22, 0.05, 0.04), (0, -0.05, 1.9), E.ESCURO, bevel=0.012, parent=root)
    cyl(0.2, 3.4, (0, 0.02, 2.82), PORTAO, rot=(0, PI / 2, 0), bevel=0.01, parent=root)
    return root


def tambor_oleo():
    """Tambor de óleo de 200 litros, 0,58 x 0,88 m."""
    _mats_oficina()
    root = empty("tambor_oleo")
    cyl(0.28, 0.86, (0, 0, 0.44), TAMBOR, verts=40, bevel=0.015, parent=root)
    for z in (0.02, 0.3, 0.58, 0.87):
        torus(0.282, 0.014, (0, 0, z), TAMBOR, parent=root)
    cyl(0.035, 0.03, (0.14, 0.05, 0.885), CROMO, verts=16, bevel=0.005, parent=root)
    return root


# ---------------- o cartório (2026-12-15) ----------------
# as pilhas de processos têm degraus de papel (o --kit avisa RASO): no cartorio() elas ficam fora do contorno
def _mats_cartorio():
    globals().update(
        MOGNO=E.mat("mogno", "#6b3a24", 0.5, coat=0.35),
        MOGNO_ESC=E.mat("mogno_escuro", "#452416", 0.55, coat=0.3),
        MARMORE=E.mat("marmore_verde", "#2f4a40", 0.25, coat=0.8),
        LATAO=E.mat("latao", "#c69a45", 0.28, 0.85),
        FOLHA=E.mat("folha_papel", "#e3dac6", 0.9),
        FOLHA2=E.mat("folha_papel_b", "#d6cab0", 0.9),
        BORRACHA_C=E.mat("borracha_carimbo", "#1f2024", 0.85),
        CARIMBO=E.mat("carimbo_cabo", "#8a2f24", 0.35, coat=0.8),
        TINTA_AZ=E.mat("almofada_azul", "#263f7a", 0.85),
        LATA=E.mat("lata_almofada", "#2a2d33", 0.4, 0.4, coat=0.5),
        COURO_V=E.mat("couro_vinho", "#6e2530", 0.6, coat=0.2),
        COURO_A=E.mat("couro_azul", "#27405c", 0.6, coat=0.2),
        COURO_VD=E.mat("couro_verde", "#2f5040", 0.6, coat=0.2),
        COURO_M=E.mat("couro_marrom", "#7a5230", 0.6, coat=0.2),
        FITA=E.mat("fita_vermelha", "#b23a32", 0.6),
        ACO_F=E.mat("arquivo_aco", "#6f7d78", 0.5, 0.25, coat=0.3),
        VIDRO_V=E.mat("abajur_verde", "#1f7a55", 0.2, emit="#2fbf7f", emit_k=0.35, coat=0.9),
    )


def balcao_cartorio():
    """Balcão de atendimento de 3,4 x 0,7 x 1,08 m, de mogno com painéis, tampo de mármore verde e rodapé. Frente para -Y."""
    _mats_cartorio()
    r = empty("balcao_cartorio")
    box((3.3, 0.56, 0.98), (0, 0, 0.53), MOGNO, bevel=0.02, parent=r)
    box((3.42, 0.8, 0.1), (0, -0.02, 1.05), MARMORE, bevel=0.025, parent=r)
    box((3.36, 0.78, 0.12), (0, -0.02, 0.06), MOGNO_ESC, bevel=0.015, parent=r)
    for k in range(4):  # os painéis: molduras que avançam de verdade
        x = -1.2 + k * 0.8
        for sz in (0.24, 0.88):
            box((0.62, 0.12, 0.06), (x, -0.33, sz), MOGNO_ESC, bevel=0.012, parent=r)
        for sx in (-0.28, 0.28):
            box((0.06, 0.12, 0.7), (x + sx, -0.33, 0.56), MOGNO_ESC, bevel=0.012, parent=r)
        cyl(0.05, 0.12, (x, -0.33, 0.56), LATAO, rot=(PI / 2, 0, 0), bevel=0.015, parent=r)
    return r


def carimbo():
    """Carimbo de madeira com cabo torneado, 0,12 x 0,08 x 0,17 m."""
    _mats_cartorio()
    r = empty("carimbo")
    box((0.12, 0.075, 0.016), (0, 0, 0.008), BORRACHA_C, bevel=0.003, parent=r)
    box((0.13, 0.085, 0.03), (0, 0, 0.031), MOGNO, bevel=0.008, parent=r)
    cyl(0.02, 0.07, (0, 0, 0.08), CARIMBO, r2=0.014, verts=24, bevel=0.003, parent=r)
    sphere(0.032, (0, 0, 0.135), CARIMBO, scale=(1, 1, 1.05), parent=r)
    return r


def almofada_carimbo():
    """Almofada de carimbo aberta, azul, com a tampa atrás. 0,2 x 0,13 m."""
    _mats_cartorio()
    r = empty("almofada_carimbo")
    box((0.2, 0.13, 0.024), (0, 0, 0.012), LATA, bevel=0.006, parent=r)
    box((0.17, 0.1, 0.014), (0, 0, 0.026), TINTA_AZ, bevel=0.004, parent=r)
    box((0.2, 0.014, 0.13), (0, 0.085, 0.08), LATA, bevel=0.005, parent=r, rot=(-0.3, 0, 0))
    return r


def pilha_processos(nome="pilha_processos", n=9, semente=3):
    """Pilha torta de processos: maços de folhas com capa e fita. 0,36 x 0,28 m, uns 5 cm por maço."""
    _mats_cartorio()
    rd = random.Random(semente)
    r = empty(nome)
    z = 0.0
    capas = (COURO_V, E.PAPELAO, COURO_A, E.PAPELAO_ESC, COURO_VD, E.PAPELAO, COURO_M)
    for k in range(n):
        h = 0.04 + rd.random() * 0.035
        a, dx, dy = (rd.random() - 0.5) * 0.3, (rd.random() - 0.5) * 0.05, (rd.random() - 0.5) * 0.04
        box((0.32, 0.235, h), (dx, dy, z + h / 2), (FOLHA, FOLHA2)[k % 2], bevel=0.004, parent=r, rot=(0, 0, a))
        box((0.36, 0.275, 0.012), (dx, dy, z + h + 0.006), capas[k % 7], bevel=0.004, parent=r, rot=(0, 0, a))
        z += h + 0.012
    return r


def pilha_processos_alta():
    """A pilha alta de chão, 1,1 m."""
    return pilha_processos("pilha_processos_alta", 18, 11)


def estante_livros_registro():
    """Estante de livros de registro, 1,5 x 0,42 x 2,7 m: seis prateleiras de livros grossos de couro com etiqueta. Frente
    para -Y."""
    _mats_cartorio()
    rd = random.Random(21)
    r = empty("estante_livros_registro")
    L, P, A = 1.5, 0.42, 2.7
    box((L, 0.04, A), (0, P / 2 - 0.02, A / 2), MOGNO_ESC, bevel=0.008, parent=r)
    for s in (-1, 1):
        box((0.07, P, A), (s * (L / 2 - 0.035), 0, A / 2), MOGNO, bevel=0.012, parent=r)
    box((L + 0.12, P + 0.12, 0.12), (0, -0.02, A + 0.04), MOGNO, bevel=0.03, parent=r)
    couros = (COURO_V, COURO_A, COURO_VD, COURO_M)
    for j in range(6):
        z = 0.1 + j * 0.43
        box((L - 0.1, P - 0.02, 0.05), (0, 0, z), MOGNO, bevel=0.008, parent=r)
        x = -L / 2 + 0.1
        cor = couros[(j * 3) % 4]
        while x < L / 2 - 0.17:
            w, h = 0.085 + rd.random() * 0.045, 0.29 + rd.random() * 0.04
            if rd.random() < 0.08:
                x += w
                continue
            if rd.random() < 0.3:
                cor = couros[rd.randrange(4)]
            y = -0.02 - rd.random() * 0.02
            box((w, 0.28, h), (x + w / 2, y, z + 0.025 + h / 2), cor, bevel=0.014, seg=3, parent=r)
            x += w + 0.001
    return r


def arquivo_aco():
    """Arquivo de aço de quatro gavetas, 0,48 x 0,6 x 1,34 m. Frente para -Y."""
    _mats_cartorio()
    r = empty("arquivo_aco_gavetas")
    box((0.48, 0.6, 1.34), (0, 0, 0.67), ACO_F, bevel=0.015, parent=r)
    VAO = E.mat("tinta_vao_gaveta", "#39423f", 0.8)
    for k in range(5):
        box((0.46, 0.004, 0.012), (0, -0.301, 0.06 + k * 0.306), VAO, bevel=0.0, parent=r)
    for k in range(4):
        z = 0.21 + k * 0.306
        box((0.14, 0.004, 0.06), (0, -0.301, z + 0.06), E.mat("tinta_etiqueta", "#e3dac6", 0.8), bevel=0.0, parent=r)
        E.tube([(-0.07, -0.3, z - 0.03), (-0.07, -0.34, z - 0.03), (0.07, -0.34, z - 0.03), (0.07, -0.3, z - 0.03)], 0.009, LATAO, parent=r)
    return r


def luminaria_banqueiro():
    """Luminária de banqueiro: base e haste de latão e a cúpula verde. 0,34 x 0,2 x 0,42 m."""
    _mats_cartorio()
    r = empty("luminaria_banqueiro")
    cyl(0.09, 0.025, (0, 0, 0.0125), LATAO, bevel=0.008, parent=r)
    E.tube([(0, 0.03, 0.02), (0, 0.05, 0.2), (0, 0.02, 0.35)], 0.011, LATAO, parent=r)
    cyl(0.085, 0.34, (0, -0.01, 0.34), VIDRO_V, rot=(0, PI / 2, 0), bevel=0.03, parent=r)
    for s in (-1, 1):
        sphere(0.02, (s * 0.18, -0.01, 0.34), LATAO, parent=r)
    return r


def painel_senha():
    """Painel de senha pendurado, 0,8 x 0,1 x 0,42 m, com a tela que acende (painel_senha_tela). Frente para -Y."""
    _mats_cartorio()
    r = empty("painel_senha")
    box((0.8, 0.12, 0.42), (0, 0, 0.21), LATA, bevel=0.025, parent=r)
    E.screen((0.7, 0.006, 0.32), (0, -0.063, 0.21), E.mat("tela_senha", "#101418", 0.4), r, "painel_senha_tela")
    return r


def fila_poste():
    """Poste de fila com a fita para a direita (1,3 m até o próximo). 0,3 x 0,3 x 0,95 m."""
    _mats_cartorio()
    r = empty("fila_poste")
    cyl(0.15, 0.03, (0, 0, 0.015), LATAO, bevel=0.01, parent=r)
    cyl(0.025, 0.88, (0, 0, 0.46), LATAO, bevel=0.005, parent=r)
    sphere(0.045, (0, 0, 0.92), LATAO, parent=r)
    E.tube([(0.02 + 1.26 * t / 12, 0, 0.84 - 0.16 * math.sin(PI * t / 12)) for t in range(13)], 0.018, FITA, parent=r)
    return r


# ---------------- o consultório (2026-12-16) ----------------
# as pastas do armário têm degraus (o --kit avisa RASO): no consultorio() as peças ficam fora do contorno
def _mats_consultorio():
    globals().update(
        ESMALTE=E.mat("esmalte_consultorio", "#b4b5a8", 0.4, coat=0.5),
        ESMALTE_ESC=E.mat("esmalte_consultorio_vao", "#4b5054", 0.8),
        CROMO_CS=E.mat("cromo_consultorio", "#9aa3aa", 0.25, 0.8),
        COURINO=E.mat("courino_maca", "#2f5f73", 0.45, coat=0.4),
        LENCOL_CS=E.mat("papel_maca", "#d9d6cb", 0.9),
        PANO=E.mat("pano_biombo", "#a9c0bd", 0.9),
        OSSO=E.mat("osso_esqueleto", "#d8cdb2", 0.6, coat=0.2),
        ORBITA=E.mat("osso_vao", "#2c2822", 0.9),
        ETIQ=E.mat("etiqueta_prontuario", "#e3dfd2", 0.85),
        PRETO_C=E.mat("base_preta_consultorio", "#25282c", 0.5, coat=0.4),
        PAST=[E.mat("pasta_parda", "#c9a566", 0.85), E.mat("pasta_parda_b", "#b98f50", 0.85), E.mat("pasta_azul_c", "#5c86a8", 0.8),
              E.mat("pasta_rosa_c", "#bb7a78", 0.8), E.mat("pasta_verde_c", "#7f9f78", 0.8)],
        TARJA=[E.mat("tarja_a", "#c8483c", 0.7), E.mat("tarja_b", "#d9a33a", 0.7), E.mat("tarja_c", "#3f7f9f", 0.7), E.mat("tarja_d", "#5b8f55", 0.7)],
    )


def armario_prontuarios():
    """Armário de prontuários, 2,9 x 0,46 x 2,2 m: gavetas embaixo e três prateleiras de pastas com tarja colorida. Frente para -Y."""
    _mats_consultorio()
    rd = random.Random(8)
    r = empty("armario_prontuarios")
    L, P, A, B = 2.9, 0.46, 2.2, 0.74
    box((L, 0.04, A), (0, P / 2 - 0.02, A / 2), ESMALTE_ESC, bevel=0.006, parent=r)
    box((L, P, B), (0, 0, B / 2), ESMALTE, bevel=0.015, parent=r)
    for x in (-L / 2 + 0.03, -L / 6, L / 6, L / 2 - 0.03):
        box((0.06, P, A - B), (x, 0, B + (A - B) / 2), ESMALTE, bevel=0.01, parent=r)
    box((L + 0.08, P + 0.08, 0.08), (0, -0.01, A + 0.02), ESMALTE, bevel=0.02, parent=r)
    # as gavetas: o vão pintado, a etiqueta e o puxador
    for k in range(1, 5):
        box((0.012, 0.004, B - 0.08), (-L / 2 + k * L / 5, -P / 2 - 0.001, B / 2), ESMALTE_ESC, bevel=0.0, parent=r)
    box((L - 0.06, 0.004, 0.012), (0, -P / 2 - 0.001, B / 2), ESMALTE_ESC, bevel=0.0, parent=r)
    for j in range(2):
        for k in range(5):
            x, z = -L / 2 + (k + 0.5) * L / 5, 0.2 + j * 0.37
            box((0.17, 0.004, 0.07), (x, -P / 2 - 0.002, z + 0.05), ETIQ, bevel=0.0, parent=r)
            tube([(x - 0.08, -P / 2, z - 0.05), (x - 0.08, -P / 2 - 0.04, z - 0.05), (x + 0.08, -P / 2 - 0.04, z - 0.05), (x + 0.08, -P / 2, z - 0.05)], 0.01, CROMO_CS, parent=r)
    # as pastas
    for j in range(3):
        z = B + 0.02 + j * 0.47
        box((L - 0.06, P - 0.02, 0.04), (0, 0, z), ESMALTE, bevel=0.006, parent=r)
        for m in range(3):
            x0, x1 = -L / 2 + 0.07 + m * (L / 3), -L / 2 + (m + 1) * L / 3 - 0.07
            x, cor, tar = x0, rd.randrange(5), rd.randrange(4)
            while x < x1 - 0.05:
                w, h = 0.034 + rd.random() * 0.03, 0.32 + rd.random() * 0.025
                if rd.random() < 0.16:
                    cor = rd.choice((0, 0, 1, 1, 2, 3, 4))
                if rd.random() < 0.3:
                    tar = rd.randrange(4)
                if rd.random() < 0.05:
                    x += w
                    continue
                y = -0.04 - rd.random() * 0.03
                box((w - 0.004, 0.3, h), (x + w / 2, y, z + 0.02 + h / 2), PAST[cor], bevel=0.004, seg=1, parent=r)
                box((w - 0.006, 0.006, 0.05), (x + w / 2, y - 0.152, z + 0.09), TARJA[tar], bevel=0.0, parent=r)
                box((w - 0.012, 0.006, 0.08), (x + w / 2, y - 0.152, z + 0.2), ETIQ, bevel=0.0, parent=r)
                x += w
    return r


def maca():
    """Maca de consultório, 1,9 x 0,68 m, assento a 0,78 m, com a cabeceira levantada à direita e o lençol de papel. Frente para -Y."""
    _mats_consultorio()
    r = empty("maca")
    box((1.9, 0.62, 0.07), (0, 0, 0.66), CROMO_CS, bevel=0.015, parent=r)
    box((1.3, 0.68, 0.11), (-0.3, 0, 0.75), COURINO, bevel=0.045, parent=r)
    box((0.66, 0.68, 0.11), (0.62, 0, 0.88), COURINO, bevel=0.045, parent=r, rot=(0, -0.48, 0))
    box((1.24, 0.5, 0.014), (-0.3, 0, 0.812), LENCOL_CS, bevel=0.005, parent=r)
    box((0.6, 0.5, 0.014), (0.59, 0, 0.938), LENCOL_CS, bevel=0.005, parent=r, rot=(0, -0.48, 0))
    box((0.32, 0.015, 0.2), (-0.8, -0.35, 0.72), LENCOL_CS, bevel=0.005, parent=r)
    for sx in (-0.82, 0.82):
        for sy in (-0.26, 0.26):
            cyl(0.025, 0.64, (sx, sy, 0.32), CROMO_CS, bevel=0.005, parent=r)
            cyl(0.035, 0.03, (sx, sy, 0.015), PRETO_C, bevel=0.006, parent=r)
        cyl(0.018, 0.52, (sx, 0, 0.2), CROMO_CS, rot=(PI / 2, 0, 0), bevel=0.004, parent=r)
    cyl(0.018, 1.64, (0, 0, 0.2), CROMO_CS, rot=(0, PI / 2, 0), bevel=0.004, parent=r)
    return r


def balanca_medica():
    """Balança de médico antiga, com a régua de altura. 0,5 x 0,6 x 1,9 m. Frente para -Y."""
    _mats_consultorio()
    r = empty("balanca_medica")
    box((0.42, 0.56, 0.1), (0, 0, 0.06), ESMALTE, bevel=0.03, parent=r)
    box((0.34, 0.4, 0.02), (0, -0.05, 0.118), PRETO_C, bevel=0.006, parent=r)
    box((0.09, 0.07, 1.22), (0, 0.22, 0.68), ESMALTE, bevel=0.02, parent=r)
    cyl(0.016, 0.8, (0, 0.22, 1.58), CROMO_CS, bevel=0.004, parent=r)
    box((0.045, 0.26, 0.02), (0, 0.1, 1.9), CROMO_CS, bevel=0.006, parent=r)
    box((0.5, 0.05, 0.1), (0, 0.16, 1.3), ESMALTE, bevel=0.02, parent=r)
    for z in (1.4, 1.46):
        box((0.46, 0.025, 0.022), (0, 0.14, z), CROMO_CS, bevel=0.004, parent=r)
    box((0.05, 0.05, 0.07), (-0.12, 0.135, 1.4), PRETO_C, bevel=0.01, parent=r)
    box((0.035, 0.045, 0.05), (0.07, 0.135, 1.465), PRETO_C, bevel=0.008, parent=r)
    return r


def biombo():
    """Biombo de três folhas, com pano e armação de metal. 1,5 x 0,3 x 1,75 m."""
    _mats_consultorio()
    r = empty("biombo")
    x, y = -0.75, 0.12
    for k, a in enumerate((-0.45, 0.45, -0.45)):
        L = 0.54
        dx, dy = L * math.cos(a), L * math.sin(a)
        cx, cy = x + dx / 2, y + dy / 2
        box((L - 0.07, 0.012, 1.42), (cx, cy, 0.95), PANO, bevel=0.004, parent=r, rot=(0, 0, a))
        for u in range(1, 5):  # as pregas do pano
            cyl(0.012, 1.4, (x + dx * u / 5, y + dy * u / 5 - 0.006, 0.95), PANO, bevel=0.002, verts=12, parent=r)
        for z in (0.2, 1.7):
            tube([(x, y, z), (x + dx, y + dy, z)], 0.014, CROMO_CS, parent=r)
        for p in ((x, y), (x + dx, y + dy)):
            cyl(0.017, 1.72, (p[0], p[1], 0.86), CROMO_CS, bevel=0.004, verts=16, parent=r)
        x, y = x + dx, y + dy
    return r


def negatoscopio():
    """Caixa de luz de raio-x, de parede, 1,5 x 0,12 x 0,9 m, com a tela que acende (negatoscopio_tela). Frente para -Y."""
    _mats_consultorio()
    r = empty("negatoscopio")
    box((1.5, 0.14, 0.9), (0, 0, 0.45), ESMALTE, bevel=0.03, parent=r)
    E.screen((1.38, 0.006, 0.76), (0, -0.073, 0.46), E.mat("tela_raio_x", "#bcd8e6", 0.4), r, "negatoscopio_tela")
    return r


def esqueleto():
    """Esqueleto de aula, pendurado no suporte com rodinhas. 0,55 x 0,45 x 1,8 m. Frente para -Y."""
    _mats_consultorio()
    r = empty("esqueleto")
    cyl(0.2, 0.035, (0, 0.08, 0.02), PRETO_C, bevel=0.012, parent=r)
    cyl(0.016, 1.72, (0, 0.14, 0.88), CROMO_CS, bevel=0.004, parent=r)
    # a cabeça
    sphere(0.125, (0, 0, 1.64), OSSO, scale=(0.95, 1.05, 1.0), parent=r)
    box((0.13, 0.1, 0.09), (0, -0.06, 1.535), OSSO, bevel=0.03, parent=r)
    for s in (-1, 1):
        sphere(0.036, (s * 0.047, -0.108, 1.64), ORBITA, parent=r)
    sphere(0.017, (0, -0.122, 1.59), ORBITA, scale=(1, 0.6, 1.3), parent=r)
    box((0.09, 0.006, 0.012), (0, -0.112, 1.53), ORBITA, bevel=0.0, parent=r)
    # a coluna, as costelas e a bacia
    for k in range(13):
        cyl(0.026, 0.034, (0, 0.04, 0.95 + k * 0.043), OSSO, bevel=0.008, verts=16, parent=r)
    for k, (a, b) in enumerate(((0.1, 0.07), (0.13, 0.085), (0.15, 0.095), (0.155, 0.1), (0.15, 0.095), (0.135, 0.085))):
        z = 1.41 - k * 0.052
        for s in (-1, 1):
            tube([(s * a * math.sin(PI * t / 12), 0.04 - b * (1 - math.cos(PI * t / 12)), z - 0.035 * t / 12) for t in range(13)], 0.0115, OSSO, parent=r)
    box((0.035, 0.016, 0.24), (0, -0.14, 1.26), OSSO, bevel=0.006, parent=r)
    tube([(-0.2, 0, 1.43), (0, -0.07, 1.45), (0.2, 0, 1.43)], 0.014, OSSO, parent=r)
    torus(0.095, 0.034, (0, 0.02, 0.91), OSSO, rot=(0.35, 0, 0), parent=r)
    for s in (-1, 1):
        sphere(0.06, (s * 0.1, 0.02, 0.93), OSSO, scale=(0.6, 0.8, 1.2), parent=r)
        # os braços e as pernas
        for z in (1.42, 1.13):
            sphere(0.029, (s * (0.215 + (0.02 if z < 1.2 else 0)), 0, z), OSSO, parent=r)
        tube([(s * 0.215, 0, 1.42), (s * 0.235, 0, 1.13)], 0.018, OSSO, parent=r)
        tube([(s * 0.235, 0, 1.13), (s * 0.24, -0.04, 0.88)], 0.015, OSSO, parent=r)
        box((0.045, 0.025, 0.13), (s * 0.24, -0.05, 0.8), OSSO, bevel=0.011, parent=r)
        tube([(s * 0.1, 0, 0.88), (s * 0.085, -0.01, 0.5)], 0.022, OSSO, parent=r)
        sphere(0.037, (s * 0.085, -0.01, 0.5), OSSO, parent=r)
        tube([(s * 0.085, -0.01, 0.5), (s * 0.085, 0, 0.14)], 0.019, OSSO, parent=r)
        box((0.065, 0.17, 0.04), (s * 0.085, -0.05, 0.11), OSSO, bevel=0.016, parent=r)
    return r


def banco_giratorio():
    """Banco redondo de rodinhas, do médico. 0,44 x 0,44 x 0,55 m."""
    _mats_consultorio()
    r = empty("banco_giratorio")
    cyl(0.19, 0.09, (0, 0, 0.5), COURINO, bevel=0.035, parent=r)
    cyl(0.025, 0.36, (0, 0, 0.28), CROMO_CS, bevel=0.004, parent=r)
    for k in range(5):
        a = 2 * PI * k / 5
        tube([(0, 0, 0.12), (0.2 * math.cos(a), 0.2 * math.sin(a), 0.07)], 0.016, CROMO_CS, parent=r)
        sphere(0.032, (0.2 * math.cos(a), 0.2 * math.sin(a), 0.033), PRETO_C, parent=r)
    return r


# ---------------- a loja de conveniência (2026-12-21) ----------------
# as gôndolas e o balcão têm degraus (o --kit avisa RASO): no conveniencia() as peças ficam fora do contorno
def _mats_conveniencia():
    globals().update(
        CORPO_CV=E.mat("geladeira_corpo", "#3a4650", 0.45, coat=0.4),
        VAO_CV=E.mat("geladeira_vao", "#8fc4cf", 0.8, emit="#9fdcea", emit_k=0.35),
        LUZ_CV=E.mat("geladeira_luz", "#eafaff", 0.4, emit="#dff6ff", emit_k=1.6),
        GRADE_CV=E.mat("grade_loja", "#aab4b8", 0.35, 0.6),
        INOX_CV=E.mat("inox_loja", "#98a1a6", 0.3, 0.8),
        CREME_CV=E.mat("esmalte_loja", "#c9c0a8", 0.5, coat=0.4),
        VERM_CV=E.mat("vermelho_loja", "#b43a2c", 0.45, coat=0.5),
        AMAR_CV=E.mat("amarelo_loja", "#dba62f", 0.5, coat=0.4),
        PRETO_L_CV=E.mat("preto_loja", "#23272b", 0.5, coat=0.4),
        TAMPA_CV=E.mat("tampa_garrafa", "#e6e1d4", 0.6),
        VIDRO_E_CV=E.mat("estufa_fundo", "#d98d3a", 0.7, emit="#ffb35a", emit_k=0.5),
        SALG_CV=E.mat("salgado", "#b8752c", 0.8), SALG2_CV=E.mat("salgado_claro", "#cf9446", 0.8),
        BEB_CV=[E.mat("beb_" + n, c, 0.35, coat=0.6) for n, c in (("verm", "#c23a30"), ("lar", "#dd7a2a"), ("verde", "#3f9458"), ("roxo", "#6a4aa0"), ("azul", "#2f79b8"), ("agua", "#a9d3e2"), ("cola", "#4a2620"), ("rosa", "#cf5f8a"))],
        PAC_CV=[E.mat("pac_" + n, c, 0.4, coat=0.5) for n, c in (("verm", "#bf3b2e"), ("amar", "#e0ad34"), ("verde", "#4c9552"), ("azul", "#3b74ad"), ("roxo", "#7b4c98"), ("lar", "#d9782d"))],
        GELO_CV=[E.mat("raspa_" + n, c, 0.3, emit=c, emit_k=0.45) for n, c in (("verm", "#e0423c"), ("azul", "#2f8fe0"), ("verde", "#5bbf4a"))],
    )


def _garrafa_cv(x, y, z, h, r_, m, pai):
    cyl(r_, h * 0.66, (x, y, z + h * 0.33), m, bevel=0.008, verts=14, parent=pai, seg=1)
    cyl(r_, h * 0.16, (x, y, z + h * 0.74), m, r2=r_ * 0.42, bevel=0.0, verts=14, parent=pai)
    cyl(r_ * 0.42, h * 0.18, (x, y, z + h * 0.9), TAMPA_CV, bevel=0.003, verts=12, parent=pai, seg=1)


def geladeira_bebidas():
    """Geladeira de bebidas de três portas, acesa por dentro, 3,1 x 0,72 x 2,35 m. Frente para -Y."""
    _mats_conveniencia()
    rd = random.Random(12)
    r = empty("geladeira_bebidas")
    L, P, A = 3.1, 0.72, 2.35
    box((L, 0.05, A), (0, P / 2 - 0.025, A / 2), CORPO_CV, bevel=0.01, parent=r)
    box((L, P, 0.22), (0, 0, 0.11), CORPO_CV, bevel=0.02, parent=r)
    box((L, P, 0.26), (0, 0, A - 0.13), CORPO_CV, bevel=0.03, parent=r)
    box((L - 0.1, 0.02, A - 0.5), (0, P / 2 - 0.07, 0.22 + (A - 0.48) / 2), VAO_CV, bevel=0.0, parent=r)
    for k in range(4):
        x = -L / 2 + 0.03 + k * (L - 0.06) / 3
        box((0.07, P, A - 0.4), (x, 0, A / 2), CORPO_CV, bevel=0.012, parent=r)
    for k in range(3):
        cx, w = -L / 2 + 0.03 + (k + 0.5) * (L - 0.06) / 3, (L - 0.06) / 3 - 0.09
        box((w, 0.05, 0.035), (cx, -P / 2 + 0.1, A - 0.285), LUZ_CV, bevel=0.006, parent=r)
        # a porta: só a moldura e o puxador (sem vidro, para as bebidas aparecerem limpas)
        for z in (0.25, A - 0.29):
            box((w + 0.04, 0.035, 0.05), (cx, -P / 2 - 0.012, z), INOX_CV, bevel=0.01, parent=r)
        for s in (-1, 1):
            box((0.04, 0.035, A - 0.52), (cx + s * w / 2, -P / 2 - 0.012, A / 2), INOX_CV, bevel=0.01, parent=r)
        tube([(cx + w / 2 - 0.05, -P / 2 - 0.03, 1.0), (cx + w / 2 - 0.05, -P / 2 - 0.075, 1.0), (cx + w / 2 - 0.05, -P / 2 - 0.075, 1.42), (cx + w / 2 - 0.05, -P / 2 - 0.03, 1.42)], 0.014, INOX_CV, parent=r)
        for j in range(5):
            z = 0.3 + j * 0.355
            box((w, 0.5, 0.018), (cx, 0.03, z), GRADE_CV, bevel=0.0, parent=r)
            n, cor = 7, rd.randrange(8)
            for i in range(n):
                if i and rd.random() < 0.38:
                    cor = rd.randrange(8)
                if rd.random() < 0.05:
                    continue
                x = cx - w / 2 + (i + 0.5) * w / n
                if (j + k) % 3 == 0:  # latas, duas por coluna
                    for u in range(2):
                        cyl(0.042, 0.115, (x, -0.14, z + 0.07 + u * 0.12), BEB_CV[cor], bevel=0.01, verts=16, parent=r, seg=1)
                else:
                    _garrafa_cv(x, -0.14, z + 0.012, 0.27 + 0.02 * (cor % 2), 0.044, BEB_CV[cor], r)
    return r


def gondola_salgadinhos():
    """Gôndola de salgadinhos, 1,8 x 0,55 x 1,55 m, quatro prateleiras. Frente para -Y."""
    _mats_conveniencia()
    rd = random.Random(5)
    r = empty("gondola_salgadinhos")
    L, P, A = 1.8, 0.55, 1.55
    box((L, 0.04, A), (0, P / 2 - 0.02, A / 2), CREME_CV, bevel=0.008, parent=r)
    box((L, P, 0.12), (0, 0, 0.06), PRETO_L_CV, bevel=0.012, parent=r)
    for s in (-1, 1):
        box((0.05, P, A), (s * (L / 2 - 0.025), 0, A / 2), CREME_CV, bevel=0.012, parent=r)
    box((L, 0.05, 0.2), (0, P / 2 - 0.02, A + 0.06), VERM_CV, bevel=0.02, parent=r)
    for j in range(4):
        z = 0.14 + j * 0.36
        box((L - 0.08, P - 0.06, 0.03), (0, -0.01, z), CREME_CV, bevel=0.006, parent=r)
        box((L - 0.08, 0.012, 0.055), (0, -P / 2 + 0.012, z), AMAR_CV, bevel=0.0, parent=r)
        n, cor = (8, 7, 8, 9)[j], rd.randrange(6)
        for i in range(n):
            if i % 2 == 0:
                cor = (cor + 1 + rd.randrange(4)) % 6
            x, h = -L / 2 + 0.09 + (i + 0.5) * (L - 0.18) / n, (0.25, 0.28, 0.24, 0.2)[j] + rd.random() * 0.02
            w = (L - 0.18) / n - 0.02
            # o pacote estufado, com as emendas em cima e embaixo
            box((w, 0.11, h - 0.05), (x, -0.13, z + 0.015 + h / 2), PAC_CV[cor], bevel=0.045, parent=r, rot=(-0.09, 0, rd.uniform(-0.05, 0.05)))
            box((w, 0.02, h), (x, -0.13, z + 0.015 + h / 2), PAC_CV[cor], bevel=0.004, parent=r, rot=(-0.09, 0, 0), seg=1)
            box((w * 0.62, 0.006, h * 0.26), (x, -0.193, z + 0.02 + h * 0.55), TAMPA_CV, bevel=0.0, parent=r, rot=(-0.09, 0, 0))
    return r


def balcao_loja():
    """Balcão do caixa, 2,3 x 0,7 x 0,98 m, com a frente listrada e os doces. Frente para -Y."""
    _mats_conveniencia()
    rd = random.Random(3)
    r = empty("balcao_loja")
    L, P, A = 2.3, 0.7, 0.98
    box((L, P - 0.08, A - 0.06), (0, 0.02, (A - 0.06) / 2), CREME_CV, bevel=0.02, parent=r)
    box((L + 0.06, P + 0.04, 0.06), (0, 0, A - 0.03), PRETO_L_CV, bevel=0.018, parent=r)
    box((L + 0.01, 0.012, 0.13), (0, -P / 2 + 0.055, 0.78), VERM_CV, bevel=0.0, parent=r)
    box((L + 0.01, 0.012, 0.06), (0, -P / 2 + 0.055, 0.67), AMAR_CV, bevel=0.0, parent=r)
    box((L, P - 0.1, 0.09), (0, 0.0, 0.045), PRETO_L_CV, bevel=0.01, parent=r)
    # a caixinha de balas
    for k in range(3):
        x = -0.98 + k * 0.17
        box((0.15, 0.16, 0.07), (x, -0.2, A + 0.035), PAC_CV[k * 2 % 6], bevel=0.01, parent=r)
        for u in range(5):
            sphere(0.022, (x - 0.05 + u * 0.025, -0.2 + 0.03 * (u % 2), A + 0.08), PAC_CV[(k + u) % 6], parent=r)
    return r


def caixa_registradora():
    """Caixa registradora, 0,46 x 0,46 x 0,46 m, com a tela virada para -Y (caixa_registradora_tela)."""
    _mats_conveniencia()
    r = empty("caixa_registradora")
    box((0.46, 0.44, 0.12), (0, 0, 0.06), PRETO_L_CV, bevel=0.02, parent=r)
    box((0.4, 0.3, 0.1), (0, 0.03, 0.17), CORPO_CV, bevel=0.03, parent=r, rot=(0.12, 0, 0))
    for i in range(5):
        for j in range(3):
            box((0.045, 0.045, 0.02), (-0.13 + i * 0.065, -0.05 + j * 0.065, 0.232 + j * 0.008), (VERM_CV if i == 4 else TAMPA_CV), bevel=0.008, parent=r, rot=(0.12, 0, 0))
    box((0.05, 0.05, 0.12), (0, 0.16, 0.28), PRETO_L_CV, bevel=0.01, parent=r)
    box((0.36, 0.05, 0.2), (0, 0.15, 0.38), PRETO_L_CV, bevel=0.02, parent=r)
    E.screen((0.31, 0.006, 0.15), (0, 0.122, 0.38), E.mat("tela_caixa", "#123a2c", 0.4), r, "caixa_registradora_tela")
    return r


def estufa_salgados():
    """Estufa de salgados acesa, com coxinhas, 0,8 x 0,42 x 0,5 m. Frente para -Y."""
    _mats_conveniencia()
    rd = random.Random(9)
    r = empty("estufa_salgados")
    box((0.8, 0.42, 0.08), (0, 0, 0.04), INOX_CV, bevel=0.015, parent=r)
    box((0.8, 0.42, 0.06), (0, 0, 0.47), INOX_CV, bevel=0.015, parent=r)
    box((0.76, 0.02, 0.36), (0, 0.18, 0.26), VIDRO_E_CV, bevel=0.0, parent=r)
    for sx in (-1, 1):
        for sy in (-1, 1):
            box((0.025, 0.025, 0.4), (sx * 0.385, sy * 0.195, 0.26), INOX_CV, bevel=0.005, parent=r)
    box((0.7, 0.03, 0.02), (0, 0, 0.432), LUZ_CV, bevel=0.004, parent=r)
    for j, z in enumerate((0.085, 0.265)):
        if j:
            box((0.74, 0.34, 0.012), (0, 0, z - 0.006), GRADE_CV, bevel=0.0, parent=r)
        for i in range(6):
            for k in range(2):
                x, y = -0.31 + i * 0.124, -0.09 + k * 0.14
                m = SALG_CV if rd.random() < 0.6 else SALG2_CV
                sphere(0.048, (x, y, z + 0.045), m, scale=(1, 1, 0.95), parent=r)
                cyl(0.04, 0.075, (x, y, z + 0.105), m, r2=0.005, bevel=0.0, verts=16, parent=r)
    return r


def maquina_raspadinha():
    """Máquina de raspadinha de três sabores, 0,75 x 0,45 x 0,85 m. Frente para -Y."""
    _mats_conveniencia()
    r = empty("maquina_raspadinha")
    box((0.75, 0.44, 0.34), (0, 0, 0.17), INOX_CV, bevel=0.03, parent=r)
    box((0.7, 0.16, 0.03), (0, -0.24, 0.05), PRETO_L_CV, bevel=0.01, parent=r)
    for k in range(3):
        x = -0.24 + k * 0.24
        box((0.2, 0.36, 0.36), (x, 0.01, 0.53), GELO_CV[k], bevel=0.05, parent=r)
        box((0.215, 0.38, 0.05), (x, 0.01, 0.735), PRETO_L_CV, bevel=0.018, parent=r)
        cyl(0.075, 0.03, (x, -0.185, 0.53), GELO_CV[k], rot=(PI / 2, 0, 0), bevel=0.01, parent=r)
        box((0.05, 0.07, 0.05), (x, -0.23, 0.31), PRETO_L_CV, bevel=0.012, parent=r)
        box((0.035, 0.03, 0.11), (x, -0.265, 0.36), VERM_CV, bevel=0.01, parent=r)
    box((0.72, 0.36, 0.05), (0, 0.01, 0.785), INOX_CV, bevel=0.02, parent=r)
    return r


def freezer_sorvete():
    """Freezer de sorvete horizontal, 1,25 x 0,65 x 0,9 m. Frente para -Y."""
    _mats_conveniencia()
    r = empty("freezer_sorvete")
    box((1.25, 0.65, 0.8), (0, 0, 0.46), TAMPA_CV, bevel=0.05, parent=r)
    box((1.27, 0.67, 0.09), (0, 0, 0.83), VERM_CV, bevel=0.025, parent=r)
    for s in (-1, 1):
        box((0.56, 0.52, 0.02), (s * 0.29, 0, 0.885), VAO_CV, bevel=0.006, parent=r)
        tube([(s * 0.05, -0.12, 0.9), (s * 0.05, -0.12, 0.925), (s * 0.05, 0.12, 0.925), (s * 0.05, 0.12, 0.9)], 0.011, INOX_CV, parent=r)
        for sy in (-1, 1):
            cyl(0.04, 0.06, (s * 0.52, sy * 0.24, 0.03), PRETO_L_CV, bevel=0.01, parent=r)
    # o picolé pintado na frente
    box((0.2, 0.012, 0.34), (0.32, -0.328, 0.52), PAC_CV[4], bevel=0.0, parent=r)
    box((0.2, 0.013, 0.12), (0.32, -0.329, 0.63), PAC_CV[1], bevel=0.0, parent=r)
    box((0.045, 0.012, 0.12), (0.32, -0.328, 0.29), SALG2_CV, bevel=0.0, parent=r)
    return r


# ---------------- a barbearia (2026-12-21) ----------------
# a cadeira e a bancada têm degraus (o --kit avisa RASO): a de trás fica fora do contorno, e a da frente usa o contorno discreto
def _mats_barbearia():
    globals().update(
        COURO_BB=E.mat("couro_barbeiro", "#8f2f2a", 0.42, coat=0.45),
        COURO2_BB=E.mat("couro_barbeiro_vivo", "#6d211e", 0.5, coat=0.3),
        CROMO_BB=E.mat("cromo_barbeiro", "#aeb4ba", 0.22, 0.85),
        LAMINA_BB=E.mat("lamina_barbeiro", "#dfe3e6", 0.34, 0.35),
        LATAO_BB=E.mat("latao_barbeiro", "#b98d4a", 0.32, 0.75),
        PRETO_B_BB=E.mat("preto_barbeiro", "#22252b", 0.45, coat=0.4),
        MAD_BB=E.mat("madeira_barbeiro", "#6b4128", 0.62, coat=0.15),
        MAD2_BB=E.mat("madeira_barbeiro_clara", "#8a5a37", 0.62, coat=0.15),
        MARM_BB=E.mat("marmore_barbeiro", "#cfcabd", 0.32, coat=0.4),
        CAPA_BB=E.mat("capa_barbeiro", "#ddd6c6", 0.78, sheen=0.3),
        CAPA2_BB=E.mat("capa_barbeiro_risca", "#33476b", 0.78, sheen=0.3),
        TOALHA_BB=E.mat("toalha_barbeiro", "#d9d2c2", 0.95),
        LAMP_BB=E.mat("lampada_barbeiro", "#ffe9c2", 0.4, emit="#ffd894", emit_k=2.6),
        ESP_BB=E.mat("espelho_barbeiro", "#8fa3b4", 0.12, 0.3),
        FR_BB=[E.mat("frasco_" + n, c, 0.28, coat=0.7) for n, c in (("verde", "#3d8a5f"), ("ambar", "#b5702a"), ("azul", "#3f78b5"), ("vinho", "#8c3546"), ("claro", "#c9d6da"))],
    )


def cadeira_barbeiro():
    """Cadeira de barbeiro, 1,2 x 1,1 x 1,5 m, assento a 0,66 m. Frente para -Y."""
    _mats_barbearia()
    r = empty("cadeira_barbeiro")
    cyl(0.36, 0.05, (0, 0, 0.025), CROMO_BB, verts=40, bevel=0.015, parent=r)
    cyl(0.29, 0.05, (0, 0, 0.07), CROMO_BB, r2=0.12, verts=40, bevel=0.0, parent=r)
    cyl(0.075, 0.42, (0, 0, 0.28), CROMO_BB, verts=24, bevel=0.0, parent=r)
    cyl(0.1, 0.14, (0, 0, 0.44), PRETO_B_BB, verts=24, bevel=0.02, parent=r)
    tube([(0.1, 0.0, 0.42), (0.3, 0.06, 0.4), (0.4, 0.08, 0.47)], 0.018, CROMO_BB, parent=r)
    sphere(0.035, (0.4, 0.08, 0.47), PRETO_B_BB, parent=r)
    box((0.72, 0.62, 0.07), (0, 0.02, 0.515), CROMO_BB, bevel=0.025, parent=r)
    box((0.68, 0.6, 0.13), (0, 0.0, 0.6), COURO_BB, bevel=0.055, seg=6, parent=r)
    # o encosto, com três gomos, e o apoio da cabeça
    for i in range(3):
        box((0.19, 0.12, 0.62), (-0.195 + i * 0.195, 0.31, 0.98), COURO_BB, bevel=0.05, seg=6, parent=r, rot=(-0.05, 0, 0))
    box((0.64, 0.05, 0.66), (0, 0.375, 0.98), PRETO_B_BB, bevel=0.02, parent=r, rot=(-0.05, 0, 0))
    for sx in (-1, 1):
        cyl(0.014, 0.2, (sx * 0.08, 0.36, 1.36), CROMO_BB, verts=12, bevel=0.0, parent=r)
        # os braços: a haste cromada, o apoio de couro e o disco lateral
        tube([(sx * 0.36, 0.28, 0.56), (sx * 0.52, 0.28, 0.62), (sx * 0.54, 0.28, 0.86), (sx * 0.54, -0.2, 0.88), (sx * 0.53, -0.24, 0.62), (sx * 0.36, -0.22, 0.55)], 0.022, CROMO_BB, parent=r)
        box((0.11, 0.46, 0.07), (sx * 0.54, 0.03, 0.915), COURO_BB, bevel=0.03, seg=5, parent=r)
        # as hastes do apoio dos pés
        tube([(sx * 0.2, -0.22, 0.5), (sx * 0.2, -0.42, 0.38), (sx * 0.2, -0.62, 0.22)], 0.018, CROMO_BB, parent=r)
    box((0.36, 0.11, 0.17), (0, 0.33, 1.46), COURO_BB, bevel=0.05, seg=6, parent=r)
    box((0.5, 0.2, 0.035), (0, -0.64, 0.2), CROMO_BB, bevel=0.012, parent=r, rot=(0.35, 0, 0))
    for i in range(4):
        box((0.42, 0.012, 0.012), (0, -0.7 + i * 0.038, 0.2 + i * 0.015), PRETO_B_BB, bevel=0.003, parent=r, seg=1)
    return r


def capa_barbeiro():
    """A capa de corte por cima do boneco sentado: gola, ombros, o colo e a barra com pregas. Nas medidas do boneco (o
    pé dele no chão, as pernas esticadas para a frente). Frente para -Y."""
    _mats_barbearia()
    r = empty("capa_barbeiro")
    # anéis de cima para baixo: (meia largura, frente, trás, altura, quadrado, prega)
    ANEIS_BB = [(0.17, 0.17, 0.17, 1.045, 2.0, 0), (0.2, 0.2, 0.19, 1.02, 2.0, 0), (0.33, 0.235, 0.21, 0.985, 2.6, 0), (0.425, 0.27, 0.225, 0.93, 3.2, 0.0),
             (0.45, 0.32, 0.23, 0.83, 3.4, 0.004), (0.455, 0.43, 0.235, 0.73, 3.6, 0.008), (0.46, 0.55, 0.235, 0.665, 3.8, 0.01), (0.465, 0.615, 0.24, 0.6, 3.8, 0.016), (0.475, 0.63, 0.245, 0.5, 3.6, 0.024), (0.485, 0.645, 0.25, 0.405, 3.4, 0.034)]
    N, v, f = 96, [], []
    for (a, fr, tr, z, e, pr) in ANEIS_BB:
        for i in range(N):
            t = 2 * PI * i / N
            c, s = math.cos(t), math.sin(t)
            k = (abs(c) ** e + abs(s) ** e) ** (-1 / e)
            g = 1 + pr * math.sin(t * 13 + 0.6) / 0.3 + pr * 0.6 * math.sin(t * 7) / 0.3
            v.append((a * c * k * g, (tr if s > 0 else fr) * s * k * g, z))
    for j in range(len(ANEIS_BB) - 1):
        for i in range(N):
            m = (i + 1) % N
            f.append((j * N + i, (j + 1) * N + i, (j + 1) * N + m, j * N + m))
    me = E.bpy.data.meshes.new("capa"); me.from_pydata(v, [], f); me.update()
    o = E.bpy.data.objects.new("capa", me); E.bpy.context.scene.collection.objects.link(o)
    me.materials.append(CAPA_BB); me.materials.append(CAPA2_BB)
    for p in me.polygons:
        p.material_index = 1 if (p.index % N) % 8 == 0 else 0
    E.active(o)
    sol = o.modifiers.new("s", "SOLIDIFY"); sol.thickness = 0.014; sol.offset = 1
    sub = o.modifiers.new("u", "SUBSURF"); sub.levels = 1; sub.render_levels = 1
    for m in ("s", "u"):
        E.bpy.ops.object.modifier_apply(modifier=m)
    E.bpy.ops.object.shade_smooth()
    o.parent = r
    torus(0.185, 0.026, (0, 0, 1.045), CAPA2_BB, parent=r)
    return r


def tesoura_barbeiro():
    """Tesoura aberta, 0,2 x 0,04 x 0,5 m, o eixo a 0,21 m. As duas lâminas giram: tesoura_a e tesoura_b."""
    _mats_barbearia()
    r = empty("tesoura_barbeiro")
    for nm, s in (("tesoura_a", 1), ("tesoura_b", -1)):
        p = pivot(nm, (0, 0, 0.21), r)
        y = 0.008 * s
        lam = E.extrude([(-0.022 * s, 0.19), (0.02 * s, 0.2), (0.012 * s, 0.36), (-0.006 * s, 0.5), (-0.022 * s, 0.34)][::s], y - 0.006, y + 0.006, LAMINA_BB, bevel=0.003)
        adopt(lam, p)
        adopt(tube([(0, y, 0.21), (-0.02 * s, y, 0.16), (-0.045 * s, y, 0.12)], 0.013, LAMINA_BB), p)
        adopt(torus(0.05, 0.016, (-0.06 * s, y, 0.066), COURO_BB, rot=(PI / 2, 0, 0)), p)
    cyl(0.018, 0.045, (0, 0, 0.21), LATAO_BB, rot=(PI / 2, 0, 0), verts=20, bevel=0.004, parent=r)
    return r


def espelho_mao():
    """Espelho de mão redondo, 0,42 x 0,05 x 0,72 m (grande, de brinquedo). O vidro olha para -Y."""
    _mats_barbearia()
    r = empty("espelho_mao")
    cyl(0.21, 0.045, (0, 0, 0.51), MAD_BB, rot=(PI / 2, 0, 0), verts=48, bevel=0.015, parent=r)
    cyl(0.175, 0.02, (0, -0.022, 0.51), ESP_BB, rot=(PI / 2, 0, 0), verts=48, bevel=0.004, parent=r)
    box((0.055, 0.04, 0.32), (0, 0, 0.17), MAD_BB, bevel=0.018, parent=r)
    sphere(0.04, (0, 0, 0.04), LATAO_BB, parent=r)
    return r


def _frasco_bb(x, y, z, h, rr, m, pai):
    cyl(rr, h * 0.66, (x, y, z + h * 0.33), m, bevel=0.012, verts=20, parent=pai)
    cyl(rr * 0.42, h * 0.2, (x, y, z + h * 0.76), m, bevel=0.004, verts=14, parent=pai)
    cyl(rr * 0.5, h * 0.14, (x, y, z + h * 0.92), LATAO_BB, bevel=0.006, verts=14, parent=pai)


def bancada_barbeiro():
    """Bancada com gavetas, tampo de mármore, frascos, pincéis e toalhas, 3,4 x 0,5 x 0,9 m. Frente para -Y."""
    _mats_barbearia()
    rd = random.Random(8)
    r = empty("bancada_barbeiro")
    L, P, A = 3.4, 0.5, 0.86
    box((L, P, A - 0.1), (0, 0, 0.1 + (A - 0.1) / 2), MAD_BB, bevel=0.015, parent=r)
    box((L - 0.1, P - 0.1, 0.1), (0, 0.03, 0.05), PRETO_B_BB, bevel=0.0, parent=r)
    box((L + 0.08, P + 0.08, 0.055), (0, 0, A + 0.028), MARM_BB, bevel=0.018, parent=r)
    for i in range(6):
        x = -L / 2 + (i + 0.5) * L / 6
        for j in range(3):
            z = 0.22 + j * 0.24
            box((L / 6 - 0.05, 0.03, 0.2), (x, -P / 2 - 0.012, z), MAD2_BB, bevel=0.012, parent=r)
            sphere(0.022, (x, -P / 2 - 0.045, z), LATAO_BB, sub=2, parent=r)
    z = A + 0.055
    for i, x in enumerate((-1.52, -1.4, -1.28, -0.2, -0.08, 0.05, 0.17, 1.3, 1.42, 1.53)):
        _frasco_bb(x, 0.02 + 0.05 * (i % 2), z, 0.24 + 0.05 * (i * 7 % 3), 0.045 + 0.006 * (i % 2), FR_BB[i * 3 % 5], r)
    # o copo de pincéis e pentes
    for x in (-0.95, 0.95):
        cyl(0.055, 0.14, (x, 0, z + 0.07), FR_BB[4], bevel=0.008, verts=20, parent=r)
        for k in range(4):
            a = k * 1.6
            cyl(0.009, 0.24, (x + 0.022 * math.cos(a), 0.022 * math.sin(a), z + 0.17), (MAD2_BB, PRETO_B_BB, COURO_BB, LATAO_BB)[k], bevel=0.0, verts=10, rot=(0.14 * math.sin(a), 0.14 * math.cos(a), 0), parent=r)
            sphere(0.018, (x + 0.055 * math.cos(a), 0.05 * math.sin(a) * -1, z + 0.29), (MARM_BB, PRETO_B_BB, MARM_BB, PRETO_B_BB)[k], sub=2, parent=r)
    # as toalhas enroladas, em pirâmide
    for (dx, dz) in ((0, 0), (0.13, 0), (0.26, 0), (0.065, 0.11), (0.195, 0.11), (0.13, 0.22)):
        cyl(0.062, 0.3, (0.44 + dx, 0.02, z + 0.062 + dz), TOALHA_BB, rot=(PI / 2, 0, 0), bevel=0.014, verts=20, parent=r)
        cyl(0.03, 0.305, (0.44 + dx, 0.02, z + 0.062 + dz), CAPA2_BB, rot=(PI / 2, 0, 0), bevel=0.0, verts=16, parent=r)
    return r


def espelho_lampadas():
    """Espelho de parede com moldura de madeira e lâmpadas em volta, 1,3 x 0,1 x 1,45 m. A face (espelho_lampadas_tela) olha para -Y."""
    _mats_barbearia()
    r = empty("espelho_lampadas")
    L, A = 1.3, 1.45
    for sz in (0.06, A - 0.06):
        box((L, 0.08, 0.12), (0, 0, sz), MAD_BB, bevel=0.02, parent=r)
    for sx in (-1, 1):
        box((0.12, 0.08, A - 0.1), (sx * (L / 2 - 0.06), 0, A / 2), MAD_BB, bevel=0.02, parent=r)
    E.screen((L - 0.22, 0.02, A - 0.22), (0, 0.02, A / 2), ESP_BB, r, "espelho_lampadas_tela")
    pts = [(-L / 2 + 0.06, 0.2 + k * 0.262) for k in range(5)] + [(L / 2 - 0.06, 0.2 + k * 0.262) for k in range(5)] + [(-0.39 + k * 0.26, A - 0.06) for k in range(4)]
    for x, z in pts:
        cyl(0.03, 0.03, (x, -0.05, z), LATAO_BB, rot=(PI / 2, 0, 0), bevel=0.005, verts=16, parent=r)
        sphere(0.043, (x, -0.085, z), LAMP_BB, sub=2, parent=r)
    return r


def poste_barbeiro():
    """O poste listrado: as duas cúpulas de latão e o suporte de parede, 0,3 x 0,36 x 1,1 m. O tubo listrado, que gira, é
    feito no three.js (raio 0,1, de 0,2 a 0,9 m)."""
    _mats_barbearia()
    r = empty("poste_barbeiro")
    for z, s in ((0.16, -1), (0.94, 1)):
        cyl(0.135, 0.09, (0, 0, z), LATAO_BB, bevel=0.02, verts=32, parent=r)
        sphere(0.115, (0, 0, z + s * 0.045), LATAO_BB, scale=(1, 1, 0.75), parent=r)
        box((0.07, 0.22, 0.06), (0, 0.17, z), LATAO_BB, bevel=0.015, parent=r)
    sphere(0.035, (0, 0, 0.035), LATAO_BB, parent=r)
    box((0.14, 0.03, 1.0), (0, 0.285, 0.55), LATAO_BB, bevel=0.01, parent=r)
    return r


def degrau_barbeiro():
    """O degrau de madeira em que o Claude sobe, 1,02 x 0,72 x 0,3 m."""
    _mats_barbearia()
    r = empty("degrau_barbeiro")
    for i in range(4):
        box((1.02, 0.172, 0.05), (0, -0.273 + i * 0.182, 0.275), MAD2_BB, bevel=0.012, parent=r)
    for sx in (-1, 1):
        box((0.07, 0.66, 0.25), (sx * 0.44, 0, 0.125), MAD_BB, bevel=0.012, parent=r)
    box((0.84, 0.05, 0.16), (0, -0.29, 0.16), MAD_BB, bevel=0.012, parent=r)
    return r


def cabelo_torto():
    """O corte que o Claude fez: o cabelo padrão do boneco com uma faixa raspada no meio e a franja em escada. Nas medidas da
    cabeça do boneco; a peça sai assentada no chão, 1,30 m abaixo (a nuca começa em 1,30)."""
    r = empty("cabelo_torto")
    C = E.CABELO
    # a calota em dois pedaços, com a faixa raspada torta entre eles (a pele aparece)
    box((0.27, 0.58, 0.17), (-0.185, 0.01, 1.66), C, bevel=0.07, seg=7, parent=r, rot=(0, 0, 0.1))
    box((0.22, 0.56, 0.12), (0.21, 0.02, 1.645), C, bevel=0.055, seg=7, parent=r, rot=(0, 0.05, 0.1))
    box((0.64, 0.17, 0.4), (0, 0.22, 1.5), C, bevel=0.07, seg=6, parent=r)
    box((0.05, 0.4, 0.24), (-0.305, 0.06, 1.53), C, bevel=0.02, seg=4, parent=r)
    box((0.05, 0.4, 0.13), (0.305, 0.06, 1.585), C, bevel=0.02, seg=4, parent=r)
    # a franja em escada, e um tufo teimoso em pé
    for x, w, h, z, gira in ((-0.24, 0.12, 0.2, 1.6, 0.05), (-0.13, 0.11, 0.12, 1.645, 0.12), (0.17, 0.1, 0.07, 1.665, 0.1), (0.265, 0.09, 0.17, 1.61, 0.22)):
        box((w, 0.085, h), (x, -0.272, z), C, bevel=0.035, seg=5, parent=r, rot=(-0.15, gira, 0))
    for dx, a in ((-0.03, -0.35), (0.0, 0.05), (0.03, 0.4)):
        cyl(0.024, 0.13, (0.2 + dx * 1.6, 0.05, 1.755), C, r2=0.006, rot=(0.1, a, 0), verts=12, bevel=0.0, parent=r)
    return r


def tufo_cabelo():
    """Um tufo de cabelo cortado, 0,2 m: o que cai a cada tesourada."""
    r = empty("tufo_cabelo")
    rd = random.Random(4)
    for k in range(7):
        a = -0.9 + k * 0.3
        tube([(0.0 + k * 0.012, 0, 0.02), (0.05 * math.sin(a) + k * 0.012, rd.uniform(-0.02, 0.02), 0.09), (0.12 * math.sin(a) + 0.03, rd.uniform(-0.03, 0.03), 0.17)], 0.014, E.CABELO, parent=r)
    return r


def pernas_sentado():
    """As canelas e os tênis de quem está sentado, por baixo da barra da capa. Nas medidas do boneco. Frente para -Y."""
    r = empty("pernas_sentado")
    for sx in (-1, 1):
        x = sx * 0.115
        box((0.165, 0.18, 0.42), (x, -0.5, 0.3), E.CALCA, bevel=0.055, seg=6, parent=r, rot=(-0.12, 0, 0))
        box((0.19, 0.3, 0.045), (x, -0.585, 0.0725), E.SOLA, bevel=0.018, seg=4, parent=r)
        box((0.175, 0.27, 0.09), (x, -0.58, 0.135), E.SAPATO, bevel=0.036, seg=5, parent=r)
        box((0.165, 0.08, 0.06), (x, -0.705, 0.12), E.SOLA, bevel=0.025, seg=4, parent=r)
        for j in range(3):
            box((0.09, 0.012, 0.012), (x, -0.67 + j * 0.045, 0.182), E.CADARCO, bevel=0.004, seg=1, parent=r)
    return r


# ---------------- o restaurante (2026-12-21) ----------------
# a adega e a cadeira têm degraus (o --kit avisa RASO): ficam fora do contorno, no fundo, ou usam o contorno discreto
def _mats_restaurante():
    globals().update(
        PANO_RT=E.mat("toalha_restaurante", "#cfc5b2", 0.86, sheen=0.3),
        VINHO_RT=E.mat("tecido_vinho", "#74262f", 0.82, sheen=0.35),
        VINHO2_RT=E.mat("tecido_vinho_vivo", "#531a22", 0.8, sheen=0.3),
        NOGUEIRA_RT=E.mat("nogueira_restaurante", "#5a3826", 0.5, coat=0.3),
        NOGUEIRA2_RT=E.mat("nogueira_clara", "#7a5036", 0.55, coat=0.25),
        LATAO_R_RT=E.mat("latao_restaurante", "#b98d4a", 0.3, 0.75),
        PRATA_RT=E.mat("prata_restaurante", "#c3c7cc", 0.25, 0.7),
        LOUCA_RT=E.mat("louca_restaurante", "#ded8cc", 0.25, coat=0.6),
        LOUCA2_RT=E.mat("louca_friso", "#8d3440", 0.3, coat=0.5),
        CERA_RT=E.mat("cera_vela", "#e6dabd", 0.6),
        CHAMA_RT=E.mat("chama_vela", "#ffd48a", 0.5, emit="#ffb84d", emit_k=5.0),
        VIDRO_RT=E.mat("vidro_taca", "#dfe9ee", 0.08, alpha=0.16, coat=0.8),
        BEBIDA_RT=E.mat("bebida_taca", "#8a1a2c", 0.25, coat=0.4, emit="#5a0c18", emit_k=0.5),
        PETALA_RT=E.mat("petala_rosa", "#b52b3a", 0.6, sheen=0.4),
        FOLHA_R_RT=E.mat("folha_rosa", "#3f6b43", 0.7),
        COURO_P_RT=E.mat("couro_conta", "#26201f", 0.45, coat=0.35),
        PAPEL_R_RT=E.mat("papel_conta", "#ece5d6", 0.85),
        CUPULA_RT=E.mat("cupula_acesa", "#ffe0ae", 0.7, emit="#ffc983", emit_k=1.6),
        FUNDO_AD_RT=E.mat("fundo_adega", "#231713", 0.8),
        GARRAFA_RT=[E.mat("garrafa_" + n, c, 0.22, coat=0.7) for n, c in (("verde", "#26402e"), ("preta", "#1d1f26"), ("ambar", "#5e3a1c"))],
        CAPSULA_RT=[E.mat("capsula_" + n, c, 0.4, coat=0.4) for n, c in (("vinho", "#7d2430"), ("ouro", "#b98d4a"), ("azul", "#2f4d78"), ("creme", "#cfc5b2"))],
    )


def _toalha_rt(aneis, N, m, pai, nome, esp=0.012):
    """Pano em anéis de cima para baixo: (meia largura, meia profundidade, altura, quadrado, prega). O primeiro anel é fechado."""
    v, f = [], []
    for (a, b, z, e, pr) in aneis:
        for i in range(N):
            t = 2 * PI * i / N
            c, s = math.cos(t), math.sin(t)
            k = (abs(c) ** e + abs(s) ** e) ** (-1 / e)
            g = pr * (math.sin(t * 22 + 0.6) + 0.6 * math.sin(t * 9 + 1.7))
            v.append(((a + g) * c * k, (b + g) * s * k, z + 0.35 * abs(g) * (1 if z > 0.1 else 0)))
    f.append(tuple(range(N)))
    for j in range(len(aneis) - 1):
        for i in range(N):
            q = (i + 1) % N
            f.append((j * N + i, (j + 1) * N + i, (j + 1) * N + q, j * N + q))
    me = E.bpy.data.meshes.new(nome); me.from_pydata(v, [], f); me.update()
    o = E.bpy.data.objects.new(nome, me); E.bpy.context.scene.collection.objects.link(o)
    me.materials.append(m)
    E.active(o)
    s = o.modifiers.new("s", "SOLIDIFY"); s.thickness = esp; s.offset = 1
    E.bpy.ops.object.modifier_apply(modifier="s")
    E.bpy.ops.object.shade_smooth_by_angle(angle=math.radians(50))
    o.parent = pai
    return o


def mesa_restaurante():
    """Mesa de jantar com toalha até o chão e caminho de mesa, 2,0 x 0,8 x 0,765 m."""
    _mats_restaurante()
    r = empty("mesa_restaurante")
    _toalha_rt([(0.965, 0.365, 0.75, 9, 0), (0.985, 0.385, 0.745, 9, 0), (1.0, 0.4, 0.725, 8, 0.001), (1.005, 0.405, 0.6, 7, 0.006), (1.015, 0.415, 0.35, 6.5, 0.014), (1.03, 0.43, 0.02, 6, 0.022)], 264, PANO_RT, r, "toalha")
    box((0.42, 0.935, 0.012), (0, 0, 0.759), VINHO_RT, bevel=0.004, parent=r)
    for sy in (-1, 1):
        box((0.42, 0.016, 0.21), (0, sy * 0.462, 0.655), VINHO_RT, bevel=0.004, parent=r)
        for i in range(12):
            cyl(0.008, 0.06, (-0.19 + i * 0.0345, sy * 0.462, 0.525), LATAO_R_RT, bevel=0.0, verts=8, parent=r)
    return r


def mesa_redonda_restaurante():
    """Mesa redonda de fundo, com toalha até o chão, 1,0 m de diâmetro x 0,765 m."""
    _mats_restaurante()
    r = empty("mesa_redonda_restaurante")
    _toalha_rt([(0.47, 0.47, 0.75, 2, 0), (0.49, 0.49, 0.745, 2, 0), (0.5, 0.5, 0.72, 2, 0.002), (0.51, 0.51, 0.5, 2, 0.012), (0.54, 0.54, 0.02, 2, 0.03)], 176, PANO_RT, r, "toalha_redonda")
    _toalha_rt([(0.4, 0.4, 0.766, 2, 0), (0.41, 0.41, 0.762, 2, 0)], 64, VINHO_RT, r, "centro_mesa", 0.006)
    return r


def cadeira_restaurante():
    """Cadeira estofada de encosto alto, com botões, 0,56 x 0,6 x 1,28 m. Frente para -Y."""
    _mats_restaurante()
    r = empty("cadeira_restaurante")
    for sx in (-1, 1):
        for sy in (-1, 1):
            cyl(0.03, 0.42, (sx * 0.21, sy * 0.2, 0.21), NOGUEIRA_RT, r2=0.02, rot=(PI, 0, 0), verts=16, bevel=0.004, parent=r)
    box((0.54, 0.52, 0.07), (0, 0, 0.42), NOGUEIRA_RT, bevel=0.02, parent=r)
    box((0.52, 0.5, 0.12), (0, -0.01, 0.5), VINHO_RT, bevel=0.055, seg=6, parent=r)
    box((0.56, 0.07, 0.84), (0, 0.285, 0.86), NOGUEIRA_RT, bevel=0.035, seg=5, parent=r, rot=(-0.07, 0, 0))
    box((0.48, 0.1, 0.74), (0, 0.25, 0.87), VINHO_RT, bevel=0.05, seg=6, parent=r, rot=(-0.07, 0, 0))
    for i in range(3):
        for j in range(3):
            z = 0.68 + j * 0.19
            sphere(0.017, (-0.14 + i * 0.14, 0.199 + (z - 0.87) * 0.07, z), LATAO_R_RT, sub=2, parent=r)
    box((0.3, 0.05, 0.05), (0, 0.325, 1.285), NOGUEIRA2_RT, bevel=0.02, parent=r)
    return r


def castical():
    """Castiçal de latão com a vela acesa, 0,14 x 0,14 x 0,4 m. A chama é castical_chama."""
    _mats_restaurante()
    r = empty("castical")
    cyl(0.07, 0.018, (0, 0, 0.009), LATAO_R_RT, bevel=0.007, verts=36, parent=r)
    cyl(0.045, 0.03, (0, 0, 0.032), LATAO_R_RT, r2=0.016, bevel=0.0, verts=28, parent=r)
    cyl(0.013, 0.1, (0, 0, 0.09), LATAO_R_RT, bevel=0.0, verts=18, parent=r)
    sphere(0.023, (0, 0, 0.09), LATAO_R_RT, scale=(1, 1, 0.7), parent=r)
    cyl(0.036, 0.014, (0, 0, 0.145), LATAO_R_RT, bevel=0.005, verts=28, parent=r)
    cyl(0.021, 0.175, (0, 0, 0.237), CERA_RT, bevel=0.006, verts=22, parent=r)
    for a, z in ((0.4, 0.29), (2.6, 0.27), (4.3, 0.3)):
        sphere(0.007, (0.02 * math.cos(a), 0.02 * math.sin(a), z), CERA_RT, scale=(1, 1, 2.6), sub=2, parent=r)
    cyl(0.002, 0.02, (0, 0, 0.333), COURO_P_RT, bevel=0.0, verts=8, parent=r)
    p = pivot("castical_chama", (0, 0, 0.337), r)
    adopt(sphere(0.013, (0, 0, 0.353), CHAMA_RT, scale=(1, 1, 1.35)), p)
    adopt(cyl(0.0105, 0.036, (0, 0, 0.379), CHAMA_RT, r2=0.0006, bevel=0.0, verts=18), p)
    return r


def taca_restaurante():
    """Taça servida, 0,09 x 0,09 x 0,22 m."""
    _mats_restaurante()
    r = empty("taca_restaurante")
    cyl(0.038, 0.006, (0, 0, 0.003), VIDRO_RT, bevel=0.002, verts=32, parent=r)
    cyl(0.0045, 0.09, (0, 0, 0.05), VIDRO_RT, bevel=0.0, verts=12, parent=r)
    # o bojo: um perfil torneado, aberto em cima
    perfil = [(0.006, 0.095), (0.03, 0.106), (0.043, 0.13), (0.045, 0.155), (0.041, 0.19), (0.036, 0.22)]
    N = 36
    v = [(q * math.cos(2 * PI * i / N), q * math.sin(2 * PI * i / N), z) for q, z in perfil for i in range(N)]
    f = [(j * N + i, j * N + (i + 1) % N, (j + 1) * N + (i + 1) % N, (j + 1) * N + i) for j in range(len(perfil) - 1) for i in range(N)]
    me = E.bpy.data.meshes.new("bojo"); me.from_pydata(v, [], f); me.update()
    o = E.bpy.data.objects.new("bojo", me); E.bpy.context.scene.collection.objects.link(o); me.materials.append(VIDRO_RT)
    E.active(o); E.bpy.ops.object.shade_smooth(); o.parent = r
    v = [(q * .93 * math.cos(2 * PI * i / N), q * .93 * math.sin(2 * PI * i / N), z) for q, z in [(0.006, 0.098), (0.03, 0.109), (0.043, 0.131), (0.0445, 0.152)] for i in range(N)]
    f = [(j * N + i, j * N + (i + 1) % N, (j + 1) * N + (i + 1) % N, (j + 1) * N + i) for j in range(3) for i in range(N)] + [tuple(range(3 * N, 4 * N))]
    me = E.bpy.data.meshes.new("bebida"); me.from_pydata(v, [], f); me.update()
    o = E.bpy.data.objects.new("bebida", me); E.bpy.context.scene.collection.objects.link(o); me.materials.append(BEBIDA_RT)
    E.active(o); E.bpy.ops.object.shade_smooth_by_angle(angle=0.7); o.parent = r
    return r


def prato_posto():
    """O lugar posto: prato com friso, guardanapo em leque, garfo e faca, 0,46 x 0,28 x 0,12 m. Frente para -Y."""
    _mats_restaurante()
    r = empty("prato_posto")
    cyl(0.08, 0.01, (0, 0, 0.005), LOUCA_RT, bevel=0.003, verts=40, parent=r)
    cyl(0.09, 0.014, (0, 0, 0.012), LOUCA_RT, r2=0.138, bevel=0.0, verts=56, parent=r)
    torus(0.137, 0.004, (0, 0, 0.0195), LOUCA2_RT, parent=r)
    cyl(0.092, 0.004, (0, 0, 0.021), LOUCA_RT, bevel=0.001, verts=48, parent=r)
    for k in range(5):  # o guardanapo em leque
        a = (k - 2) * 0.34
        box((0.034, 0.012, 0.1), (0.045 * math.sin(a), 0.012 * abs(k - 2), 0.023 + 0.05 * math.cos(a)), VINHO_RT if k % 2 == 0 else VINHO2_RT, bevel=0.005, parent=r, rot=(0, a, 0))
    for x in (-0.185, 0.185):
        box((0.013, 0.14, 0.006), (x, -0.04, 0.004), PRATA_RT, bevel=0.002, parent=r)
        if x < 0:
            box((0.03, 0.03, 0.006), (x, 0.045, 0.004), PRATA_RT, bevel=0.002, parent=r)
            for d in (-0.011, 0, 0.011):
                box((0.005, 0.045, 0.005), (x + d, 0.08, 0.004), PRATA_RT, bevel=0.001, parent=r)
        else:
            box((0.022, 0.09, 0.005), (x, 0.072, 0.004), PRATA_RT, bevel=0.002, parent=r)
    return r


def vaso_rosa():
    """Vasinho solitário com uma rosa, 0,1 x 0,1 x 0,34 m."""
    _mats_restaurante()
    r = empty("vaso_rosa")
    cyl(0.034, 0.06, (0, 0, 0.03), LOUCA_RT, r2=0.026, bevel=0.006, verts=28, parent=r)
    cyl(0.026, 0.05, (0, 0, 0.082), LOUCA_RT, r2=0.013, bevel=0.0, verts=28, parent=r)
    torus(0.014, 0.004, (0, 0, 0.108), LOUCA2_RT, parent=r)
    tube([(0, 0, 0.09), (0.006, 0, 0.18), (0.0, 0, 0.265)], 0.004, FOLHA_R_RT, parent=r)
    for s, z in ((1, 0.17), (-1, 0.2)):
        sphere(0.022, (s * 0.026, 0, z), FOLHA_R_RT, scale=(1.1, 0.25, 0.6), sub=2, parent=r)
    sphere(0.026, (0, 0, 0.29), PETALA_RT, scale=(1, 1, 1.1), sub=3, parent=r)
    for k in range(7):  # as pétalas em volta do botão
        a = k * 2.4
        q = 0.017 + 0.0016 * k
        sphere(0.024, (q * math.cos(a), q * math.sin(a), 0.288 - 0.002 * k), PETALA_RT, scale=(0.95, 0.95, 0.9), sub=2, parent=r)
    return r


def conta_restaurante():
    """A conta na pastinha de couro, sobre a bandeja de latão, 0,26 x 0,19 x 0,05 m. Frente para -Y."""
    _mats_restaurante()
    r = empty("conta_restaurante")
    box((0.27, 0.19, 0.012), (0, 0, 0.006), LATAO_R_RT, bevel=0.005, parent=r)
    box((0.21, 0.135, 0.014), (0, 0.004, 0.02), COURO_P_RT, bevel=0.005, parent=r)
    box((0.12, 0.15, 0.003), (0.01, -0.02, 0.029), PAPEL_R_RT, bevel=0.001, parent=r)
    box((0.212, 0.137, 0.01), (0, 0.028, 0.052), COURO_P_RT, bevel=0.004, parent=r, rot=(0.32, 0, 0))
    for i in range(3):
        box((0.07, 0.004, 0.001), (0.01, -0.052 - i * 0.012, 0.0312), COURO_P_RT, bevel=0.0, parent=r)
    for x in (-0.115, 0.118):
        sphere(0.012, (x, -0.07, 0.02), LOUCA2_RT, scale=(1, 1, 0.6), sub=2, parent=r)
    return r


def adega_parede():
    """Adega de parede: nichos em losango com as garrafas deitadas e uma prateleira de taças, 2,5 x 0,42 x 2,3 m. Frente para -Y."""
    _mats_restaurante()
    r = empty("adega_parede")
    L, P, A = 2.5, 0.42, 2.3
    box((L, 0.04, A), (0, P / 2 - 0.02, A / 2), FUNDO_AD_RT, bevel=0.0, parent=r)
    for x in (-L / 2 + 0.04, L / 2 - 0.04):
        box((0.08, P, A), (x, 0, A / 2), NOGUEIRA_RT, bevel=0.012, parent=r)
    for z in (0.04, 0.62, 1.86, A - 0.04):
        box((L, P, 0.07), (0, 0, z), NOGUEIRA_RT, bevel=0.012, parent=r)
    box((L + 0.12, P + 0.06, 0.07), (0, 0, A + 0.02), NOGUEIRA2_RT, bevel=0.02, parent=r)
    # embaixo, as portas almofadadas
    for i in range(4):
        x = -L / 2 + 0.08 + (i + 0.5) * (L - 0.16) / 4
        box(((L - 0.16) / 4 - 0.03, 0.03, 0.46), (x, -P / 2 + 0.03, 0.33), NOGUEIRA2_RT, bevel=0.012, parent=r)
        box(((L - 0.16) / 4 - 0.17, 0.02, 0.32), (x, -P / 2 + 0.012, 0.33), NOGUEIRA_RT, bevel=0.012, parent=r)
        sphere(0.018, (x + (0.2 if i % 2 == 0 else -0.2), -P / 2 - 0.002, 0.33), LATAO_R_RT, sub=2, parent=r)
    # no meio, a treliça: garrafas deitadas em fileiras desencontradas, o fundo delas ou o gargalo para a frente
    k = 0
    for j in range(5):
        n = 10 if j % 2 == 0 else 9
        for i in range(n):
            x = (i - (n - 1) / 2) * 0.232
            z = 0.765 + j * 0.232
            if (i * 7 + j * 5) % 11 == 0:
                continue
            g = GARRAFA_RT[(i * 3 + j) % 3]
            cyl(0.058, 0.2, (x, 0.05, z), g, rot=(PI / 2, 0, 0), bevel=0.012, verts=22, parent=r)
            cyl(0.056, 0.07, (x, -0.085, z), g, rot=(PI / 2, 0, 0), r2=0.02, bevel=0.0, verts=22, parent=r)
            cyl(0.021, 0.08, (x, -0.16, z), CAPSULA_RT[(i + j * 2) % 4], rot=(PI / 2, 0, 0), bevel=0.005, verts=16, parent=r)
            k += 1
    for j in range(6):
        z = 0.68 + j * 0.232 - 0.035
        if z < 1.84:
            box((L - 0.16, P - 0.12, 0.018), (0, 0.03, z), NOGUEIRA2_RT, bevel=0.004, parent=r)
    # em cima, as garrafas em pé
    for i in range(13):
        x = -1.08 + i * 0.18
        g = GARRAFA_RT[(i * 2 + 1) % 3]
        cyl(0.045, 0.2, (x, 0.02, 1.995), g, bevel=0.01, verts=20, parent=r)
        cyl(0.045, 0.05, (x, 0.02, 2.115), g, r2=0.016, bevel=0.0, verts=20, parent=r)
        cyl(0.017, 0.07, (x, 0.02, 2.17), CAPSULA_RT[i % 4], bevel=0.004, verts=14, parent=r)
        box((0.07, 0.006, 0.08), (x, -0.025, 1.99), PAPEL_R_RT, bevel=0.002, parent=r)
    return r


def arandela():
    """Arandela de latão com a cúpula acesa, 0,24 x 0,26 x 0,42 m. A parede fica em +Y."""
    _mats_restaurante()
    r = empty("arandela")
    cyl(0.06, 0.03, (0, 0.115, 0.12), LATAO_R_RT, rot=(PI / 2, 0, 0), bevel=0.01, verts=28, parent=r)
    tube([(0, 0.1, 0.12), (0, 0.02, 0.1), (0, -0.02, 0.14), (0, -0.02, 0.2)], 0.011, LATAO_R_RT, parent=r)
    cyl(0.03, 0.02, (0, -0.02, 0.2), LATAO_R_RT, bevel=0.005, verts=20, parent=r)
    cyl(0.12, 0.2, (0, -0.02, 0.31), CUPULA_RT, r2=0.075, bevel=0.0, verts=36, parent=r)
    for z, q in ((0.212, 0.121), (0.409, 0.076)):
        torus(q, 0.005, (0, -0.02, z), LATAO_R_RT, parent=r)
    return r


# ---------------- o cinema (2026-12-22) ----------------
def _mats_cinema():
    globals().update(
        VELUDO_CI=E.mat("veludo_cinema", "#8e1f2b", 0.8, sheen=0.45),
        VELUDO2_CI=E.mat("veludo_cinema_fundo", "#6c1520", 0.84, sheen=0.4),
        PLASTICO_CI=E.mat("plastico_cinema", "#1d1d24", 0.42, coat=0.3),
        METAL_CI=E.mat("metal_cinema", "#5d6068", 0.35, 0.7),
        PAPEL_V_CI=E.mat("papel_pipoca_vermelho", "#d8262e", 0.6),
        PAPEL_B_CI=E.mat("papel_pipoca_branco", "#f3efe6", 0.62),
        PIPOCA_CI=E.mat("pipoca", "#fbf0cf", 0.75),
        PIPOCA2_CI=E.mat("pipoca_manteiga", "#f2d27a", 0.7),
        COPO_CI=E.mat("copo_refri", "#e8342c", 0.45, coat=0.4),
        TAMPA_CI=E.mat("tampa_refri", "#f2f2f0", 0.35, coat=0.4),
        CANUDO_CI=E.mat("canudo_refri", "#f4c430", 0.4),
    )


def poltrona_cinema():
    """Poltrona de cinema de veludo, com os dois braços e o porta-copo no da direita, 0,66 x 0,74 x 1,06 m. Frente para -Y."""
    _mats_cinema()
    r = empty("poltrona_cinema")
    # o pé: a base escura que segura o assento
    box((0.5, 0.42, 0.06), (0, 0.04, 0.03), METAL_CI, bevel=0.01, parent=r)
    box((0.12, 0.3, 0.32), (0, 0.06, 0.2), METAL_CI, bevel=0.02, parent=r)
    # o assento, estofado e alto na frente
    box((0.54, 0.52, 0.14), (0, -0.05, 0.42), VELUDO_CI, bevel=0.06, seg=6, parent=r)
    box((0.5, 0.06, 0.16), (0, -0.3, 0.37), VELUDO2_CI, bevel=0.03, seg=4, parent=r)
    # o encosto, inclinado, com três gomos de estofado
    box((0.58, 0.16, 0.66), (0, 0.27, 0.78), PLASTICO_CI, bevel=0.05, seg=5, parent=r, rot=(-0.12, 0, 0))
    for i, x in enumerate((-0.17, 0, 0.17)):
        box((0.17, 0.1, 0.6), (x, 0.19, 0.79), VELUDO_CI, bevel=0.05, seg=6, parent=r, rot=(-0.12, 0, 0))
    box((0.54, 0.12, 0.16), (0, 0.25, 1.06), VELUDO2_CI, bevel=0.06, seg=6, parent=r, rot=(-0.12, 0, 0))
    # os braços: a lateral escura e o apoio de cima
    for sx in (-1, 1):
        box((0.06, 0.6, 0.5), (sx * 0.3, 0.0, 0.3), PLASTICO_CI, bevel=0.025, seg=3, parent=r)
        box((0.1, 0.62, 0.05), (sx * 0.3, -0.02, 0.6), PLASTICO_CI, bevel=0.022, seg=3, parent=r)
    # o porta-copo no braço da direita
    torus(0.045, 0.012, (0.3, -0.28, 0.63), METAL_CI, parent=r)
    cyl(0.043, 0.06, (0.3, -0.28, 0.6), PLASTICO_CI, bevel=0.0, verts=24, parent=r)
    return r


def balde_pipoca():
    """Balde de pipoca listrado de vermelho e branco, cheio além da boca, 0,23 x 0,23 x 0,3 m."""
    _mats_cinema()
    r = empty("balde_pipoca")
    N, h, r0, r1 = 16, 0.2, 0.075, 0.11
    for i in range(N):  # as listras: gomos alternados
        a0, a1 = 2 * PI * i / N, 2 * PI * (i + 1) / N
        v = [(r0 * math.cos(a0), r0 * math.sin(a0), 0), (r0 * math.cos(a1), r0 * math.sin(a1), 0), (r1 * math.cos(a1), r1 * math.sin(a1), h), (r1 * math.cos(a0), r1 * math.sin(a0), h)]
        me = E.bpy.data.meshes.new(f"gomo{i}"); me.from_pydata(v, [], [(0, 1, 2, 3)]); me.update()
        o = E.bpy.data.objects.new(f"gomo{i}", me); E.bpy.context.scene.collection.objects.link(o)
        me.materials.append(PAPEL_V_CI if i % 2 == 0 else PAPEL_B_CI)
        E.active(o); s = o.modifiers.new("s", "SOLIDIFY"); s.thickness = 0.004; E.bpy.ops.object.modifier_apply(modifier="s"); o.parent = r
    cyl(r0, 0.004, (0, 0, 0.002), PAPEL_B_CI, bevel=0.0, verts=32, parent=r)
    torus(r1, 0.006, (0, 0, h), PAPEL_B_CI, parent=r)
    # a pipoca: o monte acima da boca, cada uma num tom
    import random
    rr = random.Random(5)
    for k in range(70):
        a = rr.uniform(0, 2 * PI); q = math.sqrt(rr.uniform(0, 1)) * (r1 - 0.012)
        z = h - 0.01 + (1 - (q / r1) ** 2) * 0.075 + rr.uniform(-0.008, 0.012)
        sphere(rr.uniform(0.014, 0.021), (q * math.cos(a), q * math.sin(a), z), PIPOCA2_CI if k % 5 == 0 else PIPOCA_CI, scale=(1, rr.uniform(0.8, 1.1), rr.uniform(0.75, 1.0)), sub=1, parent=r)
    return r


def copo_refri():
    """Copo de refrigerante com tampa e canudo, 0,1 x 0,1 x 0,3 m."""
    _mats_cinema()
    r = empty("copo_refri")
    cyl(0.032, 0.2, (0, 0, 0.1), COPO_CI, r2=0.045, bevel=0.004, verts=28, parent=r)
    torus(0.046, 0.006, (0, 0, 0.2), TAMPA_CI, parent=r)
    cyl(0.046, 0.016, (0, 0, 0.207), TAMPA_CI, r2=0.03, bevel=0.003, verts=28, parent=r)
    tube([(0.008, 0, 0.19), (0.01, 0, 0.27), (0.03, 0, 0.3)], 0.005, CANUDO_CI, parent=r)
    return r


# ---------------- a festa de casamento (2026-12-22) ----------------
def _mats_festa():
    globals().update(
        GLACE_FE=E.mat("glace_bolo", "#efe6d8", 0.55, coat=0.25),
        GLACE2_FE=E.mat("glace_bolo_rosa", "#e3a9a4", 0.55, coat=0.25),
        MASSA_FE=E.mat("massa_bolo", "#c98d4e", 0.85),
        RECHEIO_FE=E.mat("recheio_bolo", "#b5394a", 0.5, coat=0.4),
        OURO_FE=E.mat("ouro_festa", "#c79a4b", 0.3, 0.75),
        LOUCA_F_FE=E.mat("louca_festa", "#e8e2d8", 0.25, coat=0.6),
        FL1_FE=E.mat("flor_branca", "#ece2d6", 0.7, sheen=0.3),
        FL2_FE=E.mat("flor_rosa", "#d98891", 0.7, sheen=0.3),
        FL3_FE=E.mat("flor_vinho", "#9a3350", 0.7, sheen=0.3),
        FOLHA_F_FE=E.mat("folha_festa", "#4c7350", 0.75),
        PANO_F_FE=E.mat("almofada_festa", "#e6dccb", 0.85, sheen=0.3),
        CETIM_FE=E.mat("cetim_gravata", "#17181f", 0.35, sheen=0.5, coat=0.3),
        ROBO_A_FE=E.mat("agente_azul", "#6f9be8", 0.5, coat=0.3),
        ROBO_B_FE=E.mat("agente_verde", "#74c79a", 0.5, coat=0.3),
        OLHO_F_FE=E.mat("agente_olho", "#14161f", 0.3, coat=0.5),
        VEU_FE=E.mat("veu_noiva", "#f5f1ea", 0.6, alpha=0.6),
        CRISTAL_FE=E.mat("lampada_festa", "#ffe9c4", 0.4, emit="#ffd08a", emit_k=3.0),
    )


def _flor_festa(p, q, m, pai, rr):
    """uma flor redonda: o miolo e as pétalas em volta"""
    x, y, z = p
    sphere(q * 0.62, p, m, sub=2, parent=pai)
    for k in range(5):
        a = 2 * PI * k / 5 + rr.uniform(0, 1)
        sphere(q * 0.55, (x + q * 0.5 * math.cos(a), y - q * 0.18, z + q * 0.5 * math.sin(a)), m, scale=(1, 0.6, 1), sub=1, parent=pai)


def bolo_casamento():
    """Bolo de quatro andares com flores e dois agentes no topo, 0,72 x 0,72 x 1,25 m."""
    _mats_festa(); rr = random.Random(3)
    r = empty("bolo_casamento")
    cyl(0.36, 0.03, (0, 0, 0.015), OURO_FE, bevel=0.01, verts=56, parent=r)
    z = 0.03
    for i, (q, h) in enumerate(((0.32, 0.25), (0.245, 0.23), (0.175, 0.21), (0.11, 0.17))):
        cyl(q, h, (0, 0, z + h / 2), GLACE_FE if i % 2 == 0 else GLACE2_FE, bevel=0.022, verts=56, parent=r)
        n = int(q * 74)
        for k in range(n):  # as pérolas de glacê na base de cada andar
            a = 2 * PI * k / n
            sphere(0.017, (q * 1.01 * math.cos(a), q * 1.01 * math.sin(a), z + 0.012), GLACE_FE if i % 2 else LOUCA_F_FE, sub=1, parent=r)
        z += h
        if i < 3:
            for k in range(4):  # o ramo de flores que desce pela frente
                a = -PI / 2 + (0.75 - i * 0.7) + k * 0.2
                _flor_festa((q * 0.95 * math.cos(a), q * 0.95 * math.sin(a), z + 0.01 - k * 0.035), 0.05 - k * 0.004, (FL2_FE, FL1_FE, FL3_FE)[(k + i) % 3], r, rr)
    for s, m in ((-1, ROBO_A_FE), (1, ROBO_B_FE)):  # os noivos: dois agentes
        x = s * 0.052
        box((0.085, 0.07, 0.085), (x, 0, z + 0.065), m, bevel=0.018, seg=3, parent=r)
        for d in (-0.018, 0.018):
            box((0.011, 0.01, 0.024), (x + d, -0.036, z + 0.07), OLHO_F_FE, bevel=0.003, parent=r)
            cyl(0.008, 0.025, (x + d, 0, z + 0.012), m, verts=10, parent=r)
        if s < 0:
            cyl(0.03, 0.045, (x, 0, z + 0.13), OLHO_F_FE, bevel=0.004, verts=20, parent=r); cyl(0.045, 0.008, (x, 0, z + 0.11), OLHO_F_FE, verts=20, parent=r)
        else:
            cyl(0.062, 0.12, (x, 0.02, z + 0.07), VEU_FE, r2=0.03, verts=20, parent=r)
            for k in range(3): sphere(0.013, (x - 0.02 + k * 0.02, -0.01, z + 0.115), FL1_FE, sub=1, parent=r)
    return r


def arco_flores():
    """Arco redondo de flores, 2,9 x 0,45 x 2,75 m. Frente para -Y."""
    _mats_festa(); rr = random.Random(8)
    r = empty("arco_flores")
    R0, cz = 1.28, 1.38
    pts = [(R0 * math.cos(a), 0.05, cz + R0 * math.sin(a)) for a in [PI * (-0.33 + 1.66 * k / 30) for k in range(31)]]
    tube(pts, 0.03, OURO_FE, parent=r)
    for s in (-1, 1): box((0.42, 0.42, 0.05), (s * 0.66, 0.05, 0.025), OURO_FE, bevel=0.012, parent=r); cyl(0.028, 0.3, (s * 0.66, 0.05, 0.16), OURO_FE, verts=16, parent=r)
    for k in range(120):
        u = k / 119
        a = PI * (-0.3 + 1.6 * u); cheio = 0.5 + 0.5 * abs(math.cos(a * 1.0 + 0.5))
        q = R0 + rr.uniform(-0.16, 0.16) * cheio
        p = (q * math.cos(a), rr.uniform(-0.13, 0.08), cz + q * math.sin(a))
        if k % 3 == 0: sphere(rr.uniform(0.07, 0.11), p, FOLHA_F_FE, scale=(1, 0.6, 0.75), sub=2, parent=r)
        else: _flor_festa(p, rr.uniform(0.075, 0.125) * (0.75 + 0.35 * cheio), (FL1_FE, FL2_FE, FL1_FE, FL3_FE)[k % 4], r, rr)
    return r


def cadeira_festa():
    """Cadeira dourada de festa, com almofada clara, 0,44 x 0,46 x 0,98 m. Frente para -Y."""
    _mats_festa()
    r = empty("cadeira_festa")
    for sx in (-1, 1):
        cyl(0.017, 0.46, (sx * 0.18, -0.18, 0.23), OURO_FE, verts=14, parent=r); cyl(0.017, 0.98, (sx * 0.18, 0.19, 0.49), OURO_FE, verts=14, parent=r)
        cyl(0.011, 0.36, (sx * 0.18, 0, 0.17), OURO_FE, rot=(PI / 2, 0, 0), verts=10, parent=r)
    box((0.42, 0.42, 0.035), (0, 0, 0.46), OURO_FE, bevel=0.012, parent=r)
    box((0.39, 0.39, 0.06), (0, 0, 0.505), PANO_F_FE, bevel=0.028, seg=4, parent=r)
    for z in (0.62, 0.93): cyl(0.014, 0.36, (0, 0.19, z), OURO_FE, rot=(0, PI / 2, 0), verts=12, parent=r)
    for k in range(4): cyl(0.009, 0.31, (-0.108 + k * 0.072, 0.19, 0.775), OURO_FE, verts=10, parent=r)
    return r


def centro_flores():
    """Arranjo alto de mesa: taça dourada e a bola de flores, 0,46 x 0,46 x 0,72 m."""
    _mats_festa(); rr = random.Random(12)
    r = empty("centro_flores")
    cyl(0.09, 0.015, (0, 0, 0.008), OURO_FE, bevel=0.005, verts=28, parent=r); cyl(0.014, 0.42, (0, 0, 0.22), OURO_FE, verts=14, parent=r)
    for k in range(34):
        v = 1 - 2 * (k + 0.5) / 34; a = k * 2.4; q = math.sqrt(1 - v * v); p = (0.17 * q * math.cos(a), 0.17 * q * math.sin(a), 0.54 + 0.15 * v)
        if k % 4 == 0: sphere(0.06, p, FOLHA_F_FE, scale=(1, 1, 0.7), sub=1, parent=r)
        else: sphere(0.062, p, (FL1_FE, FL2_FE, FL3_FE)[k % 3], sub=2, parent=r)
    return r


def lustre_festa():
    """Lustre dourado de dois anéis com lâmpadas acesas, 1,1 x 1,1 x 0,95 m."""
    _mats_festa()
    r = empty("lustre_festa")
    cyl(0.012, 0.42, (0, 0, 0.74), OURO_FE, verts=10, parent=r); sphere(0.06, (0, 0, 0.53), OURO_FE, sub=3, parent=r)
    for q, z, n in ((0.52, 0.22, 12), (0.3, 0.42, 8)):
        torus(q, 0.018, (0, 0, z), OURO_FE, parent=r)
        for k in range(n):
            a = 2 * PI * k / n
            cyl(0.014, 0.05, (q * math.cos(a), q * math.sin(a), z + 0.035), OURO_FE, verts=10, parent=r); sphere(0.036, (q * math.cos(a), q * math.sin(a), z + 0.09), CRISTAL_FE, scale=(1, 1, 1.3), sub=2, parent=r)
            if k % (n // 4) == 0: tube([(0, 0, 0.53), (q * 0.6 * math.cos(a), q * 0.6 * math.sin(a), z + 0.02), (q * math.cos(a), q * math.sin(a), z)], 0.01, OURO_FE, parent=r)
    return r


def gravata_borboleta():
    """Gravata-borboleta de cetim, 0,4 x 0,09 x 0,2 m. Frente para -Y, o nó no centro."""
    _mats_festa()
    r = empty("gravata_borboleta")
    for s in (-1, 1):
        v = [(0, -0.03, -0.03), (0, -0.03, 0.03), (s * 0.19, -0.04, 0.1), (s * 0.2, -0.04, -0.1), (0, 0.03, -0.03), (0, 0.03, 0.03), (s * 0.19, 0.03, 0.1), (s * 0.2, 0.03, -0.1)]
        me = E.bpy.data.meshes.new("asa"); me.from_pydata(v, [], [(0, 1, 2, 3), (4, 7, 6, 5), (0, 4, 5, 1), (1, 5, 6, 2), (2, 6, 7, 3), (3, 7, 4, 0)]); me.update()
        o = E.bpy.data.objects.new("asa", me); E.bpy.context.scene.collection.objects.link(o); me.materials.append(CETIM_FE); E.active(o)
        E.bpy.ops.object.mode_set(mode="EDIT"); E.bpy.ops.mesh.select_all(action="SELECT"); E.bpy.ops.mesh.normals_make_consistent(inside=False); E.bpy.ops.object.mode_set(mode="OBJECT")
        b = o.modifiers.new("b", "BEVEL"); b.width = 0.018; b.segments = 4; E.bpy.ops.object.modifier_apply(modifier="b"); E.bpy.ops.object.shade_smooth_by_angle(angle=0.9); o.parent = r
    box((0.07, 0.1, 0.085), (0, -0.005, 0), CETIM_FE, bevel=0.022, seg=4, parent=r)
    return r


def prato_bolo():
    """Pratinho com uma fatia de bolo, 0,24 x 0,24 x 0,15 m."""
    _mats_festa()
    r = empty("prato_bolo")
    cyl(0.075, 0.012, (0, 0, 0.006), LOUCA_F_FE, r2=0.12, verts=40, parent=r)
    def fatia(z0, z1, m, q=0.15, nome="fatia"):
        a = 0.36; b = [(0, 0.085), (-q * math.sin(a), 0.085 - q * math.cos(a)), (0, 0.085 - q * 1.04), (q * math.sin(a), 0.085 - q * math.cos(a))]
        v = [(x, y, z) for z in (z0, z1) for x, y in b]
        me = E.bpy.data.meshes.new(nome); me.from_pydata(v, [], [(3, 2, 1, 0), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)]); me.update()
        o = E.bpy.data.objects.new(nome, me); E.bpy.context.scene.collection.objects.link(o); me.materials.append(m); o.parent = r
    fatia(0.012, 0.048, MASSA_FE); fatia(0.048, 0.06, RECHEIO_FE); fatia(0.06, 0.096, MASSA_FE); fatia(0.096, 0.112, GLACE_FE, 0.155)
    sphere(0.02, (0, -0.02, 0.125), RECHEIO_FE, sub=2, parent=r)
    return r


# ---------------- os agentes, o chip e a caixa de presente (2026-12-22) ----------------
def _mats_agente():
    globals().update(
        AG_AG=E.mat("cor_agente", "#6f9be8", 0.42, coat=0.45),
        AG2_AG=E.mat("cor_agente_escura", "#3b4152", 0.5, coat=0.3),
        TELA_A_AG=E.mat("tinta_tela_agente", "#10131d", 0.25, coat=0.6),
        FERRO_AG=E.mat("ferro_agente", "#a9b0ba", 0.3, 0.75),
        ANT_AG=E.mat("ponta_antena", "#ffd27a", 0.4, emit="#ffc25a", emit_k=2.0),
        CHIP_C_AG=E.mat("corpo_chip", "#1f2a3c", 0.5, coat=0.35),
        CHIP_T_AG=E.mat("tampa_chip", "#7c8698", 0.32, 0.7),
        PINO_AG=E.mat("pino_chip", "#d0a24c", 0.3, 0.8),
        LUZ_C_AG=E.mat("luz_chip", "#ff5548", 0.3, emit="#ff2c22", emit_k=2.4),
        CABO_M_AG=E.mat("cabo_martelo", "#b9793f", 0.7),
        PRETO_A_AG=E.mat("cetim_preto_agente", "#1b1c24", 0.45, sheen=0.4),
        FAIXA_A_AG=E.mat("tinta_faixa_cartola", "#a82f48", 0.5),
        VEU_A_AG=E.mat("veu_agente", "#f3eee6", 0.7, alpha=0.62),
        BRANCO_A_AG=E.mat("flor_branca_agente", "#ece4d8", 0.6),
        ROSA_A_AG=E.mat("laco_rosa_agente", "#f0638f", 0.45, coat=0.3),
        PAPEL_A_AG=E.mat("papel_convite", "#eadfcd", 0.75),
        PAPEL_A2_AG=E.mat("tinta_aba_convite", "#c9b592", 0.75),
        LACRE_AG=E.mat("lacre_convite", "#d8344f", 0.4, coat=0.5),
        MAD_A_AG=E.mat("madeira_ampulheta", "#8a5230", 0.55, coat=0.3),
        VID_A_AG=E.mat("vidro_ampulheta", "#cfe4ee", 0.06, alpha=0.2, coat=0.9),
        AREIA_AG=E.mat("areia_ampulheta", "#f0bf5a", 0.85),
        PELE_M_AG=E.mat("pele_mao", "#e0a983", 0.65, sheen=0.35),
        PELE_U_AG=E.mat("unha_mao", "#efc7ae", 0.4, coat=0.4),
        JEANS_AG=E.mat("manga_mao", "#3f5f9c", 0.85, sheen=0.3),
        PUNHO_AG=E.mat("punho_mao", "#e4ddd0", 0.8),
        AMAR_AG=E.mat("lapis_amarelo", "#f2b632", 0.5, coat=0.35),
        PONTA_AG=E.mat("lapis_madeira", "#e3bd8c", 0.75),
    )


def agente():
    """O agente: um robozinho de rosto de tela, 0,86 x 0,5 x 0,98 m. Frente para -Y. O rosto se desenha em agente_rosto_tela."""
    _mats_agente()
    r = empty("agente")
    for s, n in ((-1, "D"), (1, "E")):
        p = pivot(f"agente_perna{n}", (s * 0.15, 0, 0.2), r)
        adopt(cyl(0.05, 0.15, (s * 0.15, 0, 0.13), AG2_AG, bevel=0.0, verts=20), p); adopt(box((0.17, 0.23, 0.08), (s * 0.15, -0.025, 0.04), AG_AG, bevel=0.03, seg=4), p)
    c = pivot("agente_corpo", (0, 0, 0.2), r)
    adopt(box((0.64, 0.46, 0.56), (0, 0, 0.47), AG_AG, bevel=0.13, seg=7), c)
    adopt(box((0.5, 0.03, 0.36), (0, -0.224, 0.5), TELA_A_AG, bevel=0.014, seg=3), c)
    f = box((0.46, 0.004, 0.32), (0, -0.2435, 0.5), TELA_A_AG, bevel=0.0); f.name = "agente_rosto_tela"; adopt(f, c)
    adopt(cyl(0.013, 0.12, (0, 0, 0.8), FERRO_AG, bevel=0.0, verts=14), c); adopt(sphere(0.038, (0, 0, 0.88), ANT_AG, sub=3), c)
    for s, n in ((-1, "D"), (1, "E")):
        b = pivot(f"agente_braco{n}", (s * 0.33, 0, 0.47), c)
        adopt(sphere(0.055, (s * 0.345, 0, 0.47), AG2_AG, sub=3), b); adopt(box((0.1, 0.13, 0.24), (s * 0.385, 0, 0.36), AG_AG, bevel=0.045, seg=5), b)
    return r


def chip_gigante():
    """O chip: corpo escuro com pinos nos quatro lados e a luz de aviso na frente, 6,0 x 6,0 x 0,42 m (o topo fica a 0,42)."""
    _mats_agente()
    r = empty("chip_gigante")
    box((5.3, 5.3, 0.36), (0, 0, 0.24), CHIP_C_AG, bevel=0.07, seg=4, parent=r)
    for i in range(9):
        t = -2.2 + i * 0.55
        for (x, y, a) in ((t, 2.78, 0), (t, -2.78, 0), (2.78, t, 1), (-2.78, t, 1)):
            q = (0.24, 0.36, 0.08) if not a else (0.36, 0.24, 0.08); k = 1 if (y if not a else x) > 0 else -1
            box(q, (x, y, 0.2), PINO_AG, bevel=0.02, parent=r)
            box((0.24, 0.1, 0.2) if not a else (0.1, 0.24, 0.2), (x + (0.16 * k if a else 0), y + (0 if a else 0.16 * k), 0.11), PINO_AG, bevel=0.02, parent=r)
    cyl(0.36, 0.1, (0, -1.75, 0.44), CHIP_T_AG, bevel=0.03, verts=48, parent=r)
    p = pivot("chip_luz", (0, -1.75, 0.48), r); adopt(sphere(0.25, (0, -1.75, 0.47), LUZ_C_AG, scale=(1, 1, 0.8), sub=4), p)
    return r


def martelo():
    """Martelo de agente, 0,24 x 0,1 x 0,44 m. A mão pega embaixo (origem na ponta do cabo)."""
    _mats_agente(); r = empty("martelo")
    cyl(0.019, 0.38, (0, 0, 0.19), CABO_M_AG, bevel=0.004, verts=18, parent=r); box((0.2, 0.09, 0.09), (0, 0, 0.385), FERRO_AG, bevel=0.02, seg=3, parent=r); box((0.06, 0.1, 0.1), (0, 0, 0.385), AG2_AG, bevel=0.012, parent=r)
    return r


def lapis_agente():
    """Lápis grande, 0,07 x 0,07 x 0,5 m, com a ponta para baixo."""
    _mats_agente(); r = empty("lapis_agente")
    cyl(0.032, 0.34, (0, 0, 0.27), AMAR_AG, bevel=0.0, verts=6, parent=r); cyl(0.004, 0.1, (0, 0, 0.05), PONTA_AG, r2=0.032, bevel=0.0, verts=18, parent=r); cyl(0.033, 0.04, (0, 0, 0.455), FERRO_AG, bevel=0.0, verts=18, parent=r); cyl(0.031, 0.05, (0, 0, 0.495), ROSA_A_AG, bevel=0.01, verts=18, parent=r)
    return r


def cartola_agente():
    """Cartola, 0,44 x 0,44 x 0,3 m."""
    _mats_agente(); r = empty("cartola_agente")
    cyl(0.22, 0.03, (0, 0, 0.015), PRETO_A_AG, bevel=0.012, verts=44, parent=r); cyl(0.135, 0.26, (0, 0, 0.155), PRETO_A_AG, r2=0.15, bevel=0.0, verts=44, parent=r); cyl(0.142, 0.055, (0, 0, 0.06), FAIXA_A_AG, bevel=0.0, verts=44, parent=r); cyl(0.15, 0.012, (0, 0, 0.288), PRETO_A_AG, bevel=0.004, verts=44, parent=r)
    return r


def veu_agente():
    """Véu com a tiara de flores, 0,62 x 0,4 x 0,66 m. A tiara fica no alto (z 0,56); a frente é -Y."""
    _mats_agente(); r = empty("veu_agente")
    N, v, f = 26, [], []
    for j in range(7):
        u = j / 6
        for i in range(N):
            a = PI * (0.06 + 0.88 * i / (N - 1)); q = 0.2 + 0.17 * u + 0.014 * math.sin(i * 1.9) * u
            v.append((q * 0.95 * math.cos(a), 0.08 + q * 0.7 * math.sin(a), 0.6 - 0.62 * u - 0.03 * u * u))
    for j in range(6):
        for i in range(N - 1): f.append((j * N + i, j * N + i + 1, (j + 1) * N + i + 1, (j + 1) * N + i))
    me = E.bpy.data.meshes.new("veu"); me.from_pydata(v, [], f); me.update(); o = E.bpy.data.objects.new("veu", me); E.bpy.context.scene.collection.objects.link(o); me.materials.append(VEU_A_AG); E.active(o)
    s = o.modifiers.new("s", "SOLIDIFY"); s.thickness = 0.006; E.bpy.ops.object.modifier_apply(modifier="s"); E.bpy.ops.object.shade_smooth(); o.parent = r
    for k in range(9):
        a = PI * (1.0 + (k - 4) * 0.0) ; x = -0.2 + k * 0.05; y = -0.02 - 0.05 * math.cos(x * 7)
        sphere(0.042 if k % 2 == 0 else 0.034, (x, y, 0.6 + 0.02 * math.cos(x * 7)), (BRANCO_A_AG, ROSA_A_AG)[k % 2], sub=2, parent=r)
    return r


def laco_agente():
    """Laço rosa, 0,34 x 0,1 x 0,2 m."""
    _mats_agente(); r = empty("laco_agente")
    for s in (-1, 1): sphere(0.085, (s * 0.09, 0, 0.1), ROSA_A_AG, scale=(1.05, 0.5, 0.9), sub=4, parent=r)
    sphere(0.042, (0, -0.015, 0.1), ROSA_A_AG, sub=3, parent=r)
    return r


def envelope_convite():
    """O convite: envelope com lacre de coração, 1,1 x 0,08 x 0,76 m, em pé. Frente para -Y."""
    _mats_agente(); r = empty("envelope_convite")
    box((1.1, 0.06, 0.76), (0, 0, 0.38), PAPEL_A_AG, bevel=0.016, seg=3, parent=r)
    v = [(-0.54, -0.034, 0.745), (0.54, -0.034, 0.745), (0, -0.05, 0.3)]
    me = E.bpy.data.meshes.new("aba"); me.from_pydata(v, [], [(0, 2, 1)]); me.update(); o = E.bpy.data.objects.new("aba", me); E.bpy.context.scene.collection.objects.link(o); me.materials.append(PAPEL_A2_AG); E.active(o); m = o.modifiers.new("s", "SOLIDIFY"); m.thickness = 0.014; m.offset = 0; E.bpy.ops.object.modifier_apply(modifier="s"); o.parent = r
    pts = []
    for i in range(48):
        t = 2 * PI * i / 48; pts.append((0.0086 * 16 * math.sin(t) ** 3, 0.0086 * (13 * math.cos(t) - 5 * math.cos(2 * t) - 2 * math.cos(3 * t) - math.cos(4 * t))))
    v = [(x, y, 0.33 + z) for y in (-0.03, -0.145) for x, z in pts]; n = len(pts)
    f = [tuple(range(n)), tuple(range(2 * n - 1, n - 1, -1))] + [(i, n + i, n + (i + 1) % n, (i + 1) % n) for i in range(n)]
    me = E.bpy.data.meshes.new("coracao"); me.from_pydata(v, [], f); me.update(); o = E.bpy.data.objects.new("coracao", me); E.bpy.context.scene.collection.objects.link(o); me.materials.append(LACRE_AG); E.active(o)
    E.bpy.ops.object.mode_set(mode="EDIT"); E.bpy.ops.mesh.select_all(action="SELECT"); E.bpy.ops.mesh.normals_make_consistent(inside=False); E.bpy.ops.object.mode_set(mode="OBJECT")
    b = o.modifiers.new("b", "BEVEL"); b.width = 0.012; b.segments = 3; E.bpy.ops.object.modifier_apply(modifier="b"); E.bpy.ops.object.shade_smooth_by_angle(angle=0.8); o.parent = r
    return r


def ampulheta():
    """Ampulheta de madeira, 0,62 x 0,62 x 1,2 m. A areia de cima (ampulheta_cima) e a de baixo (ampulheta_baixo) mudam pela escala."""
    _mats_agente(); r = empty("ampulheta")
    for z in (0.045, 1.155): cyl(0.31, 0.09, (0, 0, z), MAD_A_AG, bevel=0.025, verts=48, parent=r)
    for k in range(3):
        a = 2 * PI * k / 3 + PI / 2; cyl(0.024, 1.04, (0.25 * math.cos(a), 0.25 * math.sin(a), 0.6), MAD_A_AG, bevel=0.0, verts=16, parent=r)
    perfil = [(0.026 + 0.19 * math.sin(min(1.0, abs(k / 28 * 2 - 1) * 1.12) * PI / 2) ** 1.25 - (0.02 if k in (0, 28) else 0), 0.09 + 1.02 * k / 28) for k in range(29)]; N = 40
    v = [(q * math.cos(2 * PI * i / N), q * math.sin(2 * PI * i / N), z) for q, z in perfil for i in range(N)]; f = [(j * N + i, j * N + (i + 1) % N, (j + 1) * N + (i + 1) % N, (j + 1) * N + i) for j in range(len(perfil) - 1) for i in range(N)]
    me = E.bpy.data.meshes.new("vidro"); me.from_pydata(v, [], f); me.update(); o = E.bpy.data.objects.new("vidro", me); E.bpy.context.scene.collection.objects.link(o); me.materials.append(VID_A_AG); E.active(o); E.bpy.ops.object.shade_smooth(); o.parent = r
    c = pivot("ampulheta_cima", (0, 0, 0.61), r); adopt(cyl(0.022, 0.36, (0, 0, 0.79), AREIA_AG, r2=0.195, bevel=0.0, verts=36), c)
    b = pivot("ampulheta_baixo", (0, 0, 0.095), r); adopt(cyl(0.19, 0.2, (0, 0, 0.195), AREIA_AG, r2=0.06, bevel=0.0, verts=36), b)
    p = pivot("ampulheta_fio", (0, 0, 0.6), r); adopt(cyl(0.008, 0.42, (0, 0, 0.39), AREIA_AG, bevel=0.0, verts=10), p)
    return r


def caixa_presente():
    """Caixa de presente oca, 0,96 x 0,8 x 0,86 m: paredes de 4 cm, fundo e o lado de dentro escuro. A tampa (presente_tampa) tem o
    pivô na borda de trás, no alto: rotação x negativa abre para trás. O ponto presente_dentro marca o fundo."""
    _mats_agente(); r = empty("caixa_presente")
    ROXO = E.mat("papel_presente", "#8a6fd0", 0.5, coat=0.3); ROXO2 = E.mat("papel_presente_tampa", "#9d84e0", 0.5, coat=0.3); FITA = E.mat("tinta_fita_presente", "#f2d27a", 0.45); DENTRO = E.mat("tinta_dentro_presente", "#3b2c66", 0.9)
    L, Pr, A, e = 0.86, 0.7, 0.66, 0.04
    fora = box((L, Pr, A), (0, 0, A / 2), ROXO, bevel=0.03, seg=3, parent=r)
    furo = box((L - 2 * e, Pr - 2 * e, A), (0, 0, A / 2 + e), DENTRO, bevel=0.0)
    m = fora.modifiers.new("oca", "BOOLEAN"); m.operation = "DIFFERENCE"; m.object = furo; m.solver = "EXACT"; E.active(fora); E.bpy.ops.object.modifier_apply(modifier="oca"); E.bpy.data.objects.remove(furo)
    # o forro escuro: as quatro paredes de dentro e o fundo, a 2 mm da parede
    x, y, z0, z1 = L / 2 - e - 0.002, Pr / 2 - e - 0.002, e + 0.002, A - 0.012
    v = [(-x, -y, z0), (x, -y, z0), (x, y, z0), (-x, y, z0), (-x, -y, z1), (x, -y, z1), (x, y, z1), (-x, y, z1)]
    me = E.bpy.data.meshes.new("forro"); me.from_pydata(v, [], [(0, 1, 2, 3), (0, 4, 5, 1), (1, 5, 6, 2), (2, 6, 7, 3), (3, 7, 4, 0)]); me.update()
    o = E.bpy.data.objects.new("forro", me); E.bpy.context.scene.collection.objects.link(o); me.materials.append(DENTRO); o.parent = r
    for s in (-1, 1): box((0.13, 0.006, A - 0.01), (0, s * (Pr / 2 + 0.001), A / 2), FITA, bevel=0.0, parent=r)
    pivot("presente_dentro", (0, 0, e), r)
    t = pivot("presente_tampa", (0, Pr / 2 + 0.03, A), r)
    adopt(box((L + 0.08, Pr + 0.08, 0.15), (0, 0, A + 0.055), ROXO2, bevel=0.035, seg=4), t); adopt(box((0.13, Pr + 0.084, 0.13), (0, 0, A + 0.069), FITA, bevel=0.0), t); adopt(box((L, Pr, 0.004), (0, 0, A - 0.0205), DENTRO, bevel=0.0), t)
    for s in (-1, 1): adopt(sphere(0.125, (s * 0.122, 0, A + 0.2), ROSA_A_AG, scale=(1.05, 0.5, 0.75), sub=4), t)
    adopt(sphere(0.075, (0, 0, A + 0.18), ROSA_A_AG, sub=3), t)
    return r


def mao_funcionario():
    """A mão aberta do funcionário, palma para cima, com a manga; vem da direita (+X). 3,6 x 1,5 x 0,7 m. Pontas dos dedos em -X."""
    _mats_agente(); r = empty("mao_funcionario")
    box((1.0, 1.12, 0.3), (0.0, 0, 0.2), PELE_M_AG, bevel=0.13, seg=7, parent=r)
    for i, (y, L) in enumerate(((-0.42, 0.74), (-0.14, 0.88), (0.14, 0.84), (0.42, 0.64))):
        q = 0.225
        box((L * 0.62, q, 0.22), (-0.45 - L * 0.24, y, 0.215), PELE_M_AG, bevel=0.095, seg=6, parent=r, rot=(0, 0.1, 0))
        box((L * 0.56, q * 0.95, 0.2), (-0.45 - L * 0.72, y, 0.275), PELE_M_AG, bevel=0.092, seg=6, parent=r, rot=(0, 0.3, 0))
    box((0.6, 0.26, 0.25), (-0.12, -0.66, 0.27), PELE_M_AG, bevel=0.11, seg=6, parent=r, rot=(0, 0.12, 0.62)); box((0.42, 0.24, 0.23), (-0.46, -0.85, 0.33), PELE_M_AG, bevel=0.1, seg=6, parent=r, rot=(0, 0.25, 0.3))
    box((0.5, 0.78, 0.36), (0.6, 0.02, 0.2), PELE_M_AG, bevel=0.15, seg=6, parent=r)
    box((0.34, 1.02, 0.58), (0.92, 0.02, 0.22), PUNHO_AG, bevel=0.11, seg=5, parent=r); box((1.7, 1.14, 0.7), (1.86, 0.02, 0.24), JEANS_AG, bevel=0.16, seg=6, parent=r)
    return r


# ---------------- a sala de Natal (2026-12-22) ----------------
def _mats_natal():
    globals().update(
        PINHO_NA=E.mat("pinho_a", "#2f6b49", 0.85, sheen=0.2), PINHO2_NA=E.mat("pinho_b", "#3b7f57", 0.85, sheen=0.2),
        TRONCO_N_NA=E.mat("tronco_natal", "#6b4630", 0.9),
        BOLA1_NA=E.mat("bola_vermelha", "#c2362f", 0.25, coat=0.7), BOLA2_NA=E.mat("bola_dourada", "#d8a84a", 0.28, 0.55), BOLA3_NA=E.mat("bola_creme", "#e6dccb", 0.35, coat=0.5),
        ESTRELA_NA=E.mat("estrela_natal", "#ffe2a0", 0.4, emit="#ffc65a", emit_k=2.6),
        LUZN_NA=E.mat("luzinha_natal", "#fff0cc", 0.4, emit="#ffd48a", emit_k=3.2),
        SOFA_NA=E.mat("sofa_natal", "#8a4a3c", 0.9, sheen=0.4), ALMOF_NA=E.mat("almofada_natal", "#e0d3bd", 0.9, sheen=0.3), ALMOF2_NA=E.mat("almofada_verde", "#3f6f55", 0.9, sheen=0.3),
        PE_N_NA=E.mat("pe_natal", "#4a3022", 0.7),
        PR1_NA=E.mat("papel_vermelho", "#b23a34", 0.55, coat=0.2), PR2_NA=E.mat("papel_verde", "#2f6a4d", 0.55, coat=0.2), PR3_NA=E.mat("papel_creme", "#e2d6c0", 0.6),
        FITA_N_NA=E.mat("fita_natal", "#d8a84a", 0.35, 0.4), FITA_V_NA=E.mat("fita_vermelha", "#b8322c", 0.4, coat=0.3),
        TAMPO_NA=E.mat("tampo_natal", "#7a4e33", 0.55, coat=0.3), MEIA_B_NA=E.mat("meia_branca", "#ece4d6", 0.95, sheen=0.4),
    )


def arvore_natal():
    """Árvore de Natal com bolas, luzinhas e estrela, 1,7 x 1,7 x 2,75 m."""
    _mats_natal(); rr = random.Random(5)
    r = empty("arvore_natal")
    cyl(0.24, 0.26, (0, 0, 0.13), PR1_NA, r2=0.3, bevel=0.02, verts=36, parent=r); cyl(0.07, 0.4, (0, 0, 0.4), TRONCO_N_NA, verts=18, parent=r)
    andares = [(0.84, 0.46), (0.72, 0.86), (0.6, 1.24), (0.47, 1.6), (0.34, 1.93), (0.21, 2.22)]
    for i, (q, z) in enumerate(andares):
        n = 15 - i * 2  # galhos em gomos, para a borda não ser um cone liso
        for k in range(n):
            a = 2 * PI * k / n + i * 0.3
            sphere(0.5, (q * 0.56 * math.cos(a), q * 0.56 * math.sin(a), z + 0.02), PINHO_NA if (k + i) % 2 else PINHO2_NA, scale=(q * 0.92, q * 0.92, 0.27), sub=2, parent=r)
        cyl(q * 0.82, 0.46, (0, 0, z + 0.2), PINHO_NA, r2=q * 0.3, verts=30, parent=r)
        m = max(4, 9 - i)
        for k in range(m):
            a = 2 * PI * (k + 0.5 * (i % 2)) / m + 0.2
            sphere(0.066 - i * 0.004, (q * 1.0 * math.cos(a), q * 1.0 * math.sin(a), z - 0.05), (BOLA1_NA, BOLA2_NA, BOLA3_NA)[(k + i) % 3], sub=3, parent=r)
        for k in range(m + 3):
            a = 2 * PI * k / (m + 3) + i * 0.7
            sphere(0.024, (q * 0.9 * math.cos(a), q * 0.9 * math.sin(a), z + 0.13), LUZN_NA, sub=2, parent=r)
    v = []
    for k in range(10):
        a = PI / 2 + PI * k / 5; q = 0.19 if k % 2 == 0 else 0.08; v.append((q * math.cos(a), q * math.sin(a)))
    me = E.bpy.data.meshes.new("estrela")
    me.from_pydata([(x, -0.03, y + 2.6) for x, y in v] + [(x, 0.03, y + 2.6) for x, y in v] + [(0, -0.075, 2.6), (0, 0.075, 2.6)], [],
                   [(k, (k + 1) % 10, 20) for k in range(10)] + [((k + 1) % 10 + 10, k + 10, 21) for k in range(10)] + [(k, k + 10, (k + 1) % 10 + 10, (k + 1) % 10) for k in range(10)]); me.update()
    o = E.bpy.data.objects.new("estrela", me); E.bpy.context.scene.collection.objects.link(o); me.materials.append(ESTRELA_NA); E.active(o)
    E.bpy.ops.object.mode_set(mode="EDIT"); E.bpy.ops.mesh.select_all(action="SELECT"); E.bpy.ops.mesh.normals_make_consistent(inside=False); E.bpy.ops.object.mode_set(mode="OBJECT"); o.parent = r
    return r


def sofa_natal():
    """Sofá de dois lugares com almofadas, 1,9 x 0,9 x 0,95 m. Frente para -Y."""
    _mats_natal()
    r = empty("sofa_natal")
    for sx in (-1, 1):
        for sy in (-1, 1): cyl(0.03, 0.14, (sx * 0.8, sy * 0.32, 0.07), PE_N_NA, r2=0.04, verts=16, parent=r)
        box((0.24, 0.88, 0.56), (sx * 0.83, 0, 0.42), SOFA_NA, bevel=0.1, seg=5, parent=r)
        box((0.7, 0.66, 0.24), (sx * 0.355, -0.08, 0.42), SOFA_NA, bevel=0.08, seg=5, parent=r)
        box((0.7, 0.26, 0.56), (sx * 0.355, 0.27, 0.7), SOFA_NA, bevel=0.11, seg=5, parent=r)
    box((1.6, 0.8, 0.2), (0, 0, 0.24), SOFA_NA, bevel=0.05, seg=4, parent=r)
    box((0.42, 0.15, 0.4), (-0.44, 0.02, 0.72), ALMOF_NA, rot=(-0.3, 0.12, 0.1), bevel=0.07, seg=5, parent=r)
    box((0.38, 0.14, 0.36), (0.46, 0.0, 0.7), ALMOF2_NA, rot=(-0.3, -0.16, -0.12), bevel=0.065, seg=5, parent=r)
    return r


def _embrulho(nome, w, d, h, papel, fita):
    r = empty(nome)
    box((w, d, h), (0, 0, h / 2), papel, bevel=0.012, seg=3, parent=r)
    f = min(w, d) * 0.17
    box((f, d + 0.014, h + 0.007), (0, 0, (h + 0.007) / 2), fita, bevel=0.004, parent=r); box((w + 0.014, f, h + 0.007), (0, 0, (h + 0.007) / 2), fita, bevel=0.004, parent=r)
    for s in (-1, 1): torus(f * 0.95, f * 0.27, (s * f * 1.05, 0, h + f * 0.75), fita, rot=(PI / 2, 0, 0), parent=r)
    sphere(f * 0.48, (0, 0, h + f * 0.4), fita, sub=2, parent=r)
    return r


def embrulho_a():
    """Presente fechado, vermelho e dourado, 0,42 x 0,36 x 0,38 m."""
    _mats_natal(); return _embrulho("embrulho_a", 0.42, 0.36, 0.28, PR1_NA, FITA_N_NA)


def embrulho_b():
    """Presente fechado, creme e vermelho, 0,34 x 0,34 x 0,44 m."""
    _mats_natal(); return _embrulho("embrulho_b", 0.32, 0.32, 0.34, PR3_NA, FITA_V_NA)


def embrulho_c():
    """Presente fechado e baixo, verde e dourado, 0,5 x 0,34 x 0,24 m."""
    _mats_natal(); return _embrulho("embrulho_c", 0.5, 0.34, 0.16, PR2_NA, FITA_N_NA)


def guirlanda_natal():
    """Guirlanda de porta com bolas e laço, 0,72 x 0,2 x 0,75 m. Frente para -Y."""
    _mats_natal(); rr = random.Random(2)
    r = empty("guirlanda_natal")
    for k in range(26):
        a = 2 * PI * k / 26; sphere(0.095, (0.27 * math.cos(a), 0, 0.36 + 0.27 * math.sin(a)), PINHO_NA if k % 2 else PINHO2_NA, scale=(1, 0.75, 1), sub=2, parent=r)
    for k in range(9):
        a = 2 * PI * k / 9 + 0.35; sphere(0.04, (0.27 * math.cos(a), -0.075, 0.36 + 0.27 * math.sin(a)), (BOLA1_NA, BOLA2_NA, BOLA3_NA)[k % 3], sub=2, parent=r)
    for s in (-1, 1): torus(0.075, 0.024, (s * 0.085, -0.1, 0.1), FITA_V_NA, rot=(PI / 2, 0, 0), parent=r)
    sphere(0.042, (0, -0.105, 0.1), FITA_V_NA, sub=2, parent=r)
    return r


def mesa_natal():
    """Mesinha redonda de centro, de madeira, 0,84 x 0,84 x 0,5 m."""
    _mats_natal()
    r = empty("mesa_natal")
    cyl(0.42, 0.055, (0, 0, 0.4725), TAMPO_NA, bevel=0.02, verts=64, parent=r)
    for k in range(3):
        a = 2 * PI * k / 3 + PI / 2; tube([(0.24 * math.cos(a), 0.24 * math.sin(a), 0.45), (0.34 * math.cos(a), 0.34 * math.sin(a), 0.0)], 0.028, PE_N_NA, parent=r)
    return r


# ---------------- o posto de gasolina no Natal (2026-12-22) ----------------
def _mats_posto():
    globals().update(
        CREME_PO=E.mat("posto_creme", "#e4dccb", 0.4, coat=0.4),
        VERDE_PO=E.mat("posto_verde", "#1f8a80", 0.4, coat=0.5),
        VERDE_E_PO=E.mat("posto_verde_escuro", "#125a57", 0.45, coat=0.4),
        PRETO_PO=E.mat("posto_preto", "#1d2026", 0.5, coat=0.2),
        CROMO_PO=E.mat("posto_cromo", "#b9c0c6", 0.28, 0.75),
        AMAR_PO=E.mat("posto_amarelo", "#eeb53a", 0.45, coat=0.4),
        TELA_PO=E.mat("posto_visor", "#0f1a1c", 0.4),
        PINHO_PO=E.mat("posto_pinho", "#2f7a52", 0.8),
        PINHO2_PO=E.mat("posto_pinho_claro", "#3c9163", 0.8),
        TRONCO_PO=E.mat("posto_tronco", "#6b4630", 0.85),
        VERM_PO=E.mat("posto_vermelho", "#c8383a", 0.35, coat=0.6),
        OUR_PO=E.mat("posto_ouro", "#e0ab45", 0.3, 0.6),
        ESTR_PO=E.mat("posto_estrela", "#ffe09a", 0.4, emit="#ffcf6a", emit_k=2.4),
    )


def _bico_posto(pai, p=(0, 0, 0)):
    """o bico: punho, gatilho com a guarda e o cano curvo para +X"""
    x, y, z = p
    box((0.26, 0.085, 0.1), (x, y, z), VERDE_PO, bevel=0.03, seg=4, parent=pai)
    box((0.075, 0.07, 0.2), (x - 0.1, y, z - 0.12), PRETO_PO, bevel=0.028, seg=4, parent=pai, rot=(0, -0.25, 0))
    tube([(x + 0.09, y, z - 0.04), (x + 0.08, y, z - 0.2), (x - 0.04, y, z - 0.22)], 0.014, PRETO_PO, parent=pai)
    cyl(0.04, 0.06, (x + 0.15, y, z + 0.005), PRETO_PO, rot=(0, PI / 2, 0), verts=20, bevel=0.01, parent=pai)
    tube([(x + 0.16, y, z + 0.005), (x + 0.26, y, z + 0.0), (x + 0.33, y, z - 0.04), (x + 0.39, y, z - 0.12)], 0.026, CROMO_PO, parent=pai)


def bomba_posto():
    """Bomba de gasolina, 0,95 x 0,55 x 1,95 m. Visor em bomba_visor_tela, frente para -Y."""
    _mats_posto()
    r = empty("bomba_posto")
    box((0.95, 0.55, 0.12), (0, 0, 0.06), PRETO_PO, bevel=0.03, parent=r)
    box((0.84, 0.46, 1.0), (0, 0, 0.62), VERDE_PO, bevel=0.06, seg=5, parent=r)
    box((0.84, 0.46, 0.5), (0, 0, 1.3), CREME_PO, bevel=0.06, seg=5, parent=r)
    box((0.94, 0.54, 0.26), (0, 0, 1.68), VERDE_PO, bevel=0.07, seg=5, parent=r)
    box((0.66, 0.06, 0.36), (0, -0.235, 1.31), PRETO_PO, bevel=0.025, parent=r)
    screen((0.58, 0.01, 0.28), (0, -0.272, 1.31), TELA_PO, r, "bomba_visor_tela")
    for k, m in enumerate((CREME_PO, AMAR_PO)):  # comum e aditivada
        box((0.3, 0.05, 0.16), (-0.19 + 0.38 * k, -0.245, 0.93), m, bevel=0.022, parent=r)
    for s in (-1, 1):
        box((0.12, 0.17, 0.3), (s * 0.44, -0.08, 0.98), PRETO_PO, bevel=0.03, parent=r)
        pts = []
        for k in range(17):
            u = k / 16
            pts.append((s * (0.5 + 0.1 * math.sin(PI * u)), -0.12 - 0.1 * math.sin(PI * u), 1.62 - 0.55 * u - 0.95 * math.sin(PI * u) ** 1.2))
        tube(pts, 0.026, PRETO_PO, parent=r)
    b = empty("bomba_bico", (0, 0, 0), r)
    _bico_posto(b, (0.46, -0.21, 1.1))
    return r


def bico_mangueira():
    """O bico da bomba na mão, 0,55 x 0,09 x 0,3 m, cano para +X."""
    _mats_posto()
    r = empty("bico_mangueira")
    _bico_posto(r)
    return r


def bone_frentista():
    """Boné de frentista (vai em cima do Claude, em y 1,05), 0,74 x 0,95 x 0,34 m. Aba para -Y."""
    _mats_posto()
    r = empty("bone_frentista")
    E.dome(0.35, (0, 0.04, 0.03), VERDE_PO, scale=(1.07, 0.98, 0.74), parent=r)
    cyl(0.37, 0.07, (0, 0.04, 0.035), VERDE_E_PO, verts=48, bevel=0.02, parent=r)
    n = 20
    pts = [(0.36 * math.cos(PI + PI * k / n), -0.06 + 0.43 * math.sin(PI + PI * k / n)) for k in range(n + 1)]
    v = [(x, y - 0.02, 0.045 - 0.045 * (abs(y) / 0.44) ** 2 + dz) for dz in (-0.028, 0.028) for x, y in pts]
    m = len(pts)
    f = [tuple(range(m - 1, -1, -1)), tuple(range(m, 2 * m))] + [(i, (i + 1) % m, m + (i + 1) % m, m + i) for i in range(m)]
    me = E.bpy.data.meshes.new("aba"); me.from_pydata(v, [], f); me.update()
    o = E.bpy.data.objects.new("aba", me); E.bpy.context.scene.collection.objects.link(o)
    E.active(o); E.bpy.ops.object.mode_set(mode="EDIT"); E.bpy.ops.mesh.select_all(action="SELECT"); E.bpy.ops.mesh.normals_make_consistent(inside=False); E.bpy.ops.object.mode_set(mode="OBJECT")
    E.finish(o, AMAR_PO, 0.014, 3, smooth_angle=40, parent=r, name="bone_aba")
    # o emblema: a gota, de pé na frente
    cyl(0.092, 0.05, (0, -0.31, 0.155), CREME_PO, rot=(PI / 2 - 0.35, 0, 0), verts=36, bevel=0.012, parent=r)
    g = [(0.046 * math.cos(a), 0.046 * math.sin(a) - 0.014) for a in [PI * (0.85 + 1.3 * k / 16) for k in range(17)]] + [(0, 0.064)]
    o = extrude(g, -0.035, 0.0, AMAR_PO, bevel=0.006, parent=r, name="bone_gota"); o.rotation_euler = (-0.35, 0, 0); o.location = (0, -0.32, 0.155)
    sphere(0.028, (0, 0.04, 0.29), VERDE_E_PO, sub=2, parent=r)
    return r


def pinheiro_posto():
    """Pinheiro de Natal com bolas e estrela, 1,6 x 1,6 x 2,75 m."""
    _mats_posto()
    r = empty("pinheiro_posto")
    cyl(0.3, 0.34, (0, 0, 0.17), VERM_PO, r2=0.36, verts=36, bevel=0.03, parent=r)
    cyl(0.09, 0.4, (0, 0, 0.5), TRONCO_PO, verts=16, parent=r)
    for i, (q, h, z) in enumerate(((0.8, 0.95, 0.5), (0.64, 0.85, 1.05), (0.47, 0.75, 1.55), (0.3, 0.62, 1.98))):
        cyl(q, h, (0, 0, z + h / 2), PINHO_PO if i % 2 == 0 else PINHO2_PO, r2=0.05, verts=14, bevel=0.03, parent=r)
        n = 9 - i * 2
        for k in range(n):
            a = 2 * PI * k / n + i * 0.5
            sphere(0.062, (q * 0.93 * math.cos(a), q * 0.93 * math.sin(a), z + 0.06), (VERM_PO, OUR_PO, CREME_PO)[(k + i) % 3], sub=3, parent=r)
    e = []
    for k in range(10):
        q = 0.18 if k % 2 == 0 else 0.08; a = PI / 2 + PI * k / 5
        e.append((q * math.cos(a), 2.66 + q * math.sin(a)))
    extrude(e, -0.035, 0.035, ESTR_PO, bevel=0.012, parent=r, name="pinheiro_estrela")
    return r


def coluna_posto():
    """Coluna da cobertura, 0,42 x 0,42 x 3,6 m, creme com faixas verdes."""
    _mats_posto()
    r = empty("coluna_posto")
    box((0.56, 0.56, 0.22), (0, 0, 0.11), PRETO_PO, bevel=0.04, parent=r)
    box((0.4, 0.4, 3.5), (0, 0, 1.85), CREME_PO, bevel=0.05, parent=r)
    box((0.48, 0.48, 0.42), (0, 0, 0.75), VERDE_PO, bevel=0.06, parent=r)
    return r


def totem_posto():
    """Totem do posto, 1,1 x 0,3 x 3,4 m. Placa em totem_face, frente para -Y."""
    _mats_posto()
    r = empty("totem_posto")
    box((1.2, 0.5, 0.16), (0, 0, 0.08), PRETO_PO, bevel=0.04, parent=r)
    box((1.1, 0.3, 3.2), (0, 0, 1.7), VERDE_E_PO, bevel=0.08, parent=r)
    screen((0.92, 0.02, 2.4), (0, -0.165, 1.95), CREME_PO, r, "totem_face")
    return r


# ---------------- a banca de jornal de manhã cedo (2026-12-23) ----------------
def _mats_banca():
    globals().update(
        VERDE_BA=E.mat("banca_verde", "#1f5345", 0.5, coat=0.3),
        VERDE_E_BA=E.mat("banca_verde_escuro", "#143a31", 0.55, coat=0.2),
        CREME_BA=E.mat("banca_creme", "#e6dbc4", 0.55),
        VERM_BA=E.mat("banca_vermelho", "#b23a30", 0.5, coat=0.3),
        PAPEL_BA=E.mat("jornal_papel", "#d9d2c1", 0.9),
        PAPEL2_BA=E.mat("jornal_papel_claro", "#e9e3d4", 0.9),
        PAPEL3_BA=E.mat("jornal_papel_escuro", "#c4bba7", 0.9),
        BARB_BA=E.mat("jornal_barbante", "#9a7342", 0.9),
        TIPO_BA=E.mat("jornal_tipo", "#77705f", 0.9),
        LA_BA=E.mat("boina_la", "#3b4a63", 0.95, sheen=0.3),
        LA2_BA=E.mat("boina_la_escura", "#2b374c", 0.95, sheen=0.3),
        PEIXE_BA=E.mat("peixe_escama", "#7fa3b8", 0.3, 0.25, coat=0.6),
        PEIXE2_BA=E.mat("peixe_barriga", "#dfe6e6", 0.35, coat=0.6),
        PRETO_BA=E.mat("banca_preto", "#1b1d22", 0.4, coat=0.4),
    )


def banca_jornal():
    """O corpo da banca, 4,8 x 1,5 x 2,95 m, aberta para -Y, com quatro prateleiras em degrau e o toldo listrado.
    As revistas entram pela cena. Prateleiras em z 0,42 / 0,92 / 1,42 / 1,92, y de 0,10 a 0,46."""
    _mats_banca()
    r = empty("banca_jornal")
    box((4.8, 1.1, 0.16), (0, 0.2, 0.08), PRETO_BA, bevel=0.03, parent=r)
    box((4.6, 0.1, 2.6), (0, 0.66, 1.42), VERDE_E_BA, bevel=0.02, parent=r)
    for s in (-1, 1):
        box((0.12, 1.06, 2.6), (s * 2.3, 0.2, 1.42), VERDE_BA, bevel=0.035, parent=r)
        box((0.18, 0.12, 2.62), (s * 2.3, -0.34, 1.42), CREME_BA, bevel=0.035, parent=r)
    for k in range(4):
        z = 0.42 + 0.5 * k; y = 0.02 + 0.13 * k
        box((4.44, 0.3, 0.05), (0, y + 0.1, z), VERDE_BA, bevel=0.015, parent=r)
        box((4.44, 0.035, 0.12), (0, y - 0.06, z + 0.05), CREME_BA, bevel=0.014, parent=r)
    box((4.9, 1.3, 0.2), (0, 0.12, 2.82), VERDE_BA, bevel=0.05, parent=r)
    n = 16
    for k in range(n):  # o toldo: gomos listrados que descem para a frente
        w = 4.88 / n; x = -2.44 + w * (k + 0.5); m = VERM_BA if k % 2 == 0 else CREME_BA
        box((w, 0.78, 0.045), (x, -0.86, 2.62), m, bevel=0.012, parent=r, rot=(0.42, 0, 0))
        box((w, 0.035, 0.14), (x, -1.215, 2.4), m, bevel=0.01, parent=r)
        cyl(w / 2 - 0.002, 0.034, (x, -1.215, 2.33), m, rot=(PI / 2, 0, 0), verts=24, bevel=0.01, parent=r)
    return r


def _pilha_banca(r, w, d, h, sem, folhas, torto=0.03):
    rr = random.Random(sem); z = 0.0; k = 0; e = h / folhas
    while k < folhas:
        a = e * 0.98
        box((w * rr.uniform(0.95, 1.0), d * rr.uniform(0.95, 1.0), a), (rr.uniform(-torto, torto), rr.uniform(-torto, torto), z + a / 2), (PAPEL_BA, PAPEL2_BA, PAPEL3_BA)[(k + sem) % 3], bevel=a * 0.34, seg=3, parent=r, rot=(0, 0, rr.uniform(-0.05, 0.05)))
        z += e; k += 1


def fardo_jornal():
    """Fardo amarrado onde o Claude sobe, 1,3 x 1,15 x 0,30 m."""
    _mats_banca()
    r = empty("fardo_jornal")
    _pilha_banca(r, 1.3, 1.15, 0.3, 3, 6, 0.012)
    for x in (-0.3, 0.3):
        box((0.03, 1.19, 0.31), (x, 0, 0.155), BARB_BA, bevel=0.01, parent=r)
    return r


def pilha_jornal():
    """Pilha alta e torta, 0,62 x 0,5 x 1,2 m."""
    _mats_banca()
    r = empty("pilha_jornal")
    _pilha_banca(r, 0.6, 0.46, 1.2, 8, 22, 0.035)
    return r


def pilha_jornal_baixa():
    """Pilha média, 0,62 x 0,5 x 0,6 m."""
    _mats_banca()
    r = empty("pilha_jornal_baixa")
    _pilha_banca(r, 0.6, 0.46, 0.6, 5, 11, 0.03)
    return r


def jornal_dobrado():
    """Um jornal dobrado, 0,44 x 0,035 x 0,56 m, de pé. Capa em jornal_capa, frente para -Y."""
    _mats_banca()
    r = empty("jornal_dobrado")
    box((0.44, 0.034, 0.56), (0, 0, 0.28), PAPEL_BA, bevel=0.014, parent=r)
    cyl(0.021, 0.56, (-0.212, 0, 0.28), PAPEL3_BA, verts=16, bevel=0.004, parent=r)
    screen((0.4, 0.004, 0.52), (0.008, -0.02, 0.28), PAPEL2_BA, r, "jornal_capa")
    return r


def boina_jornaleiro():
    """Boina de jornaleiro do Claude, 0,86 x 1,0 x 0,28 m. Aba para -Y."""
    _mats_banca()
    r = empty("boina_jornaleiro")
    cyl(0.37, 0.09, (0, 0.05, 0.045), LA2_BA, verts=48, bevel=0.02, parent=r)
    n = 8
    for k in range(n):  # os gomos
        a = 2 * PI * (k + 0.5) / n
        sphere(0.25, (0.2 * math.cos(a), 0.03 + 0.2 * math.sin(a), 0.155), LA_BA if k % 2 else LA2_BA, scale=(1, 1, 0.46), sub=4, parent=r)
    sphere(0.33, (0, 0.03, 0.17), LA_BA, scale=(1, 1, 0.36), sub=4, parent=r)
    sphere(0.045, (0, 0.03, 0.295), LA2_BA, scale=(1, 1, 0.6), sub=3, parent=r)
    p = [(0.33 * math.cos(PI + PI * k / 20), 0.0 + 0.24 * math.sin(PI + PI * k / 20)) for k in range(21)]
    o = extrude(p, -0.022, 0.022, LA2_BA, bevel=0.012, parent=r, name="boina_aba")
    o.rotation_euler = (-PI / 2 - 0.0, 0, 0); o.location = (0, -0.24, 0.045)
    E.active(o); E.bpy.ops.object.transform_apply(location=False, rotation=True, scale=False)
    return r


def peixe_embrulhado():
    """Peixe embrulhado em jornal, 1,0 x 0,3 x 0,32 m, deitado, cabeça para -X. O embrulho tem a face peixe_papel."""
    _mats_banca()
    r = empty("peixe_embrulhado")
    sphere(0.17, (-0.33, 0, 0.16), PEIXE_BA, scale=(1.25, 0.62, 0.88), sub=4, parent=r)
    sphere(0.13, (-0.34, 0, 0.1), PEIXE2_BA, scale=(1.2, 0.66, 0.6), sub=4, parent=r)
    for s in (-1, 1):
        sphere(0.042, (-0.42, s * 0.09, 0.2), PEIXE2_BA, sub=3, parent=r)
        sphere(0.024, (-0.43, s * 0.122, 0.203), PRETO_BA, sub=3, parent=r)
    torus(0.034, 0.012, (-0.545, 0, 0.145), PEIXE2_BA, rot=(0, PI / 2, 0), parent=r)
    c = [(0.0, 0.0), (0.2, 0.16), (0.15, 0.0), (0.2, -0.16)]
    extrude([(0.36 + x, 0.16 + z) for x, z in c], -0.022, 0.022, PEIXE_BA, bevel=0.012, parent=r, name="peixe_rabo")
    cyl(0.155, 0.5, (0.04, 0, 0.16), PAPEL2_BA, rot=(0, PI / 2, 0), verts=10, r2=0.085, bevel=0.014, parent=r)
    cyl(0.178, 0.14, (-0.2, 0, 0.16), PAPEL_BA, rot=(0, PI / 2, 0), verts=9, r2=0.155, bevel=0.012, parent=r)
    for col, x0 in enumerate((-0.05, 0.17)):  # as linhas impressas do jornal
        for k in range(-3, 4):
            a = k * 0.42 + 0.05; rr = 0.155 - 0.07 * (x0 + 0.21) / 0.5 + 0.002
            box((0.15 if (k + col) % 3 else 0.1, 0.006, 0.02), (x0, -rr * math.cos(a), 0.16 + rr * math.sin(a)), PRETO_BA if k == 2 else TIPO_BA, bevel=0.002, parent=r, rot=(-a, 0, 0.139 * math.cos(a)))
    torus(0.128, 0.014, (0.06, 0, 0.16), BARB_BA, rot=(0, PI / 2, 0), parent=r)
    return r


# ---------------- a obra no fim da tarde (2026-12-23) ----------------
def _mats_obra():
    globals().update(
        TIJ_OB=E.mat("obra_tijolo", "#a8765c", 0.85),
        TIJ_E_OB=E.mat("obra_tijolo_escuro", "#6f4636", 0.9),
        FURO_OB=E.mat("obra_furo", "#4a2216", 0.95),
        FURO_C_OB=E.mat("obra_furo_cinza", "#4e4d4b", 0.95),
        CIM_OB=E.mat("obra_cimento", "#9a978f", 0.9),
        PAPEL_OB=E.mat("obra_saco", "#d8c7a4", 0.85),
        AZUL_OB=E.mat("obra_saco_faixa", "#2f6f8f", 0.7),
        LAR_OB=E.mat("obra_laranja", "#e8842c", 0.4, coat=0.5),
        AMAR_OB=E.mat("obra_amarelo", "#f0b531", 0.35, coat=0.6),
        PRETO_OB=E.mat("obra_preto", "#22242a", 0.6),
        ACO_OB=E.mat("obra_aco", "#aab1b6", 0.32, 0.75),
        FERRO_OB=E.mat("obra_ferro", "#7a4a34", 0.7, 0.3),
        MAD_OB=E.mat("obra_madeira", "#b98a55", 0.8),
        MAD_E_OB=E.mat("obra_madeira_escura", "#8f6438", 0.85),
        AREIA_OB=E.mat("obra_areia", "#d9b983", 0.95),
        CACTO_OB=E.mat("obra_cacto", "#4f8a55", 0.7),
        CACTO_C_OB=E.mat("obra_cacto_claro", "#6aa668", 0.7),
        LUZ_OB=E.mat("obra_refletor", "#fff0cc", 0.4, emit="#ffdc9a", emit_k=3.0),
    )


def _tijolo_obra(pai, p=(0, 0, 0), rz=0.0, cara=True):
    """o tijolo baiano deitado, 0,38 x 0,2 x 0,2 m; as ranhuras na frente e os furos nas duas pontas"""
    g = empty("tj", p, pai); g.rotation_euler = (0, 0, rz)
    box((0.38, 0.2, 0.2), (0, 0, 0), TIJ_OB, bevel=0.012, seg=2, parent=g)
    if cara:
        for z in (-0.06, -0.02, 0.02, 0.06):
            for s in (-1, 1):
                box((0.36, 0.006, 0.012), (0, s * 0.101, z), TIJ_E_OB, bevel=0.002, seg=1, parent=g)
        for s in (-1, 1):
            for y in (-0.045, 0.045):
                for z in (-0.045, 0.045):
                    box((0.008, 0.058, 0.058), (s * 0.19, y, z), FURO_OB, bevel=0.003, seg=1, parent=g)
    return g


def tijolo_baiano():
    """Tijolo baiano de oito furos, 0,38 x 0,2 x 0,2 m, origem no meio."""
    _mats_obra(); r = empty("tijolo_baiano"); _tijolo_obra(r); return r


def tijolos_pilha():
    """Pilha de tijolos num palete, 1,2 x 0,8 x 0,95 m."""
    _mats_obra(); rr = random.Random(3); r = empty("tijolos_pilha")
    for x in (-0.5, 0, 0.5): box((0.1, 0.8, 0.09), (x, 0, 0.045), MAD_E_OB, bevel=0.012, parent=r)
    for y in (-0.33, -0.11, 0.11, 0.33): box((1.2, 0.16, 0.035), (0, y, 0.108), MAD_OB, bevel=0.01, parent=r)
    for c in range(4):
        for k in range(3):
            for y in (-0.22, 0.0, 0.22):
                if c == 3 and (k == 2 or y > 0): continue
                _tijolo_obra(r, (-0.39 + 0.39 * k + rr.uniform(-0.012, 0.012), y, 0.227 + 0.202 * c), rr.uniform(-0.03, 0.03), cara=y < 0 or c >= 2)
    return r


def palete_tijolos():
    """Palete baixo com uma fiada de tijolos, 1,2 x 0,98 x 0,3 m: o apoio do Claude."""
    _mats_obra(); r = empty("palete_tijolos")
    for y in (-0.42, 0, 0.42): box((1.2, 0.09, 0.05), (0, y, 0.025), MAD_E_OB, bevel=0.01, parent=r)
    for x in (-0.48, -0.24, 0, 0.24, 0.48): box((0.18, 0.96, 0.035), (x, 0, 0.068), MAD_OB, bevel=0.01, parent=r)
    for k in range(3):  # blocos de concreto: o cinza separa o Claude da parede
        box((0.392, 0.92, 0.2), (-0.392 + 0.392 * k, 0, 0.19), CIM_OB, bevel=0.018, seg=3, parent=r)
        for s in (-1, 1): box((0.12, 0.012, 0.11), (-0.392 + 0.392 * k + s * 0.085, -0.458, 0.19), FURO_C_OB, bevel=0.004, seg=1, parent=r)
    return r


def capacete_obra():
    """Capacete de obra com aba e três nervuras, 0,78 x 0,95 x 0,42 m. Frente para -Y."""
    _mats_obra(); r = empty("capacete_obra")
    E.dome(0.36, (0, 0, 0.04), AMAR_OB, scale=(1.0, 1.06, 0.95), parent=r)
    cyl(0.385, 0.05, (0, 0, 0.04), AMAR_OB, verts=48, bevel=0.018, parent=r)
    n = 20
    pts = [(0.35 * math.cos(PI + PI * k / n), -0.12 + 0.36 * math.sin(PI + PI * k / n)) for k in range(n + 1)]
    v = [(x, y, 0.03 - 0.03 * (abs(y) / 0.48) ** 2 + dz) for dz in (-0.02, 0.02) for x, y in pts]
    m = len(pts); f = [tuple(range(m - 1, -1, -1)), tuple(range(m, 2 * m))] + [(i, (i + 1) % m, m + (i + 1) % m, m + i) for i in range(m)]
    me = bpy.data.meshes.new("aba"); me.from_pydata(v, [], f); me.update()
    o = bpy.data.objects.new("aba", me); bpy.context.scene.collection.objects.link(o)
    E.active(o); bpy.ops.object.mode_set(mode="EDIT"); bpy.ops.mesh.select_all(action="SELECT"); bpy.ops.mesh.normals_make_consistent(inside=False); bpy.ops.object.mode_set(mode="OBJECT")
    E.finish(o, AMAR_OB, 0.012, 3, smooth_angle=40, parent=r, name="capacete_aba_obra")
    for x, q, h in ((-0.13, 0.33, 0.335), (0, 0.375, 0.355), (0.13, 0.33, 0.335)):
        tube([(x, q * math.cos(a), 0.05 + h * math.sin(a)) for a in [PI * (0.06 + 0.88 * k / 18) for k in range(19)]], 0.027, AMAR_OB, parent=r)
    return r


def colher_pedreiro():
    """Colher de pedreiro, 0,24 x 0,06 x 0,62 m, de pé: o cabo embaixo e a lâmina para cima."""
    _mats_obra(); r = empty("colher_pedreiro")
    cyl(0.032, 0.2, (0, 0, 0.0), MAD_E_OB, verts=20, bevel=0.014, parent=r)
    tube([(0, 0, 0.09), (0, 0.045, 0.13), (0, 0.045, 0.18), (0, 0, 0.21)], 0.013, ACO_OB, parent=r)
    extrude([(-0.105, 0.2), (0.105, 0.2), (0.09, 0.33), (0.0, 0.5), (-0.09, 0.33)], -0.01, 0.01, ACO_OB, bevel=0.005, parent=r, name="colher_lamina")
    sphere(0.06, (0, -0.02, 0.3), CIM_OB, scale=(1.1, 0.45, 0.8), parent=r)
    return r


def betoneira():
    """Betoneira de obra, 1,3 x 1,0 x 1,55 m. A boca para -Y e para cima."""
    _mats_obra(); r = empty("betoneira")
    for s in (-1, 1):
        tube([(s * 0.42, -0.42, 0.05), (s * 0.42, 0.0, 0.82), (s * 0.42, 0.42, 0.05)], 0.032, AMAR_OB, parent=r)
        cyl(0.2, 0.09, (s * 0.5, 0.36, 0.2), PRETO_OB, rot=(0, PI / 2, 0), verts=32, bevel=0.03, parent=r)
        cyl(0.08, 0.11, (s * 0.5, 0.36, 0.2), ACO_OB, rot=(0, PI / 2, 0), verts=20, parent=r)
    tube([(-0.42, -0.4, 0.1), (0.42, -0.4, 0.1)], 0.028, AMAR_OB, parent=r); tube([(-0.42, 0.36, 0.2), (0.42, 0.36, 0.2)], 0.028, PRETO_OB, parent=r)
    t = empty("betoneira_tambor", (0, 0, 0.9), r); t.rotation_euler = (0.75, 0, 0)
    cyl(0.36, 0.34, (0, 0, -0.26), LAR_OB, r2=0.46, verts=40, bevel=0.03, parent=t)
    cyl(0.46, 0.22, (0, 0, 0.02), LAR_OB, verts=40, bevel=0.02, parent=t)
    cyl(0.46, 0.36, (0, 0, 0.31), LAR_OB, r2=0.27, verts=40, bevel=0.02, parent=t)
    torus(0.465, 0.028, (0, 0, -0.06), PRETO_OB, parent=t); torus(0.275, 0.03, (0, 0, 0.49), AMAR_OB, parent=t)
    cyl(0.245, 0.03, (0, 0, 0.503), PRETO_OB, verts=32, parent=t)
    box((0.28, 0.3, 0.34), (0.6, 0.0, 0.72), AMAR_OB, bevel=0.05, parent=r)
    return r


def carrinho_mao():
    """Carrinho de mão com areia, 0,7 x 1,5 x 0,75 m. A roda para -Y."""
    _mats_obra(); r = empty("carrinho_mao")
    cyl(0.19, 0.09, (0, -0.6, 0.19), PRETO_OB, rot=(0, PI / 2, 0), verts=32, bevel=0.03, parent=r); cyl(0.08, 0.1, (0, -0.6, 0.19), AMAR_OB, rot=(0, PI / 2, 0), verts=20, parent=r)
    for s in (-1, 1):
        tube([(s * 0.07, -0.6, 0.19), (s * 0.24, -0.1, 0.33), (s * 0.3, 0.75, 0.52)], 0.022, ACO_OB, parent=r)
        cyl(0.03, 0.16, (s * 0.3, 0.78, 0.527), PRETO_OB, rot=(PI / 2 - 0.2, 0, 0), verts=16, parent=r)
        tube([(s * 0.25, 0.2, 0.36), (s * 0.27, 0.3, 0.02)], 0.02, ACO_OB, parent=r)
    o = cyl(0.3, 0.3, (0, -0.05, 0.5), LAR_OB, r2=0.47, verts=4, rot=(0, 0, PI / 4), bevel=0.03, parent=r); o.scale = (0.95, 1.2, 1)
    sphere(0.36, (0, -0.05, 0.62), AREIA_OB, scale=(0.85, 1.05, 0.5), parent=r)
    return r


def monte_areia():
    """Monte de areia com a pá fincada, 1,8 x 1,5 x 1,35 m."""
    _mats_obra(); r = empty("monte_areia")
    sphere(0.8, (0, 0, 0.02), AREIA_OB, scale=(1.1, 0.9, 0.68), sub=4, parent=r, jitter=0.012)
    p = empty("pa", (0.18, -0.1, 0.45), r); p.rotation_euler = (0.18, 0.28, 0)
    cyl(0.024, 0.85, (0, 0, 0.5), MAD_OB, verts=16, parent=p); box((0.2, 0.04, 0.045), (0, 0, 0.93), PRETO_OB, bevel=0.015, parent=p)
    box((0.24, 0.025, 0.3), (0, 0, -0.02), ACO_OB, bevel=0.012, parent=p)
    return r


def sacos_cimento():
    """Cinco sacos de cimento empilhados, 1,0 x 0,65 x 0,6 m."""
    _mats_obra(); rr = random.Random(8); r = empty("sacos_cimento")
    for i, (x, z, a) in enumerate(((-0.24, 0.1, 0.05), (0.26, 0.1, -0.04), (-0.22, 0.28, -0.05), (0.25, 0.28, 0.06), (0.02, 0.46, 0.12))):
        g = empty("saco%d" % i, (x, 0, z), r); g.rotation_euler = (0, 0, a)
        box((0.48, 0.62, 0.18), (0, 0, 0), PAPEL_OB, bevel=0.075, seg=5, parent=g); box((0.3, 0.632, 0.07), (0, 0, 0), AZUL_OB, bevel=0.02, parent=g)
    return r


def andaime():
    """Andaime de dois andares, 1,7 x 0,9 x 3,1 m, com tábuas e a travessa em xis."""
    _mats_obra(); r = empty("andaime")
    for x in (-0.8, 0.8):
        for y in (-0.4, 0.4):
            cyl(0.032, 3.1, (x, y, 1.55), ACO_OB, verts=16, parent=r)
        for z in (0.35, 1.0, 1.6, 2.25, 2.95): cyl(0.024, 0.8, (x, 0, z), ACO_OB, rot=(PI / 2, 0, 0), verts=12, parent=r)
    for z in (1.55, 2.95):
        for y in (-0.4, 0.4): cyl(0.024, 1.6, (0, y, z), ACO_OB, rot=(0, PI / 2, 0), verts=12, parent=r)
    for z0 in (0.2, 1.65):
        tube([(-0.8, -0.42, z0), (0.8, -0.42, z0 + 1.2)], 0.018, AMAR_OB, parent=r); tube([(0.8, -0.42, z0), (-0.8, -0.42, z0 + 1.2)], 0.018, AMAR_OB, parent=r)
    for y in (-0.27, 0, 0.27): box((1.8, 0.24, 0.045), (0, y, 1.61), MAD_OB, bevel=0.01, parent=r)
    cyl(0.14, 0.24, (0.4, 0, 1.76), LAR_OB, r2=0.17, verts=28, bevel=0.012, parent=r)
    return r


def pilar_obra():
    """Pilar de concreto com os vergalhões à mostra em cima, 0,36 x 0,36 x 3,1 m."""
    _mats_obra(); rr = random.Random(2); r = empty("pilar_obra")
    box((0.34, 0.34, 2.5), (0, 0, 1.25), CIM_OB, bevel=0.02, parent=r)
    for x in (-0.11, 0.11):
        for y in (-0.11, 0.11): tube([(x, y, 2.45), (x + rr.uniform(-0.02, 0.02), y, 2.8), (x + rr.uniform(-0.07, 0.07), y + rr.uniform(-0.05, 0.05), 3.1)], 0.016, FERRO_OB, parent=r)
    for z in (2.6, 2.76): box((0.26, 0.26, 0.018), (0, 0, z), FERRO_OB, bevel=0.004, parent=r)
    return r


def mandacaru():
    """Mandacaru com braços, 1,2 x 0,4 x 2,5 m."""
    _mats_obra(); r = empty("mandacaru")
    def braco(pts, q, m):
        tube(pts, q, m, parent=r); sphere(q * 1.0, pts[-1], m, scale=(1, 1, 1.3), parent=r)
        for k in range(6):
            a = 2 * PI * k / 6; tube([(x + q * 0.96 * math.cos(a), y + q * 0.96 * math.sin(a), z) for x, y, z in pts], q * 0.14, CACTO_C_OB, parent=r)
    braco([(0, 0, 0), (0, 0, 1.2), (0.02, 0, 2.35)], 0.15, CACTO_OB)
    braco([(0, 0, 0.95), (0.34, 0, 1.05), (0.42, 0, 1.3), (0.43, 0, 1.95)], 0.105, CACTO_OB)
    braco([(0, 0, 0.7), (-0.32, 0, 0.8), (-0.4, 0, 1.05), (-0.41, 0, 1.6)], 0.105, CACTO_OB)
    return r


def refletor_obra():
    """Refletor de obra num tripé, 0,8 x 0,8 x 2,1 m, aceso, para -Y."""
    _mats_obra(); r = empty("refletor_obra")
    for k in range(3):
        a = PI / 2 + 2 * PI * k / 3; tube([(0, 0, 0.9), (0.4 * math.cos(a), 0.4 * math.sin(a), 0.02)], 0.022, AMAR_OB, parent=r)
    cyl(0.024, 1.25, (0, 0, 1.35), ACO_OB, verts=16, parent=r)
    for s in (-1, 1):
        box((0.34, 0.14, 0.26), (s * 0.21, 0, 2.0), PRETO_OB, bevel=0.03, parent=r); box((0.28, 0.02, 0.2), (s * 0.21, -0.075, 2.0), LUZ_OB, bevel=0.01, parent=r)
    return r


# ---------------- o escritório dos Claudes (2026-12-24) ----------------
def _mats_equipe():
    globals().update(
        TAMPO=E.mat("equipe_tampo", "#d9c3a0", 0.5, coat=0.3),
        FRENTE=E.mat("equipe_frente", "#2f7f86", 0.5, coat=0.3),
        FRISO=E.mat("equipe_friso", "#e2ddd0", 0.55),
        PE=E.mat("equipe_pe", "#23262f", 0.45, coat=0.3),
        PUFE=E.mat("equipe_pufe", "#d9a53f", 0.85, sheen=0.4),
        PUFE2=E.mat("equipe_pufe_costura", "#a87a26", 0.9),
    )


def mesa_claude():
    """Mesa na altura do Claude, 1,3 x 0,62 x 0,5 m. A frente (-Y) é fechada, com um friso claro."""
    _mats_equipe()
    r = empty("mesa_claude")
    box((1.3, 0.62, 0.07), (0, 0, 0.465), TAMPO, bevel=0.028, parent=r)
    box((1.18, 0.07, 0.43), (0, -0.2, 0.215), FRENTE, bevel=0.025, parent=r)
    for s in (-1, 1):
        box((0.07, 0.5, 0.43), (s * 0.56, 0.02, 0.215), FRENTE, bevel=0.025, parent=r)
    box((0.5, 0.06, 0.1), (0, -0.23, 0.24), FRISO, bevel=0.028, parent=r)
    return r


def pufe_redondo():
    """Pufe redondo e baixo onde o Claude sobe, 1,44 de diâmetro x 0,30 m."""
    _mats_equipe()
    r = empty("pufe_redondo")
    cyl(0.72, 0.3, (0, 0, 0.15), PUFE, verts=72, bevel=0.085, seg=8, parent=r)
    torus(0.712, 0.014, (0, 0, 0.15), PUFE2, parent=r)
    return r


# ---------------- a biblioteca (2026-12-25) ----------------
def _mats_biblioteca():
    globals().update(
        NOG=E.mat("biblio_nogueira", "#6d4229", 0.6, coat=0.25),
        NOG_E=E.mat("biblio_nogueira_escura", "#4a2b1b", 0.65, coat=0.2),
        TAMPO=E.mat("biblio_tampo", "#8d5a36", 0.45, coat=0.5),
        FELTRO=E.mat("biblio_feltro", "#2f6b5e", 0.95, sheen=0.3),
        LAT=E.mat("biblio_latao", "#c79a45", 0.32, 0.6),
        ARO=E.mat("biblio_aro", "#e9c266", 0.28, 0.55, coat=0.5),
        FICHA=E.mat("biblio_ficha", "#ece4d2", 0.85),
        FICHA2=E.mat("biblio_ficha_aba", "#d9775f", 0.8),
        FICHA3=E.mat("biblio_ficha_aba2", "#5fa39a", 0.8),
        COURO=E.mat("biblio_couro", "#355c7d", 0.6, coat=0.25),
        COURO2=E.mat("biblio_couro2", "#8c3f3a", 0.6, coat=0.25),
        PRETO=E.mat("biblio_preto", "#22242b", 0.5, coat=0.3),
    )


def balcao_biblioteca():
    """Balcão baixo do bibliotecário, 1,3 x 0,56 x 0,5 m, com o tampo de feltro. Frente para -Y."""
    _mats_biblioteca()
    r = empty("balcao_biblioteca")
    box((1.3, 0.56, 0.07), (0, 0, 0.465), TAMPO, bevel=0.026, parent=r)
    box((1.16, 0.44, 0.43), (0, 0.0, 0.215), NOG, bevel=0.03, parent=r)
    box((1.24, 0.52, 0.08), (0, 0, 0.04), NOG_E, bevel=0.025, parent=r)
    for x in (-0.29, 0.29):  # as almofadas da frente, saltadas
        box((0.44, 0.13, 0.22), (x, -0.27, 0.25), TAMPO, bevel=0.03, parent=r)
    return r


def fichario_biblioteca():
    """A gaveta de fichas, 0,30 x 0,46 x 0,26 m, aberta, com as abas coloridas. Etiqueta em fichario_face."""
    _mats_biblioteca()
    r = empty("fichario_biblioteca")
    box((0.3, 0.46, 0.03), (0, 0, 0.015), NOG_E, bevel=0.008, parent=r)
    for s in (-1, 1):
        box((0.026, 0.46, 0.13), (s * 0.137, 0, 0.08), NOG, bevel=0.008, parent=r)
    box((0.3, 0.03, 0.15), (0, 0.215, 0.09), NOG, bevel=0.01, parent=r)
    box((0.32, 0.036, 0.17), (0, -0.226, 0.09), TAMPO, bevel=0.012, parent=r)
    cyl(0.02, 0.05, (0, -0.262, 0.05), LAT, rot=(PI / 2, 0, 0), verts=24, bevel=0.006, parent=r)
    box((0.236, 0.4, 0.13), (0, 0.0, 0.1), FICHA, bevel=0.006, parent=r)
    for i, (x, m) in enumerate(((-0.07, FICHA2), (0.0, FICHA3), (0.07, ARO), (-0.07, FICHA3))):  # as fichas que separam os assuntos
        y = -0.15 + i * 0.1
        box((0.236, 0.022, 0.1), (0, y, 0.155), FICHA, bevel=0.005, parent=r)
        box((0.08, 0.024, 0.08), (x, y, 0.22), m, bevel=0.007, parent=r)
    screen((0.17, 0.004, 0.06), (0, -0.247, 0.115), FICHA, r, "fichario_face")
    return r


def oculos_claude():
    """Óculos redondos de bibliotecário para o Claude, 0,72 x 0,05 x 0,34 m. Pivô no meio, frente para -Y."""
    _mats_biblioteca()
    r = empty("oculos_claude")
    for s in (-1, 1):
        torus(0.155, 0.017, (s * 0.2, 0, 0.172), ARO, rot=(PI / 2, 0, 0), parent=r)
        tube([(s * 0.35, 0.0, 0.19), (s * 0.4, 0.004, 0.19), (s * 0.45, 0.03, 0.19), (s * 0.49, 0.08, 0.19), (s * 0.513, 0.15, 0.19), (s * 0.517, 0.3, 0.19)], 0.014, ARO, parent=r)
    tube([(-0.048 + 0.096 * k / 10, 0, 0.185 + 0.022 * math.sin(PI * k / 10)) for k in range(11)], 0.014, ARO, parent=r)
    return r


def livros_degrau():
    """Dois livros enormes empilhados onde o Claude sobe, 1,3 x 0,86 x 0,30 m."""
    _mats_biblioteca()
    r = empty("livros_degrau")
    for z, w, d, m, a in ((0.0, 1.3, 0.86, COURO, 0.0), (0.15, 1.2, 0.8, COURO2, 0.05)):
        for k in (0.0125, 0.1375):
            box((w, d, 0.025), (0, 0, z + k), m, bevel=0.01, parent=r, rot=(0, 0, a))
        box((w - 0.09, d - 0.1, 0.1), (0.0, 0.0, z + 0.075), FICHA, bevel=0.01, parent=r, rot=(0, 0, a))
        box((0.06, d, 0.148), (-(w / 2 - 0.03) * math.cos(a), -(w / 2 - 0.03) * math.sin(a), z + 0.075), m, bevel=0.028, parent=r, rot=(0, 0, a))
    return r


def escada_biblioteca():
    """Escada de rodinhas, 1,16 x 0,75 x 2,7 m, com a plataforma a 0,72 m, onde o Claude fica. Encosta na estante, para +Y."""
    _mats_biblioteca()
    r = empty("escada_biblioteca")
    for s in (-1, 1):
        x = s * 0.55
        tube([(x, -0.36, 0.1), (x, 0.36, 2.62)], 0.034, NOG, parent=r)
        tube([(x, -0.36, 0.1), (x, -0.36, 0.7)], 0.03, NOG, parent=r)
        cyl(0.085, 0.05, (x, -0.36, 0.085), PRETO, rot=(0, PI / 2, 0), verts=28, bevel=0.014, parent=r)
        cyl(0.035, 0.07, (x, -0.36, 0.085), LAT, rot=(0, PI / 2, 0), verts=20, bevel=0.008, parent=r)
        cyl(0.045, 0.1, (x, 0.36, 2.62), LAT, rot=(0, PI / 2, 0), verts=24, bevel=0.01, parent=r)
    for z in (0.34, 1.12, 1.52, 1.92, 2.32):
        y = -0.36 + 0.72 * (z - 0.1) / 2.52
        box((1.1, 0.13, 0.05), (0, y, z), TAMPO, bevel=0.014, parent=r)
    box((1.18, 0.84, 0.06), (0, -0.28, 0.69), TAMPO, bevel=0.022, parent=r)
    return r


# ---------------- a portaria (2026-12-25) ----------------
def _mats_portaria():
    globals().update(
        PT_AZUL=E.mat("port_azul", "#22365f", 0.7, sheen=0.3),
        PT_AZUL_E=E.mat("port_azul_escuro", "#16233f", 0.6, coat=0.2),
        PT_OURO=E.mat("port_ouro", "#e0b04a", 0.3, 0.6, coat=0.4),
        PT_VERNIZ=E.mat("port_verniz", "#14161d", 0.22, coat=0.8),
        PT_AMAR=E.mat("port_amarelo", "#efb535", 0.42, coat=0.5),
        PT_CINZA=E.mat("port_cinza", "#3a404c", 0.55, coat=0.2),
        PT_MAD=E.mat("port_madeira", "#a06a3e", 0.45, coat=0.5),
        PT_PAINEL=E.mat("port_painel", "#2c4a78", 0.6, coat=0.3),
        PT_CREME=E.mat("port_creme", "#e6dcc6", 0.5, coat=0.4),
        PT_TELA=E.mat("port_visor", "#10151c", 0.4),
        PT_LUZ=E.mat("port_luz", "#ffe0a0", 0.4),
        PT_BOTAO=E.mat("port_botao", "#c9c2b2", 0.5),
        PT_VERM=E.mat("port_vermelho", "#d1463c", 0.4, coat=0.5),
    )


def quepe_porteiro():
    """Quepe de porteiro (vai em cima do Claude, em y 1,0), 0,98 x 1,0 x 0,36 m. Aba para -Y."""
    _mats_portaria()
    r = empty("quepe_porteiro")
    cyl(0.36, 0.13, (0, 0.02, 0.065), PT_AZUL_E, verts=64, bevel=0.012, parent=r)
    cyl(0.366, 0.05, (0, 0.02, 0.05), PT_OURO, verts=64, bevel=0.014, parent=r)
    # a copa: abre para cima e cai um pouco para trás, mais alta na frente
    o = cyl(0.37, 0.13, (0, 0.03, 0.185), PT_AZUL, r2=0.485, verts=64, bevel=0.03, parent=r); o.rotation_euler = (0.1, 0, 0)
    o = cyl(0.485, 0.07, (0, 0.036, 0.275), PT_AZUL, r2=0.44, verts=64, bevel=0.03, parent=r); o.rotation_euler = (0.1, 0, 0)
    torus(0.478, 0.011, (0, 0.033, 0.246), PT_OURO, rot=(0.1, 0, 0), parent=r)
    # a aba de verniz: meia-lua que desce para a frente
    n = 24
    fora = [(0.365 * math.cos(PI + PI * k / n), 0.02 + 0.62 * math.sin(PI + PI * k / n)) for k in range(n + 1)]
    v = [(x, y, 0.035 - 0.085 * max(0.0, (-y - 0.3) / 0.3) ** 1.4 + dz) for dz in (-0.022, 0.022) for x, y in fora]
    m = len(fora)
    f = [tuple(range(m - 1, -1, -1)), tuple(range(m, 2 * m))] + [(i, (i + 1) % m, m + (i + 1) % m, m + i) for i in range(m)]
    me = bpy.data.meshes.new("aba"); me.from_pydata(v, [], f); me.update()
    o = bpy.data.objects.new("aba", me); bpy.context.scene.collection.objects.link(o)
    E.active(o); bpy.ops.object.mode_set(mode="EDIT"); bpy.ops.mesh.select_all(action="SELECT"); bpy.ops.mesh.normals_make_consistent(inside=False); bpy.ops.object.mode_set(mode="OBJECT")
    E.finish(o, PT_VERNIZ, 0.01, 3, smooth_angle=50, parent=r, name="quepe_aba")
    # o cordão e o emblema (uma chave numa placa redonda)
    tube([(0.35 * math.cos(a), 0.02 + 0.372 * math.sin(a), 0.125 - 0.012 * math.sin(-a * 1.0)) for a in [PI + PI * k / 24 for k in range(25)]], 0.013, PT_OURO, parent=r)
    cyl(0.088, 0.045, (0, -0.415, 0.2), PT_OURO, rot=(PI / 2 - 0.42, 0, 0), verts=40, bevel=0.012, parent=r)
    g = empty("quepe_chave", (0, -0.443, 0.21), r); g.rotation_euler = (-0.42, 0, 0)
    torus(0.026, 0.01, (0, 0, 0.026), PT_AZUL_E, rot=(PI / 2, 0, 0), parent=g)
    box((0.017, 0.018, 0.075), (0, 0, -0.03), PT_AZUL_E, bevel=0.004, parent=g)
    box((0.032, 0.018, 0.015), (0.014, 0, -0.056), PT_AZUL_E, bevel=0.004, parent=g)
    return r


def cancela_base():
    """A caixa da cancela, 0,42 x 0,36 x 1,12 m. Visor em cancela_visor_tela, frente para -Y; o braço (três.js) gira a 0,80 m."""
    _mats_portaria()
    r = empty("cancela_base")
    box((0.5, 0.44, 0.1), (0, 0, 0.05), PT_CINZA, bevel=0.025, parent=r)
    box((0.4, 0.32, 0.9), (0, 0, 0.53), PT_AMAR, bevel=0.045, seg=5, parent=r)
    box((0.44, 0.36, 0.1), (0, 0, 1.0), PT_CINZA, bevel=0.03, parent=r)
    screen((0.34, 0.012, 0.3), (0, -0.166, 0.42), PT_TELA, r, "cancela_visor_tela")
    cyl(0.085, 0.04, (0, 0, 1.06), PT_CINZA, verts=32, bevel=0.01, parent=r)
    p = empty("cancela_luz", (0, 0, 0), r)
    E.dome(0.078, (0, 0, 1.075), PT_LUZ, scale=(1, 1, 1.15), parent=p)
    cyl(0.1, 0.09, (0, -0.19, 0.8), PT_CINZA, rot=(PI / 2, 0, 0), verts=36, bevel=0.016, parent=r)
    return r


def balcao_portaria():
    """Balcão do porteiro, 1,4 x 0,56 x 0,52 m, com a frente lisa (os bilhetes são colados nela). Frente para -Y."""
    _mats_portaria()
    r = empty("balcao_portaria")
    box((1.4, 0.56, 0.07), (0, 0, 0.485), PT_MAD, bevel=0.026, parent=r)
    box((1.28, 0.46, 0.45), (0, 0.0, 0.225), PT_PAINEL, bevel=0.03, parent=r)
    box((1.36, 0.54, 0.07), (0, 0, 0.035), PT_AZUL_E, bevel=0.025, parent=r)
    return r


def interfone_portaria():
    """Interfone de mesa, 0,30 x 0,26 x 0,16 m, com o gancho e as teclas."""
    _mats_portaria()
    r = empty("interfone_portaria")
    box((0.3, 0.25, 0.07), (0, 0, 0.035), PT_CREME, bevel=0.022, parent=r)
    for i in range(3):
        for k in range(3):
            box((0.036, 0.034, 0.024), (0.02 + i * 0.05, -0.065 + k * 0.05, 0.078), (PT_VERM if i == 2 and k == 0 else PT_BOTAO), bevel=0.008, parent=r)
    tube([(-0.09, -0.11 + 0.22 * k / 10, 0.105 + 0.02 * math.sin(PI * k / 10)) for k in range(11)], 0.024, PT_CINZA, parent=r)
    for s in (-1, 1):
        sphere(0.042, (-0.09, s * 0.105, 0.098), PT_CINZA, scale=(1, 0.8, 0.8), sub=3, parent=r)
    return r


# ---------------- a cozinha (2026-12-25) ----------------
def _mats_cozinha():
    globals().update(
        GEL=E.mat("coz_geladeira", "#8fc4b7", 0.42, coat=0.6), GEL_D=E.mat("tinta_coz_forro", "#e6ecea", 0.5), GEL_P=E.mat("coz_prateleira", "#b9d6da", 0.25, coat=0.6),
        CROMO=E.mat("coz_cromo", "#c9cdd2", 0.25, 0.8), POTE=E.mat("coz_pote", "#ee8326", 0.4, coat=0.5), POTE_D=E.mat("coz_pote_dentro", "#a8520f", 0.7), TAMPA=E.mat("coz_tampa", "#eadfca", 0.5, coat=0.4),
        LIXO=E.mat("coz_lixo", "#5d6b7a", 0.4, 0.35, coat=0.3), LIXO_D=E.mat("coz_lixo_dentro", "#20262e", 0.85), PAN=E.mat("coz_panela", "#c43d34", 0.35, coat=0.8), PAN_D=E.mat("coz_panela_dentro", "#3a3f47", 0.5, 0.3),
        CABO=E.mat("coz_cabo", "#25282e", 0.55), TAMPO=E.mat("coz_tampo", "#c08a55", 0.65), CORPO=E.mat("coz_corpo", "#28505c", 0.55, coat=0.3), RIPA=E.mat("tinta_coz_ripa", "#1b3a44", 0.7),
        MAR=E.mat("coz_marmita", "#3f8f84", 0.45, coat=0.5), MAR_D=E.mat("coz_marmita_dentro", "#1f4a45", 0.7), CART=E.mat("coz_pasta", "#e0a93c", 0.65), CART_D=E.mat("coz_pasta_dentro", "#8d621b", 0.8), SINO=E.mat("coz_sino", "#e3b04b", 0.28, 0.6),
    )


def geladeira():
    """Geladeira retrô OCA, 1,30 x 0,80 x 2,15 m: três prateleiras (apoio a 0,40, 0,95 e 1,50 m), a lâmpada e a porta em
    geladeira_porta (rotação y de 0 a -1,95 abre). A frente da porta tem um painel em geladeira_tela."""
    _mats_cozinha()
    r = empty("geladeira"); W, D, H, e = 1.3, 0.8, 2.15, 0.07; meio = 0.36 + (H - 0.42) / 2
    box((W, D, 0.36), (0, 0, 0.21), GEL, bevel=0.05, parent=r)
    for s in (-1, 1):
        box((e, D, H - 0.3), (s * (W - e) / 2, 0, meio), GEL, bevel=0.03, parent=r)
        box((0.012, D - 0.1, 1.69), (s * (W / 2 - e - 0.006), 0, 1.2), GEL_D, bevel=0.003, parent=r)
        cyl(0.05, 0.04, (s * 0.5, -0.28, 0.02), CABO, verts=18, bevel=0.008, parent=r)
    box((W, D, 0.12), (0, 0, H - 0.06), GEL, bevel=0.055, parent=r)
    box((W - 0.02, 0.06, H - 0.3), (0, D / 2 - 0.03, meio), GEL, bevel=0.02, parent=r)
    box((W - 2 * e, 0.02, 1.69), (0, D / 2 - 0.07, 1.2), GEL_D, bevel=0.004, parent=r)
    box((W - 2 * e, D - 0.1, 0.02), (0, 0, 2.03), GEL_D, bevel=0.004, parent=r)
    box((W - 2 * e, D - 0.06, 0.03), (0, 0, 0.385), GEL_D, bevel=0.006, parent=r)
    for z in (0.935, 1.485):
        box((W - 2 * e, D - 0.12, 0.03), (0, 0.02, z), GEL_P, bevel=0.008, parent=r)
    cyl(0.09, 0.03, (0, 0.05, 2.005), E.mat("tinta_coz_lampada", "#fff3d6", 0.4, emit="#fff0cc", emit_k=2.2), verts=28, bevel=0.01, parent=r)
    p = pivot("geladeira_porta", (-W / 2 + 0.02, -D / 2, 0), r); y = -D / 2 - 0.0555
    adopt(box((W, 0.11, 1.75), (0, y, 1.265), GEL, bevel=0.05, seg=5), p)
    adopt(box((W - 0.2, 0.012, 1.55), (0, -D / 2 - 0.006, 1.265), GEL_D, bevel=0.003), p)
    adopt(tube([(0.545, y - 0.05, 1.05), (0.545, y - 0.13, 1.08), (0.545, y - 0.13, 1.46), (0.545, y - 0.05, 1.49)], 0.024, CROMO), p)
    adopt(screen((0.9, 0.004, 1.12), (-0.06, y - 0.057, 1.36), E.TELA, r, "geladeira_tela"), p)
    return r


def pote_comida():
    """Pote de plástico OCO, 0,36 x 0,30 x 0,27 m. Tampa em pote_comida_tampa (rotação x negativa abre), etiqueta em pote_comida_face."""
    _mats_cozinha()
    r = empty("pote_comida")
    cuba(0.36, 0.30, 0.235, 0.06, 0.016, POTE, POTE_D, r, "pc", afina=0.012, reta=True)
    p = pivot("pote_comida_tampa", (0, 0.15, 0.235), r)
    adopt(tampa_rente(0.36, 0.30, 0.06, 0.038, 0.235, TAMPA), p)
    screen((0.27, 0.004, 0.155), (0, -0.1485, 0.122), E.PAPEL, r, "pote_comida_face")
    return r


def lixeira():
    """Lixeira de pedal OCA, 0,64 de boca x 0,70 m. Tampa em lixeira_tampa (rotação x de 0 a -1,7 abre para trás)."""
    _mats_cozinha()
    r = empty("lixeira")
    cuba(0.64, 0.64, 0.62, 0.32, 0.03, LIXO, LIXO_D, r, "lx", z0=0.03, afina=0.04, n=12)
    cyl(0.27, 0.05, (0, 0, 0.025), CABO, verts=48, bevel=0.012, parent=r)
    p = pivot("lixeira_tampa", (0, 0.33, 0.64), r)
    adopt(cyl(0.33, 0.05, (0, 0, 0.675), CROMO, verts=48, bevel=0.02), p)
    box((0.16, 0.16, 0.035), (0, -0.33, 0.05), CABO, bevel=0.012, parent=r)
    return r


def panela():
    """Panela OCA esmaltada, 0,66 de boca x 0,34 m, com alças. O caldo é o disco panela_caldo (mude a altura para encher)."""
    _mats_cozinha()
    r = empty("panela")
    cuba(0.66, 0.66, 0.34, 0.33, 0.022, PAN, PAN_D, r, "pn", afina=0.02, n=12)
    for s in (-1, 1):
        tube([(s * 0.32, -0.09, 0.26), (s * 0.42, -0.08, 0.27), (s * 0.44, 0, 0.272), (s * 0.42, 0.08, 0.27), (s * 0.32, 0.09, 0.26)], 0.02, CABO, parent=r)
    cyl(0.302, 0.01, (0, 0, 0.17), E.mat("tinta_coz_caldo", "#f0a04a", 0.35, emit="#e8801e", emit_k=0.35), verts=48, bevel=0.002, parent=r, name="panela_caldo")
    return r


def ilha_cozinha():
    """Ilha, 3,40 x 0,90 m, tampo a 0,75 m, com o fogão embutido à esquerda (x -0,95) no nó ilha_fogao: a panela apoia a 0,82 m."""
    _mats_cozinha()
    r = empty("ilha_cozinha"); X = -0.95
    box((3.2, 0.72, 0.68), (0, 0.02, 0.34), CORPO, bevel=0.02, parent=r)
    for k in range(1, 11):
        box((0.014, 0.004, 0.6), (-1.6 + k * 0.291, -0.342, 0.34), RIPA, bevel=0.0015, seg=1, parent=r)
    box((3.4, 0.9, 0.07), (0, 0, 0.715), TAMPO, bevel=0.025, parent=r)
    p = pivot("ilha_fogao", (X, 0, 0.75), r)
    adopt(box((0.86, 0.72, 0.004), (X, 0, 0.751), E.mat("tinta_coz_vidro", "#17191e", 0.25), bevel=0.0015, seg=1), p)
    adopt(cyl(0.13, 0.03, (X, 0, 0.766), E.mat("tinta_coz_boca", "#3a3e47", 0.5), verts=32, bevel=0.01), p)
    for a in range(4):
        t = math.radians(45 + a * 90)
        adopt(box((0.24, 0.024, 0.03), (X + 0.25 * math.cos(t), 0.25 * math.sin(t), 0.805), CABO, bevel=0.008, rot=(0, 0, t)), p)
        adopt(cyl(0.014, 0.06, (X + 0.35 * math.cos(t), 0.35 * math.sin(t), 0.78), CABO, verts=12, bevel=0.004), p)
    return r


def bancada_cozinha():
    """Bancada do fundo, 2,46 x 0,66 x 0,93 m, com os vãos das portas pintados e puxadores dourados."""
    _mats_cozinha()
    r = empty("bancada_cozinha")
    box((2.4, 0.58, 0.88), (0, 0.02, 0.44), E.mat("coz_armario", "#2f6b72", 0.6, coat=0.25), bevel=0.02, seg=3, parent=r)
    for k in range(4):
        x = -0.9 + k * 0.6
        if k:
            box((0.014, 0.004, 0.76), (x - 0.3, -0.272, 0.48), RIPA, bevel=0.0015, seg=1, parent=r)
        cyl(0.016, 0.16, (x + (0.21 if k % 2 else -0.21), -0.31, 0.68), SINO, verts=12, bevel=0.005, parent=r)
    box((2.46, 0.66, 0.05), (0, 0, 0.905), TAMPO, bevel=0.012, seg=3, parent=r)
    return r


def marmita():
    """Marmita OCA de dois vãos, 0,46 x 0,34 x 0,25 m. Tampa em marmita_tampa (rotação x negativa abre), etiqueta em marmita_face."""
    _mats_cozinha()
    r = empty("marmita")
    cuba(0.46, 0.34, 0.2, 0.05, 0.018, MAR, MAR_D, r, "mm", afina=0.008, reta=True)
    box((0.014, 0.302, 0.14), (0, 0, 0.09), MAR, bevel=0.004, parent=r)
    p = pivot("marmita_tampa", (0, 0.17, 0.2), r)
    adopt(tampa_rente(0.46, 0.34, 0.05, 0.046, 0.2, TAMPA), p)
    screen((0.33, 0.004, 0.14), (0, -0.1715, 0.102), E.PAPEL, r, "marmita_face")
    return r


def avental_claude():
    """Avental para o Claude, 0,76 x 0,05 x 0,27 m: o pano liso e a faixa da cintura. Sem contorno (tinta_*), porque encosta no corpo."""
    r = empty("avental_claude")
    box((0.722, 0.035, 0.252), (0, 0, 0.126), E.mat("tinta_coz_avental", "#ece4d4", 0.9, sheen=0.3), bevel=0.016, parent=r)
    box((0.756, 0.045, 0.049), (0, 0, 0.242), E.mat("tinta_coz_faixa", "#2f7f78", 0.8, sheen=0.3), bevel=0.016, parent=r)
    return r


def chapeu_chef():
    """Chapéu de cozinheiro para o Claude, 0,64 x 0,5 m: a faixa e os gomos."""
    r = empty("chapeu_chef"); P = E.mat("coz_chapeu", "#ebe7df", 0.8, sheen=0.25)
    cyl(0.27, 0.16, (0, 0, 0.08), P, verts=40, bevel=0.03, parent=r)
    for k in range(7):
        a = 2 * PI * k / 7
        sphere(0.17, (math.cos(a) * 0.15, math.sin(a) * 0.15, 0.3), P, scale=(1, 1, 0.92), parent=r)
    sphere(0.2, (0, 0, 0.36), P, scale=(1, 1, 0.9), parent=r)
    return r


def pasta_aberta():
    """Pasta de papel OCA em pé, 0,92 x 0,33 x 0,72 m, com a orelha e a frente mais baixa: as folhas saem de dentro. Etiqueta em pasta_aberta_face."""
    _mats_cozinha()
    r = empty("pasta_aberta"); L, Q = 0.92, 0.30
    box((L, 0.03, 0.64), (0, Q / 2, 0.32), CART, bevel=0.012, parent=r)
    box((0.34, 0.03, 0.12), (-0.24, Q / 2, 0.66), CART, bevel=0.012, parent=r)
    box((L, 0.03, 0.46), (0, -Q / 2, 0.23), CART, bevel=0.012, parent=r)
    for s in (-1, 1):
        box((0.02, Q - 0.02, 0.44), (s * (L / 2 - 0.012), 0, 0.22), CART_D, bevel=0.004, parent=r)
    box((L - 0.03, Q - 0.02, 0.02), (0, 0, 0.012), CART_D, bevel=0.004, parent=r)
    screen((0.72, 0.004, 0.24), (0, -Q / 2 - 0.0165, 0.24), E.PAPEL, r, "pasta_aberta_face")
    return r


def despertador():
    """Despertador de dois sinos, 0,60 x 0,26 x 0,76 m. O mostrador é o quadrado despertador_face, dentro do círculo creme."""
    _mats_cozinha()
    r = empty("despertador")
    cyl(0.29, 0.2, (0, 0, 0.36), E.mat("coz_despertador", "#d8483c", 0.4, coat=0.7), rot=(PI / 2, 0, 0), verts=56, bevel=0.03, parent=r)
    cyl(0.245, 0.012, (0, -0.1, 0.36), E.mat("tinta_coz_mostrador", "#ece4d4", 0.8), rot=(PI / 2, 0, 0), verts=56, bevel=0.003, parent=r)
    screen((0.345, 0.004, 0.345), (0, -0.1075, 0.36), E.mat("tinta_coz_mostrador", "#ece4d4", 0.8), r, "despertador_face")
    for s in (-1, 1):
        dome(0.13, (s * 0.17, 0, 0.62), SINO, scale=(1, 1, 0.8), parent=r)
        cyl(0.02, 0.1, (s * 0.16, 0, 0.6), CABO, verts=14, bevel=0.004, parent=r)
        cyl(0.03, 0.16, (s * 0.19, 0, 0.07), CABO, verts=16, bevel=0.01, parent=r, rot=(0, -s * 0.35, 0))
    cyl(0.028, 0.09, (0, 0, 0.72), CABO, rot=(0, PI / 2, 0), verts=16, bevel=0.01, parent=r)
    cyl(0.014, 0.12, (0, 0, 0.66), CABO, verts=12, bevel=0.003, parent=r)
    return r


# ---------------- a feira livre (2026-12-26) ----------------
def _mats_feira():
    globals().update(
        FE_TAB=E.mat("feira_tabua", "#c08a52", 0.8),
        FE_TAB2=E.mat("feira_tabua_clara", "#d19d63", 0.8),
        FE_TABE=E.mat("feira_tabua_escura", "#8a5a34", 0.85),
        FE_FUNDO=E.mat("feira_fundo", "#2c5a46", 0.8),
        FE_TA=E.mat("toldo_a", "#2f8f5b", 0.7),
        FE_TB=E.mat("toldo_b", "#efe6d0", 0.7),
        FE_FERRO=E.mat("feira_ferro", "#59616b", 0.4, 0.5),
        FE_VERM=E.mat("balanca_vermelho", "#c8382f", 0.35, coat=0.7),
        FE_PRATO=E.mat("balanca_prato", "#d9b25a", 0.3, 0.6, coat=0.4),
        FE_PRATOE=E.mat("balanca_prato_dentro", "#a9843c", 0.4, 0.4),
        FE_VISOR=E.mat("balanca_visor", "#101418", 0.4),
        FE_LONA=E.mat("sacola_lona", "#efe2c2", 0.9),
        FE_LONAE=E.mat("sacola_dentro", "#8d7a58", 0.95),
        FE_FV=E.mat("tinta_sacola_verde", "#2f8f5b", 0.85),
        FE_FL=E.mat("tinta_sacola_laranja", "#e2762c", 0.85),
        FE_LAMINA=E.mat("facao_lamina", "#cfd6dc", 0.22, 0.75, coat=0.5),
        FE_CABO=E.mat("facao_cabo", "#6b3f22", 0.6, coat=0.3),
    )


def caixote_feira():
    """Caixote de feira OCO, 0,58 x 0,38 x 0,25 m: fundo, quatro lados de duas tábuas com vão de 5 cm e cantoneiras por dentro."""
    _mats_feira()
    r = empty("caixote_feira")
    W, D, H, t = 0.58, 0.38, 0.25, 0.02
    box((W, D, 0.02), (0, 0, 0.01), FE_TABE, bevel=0.005, parent=r)
    for k, z in enumerate((0.07, 0.2)):
        m = FE_TAB if k else FE_TAB2
        for s in (-1, 1):
            box((W, t, 0.1), (0, s * (D / 2 - t / 2), z), m, bevel=0.006, parent=r)
            box((t, D - 2 * t, 0.1), (s * (W / 2 - t / 2), 0, z), m, bevel=0.006, parent=r)
    for sx in (-1, 1):
        for sy in (-1, 1):
            box((0.035, 0.035, H - 0.02), (sx * (W / 2 - t - 0.0175), sy * (D / 2 - t - 0.0175), 0.02 + (H - 0.02) / 2), FE_TABE, bevel=0.005, parent=r)
    return r


def balanca_feira():
    """Balança de dois pratos, 1,12 x 0,3 x 0,5 m. A viga gira em balanca_viga (z); os pratos, em balanca_pratoE/D, ficam na horizontal com o giro contrário.
    Pratos ocos, com fundo. O mostrador é balanca_visor_tela."""
    _mats_feira()
    r = empty("balanca_feira")
    box((0.42, 0.26, 0.06), (0, 0, 0.03), FE_VERM, bevel=0.025, parent=r)
    box((0.3, 0.17, 0.2), (0, 0, 0.15), FE_VERM, bevel=0.04, parent=r)
    cyl(0.035, 0.2, (0, 0, 0.33), FE_FERRO, verts=32, bevel=0.008, parent=r)
    screen((0.25, 0.012, 0.13), (0, -0.088, 0.155), FE_VISOR, r, "balanca_visor_tela")
    v = empty("balanca_viga", (0, 0, 0.42), r)
    box((0.76, 0.05, 0.05), (0, 0, 0), FE_VERM, bevel=0.018, parent=v)
    cyl(0.055, 0.085, (0, 0, 0), FE_PRATO, rot=(PI / 2, 0, 0), verts=36, bevel=0.012, parent=v)
    for s, n in ((-1, "E"), (1, "D")):
        p = empty("balanca_prato" + n, (s * 0.36, 0, 0), v)
        cyl(0.02, 0.06, (0, 0, 0.045), FE_FERRO, verts=20, bevel=0.004, parent=p)
        cuba(0.4, 0.3, 0.065, 0.149, 0.014, FE_PRATO, FE_PRATOE, p, "prato" + n, z0=0.07, afina=0.045)
    return r


def _faixa_pintada(w, d, r, z0, z1, m, parent):
    """Pintura em volta da sacola: um anel sem tampa, 1,5 mm para fora."""
    import bmesh
    bm = bmesh.new()
    a, b = [[bm.verts.new(p) for p in E.anel_redondo(w + 0.003, d + 0.003, r, z, 7)] for z in (z0, z1)]
    n = len(a)
    for i in range(n):
        bm.faces.new((a[i], a[(i + 1) % n], b[(i + 1) % n], b[i]))
    me = bpy.data.meshes.new("faixa"); bm.to_mesh(me); bm.free()
    o = bpy.data.objects.new("faixa", me); bpy.context.scene.collection.objects.link(o)
    E.finish(o, m, 0, smooth_angle=40, parent=parent, name="faixa")


def sacola_feira():
    """Sacola de feira listrada, OCA, 0,5 x 0,28 x 0,46 m, mais as alças (a de trás vai até 0,58). O fundo fica em z 0,012."""
    _mats_feira()
    r = empty("sacola_feira")
    W, D, H, R = 0.5, 0.28, 0.46, 0.06
    cuba(W, D, H, R, 0.012, FE_LONA, FE_LONAE, r, "sacola")
    for k, (z0, z1) in enumerate(((0.045, 0.115), (0.15, 0.185), (0.22, 0.29), (0.325, 0.36))):
        _faixa_pintada(W, D, R, z0, z1, FE_FL if k % 2 else FE_FV, r)
    # a alça da frente caída por fora, para não tapar o que está dentro; a de trás, de pé
    P = [PI * k / 20 for k in range(21)]
    tube([(0.13 * math.cos(a), -(D / 2 + 0.013 + 0.008 * math.sin(a)), 0.435 - 0.13 * math.sin(a)) for a in P], 0.012, FE_FV, parent=r)
    tube([(0.13 * math.cos(a), D / 2 + 0.013, 0.42 + 0.15 * math.sin(a)) for a in P], 0.012, FE_FV, parent=r)
    return r


def facao_feira():
    """Facão, 0,62 m, em pé com a ponta para baixo: lâmina em z 0 a 0,42 e o cabo em cima. O fio olha para -X."""
    _mats_feira()
    r = empty("facao_feira")
    extrude([(0.07, 0.42), (-0.07, 0.42), (-0.085, 0.1), (-0.05, 0.02), (0.02, 0.0), (0.07, 0.06)], -0.009, 0.009, FE_LAMINA, bevel=0.007, parent=r, name="facao_lamina")
    box((0.17, 0.05, 0.035), (0, 0, 0.43), FE_FERRO, bevel=0.012, parent=r)
    box((0.075, 0.05, 0.18), (0.015, 0, 0.53), FE_CABO, bevel=0.022, parent=r)
    for z in (0.49, 0.57):
        cyl(0.011, 0.056, (0.015, 0, z), FE_PRATO, rot=(PI / 2, 0, 0), verts=16, bevel=0.003, parent=r)
    return r


def barraca_feira():
    """Um lado da barraca, 4,2 x 1,25 x 2,75 m, aberto para -Y, com o fundo em y 0. Três degraus de caixote: o piso de cada um em
    z 0,42 / 0,95 / 1,48 e y -0,66 / -0,44 / -0,22. As cores do toldo são toldo_a e toldo_b; o fundo é feira_fundo."""
    _mats_feira()
    r = empty("barraca_feira")
    box((4.0, 0.06, 2.45), (0, -0.03, 1.225), FE_FUNDO, bevel=0.02, parent=r)
    for s in (-1, 1):
        cyl(0.04, 2.5, (s * 1.98, -0.92, 1.25), FE_TABE, verts=24, bevel=0.008, parent=r)
        box((0.08, 0.9, 0.08), (s * 1.98, -0.47, 2.46), FE_TABE, bevel=0.02, parent=r)
    n = 5
    for k in range(3):
        z = 0.42 + 0.53 * k; y = -0.66 + 0.22 * k
        box((3.86, 0.44, 0.04), (0, y, z - 0.02), FE_TABE, bevel=0.012, parent=r)
        box((3.86, 0.03, 0.105), (0, y - 0.21, z + 0.052), FE_TAB2, bevel=0.01, parent=r)
        box((3.86, 0.03, 0.08), (0, y - 0.21, z + 0.2), FE_TAB, bevel=0.01, parent=r)
        for i in range(n + 1):
            box((0.06, 0.4, 0.25), (-1.9 + 3.8 * i / n, y - 0.02, z + 0.125), FE_TABE, bevel=0.012, parent=r)
    box((3.9, 0.06, 0.4), (0, -0.84, 0.2), FE_TABE, bevel=0.02, parent=r)
    n = 14
    for k in range(n):  # o toldo: gomos listrados que descem para a frente
        w = 4.2 / n; x = -2.1 + w * (k + 0.5); m = FE_TA if k % 2 == 0 else FE_TB
        box((w, 1.16, 0.045), (x, -0.56, 2.56), m, bevel=0.012, parent=r, rot=(0.34, 0, 0))
        box((w, 0.035, 0.14), (x, -1.105, 2.31), m, bevel=0.01, parent=r)
        cyl(w / 2 - 0.002, 0.034, (x, -1.105, 2.24), m, rot=(PI / 2, 0, 0), verts=24, bevel=0.01, parent=r)
    return r


# ---------------- o palco de investidores (2026-12-27) ----------------
def _mats_palco():
    globals().update(
        PI_COURO=E.mat("inv_couro", "#1f6a58", 0.42, coat=0.35), PI_COUROE=E.mat("inv_couro_escuro", "#17503f", 0.5, coat=0.25),
        PI_OURO=E.mat("inv_ouro", "#d9a846", 0.28, 0.75), PI_MOGNO=E.mat("inv_mogno", "#5a2f22", 0.5, coat=0.4),
        PI_MOTO=E.mat("moto_vermelho", "#d23b34", 0.32, coat=0.8), PI_MOTOE=E.mat("moto_escuro", "#23252d", 0.6), PI_CROMO=E.mat("moto_cromo", "#b9c0c8", 0.25, 0.8),
        PI_PNEU=E.mat("moto_pneu", "#1b1c21", 0.9), PI_BAU=E.mat("moto_bau", "#f2b631", 0.45, coat=0.5), PI_BAUD=E.mat("moto_bau_dentro", "#7d5a16", 0.8),
        PI_JAQ=E.mat("piloto_jaqueta", "#2f5fae", 0.75, sheen=0.3), PI_JEANS=E.mat("piloto_calca", "#2a3346", 0.85, sheen=0.3), PI_CASCO=E.mat("piloto_casco", "#f2efe6", 0.3, coat=0.9),
        PI_VIS=E.mat("piloto_visor", "#14161d", 0.12, coat=1.0), PI_LUVA=E.mat("piloto_luva", "#1d1f26", 0.8), PI_FAROL=E.mat("moto_farol", "#fff2c9", 0.3, emit="#ffe6a0", emit_k=2.2),
        PI_POTE=E.mat("mf_pote", "#2b2e36", 0.5, coat=0.4), PI_POTED=E.mat("mf_pote_dentro", "#15161b", 0.8), PI_TAMPA=E.mat("mf_tampa", "#7fc05a", 0.4, coat=0.5),
        PI_ARROZ=E.mat("mf_arroz", "#e6dcc0", 0.9), PI_FRANGO=E.mat("mf_frango", "#d08a3e", 0.7), PI_BROC=E.mat("mf_brocolis", "#3f8f3c", 0.9), PI_TALO=E.mat("mf_talo", "#9cc46a", 0.8), PI_CENOURA=E.mat("mf_cenoura", "#ec7a24", 0.6),
        PI_FREEZ=E.mat("frz_branco", "#dfe3e6", 0.35, coat=0.6), PI_FREEZE=E.mat("frz_cinza", "#8b949d", 0.5), PI_FITA=E.mat("frz_fita", "#d8343a", 0.4, coat=0.5),
        PI_PORTA=E.mat("pc_porta", "#c65a2e", 0.55, coat=0.3), PI_BATENTE=E.mat("pc_batente", "#efe4cf", 0.7), PI_CAPACHO=E.mat("pc_capacho", "#6b4a33", 0.95), PI_MURO=E.mat("pc_muro", "#4c6f8f", 0.85),
        PI_CAM=E.mat("tv_corpo", "#3a3d49", 0.5, 0.2), PI_CAME=E.mat("tv_escuro", "#1c1d25", 0.6), PI_LENTE=E.mat("tv_lente", "#0e1522", 0.1, coat=1.0), PI_TALLY=E.mat("tv_luz", "#ff3b30", 0.4, emit="#ff2a1f", emit_k=3.0),
        PI_ACO2=E.mat("palco_aco", "#565b6b", 0.5, 0.5), PI_BOCAL=E.mat("palco_lampada", "#fff0cc", 0.3, emit="#ffe2a0", emit_k=4.0),
        PI_SEDA=E.mat("grav_seda", "#2c4f9e", 0.45, sheen=0.4), PI_SEDAL=E.mat("tinta_grav_listra", "#f0c34a", 0.5),
    )


def poltrona_investidor():
    """A poltrona grande, 1,98 x 1,2 x 2,02 m: encosto alto com botões, braços redondos, assento a 0,5 m e pés dourados. Vão de dentro: 1,48 m."""
    _mats_palco(); r = empty("poltrona_investidor")
    # o encosto: contorno com o alto em arco
    n = 24; top = [(0.93 * math.cos(PI * k / n), 1.5 + 0.5 * math.sin(PI * k / n)) for k in range(n + 1)]
    extrude([(-0.93, 0.16)] + [(0.93, 0.16)] + top[:-1] + [(-0.93, 1.5)], 0.43, 0.68, PI_COUROE, bevel=0.07, parent=r, name="encosto")
    top2 = [(0.8 * math.cos(PI * k / n), 1.47 + 0.42 * math.sin(PI * k / n)) for k in range(n + 1)]
    extrude([(-0.8, 0.45)] + [(0.8, 0.45)] + top2[:-1] + [(-0.8, 1.47)], 0.31, 0.5, PI_COURO, bevel=0.09, parent=r, name="almofada")
    for i, z in enumerate((1.0, 1.28, 1.56)):
        for k in range(-2 + (i % 2), 3):
            x = (k - (0.5 if i % 2 else 0)) * 0.34
            sphere(0.032, (x, 0.312, z), PI_OURO, scale=(1, 0.5, 1), sub=3, parent=r)
    tube([(0.955 * math.cos(PI * k / 40), 0.44, 1.5 + 0.525 * math.sin(PI * k / 40)) for k in range(41)], 0.022, PI_OURO, parent=r)
    # os braços: caixa com o rolo em cima
    for s in (-1, 1):
        box((0.24, 1.0, 0.56), (s * 0.86, -0.02, 0.44), PI_COURO, bevel=0.07, parent=r)
        cyl(0.135, 1.04, (s * 0.86, -0.03, 0.75), PI_COURO, rot=(PI / 2, 0, 0), verts=40, bevel=0.045, parent=r)
        cyl(0.075, 0.03, (s * 0.86, -0.556, 0.75), PI_OURO, rot=(PI / 2, 0, 0), verts=32, bevel=0.012, parent=r)
        for y in (-0.42, 0.5):
            cyl(0.05, 0.16, (s * 0.84, y, 0.08), PI_OURO, verts=24, bevel=0.012, r2=0.07, parent=r)
    box((1.52, 0.96, 0.22), (0, -0.02, 0.27), PI_COUROE, bevel=0.05, parent=r)
    box((1.47, 0.9, 0.17), (0, -0.09, 0.425), PI_COURO, bevel=0.075, seg=6, parent=r)
    return r


def moto_entrega():
    """Moto de entrega com o piloto, 1,95 x 0,66 x 1,86 m, de frente para +X. Rodas em moto_rodaF/T (giram em y do Blender). O baú é OCO, com fundo:
    a tampa é moto_bau_tampa (rotação x negativa abre), o fundo dele é moto_bau_dentro, e o letreiro, moto_bau_face. O piloto é moto_piloto."""
    _mats_palco(); r = empty("moto_entrega")
    for x, n in ((0.68, "F"), (-0.62, "T")):
        p = pivot("moto_roda" + n, (x, 0, 0.27), r)
        for o in (torus(0.2, 0.072, (x, 0, 0.27), PI_PNEU, rot=(PI / 2, 0, 0)), cyl(0.145, 0.07, (x, 0, 0.27), PI_CROMO, rot=(PI / 2, 0, 0), verts=36, bevel=0.015), cyl(0.05, 0.13, (x, 0, 0.27), PI_MOTOE, rot=(PI / 2, 0, 0), verts=24, bevel=0.01)):
            adopt(o, p)
        for k in range(3):
            adopt(box((0.27, 0.085, 0.035), (x, 0, 0.27), PI_MOTOE, bevel=0.012, rot=(0, k * PI / 3, 0)), p)
    # a carenagem: a frente, o assoalho e a traseira
    extrude([(0.36, 0.3), (0.5, 0.3), (0.58, 0.62), (0.5, 1.02), (0.38, 1.02), (0.4, 0.62)], -0.19, 0.19, PI_MOTO, bevel=0.05, parent=r)
    box((0.62, 0.34, 0.1), (0.14, 0, 0.33), PI_MOTOE, bevel=0.035, parent=r)
    extrude([(-0.16, 0.3), (-0.1, 0.72), (-0.3, 0.78), (-0.84, 0.8), (-0.9, 0.62), (-0.62, 0.56), (-0.36, 0.42), (-0.3, 0.3)], -0.17, 0.17, PI_MOTO, bevel=0.05, parent=r)
    box((0.62, 0.32, 0.12), (-0.38, 0, 0.83), PI_MOTOE, bevel=0.05, parent=r)
    n = 14; a = [(0.68 + 0.33 * math.cos(math.radians(20 + 130 * k / n)), 0.27 + 0.33 * math.sin(math.radians(20 + 130 * k / n))) for k in range(n + 1)]
    b = [(0.68 + 0.29 * math.cos(math.radians(150 - 130 * k / n)), 0.27 + 0.29 * math.sin(math.radians(150 - 130 * k / n))) for k in range(n + 1)]
    extrude(a + b, -0.09, 0.09, PI_MOTO, bevel=0.012, parent=r)
    tube([(0.52, 0, 0.72), (0.68, 0, 0.27)], 0.035, PI_CROMO, parent=r)
    sphere(0.1, (0.55, 0, 0.88), PI_FAROL, scale=(0.75, 1, 1), parent=r)
    tube([(0.4, -0.33, 1.1), (0.43, -0.14, 1.06), (0.43, 0.14, 1.06), (0.4, 0.33, 1.1)], 0.024, PI_MOTOE, parent=r)
    cyl(0.045, 0.5, (-0.5, -0.17, 0.36), PI_CROMO, rot=(0, PI / 2 + 0.12, 0), verts=28, bevel=0.012, parent=r)
    # o baú, oco
    cuba(0.6, 0.58, 0.46, 0.05, 0.026, PI_BAU, PI_BAUD, r, "bau", z0=0.9, reta=True)
    box((0.42, 0.3, 0.05), (-0.7, 0, 0.885), PI_MOTOE, bevel=0.015, parent=r)
    for o in list(bpy.data.objects):
        if o.name.startswith("bau_"): o.location.x = -0.7
    t = pivot("moto_bau_tampa", (-0.7, 0.29, 1.36), r)
    o = tampa_rente(0.6, 0.58, 0.05, 0.075, 1.36, PI_BAU); o.location.x = -0.7; bpy.context.view_layer.update(); adopt(o, t)
    empty("moto_bau_dentro", (-0.7, 0, 0.93), r)
    screen((0.5, 0.004, 0.36), (-0.7, -0.292, 1.13), PI_BAU, r, "moto_bau_face")
    # o piloto: pernas no assoalho, mãos no guidão, capacete fechado
    p = empty("moto_piloto", (-0.12, 0, 0.88), r); q = lambda x, y, z: (x + 0.12, y, z - 0.88)
    for s in (-1, 1):
        tube([q(-0.12, s * 0.11, 0.96), q(0.1, s * 0.15, 0.98), q(0.24, s * 0.17, 0.92), q(0.27, s * 0.17, 0.74), q(0.2, s * 0.16, 0.46)], 0.088, PI_JEANS, parent=p)
        box((0.26, 0.13, 0.11), q(0.24, s * 0.16, 0.43), PI_LUVA, bevel=0.045, parent=p)
        tube([q(-0.03, s * 0.23, 1.42), q(0.1, s * 0.3, 1.24), q(0.24, s * 0.3, 1.14), q(0.35, s * 0.27, 1.12)], 0.068, PI_JAQ, parent=p)
        sphere(0.075, q(0.4, s * 0.27, 1.11), PI_LUVA, parent=p)
    extrude([(0.12 - 0.27, 0.04), (0.12 + 0.05, 0.04), (0.12 + 0.13, 0.5), (0.12 + 0.02, 0.62), (0.12 - 0.12, 0.6), (0.12 - 0.24, 0.3)], -0.22, 0.22, PI_JAQ, bevel=0.1, parent=p)
    c = empty("moto_cabeca", q(0.0, 0, 1.6), p)
    sphere(0.245, (0, 0, 0), PI_CASCO, scale=(1.06, 0.98, 1.02), sub=4, parent=c)
    sphere(0.236, (0.045, 0, 0.02), PI_VIS, scale=(1.0, 0.93, 0.62), sub=4, parent=c)
    torus(0.243, 0.018, (0, 0, 0.0), PI_MOTO, rot=(PI / 2, 0, 0), parent=c)
    box((0.12, 0.26, 0.09), (0.19, 0, -0.14), PI_CASCO, bevel=0.04, parent=c)
    return r


def marmita_fit():
    """Marmita fitness OCA, 0,46 x 0,32 x 0,14 m, com a comida dentro (marmita_fit_comida). A tampa é marmita_fit_tampa (rotação x negativa abre); etiqueta em marmita_fit_face."""
    _mats_palco(); r = empty("marmita_fit")
    cuba(0.46, 0.32, 0.13, 0.05, 0.014, PI_POTE, PI_POTED, r, "mf", afina=0.012, reta=True)
    p = pivot("marmita_fit_tampa", (0, 0.16, 0.13), r); adopt(tampa_rente(0.46, 0.32, 0.05, 0.03, 0.13, PI_TAMPA), p)
    screen((0.3, 0.004, 0.085), (0, -0.1605, 0.07), E.PAPEL, r, "marmita_fit_face")
    c = empty("marmita_fit_comida", (0, 0, 0), r)
    sphere(0.1, (-0.12, 0.0, 0.07), PI_ARROZ, scale=(0.9, 1.15, 0.55), sub=3, jitter=0.03, parent=c)
    for k in range(4):
        box((0.052, 0.17, 0.05), (0.0 + k * 0.012, -0.055 + 0.0 * k, 0.05 + 0.0 * k), PI_FRANGO, bevel=0.02, parent=c, rot=(0, 0.35, 0)) if k == 0 else box((0.05, 0.15, 0.05), (0.0 + k * 0.045, -0.05, 0.07), PI_FRANGO, bevel=0.022, parent=c, rot=(0, 0.45, 0.06 * k))
    for x, y in ((0.03, 0.09), (0.1, 0.095), (0.165, 0.085)):
        cyl(0.014, 0.05, (x, y, 0.06), PI_TALO, verts=16, bevel=0.004, parent=c)
        for dx, dy, dz in ((0, 0, 0.03), (0.022, 0.01, 0.018), (-0.022, 0.008, 0.018), (0, -0.022, 0.016)):
            sphere(0.026, (x + dx, y + dy, 0.085 + dz), PI_BROC, sub=2, jitter=0.08, parent=c)
    for k in range(4):
        cyl(0.026, 0.014, (0.185, -0.1 + k * 0.035, 0.085 + 0.004 * k), PI_CENOURA, rot=(0.5, 0.3, 0), verts=20, bevel=0.004, parent=c)
    return r


def freezer_novo():
    """Freezer horizontal fechado, com laço de presente, 1,08 x 0,66 x 1,06 m."""
    _mats_palco(); r = empty("freezer_novo")
    box((1.06, 0.62, 0.68), (0, 0, 0.42), PI_FREEZ, bevel=0.05, parent=r)
    box((1.08, 0.66, 0.13), (0, 0, 0.82), PI_FREEZ, bevel=0.05, parent=r)
    box((0.26, 0.05, 0.05), (0, -0.345, 0.8), PI_FREEZE, bevel=0.018, parent=r)
    for x in (-0.44, 0.44):
        for y in (-0.22, 0.22):
            cyl(0.045, 0.06, (x, y, 0.045), PI_FREEZE, rot=(PI / 2, 0, 0), verts=24, bevel=0.01, parent=r)
    for k in range(4):
        box((0.02, 0.004, 0.14), (-0.42 + k * 0.045, -0.311, 0.22), E.mat("tinta_frz_grade", "#5a626b", 0.8), bevel=0.001, parent=r)
    # a fita: em volta e o laço no alto
    box((0.12, 0.7, 0.012), (0.12, 0, 0.889), E.mat("tinta_frz_fita", "#d8343a", 0.45), bevel=0.003, parent=r)
    box((0.12, 0.006, 0.86), (0.12, -0.334, 0.45), E.mat("tinta_frz_fita", "#d8343a", 0.45), bevel=0.002, parent=r)
    for s in (-1, 1):
        o = torus(0.12, 0.04, (0.12 + s * 0.13, 0, 0.99), PI_FITA, rot=(PI / 2, 0, 0)); o.scale = (1.15, 1.6, 0.8); o.rotation_euler = (0, s * -0.35, 0); o.parent = r
    sphere(0.062, (0.12, 0, 0.965), PI_FITA, scale=(1, 1.1, 0.9), parent=r)
    return r


def porta_cliente():
    """Uma porta de casa com batente, um pedaço de parede, degrau e capacho, 1,9 x 0,9 x 2,5 m. A porta é pc_folha (gira em y no three.js; negativo abre para dentro). Número em pc_numero_face."""
    _mats_palco(); r = empty("porta_cliente")
    ESC = E.mat("pc_dentro", "#f0b45a", 0.8, emit="#e79a3c", emit_k=0.5)
    for s in (-1, 1):
        box((0.42, 0.16, 2.44), (s * 0.72, 0.12, 1.3), PI_MURO, bevel=0.02, parent=r)
        box((0.09, 0.26, 2.12), (s * 0.505, 0.09, 1.14), PI_BATENTE, bevel=0.02, parent=r)
    box((1.86, 0.16, 0.32), (0, 0.12, 2.36), PI_MURO, bevel=0.02, parent=r)
    box((1.1, 0.26, 0.1), (0, 0.09, 2.2), PI_BATENTE, bevel=0.02, parent=r)
    box((1.9, 0.9, 0.08), (0, -0.05, 0.04), E.mat("pc_degrau", "#8d8f98", 0.85), bevel=0.02, parent=r)
    box((0.92, 0.03, 2.08), (0, 0.42, 1.12), ESC, bevel=0.004, parent=r)
    box((0.7, 0.34, 0.03), (0, -0.28, 0.095), PI_CAPACHO, bevel=0.012, parent=r)
    p = pivot("pc_folha", (-0.46, 0.09, 0.08), r)
    for o in (box((0.92, 0.07, 2.06), (0, 0.09, 1.12), PI_PORTA, bevel=0.015),
              box((0.62, 0.075, 0.62), (0, 0.09, 1.72), E.mat("tinta_pc_almofada", "#a94a24", 0.6), bevel=0.002),
              box((0.62, 0.075, 0.78), (0, 0.09, 0.78), E.mat("tinta_pc_almofada", "#a94a24", 0.6), bevel=0.002),
              sphere(0.05, (0.37, 0.0, 1.12), PI_OURO), ):
        adopt(o, p)
    screen((0.26, 0.006, 0.2), (-0.72, 0.037, 1.75), PI_BATENTE, r, "pc_numero_face")
    return r


def camera_tv():
    """Câmera de estúdio num pedestal, 0,62 x 1,1 x 1,75 m; a lente olha para -Y. A luz vermelha é tv_luz."""
    _mats_palco(); r = empty("camera_tv")
    cyl(0.32, 0.1, (0, 0.1, 0.06), PI_CAME, verts=36, bevel=0.03, parent=r); cyl(0.09, 1.0, (0, 0.1, 0.6), PI_ACO2, verts=28, bevel=0.01, parent=r)
    box((0.3, 0.3, 0.09), (0, 0.1, 1.14), PI_CAME, bevel=0.03, parent=r)
    box((0.4, 0.62, 0.4), (0, 0.1, 1.4), PI_CAM, bevel=0.05, parent=r); cyl(0.13, 0.36, (0, -0.36, 1.4), PI_CAME, rot=(PI / 2, 0, 0), verts=36, bevel=0.02, parent=r)
    cyl(0.165, 0.1, (0, -0.53, 1.4), PI_CAME, rot=(PI / 2, 0, 0), verts=36, bevel=0.02, parent=r); sphere(0.125, (0, -0.55, 1.4), PI_LENTE, scale=(1, 0.35, 1), parent=r)
    box((0.3, 0.16, 0.2), (0, 0.18, 1.7), PI_CAME, bevel=0.03, parent=r); sphere(0.045, (0, -0.16, 1.63), PI_TALLY, parent=r)
    for s in (-1, 1): tube([(s * 0.16, 0.36, 1.2), (s * 0.26, 0.6, 1.12)], 0.022, PI_ACO2, parent=r)
    return r


def refletor_palco():
    """Refletor de teto, 0,34 x 0,34 x 0,6 m, com a boca para baixo (o pivô é a boca) e o garfo em cima."""
    _mats_palco(); r = empty("refletor_palco")
    cyl(0.16, 0.34, (0, 0, 0.18), PI_CAME, verts=36, bevel=0.02, r2=0.12, parent=r); cyl(0.13, 0.02, (0, 0, 0.012), PI_BOCAL, verts=36, bevel=0.004, parent=r)
    tube([(-0.17, 0, 0.2), (-0.17, 0, 0.46), (0, 0, 0.52), (0.17, 0, 0.46), (0.17, 0, 0.2)], 0.016, PI_ACO2, parent=r); cyl(0.03, 0.12, (0, 0, 0.56), PI_ACO2, verts=20, bevel=0.005, parent=r)
    return r


def gravata_claude():
    """Gravata para o Claude, 0,17 x 0,07 x 0,3 m, com o nó no alto. As listras são pintura."""
    _mats_palco(); r = empty("gravata_claude")
    extrude([(0.0, 0.0), (0.082, 0.07), (0.044, 0.235), (-0.044, 0.235), (-0.082, 0.07)], -0.028, 0.02, PI_SEDA, bevel=0.012, parent=r)
    extrude([(0.036, 0.225), (0.058, 0.3), (-0.058, 0.3), (-0.036, 0.225)], -0.042, 0.02, PI_SEDA, bevel=0.014, parent=r)
    for z in (0.075, 0.13, 0.185):
        w = 0.078 - (z - 0.07) * 0.2
        extrude([(-w, z - 0.012), (w, z + 0.012), (w - 0.003, z + 0.03), (-w + 0.003, z + 0.006)], -0.0295, -0.02, PI_SEDAL, bevel=0, parent=r)
    return r


# ---------------- o gato vivo (2026-12-27): cabeça e três corpos fundidos. As patas, o rabo, os olhos, a boca e a pintura são do motor/gato.ts
def _gato_bola(c, r):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=1, location=c, segments=48, ring_count=32)
    o = bpy.context.active_object; o.scale = r if isinstance(r, tuple) else (r, r, r); return o


def _gato_orelha(sx, r1, dep, desl=(0, 0, 0), afina=0.55):
    # cone de bico redondo, achatado, aberto para fora
    bpy.ops.mesh.primitive_cone_add(radius1=r1, radius2=r1 * 0.2, depth=dep, vertices=48, location=(sx * 0.178 + desl[0], 0.0 + desl[1], 0.225 + desl[2]), rotation=(0.1, sx * 0.3, sx * -0.25))
    o = bpy.context.active_object; o.scale = (1, afina, 1); return o


def _gato_fundir(objs, nome, m, root, voxel=0.011, suave=14, tira=()):
    for x in bpy.context.selected_objects: x.select_set(False)
    for o in objs: o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]
    bpy.ops.object.join(); o = bpy.context.active_object
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    def mod(t, **k):
        md = o.modifiers.new("m", t)
        for a, b in k.items(): setattr(md, a, b)
        E.active(o); bpy.ops.object.modifier_apply(modifier=md.name)
    mod('REMESH', mode='VOXEL', voxel_size=voxel)
    for t in tira:
        E.active(t); bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
        mod('BOOLEAN', operation='DIFFERENCE', object=t, solver='EXACT'); bpy.data.objects.remove(t)
    if tira: mod('REMESH', mode='VOXEL', voxel_size=voxel)
    mod('SMOOTH', factor=0.5, iterations=suave)
    bpy.ops.object.shade_smooth()
    o.data.materials.clear(); o.data.materials.append(m); o.parent = root; o.name = nome
    return o


def gato_cab():
    root = empty("gato_cab"); p = E.mat("gato_pelo", "#ffffff", 0.8, sheen=0.4)
    l = [_gato_bola((0, 0, 0), (0.275, 0.225, 0.222))]
    for s in (-1, 1):
        l += [_gato_bola((s * 0.155, -0.055, -0.075), (0.135, 0.13, 0.11)), _gato_bola((s * 0.05, -0.2, -0.08), (0.068, 0.062, 0.052)), _gato_orelha(s, 0.118, 0.25)]
    l += [_gato_bola((0, -0.175, -0.125), (0.055, 0.06, 0.04)), _gato_bola((0, -0.17, -0.02), (0.06, 0.07, 0.07))]
    _gato_fundir(l, "gato_cab_malha", p, root, 0.009, 16, [_gato_orelha(s, 0.08, 0.19, (s * 0.012, -0.062, 0.03), 0.42) for s in (-1, 1)])
    return root


def gato_sentado():
    root = empty("gato_sentado"); p = E.mat("gato_pelo", "#ffffff", 0.8, sheen=0.4)
    l = [_gato_bola((0, 0.1, 0.27), (0.29, 0.28, 0.27)), _gato_bola((0, -0.02, 0.45), (0.215, 0.2, 0.27)), _gato_bola((0, -0.05, 0.66), (0.165, 0.155, 0.16))]
    for s in (-1, 1): l += [_gato_bola((s * 0.215, 0.03, 0.18), (0.125, 0.21, 0.18)), _gato_bola((s * 0.235, -0.17, 0.05), (0.07, 0.125, 0.05)), _gato_bola((s * 0.11, -0.1, 0.5), (0.085, 0.09, 0.12))]
    _gato_fundir(l, "gato_sentado_malha", p, root, 0.012, 22); return root


def gato_deitado():
    root = empty("gato_deitado"); p = E.mat("gato_pelo", "#ffffff", 0.8, sheen=0.4)
    l = [_gato_bola((0, 0.22, 0.225), (0.29, 0.36, 0.225)), _gato_bola((0, -0.1, 0.22), (0.24, 0.27, 0.215)), _gato_bola((0, -0.24, 0.28), (0.165, 0.15, 0.155))]
    for s in (-1, 1): l += [_gato_bola((s * 0.235, 0.3, 0.14), (0.11, 0.2, 0.14)), _gato_bola((s * 0.27, 0.12, 0.045), (0.065, 0.12, 0.045)), _gato_bola((s * 0.13, -0.18, 0.13), (0.09, 0.13, 0.11))]
    _gato_fundir(l, "gato_deitado_malha", p, root, 0.012, 22); return root


def gato_em_pe():
    root = empty("gato_em_pe"); p = E.mat("gato_pelo", "#ffffff", 0.8, sheen=0.4)
    l = [_gato_bola((0, 0.03, 0.47), (0.205, 0.4, 0.195)), _gato_bola((0, -0.25, 0.5), (0.18, 0.2, 0.2)), _gato_bola((0, 0.29, 0.47), (0.2, 0.2, 0.2)), _gato_bola((0, -0.4, 0.62), (0.145, 0.14, 0.15))]
    for s in (-1, 1): l += [_gato_bola((s * 0.12, -0.27, 0.42), (0.08, 0.1, 0.14)), _gato_bola((s * 0.13, 0.31, 0.39), (0.09, 0.13, 0.15))]
    _gato_fundir(l, "gato_em_pe_malha", p, root, 0.012, 22); return root


# ---------------- a sala de interrogatório (2026-12-28) ----------------
def _mats_interrogatorio():
    globals().update(
        IT_ESM=E.mat("li_esmalte", "#2f7f6b", 0.32, coat=0.8), IT_ESMD=E.mat("li_dentro", "#fff1cf", 0.5), IT_LATAO=E.mat("li_latao", "#d9a846", 0.28, 0.75),
        IT_BULBO=E.mat("li_lampada", "#fff3d0", 0.3, emit="#ffe2a0", emit_k=2.0),
        IT_TAMPO=E.mat("mi_tampo", "#7d8a90", 0.38, 0.35), IT_CORPO=E.mat("mi_corpo", "#46565c", 0.5, 0.15), IT_CORPOE=E.mat("mi_corpo_escuro", "#33424a", 0.55, 0.15), IT_ALUM=E.mat("mi_aluminio", "#b9c3c7", 0.3, 0.7),
        IT_FELTRO=E.mat("chd_feltro", "#7a5230", 0.92, sheen=0.4), IT_FITA=E.mat("chd_fita", "#2a1b16", 0.7),
        IT_GAB=E.mat("sbd_gabardine", "#c9a36a", 0.88, sheen=0.3), IT_GABE=E.mat("sbd_gabardine_escura", "#a37f4c", 0.9), IT_BOTAO=E.mat("sbd_botao", "#4a2f1e", 0.4, coat=0.6),
        IT_PLACA=E.mat("prm_madeira", "#9a6236", 0.6, coat=0.25), IT_PRENDE=E.mat("prm_metal", "#c3cad0", 0.25, 0.8),
        IT_CABO=E.mat("cn_cabo", "#7c2f22", 0.35, coat=0.8), IT_BLOCO=E.mat("cn_bloco", "#d23b30", 0.4, coat=0.6), IT_BORR=E.mat("cn_borracha", "#5c1712", 0.8),
        IT_CANO=E.mat("cb_ferro", "#2b2e33", 0.5, 0.5),
    )


def luminaria_interrogatorio():
    """Luminária de mesa articulada, 0,9 m de altura. A cabeça é li_cabeca (gira em x e y), com a boca para a frente (-Y no Blender); o bulbo é li_bulbo."""
    _mats_interrogatorio(); r = empty("luminaria_interrogatorio")
    cyl(0.145, 0.04, (0, 0, 0.02), IT_ESM, verts=48, bevel=0.014, parent=r); cyl(0.05, 0.05, (0, 0, 0.055), IT_LATAO, verts=32, bevel=0.012, parent=r)
    tube([(0, 0, 0.06), (0, 0.05, 0.2), (0, 0.13, 0.38)], 0.016, IT_LATAO, parent=r); sphere(0.034, (0, 0.13, 0.39), IT_ESM, parent=r)
    tube([(0, 0.13, 0.39), (0, 0.09, 0.55), (0, 0.0, 0.7)], 0.016, IT_LATAO, parent=r); sphere(0.032, (0, 0, 0.7), IT_LATAO, parent=r)
    c = pivot("li_cabeca", (0, 0, 0.72), r)
    n = 40
    def anel(raio, y): return [(raio * math.cos(2 * PI * k / n), y, 0.72 + raio * math.sin(2 * PI * k / n)) for k in range(n)]
    fora = [anel(0.03, 0.105), anel(0.06, 0.1), anel(0.068, 0.04), anel(0.085, 0.0), anel(0.13, -0.09), anel(0.158, -0.17), anel(0.163, -0.18)]
    dentro = [anel(0.152, -0.178), anel(0.12, -0.09), anel(0.075, -0.005), anel(0.02, 0.0)]
    a = casca(fora + dentro, IT_ESM); adopt(a, c)
    adopt(cyl(0.118, 0.006, (0, -0.092, 0.72), IT_ESMD, rot=(PI / 2, 0, 0), verts=40, bevel=0.002), c)
    s = sphere(0.075, (0, -0.125, 0.72), IT_BULBO, sub=4, name="li_bulbo"); adopt(s, c)
    return r


def mesa_interrogatorio():
    """Escrivaninha de aço, 2,5 x 0,8 x 0,62 m, fechada na frente."""
    _mats_interrogatorio(); r = empty("mesa_interrogatorio")
    box((2.5, 0.82, 0.055), (0, 0, 0.5925), IT_TAMPO, bevel=0.02, parent=r)
    box((2.36, 0.7, 0.5), (0, 0.02, 0.315), IT_CORPO, bevel=0.02, parent=r)
    for x in (-0.79, 0.0, 0.79):
        box((0.68, 0.05, 0.36), (x, -0.335, 0.32), IT_CORPOE, bevel=0.02, parent=r)
    for x in (-1.13, 1.13):
        for y in (-0.28, 0.32):
            cyl(0.035, 0.08, (x, y, 0.04), IT_ALUM, verts=20, bevel=0.008, parent=r)
    return r


def chapeu_detetive():
    """Chapéu de feltro para o Claude, 1,3 x 0,98 x 0,4 m: aba larga, copa com o vinco e a fita."""
    _mats_interrogatorio(); r = empty("chapeu_detetive"); n = 56
    def an(a, b, z, onda=0.0, p=2.6):
        q = []
        for k in range(n):
            t = 2 * PI * k / n; c, s = math.cos(t), math.sin(t); m = (abs(c) ** p + abs(s) ** p) ** (-1 / p)
            q.append((a * m * c, b * m * s, z + onda * abs(c) ** 3 - onda * 0.5 * max(0, -s) ** 3))
        return q
    casca([an(0.46, 0.34, 0.01), an(0.63, 0.49, 0.0, 0.07), an(0.65, 0.51, 0.016, 0.075), an(0.63, 0.49, 0.036, 0.075), an(0.44, 0.33, 0.045), an(0.43, 0.32, 0.12), an(0.4, 0.29, 0.29), an(0.36, 0.25, 0.345), an(0.27, 0.17, 0.36), an(0.2, 0.09, 0.325)], IT_FELTRO, parent=r, name="copa", angulo=60)
    casca([an(0.44, 0.33, 0.045), an(0.452, 0.342, 0.05), an(0.446, 0.336, 0.13), an(0.43, 0.32, 0.135)], IT_FITA, parent=r, name="fita", angulo=60)
    return r


def sobretudo_detetive():
    """O sobretudo do Claude (só a parte de baixo do corpo), 1,06 x 0,86 x 0,34 m: frente fechada, lapelas em V, gola em pé, botões e cinto. Pivô na base."""
    _mats_interrogatorio(); r = empty("sobretudo_detetive")
    box((1.045, 0.765, 0.24), (0, 0, 0.12), IT_GAB, bevel=0.07, seg=6, parent=r)
    box((1.06, 0.78, 0.05), (0, 0, 0.035), IT_GABE, bevel=0.02, parent=r)
    for s in (-1, 1):
        q = [(s * 0.02, 0.07), (s * 0.13, 0.08), (s * 0.4, 0.17), (s * 0.33, 0.2), (s * 0.47, 0.235), (s * 0.44, 0.3), (s * 0.2, 0.3)]
        extrude(q if s > 0 else q[::-1], -0.435, -0.36, IT_GABE, bevel=0.012, parent=r)
        for z in (0.075, 0.15):
            sphere(0.026, (s * (0.2 + (z - 0.075) * 1.6), -0.386, z), IT_BOTAO, scale=(1, 0.5, 1), parent=r)
    return r


def prancheta_mao():
    """Prancheta de mão, 0,46 x 0,03 x 0,62 m, em pé, com a folha em prancheta_mao_face e o prendedor em cima. A folha solta é feita na cena."""
    _mats_interrogatorio(); r = empty("prancheta_mao")
    box((0.46, 0.022, 0.62), (0, 0, 0.31), IT_PLACA, bevel=0.01, parent=r)
    screen((0.4, 0.004, 0.52), (0, -0.0135, 0.285), E.PAPEL, r, "prancheta_mao_face")
    box((0.2, 0.04, 0.05), (0, -0.026, 0.575), IT_PRENDE, bevel=0.012, parent=r); cyl(0.024, 0.07, (0, -0.03, 0.6), IT_PRENDE, rot=(0, PI / 2, 0), verts=24, bevel=0.006, parent=r)
    return r


def carimbo_grande():
    """O carimbo grande, 0,36 x 0,2 x 0,46 m, com a borracha embaixo (pivô nela) e a etiqueta em carimbo_grande_face."""
    _mats_interrogatorio(); r = empty("carimbo_grande")
    box((0.33, 0.17, 0.03), (0, 0, 0.015), IT_BORR, bevel=0.006, parent=r); box((0.36, 0.2, 0.15), (0, 0, 0.1), IT_BLOCO, bevel=0.022, parent=r)
    screen((0.3, 0.004, 0.115), (0, -0.102, 0.1), E.PAPEL, r, "carimbo_grande_face")
    cyl(0.045, 0.03, (0, 0, 0.185), IT_LATAO, verts=32, bevel=0.008, parent=r); cyl(0.035, 0.18, (0, 0, 0.27), IT_CABO, verts=32, bevel=0.01, r2=0.026, parent=r); sphere(0.066, (0, 0, 0.39), IT_CABO, scale=(1, 1, 0.92), sub=4, parent=r)
    return r


def cadeira_interrogatorio():
    """Cadeira de aço, 0,62 x 0,55 x 1,1 m: o encosto aparece atrás de quem senta."""
    _mats_interrogatorio(); r = empty("cadeira_interrogatorio")
    for s in (-1, 1): tube([(s * 0.27, 0.24, 0.02), (s * 0.27, 0.22, 0.5), (s * 0.27, 0.27, 1.02), (s * 0.22, 0.28, 1.08)], 0.022, IT_ALUM, parent=r)
    tube([(-0.22, 0.28, 1.08), (0.22, 0.28, 1.08)], 0.022, IT_ALUM, parent=r)
    box((0.5, 0.04, 0.34), (0, 0.255, 0.87), IT_CORPOE, bevel=0.016, parent=r); box((0.56, 0.5, 0.05), (0, 0, 0.47), IT_CORPOE, bevel=0.02, parent=r)
    for s in (-1, 1): tube([(s * 0.25, -0.22, 0.46), (s * 0.25, -0.23, 0.02)], 0.022, IT_ALUM, parent=r)
    return r


def cabideiro():
    """Cabideiro de pé com um sobretudo pendurado, 0,7 x 0,5 x 1,95 m."""
    _mats_interrogatorio(); r = empty("cabideiro")
    cyl(0.026, 1.8, (0, 0, 0.95), IT_CANO, verts=20, bevel=0.005, parent=r); sphere(0.05, (0, 0, 1.9), IT_LATAO, parent=r)
    for k in range(4):
        a = k * PI / 2 + 0.4; c, s = math.cos(a), math.sin(a)
        tube([(0, 0, 0.16), (c * 0.18, s * 0.18, 0.1), (c * 0.28, s * 0.28, 0.02)], 0.02, IT_CANO, parent=r); tube([(0, 0, 1.66), (c * 0.13, s * 0.13, 1.66), (c * 0.19, s * 0.19, 1.78)], 0.015, IT_CANO, parent=r)
    n = 28
    def an(a, b, z, o=0.0): return [(a * math.cos(2 * PI * k / n) * (1 + o * math.sin(5 * 2 * PI * k / n)), -0.12 + b * math.sin(2 * PI * k / n) * (1 + o * math.sin(5 * 2 * PI * k / n)), z) for k in range(n)]
    casca([an(0.05, 0.05, 1.72), an(0.1, 0.09, 1.66), an(0.22, 0.12, 1.54), an(0.25, 0.14, 1.2, 0.04), an(0.28, 0.17, 0.8, 0.08), an(0.31, 0.2, 0.52, 0.11), an(0.28, 0.17, 0.52, 0.11)], IT_GAB, parent=r, name="casaco", angulo=60)
    for s in (-1, 1): tube([(s * 0.21, -0.13, 1.5), (s * 0.29, -0.15, 1.2), (s * 0.29, -0.17, 0.86)], 0.062, IT_GABE, parent=r)
    return r


PECAS = {
    "luminaria_interrogatorio": luminaria_interrogatorio, "mesa_interrogatorio": mesa_interrogatorio, "chapeu_detetive": chapeu_detetive, "sobretudo_detetive": sobretudo_detetive, "prancheta_mao": prancheta_mao, "carimbo_grande": carimbo_grande, "cadeira_interrogatorio": cadeira_interrogatorio, "cabideiro": cabideiro,
    "gato_cab": gato_cab, "gato_sentado": gato_sentado, "gato_deitado": gato_deitado, "gato_em_pe": gato_em_pe,
    "poltrona_investidor": poltrona_investidor, "moto_entrega": moto_entrega, "marmita_fit": marmita_fit, "freezer_novo": freezer_novo, "porta_cliente": porta_cliente, "camera_tv": camera_tv, "refletor_palco": refletor_palco, "gravata_claude": gravata_claude,
    "caixote_feira": caixote_feira, "balanca_feira": balanca_feira, "sacola_feira": sacola_feira, "facao_feira": facao_feira, "barraca_feira": barraca_feira,
    "geladeira": geladeira, "pote_comida": pote_comida, "lixeira": lixeira, "panela": panela, "ilha_cozinha": ilha_cozinha, "bancada_cozinha": bancada_cozinha, "marmita": marmita, "avental_claude": avental_claude, "chapeu_chef": chapeu_chef, "pasta_aberta": pasta_aberta, "despertador": despertador,
    "claude": claude, "pessoa": pessoa, "pessoa_b": pessoa_b,
    "computador": computador, "notebook": notebook, "celular": celular, "mesa": mesa,
    "caixa_arquivo": caixa_arquivo, "documento": documento, "pasta": pasta, "cadeado": cadeado, "lupa": lupa,
    "seta": seta, "interrogacao": interrogacao, "exclamacao": exclamacao, "balao": balao,
    "placa": placa, "placa_seta": placa_seta, "casa": casa, "predio": predio,
    "locomotiva": locomotiva, "vagao": vagao, "carrinho": carrinho, "estacao": estacao, "poste": poste,
    "alavanca": alavanca, "caixote": caixote,
    "capacete": capacete, "prancheta": prancheta, "esteira": esteira, "bau": bau, "tanque": tanque, "cracha": cracha,
    "marcador": marcador, "cone": cone, "cavalete": cavalete, "tabuas": tabuas,
    "estante": estante, "luminaria_pendente": luminaria_pendente,
    "cadeira_escritorio": cadeira_escritorio, "cadeira_gamer": cadeira_gamer, "mesa_escritorio": mesa_escritorio,
    "luminaria_mesa": luminaria_mesa, "estante_livros": estante_livros, "quadro_branco": quadro_branco, "lousa": lousa,
    "lousa_cardapio": lousa_cardapio, "cama": cama, "prateleira": prateleira, "balcao": balcao, "maquina_cafe": maquina_cafe,
    "xicara": xicara, "mesinha": mesinha, "cadeira_cafe": cadeira_cafe, "banqueta": banqueta, "carteira": carteira, "janela": janela,
    "boneco": boneco, "boneco_magro": boneco_magro, "boneco_gordo": boneco_gordo, "boneco_crianca": boneco_crianca, "gato": gato, "coruja": coruja, "claude_rosto": claude_rosto, "robo": robo, "parapeito": parapeito, "caixa_dagua": caixa_dagua, "antena": antena,
    "vaso_planta": vaso_planta, "ar_condicionado": ar_condicionado, "banco": banco,
    "carro_oficina": carro_oficina, "pneus": pneus, "painel_ferramentas": painel_ferramentas, "bancada": bancada, "carrinho_ferramentas": carrinho_ferramentas, "portao_enrolar": portao_enrolar, "tambor_oleo": tambor_oleo,
    "armario_prontuarios": armario_prontuarios, "maca": maca, "balanca_medica": balanca_medica, "biombo": biombo, "negatoscopio": negatoscopio, "esqueleto": esqueleto, "banco_giratorio": banco_giratorio,
    "geladeira_bebidas": geladeira_bebidas, "gondola_salgadinhos": gondola_salgadinhos, "balcao_loja": balcao_loja, "caixa_registradora": caixa_registradora, "estufa_salgados": estufa_salgados, "maquina_raspadinha": maquina_raspadinha, "freezer_sorvete": freezer_sorvete,
    "cadeira_barbeiro": cadeira_barbeiro, "capa_barbeiro": capa_barbeiro, "tesoura_barbeiro": tesoura_barbeiro, "espelho_mao": espelho_mao, "bancada_barbeiro": bancada_barbeiro, "espelho_lampadas": espelho_lampadas, "poste_barbeiro": poste_barbeiro, "degrau_barbeiro": degrau_barbeiro, "cabelo_torto": cabelo_torto, "tufo_cabelo": tufo_cabelo, "pernas_sentado": pernas_sentado,
    "mesa_restaurante": mesa_restaurante, "mesa_redonda_restaurante": mesa_redonda_restaurante, "cadeira_restaurante": cadeira_restaurante, "castical": castical, "taca_restaurante": taca_restaurante, "prato_posto": prato_posto, "vaso_rosa": vaso_rosa, "conta_restaurante": conta_restaurante, "adega_parede": adega_parede, "arandela": arandela,
    "poltrona_cinema": poltrona_cinema, "balde_pipoca": balde_pipoca, "copo_refri": copo_refri,
    "bolo_casamento": bolo_casamento, "arco_flores": arco_flores, "cadeira_festa": cadeira_festa, "centro_flores": centro_flores, "lustre_festa": lustre_festa, "gravata_borboleta": gravata_borboleta, "prato_bolo": prato_bolo,
    "arvore_natal": arvore_natal, "sofa_natal": sofa_natal, "embrulho_a": embrulho_a, "embrulho_b": embrulho_b, "embrulho_c": embrulho_c, "guirlanda_natal": guirlanda_natal, "mesa_natal": mesa_natal,
    "bomba_posto": bomba_posto, "bico_mangueira": bico_mangueira, "bone_frentista": bone_frentista, "pinheiro_posto": pinheiro_posto, "coluna_posto": coluna_posto, "totem_posto": totem_posto,
    "banca_jornal": banca_jornal, "fardo_jornal": fardo_jornal, "pilha_jornal": pilha_jornal, "pilha_jornal_baixa": pilha_jornal_baixa, "jornal_dobrado": jornal_dobrado, "boina_jornaleiro": boina_jornaleiro, "peixe_embrulhado": peixe_embrulhado,
    "tijolo_baiano": tijolo_baiano, "tijolos_pilha": tijolos_pilha, "palete_tijolos": palete_tijolos, "capacete_obra": capacete_obra, "colher_pedreiro": colher_pedreiro, "betoneira": betoneira, "carrinho_mao": carrinho_mao, "monte_areia": monte_areia, "sacos_cimento": sacos_cimento, "andaime": andaime, "pilar_obra": pilar_obra, "mandacaru": mandacaru, "refletor_obra": refletor_obra,
    "mesa_claude": mesa_claude, "pufe_redondo": pufe_redondo,
    "balcao_biblioteca": balcao_biblioteca, "fichario_biblioteca": fichario_biblioteca, "oculos_claude": oculos_claude, "livros_degrau": livros_degrau, "escada_biblioteca": escada_biblioteca,
    "quepe_porteiro": quepe_porteiro, "cancela_base": cancela_base, "balcao_portaria": balcao_portaria, "interfone_portaria": interfone_portaria,
    "agente": agente, "chip_gigante": chip_gigante, "martelo": martelo, "lapis_agente": lapis_agente, "cartola_agente": cartola_agente, "veu_agente": veu_agente, "laco_agente": laco_agente, "envelope_convite": envelope_convite, "ampulheta": ampulheta, "caixa_presente": caixa_presente, "mao_funcionario": mao_funcionario,
    "balcao_cartorio": balcao_cartorio, "carimbo": carimbo, "almofada_carimbo": almofada_carimbo, "pilha_processos": pilha_processos, "pilha_processos_alta": pilha_processos_alta, "estante_livros_registro": estante_livros_registro,
    "arquivo_aco_gavetas": arquivo_aco, "luminaria_banqueiro": luminaria_banqueiro, "painel_senha": painel_senha, "fila_poste": fila_poste,
    "arvore_cone": lambda: _arvore_cone("arvore_cone", 3.4, 11), "arvore_cone_baixa": lambda: _arvore_cone("arvore_cone_baixa", 2.6, 12),
    "arvore_redonda": lambda: _arvore_redonda("arvore_redonda", 13), "arvore_redonda_b": lambda: _arvore_redonda("arvore_redonda_b", 14),
    "arbusto": lambda: _arbusto("arbusto", 15), "arbusto_b": lambda: _arbusto("arbusto_b", 16),
    "pedra": lambda: _pedra("pedra", 17), "pedra_b": lambda: _pedra("pedra_b", 18),
    "nuvem": lambda: _nuvem("nuvem", 19), "nuvem_b": lambda: _nuvem("nuvem_b", 20),
}


def medir(root):
    """Caixa da peça em metros (largura x, profundidade y, altura z) e o ponto mais baixo."""
    bpy.context.view_layer.update()
    xs, ys, zs = [], [], []
    for o in [root, *root.children_recursive]:
        if o.type != 'MESH':
            continue
        for v in o.data.vertices:
            w = o.matrix_world @ v.co
            xs.append(w.x); ys.append(w.y); zs.append(w.z)
    return (max(xs) - min(xs), max(ys) - min(ys), max(zs) - min(zs)), min(zs)


def rasos(root, colada=0.03, pintura=0.0, degrau=0.10, area=0.02, parte_da_face=0.8):
    """Degrau raso: uma parte encostada na face de outra (a menos de 3 cm), menor que ela (até 80% da face) que avança de 0,4 a 10 cm sobre ela,
    numa área de mais de 0,02 m² (painel de porta, porta saliente, listra, janelinha, placa colada).
    Por que vira tracejado: o contorno do Curta 3D (fx/ink.ts) desenha um salto de profundidade a partir de 1% da
    distância da câmera e só fica cheio a 3%. De 3 a 8 m, um degrau de 3 a 24 cm cai nessa faixa e sai picotado,
    correndo em movimento (as portas da bancada e as listras do pano, vídeo "Esc duas vezes", 2026-11-24).
    Passa: a pintura (material "tinta_*", que fica sem contorno), o que avança mais de 10 cm, a peça pequena
    (puxador, botão), a camada empilhada do mesmo tamanho (o recheio do bolo) e as faces de texto (_face, _tela).
    Devolve [(parte, base, avanço em mm)]."""
    bpy.context.view_layer.update()
    caixas = []
    for o in root.children_recursive:
        if o.type != 'MESH' or o.name.endswith(("_face", "_tela")):
            continue
        if o.active_material and o.active_material.name.startswith("tinta"):
            continue  # pintura: fica sem contorno no three.js (kit.ts), então não risca
        vs = [o.matrix_world @ v.co for v in o.data.vertices]
        lo = [min(v[i] for v in vs) for i in range(3)]; hi = [max(v[i] for v in vs) for i in range(3)]
        caixas.append((o.name, lo, hi))
    achados = []
    for na, la, ha in caixas:
        # para cada direção, só a superfície mais próxima conta (a boca do fogão fica sobre a chapa, não sobre o corpo
        # que está embaixo dela)
        melhor = {}
        for nb, lb, hb in caixas:
            if nb == na:
                continue
            for eixo in range(3):
                outros = [i for i in range(3) if i != eixo]
                if not all(la[i] >= lb[i] - 0.005 and ha[i] <= hb[i] + 0.005 for i in outros):
                    continue
                for lado in (1, -1):
                    face = hb[eixo] if lado > 0 else lb[eixo]
                    perto = la[eixo] if lado > 0 else ha[eixo]
                    dist = (perto - face) * lado
                    if -0.002 <= dist <= colada and ((eixo, lado) not in melhor or dist < melhor[(eixo, lado)][0]):
                        melhor[(eixo, lado)] = (dist, nb, lb, hb)
        for (eixo, lado), (dist, nb, lb, hb) in melhor.items():
            outros = [i for i in range(3) if i != eixo]
            # camada do mesmo tamanho empilhada (lados rentes, sem degrau na borda)
            if all(abs(la[i] - lb[i]) < 0.02 and abs(ha[i] - hb[i]) < 0.02 for i in outros):
                continue
            ar = (ha[outros[0]] - la[outros[0]]) * (ha[outros[1]] - la[outros[1]])
            if ar < area or ar > parte_da_face * (hb[outros[0]] - lb[outros[0]]) * (hb[outros[1]] - lb[outros[1]]):
                continue  # pequena demais para riscar, ou vizinha do mesmo tamanho (um livro ao lado do outro)
            face = hb[eixo] if lado > 0 else lb[eixo]
            longe = ha[eixo] if lado > 0 else la[eixo]
            avanco = (longe - face) * lado
            if pintura < avanco < degrau:
                achados.append((na, nb, round(avanco * 1000)))
                break
    return achados


def vaos(root, minimo=0.002, maximo=0.04, area=0.02):
    """Vão estreito entre partes vizinhas: duas partes lado a lado (porta com porta, gaveta com gaveta, tábua com
    tábua) com um espaço de 2 mm a 4 cm entre as faces que se olham, numa área de mais de 0,02 m². De frente, o vão
    é uma fenda de 1 a 3 px: o contorno dos dois lados se junta e some de um quadro para o outro, e sai um filete
    tracejado (o vão entre duas portas de armário, vídeo "Esc duas vezes", teste 2). Encoste as partes (vão zero),
    afaste mais de 4 cm, ou faça a frente numa parte só e pinte o vão com um material "tinta_*".
    Devolve [(parte, vizinha, vão em mm)]."""
    bpy.context.view_layer.update()
    caixas = []
    for o in root.children_recursive:
        if o.type != 'MESH' or o.name.endswith(("_face", "_tela")):
            continue
        if o.active_material and o.active_material.name.startswith("tinta"):
            continue
        vs = [o.matrix_world @ v.co for v in o.data.vertices]
        caixas.append((o.name, [min(v[i] for v in vs) for i in range(3)], [max(v[i] for v in vs) for i in range(3)]))
    achados = []
    for ia, (na, la, ha) in enumerate(caixas):
        for nb, lb, hb in caixas[ia + 1:]:
            for eixo in range(3):
                vao = lb[eixo] - ha[eixo] if lb[eixo] >= ha[eixo] else la[eixo] - hb[eixo]
                if not (minimo < vao < maximo):
                    continue
                outros = [i for i in range(3) if i != eixo]
                sobre = [min(ha[i], hb[i]) - max(la[i], lb[i]) for i in outros]
                # a fenda só aparece quando as duas frentes estão alinhadas (porta com porta): numa das outras
                # direções, as duas terminam no mesmo plano, a menos de 5 mm
                alinhadas = any(abs(ha[i] - hb[i]) < 0.005 or abs(la[i] - lb[i]) < 0.005 for i in outros)
                if alinhadas and min(sobre) > 0 and sobre[0] * sobre[1] > area:
                    achados.append((na, nb, round(vao * 1000)))
    return achados


def exportar(nome, saida):
    E.novo()
    random.seed(7)
    root = PECAS[nome]()
    (w, d, h), z0 = medir(root)
    if abs(z0) > 0.002:  # pivô no chão: o ponto mais baixo da peça vai para z = 0
        for c in root.children:
            c.location.z -= z0
        print(f"  {nome}: assentada no chão ({-z0:+.3f} m)")
    for parte, base, mm in rasos(root):
        print(f"RASO {nome}: {parte} avança {mm} mm sobre {base} (degrau de 0,4 a 10 cm vira tracejado no contorno: pinte com um material tinta_*, rente, ou avance mais de 10 cm)")
    for parte, viz, mm in vaos(root):
        print(f"RASO {nome}: vão de {mm} mm entre {parte} e {viz} (fenda de 2 mm a 4 cm vira filete tracejado: encoste, afaste mais de 4 cm, ou faça uma frente só com o vão em tinta_*)")
    os.makedirs(saida, exist_ok=True)
    bpy.ops.export_scene.gltf(filepath=os.path.join(saida, nome + ".glb"), export_format='GLB', use_selection=False,
                              export_apply=True, export_yup=True)
    print(f"PECA {nome}: {w:.2f} x {d:.2f} x {h:.2f} m")


if __name__ == "__main__":
    args = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    saida = os.path.join(AQUI, "..", "glb")
    if "--saida" in args:
        i = args.index("--saida"); saida = args[i + 1]; del args[i:i + 2]
    nomes = args or list(PECAS)
    for n in nomes:
        if n not in PECAS:
            sys.exit(f"Peça desconhecida: {n}. Peças: {', '.join(PECAS)}")
        exportar(n, os.path.abspath(saida))
