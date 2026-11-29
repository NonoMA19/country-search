import Link from "next/link";

// Le bandeau des prototypes : dit que la page est un prototype et permet de changer d'intensité.
// Des liens simples (« ?intensite=n » garde la page courante) ; le lien actif est souligné par le CSS.
const PAGES = [
  ["accueil", "Accueil"],
  ["question", "Question"],
  ["destinations", "Destinations"],
  ["resultat", "Résultat"],
  ["visa", "Visa"],
] as const;

export default function BarreProto() {
  return (
    <div className="proto-barre" role="region" aria-label="Réglages du prototype">
      <div className="mx-auto flex max-w-[1240px] items-center gap-x-4 overflow-x-auto px-4 py-1 whitespace-nowrap lg:px-8">
        <p className="font-semibold">Prototype</p>
        <nav aria-label="Prototypes" className="flex gap-x-3">
          {PAGES.map(([id, nom]) => <Link key={id} href={`/prototypes/${id}`} className="proto-barre-lien">{nom}</Link>)}
        </nav>
        <p className="ml-auto flex items-center gap-1 pl-2">
          <span>Intensité :</span>
          <a href="?intensite=1" data-i="1" className="proto-barre-lien">modérée</a>
          <a href="?intensite=2" data-i="2" className="proto-barre-lien">intermédiaire</a>
          <a href="?intensite=3" data-i="3" className="proto-barre-lien">colorée</a>
        </p>
      </div>
    </div>
  );
}
