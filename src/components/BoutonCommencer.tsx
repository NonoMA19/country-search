"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import EffacerReponses from "@/components/EffacerReponses";
import { quizEntame, recommencer, useSession } from "@/lib/memoire";

// Les boutons de la DA (src/app/composants.css) : pleine largeur au téléphone, taille naturelle ensuite.
const PLEIN = "btn-principal w-full px-8 sm:w-auto";
const VIDE = "btn-secondaire w-full px-8 sm:w-auto";

// Si un quiz est déjà entamé dans ce navigateur, on le dit au lieu de le reprendre en silence, et on propose de l'effacer.
// centre : l'accueil (refonte, bloc 9) centre les boutons et le texte.
export default function BoutonCommencer({ centre = false }: { centre?: boolean }) {
  const session = useSession();
  const router = useRouter();
  const entame = quizEntame(session);
  const [efface, setEfface] = useState(false);
  return (
    <div className={centre ? "flex w-full flex-col items-center text-center" : undefined}>
      {entame ? (
        <div className={`flex w-full flex-col gap-3 sm:flex-row ${centre ? "sm:w-auto sm:justify-center" : ""}`}>
          <Link href="/quiz" className={PLEIN}>Reprendre mon quiz</Link>
          <button type="button" onClick={() => { recommencer(); router.push("/quiz"); }} className={VIDE}>Recommencer</button>
        </div>
      ) : (
        <Link href="/quiz" className={PLEIN}>Trouver mon pays</Link>
      )}
      <p className="mt-3 text-sm text-encre-douce">
        Tes réponses restent dans ton navigateur, sur cet appareil : rien n’est envoyé.
      </p>
      {entame && <EffacerReponses className="mt-1" apres={() => setEfface(true)} />}
      {/* Toujours présent : le message d'effacement est lu même si le bouton disparaît. */}
      <p role="status" className="mt-1 text-sm font-semibold text-succes empty:mt-0">{efface && !entame ? "Tes réponses sont effacées de ce navigateur." : ""}</p>
    </div>
  );
}
