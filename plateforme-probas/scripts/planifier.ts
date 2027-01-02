/** Établit, pour chaque notion et chaque niveau, la liste des formes de questions retenues (src/content/notions/plans.json). */
import fs from 'node:fs';
import '../src/content/maths/index';
import '../src/content/notions/nouvelles';
import '../src/content/notions/triangle';
import '../src/content/notions/neuf/index';
import { F, NIV, COURSES } from '../src/content/maths/index';
import { formsCalc, coursOf, build, modele } from '../src/content/maths/vary';
import { acceptable, adapter, ecrireForme, empreinte } from '../src/content/notions/formes';
import { PARCOURS, BREVET } from '../src/content/notions/parcours';
import { cleQuestion } from '../src/engine/questions';
import { avecGraine, hashString } from '../src/engine/random';
import { bonneReponse } from '../src/engine/answer';

/** énoncé sans nombre, sans figure et sans prénom : deux questions qui ont le même gabarit se ressemblent trop pour l'élève */
const gabarit = (q: any): number =>
  hashString(
    String(q.q)
      .replace(/<svg[^]*?<\/svg>/g, '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/(?<![\p{L}])(?:\p{Lu}[\p{Ll}]{2,})(?= (?:\p{Ll}))/gu, (m, k: number) => (k ? 'N' : m))
      .replace(/(?:Lina|Sami|Nora|Paul|Zoé|Hugo|Léa|Inès|Adam|Lucas|Emma|Yanis|Jade|Enzo|Aya|Ilyes|Amina|Tom|Maya|Karim|Sarah|Noé)/g, 'N')
      .replace(/[−-]?\d[\d\s\u202f\u00a0]*(?:[,.]\d+)?/g, '#')
      .replace(/(?<![\p{L}])\p{Lu}{1,3}(?![\p{L}])/gu, 'X')
      .replace(/\s+/g, ' ')
      .trim()
  );

/** réponse sans prénom : une question de compréhension dont la réponse ne change jamais n'est posée qu'une fois par niveau */
const reponse = (q: any): string => JSON.stringify(bonneReponse(q)).replace(/(?<![\p{L}])(?:\p{Lu}[\p{Ll}]{2,})(?![\p{L}])/gu, '');

const ids = new Set<string>();
Object.values(PARCOURS).flat().forEach((c) => (c.pre.forEach((x) => ids.add(x)), c.parties.forEach((p) => p.ids.forEach((x) => ids.add(x)))));
BREVET.forEach((b) => b.ids.forEach((x) => ids.add(x)));
void COURSES;
const sixieme = new Set(PARCOURS.sixieme.flatMap((c) => [...c.pre, ...c.parties.flatMap((p) => p.ids)]));
const P: Record<string, [string, number, number, number][][]> = {};
for (const id of [...ids].sort()) {
  P[id] = [1, 2, 3].map((lv) =>
    avecGraine(id + lv, () => {
      const formes = [...formsCalc(id, lv), ...coursOf(id, lv).filter((f: any) => ['rel', 'ord', 'coche', 'err'].includes(f.no))];
      const L: { ref: string; tpl: number; cap: number; g: number; d: number; n: number; o: number; cours: boolean }[] = [];
      const vus = new Set<number>();
      formes.forEach((f: any, o: number) => {
        if (f.fmt === 'juge') return;
        const m = new Map<number, { n: number; v: Set<string>; r: Set<string>; g: number }>();
        for (let k = 0; k < 40; k++) {
          const q = build(f, lv);
          if (!acceptable(q, sixieme.has(id))) continue;
          const t = f.no ? 0 : empreinte(q);
          const z = m.get(t) || { n: 0, v: new Set(), r: new Set(), g: f.no ? hashString(f.no) : gabarit(adapter(q)) };
          z.n++;
          z.v.add(cleQuestion(adapter(q)));
          z.r.add(reponse(q));
          m.set(t, z);
        }
        // trop rarement conforme (nombres négatifs en 6e…) : forme écartée
        if ([...m.values()].reduce((t, z) => t + z.n, 0) < 8) return;
        [...m]
          .sort((a, b) => b[1].n - a[1].n)
          .slice(0, 4)
          .forEach(([tpl, z], r) => {
            if (tpl && (vus.has(tpl) || (r > 0 && (z.v.size < 3 || z.n < 3)))) return;
            vus.add(tpl);
            L.push({ ref: ecrireForme(id, f), tpl, g: z.g, cap: f.no || z.r.size < 3 ? 1 : Math.min(2, z.v.size), d: f.i !== undefined && f.id === id && F[id] ? Math.abs(NIV[id][f.i] - lv) : 0, n: r, o, cours: !!f.no });
          });
      });
      L.sort((a, b) => +a.cours - +b.cours || a.d - b.d || a.n - b.n || a.o - b.o);
      const refs = new Set<string>();
      return L.filter((x) => (x.cours ? !refs.has(x.ref) && refs.add(x.ref) : true)).map((x) => [x.ref, x.tpl, x.cap, x.g] as [string, number, number, number]);
    })
  );
}
void modele;
fs.writeFileSync('src/content/notions/plans.json', '{\n' + Object.entries(P).map(([k, v]) => `"${k}":${JSON.stringify(v)}`).join(',\n') + '\n}\n');
console.log(Object.keys(P).length, 'notions');
const maigres = Object.entries(P).map(([k, v]) => [k, v.map((l) => l.filter((x) => x[0][0] !== 'n').length + '/' + l.reduce((s, x) => s + x[2], 0))] as const).filter(([, v]) => v.some((x) => +x.split('/')[0] < 6));
console.log(maigres.map(([k, v]) => k + ' ' + v.join(' ')).join('\n'));
