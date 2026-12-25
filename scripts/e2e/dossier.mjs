// Le dossier d'un pays (/pays/…), pour les 38 pays : onglets au doigt, au clavier et par l'adresse, aucun débordement,
// aucune erreur, une vue courte au téléphone. Usage : site lancé, puis npm run e2e:dossier (BASE=…, SESSIONS=… facultatif).
import fs from "node:fs";
import { execFileSync } from "node:child_process";
import os from "node:os";
import path from "node:path";
import { chromium } from "./playwright.mjs";

const BASE = process.env.BASE ?? "http://localhost:3000";
let fichier = process.env.SESSIONS;
if (!fichier) {
  fichier = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "orizo-")), "sessions.json");
  execFileSync("node", ["--import", "./scripts/chargeur.mjs", "scripts/e2e/sessions.ts", fichier]);
}
const session = JSON.stringify(JSON.parse(fs.readFileSync(fichier, "utf8")).resultat);
const pays = JSON.parse(fs.readFileSync("content/pays.json", "utf8")).map((p) => p.id);
const ONGLETS = ["partir", "travailler", "vivre", "installer"];
let essais = 0, echecs = 0;
const verifier = (ok, texte) => { essais++; if (!ok) { echecs++; console.log(`✗ ${texte}`); } };

const browser = await chromium.launch();
async function page(largeur, hauteur, avecQuiz, options = {}) {
  const ctx = await browser.newContext({ viewport: { width: largeur, height: hauteur }, reducedMotion: "reduce", ...options });
  if (avecQuiz) await ctx.addInitScript((s) => localStorage.setItem("country-search:quiz", s), session);
  const p = await ctx.newPage();
  p.erreurs = [];
  p.on("console", (m) => m.type() === "error" && p.erreurs.push(m.text()));
  p.on("pageerror", (e) => p.erreurs.push(e.message));
  return p;
}
const ouvert = (p) => p.locator("[role=tabpanel]:not([hidden])").getAttribute("id");
const deborde = (p) => p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
const ecrans = (p) => p.evaluate(() => document.documentElement.scrollHeight / innerHeight);

// Tous les pays, tous les onglets : rien ne dépasse, même les volets ouverts. Quatre pages à la fois.
let plusLong = { n: 0, ou: "" };
async function parcourir(liste, largeur, avecQuiz) {
  const p = await page(largeur, 844, avecQuiz);
  for (const id of liste) {
    const r = await p.goto(`${BASE}/pays/${id}`, { waitUntil: "load" });
    verifier(r?.status() === 200, `${id} : ${r?.status()}`);
    await p.locator("#onglet-partir").waitFor();
    for (const o of ONGLETS) {
      await p.locator(`#onglet-${o}`).click();
      verifier(await ouvert(p) === `panneau-${o}`, `${id}, ${o} : l'onglet ne s'ouvre pas`);
      const n = await ecrans(p);
      if (largeur === 390 && n > plusLong.n) plusLong = { n, ou: `${id}, ${o}` };
      await p.evaluate(() => document.querySelectorAll("[role=tabpanel]:not([hidden]) details").forEach((d) => { d.open = true; }));
      const d = await deborde(p);
      verifier(d <= 0, `${id}, ${o}, ${largeur} px : ${d} px de défilement horizontal`);
      // Le texte réellement visible (pas celui des lecteurs d'écran) doit tenir dans sa carte.
      const coupes = await p.evaluate(() => {
        const res = [], marche = document.createTreeWalker(document.querySelector("[role=tabpanel]:not([hidden])"), NodeFilter.SHOW_TEXT);
        for (let n; (n = marche.nextNode());) {
          const e = n.parentElement;
          if (!n.textContent.trim() || e.closest(".sr-only,[hidden],[role=tooltip]")) continue;
          const zone = document.createRange(); zone.selectNodeContents(n);
          const a = zone.getBoundingClientRect(), b = e.closest("li,a,button,summary,p,div").getBoundingClientRect(), c = (e.closest("li") ?? e).getBoundingClientRect();
          if (a.width > 2 && (a.right > c.right + 1 || a.right > innerWidth)) res.push(`${n.textContent.slice(0, 40)} (+${Math.round(a.right - Math.min(b.right, c.right))} px)`);
        }
        return res;
      });
      verifier(coupes.length === 0, `${id}, ${o}, ${largeur} px : texte qui dépasse : ${coupes.slice(0, 2).join(" | ")}`);
    }
  }
  verifier(p.erreurs.length === 0, `${largeur} px : ${[...new Set(p.erreurs)].slice(0, 3).join(" | ")}`);
  await p.context().close();
}
const moitie = pays.filter((_, i) => i % 2 === 0), autre = pays.filter((_, i) => i % 2);
await Promise.all([parcourir(moitie, 390, true), parcourir(autre, 390, true), parcourir(moitie, 320, false), parcourir(autre, 1440, false)]);
verifier(plusLong.n < 7, `téléphone : ${plusLong.ou} fait ${plusLong.n.toFixed(1)} écrans (7 au plus)`);

