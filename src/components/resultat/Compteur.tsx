"use client";

import { useEffect, useState } from "react";
import { mouvementReduit } from "@/lib/animation";

// Un nombre qui monte jusqu'à sa valeur en 0,7 s quand il apparaît. Lecteurs d'écran : la valeur finale, une seule fois.
// Moins de mouvement demandé : la valeur, tout de suite.
export default function Compteur({ valeur, suite = "" }: { valeur: number; suite?: string }) {
  const [vu, setVu] = useState(valeur);
  useEffect(() => {
    if (mouvementReduit()) return;
    let image = 0;
    const depart = performance.now();
    const avancer = (n: number) => {
      const t = Math.min(1, Math.max(0, (n - depart) / 700));
      setVu(Math.round(valeur * (1 - (1 - t) ** 3)));
      if (t < 1) image = requestAnimationFrame(avancer);
    };
    image = requestAnimationFrame(avancer);
    return () => cancelAnimationFrame(image);
  }, [valeur]);
  return <><span aria-hidden="true">{vu}{suite}</span><span className="sr-only">{valeur}{suite}</span></>;
}
