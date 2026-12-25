import { CircleCheck, CircleHelp, CircleMinus, OctagonX, TriangleAlert, type LucideProps } from "lucide-react";

// Le sens d'une information, jamais par la couleur seule : une forme par sens (rond ✓, triangle !, octogone ✕),
// une couleur vive (classes ton-* de composants.css) et toujours un libellé à côté.
export type Ton = "bon" | "moyen" | "attention" | "bloquant" | "neutre";
const FORME = { bon: CircleCheck, moyen: CircleMinus, attention: TriangleAlert, bloquant: OctagonX, neutre: CircleHelp };
export const MOT_TON: Record<Ton, string> = { bon: "Bon pour toi", moyen: "Moyen", attention: "Attention", bloquant: "Bloquant", neutre: "À vérifier" };

export default function Signe({ ton, className = "h-5 w-5", ...props }: { ton: Ton } & LucideProps) {
  const Forme = FORME[ton];
  return <Forme aria-hidden="true" className={`shrink-0 ${className}`} {...props} />;
}
