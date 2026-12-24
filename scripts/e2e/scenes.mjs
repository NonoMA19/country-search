// Les illustrations animées (src/components/SceneVille.tsx) : fichiers présents, bonne ville au bon pays, onglets, fluidité,
// mouvement réduit, pas de débordement. Usage : site lancé (npm run build && npm start), puis
//   node --import ./scripts/chargeur.mjs scripts/e2e/sessions.ts /tmp/sessions.json
//   SESSIONS=/tmp/sessions.json [CAPTURES=dossier] npm run test:illustrations
import fs from "node:fs";
import { chromium } from "./playwright.mjs";

const BASE = process.env.BASE ?? "http://localhost:3000";
const CAPTURES = process.env.CAPTURES;
if (CAPTURES) fs.mkdirSync(CAPTURES, { recursive: true });
let essais = 0, echecs = 0;
const verifier = (ok, message) => { essais++; if (!ok) { echecs++; console.log(`ÉCHEC : ${message}`); } };

// 1. Chaque pays illustré a ses fichiers (sauf ce que sa ligne déclare absent), et chaque fichier a son pays.
const pays = JSON.parse(fs.readFileSync("content/pays.json", "utf8"));
const source = fs.readFileSync("src/lib/illustrations.ts", "utf8");
const ligneDe = (id) => source.match(new RegExp(`^  "?${id}"?: \\{.*$`, "m"))?.[0];
const illustres = pays.filter((p) => ligneDe(p.id));
const DOSSIER = "public/illustrations/pays";
// Les images complètes que les prototypes affichent encore : lues dans leur code, pas écrites ici.
const prototypes = fs.readFileSync("src/app/prototypes/_composants/Image.tsx", "utf8");
const attendus = new Set([...prototypes.matchAll(/"pays\/([a-z-]+)"/g)].map((m) => `${m[1]}.webp`));
for (const p of illustres) {
  const ligne = ligneDe(p.id);
  const sans = JSON.parse(ligne.match(/sansPlans: (\[[^\]]*\])/)?.[1] ?? "[]");
  const noms = ["fond", ...(ligne.includes("sansBranche") ? [] : ["branche"]), ...[0, 1, 2, 3, 4].filter((n) => !sans.includes(n)).map((n) => `plan${n}`)];
  for (const n of noms) { attendus.add(`${p.id}-${n}.webp`); verifier(fs.existsSync(`${DOSSIER}/${p.id}-${n}.webp`), `${p.id}-${n}.webp manque`); }
  verifier(ligne.includes(`alt: "${p.ville} : `), `${p.id} : le texte de l'image ne commence pas par la ville de référence (${p.ville})`);
}
for (const f of fs.readdirSync(DOSSIER)) verifier(attendus.has(f), `${f} n'est relié à aucun pays`);
console.log(`${illustres.length} pays illustrés sur ${pays.length}. À dessiner : ${pays.filter((p) => !illustres.includes(p)).map((p) => `${p.ville} (${p.nom})`).join(", ") || "rien"}.`);

