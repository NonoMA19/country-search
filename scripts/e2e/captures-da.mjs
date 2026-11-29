// Captures avant / après d'un lot de la direction artistique, en 375 px (au doigt) et 1440 px (à la souris) :
// accueil, 4 formats de question (cartes, dilemme, phrases à glisser, ambiances), portrait, résultat, une fiche pays, /methode.
// Le parcours répond comme parcours.mjs (première option, ou « Passer »). Images en JPEG, coupées à 2 400 px de haut.
// Usage : site lancé (npm run build && npm start), puis SORTIE=docs/lot-1/apres node scripts/e2e/captures-da.mjs
import fs from "node:fs";
import { chromium } from "./playwright.mjs";

const BASE = process.env.BASE ?? "http://localhost:3000";
const SORTIE = process.env.SORTIE ?? "captures";
fs.mkdirSync(SORTIE, { recursive: true });
const browser = await chromium.launch();
// Les formats à garder : le début du titre de l'écran → le nom de l'image.
const FORMATS = [["Choisis jusqu’à 5", "2-format-cartes"], ["Ta semaine idéale", "4-format-glisser"], ["Ton décor au quotidien", "5-format-ambiances"]];

for (const [mode, options] of [["375", { viewport: { width: 375, height: 812 }, hasTouch: true, isMobile: true }], ["1440", { viewport: { width: 1440, height: 900 } }]]) {
  const ctx = await browser.newContext({ ...options, deviceScaleFactor: 2, colorScheme: "light" });
  const page = await ctx.newPage();
  page.setDefaultTimeout(5000);
  const hauteur = mode === "375" ? 2400 : 1800;
  const capture = async (nom, pleine = false) => {
    await page.waitForTimeout(700);
    // La barre d'action collée en bas reste à sa place dans une capture de toute la page.
    const style = pleine ? await page.addStyleTag({ content: ".sticky { position: static !important; }" }) : null;
    const h = await page.evaluate(() => document.documentElement.scrollHeight);
    const clip = pleine ? { x: 0, y: 0, width: options.viewport.width, height: Math.min(h, hauteur) } : undefined;
    await page.screenshot({ path: `${SORTIE}/${mode}-${nom}.jpg`, type: "jpeg", quality: 82, fullPage: pleine, clip });
    if (style) await style.evaluate((n) => n.remove());
    console.log(`${mode} : ${nom}`);
  };
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await capture("1-accueil", true);
  await page.goto(BASE + "/quiz", { waitUntil: "networkidle" });
  const bouton = (nom) => page.getByRole("button", { name: nom }).first();
  const visible = (l) => l.isVisible().catch(() => false);
  const faits = new Set();
  for (let n = 0; n < 120; n++) {
    await page.waitForTimeout(460);
    if (page.url().includes("/resultat")) break;
    const titre = (await page.locator("#titre-ecran").innerText().catch(() => "")).trim();
    if (await visible(bouton(/^Commencer le chapitre/))) { await bouton(/^Commencer le chapitre/).click(); continue; }
    if (await visible(bouton(/C’est moi, voir mon résultat/))) { await capture("6-portrait", true); await bouton(/C’est moi, voir mon résultat/).click(); await page.waitForURL(/resultat/); break; }
    if (await visible(bouton(/Voir mon portrait/))) { await bouton(/Voir mon portrait/).click(); continue; }
    const format = FORMATS.find(([debut, nom]) => titre.startsWith(debut) && !faits.has(nom));
    const dilemme = !faits.has("3-format-dilemme") && (await page.locator("main [data-reponse]").count()) > 0;
    const options = page.locator("main [data-option]:not([disabled]):not([aria-disabled='true'])");
    if (titre.startsWith("Choisis jusqu’à 5")) {
      // Deux cartes choisies : on voit l'état sélectionné.
      await options.nth(0).click(); await options.nth(2).click();
      await capture("2-format-cartes"); faits.add("2-format-cartes");
      for (const k of [4, 6, 8]) await options.nth(k).click();
      await page.locator("main [data-valider]:not([disabled])").first().click();
      continue;
    }
    if (format) { await capture(format[1]); faits.add(format[1]); }
    else if (dilemme) { await capture("3-format-dilemme"); faits.add("3-format-dilemme"); }
    // Répondre : les situations à classer d'abord (un bouton par groupe), puis la première option, puis valider ; sinon « Passer ».
    const groupes = page.locator("main [role='group']");
    const nbGroupes = await groupes.count();
    if (nbGroupes > 1) for (let g = 0; g < nbGroupes; g++) await groupes.nth(g).locator("button").first().click();
    const nbOptions = await options.count();
    const valider = page.locator("main [data-valider]:not([disabled])").first();
    if (nbOptions && nbGroupes <= 1 && !(await visible(valider))) await options.first().click();
    else if (nbOptions && nbGroupes <= 1 && /aveugle|frise|durée|temps/i.test(titre)) await options.first().click();
    await page.waitForTimeout(120);
    if (await visible(page.locator("main [data-valider]:not([disabled])").first())) { await page.locator("main [data-valider]:not([disabled])").first().click(); continue; }
    const passer = page.getByRole("button", { name: /^(Passer|Je ne sais pas encore)$/ }).first();
    if (await visible(passer)) await passer.click();
  }
  await page.waitForTimeout(1500);
  await capture("7-resultat", true);
  await page.goto(BASE + "/pays/japon", { waitUntil: "networkidle" });
  await capture("8-fiche-pays", true);
  await page.goto(BASE + "/methode", { waitUntil: "networkidle" });
  await capture("9-methode", true);
  await ctx.close();
}
await browser.close();
