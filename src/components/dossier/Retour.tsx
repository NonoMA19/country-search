"use client";

import Link from "next/link";
import { useLigne } from "@/lib/ligne";

// En haut du dossier : retour au résultat si le quiz est fini, sinon à l'accueil.
export default function Retour({ paysId }: { paysId: string }) {
  const { ligne } = useLigne(paysId);
  return <Link href={ligne ? "/resultat" : "/"} className="-ml-2 inline-flex min-h-11 items-center px-2 text-sm font-medium text-violet underline">{ligne ? "Mon résultat" : "Accueil"}</Link>;
}
