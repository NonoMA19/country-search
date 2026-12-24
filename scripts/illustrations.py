"""Prépare les illustrations des villes pour le site.

Pour chaque image d'origine <id>.jpg (ou .png) d'un dossier, crée dans public/illustrations/pays :
  <id>-fond.webp        : l'image agrandie et nette (2 880 px), sans la branche du haut à droite (ciel reconstitué) ;
  <id>-branche.webp     : cette branche seule, sur fond transparent (sauf SANS_BRANCHE) ;
  <id>-plan0 à -plan4   : la scène découpée en plans, du ciel aux arbres tout près, comme un décor de théâtre en papier.
Le site s'en sert pour tourner autour du monument, puis poser la branche (src/lib/tour-ville.ts, src/components/SceneVille.tsx).

Usage : MODELES=<dossier> python3 scripts/illustrations.py <dossier des originaux> [id…]
Paquets : numpy scipy pillow opencv-contrib-python-headless ncnn onnxruntime PyMaxflow
Le dossier MODELES contient deux modèles libres, à télécharger une fois :
  realesr-animevideov3-x4.param et .bin (Real-ESRGAN, BSD-3) : dans realesrgan-ncnn-vulkan-20220424-ubuntu.zip,
    https://github.com/xinntao/Real-ESRGAN/releases/tag/v0.2.5.0
  depth_anything_v2_vits.onnx (Depth Anything V2 Small, Apache 2.0) :
    https://github.com/fabio-sim/Depth-Anything-ONNX/releases/tag/v2.0.0
Ajouter le pays dans src/lib/illustrations.ts AVANT (le script y lit où est le monument), puis lancer npm run test:illustrations.
"""
import os
import re
import sys
from pathlib import Path

import cv2
import maxflow
import ncnn
import numpy as np
import onnxruntime as ort
from PIL import Image
from scipy import ndimage as nd

MODELES = Path(os.environ.get("MODELES", "modeles"))
RELIEF = bool(os.environ.get("RELIEF"))  # RELIEF=1 : refaire seulement la profondeur et le décor caché
PLANS = [0.0, 0.26, 0.5, 0.68, 0.86]  # le ciel, la ville au loin, le monument, le quartier, les arbres tout près
# Un objet coupé entre deux plans : (gauche, haut, droite, bas) en part de l'image, plans concernés, plan voulu.
MEME_PLAN = {"australie": [(0.262, 0.468, 0.355, 0.66, (0, 1, 3, 4), 2), (0.34, 0.38, 0.70, 0.62, (0, 1, 3, 4), 2), (0.205, 0.54, 0.262, 0.61, (1, 3, 4), 2)], "japon": [(0.06, 0.38, 0.47, 0.56, (1,), 0), (0.585, 0.19, 0.612, 0.36, (0, 1), 2)],
             "canada": [(0.43, 0.16, 0.452, 0.30, (0, 1), 2)], "etats-unis": [(0.488, 0.13, 0.512, 0.27, (0, 1), 2)],
             "pays-bas": [(0.488, 0.17, 0.512, 0.26, (0, 1), 2)]}
# Toit du prolongement imposé, quand la ligne trouvée est trop haute : {plan: part de la hauteur}.
TOIT = {"australie": {1: 0.53}, "suisse": {1: 0.455}}
REACH = 60  # de combien un plan se prolonge sous ceux de devant (sur 720)
LARGEUR_CALQUE = 1800
LARGEUR = 2880  # assez pour la plus grande bannière sur un écran très fin
SORTIE = Path(__file__).resolve().parent.parent / "public/illustrations/pays"
# Zone où chercher la branche, en part de l'image : (gauche, bas). À régler si la branche touche un bâtiment.
ZONE = (0.55, 0.40)
ZONES = {
    "argentine": (0.55, 0.385), "australie": (0.55, 0.42), "bresil": (0.55, 0.425), "chili": (0.55, 0.47),
    "colombie": (0.55, 0.45), "coree-du-sud": (0.55, 0.455), "hong-kong": (0.55, 0.42),
    "nouvelle-zelande": (0.55, 0.435), "taiwan": (0.55, 0.42), "uruguay": (0.55, 0.345),
}
# Une montagne derrière la branche : plus bas que cette part de la hauteur, on ne garde que les tons chauds (corail, jaune).
CHAUD = {"chili": 0.33, "colombie": 0.36, "coree-du-sud": 0.29, "taiwan": 0.335}
# … et là où la montagne est pâle, aussi les tiges foncées et les feuilles violet vif.
FONCE = {"chili", "taiwan"}
# Une image sans branche en haut à droite : l'écrire ici, elle est seulement convertie.
SANS_BRANCHE = {"norvege"}  # le bouleau descend jusqu'au sol : rien à détacher


