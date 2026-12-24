"use client";

import { useEffect, useRef, useState } from "react";
import { mouvementReduit } from "@/lib/animation";

// Un nombre qui monte jusqu'à sa valeur en 0,7 s quand il apparaît. Lecteurs d'écran : la valeur finale, une seule fois.
// Moins de mouvement demandé : la valeur, tout de suite.
export default function Compteur({ valeur, suite = "" }: { valeur: number; suite?: string }) {
  // null : rien ne bouge, on montre la valeur du moment (toujours le cas si la personne préfère moins de mouvement).
  const [vu, setVu] = useState<number | null>(null);
  // D'où il part : 0 à l'arrivée, l'ancienne valeur quand le classement change.
  const avant = useRef(0);
  useEffect(() => {
    const de = avant.current;
    avant.current = valeur;
    if (mouvementReduit()) return;
    let image = 0;
    const depart = performance.now();
    const avancer = (n: number) => {
      const t = Math.min(1, Math.max(0, (n - depart) / 700));
      setVu(Math.round(de + (valeur - de) * (1 - (1 - t) ** 3)));
      if (t < 1) image = requestAnimationFrame(avancer);
      else setVu(null);
    };
    image = requestAnimationFrame(avancer);
    return () => cancelAnimationFrame(image);
  }, [valeur]);
  return <><span aria-hidden="true">{vu ?? valeur}{suite}</span><span className="sr-only">{valeur}{suite}</span></>;
}
