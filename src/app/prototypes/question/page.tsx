import type { Metadata } from "next";
import { quiz, trouverElement, type Ambiances } from "@/lib/donnees";
import Question from "./Question";

export const metadata: Metadata = { title: "B. Question illustrée" };

// Prototype B (brief 7.2 et 16) : la vraie question « Ton décor au quotidien », lue dans content/quiz.json (lecture seule),
// avec les images validées de public/illustrations/scenes (la métropole est provisoire, 20.2).
const IMAGES: Record<string, { nom: string; recadre: "bas" | "plein" }> = {
  metropole: { nom: "scenes/metropole-provisoire", recadre: "plein" },
  "ville-humaine": { nom: "scenes/ville-humaine", recadre: "bas" },
  nature: { nom: "scenes/nature", recadre: "bas" },
  soleil: { nom: "scenes/soleil", recadre: "bas" },
};

export default function PageQuestion() {
  const el = trouverElement("ambiances") as Ambiances;
  const chapitre = quiz.chapitres[el.chapitre - 1];
  return (
    <Question
      titre={el.titre}
      texte={el.texte ?? ""}
      theme={el.theme ?? ""}
      max={el.max}
      chapitre={{ numero: chapitre.numero, titre: chapitre.titre, total: quiz.chapitres.length }}
      aide={el.aide ?? null}
      options={el.options.map((o) => ({ id: o.id, label: o.label, phrase: o.phrase ?? "", image: IMAGES[o.id] }))}
    />
  );
}