def ciel_par_ligne(a, haut):
    """La couleur du ciel de chaque ligne : la médiane des pixels clairs et peu colorés du milieu de l'image."""
    h, w, _ = a.shape
    bande = a[:haut, int(w * 0.40):int(w * 0.60)]
    return nd.gaussian_filter1d(np.median(bande, axis=1), 6, axis=0)


def branche(a, ident):
    h, w, _ = a.shape
    gauche, bas = ZONES.get(ident, ZONE)
    x0, y1 = int(w * gauche), int(h * bas)
    z = a[:y1, x0:]
    # Ni ciel ni nuage : le ciel et les nuages sont clairs dans les trois couleurs (rouge compris) et le bleu domine.
    r, v, b = z[..., 0], z[..., 1], z[..., 2]
    ecart = np.abs(z - ciel_par_ligne(a, y1)[:, None]).max(axis=2)
    clair = (np.minimum(np.minimum(r, v), b) > 165) & (b > r - 32)
    plein = ~clair & (ecart > 26)
    if ident in CHAUD:
        k = int(h * CHAUD[ident])
        permis = r > b + 45
        if ident in FONCE:
            permis |= (z.max(axis=2) < 120) & (b > v + 15) | (b > v + 95)
        plein[k:] &= permis[k:]
    # Bord répété avant la fermeture, sinon les derniers pixels du haut et de la droite sont perdus.
    plein = nd.binary_closing(np.pad(plein, 4, mode="edge"), iterations=2)[4:-4, 4:-4]
    # Seulement ce qui touche le haut ou la droite (pas les tours du fond), plus les petits morceaux tout proches.
    etiq, n = nd.label(plein, np.ones((3, 3)))
    bord = set(np.unique(etiq[:3])) | set(np.unique(etiq[: int(y1 * 0.92), -3:]))
    bord.discard(0)
    garde = np.isin(etiq, list(bord))
    proche = nd.binary_dilation(garde, iterations=14)
    garde |= np.isin(etiq, [k for k in np.unique(etiq[proche]) if k])
    return x0, y1, garde


def agrandir(net, a):
    """Redessine l'image 4 fois plus grande, par carreaux, la ramène à LARGEUR et lui rend ses couleurs exactes."""
    h, w, _ = a.shape
    t, m = 208, 12
    p = np.pad(a, ((m, m), (m, m), (0, 0)), mode="reflect")
    grand = np.zeros((h * 4, w * 4, 3), np.uint8)
    for y in range(0, h, t):
        for x in range(0, w, t):
            hh, ww = min(t, h - y), min(t, w - x)
            carreau = np.ascontiguousarray(p[y:y + hh + 2 * m, x:x + ww + 2 * m].astype(np.float32).transpose(2, 0, 1) / 255)
            ex = net.create_extractor()
            ex.input("data", ncnn.Mat(carreau).clone())
            o = np.array(ex.extract("output")[1]).transpose(1, 2, 0)
            grand[y * 4:(y + hh) * 4, x * 4:(x + ww) * 4] = (o[m * 4:(m + hh) * 4, m * 4:(m + ww) * 4].clip(0, 1) * 255 + 0.5).astype(np.uint8)
    taille = (LARGEUR, round(LARGEUR * h / w))
    r = cv2.resize(grand, taille, interpolation=cv2.INTER_AREA).astype(np.float32)
    flou = lambda i: cv2.resize(cv2.GaussianBlur(i.astype(np.float32), (0, 0), 6), taille, interpolation=cv2.INTER_CUBIC)
    return (r + flou(a) - flou(cv2.resize(r, (w, h), interpolation=cv2.INTER_AREA))).clip(0, 255)


