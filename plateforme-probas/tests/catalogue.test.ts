import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import { CATALOGUE, CATALOGUE_BREVET, TOUT, sequencesDe, infoSequence } from '../src/content';
import { CLASSES, PARCOURS } from '../src/content/notions/parcours';
import { SEQ } from '../src/engine/registre';
import { THEMES } from '../src/content/filieres/chapitres';
import { SEANCES } from '../src/content/filieres';
import { FILIERES } from '../src/data/filieres';
import { toutesCompetences } from '../src/exerciseur/moteur';
import { activationsParDefaut } from '../src/services/activation';
import { EXOS_TABLEUR } from '../src/tableur/exercices';
import origine from './donnees/parcours-origine.json';

describe('catalogue et clés k de src/parcours.js', () => {
  it('mêmes clés k et mêmes titres que « Maths en série », pour toutes les classes', () => {
    for (const { c } of CLASSES) {
      const attendu = (origine as Record<string, Record<string, string>>)[c];
      // la trigonométrie de 3e, séparée de Thalès à la demande de Dc, a reçu la nouvelle clé 9
      const cles = PARCOURS[c].map((x) => String(x.k)).filter((k) => !(c === 'troisieme' && k === '9'));
      expect(cles.sort()).toEqual(Object.keys(attendu).sort());
      for (const ch of PARCOURS[c]) if (!/probabilit|pondérés/i.test(ch.titre) && !(c === 'troisieme' && [3, 9].includes(ch.k))) expect(ch.titre.replace(/’/g, "'"), `${c}:${ch.k}`).toBe(attendu[ch.k].replace(/’/g, "'"));
    }
  });
  it('clés complètes : 6e 0-7, 5e 0-9, 4e 0-7, 3e 0-9, lycée 0-8 ; 42 automatismes', () => {
    const n = { '6e': 8, '5e': 10, '4e': 8, '3e': 10, '2de': 9, '1re': 9, Tle: 9 } as const;
    for (const [niv, m] of Object.entries(n)) expect(sequencesDe(niv as keyof typeof n).map((s) => s.k).sort((a, b) => a - b)).toEqual(Array.from({ length: m }, (_, i) => i));
    expect(CATALOGUE_BREVET.flatMap((s) => s.parties)).toHaveLength(42);
  });
  it('identifiants uniques, contenus présents', () => {
    expect(new Set(TOUT.map((s) => s.id)).size).toBe(TOUT.length);
    for (const s of TOUT) expect(SEQ[s.cle], s.id).toBeTruthy();
    const C = toutesCompetences().map((c) => c.id);
    expect(new Set(C).size).toBe(C.length);
  });
  it('base de données : mêmes séquences, clés et nombres de parties', () => {
    for (const f of ['supabase/schema.sql', 'supabase/seed.sql']) {
      const sql = fs.readFileSync(f, 'utf8');
      for (const s of TOUT) expect(sql, `${f} ${s.id}`).toContain(`('${s.id}', '${s.cle}', '${s.niveau}', ${s.parties.length})`);
    }
  });
  it('filières : une déclinaison par chapitre de bac pro, aucune au collège', () => {
    for (const s of CATALOGUE) {
      const lycee = ['2de', '1re', 'Tle'].includes(s.niveau);
      for (const f of FILIERES) expect(!!SEANCES[f.id]?.[s.id], `${s.id} ${f.id}`).toBe(lycee);
      if (!lycee) expect(THEMES[s.id]).toBeUndefined();
    }
  });
  it('exercices tableur rattachés à une compétence existante', () => {
    const C = new Set(toutesCompetences().map((c) => c.id));
    for (const e of EXOS_TABLEUR) expect(C.has(e.competence), `${e.id} ${e.competence}`).toBe(true);
  });
  it('activations par défaut : seulement le niveau de la classe', () => {
    for (const { id } of CLASSES) for (const k of activationsParDefaut(id)) expect(infoSequence(k.split(':')[1])?.niveau).toBe(id);
  });
});
