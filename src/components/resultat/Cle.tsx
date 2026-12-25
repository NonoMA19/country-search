import type { ReactNode } from "react";

// Un chiffre clé en haut de la fiche : le nombre en gros, une barre, un mot.
export default function Cle({ nom, children, part, mot }: { nom: string; children: ReactNode; part: number; mot: string }) {
  return (
    <li className="flex min-w-0 flex-col rounded-2xl border border-bord bg-blanc p-3">
      <p className="text-xs leading-tight font-semibold text-encre-douce sm:text-sm">{nom}</p>
      <p className="mt-auto pt-2 text-[1.625rem] leading-none font-extrabold tracking-tight sm:text-4xl">{children}</p>
      <span aria-hidden="true" className="mt-2.5 block h-2 overflow-hidden rounded-full bg-bord"><span className="jauge block h-full rounded-full bg-violet" style={{ width: `${part * 100}%` }} /></span>
      <p className="mt-1.5 text-xs leading-tight text-encre-douce">{mot}</p>
    </li>
  );
}
