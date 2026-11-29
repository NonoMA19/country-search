import type { Metadata } from "next";
import "./tokens.css";
import "./proto.css";

// Prototypes de direction artistique (docs/DA.md, section 16, étape 3). Pages isolées : liées nulle part, pas indexées.
// Figtree vient du layout racine (tout le site).

export const metadata: Metadata = {
  title: { default: "Prototypes Orizo", template: "%s · Prototype Orizo" },
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default function LayoutPrototypes({ children }: LayoutProps<"/prototypes">) {
  return (
    // Thème clair seulement (décision du 29 novembre : pas de mode sombre), même si le téléphone est en mode sombre.
    <div className="proto">
      {children}
    </div>
  );
}