def separer(a, hd, ident):
    """La branche et le fond, en grand. La forme est cherchée sur l'original, son contour est affiné sur l'image agrandie."""
    H, W, _ = hd.shape
    k = W / a.shape[1]
    x0, y1, m = branche(a.astype(np.float32), ident)
    X0, Y1 = round(x0 * k), round(y1 * k)
    grand = lambda z: cv2.resize(z.astype(np.uint8), (W - X0, Y1), interpolation=cv2.INTER_LINEAR) > 0
    z = hd[:Y1, X0:]
    masque = cv2.GaussianBlur(cv2.resize(m.astype(np.float32), (W - X0, Y1), interpolation=cv2.INTER_CUBIC), (0, 0), 1.6)
    ciel = nd.gaussian_filter1d(np.median(hd[:Y1, int(W * 0.40):int(W * 0.60)], axis=1), 14, axis=0)[:, None]
    # Près du bord : ce qui ressemble au ciel de la même ligne n'est pas la branche.
    ecart = np.abs(z - ciel).max(axis=2)
    alpha = np.clip((masque - 0.35) / 0.4, 0, 1)
    bord = grand(nd.binary_dilation(m, iterations=1)) & ~grand(nd.binary_erosion(m, iterations=2, border_value=1))
    alpha[bord] = np.minimum(alpha[bord], np.clip((ecart[bord] - 14) / 40, 0, 1))
    alpha = cv2.GaussianBlur(alpha, (0, 0), 0.7)
    trou = grand(nd.binary_dilation(m, iterations=5))
    # Chaque trou reprend la couleur du ciel le plus proche sur sa gauche : les longs nuages plats se prolongent.
    idx = np.where(~trou, np.arange(z.shape[1])[None], 0)
    np.maximum.accumulate(idx, axis=1, out=idx)
    rempli = z[np.arange(z.shape[0])[:, None], idx]
    vide = trou & (idx == 0) & trou[:, :1]
    rempli[vide] = np.broadcast_to(ciel, z.shape)[vide]
    doux = cv2.GaussianBlur(rempli, (0, 0), sigmaX=16, sigmaY=5)
    fond = hd.copy()
    fond[:Y1, X0:] = np.where(trou[..., None], doux * 0.7 + rempli * 0.3, z)
    calque = np.zeros((H, W, 4), np.uint8)
    calque[:Y1, X0:, :3], calque[:Y1, X0:, 3] = z, alpha * 255
    calque[calque[..., 3] == 0] = 0
    return fond, calque


def profondeur(session, fond, centre):
    """0 = le ciel, 0,5 = le monument, 1 = tout près."""
    x = cv2.resize(fond, (518, 518), interpolation=cv2.INTER_AREA) / 255
    x = ((x - [0.485, 0.456, 0.406]) / [0.229, 0.224, 0.225]).astype(np.float32).transpose(2, 0, 1)[None]
    d = np.squeeze(session.run(None, {session.get_inputs()[0].name: x})[0])
    w, h = 720, round(720 * fond.shape[0] / fond.shape[1])
    d = np.sqrt(cv2.resize((d - d.min()) / (d.max() - d.min()), (w, h), interpolation=cv2.INTER_CUBIC).clip(0, 1))
    cx, cy = int(centre[0] * w), int(centre[1] * h)
    pivot = max(0.12, float(np.median(d[cy - 5:cy + 5, cx - 5:cx + 5])))
    return np.interp(d, [0, pivot, 1], [0, 0.5, 1]).astype(np.float32)


