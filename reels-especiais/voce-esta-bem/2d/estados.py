"""Estados do video a partir de dois moldes (porta fechada e mae na porta): folha girando e bocas da mae.
Uso: python estados.py fechada.png mae.png pasta"""
import sys
import numpy as np, cv2
a, b, pasta = cv2.imread(sys.argv[1]), cv2.imread(sys.argv[2]), sys.argv[3]; k = 1.536; H, W = a.shape[:2]; R = lambda v: round(v * k)
BRUNO = [(580, 740), (600, 758), (612, 763), (628, 771), (643, 783), (651, 790), (660, 794), (668, 802), (670, 790), (672, 781), (676, 780), (681, 787), (682, 806), (692, 804), (700, 807), (700, 811), (693, 817), (688, 819), (697, 823), (706, 831), (712, 846), (711, 858), (709, 872), (714, 884), (723, 886), (724, 892), (718, 898), (708, 900), (707, 912), (703, 922), (697, 930), (695, 943), (706, 948), (715, 947), (722, 944), (732, 941), (742, 945), (746, 949), (755, 949), (765, 955), (769, 964), (772, 970), (782, 980), (800, 1010), (800, 1100), (580, 1100)]
def mascara(pts, borra=1.2):
    m = np.zeros((H, W), 'float32'); cv2.fillPoly(m, [np.int32([(x * k, y * k) for x, y in pts])], 1.); return cv2.GaussianBlur(m, (0, 0), borra)[..., None]
