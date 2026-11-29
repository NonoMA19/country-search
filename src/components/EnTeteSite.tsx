"use client";

import { usePathname } from "next/navigation";
import Logo from "@/components/Logo";

// L'en-tête de toutes les pages : le logotype provisoire, qui ramène à l'accueil. La navigation viendra au lot 2.
// Les prototypes (/prototypes) ont leur propre en-tête : rien ici.
export default function EnTeteSite() {
  const chemin = usePathname();
  if (chemin?.startsWith("/prototypes")) return null;
  return (
    <header className="border-b border-bord bg-blanc">
      <div className="mx-auto flex max-w-[1240px] items-center px-5 py-1 lg:px-8 lg:py-2">
        <Logo />
      </div>
    </header>
  );
}
