import { BadgeCheck, DoorOpen, FileCheck, Hourglass, Lock } from "lucide-react";
import { LIBELLE_BADGE, type Badge } from "@/lib/moteur";

// Refonte, bloc 8 : vert = porte ouverte pour toi, orange = conditions ou difficile, rouge = fermée (bloquant).
// Chaque badge garde son icône et son libellé : la couleur n'est jamais seule.
const STYLE_BADGE: Record<Badge, string> = {
  nationalite: "border border-succes-vif bg-succes-doux text-succes",
  ouverte: "border border-succes-vif bg-succes-doux text-succes",
  conditions: "border border-attention-vif bg-attention-doux text-attention",
  difficile: "border border-attention-vif bg-attention-doux text-attention",
  fermee: "border border-erreur-vif bg-erreur-doux text-erreur",
};
const ICONE_BADGE = { nationalite: BadgeCheck, ouverte: DoorOpen, conditions: FileCheck, difficile: Hourglass, fermee: Lock };

export default function BadgePorte({ badge, petit = false }: { badge: Badge; petit?: boolean }) {
  const I = ICONE_BADGE[badge];
  return (
    <span className={`inline-flex max-w-full items-center gap-1.5 rounded-full font-semibold ${petit ? "px-2 py-0.5 text-xs" : "px-3 py-1.5 text-sm"} ${STYLE_BADGE[badge]}`}>
      <I aria-hidden="true" className={petit ? "h-3.5 w-3.5" : "h-4 w-4"} />
      <span className="min-w-0">{LIBELLE_BADGE[badge]}</span>
    </span>
  );
}
