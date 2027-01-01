/**
 * Écrit src/engine/icones.ts avec les seuls pictogrammes cités dans l'application.
 * Source : Fluent Emoji (Microsoft, licence MIT), paquet @iconify-json/fluent-emoji-flat.
 * Usage : node scripts/generer-icones.mjs <chemin de icons.json>
 */
import { readFileSync, writeFileSync } from 'node:fs';
const J = JSON.parse(readFileSync(process.argv[2], 'utf8')).icons;
const noms = new Set();
for (const f of ['src/content/filieres/vignettes.ts', 'src/engine/scenes.ts', 'src/content/notions/manipulations.ts', 'src/content/filieres/activites-sequences.ts', 'src/content/filieres/activites-seconde.ts', 'src/content/filieres/activites-premiere.ts', 'src/content/filieres/activites-terminale.ts']) {
  const t = readFileSync(f, 'utf8');
  for (const m of t.matchAll(/([a-z][a-z0-9-]*)\|/g)) noms.add(m[1]);
  for (const m of t.matchAll(/'([a-z][a-z0-9-]*)'/g)) noms.add(m[1]);
}
const garde = [...noms].filter((n) => J[n]).sort();
const rond = (s) => s.replace(/-?\d+\.\d{2,}/g, (v) => String(+(+v).toFixed(2)));
// identifiants de dégradés propres à chaque pictogramme
const corps = (n) => rond(J[n].body);
writeFileSync('src/engine/icones.ts', `/** Fichier généré par scripts/generer-icones.mjs. Pictogrammes Fluent Emoji, © Microsoft, licence MIT. */\nexport const ICONES: Record<string, string> = {\n${garde.map((n) => `  '${n}': ${JSON.stringify(corps(n))}`).join(',\n')}\n};\n`);
console.log(garde.length, 'pictogrammes');