def decouper(fond, d, ident):
    """Range chaque point dans un des PLANS. La coupe suit les bords des objets, jamais le milieu d'une façade."""
    h, w = d.shape
    petit = cv2.resize(fond, (w, h), interpolation=cv2.INTER_AREA).astype(np.float32)
    cout = np.stack([np.abs(d - q) for q in PLANS], axis=2) * 6
    ciel = d < 0.07
    cout[..., 0] = np.where(ciel, 0, cout[..., 0] + 1.5)
    cout[..., 1:] += ciel[..., None] * 1.5
    # Couper coûte cher dans une zone unie, presque rien là où la profondeur saute ou la couleur change.
    def poids(axe):
        dp = np.abs(np.diff(cv2.GaussianBlur(d, (0, 0), 0.8), axis=axe, append=np.take(d, [-1], axis=axe)))
        dc = np.abs(np.diff(petit, axis=axe, append=np.take(petit, [-1], axis=axe))).max(axis=2)
        return 0.05 + 6.5 * np.exp(-dp / 0.012) * (0.45 + 0.55 * np.exp(-dc / 25))
    bas, droite = poids(0), poids(1)
    n = len(PLANS)
    plan = cout.argmin(axis=2)
    # Découpe optimale par « alpha-expansion » : à chaque tour, qui gagne à passer au plan alpha ?
    for _ in range(2):
        for alpha in range(n):
            garder = np.take_along_axis(cout, plan[..., None], 2)[..., 0].copy()
            passer = cout[..., alpha].copy()
            garder[plan == alpha] = 1e6
            g = maxflow.Graph[float]()
            noeuds = g.add_grid_nodes((h, w))
            for dy, dx, p in ((1, 0, bas), (0, 1, droite)):
                ici, la = (slice(0, h - dy), slice(0, w - dx)), (slice(dy, h), slice(dx, w))
                e00 = p[ici] * (plan[ici] != plan[la])
                e01, e10 = p[ici] * (plan[ici] != alpha), p[ici] * (plan[la] != alpha)
                garder[ici] += e01  # = passer − e01, sans coût négatif
                passer[la] += np.maximum(e01 - e00, 0)
                garder[la] += np.maximum(e00 - e01, 0)
                arc = np.zeros((h, w))
                arc[la] = np.maximum(e01 + e10 - e00, 0)
                sens = np.zeros((3, 3))
                sens[1 - dy, 1 - dx] = 1
                g.add_grid_edges(noeuds, arc, sens, symmetric=False)
            g.add_grid_tedges(noeuds, passer, garder)
            g.maxflow()
            plan = np.where(g.get_grid_segments(noeuds), alpha, plan)
    # Un feuillage qui ne descend pas jusqu'au sol appartient à l'arbre d'à côté : même plan que lui.
    for i, voisin in ((4, 3), (3, 4)):
        etiq, n = nd.label(plan == i)
        for k in range(1, n + 1):
            m = etiq == k
            if not m[-3:].any() and (plan[nd.binary_dilation(m, iterations=2) & ~m] == voisin).any():
                plan[m] = voisin
    # Les miettes rejoignent ce qui les entoure.
    for i in range(len(PLANS)):
        etiq, n = nd.label(plan == i)
        tailles = np.bincount(etiq.ravel())
        for k in range(1, n + 1):
            if tailles[k] < 60:
                m = etiq == k
                autour = plan[nd.binary_dilation(m) & ~m]
                plan[m] = np.bincount(autour).argmax()
    for x0, y0, x1, y1, avant, apres in MEME_PLAN.get(ident, []):
        zone = plan[int(y0 * h):int(y1 * h), int(x0 * w):int(x1 * w)]
        # Dans le ciel, seulement ce qui s'en détache : la charpente du pont, pas l'air entre les poutres.
        coin = petit[int(y0 * h):int(y1 * h), int(x0 * w):int(x1 * w)]
        fonce = nd.binary_dilation(coin.max(axis=2) - coin.min(axis=2) > 70, iterations=1) | (coin.max(axis=2) < 165)
        zone[np.isin(zone, avant) & ((zone > 0) | fonce)] = apres
    return antennes(petit, plan)


def antennes(petit, plan):
    """Antennes, croix et mâts trop fins pour être mesurés : ils suivent le bâtiment qui les porte."""
    ciel = plan == 0
    ecart = np.abs(petit - cv2.medianBlur(petit.astype(np.uint8), 25).astype(np.float32)).max(axis=2)
    fin = nd.binary_closing(ciel & (ecart > 16), iterations=3) & ciel
    etiq, n = nd.label(fin, np.ones((3, 3)))
    for k, zone in enumerate(nd.find_objects(etiq), 1):
        y, x = zone
        if x.stop - x.start > 40 or (etiq[zone] == k).sum() < 6:
            continue
        # Ce qu'il y a juste dessous, à moins de 40 points.
        dessous = plan[y.stop:y.stop + 40, max(0, x.start - 4):x.stop + 4]
        porte = dessous[dessous > 0]
        if porte.size:
            m = nd.binary_dilation(etiq == k, iterations=2) & ciel
            m[y.stop:y.stop + 40, x] |= ciel[y.stop:y.stop + 40, x] & (ecart[y.stop:y.stop + 40, x] > 8)
            plan[m] = np.bincount(porte).argmax()
    return plan


