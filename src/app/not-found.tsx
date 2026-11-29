import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page introuvable | Orizo",
  description: "Cette page n’existe pas sur Orizo.",
};

export default function PageIntrouvable() {
  return (
    <main className="mx-auto w-full max-w-xl flex-1 px-5 py-16">
      <p className="text-sm font-semibold tracking-wide text-encre-douce uppercase">Erreur 404</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight">Cette page n’existe pas</h1>
      <p className="mt-3 text-lg text-encre-douce">Le lien est peut-être faux, ou la page a changé d’adresse.</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link href="/" className="inline-flex min-h-14 items-center justify-center rounded-2xl bg-violet px-8 text-lg font-semibold text-blanc hover:bg-violet-fonce">
          Retour à l’accueil
        </Link>
        <Link href="/quiz" className="inline-flex min-h-14 items-center justify-center rounded-2xl border border-bord bg-blanc px-8 text-lg font-semibold hover:border-violet">
          Faire le quiz
        </Link>
      </div>
    </main>
  );
}
