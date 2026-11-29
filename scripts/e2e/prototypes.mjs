// Prototypes de DA : captures (375 et 1440 px) dans docs/prototypes/, et vérifications : aucun défilement horizontal,
// aucune erreur dans la console, noindex, Figtree, images chargées, clavier, mouvement réduit, et les décisions
// du 29 novembre (docs/DA.md, section 21).
// Usage : site lancé (npm run build && npm start), puis npm run captures:prototypes (BASE=…).
import fs from "node:fs";
import { execFileSync } from "node:child_process";
import { chromium } from "./playwright.mjs";

const BASE = process.env.BASE ?? "http://localhost:3000";
const DOSSIER = "docs/prototypes";
fs.mkdirSync(DOSSIER, { recursive: true });
const PAGES = ["accueil", "question", "destinations", "resultat", "visa", "systeme"];
const LARGEURS = { 375: { viewport: { width: 375, height: 812 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 }, 1440: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 } };

// Une session de quiz terminée (mêmes sessions que npm run e2e:ordinateur), pour l'état « avec quiz ».
const SESSIONS = new URL("./.sessions.json", import.meta.url).pathname;
execFileSync(process.execPath, ["--disable-warning=MODULE_TYPELESS_PACKAGE_JSON", "--import", "./scripts/chargeur.mjs", "scripts/e2e/sessions.ts", SESSIONS], { stdio: "ignore" });
const QUIZ_FINI = JSON.parse(fs.readFileSync(SESSIONS, "utf8")).resultat;

let essais = 0, echecs = 0;
const verifier = (ok, message) => { essais++; if (!ok) { echecs++; console.log(`  ✗ ${message}`); } };
const browser = await chromium.launch();

async function ouvrir(largeur, chemin, options = {}) {
  const ctx = await browser.newContext({ ...LARGEURS[largeur], reducedMotion: options.reducedMotion ?? "no-preference", colorScheme: options.colorScheme ?? "light" });
  if (options.session) await ctx.addInitScript((s) => sessionStorage.setItem("country-search:quiz", s), JSON.stringify(options.session));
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
  verifier(await page.locator("[data-intensite], .proto-barre").count() === 0, `${nom} : il reste un réglage d'intensité`);
}
// Fait défiler la page pour charger les images « à la demande », puis attend qu'elles soient toutes là.
async function toutCharger(page) {
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < h; y += 700) { await page.evaluate((v) => window.scrollTo(0, v), y); await page.waitForTimeout(60); }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.evaluate(() => Promise.all([...document.images].map((i) => (i.complete ? null : new Promise((r) => { i.onload = i.onerror = r; })))));
  await page.waitForTimeout(150);
}
async function capture(page, fichier, pleinePage = true) {
  if (pleinePage) await toutCharger(page);
  await page.screenshot({ path: `${DOSSIER}/${fichier}.png`, fullPage: pleinePage, animations: "disabled" });
}
// La page système dépasse la hauteur qu'une capture sait rendre : une capture par section.
async function captureSections(page, prefixe) {
  await toutCharger(page);
  for (const id of ["palette", "typo", "composants", "illustrations", "grilles", "animations"]) {
    await page.locator(`section#${id}`).screenshot({ path: `${DOSSIER}/${prefixe}-${id}.png`, animations: "disabled" });
  }
}

// 1. Les 6 pages, 375 et 1440 px.
for (const nom of PAGES) {
  for (const l of [375, 1440]) {
    const { ctx, page, erreurs } = await ouvrir(l, `/prototypes/${nom}`);
    await controles(page, erreurs, `${nom} ${l}`);
    // La question, sur téléphone : l'écran tel qu'on le voit (la barre d'action est collée en bas), puis le bas de page.
    if (nom === "question" && l === 375) {
      await capture(page, `${nom}-${l}`, false);
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      await page.waitForTimeout(150);
      await capture(page, `${nom}-${l}-bas`, false);
    } else if (nom === "systeme") {
      await capture(page, `${nom}-${l}`, false);
      await captureSections(page, `${nom}-${l}`);
    } else await capture(page, `${nom}-${l}`);
    await ctx.close();
  }
}

