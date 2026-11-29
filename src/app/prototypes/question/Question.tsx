"use client";

import { useId, useState } from "react";
import { ArrowLeft, Check, ChevronDown } from "lucide-react";
import Illustration from "../_composants/Image";
import Logo from "@/components/Logo";

type Option = { id: string; label: string; phrase: string; image: { nom: string; recadre: "bas" | "plein" } };
type Props = {
  titre: string; texte: string; theme: string; max: number;
  chapitre: { numero: number; titre: string; total: number };
  aide: { enjeu: string; cartes: { pastille: string; texte: string }[] } | null;
  options: Option[];
};

// Une option est présélectionnée pour montrer l'état « sélectionné » dès l'arrivée ; une deuxième montre « désactivé ».
const DEPART = ["nature"];

export default function Question({ titre, texte, theme, max, chapitre, aide, options }: Props) {
  const [choisies, setChoisies] = useState<string[]>(DEPART);
  const [aideOuverte, setAideOuverte] = useState(false);
  const [message, setMessage] = useState("");
  const idAide = useId();
  const plein = choisies.length >= max;

  function basculer(id: string) {
    const actif = choisies.includes(id);
    // Désactivé, mais toujours atteignable au clavier : on dit pourquoi au lieu de ne rien faire.
    if (!actif && plein) { setMessage(`Tu as déjà choisi ${max} décors : retire-en un pour choisir celui-ci.`); return; }
    setMessage("");
    setChoisies((c) => (actif ? c.filter((x) => x !== id) : [...c, id]));
  }

  const progression = (
    <div>
      <div className="flex items-center justify-between gap-3">
        <p className="t-label anim-chapitre">Chapitre {chapitre.numero} sur {chapitre.total} · {chapitre.titre}</p>
        <span className="pastille cat-vivre anim-chapitre">{theme}</span>
      </div>
      <div className="mt-2.5 grid grid-cols-5 gap-1.5" role="img" aria-label={`Chapitre ${chapitre.numero} sur ${chapitre.total}`}>
        {Array.from({ length: chapitre.total }, (_, i) => (
          <span key={i} className="h-1.5 overflow-hidden rounded-full bg-(--violet-doux)">
            <span className="block h-full rounded-full bg-(--violet)" style={{ width: i < chapitre.numero - 1 ? "100%" : i === chapitre.numero - 1 ? "40%" : "0%" }} />
          </span>
        ))}
      </div>
    </div>
  );

  const pourquoi = aide && (
    <div className="mt-4">
      <button type="button" aria-expanded={aideOuverte} aria-controls={idAide} onClick={() => setAideOuverte(!aideOuverte)}
        className="inline-flex min-h-11 items-center gap-1.5 rounded-xl text-[0.9375rem] font-semibold text-(--violet)">
        Pourquoi on te demande ça ?
        <ChevronDown aria-hidden="true" className={`h-4 w-4 transition-transform duration-200 ${aideOuverte ? "rotate-180" : ""}`} />
      </button>
      <div id={idAide} className="depliable" data-ouvert={aideOuverte} inert={!aideOuverte}>
        <div>
          <div className="surface mt-2 p-4">
            <p className="font-semibold">{aide.enjeu}</p>
            <ul className="mt-2 space-y-2">
              {aide.cartes.map((c) => (
                <li key={c.pastille} className="t-second"><span className="font-semibold text-(--encre)">{c.pastille} : </span>{c.texte}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );

  const actions = (
    <div className="flex flex-col gap-1 lg:flex-row lg:flex-wrap lg:items-center lg:gap-x-4 lg:gap-y-3">
      <p className="t-second text-center lg:w-full lg:text-left" aria-live="polite">
        {message || (plein ? `${max} choisis : c’est le maximum.` : `${choisies.length} sur ${max} au plus`)}
      </p>
      <button type="button" className="btn-principal w-full lg:w-auto lg:min-w-56" aria-disabled={choisies.length === 0}>Continuer</button>
      <button type="button" className="t-second min-h-11 rounded-xl font-semibold lg:px-3 hover:text-(--encre)">Passer</button>
    </div>
  );

  return (
    <div className="flex min-h-[calc(100vh-2.75rem)] flex-col bg-(--canvas)">
      <header className="border-b border-(--bord) bg-(--blanc)">
        <div className="mx-auto grid max-w-[1240px] grid-cols-[1fr_auto_1fr] items-center px-5 py-2 lg:px-8">
          <button type="button" className="inline-flex min-h-11 items-center gap-1.5 justify-self-start rounded-xl pr-2 font-semibold"><ArrowLeft aria-hidden="true" className="h-5 w-5" /> Retour</button>
          <Logo href="/prototypes" nom="Orizo, retour aux prototypes" />
          <span aria-hidden="true" />
        </div>
      </header>

      <main className="anim-ecran mx-auto flex w-full max-w-[1240px] flex-1 flex-col px-5 pt-5 lg:grid lg:grid-cols-12 lg:gap-12 lg:px-8 lg:pt-12">
        {/* Ordinateur : la question à gauche, les choix à droite (brief 11). */}
        <section className="lg:col-span-4 lg:flex lg:flex-col">
          {progression}
          <h1 id="titre-question" tabIndex={-1} className="t-h2 mt-6 outline-none lg:mt-10 lg:text-[2.25rem] lg:leading-[1.15]">{titre}</h1>
          <p className="mt-2 text-lg">{texte}</p>
          {pourquoi}
          <div className="mt-auto hidden pt-10 pb-12 lg:block">{actions}</div>
        </section>

        <section aria-labelledby="titre-question" className="mt-5 lg:col-span-8 lg:mt-0 lg:pb-12">
          <div role="group" aria-labelledby="titre-question" className="grid grid-cols-2 gap-3 lg:gap-5">
            {options.map((o) => {
              const actif = choisies.includes(o.id);
              const desactive = !actif && plein;
              return (
                <button key={o.id} type="button" onClick={() => basculer(o.id)} aria-pressed={actif} aria-disabled={desactive || undefined}
                  aria-describedby={`${o.id}-d`} className="carte-reponse">
                  <span className="carte-image" aria-hidden="true">
                    <Illustration nom={o.image.nom} alt="" recadre={o.image.recadre} sizes="(min-width: 1024px) 380px, 45vw" />
                  </span>
                  <span className="carte-texte block p-3 lg:p-5">
                    <span className="block leading-snug font-bold lg:text-[1.1875rem]">{o.label}</span>
                    <span id={`${o.id}-d`} className="t-second mt-1 block lg:text-[0.9375rem]">{o.phrase}</span>
                  </span>
                  <span className="carte-coche" aria-hidden="true"><Check className="h-4 w-4" strokeWidth={3} /> Choisi</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Téléphone : la barre d'action collée en bas, à portée du pouce. */}
        <div className="sticky bottom-0 -mx-5 mt-auto border-t border-(--bord) bg-(--canvas)/95 px-5 pt-2 pb-2 backdrop-blur lg:hidden">{actions}</div>
      </main>
    </div>
  );
}
