"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { recommencer, useSession } from "@/lib/memoire";

// Les boutons de la DA (src/app/composants.css) : pleine largeur au téléphone, taille naturelle ensuite.
const PLEIN = "btn-principal w-full px-8 sm:w-auto";
const VIDE = "btn-secondaire w-full px-8 sm:w-auto";

// Si un quiz est déjà entamé dans cet onglet, on le dit au lieu de le reprendre en silence.
export default function BoutonCommencer() {
  const session = useSession();
  const router = useRouter();
  const entame = !!session && (session.etape.t !== "quiz" || session.etat.ordre.length > 0);
  return (
    <div>
      {entame ? (
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/quiz" className={PLEIN}>Reprendre mon quiz</Link>
          <button type="button" onClick={() => { recommencer(); router.push("/quiz"); }} className={VIDE}>Recommencer</button>
        </div>
      ) : (
        <Link href="/quiz" className={PLEIN}>Trouver mon pays</Link>
      )}
      <p className="mt-3 text-sm text-encre-douce">
        Tes réponses restent dans ton navigateur : rien n’est envoyé.
      </p>
    </div>
  );
}