// 2. Pas de mode sombre : le téléphone en mode sombre garde le thème clair.
{
  const { ctx, page } = await ouvrir(375, "/prototypes/accueil", { colorScheme: "dark" });
  const fond = await page.evaluate(() => getComputedStyle(document.querySelector(".proto")).backgroundColor);
  verifier(fond === "rgb(247, 247, 243)", `mode sombre : fond ${fond} au lieu de #F7F7F3`);
  await ctx.close();
}

// 3. Accueil sur ordinateur : le bouton vient juste sous le paragraphe.
{
  const { ctx, page } = await ouvrir(1440, "/prototypes/accueil");
  const p = await page.locator("#titre ~ p").first().boundingBox();
  const b = await page.getByRole("link", { name: /Trouver mon pays/ }).boundingBox();
  const ecart = b.y - (p.y + p.height);
  verifier(ecart > 0 && ecart < 64, `accueil : ${Math.round(ecart)} px entre le paragraphe et le bouton (64 au plus)`);
  verifier(b.y + b.height < 900, "accueil : le bouton n'est pas visible sans défiler");
  await ctx.close();
}

// 4. Question : états de la carte au clavier (focus, sélectionné, désactivé) et capture des états.
{
  const { ctx, page } = await ouvrir(1440, "/prototypes/question");
  const cartes = page.locator(".carte-reponse");
  verifier(await cartes.count() === 4, "question : 4 cartes attendues");
  verifier(await cartes.nth(2).getAttribute("aria-pressed") === "true", "question : « nature » présélectionnée");
  await page.locator("#titre-question").focus();
  for (let n = 0; n < 12; n++) { await page.keyboard.press("Tab"); if (await page.evaluate(() => document.activeElement?.classList.contains("carte-reponse"))) break; }
  verifier(await page.evaluate(() => document.activeElement?.classList.contains("carte-reponse")), "question : la carte ne reçoit pas le focus au clavier");
  await page.keyboard.press("Space");
  verifier(await cartes.nth(0).getAttribute("aria-pressed") === "true", "question : Espace ne sélectionne pas la carte");
  verifier(await cartes.nth(1).getAttribute("aria-disabled") === "true", "question : la 3e carte n'est pas désactivée");
  await page.keyboard.press("Tab");
  verifier(await page.evaluate(() => document.activeElement?.getAttribute("aria-disabled") === "true"), "question : la carte désactivée n'est plus atteignable au clavier");
  await page.keyboard.press("Enter");
  verifier(/retire-en un/.test(await page.locator("[aria-live]").first().innerText()), "question : pas de message sur la carte désactivée");
  await page.waitForTimeout(250);
  await capture(page, "question-1440-etats", false);
  await page.getByRole("button", { name: /Pourquoi on te demande/ }).click();
  verifier(await page.getByRole("button", { name: /Pourquoi on te demande/ }).getAttribute("aria-expanded") === "true", "question : « Pourquoi » ne s'ouvre pas");
  await ctx.close();
}

