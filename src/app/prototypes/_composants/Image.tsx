import NextImage from "next/image";

// Une illustration validée (public/illustrations) ou, si elle n'existe pas encore, un emplacement vide qui montre
// le nom du fichier attendu (brief 20.7, point 6 : ne pas attendre toutes les images).
// « recadre » : « bas » garde les deux tiers du bas (scènes au ciel vide, 20.2) ; « plein » remplit le cadre.
export const IMAGES_DISPONIBLES = new Set([
  "pays/japon",
  "pays/canada",
  "scenes/metropole-provisoire",
  "scenes/ville-humaine",
  "scenes/nature",
  "scenes/soleil",
]);

export default function Illustration({ nom, alt, recadre = "plein", sizes, priorite = false }: { nom: string; alt: string; recadre?: "bas" | "plein"; sizes: string; priorite?: boolean }) {
  if (!IMAGES_DISPONIBLES.has(nom)) return <Emplacement nom={nom} alt={alt} />;
  return (
    <NextImage
      src={`/illustrations/${nom}.webp`}
      alt={alt}
      width={1200}
      height={recadre === "bas" ? 896 : 800}
      sizes={sizes}
      priority={priorite}
      className={recadre === "bas" ? "recadre-bas" : "recadre-plein"}
    />
  );
}

export function Emplacement({ nom, alt }: { nom: string; alt: string }) {
  return (
    <span className="emplacement" role="img" aria-label={`Illustration à venir : ${alt}`}>
      <span className="t-label">Illustration à venir</span>
      <code>{nom.split("/")[0]}/<wbr />{nom.split("/")[1]}.webp</code>
    </span>
  );
}
