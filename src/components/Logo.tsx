import Link from "next/link";

// Logotype provisoire (docs/DA.md, section 21, point 6) : le nom en Figtree ExtraBold, un trait d'horizon violet sous le « O ».
// Pas de mascotte (section 2.1). Le vrai logo viendra plus tard. Servi au site (accueil) et aux prototypes (/prototypes).
export default function Logo({ href = "/", nom = "Orizo, accueil" }: { href?: string; nom?: string }) {
  return (
    <Link href={href} className="inline-flex min-h-11 items-center rounded-md" aria-label={nom}>
      <Logotype />
    </Link>
  );
}

// Le logotype seul, à toute taille (refonte, bloc 9 : en très grand sur l'accueil). Le trait d'horizon suit la taille du texte.
// barre : la position du trait sous le « O » (en très grand, on le rapproche de la lettre).
export function Logotype({ className = "text-[1.625rem]", barre = "-bottom-[0.12em]" }: { className?: string; barre?: string }) {
  return (
    <span aria-hidden="true" className={`relative inline-block leading-none font-extrabold tracking-[-0.03em] text-encre ${className}`}>
      <span className="relative inline-block leading-none">
        O
        <span className={`absolute right-0 left-0 h-[0.11em] min-h-[3px] rounded-full bg-violet ${barre}`} />
      </span>
      rizo
    </span>
  );
}
