import { Info } from "lucide-react";
import { LignesRiches } from "@/components/TexteRiche";

// Comment répondre (refonte, bloc 0) : fond violet clair, bordure violette, 1 à 2 phrases, mots clés en gras.
// Affiché en entier la première fois qu'un format apparaît (src/lib/explications.ts), et toujours sur le budget et l'âge.
export default function CadreExplicatif({ texte, className = "mt-3" }: { texte: string; className?: string }) {
  return (
    <div role="note" className={`cadre-explicatif ${className}`}>
      <Info aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-violet" />
      <p className="min-w-0 [&>span]:block"><span className="sr-only">Comment répondre : </span><LignesRiches texte={texte} /></p>
    </div>
  );
}
