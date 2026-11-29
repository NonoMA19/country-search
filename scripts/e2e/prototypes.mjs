// Prototypes de DA : captures (375 et 1440 px, intensité 2, plus quelques comparaisons d'intensité) dans docs/prototypes/,
// et vérifications : aucun défilement horizontal, aucune erreur dans la console, noindex, images chargées, clavier.
// Usage : site lancé (npm run build && npm start), puis npm run captures:prototypes (BASE=…).
import fs from "node:fs";
import { chromium } from "./playwright.mjs";

const BASE = process.env.BASE ?? "http://localhost:3000";
const DOSSIER = "docs/prototypes";
fs.mkdirSync(DOSSIER, { recursive: true });
const PAGES = ["accueil", "question", "destinations", "resultat", "visa"];
const LARGEURS = { 375: { viewport: { width: 375, height: 812 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 }, 1440: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 } };

let essais = 0, echecs = 0;
const verifier = (ok, message) => { essais++; if (!ok) { echecs++; console.log(`  ✗ ${message}`); } };
const browser = await chromium.launch();

async function ouvrir(largeur, chemin, options = {}) {
  const ctx = await browser.newContext({ ...LARGEURS[largeur], reducedMotion: options.reducedMotion ?? "no-preference" });
  const page = await ctx.newPage();
  const erreurs = [];
  page.on("console", (m) => { if (m.type() === "error") erreurs.push(m.text()); });
  page.on("pageerror", (e) => erreurs.push(e.message));
  await page.goto(BASE + chemin, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(450); // fin des animations d'entrée (300 ms au plus)
  return { ctx, page, erreurs };
}
async function controles(page, erreurs, nom) {
  const debord = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  verifier(debord <= 0, `${nom} : défilement horizontal de ${debord} px`);
  verifier(erreurs.length === 0, `${nom} : erreurs console : ${erreurs.join(" | ")}`);
  const cassees = await page.evaluate(() => [...document.images].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.src));
  verifier(cassees.length === 0, `${nom} : images cassées : ${cassees.join(", ")}`);
  const robots = await page.locator('meta[name="robots"]').getAttribute("content");
  verifier(/noindex/.test(robots ?? ""), `${nom} : noindex absent`);
  const police = await page.evaluate(() => getComputedStyle(document.querySelector(".proto")).fontFamily);
  verifier(/figtree/i.test(police), `${nom} : Figtree non appliquée (${police})`);
}
const capture = (page, fichier, pleinePage = true) => page.screenshot({ path: `${DOSSIER}/${fichier}.png`, fullPage: pleinePage, animations: "disabled" });

// 1. Les 5 prototypes, 375 et 1440 px, intensité 2.
for (const nom of PAGES) {
  for (const l of [375, 1440]) {
    const { ctx, page, erreurs } = await ouvrir(l, `/prototypes/${nom}?intensite=2`);
    await controles(page, erreurs, `${nom} ${l}`);
    verifier(await page.locator(".proto").getAttribute("data-intensite") === "2", `${nom} ${l} : intensité 2 non lue`);
    // La question, sur téléphone : l'écran tel qu'on le voit (la barre d'action est collée en bas), puis le bas de page.
    if (nom === "question" && l === 375) {
      await capture(page, `${nom}-${l}`, false);
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      await page.waitForTimeout(150);
      await capture(page, `${nom}-${l}-bas`, false);
    } else await capture(page, `${nom}-${l}`);
    await ctx.close();
  }
}

// 2. Comparaison des trois intensités, même structure (accueil et résultat, 1440 px, haut de page).
for (const nom of ["accueil", "destinations", "resultat"]) {
  const tailles = [];
  for (const i of [1, 3]) {
    const { ctx, page } = await ouvrir(1440, `/prototypes/${nom}?intensite=${i}`);
    verifier(await page.locator(".proto").getAttribute("data-intensite") === String(i), `${nom} : intensité ${i} non lue`);
    tailles.push(await page.evaluate(() => document.documentElement.scrollHeight));
    await capture(page, `${nom}-1440-intensite-${i}`, false);
    await ctx.close();
  }
  verifier(Math.abs(tailles[0] - tailles[1]) < 4, `${nom} : la hauteur change avec l'intensité (${tailles.join(" / ")}), donc la structure aussi`);
}