bru = mascara(BRUNO); x0, x1, y0, y1 = R(648), R(945), R(192), R(970)
# macaneta do lado que abre: espelha a parte de cima da porta (abaixo dela o Bruno cobre)
f = a.copy(); topo = R(742); f[y0:topo, x0 + 6:x1 - 6] = a[y0:topo, x0 + 6:x1 - 6][:, ::-1]; cv2.imwrite(f'{pasta}/c-fechada.png', f)
folha = f[y0:y1, x0:x1].copy(); q = R(745) - y0; folha[q:, :folha.shape[1] // 2] = folha[q:, ::-1][:, :folha.shape[1] // 2]
# pele da mae no mesmo tom do Bruno, preservando sombra e contorno
zona = np.zeros((H, W), 'uint8'); cv2.ellipse(zona, (1236, 700), (122, 118), 0, 0, 360, 255, -1)
for p in ([(1195, 790), (1300, 790), (1300, 905), (1195, 905)], [(1085, 930), (1178, 940), (1160, 1250), (1080, 1250)], [(1240, 920), (1425, 920), (1425, 1085), (1240, 1085)], [(1160, 1345), (1375, 1345), (1375, 1565), (1160, 1565)]): cv2.fillPoly(zona, [np.int32(p)], 255)
z = b.astype('float32'); Rz = z[..., 2] + 1e-3; q1, q2 = z[..., 1] / Rz, z[..., 0] / Rz
rampa = lambda v, lo, hi, e: np.clip((v - lo) / e, 0, 1) * np.clip((hi - v) / e, 0, 1)
w = (rampa(q1, .50, .80, .05) * rampa(q2, .34, .78, .06) * (zona > 0)).astype('float32'); certo = (w > .95) & (Rz > 140); med = np.median(z[certo], 0)
claro = np.minimum(z * (np.array([172, 192, 242.]) / med), 250); w = cv2.GaussianBlur(w, (0, 0), .8)[..., None]; b = (z * (1 - w) + claro * w).clip(0, 255).astype('uint8')
# bocas da mae: 2 = bocona do molde, 1 = meia boca, 0 = fechada de preocupacao
I = (18, 10, 12); BX, BY = 1232, 745
m = np.zeros((H, W), 'uint8'); cv2.ellipse(m, (BX, BY), (66, 44), 0, 0, 360, 255, -1); limpa = cv2.inpaint(b, m, 7, cv2.INPAINT_TELEA)
s_ = cv2.GaussianBlur(limpa, (0, 0), 9); ms = cv2.GaussianBlur(m.astype('float32') / 255, (0, 0), 3)[..., None]; limpa = (limpa * (1 - ms) + s_ * ms).astype('uint8')
def boca(im, ab):
    if ab == 2: return im.copy()
    q = 4; x, y = BX, BY; z = cv2.resize(limpa[y - 50:y + 50, x - 70:x + 70], None, fx=q, fy=q, interpolation=cv2.INTER_CUBIC); c = np.array((70 * q, 50 * q))
    if ab == 0: cv2.ellipse(z, (int(c[0]), int(c[1]) + 10 * q), (24 * q, 13 * q), 0, 208, 332, I, 6 * q, cv2.LINE_AA)
    else:
        P = np.array([(-26, 4), (-20, -9), (0, -13), (20, -9), (26, 4), (29, 13), (22, 16), (0, 11), (-22, 16), (-29, 13)], float); f_ = []
        for n in range(len(P)):  # curva suave fechada
            p = [P[(n + d) % len(P)] for d in (-1, 0, 1, 2)]
            for t in np.linspace(0, 1, 8, endpoint=False): f_.append(.5 * (2 * p[1] + (p[2] - p[0]) * t + (2 * p[0] - 5 * p[1] + 4 * p[2] - p[3]) * t ** 2 + (3 * p[1] - p[0] - 3 * p[2] + p[3]) * t ** 3))
        p = np.int32(np.array(f_) * q + c); d = np.zeros(z.shape[:2], 'uint8'); cv2.fillPoly(d, [p], 255); z[d > 0] = (30, 22, 104)
        e = np.zeros_like(d); cv2.ellipse(e, (int(c[0]), int(c[1]) - 12 * q), (21 * q, 8 * q), 0, 0, 360, 255, -1); z[(e > 0) & (d > 0)] = (246, 248, 250)
        e[:] = 0; cv2.ellipse(e, (int(c[0]) + 6 * q, int(c[1]) + 14 * q), (17 * q, 7 * q), 0, 0, 360, 255, -1); z[(e > 0) & (d > 0)] = (108, 104, 222); cv2.polylines(z, [p], True, I, 6 * q, cv2.LINE_AA)
    o = im.copy(); o[y - 50:y + 50, x - 70:x + 70] = cv2.resize(z, (140, 100), interpolation=cv2.INTER_AREA); return o
for i in range(3): cv2.imwrite(f'{pasta}/c-mae{i}.png', boca(b, i))
# expressoes da mae: rosto limpo e olhos, sobrancelhas e boca por parametro (pontos na imagem do molde)
def expressao(se, sd, olho, alvo, bc):
    q, x0_, y0_ = 4, 1120, 600; mm = np.zeros((H, W), 'uint8')
    for p in ((1181, 688, 17, 19), (1267, 687, 17, 19), (1184, 657, 30, 15), (1272, 652, 26, 14)): cv2.ellipse(mm, p[:2], p[2:], 0, 0, 360, 255, -1)
    l = cv2.inpaint(limpa, mm, 7, cv2.INPAINT_TELEA); l2 = cv2.GaussianBlur(l, (0, 0), 7); g = cv2.GaussianBlur(mm.astype('float32') / 255, (0, 0), 2)[..., None]; l = (l * (1 - g) + l2 * g).astype('uint8')
    z = cv2.resize(l[y0_:y0_ + 220, x0_:x0_ + 230], None, fx=q, fy=q, interpolation=cv2.INTER_CUBIC); P = lambda x, y: (round((x - x0_) * q), round((y - y0_) * q))
    def curva(p, e):  # tres pontos, traco redondo
        t = np.linspace(0, 1, 24)[:, None]; p = np.array(p, float); c = 2 * p[1] - (p[0] + p[2]) / 2; v = (1 - t) ** 2 * p[0] + 2 * t * (1 - t) * c + t * t * p[2]; cv2.polylines(z, [np.int32([P(*k_) for k_ in v])], False, I, round(e * q), cv2.LINE_AA)
    curva(se, 6); curva(sd, 6)
    for cx, cy in ((1181, 688), (1267, 687)):
        if olho == 'fechado': curva([(cx - 13, cy), (cx, cy + 6), (cx + 13, cy)], 5.5)
        else:
            cv2.ellipse(z, P(cx + alvo[0], cy + alvo[1]), (8 * q, 10 * q), 0, 0, 360, I, -1, cv2.LINE_AA)
            if olho == 'meio': curva([(cx - 15, cy - 7), (cx, cy - 9), (cx + 15, cy - 7)], 5.5)
    if bc == 'o': cv2.ellipse(z, P(BX, BY + 6), (9 * q, 11 * q), 0, 0, 360, (30, 22, 104), -1, cv2.LINE_AA); cv2.ellipse(z, P(BX, BY + 6), (9 * q, 11 * q), 0, 0, 360, I, 5 * q, cv2.LINE_AA)
    else: curva(bc, 6)
    o = b.copy(); o[y0_:y0_ + 220, x0_:x0_ + 230] = cv2.resize(z, (230, 220), interpolation=cv2.INTER_AREA); return o
SE, SD, TRISTE = [(1158, 665), (1179, 651), (1204, 645)], [(1252, 642), (1275, 648), (1292, 662)], [(1211, 753), (1232, 743), (1253, 753)]; sobe = lambda p, d: [(x, y + d) for x, y in p]
for n, e in dict(pisca=(SE, SD, 'fechado', (0, 0), TRISTE), olha=(SE, SD, 'aberto', (-9, 7), TRISTE), duvida=([(1156, 663), (1180, 661), (1206, 667)], [(1248, 640), (1270, 626), (1294, 634)], 'aberto', (-9, 7), [(1208, 752), (1232, 748), (1256, 741)]),
                 revira=(sobe(SE, -7), sobe(SD, -7), 'meio', (7, -5), [(1210, 748), (1232, 747), (1254, 748)]), suspira=(sobe(SE, -4), sobe(SD, -4), 'fechado', (0, 0), 'o')).items(): cv2.imwrite(f'{pasta}/c-m_{n}.png', expressao(*e))
fechada_boca = boca(b, 0).astype('float32'); fa = f.astype('float32')
vao = np.zeros((H, W, 1), 'float32'); vao[y0:y1, x0:x1] = 1; chao = np.zeros((H, W, 1), 'float32'); chao[y1:] = 1; chao = cv2.GaussianBlur(chao, (0, 0), 3)[..., None]
for i, g, bo in ((0, 14, 0), (1, 34, 0), (2, 56, 0), (2, 56, 1), (2, 56, 2), (3, 76, 0)):  # graus: dobradica na direita, folha vem para dentro do quarto
    fechada_boca = boca(b, bo).astype('float32'); t = np.deg2rad(g); xl = x1 - (x1 - x0) * np.cos(t); s = 1 + .17 * np.sin(t); cy = R(700); yt, yb = cy + (y0 - cy) * s, cy + (y1 - cy) * s; h, w = folha.shape[:2]
    P = cv2.getPerspectiveTransform(np.float32([(0, 0), (w, 0), (w, h), (0, h)]), np.float32([(xl, yt), (x1, y0), (x1, y1), (xl, yb)]))
    fo = cv2.warpPerspective(folha.astype('float32') * (1 - .25 * np.sin(t)), P, (W, H)); mf = cv2.warpPerspective(np.ones((h, w), 'float32'), P, (W, H)); mf = cv2.GaussianBlur(mf, (0, 0), 1)[..., None]
    o = fa * (1 - vao) + fechada_boca * vao; pr = np.sin(t); ch = chao if i == 3 else chao * np.clip((np.arange(H)[:, None, None] / k - 1025) / 45, 0, 1); o = o * (1 - ch * pr) + fechada_boca * ch * pr;  # chinelo so aparece com a porta aberta
    o = o * (1 - mf) + fo * mf
    qd = np.int32([(xl, yt), (x1, y0), (x1, y1), (xl, yb)]); o = np.ascontiguousarray(o); cv2.polylines(o, [qd], True, I, 11, cv2.LINE_AA)
    cv2.imwrite(f'{pasta}/c-p{i}{f'_{bo}' if bo else ''}.png', (o * (1 - bru) + fechada_boca * (bru * pr) + fa * (bru * (1 - pr))).clip(0, 255).astype('uint8'))
