// Tests des pages légales de genvi.fr (D-076) : node --test tests/
// Sert le dossier du site en local et l'ouvre dans Chromium (Playwright).
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUBLIC_PAGES = ['index.html', 'mentions-legales.html', 'conditions-generales.html'];
const ALL_PAGES = [...PUBLIC_PAGES, 'conditions-de-vente.html'];
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff': 'font/woff', '.woff2': 'font/woff2', '.xml': 'application/xml', '.mp4': 'video/mp4' };

let server, base, browser;

before(async () => {
  server = http.createServer((req, res) => {
    const url = new URL(req.url, 'http://x');
    let file = path.join(ROOT, decodeURIComponent(url.pathname));
    if (!file.startsWith(ROOT)) { res.writeHead(403).end(); return; }
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
    if (!fs.existsSync(file)) { res.writeHead(404).end('not found'); return; }
    res.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream' });
    fs.createReadStream(file).pipe(res);
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  base = `http://127.0.0.1:${server.address().port}/`;
  browser = await chromium.launch();
});

after(async () => {
  await browser?.close();
  await new Promise((r) => server.close(r));
});

async function open(page) {
  const ctx = await browser.newContext();
  const p = await ctx.newPage();
  const errors = [];
  p.on('pageerror', (e) => errors.push(String(e)));
  p.on('response', (r) => { if (r.url().startsWith(base) && r.status() >= 400) errors.push(`${r.status()} ${r.url()}`); });
  // Pas de réseau extérieur pendant les tests
  await p.route((url) => !url.href.startsWith(base), (route) => route.abort());
  const res = await p.goto(base + page, { waitUntil: 'load' });
  return { p, ctx, res, errors };
}

const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');

test('chaque page s\'affiche sans erreur, avec un titre', async () => {
  for (const page of ALL_PAGES) {
    const { p, ctx, res, errors } = await open(page);
    assert.equal(res.status(), 200, page);
    assert.ok((await p.locator('h1').first().innerText()).trim().length > 0, `h1 vide : ${page}`);
    assert.deepEqual(errors, [], `erreurs sur ${page}`);
    await ctx.close();
  }
});

test('pied de page : Mentions légales, Conditions générales et Confidentialité sur chaque page publique', async () => {
  const expected = {
    'Mentions légales': 'mentions-legales.html',
    'Conditions générales': 'conditions-generales.html',
    'Confidentialité': 'mentions-legales.html#donnees-personnelles',
  };
  for (const page of PUBLIC_PAGES) {
    const { p, ctx } = await open(page);
    for (const [label, href] of Object.entries(expected)) {
      const link = p.locator('footer a', { hasText: label }).first();
      assert.equal(await link.getAttribute('href'), href, `${label} sur ${page}`);
      assert.ok(await link.isVisible(), `${label} visible sur ${page}`);
    }
    await ctx.close();
  }
});

test('tous les liens internes et ancres mènent quelque part', async () => {
  for (const page of ALL_PAGES) {
    const { p, ctx } = await open(page);
    const hrefs = await p.$$eval('a[href]', (as) => as.map((a) => a.getAttribute('href')));
    for (const href of hrefs) {
      if (/^(https?:|mailto:|tel:)/.test(href)) continue;
      const [file, hash] = href.split('#');
      const target = file || page;
      assert.ok(fs.existsSync(path.join(ROOT, target)), `${page} → ${href} : fichier absent`);
      if (hash) {
        const html = read(target);
        assert.ok(html.includes(`id="${hash}"`), `${page} → ${href} : ancre absente`);
      }
    }
    await ctx.close();
  }
});

test('le lien Confidentialité fait défiler jusqu\'à la rubrique Données personnelles', async () => {
  const { p, ctx } = await open('mentions-legales.html#donnees-personnelles');
  await assert.doesNotReject(p.locator('#donnees-personnelles').waitFor({ state: 'visible' }));
  assert.match(await p.locator('#donnees-personnelles').innerText(), /Données personnelles/i);
  await ctx.close();
});

test('mentions légales : éditeur, location-gérance, directeur, hébergeur', async () => {
  const { p, ctx } = await open('mentions-legales.html');
  const text = await p.locator('main').innerText();
  for (const s of [
    'RGEN RESTAURATION, société par actions simplifiée (SAS) au capital de 5 000 €',
    'Siège social : 173 rue de Courcelles, 75017 Paris',
    'RCS Paris 106 819 014',
    'en qualité de locataire-gérant',
    'GitHub, Inc. (service GitHub Pages)',
    '88 Colin P. Kelly Jr. Street, San Francisco, CA 94107',
    'contact@genvi.fr',
  ]) assert.ok(text.replace(/\u00a0/g, ' ').includes(s), `manque : ${s}`);
  const directeur = await p.locator('#directeur-publication + p').innerText();
  assert.equal(directeur.trim(), 'Le représentant légal de RGEN RESTAURATION.');
  // Aucune information à compléter ne s'affiche (elles restent en commentaire HTML)
  assert.doesNotMatch(text, /à compléter|TODO|XXX/i);
  await ctx.close();
});

test('mentions légales : le texte de confidentialité est inchangé', () => {
  const html = read('mentions-legales.html');
  assert.ok(html.includes("<p>Ce site ne dépose aucun cookie et ne collecte aucune donnée personnelle par formulaire. Comme tout hébergeur, GitHub conserve des journaux techniques (dont l'adresse IP des visiteurs) pour la sécurité du service. Les messages envoyés à contact@genvi.fr servent uniquement à répondre à votre demande.</p>"));
  assert.ok(html.includes('<p>Le programme de fidélité GENVI est accessible sur fidelite.genvi.fr (logiciel RestoGen) : voir sa <a href="https://fidelite.genvi.fr/confidentialite" rel="noopener">politique de confidentialité</a>.</p>'));
});

for (const [page, meta] of [['conditions-generales.html', 'cgu-version'], ['conditions-de-vente.html', 'cgv-version']]) {
  test(`${page} : numéro de version et date en tête, sommaire complet`, async () => {
    const { p, ctx } = await open(page);
    const version = await p.locator('#version').innerText();
    const m = version.match(/Version (\d+\.\d+) du (\d{1,2} \S+ \d{4})/);
    assert.ok(m, `version illisible : ${version}`);
    assert.equal(await p.locator(`meta[name="${meta}"]`).getAttribute('content'), m[1]);
    // la version précède le sommaire et le premier article
    const order = await p.$$eval('#version, .legal__toc, main h2', (els) => els.map((e) => e.id || e.className));
    assert.equal(order[0], 'version');
    assert.equal(order[1], 'legal__toc');
    // chaque article a son entrée au sommaire, et inversement
    const toc = await p.$$eval('.legal__toc a', (as) => as.map((a) => a.getAttribute('href').slice(1)));
    const h2 = await p.$$eval('main h2', (hs) => hs.map((h) => h.id));
    assert.deepEqual(toc, h2);
    await ctx.close();
  });
}

test('CGU : rubriques obligatoires présentes', async () => {
  const { p, ctx } = await open('conditions-generales.html');
  const ids = await p.$$eval('main h2', (hs) => hs.map((h) => h.id));
  for (const id of ['objet', 'acces', 'obligations', 'contenus-utilisateurs', 'propriete-intellectuelle', 'disponibilite', 'responsabilite', 'donnees', 'suspension', 'modification', 'force-majeure', 'droit', 'contact']) {
    assert.ok(ids.includes(id), `rubrique manquante : ${id}`);
  }
  const text = await p.locator('main').innerText();
  assert.match(text, /droit français/);
  assert.match(text, /au moins 15 jours avant son entrée en vigueur/);
  assert.match(text, /Rien dans ces Conditions n'exclut ni ne limite la responsabilité/);
  assert.match(text, /liste des allergènes de chaque produit est disponible au Restaurant/);
  await ctx.close();
});

test('CGV : cachées tant que le médiateur n\'est pas désigné', async () => {
  const cgv = read('conditions-de-vente.html');
  assert.match(cgv, /<meta name="robots" content="noindex, nofollow">/);
  for (const f of ['index.html', 'mentions-legales.html', 'conditions-generales.html', 'sitemap.xml', 'ecran/index.html']) {
    assert.ok(!read(f).includes('conditions-de-vente'), `${f} ne doit pas encore pointer vers les CGV`);
  }
  // la clause de médiation existe, sans nom de médiateur inventé
  const { p, ctx } = await open('conditions-de-vente.html');
  const text = await p.locator('#mediation ~ p').allInnerTexts();
  assert.ok(text.some((t) => /L\. 612-1/.test(t)));
  assert.ok(text.some((t) => t.trim() === 'Médiateur de la consommation :'));
  const all = await p.locator('main').innerText();
  assert.match(all, /L\. 221-28/);
  assert.match(all, /garantie légale de conformité/);
  assert.match(all, /toutes taxes comprises \(TTC\)/);
  await ctx.close();
});

test('les fichiers de travail ne sont pas publiés par GitHub Pages', () => {
  const cfg = read('_config.yml');
  for (const x of ['docs/', 'tests/', 'package.json', 'node_modules/']) assert.ok(cfg.includes(`- ${x}`), `exclude ${x}`);
});
