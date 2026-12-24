"""Prépare les illustrations des villes pour le site.

Pour chaque image d'origine <id>.jpg (ou .png) d'un dossier :
  1. public/illustrations/pays/<id>.webp          : l'image complète ;
  2. public/illustrations/pays/<id>-fond.webp     : la même, sans la branche du haut à droite (ciel reconstitué) ;
  3. public/illustrations/pays/<id>-branche.webp  : cette branche seule, sur fond transparent.
Le site pose la branche devant la ville : elle peut donc bouger à part (src/components/SceneVille.tsx).

Usage : python3 scripts/illustrations.py <dossier des originaux> [id…]     (paquets : numpy, scipy, pillow)
Puis ajouter le pays dans src/lib/illustrations.ts et lancer npm run test:illustrations.
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage as nd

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
SANS_BRANCHE = set()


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


def traiter(source):
    ident = source.stem
    im = Image.open(source).convert("RGB")
    a = np.asarray(im).astype(np.float32)
    SORTIE.mkdir(parents=True, exist_ok=True)
    if source.resolve() != (SORTIE / f"{ident}.webp").resolve() and source.suffix != ".webp":
        im.save(SORTIE / f"{ident}.webp", quality=84, method=6)
    if ident in SANS_BRANCHE:
        im.save(SORTIE / f"{ident}-fond.webp", quality=84, method=6)
        return ident, 0
    x0, y1, m = branche(a, ident)
    # Le bord de la branche est mélangé au ciel : on l'efface un peu plus large dans le fond, on l'adoucit dans la branche.
    trou = nd.binary_dilation(m, iterations=5)
    alpha = np.clip(nd.gaussian_filter(nd.binary_erosion(m, iterations=1, border_value=1).astype(np.float32), 0.8), 0, 1)
    fond = a.copy()
    z = fond[:y1, x0:]
    # Chaque trou reprend la couleur du ciel le plus proche sur sa gauche : les longs nuages plats se prolongent.
    idx = np.where(~trou, np.arange(z.shape[1])[None], 0)
    np.maximum.accumulate(idx, axis=1, out=idx)
    rempli = z[np.arange(z.shape[0])[:, None], idx]
    vide = trou & (idx == 0) & trou[:, :1]
    rempli[vide] = np.broadcast_to(ciel_par_ligne(a, y1)[:, None], z.shape)[vide]
    doux = np.stack([nd.gaussian_filter(rempli[..., c], (2.2, 6)) for c in range(3)], axis=2)
    f = nd.gaussian_filter(trou.astype(np.float32), 1.0)[..., None] * trou[..., None]
    z[:] = np.where(trou[..., None], doux * np.maximum(f, 0.6) + rempli * (1 - np.maximum(f, 0.6)), z)
    Image.fromarray(fond.clip(0, 255).astype(np.uint8)).save(SORTIE / f"{ident}-fond.webp", quality=84, method=6)
    # Même taille que l'image entière : les deux calques se superposent exactement.
    calque = np.zeros((*a.shape[:2], 4), np.uint8)
    calque[:y1, x0:, :3] = a[:y1, x0:]
    calque[:y1, x0:, 3] = (alpha * 255).astype(np.uint8)
    calque[calque[..., 3] == 0] = 0
    Image.fromarray(calque).save(SORTIE / f"{ident}-branche.webp", quality=84, method=6)
    return ident, float(m.mean())


if __name__ == "__main__":
    dossier, voulus = Path(sys.argv[1]), set(sys.argv[2:])
    for f in sorted([*dossier.glob("*.jpg"), *dossier.glob("*.png"), *dossier.glob("*.webp")]):
        if not voulus or f.stem in voulus:
            nom, part = traiter(f)
            print(f"{nom} : branche {part:.0%} de la zone")
