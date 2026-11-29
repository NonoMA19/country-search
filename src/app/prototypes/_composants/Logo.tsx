import Link from "next/link";

// Logotype provisoire : le nom en Figtree ExtraBold, un trait d'horizon violet sous le « O ». Pas de mascotte (brief, 2.1).
// À remplacer par le vrai logotype (étape 4).
export default function Logo({ href = "/prototypes" }: { href?: string }) {
  return (
    <Link href={href} className="inline-flex min-h-11 items-center" aria-label="Orizo, retour aux prototypes">
      <span className="relative text-[1.625rem] leading-none font-extrabold tracking-[-0.03em] text-(--encre)">
        <span className="relative">
          O
          <span aria-hidden="true" className="absolute right-0 -bottom-1 left-0 h-[3px] rounded-full bg-(--violet)" />
        </span>
        rizo
      </span>
    </Link>
  );
}
