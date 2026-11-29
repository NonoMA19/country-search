import Link from "next/link";

// Logotype provisoire (docs/DA.md, section 21, point 6) : le nom en Figtree ExtraBold, un trait d'horizon violet sous le « O ».
// Pas de mascotte (section 2.1). Le vrai logo viendra plus tard. Servi au site (accueil) et aux prototypes (/prototypes).
export default function Logo({ href = "/", nom = "Orizo, accueil" }: { href?: string; nom?: string }) {
  return (
    <Link href={href} className="inline-flex min-h-11 items-center rounded-md" aria-label={nom}>
      <span aria-hidden="true" className="relative text-[1.625rem] leading-none font-extrabold tracking-[-0.03em] text-encre">
        <span className="relative">
          O
          <span className="absolute right-0 -bottom-1 left-0 h-[3px] rounded-full bg-violet" />
        </span>
        rizo
      </span>
    </Link>
  );
}
