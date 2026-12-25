"use client";

import Image from "next/image";
import Drapeau from "@/components/Drapeau";
import { PaysageSimple } from "@/components/SceneVille";
import Compteur from "@/components/resultat/Compteur";
import { useFlip } from "@/lib/animation";
import { ILLUSTRATIONS } from "@/lib/illustrations";
import type { Ligne } from "@/lib/moteur";

// La vue d'ensemble : les 3 pays côte à côte dès l'arrivée, leur score en gros. Toucher un pays l'affiche dessous.
// Quand l'ordre change (départage, filtre), les cartes glissent vers leur nouvelle place.
export default function Podium({ top, choisi, choisir }: { top: Ligne[]; choisi: string | undefined; choisir: (id: string) => void }) {
  const ref = useFlip<HTMLDivElement>(top.map((l) => l.pays.id).join(","));
  return (
    <div ref={ref} role="group" aria-label="Ton top 3" className="mt-5 grid grid-cols-3 gap-2 sm:gap-4">
      {top.map((l, i) => {
        const p = l.pays, actif = p.id === choisi;
        return (
          <button key={p.id} type="button" data-flip={p.id} aria-pressed={actif} onClick={() => choisir(p.id)} className="carte-podium group flex min-w-0 flex-col overflow-hidden rounded-2xl border bg-blanc text-left">
            <span aria-hidden="true" className="relative block aspect-4/3 w-full overflow-hidden bg-bleu-doux sm:aspect-2/1 lg:aspect-3/1">
              {ILLUSTRATIONS[p.id]
                ? <Image src={`/illustrations/pays/${p.id}-fond.webp`} alt="" fill sizes="(min-width: 1152px) 350px, 33vw" className="object-cover object-[50%_30%] transition-transform duration-500 group-hover:scale-105" />
                : <PaysageSimple />}
              <span className="absolute top-1.5 left-1.5 rounded-full bg-blanc px-2 py-0.5 text-xs font-bold sm:top-3 sm:left-3 sm:text-sm">N° {i + 1}</span>
            </span>
            <span className="flex w-full min-w-0 flex-1 flex-col p-2 sm:p-4">
              <span className="flex min-w-0 items-center gap-2 text-sm leading-tight font-semibold sm:text-lg"><Drapeau iso2={p.iso2} className="hidden h-4 w-6 sm:block" /><span className="min-w-0 break-words">{p.nom}</span></span>
              <span className="mt-auto pt-1 text-[1.625rem] leading-none font-extrabold tracking-tight text-violet sm:text-5xl"><Compteur valeur={Math.round(l.score)} suite={"\u00a0%"} /></span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
