"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { MapPin } from "lucide-react";
import { mouvementReduit } from "@/lib/animation";
import { PLANS, tourner } from "@/lib/tour-ville";
import { AMBIANCE_SIMPLE, ILLUSTRATIONS, type Forme } from "@/lib/illustrations";

// La ville du pays, en trois plans : la ville au fond, la branche devant, puis quelques pétales ou feuilles.
// Première rencontre avec un pays (« tour ») : la caméra tourne autour du monument et s'arrête sur le dessin, puis la
// branche arrive et les feuilles tombent. Le tour n'est joué qu'une fois par pays et par visite : ensuite (retour sur
// l'onglet, ouverture du dossier, clic sur l'image), seules les feuilles tombent. Rien ne tourne en boucle.
// Le pays surprise n'a pas de tour : la ville se pose, simplement. Styles : src/app/scene.css.
// La carte qui contient la scène porte data-scene : elle reçoit data-vu (à l'écran) et data-pret (image chargée),
// ce qui lance aussi les jauges de la carte. La scène porte data-phase : attente, tour, feuilles (la branche arrive),
// retombe (elle est déjà là, un souffle de vent suffit).
const dejaVues = new Set<string>();

const DESSINS: Record<Forme, ReactNode> = {
  petale: <path d="M10 1C15 5 16 13 10 19 4 13 5 5 10 1Z" />,
  feuille: <path d="M10 0C13 3 17 5 16 10 15 15 12 16 10.6 17V20H9.4V17C8 16 5 15 4 10 3 5 7 3 10 0Z" />,
  ginkgo: <path d="M9.5 20 9 12C5 12 1 9 0 5 4 1 8 2 10 5 12 2 16 1 20 5 19 9 15 12 11 12L10.5 20Z" />,
  pompon: <circle cx="10" cy="10" r="7" />,
};
// Départ (en % de la largeur et de la hauteur), taille, retard et durée de chaque pétale : fixes, donc identiques partout.
const CHUTES = [
  { x: 92, y: 6, t: 15, d: 0.5, s: 3.6 }, { x: 78, y: 12, t: 12, d: 0.9, s: 3.9 }, { x: 86, y: 24, t: 17, d: 0.2, s: 3.4 },
  { x: 68, y: 4, t: 11, d: 0.7, s: 4.1 }, { x: 97, y: 30, t: 13, d: 1, s: 3.7 }, { x: 73, y: 20, t: 14, d: 0.4, s: 4 },
];

export function PaysageSimple() {
  return (
    <svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="scene-image">
      <circle cx="800" cy="250" r="74" fill="var(--jaune)" />
      <path d="M90 210h470c-40-22-96-14-120-34-34-26-96-24-126 0-40-12-150 8-224 34Zm650 150h390c-44-20-90-12-112-28-30-20-80-18-104 2-36-8-112 8-174 26Z" fill="var(--blanc)" />
      <path d="M0 520 220 380l170 110 210-160 240 170 170-90 190 110v300H0Z" fill="color-mix(in srgb, var(--violet) 45%, var(--bleu))" />
      <path d="M0 600c200-90 380-70 560-20s420 40 640-60v280H0Z" fill="var(--menthe)" />
      <path d="M0 690c260-60 460-10 640 10s380 10 560-40v140H0Z" fill="var(--menthe-fonce)" />
    </svg>
  );
}

