import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import "./tokens.css";
import "./proto.css";

// Prototypes de direction artistique (docs/DA.md, section 16, étape 3). Pages isolées : liées nulle part, pas indexées.
// Figtree et les tokens ne s'appliquent qu'ici : le reste du site garde Geist et la palette actuelle.
const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-figtree",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Prototypes Orizo", template: "%s · Prototype Orizo" },
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default function LayoutPrototypes({ children }: LayoutProps<"/prototypes">) {
  return (
    // Thème clair seulement (décision du 29 novembre : pas de mode sombre), même si le téléphone est en mode sombre.
    <div className={`proto ${figtree.variable}`}>
      {children}
    </div>
  );
}
