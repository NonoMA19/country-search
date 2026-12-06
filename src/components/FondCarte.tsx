import carte from "../../content/carte-monde.json";

// Le fond de l'accueil (refonte, bloc 9) : un dégradé violet doux et la carte du monde en pointillés, dans le style de la
// carte du quiz (mêmes terres, Natural Earth, domaine public). Statique pour l'instant. Pour de futures animations, chaque
// région est un calque à part (data-zone), sous un groupe commun (data-calque="terres") : on pourra les allumer une à une.
const TERRES = carte.zones as Record<string, string>;

export default function FondCarte() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,var(--violet-doux),transparent_70%)]" />
      <svg viewBox={`0 0 ${carte.largeur} ${carte.hauteur}`} preserveAspectRatio="xMidYMid slice" className="absolute inset-x-0 top-[8%] mx-auto h-[84%] w-full max-w-[1400px] opacity-70">
        <defs>
          <pattern id="fond-points" width="2.4" height="2.4" patternUnits="userSpaceOnUse">
            <circle cx="1.2" cy="1.2" r="0.5" className="fill-violet/35" />
          </pattern>
        </defs>
        <g data-calque="terres" fill="url(#fond-points)">
          {Object.entries(TERRES).map(([zone, d]) => <path key={zone} data-zone={zone} d={d} />)}
        </g>
      </svg>
    </div>
  );
}
