"use client";

import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";

// L'infobulle (refonte, bloc 0) : une définition qui flotte au-dessus ou en dessous du mot, jamais insérée dans la phrase.
// Souris ou pavé tactile : s'ouvre au survol (fondu et léger glissement de 150 ms, un simple fondu en mouvement réduit),
// reste ouverte tant que le pointeur est sur le mot ou sur la bulle. Clavier : s'ouvre au focus, Échap la ferme.
// Doigt : un toucher l'ouvre, un autre (ou un toucher ailleurs) la ferme.
// « activer » (pastilles de preuve) : le clic ou le toucher fait autre chose (ouvrir la preuve) ; la bulle reste pour
// le survol et le focus au clavier.
// Lecteurs d'écran : le contenu est lié par aria-describedby à un texte caché, toujours présent ; la bulle visible est décorative.
type Props = {
  contenu: ReactNode;
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
  activer?: () => void;
  haspopup?: "dialog";
};

const MARGE = 12; // px gardés entre la bulle et le bord de l'écran
const ECART = 6; // px entre le mot et la bulle

export default function InfoBulle({ contenu, children, className = "infobulle-mot", ariaLabel, activer, haspopup }: Props) {
  const [ouvert, setOuvert] = useState(false);
  const [epingle, setEpingle] = useState(false);
  const [pos, setPos] = useState<{ left: number; top: number; cote: "haut" | "bas" } | null>(null);
  // Dans une fenêtre modale (<dialog>, couche du dessus), la bulle va dans la fenêtre pour rester visible.
  const [hote, setHote] = useState<HTMLElement | null>(null);
  const mot = useRef<HTMLButtonElement>(null);
  const bulle = useRef<HTMLDivElement>(null);
  const minuteur = useRef<ReturnType<typeof setTimeout> | null>(null);
  const id = useId();

  const annulerFermeture = () => { if (minuteur.current) clearTimeout(minuteur.current); minuteur.current = null; };
  const fermer = useCallback(() => { annulerFermeture(); setOuvert(false); setEpingle(false); setPos(null); }, []);
  const fermerBientot = () => { annulerFermeture(); minuteur.current = setTimeout(() => { setOuvert(false); setEpingle(false); setPos(null); }, 120); };

  // La place : en dessous si elle tient, sinon au-dessus ; jamais hors de l'écran sur les côtés.
  const placer = useCallback(() => {
    const m = mot.current, b = bulle.current;
    if (!m || !b) return;
    const r = m.getBoundingClientRect();
    const w = b.offsetWidth, h = b.offsetHeight;
    const vw = document.documentElement.clientWidth, vh = window.innerHeight;
    const bas = r.bottom + ECART + h <= vh - MARGE || r.top - ECART - h < MARGE;
    const left = Math.min(Math.max(MARGE, r.left + r.width / 2 - w / 2), vw - w - MARGE);
    setPos({ left, top: bas ? r.bottom + ECART : r.top - ECART - h, cote: bas ? "bas" : "haut" });
  }, []);
  useLayoutEffect(() => { if (ouvert) placer(); }, [ouvert, placer]);

  useEffect(() => {
    if (!ouvert) return;
    const touche = (e: KeyboardEvent) => { if (e.key === "Escape") fermer(); };
    const ailleurs = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!mot.current?.contains(t) && !bulle.current?.contains(t)) fermer();
    };
    document.addEventListener("keydown", touche);
    document.addEventListener("pointerdown", ailleurs);
    window.addEventListener("scroll", placer, true);
    window.addEventListener("resize", placer);
    return () => {
      document.removeEventListener("keydown", touche);
      document.removeEventListener("pointerdown", ailleurs);
      window.removeEventListener("scroll", placer, true);
      window.removeEventListener("resize", placer);
    };
  }, [ouvert, fermer, placer]);
  useEffect(() => () => annulerFermeture(), []);
  useEffect(() => { setHote(mot.current?.closest("dialog") ?? document.body); }, []);

  return (
    <>
      <button
        ref={mot}
        type="button"
        className={className}
        data-ouvert={ouvert}
        aria-label={ariaLabel}
        aria-describedby={id}
        aria-expanded={activer ? undefined : ouvert}
        aria-haspopup={haspopup}
        onPointerEnter={(e) => { if (e.pointerType === "mouse") { annulerFermeture(); setOuvert(true); } }}
        onPointerLeave={(e) => { if (e.pointerType === "mouse" && !epingle) fermerBientot(); }}
        onFocus={(e) => { if (e.currentTarget.matches(":focus-visible")) setOuvert(true); }}
        onBlur={() => { if (!bulle.current?.matches(":hover")) fermer(); }}
        onClick={() => {
          if (activer) { fermer(); activer(); return; }
          if (ouvert && epingle) fermer();
          else { setOuvert(true); setEpingle(true); }
        }}
      >
        {children}
      </button>
      <span id={id} hidden>{contenu}</span>
      {ouvert && hote && createPortal(
        <div ref={bulle} aria-hidden="true" className="infobulle" data-cote={pos?.cote ?? "bas"}
          style={pos ? { left: pos.left, top: pos.top } : { left: 0, top: 0, visibility: "hidden" }}
          onPointerEnter={(e) => { if (e.pointerType === "mouse") annulerFermeture(); }}
          onPointerLeave={(e) => { if (e.pointerType === "mouse" && !epingle) fermerBientot(); }}>
          {contenu}
        </div>,
        hote,
      )}
    </>
  );
}
