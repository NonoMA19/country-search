"use client";

import { useState, useSyncExternalStore, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { Check, ChevronDown, Play } from "lucide-react";

// Les animations de la section 12, chacune rejouable par un bouton. La durée affichée est lue dans le CSS
// (variables --d-… de proto.css) : ce qu'on lit est ce qui tourne.
const rien = () => () => {};
function useDuree(variable: string) {
  return useSyncExternalStore(rien, () => {
    const el = document.querySelector(".proto");
    const v = el ? getComputedStyle(el).getPropertyValue(variable).trim() : "";
    // Le navigateur peut écrire « .18s » : on affiche toujours des millisecondes (« 180 ms »).
    const n = parseFloat(v);
    if (Number.isNaN(n)) return "";
    return `${Math.round(v.endsWith("ms") ? n : n * 1000)}\u00a0ms`;
  }, () => "");
}
const MOUVEMENT = "(prefers-reduced-motion: reduce)";
function abonnerMouvement(f: () => void) {
  const m = window.matchMedia(MOUVEMENT);
  m.addEventListener("change", f);
  return () => m.removeEventListener("change", f);
}

function Demo({ titre, variable, regle, children, rejouer, libelle = "Rejouer" }: { titre: string; variable: string; regle: string; children: ReactNode; rejouer: () => void; libelle?: string }) {
  const duree = useDuree(variable);
  return (
    <div className="surface flex flex-col p-4">
      <p className="font-semibold">{titre}</p>
      <p className="t-second">{regle} · <span className="t-chiffre" data-duree>{duree || "…"}</span></p>
      <div className="mt-3 flex min-h-36 flex-1 items-center justify-center overflow-hidden rounded-xl bg-(--canvas) p-4" aria-hidden="true">{children}</div>
      <button type="button" onClick={rejouer} className="btn-secondaire mt-3 min-h-11 w-full text-[0.9375rem]">
        <Play aria-hidden="true" className="h-4 w-4" /> {libelle}<span className="sr-only"> : {titre}</span>
      </button>
    </div>
  );
}

const PAYS = ["Australie", "Japon", "Corée du Sud", "Pays-Bas", "Allemagne"];

export default function Animations() {
  const [cle, setCle] = useState<Record<string, number>>({});
  const relancer = (id: string) => setCle((c) => ({ ...c, [id]: (c[id] ?? 0) + 1 }));
  const [choisi, setChoisi] = useState(false);
  const [ouvert, setOuvert] = useState(false);
  const [ordre, setOrdre] = useState(PAYS);
  const reduit = useSyncExternalStore(abonnerMouvement, () => window.matchMedia(MOUVEMENT).matches, () => false);

  function melanger() {
    const suivant = [...ordre.slice(1), ordre[0]].reverse();
    const doc = document as Document & { startViewTransition?: (f: () => void) => unknown };
    if (!doc.startViewTransition || reduit) return setOrdre(suivant);
    doc.startViewTransition(() => flushSync(() => setOrdre(suivant)));
  }

  return (
    <div>
      {reduit && <p className="statut statut-attention mb-4">Ton appareil demande moins de mouvement : les déplacements deviennent un simple fondu.</p>}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Demo titre="Sélection d’une carte" variable="--d-selection" regle="150 à 200 ms" rejouer={() => setChoisi(!choisi)} libelle={choisi ? "Désélectionner" : "Sélectionner"}>
          <div className="carte-reponse w-44" data-etat={choisi ? "choisi" : undefined}>
            <span className="block h-16 bg-(--menthe-doux)" />
            <span className="carte-texte block p-3 text-sm font-bold">La nature</span>
            <span className="carte-coche"><Check className="h-4 w-4" strokeWidth={3} /> Choisi</span>
          </div>
        </Demo>
        <Demo titre="Changement de question" variable="--d-ecran" regle="180 à 240 ms" rejouer={() => relancer("ecran")}>
          <div key={cle.ecran ?? 0} className="anim-ecran w-full max-w-56">
            <p className="t-label text-(--encre-douce)">Question 12</p>
            <p className="mt-1 font-bold">Ton décor au quotidien ?</p>
            <div className="mt-2 grid grid-cols-2 gap-1.5"><span className="h-8 rounded-lg bg-(--blanc)" /><span className="h-8 rounded-lg bg-(--blanc)" /></div>
          </div>
        </Demo>
        <Demo titre="Transition de chapitre" variable="--d-chapitre" regle="200 à 280 ms" rejouer={() => relancer("chapitre")}>
          <div key={cle.chapitre ?? 0} className="text-center">
            <span className="pastille cat-vivre anim-chapitre">Chapitre 4 · Ta vie</span>
            <p className="anim-chapitre mt-2 text-lg font-bold">Ton décor, tes week-ends</p>
          </div>
        </Demo>
        <Demo titre="Réorganisation d’un classement" variable="--d-classement" regle="250 à 350 ms" rejouer={melanger} libelle="Réordonner">
          <ol className="w-full max-w-56 space-y-1">
            {ordre.map((p, i) => (
              <li key={p} style={{ viewTransitionName: `demo-${p.replace(/\W/g, "")}` }} className="flex justify-between rounded-lg bg-(--blanc) px-3 py-1 text-sm">
                <span><span className="t-chiffre mr-2 text-(--encre-douce)">{i + 1}</span>{p}</span>
              </li>
            ))}
          </ol>
        </Demo>
        <Demo titre="Apparition des villes" variable="--d-revele" regle="180 à 250 ms" rejouer={() => relancer("revele")}>
          <div key={cle.revele ?? 0} className="grid w-full grid-cols-3 gap-2">
            {["Tokyo", "Osaka", "Fukuoka"].map((v, i) => (
              <div key={v} className="anim-revele rounded-lg bg-(--blanc) p-2 text-center text-sm font-semibold" style={{ animationDelay: `${i * 60}ms` }}>
                <span className="mb-1 block h-8 rounded bg-(--bleu-doux)" />{v}
              </div>
            ))}
          </div>
        </Demo>
        <Demo titre="Mise à jour d’un résultat" variable="--d-resultat" regle="200 à 300 ms" rejouer={() => relancer("jauge")}>
          <div className="w-full max-w-56">
            <div className="flex justify-between text-sm font-semibold"><span>Il te ressemble</span><span className="t-chiffre">71 %</span></div>
            <div className="jauge mt-2"><span key={cle.jauge ?? 0} className="anim-jauge" style={{ width: "71%" }} /></div>
          </div>
        </Demo>
        <Demo titre="Ouverture d’une fiche visa" variable="--d-fiche" regle="180 à 240 ms" rejouer={() => setOuvert(!ouvert)} libelle={ouvert ? "Replier" : "Déplier"}>
          <div className="w-full max-w-60 rounded-xl bg-(--blanc)">
            <p className="flex items-center justify-between px-3 py-2 text-sm font-semibold text-(--violet)">Voir le détail <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${ouvert ? "rotate-180" : ""}`} /></p>
            <div className="depliable" data-ouvert={ouvert}><div><p className="border-t border-(--bord) px-3 py-2 text-sm">Conditions, source et date de vérification.</p></div></div>
          </div>
        </Demo>
      </div>
    </div>
  );
}