// Un repère du résumé ouvre son onglet et y descend ; la barre reste en haut ; changer d'onglet remonte à son début.
{
  const p = await page(390, 844, true);
  await p.goto(`${BASE}/pays/japon`, { waitUntil: "load" });
  await p.getByRole("list", { name: "Japon et toi" }).waitFor();
  const haut = (await p.getByRole("tablist").boundingBox()).y;
  verifier(haut < 844 - 48, `téléphone : les onglets sont à ${Math.round(haut)} px, sous le premier écran`);
  await p.getByRole("list", { name: "Japon en six repères" }).getByRole("link", { name: /Coût de la vie/ }).click();
  await p.waitForTimeout(400);
  verifier(await ouvert(p) === "panneau-vivre", "repère « Coût de la vie » : l'onglet Vivre ne s'ouvre pas");
  const y = async () => Math.round((await p.getByRole("tablist").boundingBox()).y);
  verifier(Math.abs(await y()) < 80, `repère : les onglets sont à ${await y()} px`);
  await p.mouse.wheel(0, 900);
  await p.waitForTimeout(300);
  verifier(await y() === 0, `défilement : la barre d'onglets est à ${await y()} px au lieu de rester en haut`);
  await p.locator("#onglet-travailler").click();
  await p.waitForTimeout(400);
  const titre = (await p.getByRole("heading", { name: "L’emploi en chiffres" }).boundingBox()).y;
  verifier(titre > 0 && titre < 200, `changement d'onglet : le titre est à ${Math.round(titre)} px`);
  // Clavier : flèches, Fin, Début.
  await p.keyboard.press("ArrowRight");
  verifier(await ouvert(p) === "panneau-vivre", "clavier : flèche droite");
  await p.keyboard.press("End");
  verifier(await ouvert(p) === "panneau-installer", "clavier : Fin");
  await p.keyboard.press("Home");
  verifier(await ouvert(p) === "panneau-partir", "clavier : Début");
  // La source d'un chiffre reste à un toucher.
  await p.locator("#onglet-travailler").click();
  await p.getByRole("button", { name: /voir la preuve pour Chômage des jeunes/ }).click();
  verifier(await p.getByRole("dialog").getByText("Organisation internationale du travail").count() > 0, "source : la fenêtre du chômage ne s'ouvre pas");
  await p.context().close();
}
// Une adresse avec un onglet l'ouvre directement ; le retour du navigateur ramène au résultat.
{
  const p = await page(1440, 900, true);
  await p.goto(`${BASE}/resultat`, { waitUntil: "networkidle" });
  await p.locator("#fiche-choisie").getByRole("link", { name: "Ouvrir le dossier" }).click();
  await p.waitForURL(/\/pays\//);
  await p.locator("#onglet-vivre").click();
  await p.locator("#onglet-travailler").click();
  verifier(p.url().endsWith("#travailler"), `adresse : ${p.url()}`);
  await p.reload({ waitUntil: "load" });
  await p.waitForTimeout(300);
  verifier(await ouvert(p) === "panneau-travailler", "adresse avec #travailler : mauvais onglet");
  await p.goBack();
  await p.waitForTimeout(500);
  verifier(p.url().endsWith("/resultat"), `retour : ${p.url()}`);
  verifier(p.erreurs.length === 0, `ordinateur : ${p.erreurs.join(" | ")}`);
  await p.context().close();
}
// Sans JavaScript : les quatre parties sont lisibles à la suite.
{
  const p = await page(390, 844, false, { javaScriptEnabled: false });
  await p.goto(`${BASE}/pays/canada`, { waitUntil: "load" });
  for (const t of ["Les portes d’entrée", "Comment on y travaille", "Le cadre de vie", "Les contacts utiles sur place"]) verifier(await p.getByRole("heading", { name: t }).isVisible(), `sans JavaScript : « ${t} » invisible`);
  await p.context().close();
}
await browser.close();
console.log(`Au téléphone, l'onglet le plus long : ${plusLong.ou}, ${plusLong.n.toFixed(1)} écrans.`);
console.log(echecs ? `\n${echecs} échec(s) sur ${essais} vérifications.` : `\nDossiers des pays : ${essais} vérifications, toutes réussies.`);
process.exit(echecs ? 1 : 0);
