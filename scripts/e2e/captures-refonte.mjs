// Captures de la refonte de présentation, en 390 px (au doigt) et 1440 px (à la souris).
// Chaque écran du quiz est ouvert directement depuis une session prête (scripts/e2e/sessions-ecrans.ts),
// puis on vérifie qu'aucun texte n'est coupé par « … » (text-overflow) ni ne déborde de son bloc.
// Usage : site lancé, puis
//   node --import ./scripts/chargeur.mjs scripts/e2e/sessions-ecrans.ts /tmp/ecrans.json
//   SESSIONS=/tmp/ecrans.json SORTIE=docs/refonte/apres ECRANS=carte,sacrifice node scripts/e2e/captures-refonte.mjs
// ECRANS : identifiants d'éléments du quiz, ou accueil, accueil-reprendre, resultat, intuition, pays-japon, transition.
import fs from "node:fs";
import { chromium } from "./playwright.mjs";

const BASE = process.env.BASE ?? "http://localhost:3000";
const SORTIE = process.env.SORTIE ?? "captures";
const sessions = JSON.parse(fs.readFileSync(process.env.SESSIONS ?? "ecrans.json", "utf8"));
const ECRANS = (process.env.ECRANS ?? "accueil").split(",").filter(Boolean);
const MODES = (process.env.MODES ?? "390,1440").split(",");
const CLE = "country-search:quiz";
fs.mkdirSync(SORTIE, { recursive: true });
const browser = await chromium.launch();
const problemes = [];

for (const mode of MODES) {
  const options = mode === "390" ? { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true } : { viewport: { width: Number(mode), height: 900 } };
  const ctx = await browser.newContext({ ...options, deviceScaleFactor: 1, colorScheme: "light", reducedMotion: "reduce" });
  const page = await ctx.newPage();
  page.on("pageerror", (e) => problemes.push(`${mode} : erreur de page : ${e.message}`));
  const ouvrir = async (session, chemin) => {
    await page.goto(BASE + "/mentions-legales", { waitUntil: "domcontentloaded" });
    await page.evaluate(([cle, s]) => { localStorage.clear(); if (s) localStorage.setItem(cle, JSON.stringify(s)); }, [CLE, session]);
    await page.goto(BASE + chemin, { waitUntil: "networkidle" });
    await page.waitForTimeout(500);
  };
  const verifier = async (nom) => {
    const r = await page.evaluate(() => {
      const out = [];
      for (const n of document.querySelectorAll("main *")) {
        const s = getComputedStyle(n);
        if (n.offsetParent === null && s.position !== "fixed") continue;
        if (s.textOverflow === "ellipsis" && n.scrollWidth > n.clientWidth + 1) out.push(`coupé : « ${n.textContent.trim().slice(0, 60)} »`);
        const t = [...n.childNodes].some((c) => c.nodeType === 3 && c.textContent.trim());
        if (t && s.hyphens === "auto") out.push(`césure possible : « ${n.textContent.trim().slice(0, 60)} »`);
      }
      if (document.documentElement.scrollWidth > window.innerWidth + 1) out.push(`défilement horizontal : ${document.documentElement.scrollWidth} px`);
      return out;
    });
    for (const x of r) problemes.push(`${mode} ${nom} : ${x}`);
  };
  const capture = async (nom) => {
    const style = await page.addStyleTag({ content: ".sticky { position: static !important; } *, *::before, *::after { animation-duration: 0s !important; animation-delay: 0s !important; }" });
    await page.waitForTimeout(150);
    const h = await page.evaluate(() => document.documentElement.scrollHeight);
    await page.screenshot({ path: `${SORTIE}/${mode}-${nom}.jpg`, type: "jpeg", quality: 72, clip: { x: 0, y: 0, width: options.viewport.width, height: Math.min(h, mode === "390" ? 2600 : 1900) } });
    await style.evaluate((n) => n.remove());
    await verifier(nom);
    console.log(`${mode} : ${nom}`);
  };
  for (const e of ECRANS) {
    if (e === "accueil") { await ouvrir(null, "/"); await capture("accueil"); continue; }
    if (e === "accueil-reprendre") { await ouvrir(sessions.sacrifice, "/"); await capture("accueil-reprendre"); continue; }
    if (e === "pays-japon") { await ouvrir(sessions._resultat, "/pays/japon"); await capture("pays-japon"); continue; }
    if (e === "resultat") { await ouvrir(sessions._resultat, "/resultat"); await page.waitForTimeout(1500); await capture("resultat"); continue; }
    if (e === "intuition") { await ouvrir(sessions._intuition, "/quiz"); await capture("intuition"); continue; }
    if (e === "transition") { await ouvrir({ ...sessions.semaine, chapitresVus: [1, 2] }, "/quiz"); await capture("transition"); continue; }
    if (!sessions[e]) { problemes.push(`écran inconnu : ${e}`); continue; }
    await ouvrir(sessions[e], "/quiz");
    await capture(e);
  }
  await ctx.close();
}
await browser.close();
console.log(problemes.length ? `\n${problemes.length} problème(s) :\n${problemes.join("\n")}` : "\nAucun texte coupé, aucun débordement.");
