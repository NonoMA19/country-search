import type { Metadata, Viewport } from "next";
import { Figtree } from "next/font/google";
import EnTeteSite from "@/components/EnTeteSite";
import "./globals.css";

// Une seule famille, Figtree (docs/DA.md, section 2.2) : 400 texte, 600 libellés, 700 titres, 800 grands titres.
// Les nombres et les scores prennent les chiffres tabulaires (classe « t-chiffre » ou « tabular-nums »).
const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Orizo",
  description:
    "Un quiz gratuit, sans compte, pour choisir le pays où partir travailler. Chaque score est expliqué, chaque information a sa source.",
};

// Pas de mode sombre (docs/DA.md, section 21) : le navigateur garde ses commandes claires.
export const viewport: Viewport = { colorScheme: "light", themeColor: "#F7F7F3" }; // --canvas (src/app/tokens.css)

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${figtree.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <EnTeteSite />
        {children}
      </body>
    </html>
  );
}
