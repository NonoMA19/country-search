// La mémoire du quiz (lot 1 de la DA) : localStorage, reprise d'un quiz commencé avant la mise à jour (sessionStorage),
// « Effacer mes réponses » sur l'accueil et sur le résultat. Usage : site lancé, puis npm run e2e:memoire (BASE=…).
import fs from "node:fs";
import { execFileSync } from "node:child_process";
import { chromium } from "./playwright.mjs";

const BASE = process.env.BASE ?? "http://localhost:3000";
const CLE = "country-search:quiz";
const SESSIONS = new URL("./.sessions.json", import.meta.url).pathname;
execFileSync(process.execPath, ["--disable-warning=MODULE_TYPELESS_PACKAGE_JSON", "--import", "./scripts/chargeur.mjs", "scripts/e2e/sessions.ts", SESSIONS], { stdio: "ignore" });
const S = JSON.parse(fs.readFileSync(SESSIONS, "utf8"));
// Un quiz en cours (l'écran suivant est le test à l'aveugle) et un quiz fini (portrait).
const enCours = JSON.stringify(S["blind-test"]);
const fini = JSON.stringify(S.resultat);

let echecs = 0, essais = 0;
const verifier = (ok, message) => { essais++; if (!ok) { echecs++; console.log(`  ✗ ${message}`); } else if (process.env.BAVARD) console.log(`  ✓ ${message}`); };
const browser = await chromium.launch();
const stockages = (page) => page.evaluate((k) => ({ local: localStorage.getItem(k), session: sessionStorage.getItem(k) }), CLE);

for (const [mode, options] of [["telephone", { viewport: { width: 375, height: 812 }, hasTouch: true, isMobile: true }], ["ordinateur", { viewport: { width: 1440, height: 900 } }]]) {
  const ctx = await browser.newContext(options);
  const erreurs = [];
  // 1. Un quiz commencé avant la mise à jour : la session est en sessionStorage, rien en localStorage.
  let page = await ctx.newPage();
  page.on("pageerror", (e) => erreurs.push(String(e)));
  await page.goto(BASE + "/mentions-legales", { waitUntil: "networkidle" });
  await page.evaluate(([k, s]) => { localStorage.removeItem(k); sessionStorage.setItem(k, s); }, [CLE, enCours]);
  await page.goto(BASE + "/quiz", { waitUntil: "networkidle" });
  await page.waitForTimeout(400);
  const titre = (await page.locator("#titre-ecran").innerText().catch(() => "")).trim();
  verifier(/sans leur nom/.test(titre), `${mode} : le quiz reprend où il en était (écran : « ${titre} »)`);
  let st = await stockages(page);
  verifier(st.local !== null && JSON.parse(st.local).etat.ordre.length === JSON.parse(enCours).etat.ordre.length, `${mode} : la session est recopiée en localStorage avec toutes ses réponses`);
  verifier(st.session === null, `${mode} : l'ancienne copie en sessionStorage est retirée`);

  // 2. L'onglet est fermé : un nouvel onglet retrouve le quiz (localStorage).
  await page.close();
  page = await ctx.newPage();
  page.on("pageerror", (e) => erreurs.push(String(e)));
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  verifier(await page.getByRole("link", { name: "Reprendre mon quiz" }).isVisible(), `${mode} : après fermeture de l'onglet, l'accueil propose « Reprendre mon quiz »`);

  // 3. « Effacer mes réponses » sur l'accueil : deux temps, puis plus rien dans le navigateur.
  await page.getByRole("button", { name: "Effacer mes réponses" }).click();
  verifier(await page.getByRole("button", { name: "Annuler" }).evaluate((b) => b === document.activeElement), `${mode} : la confirmation met le focus sur « Annuler »`);
  st = await stockages(page);
  verifier(st.local !== null, `${mode} : rien n'est effacé avant la confirmation`);
  await page.getByRole("button", { name: "Oui, tout effacer" }).click();
  await page.waitForTimeout(200);
  st = await stockages(page);
  verifier(st.local === null && st.session === null, `${mode} : « Effacer mes réponses » vide localStorage et sessionStorage`);
  verifier(await page.getByRole("link", { name: "Trouver mon pays" }).isVisible(), `${mode} : l'accueil repasse à « Trouver mon pays »`);
  verifier(await page.getByRole("status").filter({ hasText: "effacées" }).isVisible(), `${mode} : un message confirme l'effacement`);

  // 4. Sur le résultat : effacer ramène à l'accueil, sans réponse.
  await page.evaluate(([k, s]) => localStorage.setItem(k, s), [CLE, fini]);
  await page.goto(BASE + "/resultat", { waitUntil: "networkidle" });
  await page.waitForTimeout(800);
  await page.getByRole("button", { name: "Effacer mes réponses" }).click();
  await page.getByRole("button", { name: "Oui, tout effacer" }).click();
  await page.waitForURL((u) => new URL(u).pathname === "/", { timeout: 5000 }).catch(() => {});
  verifier(new URL(page.url()).pathname === "/", `${mode} : effacer depuis le résultat ramène à l'accueil`);
  st = await stockages(page);
  verifier(st.local === null || JSON.parse(st.local).etat.ordre.length === 0, `${mode} : après effacement depuis le résultat, aucune réponse gardée`);

  // 5. Une session abîmée en sessionStorage ne casse rien et ne remplace pas la bonne.
  await page.evaluate(([k, s]) => { localStorage.setItem(k, s); sessionStorage.setItem(k, "{abîmée"); }, [CLE, enCours]);
  await page.goto(BASE + "/quiz", { waitUntil: "networkidle" });
  await page.waitForTimeout(400);
  verifier(/sans leur nom/.test(await page.locator("#titre-ecran").innerText().catch(() => "")), `${mode} : une copie abîmée en sessionStorage est ignorée`);
  verifier(erreurs.length === 0, `${mode} : erreurs JavaScript : ${erreurs.join(" | ")}`);
  await ctx.close();
}
await browser.close();
console.log(echecs ? `\n${echecs} échec(s) sur ${essais} vérifications.` : `\nMémoire du quiz : ${essais} vérifications, toutes réussies.`);
process.exit(echecs ? 1 : 0);
