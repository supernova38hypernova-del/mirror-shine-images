// Captures Playwright des maquettes MIRROR SHINE — deux thèmes × deux tailles.
// Sortie : ../captures/<clair|sombre>/<écran>-1280x720.jpg et -1920x1080.jpg
// Usage : node capture.mjs [filtre1,filtre2] [png]
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ici = path.dirname(fileURLToPath(import.meta.url));
const ecransDir = path.join(ici, 'ecrans');
const outDir = path.join(ici, '..', 'captures');
fs.mkdirSync(outDir, { recursive: true });

const argPages = process.argv[2] && !['png', 'jpg'].includes(process.argv[2]) ? process.argv[2].split(',') : null;
const format = process.argv.includes('png') ? 'png' : 'jpg';
let pages = fs.readdirSync(ecransDir).filter((f) => f.endsWith('.html')).sort();
if (argPages) pages = pages.filter((f) => argPages.some((a) => f.includes(a)));

const tailles = [
  { w: 1920, h: 1080 },
  { w: 1280, h: 720 },
];
const themes = ['clair', 'sombre'];

const navigateur = await chromium.launch();
let total = 0;
for (const theme of themes) {
  const themeDir = path.join(outDir, theme);
  fs.mkdirSync(themeDir, { recursive: true });
  for (const taille of tailles) {
    const contexte = await navigateur.newContext({ viewport: { width: taille.w, height: taille.h }, deviceScaleFactor: 1 });
    const page = await contexte.newPage();
    page.on('console', (m) => { if (m.type() === 'error') console.error('ERREUR CONSOLE', m.text()); });
    page.on('pageerror', (e) => console.error('ERREUR PAGE', e.message));
    for (const f of pages) {
      await page.goto('file://' + path.join(ecransDir, f));
      await page.evaluate((t) => { document.documentElement.setAttribute('data-theme', t); }, theme);
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(160);
      const nom = `${f.replace('.html', '')}-${taille.w}x${taille.h}.${format}`;
      const sortie = path.join(themeDir, nom);
      if (format === 'png') await page.screenshot({ path: sortie, type: 'png' });
      else await page.screenshot({ path: sortie, type: 'jpeg', quality: 92 });
      const ko = Math.round(fs.statSync(sortie).size / 1024);
      total += ko;
      console.log(`${theme}/${nom}  ${ko} Ko`);
    }
    await contexte.close();
  }
}
await navigateur.close();
console.log(`TOTAL ${pages.length} écrans × ${themes.length} thèmes × ${tailles.length} tailles — ${Math.round(total / 1024)} Mo`);