def toits(ici, plan, i):
    """La ligne de toits d'un plan, colonne par colonne. Derrière ce qui la cache : le plus bas de ses deux voisins."""
    h, w = ici.shape
    etiq, n = nd.label(ici)
    gros = np.isin(etiq, 1 + np.flatnonzero(np.bincount(etiq.ravel())[1:] > 500)) if n else ici
    gros = gros if gros.any() else ici
    haut = gros.argmax(axis=0)
    # Une colonne ne compte que si on y voit vraiment le toit : au-dessus, il y a plus loin, pas un arbre.
    vu = gros.any(axis=0) & (plan[np.maximum(haut - 3, 0), np.arange(w)] < i)
    vu = nd.binary_erosion(vu, iterations=4) if nd.binary_erosion(vu, iterations=4).any() else vu
    if not vu.any():
        return np.arange(h)[:, None] >= haut[None] - 1
    cols = np.flatnonzero(vu)
    lisse = nd.median_filter(haut[cols], 9, mode="nearest")
    g = np.clip(np.searchsorted(cols, np.arange(w), side="right") - 1, 0, len(cols) - 1)
    dr = np.clip(np.searchsorted(cols, np.arange(w), side="left"), 0, len(cols) - 1)
    return np.arange(h)[:, None] >= np.maximum(lisse[g], lisse[dr])[None] - 1


def calques(fond, plan, ident):
    """Un calque par plan : ses pixels, plus ce qu'il cacherait derrière les plans de devant (prolongé, vu en mouvement)."""
    H, W = round(LARGEUR_CALQUE * fond.shape[0] / fond.shape[1]), LARGEUR_CALQUE
    image = cv2.resize(fond, (W, H), interpolation=cv2.INTER_AREA).astype(np.float32)
    guide = image / 255
    h, w = plan.shape
    demi = cv2.resize(fond, (w, h), interpolation=cv2.INTER_AREA).astype(np.uint8)
    for i in range(len(PLANS)):
        ici, devant = plan == i, plan > i
        if not ici.any():
            yield i, None
            continue
        net = cv2.resize((plan >= i).astype(np.float32), (W, H), interpolation=cv2.INTER_LINEAR)
        # Le contour suit le dessin au pixel près.
        bord = cv2.ximgproc.guidedFilter(guide, net, 6, 1e-4)
        alpha = np.clip((bord - 0.25) / 0.5, 0, 1)
        if i == 0:
            etendu = np.ones((h, w), bool)
            alpha[:] = 1
        else:
            etendu = ici | (devant & nd.binary_dilation(ici, np.ones((3, 3)), iterations=REACH) & toits(ici, plan, i) & (np.arange(h)[:, None] >= TOIT.get(ident, {}).get(i, 0) * h))
        # Prolonger sous les plans de devant, à partir de ce plan seulement.
        a_peindre = ~nd.binary_erosion(ici, iterations=2, border_value=1)
        plein = cv2.inpaint(demi, a_peindre.astype(np.uint8), 3, cv2.INPAINT_TELEA) if i else prolonger_ciel(demi, ici)
        cache = cv2.resize(nd.binary_dilation(devant, iterations=3 if i == 0 else 2).astype(np.float32), (W, H), interpolation=cv2.INTER_LINEAR)
        cache = cv2.GaussianBlur(cache, (0, 0), 1.5)[..., None]
        couleur = image * (1 - cache) + cv2.resize(plein, (W, H), interpolation=cv2.INTER_CUBIC) * cache
        fin = cv2.GaussianBlur(cv2.resize(etendu.astype(np.float32), (W, H), interpolation=cv2.INTER_LINEAR), (0, 0), 2)
        yield i, np.dstack([couleur.clip(0, 255), np.minimum(alpha, fin if i else 1) * 255]).astype(np.uint8)


