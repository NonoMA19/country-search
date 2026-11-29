import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import BarreProto from "./_composants/BarreProto";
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

// L'intensité (?intensite=1, 2 ou 3) ne change que des variables CSS, jamais la structure.
// Elle est lue avant l'affichage par un petit script : les pages restent statiques, sans saut de couleur.
const LIRE_INTENSITE = `(function(){var e=document.currentScript.parentElement;var i=new URLSearchParams(location.search).get("intensite");e.dataset.intensite=(i==="1"||i==="3")?i:"2";})();`;

export default function LayoutPrototypes({ children }: LayoutProps<"/prototypes">) {
  return (
    <div className={`proto ${figtree.variable}`} data-intensite="2" suppressHydrationWarning>
      <script dangerouslySetInnerHTML={{ __html: LIRE_INTENSITE }} />
      <BarreProto />
      {children}
    </div>
  );
}