// 3. Question : états de la carte au clavier (focus, sélectionné, désactivé) et capture des états.
{
  const { ctx, page } = await ouvrir(1440, "/prototypes/question?intensite=2");
  const cartes = page.locator(".carte-reponse");
  verifier(await cartes.count() === 4, "question : 4 cartes attendues");
  verifier(await cartes.nth(2).getAttribute("aria-pressed") === "true", "question : « nature » présélectionnée");
  // Tab jusqu'à la première carte, Espace la sélectionne.
  await page.locator("#titre-question").focus();
  for (let n = 0; n < 12; n++) { await page.keyboard.press("Tab"); if (await page.evaluate(() => document.activeElement?.classList.contains("carte-reponse"))) break; }
  verifier(await page.evaluate(() => document.activeElement?.classList.contains("carte-reponse")), "question : la carte ne reçoit pas le focus au clavier");
  await page.keyboard.press("Space");
  verifier(await cartes.nth(0).getAttribute("aria-pressed") === "true", "question : Espace ne sélectionne pas la carte");
  // Deux choix : les deux autres sont désactivées mais restent atteignables, et le message le dit.
  verifier(await cartes.nth(1).getAttribute("aria-disabled") === "true", "question : la 3e carte n'est pas désactivée");
  await page.keyboard.press("Tab");
  verifier(await page.evaluate(() => document.activeElement?.getAttribute("aria-disabled") === "true"), "question : la carte désactivée n'est plus atteignable au clavier");
  await page.keyboard.press("Enter");
  verifier(/retire-en un/.test(await page.locator("[aria-live]").first().innerText()), "question : pas de message sur la carte désactivée");
  await page.waitForTimeout(250);
  await capture(page, "question-1440-etats", false);
  // « Pourquoi on te demande ça ? »
  await page.getByRole("button", { name: /Pourquoi on te demande/ }).click();
  verifier(await page.getByRole("button", { name: /Pourquoi on te demande/ }).getAttribute("aria-expanded") === "true", "question : « Pourquoi » ne s'ouvre pas");
  await ctx.close();
}
{
  const { ctx, page } = await ouvrir(375, "/prototypes/question?intensite=2");
  await page.locator(".carte-reponse").nth(3).hover();
  await page.locator(".carte-reponse").nth(3).click();
  await page.waitForTimeout(250);
  await capture(page, "question-375-etats", false);
  await ctx.close();
}

// 4. Destinations : filtre, aperçu au clavier (Entrée ouvre, Échap ferme et rend le focus).
for (const l of [375, 1440]) {
  const { ctx, page } = await ouvrir(l, "/prototypes/destinations?intensite=2");
  verifier(await page.locator("main ul > li").count() === 38, `destinations ${l} : 38 pays attendus`);
  await page.getByRole("button", { name: /^PVT/ }).click();
  await page.waitForTimeout(400);
  verifier(await page.locator("main ul > li").count() === 14, `destinations ${l} : le filtre PVT ne donne pas 14 pays`);
  const japon = page.getByRole("button", { name: /^Japon/ });
  await japon.focus();
  await page.keyboard.press("Enter");
  await page.waitForTimeout(300);
  verifier(await page.locator("dialog[open]").count() === 1, `destinations ${l} : l'aperçu ne s'ouvre pas`);
  verifier(/Il t’est accessible/.test(await page.locator("dialog[open]").innerText()), `destinations ${l} : les deux mesures manquent dans l'aperçu`);
  await capture(page, `destinations-${l}-apercu`, false);
  await page.keyboard.press("Escape");
  await page.waitForTimeout(150);
  verifier(await page.locator("dialog[open]").count() === 0, `destinations ${l} : Échap ne ferme pas l'aperçu`);
  verifier(await page.evaluate(() => document.activeElement?.textContent?.startsWith("Japon")), `destinations ${l} : le focus ne revient pas sur la carte`);
  await ctx.close();
}

// 5. Résultat : onglets aux flèches. Visa : dépliage au clavier.
{
  const { ctx, page } = await ouvrir(1440, "/prototypes/resultat?intensite=2");
  await page.getByRole("tab").first().focus();
  await page.keyboard.press("ArrowRight");
  verifier(await page.getByRole("tab").nth(1).getAttribute("aria-selected") === "true", "résultat : la flèche droite ne change pas d'onglet");
  verifier(await page.evaluate(() => document.activeElement?.getAttribute("role") === "tab"), "résultat : le focus quitte les onglets");
  await ctx.close();
}
for (const l of [375, 1440]) {
  const { ctx, page } = await ouvrir(l, "/prototypes/visa?intensite=2");
  const b = page.locator("article button[aria-expanded]").nth(1);
  await b.focus();
  await page.keyboard.press("Enter");
  await page.waitForTimeout(300);
  verifier(await b.getAttribute("aria-expanded") === "true", `visa ${l} : le détail ne s'ouvre pas au clavier`);
  await capture(page, `visa-${l}-detail`, l === 375 ? true : false);
  await ctx.close();
}

// 6. Moins de mouvement : aucune animation de déplacement.
{
  const { ctx, page } = await ouvrir(1440, "/prototypes/question", { reducedMotion: "reduce" });
  const anim = await page.evaluate(() => getComputedStyle(document.querySelector(".anim-ecran")).animationName);
  verifier(anim === "proto-fondu", `moins de mouvement : animation « ${anim} » au lieu d'un fondu`);
  const duree = await page.evaluate(() => getComputedStyle(document.querySelector(".carte-reponse")).transitionDuration);
  verifier(parseFloat(duree) < 0.01, `moins de mouvement : transition des cartes de ${duree}`);
  await ctx.close();
}

await browser.close();
console.log(`${essais - echecs} sur ${essais} vérifications réussies.`);
if (echecs) process.exit(1);
