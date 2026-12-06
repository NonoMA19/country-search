import { LignesRiches } from "@/components/TexteRiche";

// La consigne d'une question (refonte, bloc 0) : une idée par ligne, sauts de ligne nets,
// gras seulement sur l'action et le chiffre clé (3 au plus, voir content/quiz.json, champ « consigne »).
export default function Consigne({ texte, className = "mt-2" }: { texte?: string; className?: string }) {
  if (!texte) return null;
  return <p className={`consigne ${className}`}><LignesRiches texte={texte} /></p>;
}
