// La caméra qui tourne autour du monument, à partir d'un seul dessin découpé en 5 plans (scripts/illustrations.py).
// Comme un décor de théâtre en papier : quand la caméra tourne, ce qui est loin glisse d'un côté, ce qui est près glisse de
// l'autre, et le monument reste au centre. À la fin tous les plans sont à leur place : on voit le dessin lui-même.
// Seulement des transformations CSS, préparées d'avance : la carte graphique les joue sans bloquer la page.

export const DUREE_TOUR = 4600; // ms
// La distance de chaque plan : 0 le ciel, 0,5 le monument, 1 tout près. Les mêmes que PLANS dans scripts/illustrations.py.
export const PLANS = [0, 0.26, 0.5, 0.68, 0.86];
const POSES = 46; // le mouvement est décrit par 47 positions, le navigateur remplit entre elles

const doux = (t: number) => 0.5 - 0.5 * Math.cos(Math.PI * Math.min(1, Math.max(0, t)));

// La trajectoire : près du monument, on tourne d'un côté à l'autre, puis on recule et on revient en face.
// Le départ est du côté où le grand arbre de gauche entre dans l'image : on ne voit pas ce qu'il cache.
export function trajectoire(t: number) {
  const angle = 0.2 * Math.cos(1.5 * Math.PI * doux(t)) * (1 - 0.45 * doux(t));
  return {
    angle,
    hauteur: 0.05 * (1 - doux(t * 1.4)),
    // Toujours assez près pour que le bord d'un plan décalé n'entre jamais dans l'image.
    zoom: 1 + 0.42 * (1 - doux((t - 0.2) / 0.8)) + 1.15 * (Math.sqrt(angle * angle + 0.0004) - 0.02),
  };
}

// Les positions d'un plan pendant le tour. Les décalages sont en pour cent du cadre.
export function poses(plan: number): Keyframe[] {
  return Array.from({ length: POSES + 1 }, (_, n) => {
    const { angle, hauteur, zoom } = trajectoire(n / POSES);
    const d = PLANS[plan] - 0.5;
    const taille = zoom * (1 + (zoom - 1) * 0.5 * d);
    return { transform: `translate3d(${(angle * d * 100).toFixed(3)}%, ${(hauteur * d * 100).toFixed(3)}%, 0) scale(${taille.toFixed(4)})` };
  });
}

// Tout le décor pivote un peu avec la caméra.
export const pivots = (): Keyframe[] =>
  Array.from({ length: POSES + 1 }, (_, n) => ({ transform: `perspective(1400px) rotateY(${(trajectoire(n / POSES).angle * -38).toFixed(3)}deg)` }));

// Joue le tour sur les plans d'une scène. Répond quand la caméra est arrivée, ou dès que « stop » est demandé.
export async function tourner(decor: HTMLElement, stop: AbortSignal) {
  if (stop.aborted) return;
  const plans = [...decor.querySelectorAll<HTMLElement>("[data-plan]")];
  const reglage: KeyframeAnimationOptions = { duration: DUREE_TOUR, easing: "linear", fill: "both" };
  const mouvements = [decor.animate(pivots(), reglage), ...plans.map((p) => p.animate(poses(Number(p.dataset.plan)), reglage))];
  const arreter = () => mouvements.forEach((m) => m.cancel());
  stop.addEventListener("abort", arreter);
  await Promise.allSettled(mouvements.map((m) => m.finished));
  stop.removeEventListener("abort", arreter);
}