const session = JSON.parse(fs.readFileSync(process.env.SESSIONS ?? "sessions.json", "utf8")).resultat;
const navigateur = await chromium.launch();
const ouvrir = async (options, chemin = "/resultat") => {
  const ctx = await navigateur.newContext(options);
  await ctx.addInitScript((s) => localStorage.setItem("country-search:quiz", s), JSON.stringify(session));
  const page = await ctx.newPage();
  page.erreurs = [];
  page.on("pageerror", (e) => page.erreurs.push(e.message));
  page.on("console", (m) => { if (m.type() === "error") page.erreurs.push(m.text()); });
  await page.goto(BASE + chemin, { waitUntil: "load" });
  return { ctx, page };
};
const ORDI = { viewport: { width: 1440, height: 900 } };
const TEL = { viewport: { width: 375, height: 812 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 };
const deborde = (page) => page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
const capture = async (page, nom) => { if (CAPTURES) await page.screenshot({ path: `${CAPTURES}/${nom}.jpg`, type: "jpeg", quality: 85 }); };

async function ordinateur() {
  const { ctx, page } = await ouvrir(ORDI);
  const boutons = page.getByRole("navigation", { name: "Ton classement" }).getByRole("button");
  await boutons.first().waitFor();
  await boutons.first().scrollIntoViewIfNeeded();
  const visible = page.locator("#fiche-choisie article:visible");
  // 2. Chaque onglet montre la ville de son pays, image chargée.
  for (let i = 0; i < await boutons.count(); i++) {
    const nom = await boutons.nth(i).locator("span").nth(1).innerText();
    const p = pays.find((x) => x.nom === nom);
    await boutons.nth(i).click();
    if (await visible.count() === 0) continue; // pays sans assez de données : pas de fiche
    await page.waitForFunction(() => [...document.querySelectorAll("#fiche-choisie article")].some((a) => a.offsetParent && "vu" in a.dataset && "pret" in a.dataset), null, { timeout: 8000 }).catch(() => {});
    const vu = await visible.first().evaluate((a) => ({ titre: a.querySelector("h3").innerText, id: a.querySelector(".scene").dataset.illustration, ville: a.querySelector(".scene > .scene-etiquette:last-child").innerText.trim(), largeur: a.querySelector("img")?.naturalWidth ?? null, vu: "vu" in a.dataset }));
    verifier(vu.titre === nom && vu.ville === p.ville, `${nom} : la fiche montre ${vu.titre}, ${vu.ville}`);
    verifier(vu.id === (illustres.includes(p) ? p.id : "paysage"), `${nom} : illustration ${vu.id}`);
    verifier(vu.vu, `${nom} : la scène n'est pas lancée`);
    if (illustres.includes(p)) verifier(vu.largeur > 0, `${nom} : image non chargée`);
  }
  // 3. Première rencontre (page neuve) : la caméra tourne, puis les feuilles. Au retour sur l'onglet : les feuilles seulement.
  await page.reload({ waitUntil: "load" });
  await boutons.first().waitFor();
  await boutons.first().scrollIntoViewIfNeeded();
  const nomVu = await boutons.filter({ hasText: /Royaume|Suisse|Allemagne/ }).first().locator("span").nth(1).innerText();
  await boutons.filter({ hasText: nomVu }).first().click();
  const scene = visible.first().locator(".scene");
  const phase = (p, delai) => page.waitForFunction((p) => [...document.querySelectorAll("#fiche-choisie .scene")].some((s) => s.offsetParent && s.dataset.phase === p), p, { timeout: delai }).then(() => true, () => false);
  verifier(await phase("tour", 9000), `${nomVu} : la caméra ne tourne pas`);
  await page.waitForTimeout(1500);
  await capture(page, "1440-tour");
  const qualites = await scene.locator("img").evaluateAll((l) => l.map((i) => new URL(i.currentSrc).searchParams.get("q")));
  verifier(qualites.length > 4 && qualites.every((q) => q === "88"), `qualité des images pendant le tour : ${qualites.join(", ")}`);
  verifier(await phase("feuilles", 9000), `${nomVu} : le tour ne finit pas sur les feuilles`);
  await page.waitForTimeout(1200);
  verifier(await scene.locator(".scene-decor").count() === 0, "le décor du tour n'est pas retiré");
  await boutons.filter({ hasNotText: nomVu }).first().click(); await page.waitForTimeout(300);
  await boutons.filter({ hasText: nomVu }).first().click();
  verifier(await phase("retombe", 3000), "revenir sur l'onglet rejoue le tour");
  const enCours = () => page.evaluate(() => document.getAnimations().filter((a) => a.timeline === document.timeline && a.playState === "running").length);
  await page.waitForTimeout(5400);
  verifier(await enCours() === 0, "une animation tourne encore après 5 s");
  await capture(page, "1440-pose");
  // 4. Du résultat à la fiche : la bonne ville en haut de page.
  const id = await visible.first().locator(".scene").getAttribute("data-illustration");
  await page.evaluate(() => {
    window.glisse = [];
    const lancer = document.startViewTransition.bind(document);
    document.startViewTransition = (...a) => { const t = lancer(...a); t.ready.then(() => window.glisse.push(...document.getAnimations().map((x) => x.effect.pseudoElement).filter(Boolean)), () => {}); return t; };
  });
  await visible.first().locator("[data-ouvrir]").click();
  await page.waitForURL(/\/pays\//);
  await page.waitForTimeout(600);
  verifier((await page.evaluate(() => window.glisse)).some((n) => n.includes("group(ville-")), "du résultat à la fiche : l'illustration ne glisse pas");
  await page.locator("main > .scene").waitFor();
  verifier(await page.locator("main > .scene").getAttribute("data-illustration") === id, "fiche pays : pas la même ville que dans le résultat");
  await page.waitForTimeout(700);
  verifier(await page.locator("main > .scene").getAttribute("data-phase") === "retombe", "ouvrir le dossier rejoue le tour");
  verifier(await deborde(page) <= 0, "ordinateur : la fiche déborde");
  // Un clic sur l'image de la fiche : les feuilles retombent, rien d'autre.
  await page.waitForTimeout(5000);
  verifier(await enCours() === 0, "fiche : une animation tourne encore");
  await page.locator("main > .scene").click({ position: { x: 500, y: 150 } });
  await page.waitForTimeout(200);
  const noms = await page.evaluate(() => [...new Set(document.getAnimations().filter((a) => a.timeline === document.timeline && a.animationName && a.playState === "running").map((a) => a.animationName))]);
  verifier(noms.length === 1 && noms[0] === "scene-chute", `clic sur l'image : ${noms.join(", ") || "rien"}`);
  await page.waitForTimeout(900);
  await capture(page, "1440-fiche");
  verifier(page.erreurs.length === 0, `ordinateur : ${page.erreurs.join(" | ")}`);
  await ctx.close();
}

async function telephone() {
  const { ctx, page } = await ouvrir(TEL);
  const cartes = page.locator("#fiche-choisie article");
  await cartes.first().waitFor();
  verifier(await cartes.nth(1).evaluate((a) => !("vu" in a.dataset)), "téléphone : la 2e carte s'anime avant d'être à l'écran");
  // 5. Fluidité : processeur ralenti 4 fois, temps entre deux images pendant l'arrivée de la carte et le défilement.
  const cdp = await ctx.newCDPSession(page);
  await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
  for (let i = 0; i < 3; i++) {
    await cartes.nth(i).evaluate((a) => scrollTo(0, a.getBoundingClientRect().top + scrollY - 90));
    const t = await page.evaluate(() => new Promise((fin) => {
      const temps = []; let avant = performance.now(); const debut = avant;
      requestAnimationFrame(function image(n) { temps.push(n - avant); avant = n; scrollBy(0, Math.sin((n - debut) / 300) * 2); if (n - debut < 6000) requestAnimationFrame(image); else { temps.sort((a, b) => a - b); fin({ median: temps[temps.length >> 1], p95: temps[Math.floor(temps.length * 0.95)] }); } });
    }));
    console.log(`téléphone, carte ${i + 1} (processeur ralenti 4 fois) : ${t.median.toFixed(1)} ms entre deux images, ${t.p95.toFixed(1)} ms au pire 95 %.`);
    verifier(t.median < 25, `téléphone, carte ${i + 1} : ${t.median.toFixed(1)} ms entre deux images`);
    verifier(await cartes.nth(i).evaluate((a) => "vu" in a.dataset && "pret" in a.dataset), `téléphone : la carte ${i + 1} n'est pas lancée`);
    await capture(page, `375-carte-${i + 1}`);
  }
  verifier(await deborde(page) <= 0, "téléphone : le résultat déborde");
  await page.locator("#titre-surprise").scrollIntoViewIfNeeded().catch(() => {});
  await page.waitForTimeout(1500);
  await capture(page, "375-surprise");
  await page.goto(`${BASE}/pays/australie`, { waitUntil: "load" });
  await page.waitForTimeout(1200);
  verifier(await deborde(page) <= 0, "téléphone : la fiche déborde");
  await capture(page, "375-fiche");
  verifier(page.erreurs.length === 0, `téléphone : ${page.erreurs.join(" | ")}`);
  await ctx.close();
}

// Connexion lente : les plans arrivent quand le dessin est déjà affiché. Fondu vers la caméra, jamais de saut.
async function connexionLente() {
  const { ctx, page } = await ouvrir(ORDI, "/mentions-legales");
  await page.route(/plan\d/, async (r) => { await new Promise((f) => setTimeout(f, 3000)); await r.continue(); });
  await page.goto(`${BASE}/pays/danemark`, { waitUntil: "commit" });
  await page.waitForFunction(() => document.querySelector("main > .scene")?.dataset.phase === "tour", null, { timeout: 12000, polling: "raf" }).catch(() => {});
  const o = await page.evaluate(() => { const d = document.querySelector(".scene-decor"); return d && { tard: "tard" in d.dataset, fondu: d.getAnimations().some((a) => a.transitionProperty === "opacity") }; });
  verifier(o?.tard && o.fondu, `connexion lente : ${JSON.stringify(o)}`);
  await ctx.close();
}

async function mouvementReduit() {
  const { ctx, page } = await ouvrir({ ...TEL, reducedMotion: "reduce" });
  const carte = page.locator("#fiche-choisie article").first();
  await carte.waitFor();
  await carte.scrollIntoViewIfNeeded();
  await page.waitForTimeout(600);
  const noms = await page.evaluate(() => [...new Set(document.getAnimations().map((a) => a.animationName).filter((n) => n && n !== "fondu"))]);
  verifier(noms.filter((n) => /scene|jauge/.test(n)).length === 0, `mouvement réduit : ${noms.join(", ")}`);
  verifier(await carte.locator(".scene-pose").evaluate((e) => getComputedStyle(e).opacity === "1"), "mouvement réduit : image invisible");
  await ctx.close();
}

await Promise.all([ordinateur(), mouvementReduit(), connexionLente()]);
await telephone(); // seul : la mesure de fluidité ne doit pas partager le processeur
await navigateur.close();
console.log(echecs ? `\n${echecs} échec(s) sur ${essais} vérifications.` : `\nIllustrations : ${essais} vérifications, toutes réussies.`);
process.exit(echecs ? 1 : 0);