// 5. Destinations sans quiz : ville et porte, aucun pourcentage, pas de profil exemple, tri alphabétique seul.
for (const l of [375, 1440]) {
  const { ctx, page } = await ouvrir(l, "/prototypes/destinations");
  const texte = await page.locator("main").innerText();
  verifier(await page.locator("main ul > li").count() === 38, `destinations ${l} : 38 pays attendus`);
  verifier(!/%/.test(texte), `destinations ${l} : un pourcentage s'affiche sans quiz`);
  verifier(!/Karim|profil type|profil exemple/i.test(await page.locator("body").innerText()), `destinations ${l} : le profil exemple est encore là`);
  verifier(/Tokyo · PVT/.test(texte), `destinations ${l} : la ville et la porte manquent sur la carte du Japon`);
  const options = await page.locator("select option").allInnerTexts();
  verifier(options.length === 1 && options[0] === "Ordre alphabétique", `destinations ${l} : tri sans quiz = ${options.join(", ")}`);
  const noms = await page.locator("main ul > li button > span:nth-of-type(2)").allInnerTexts();
  verifier(noms[0] === "Allemagne" && noms[1] === "Argentine", `destinations ${l} : pas dans l'ordre alphabétique (${noms.slice(0, 3).join(", ")})`);
  await page.getByRole("button", { name: /^PVT/ }).click();
  await page.waitForTimeout(400);
  verifier(await page.locator("main ul > li").count() === 14, `destinations ${l} : le filtre PVT ne donne pas 14 pays`);
  const japon = page.getByRole("button", { name: /^Japon/ });
  await japon.focus();
  await page.keyboard.press("Enter");
  await page.waitForTimeout(300);
  const apercu = await page.locator("dialog[open]").innerText();
  verifier(/Porte d’entrée/.test(apercu) && /PVT \(Programme Vacances-Travail\)/.test(apercu), `destinations ${l} : la porte d'entrée manque dans l'aperçu`);
  verifier(!/Il t’est accessible|%/.test(apercu), `destinations ${l} : l'aperçu sans quiz montre un pourcentage`);
  await capture(page, `destinations-${l}-apercu`, false);
  await page.keyboard.press("Escape");
  await page.waitForTimeout(150);
  verifier(await page.locator("dialog[open]").count() === 0, `destinations ${l} : Échap ne ferme pas l'aperçu`);
  verifier(await page.evaluate(() => document.activeElement?.textContent?.startsWith("Japon")), `destinations ${l} : le focus ne revient pas sur la carte`);
  await ctx.close();
}

// 6. Destinations avec quiz (vraie session terminée) : « Il te ressemble » sur la carte, l'accès seulement dans la fiche.
for (const l of [375, 1440]) {
  const { ctx, page, erreurs } = await ouvrir(l, "/prototypes/destinations", { session: QUIZ_FINI });
  await controles(page, erreurs, `destinations avec quiz ${l}`);
  const texte = await page.locator("main").innerText();
  verifier((texte.match(/Il te ressemble/g) ?? []).length >= 30, `destinations avec quiz ${l} : « Il te ressemble » manque sur les cartes`);
  verifier(!/Il t’est accessible|Accès facile|Accès possible|Accès difficile/.test(texte), `destinations avec quiz ${l} : l'accès s'affiche sur les cartes`);
  const options = await page.locator("select option").allInnerTexts();
  verifier(options.includes("Ton classement"), `destinations avec quiz ${l} : « Ton classement » n'est pas proposé`);
  verifier(await page.locator("select").inputValue() === "nom", `destinations avec quiz ${l} : le tri par défaut n'est pas alphabétique`);
  await capture(page, `destinations-${l}-avec-quiz`, l === 1440 ? false : true);
  await page.locator("select").selectOption("classement");
  await page.waitForTimeout(400);
  await page.locator("main ul > li button").first().click();
  await page.waitForTimeout(300);
  const apercu = await page.locator("dialog[open]").innerText();
  verifier(/Il t’est accessible/.test(apercu) && /Accès (facile|possible|difficile|très difficile)/.test(apercu), `destinations avec quiz ${l} : l'accès et son niveau manquent dans la fiche`);
  verifier(/n° 1 de ton classement/.test(apercu), `destinations avec quiz ${l} : le tri « Ton classement » ne met pas le n° 1 en premier`);
  await capture(page, `destinations-${l}-avec-quiz-apercu`, false);
  await ctx.close();
}

// 7. Résultat : onglets aux flèches.
{
  const { ctx, page } = await ouvrir(1440, "/prototypes/resultat");
  await page.getByRole("tab").first().focus();
  await page.keyboard.press("ArrowRight");
  verifier(await page.getByRole("tab").nth(1).getAttribute("aria-selected") === "true", "résultat : la flèche droite ne change pas d'onglet");
  verifier(await page.evaluate(() => document.activeElement?.getAttribute("role") === "tab"), "résultat : le focus quitte les onglets");
  await ctx.close();
}