def prolonger_ciel(demi, ici):
    """Le ciel derrière tout le reste : chaque ligne garde sa couleur, comme un dégradé."""
    # Seulement le grand ciel ouvert, pas les trous entre les feuilles.
    etiq, _ = nd.label(ici)
    ouvert = etiq == 1 + np.bincount(etiq.ravel())[1:].argmax()
    sur = nd.binary_erosion(ouvert, iterations=4, border_value=1)
    # Pointes d'antennes et de clochers restées dans le ciel, juste au-dessus des toits.
    pres = nd.binary_dilation(~ici, iterations=28)
    demi = np.where(pres[..., None], cv2.medianBlur(demi, 17), demi)
    h, w = ici.shape
    x = np.arange(w)
    r = demi.astype(np.float32)
    derniere, assez = None, True
    for y in range(h):
        assez = assez and (y < h * 0.25 or sur[y].mean() > 0.3)  # sous l'horizon : la dernière vraie ligne de ciel
        if assez and sur[y].sum() > 12:
            derniere = [np.interp(x, x[sur[y]], demi[y, sur[y], c]) for c in range(3)]
        if derniere is not None:
            r[y] = np.where(sur[y][:, None], r[y], np.stack(derniere, 1))
    lisse = cv2.GaussianBlur(r, (0, 0), 7)
    return np.where(sur[..., None] & ~nd.binary_dilation(~ouvert, iterations=3)[..., None], r, lisse).astype(np.uint8)


def centre_de(ident):
    """Le monument, déjà noté dans src/lib/illustrations.ts (à écrire avant de lancer ce script)."""
    ts = (SORTIE.parents[2] / "src/lib/illustrations.ts").read_text()
    m = re.search(rf'^  "?{ident}"?: \{{.*centre: \[([\d.]+), ([\d.]+)\]', ts, re.M)
    if not m:
        sys.exit(f"{ident} : ajouter d'abord sa ligne dans src/lib/illustrations.ts")
    return float(m[1]), float(m[2])


def ecrire(i, ident, nom, **o):
    Image.fromarray(i.clip(0, 255).astype(np.uint8)).save(SORTIE / f"{ident}-{nom}.webp", method=6, **o)


def relief(ident, fond, session):
    plan = decouper(fond, profondeur(session, fond, centre_de(ident)), ident)
    if os.environ.get("CONTROLE"):
        cv2.imwrite(f"{os.environ['CONTROLE']}/{ident}.png", (plan * 60).astype(np.uint8))
    # Tout calculer avant de toucher aux fichiers : une erreur en route laisse les anciens plans en place.
    neufs = {i: c if i else c[..., :3] for i, c in calques(fond, plan, ident) if c is not None}
    for i, calque in neufs.items():
        ecrire(calque, ident, f"plan{i}", quality=74)
    for i in set(range(len(PLANS))) - set(neufs):
        (SORTIE / f"{ident}-plan{i}.webp").unlink(missing_ok=True)


def traiter(source, net, session):
    ident = source.stem
    if RELIEF:
        fond = np.asarray(Image.open(SORTIE / f"{ident}-fond.webp").convert("RGB")).astype(np.float32)
        return relief(ident, fond, session)
    a = np.asarray(Image.open(source).convert("RGB"))
    hd = agrandir(net, a)
    SORTIE.mkdir(parents=True, exist_ok=True)
    if ident in SANS_BRANCHE:
        fond = hd
    else:
        fond, calque = separer(a, hd, ident)
        ecrire(calque, ident, "branche", quality=82)
    ecrire(fond, ident, "fond", quality=82)
    relief(ident, fond, session)


if __name__ == "__main__":
    dossier, voulus = Path(sys.argv[1]), set(sys.argv[2:])
    net = ncnn.Net()
    net.opt.use_vulkan_compute = False
    net.load_param(str(MODELES / "realesr-animevideov3-x4.param"))
    net.load_model(str(MODELES / "realesr-animevideov3-x4.bin"))
    session = ort.InferenceSession(str(MODELES / "depth_anything_v2_vits.onnx"))
    for f in sorted([*dossier.glob("*.jpg"), *dossier.glob("*.png")]):
        if not voulus or f.stem in voulus:
            traiter(f, net, session)
            print(f.stem, flush=True)
