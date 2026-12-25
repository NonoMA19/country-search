"use client";

import { useEffect, useRef, useState } from "react";
import { mouvementReduit } from "@/lib/animation";

// Un nombre qui monte jusqu'à sa valeur en 0,7 s quand il apparaît. Lecteurs d'écran : la valeur finale, une seule fois.
// Moins de mouvement demandé : la valeur, tout de suite.
export default function Compteur({ valeur, suite = "" }: { valeur: number; suite?: string }) {
  // null : rien ne bouge, on montre la valeur du moment (toujours le cas si la personne préfère moins de mouvement).
  const [vu, setVu] = useState<number | null>(null);
  // Le nombre à l'écran, d'où part le mouvement : 0 à l'arrivée, puis ce qu'on voit quand le classement change.
  const affiche = useRef(0);
  useEffect(() => {
    const de = affiche.current;
    let image = 0;
    // Réglage changé pendant un mouvement : on montre la valeur, pas le nombre où il s'est arrêté.
    if (mouvementReduit()) { affiche.current = valeur; image = requestAnimationFrame(() => setVu(null)); return () => cancelAnimationFrame(image); }
    const depart = performance.now();
    const avancer = (n: number) => {
      const t = Math.min(1, Math.max(0, (n - depart) / 700));
      affiche.current = Math.round(de + (valeur - de) * (1 - (1 - t) ** 3));
      setVu(affiche.current);
      if (t < 1) image = requestAnimationFrame(avancer);
      else setVu(null);
    };
    image = requestAnimationFrame(avancer);
    return () => cancelAnimationFrame(image);
  }, [valeur]);
  return <><span aria-hidden="true">{vu ?? valeur}{suite}</span><span className="sr-only">{valeur}{suite}</span></>;
}