// 8. Visa : plus de délais, documents ni charge administrative ; dépliage au clavier.
for (const l of [375, 1440]) {
  const { ctx, page } = await ouvrir(l, "/prototypes/visa");
  const b = page.locator("article button[aria-expanded]");
  for (let i = 0; i < 3; i++) { await b.nth(i).focus(); await page.keyboard.press("Enter"); }
  await page.waitForTimeout(300);
  verifier(await b.nth(1).getAttribute("aria-expanded") === "true", `visa ${l} : le détail ne s'ouvre pas au clavier`);
  const texte = await page.locator("main").innerText();
  verifier(!/Délais|Documents à fournir|Charge administrative|Non évaluée/i.test(texte), `visa ${l} : délais, documents ou charge administrative encore affichés`);
  verifier((texte.match(/Éligibilité/g) ?? []).length === 3 && (texte.match(/Employeur nécessaire/g) ?? []).length === 3, `visa ${l} : éligibilité ou employeur manquent sur une voie`);
  verifier(/vérifié le/.test(texte) && /Source/.test(texte), `visa ${l} : source ou date manquent`);
  await capture(page, `visa-${l}-detail`, l === 375);
  await ctx.close();
}

// 9. Page système : sommaire, ratios, états, animations rejouables, onglets.
{
  const { ctx, page } = await ouvrir(1440, "/prototypes/systeme");
  for (const id of ["palette", "typo", "composants", "illustrations", "grilles", "animations"]) verifier(await page.locator(`section#${id}`).count() === 1, `système : section ${id} absente`);
  const texte = await page.locator("main").innerText();
  verifier(/45 paires utilisées sur 45 passent/.test(texte), "système : le bilan des contrastes n'est pas « 45 sur 45 »");
  verifier(/#615C80/.test(texte) && /#4A3BC4/.test(texte) && /#908AAE/.test(texte), "système : une couleur validée manque");
  verifier(await page.locator("figure [inert]").count() >= 30, "système : les exemples d'états ne sont pas inertes");
  const durees = await page.locator("#animations [data-duree]").allInnerTexts();
  verifier(durees.length === 7 && durees.every((d) => /^\d+\u00a0ms$/.test(d)), `système : durées des animations illisibles (${durees.join(", ")})`);
  // « Rejouer » remonte l'élément animé.
  const avant = await page.evaluate(() => { const e = document.querySelector("#animations .anim-ecran"); e.dataset.marque = "1"; return true; });
  await page.getByRole("button", { name: /Rejouer : Changement de question/ }).click();
  verifier(avant && await page.locator('#animations .anim-ecran[data-marque="1"]').count() === 0, "système : « Rejouer » ne relance pas l'animation");
  await page.getByRole("button", { name: /Déplier : Ouverture/ }).click();
  await page.waitForTimeout(300);
  verifier(await page.locator("#animations .depliable[data-ouvert=\"true\"]").count() === 1, "système : la fiche ne se déplie pas");
  const onglet = page.locator("#composants [role=tab]").first();
  await onglet.focus();
  await page.keyboard.press("End");
  verifier(await page.locator("#composants [role=tab]").nth(2).getAttribute("aria-selected") === "true", "système : Fin ne va pas au dernier onglet");
  await ctx.close();
}

// 10. Moins de mouvement : aucune animation de déplacement.
{
  const { ctx, page } = await ouvrir(1440, "/prototypes/question", { reducedMotion: "reduce" });
  const anim = await page.evaluate(() => getComputedStyle(document.querySelector(".anim-ecran")).animationName);
  verifier(anim === "proto-fondu", `moins de mouvement : animation « ${anim} » au lieu d'un fondu`);
  const duree = await page.evaluate(() => getComputedStyle(document.querySelector(".carte-reponse")).transitionDuration);
  verifier(parseFloat(duree) < 0.01, `moins de mouvement : transition des cartes de ${duree}`);
  await ctx.close();
}
{
  const { ctx, page } = await ouvrir(1440, "/prototypes/systeme", { reducedMotion: "reduce" });
  verifier(/moins de mouvement/.test(await page.locator("#animations").innerText()), "système : pas d'avertissement en mouvement réduit");
  await ctx.close();
}

await browser.close();
console.log(`${essais - echecs} sur ${essais} vérifications réussies.`);
if (echecs) process.exit(1);