export default function SceneVille({ pays, className = "", sizes, immediat = false, avance = false, tour = false, children }: {
  pays: { id: string; ville: string };
  className?: string;
  sizes: string;
  immediat?: boolean; // en haut de page : image demandée dès le HTML
  avance?: boolean; // charger même si la carte est cachée (les onglets du top 3)
  tour?: boolean; // la caméra tourne autour du monument la première fois
  children?: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const image = ILLUSTRATIONS[pays.id];
  const { forme, couleurs } = image ?? AMBIANCE_SIMPLE;
  // Déjà rencontré pendant cette visite : le dessin est là tout de suite, sans arrivée.
  const [connu] = useState(() => tour && dejaVues.has(pays.id));
  // Les plans du décor ne sont téléchargés que pour le tour, et retirés dès qu'il est fini.
  const [decor, setDecor] = useState(false);

  useEffect(() => {
    const scene = ref.current;
    if (!scene) return;
    const carte = scene.closest<HTMLElement>("[data-scene]") ?? scene;
    const img = scene.querySelector<HTMLImageElement>("img");
    let aLecran = false;

    const jouer = () => {
      if (!aLecran || !("pret" in carte.dataset) || scene.dataset.phase) return;
      if (tour && image && img?.naturalWidth && !mouvementReduit() && !dejaVues.has(pays.id)) {
        scene.dataset.phase = "attente";
        setDecor(true);
        return;
      }
      scene.dataset.phase = tour && dejaVues.has(pays.id) ? "retombe" : "feuilles";
      if (tour) { dejaVues.add(pays.id); scene.dataset.connu = ""; }
    };
    const pret = () => { carte.dataset.pret = ""; jouer(); };
    const vue = new IntersectionObserver(([e]) => {
      aLecran = e.isIntersecting;
      if (aLecran) { carte.dataset.vu = ""; jouer(); return; }
      // Onglet refermé ou carte sortie de l'écran : la caméra s'arrête, le dessin fixe reste.
      setDecor(false);
      if (scene.offsetParent === null) { delete carte.dataset.vu; delete scene.dataset.phase; }
    }, { threshold: 0.25 });
    if (!img || img.complete) pret();
    img?.addEventListener("load", pret);
    img?.addEventListener("error", pret);
    vue.observe(scene);
    return () => { vue.disconnect(); img?.removeEventListener("load", pret); img?.removeEventListener("error", pret); };
  }, [tour, image, pays.id]);

  // Le tour : attendre tous les plans, tourner, puis laisser la place au dessin et aux feuilles.
  useEffect(() => {
    const scene = ref.current;
    const theatre = scene?.querySelector<HTMLElement>(".scene-decor");
    if (!decor || !scene || !theatre) return;
    theatre.style.setProperty("--r", String(theatre.clientWidth / theatre.clientHeight));
    const stop = new AbortController();
    void (async () => {
      const photos = [...theatre.querySelectorAll("img")];
      const chargees = Promise.all(photos.map((i) => i.decode().then(() => true, () => false)));
      // Réseau trop lent : pas de tour, le dessin est déjà là.
      let minuterie: ReturnType<typeof setTimeout> | undefined;
      const pret = await Promise.race([chargees.then((l) => l.every(Boolean)), new Promise<boolean>((r) => { minuterie = setTimeout(() => r(false), 5000); })]);
      clearTimeout(minuterie);
      if (stop.signal.aborted) return;
      dejaVues.add(pays.id);
      if (pret) {
        // Plans arrivés tard : le dessin est déjà affiché, on passe à la caméra en fondu et non d'un coup.
        if (Number(getComputedStyle(theatre.parentElement!).opacity) > 0.1) theatre.dataset.tard = "";
        scene.dataset.phase = "tour";
        await tourner(theatre, stop.signal);
      }
      if (stop.signal.aborted) return;
      scene.dataset.connu = "";
      scene.dataset.phase = "feuilles";
      setTimeout(() => { if (!stop.signal.aborted) setDecor(false); }, 500); // le temps du fondu vers le dessin
    })();
    return () => {
      stop.abort();
      // Interrompu en route : le dessin, sans rejouer.
      if (scene.dataset.phase === "attente" || scene.dataset.phase === "tour") {
        if (dejaVues.has(pays.id)) { scene.dataset.connu = ""; scene.dataset.phase = "retombe"; } else delete scene.dataset.phase;
      }
    };
  }, [decor, pays.id]);

  // Un clic sur l'image fait retomber quelques feuilles, sans rejouer le reste.
  const feuilles = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!["feuilles", "retombe"].includes(e.currentTarget.dataset.phase ?? "")) return;
    for (const f of e.currentTarget.querySelectorAll(".scene-petale")) for (const a of f.getAnimations()) { a.cancel(); a.play(); }
  };

  // À la souris seulement : chaque plan se décale un peu, la branche plus que la ville.
  const suivre = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || mouvementReduit()) return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--px", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    e.currentTarget.style.setProperty("--py", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  };
  const quitter = (e: React.PointerEvent<HTMLDivElement>) => { e.currentTarget.style.removeProperty("--px"); e.currentTarget.style.removeProperty("--py"); };

  const chargement = immediat ? ({ preload: true } as const) : ({ loading: avance ? "eager" : "lazy" } as const);
  return (
    <div ref={ref} className={`scene ${className}`} data-tour={tour || undefined} data-connu={connu || undefined} data-illustration={image ? pays.id : "paysage"} onPointerMove={suivre} onPointerLeave={quitter} onClick={feuilles}>
      <div className="scene-plan scene-plan-fond">
        <div className="scene-defile">
        <div className="scene-pose">
          {image ? <Image src={`/illustrations/pays/${pays.id}-fond.webp`} alt={`Illustration de ${image.alt}`} fill sizes={sizes} quality={88} className="scene-image" {...chargement} /> : <PaysageSimple />}
          {decor && image && (
            <div className="scene-decor" aria-hidden="true" style={{ "--cx": image.centre[0], "--cy": image.centre[1] } as React.CSSProperties}>
              {PLANS.map((_, n) => (image.sansPlans?.includes(n) ? null : (
                <div key={n} data-plan={n} className="scene-carton"><Image src={`/illustrations/pays/${pays.id}-plan${n}.webp`} alt="" fill sizes={sizes} quality={88} className="scene-image" loading="eager" /></div>
              )))}
            </div>
          )}
        </div>
        </div>
      </div>
      {image && !image.sansBranche && (
        <div className="scene-plan scene-plan-branche" aria-hidden="true">
          <div className="scene-balance" data-tronc={image.tronc}>
            <Image src={`/illustrations/pays/${pays.id}-branche.webp`} alt="" fill sizes={sizes} quality={88} className="scene-image" loading={immediat || avance ? "eager" : "lazy"} />
          </div>
        </div>
      )}
      <div className="scene-petales" aria-hidden="true">
        {CHUTES.map((c, i) => (
          <svg key={c.x} viewBox="0 0 20 20" className="scene-petale" style={{ left: `${c.x}%`, top: `${c.y}%`, width: c.t, height: c.t, fill: `var(--${couleurs[i % 2]})`, animationDelay: `${c.d}s`, animationDuration: `${c.s}s` }}>{DESSINS[forme]}</svg>
        ))}
      </div>
      {children}
      <p className="scene-etiquette pointer-events-none bottom-8 left-4"><MapPin aria-hidden="true" className="h-4 w-4 text-violet" /> {pays.ville}</p>
    </div>
  );
}
