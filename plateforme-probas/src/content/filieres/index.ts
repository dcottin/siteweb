/**
 * Inscription des déclinaisons : petits exercices de filière dans les séries, séances d'approfondissement
 * et problèmes métiers. Le tronc commun (filière « commun ») a lui aussi ses situations générales.
 */
import { FILIERES, type FiliereId } from '../../data/filieres';
import { MINI_FILIERE } from '../../engine/series';
import { SEQ, EX, SEQX } from '../../engine/registre';
import { SEANCES, type SeanceFiliere } from './seances';
import { CONTEXTES } from './contextes';
import { THEMES, declinerChapitre } from './chapitres';
import { EXOS_TABLEUR } from '../../tableur/exercices';
import { miniDe, problemeFiliere, seanceFiliere } from './declinaisons';

type Niv = '2de' | '1re' | 'Tle';
const IDS: Record<Niv, string> = { '2de': 'probas-2de', '1re': 'probas-1re', Tle: 'probas-tle' };
const CLES: Record<Niv, string> = { '2de': 'seconde:7', '1re': 'premiere:3', Tle: 'terminale:3' };

export { SEANCES } from './seances';

export function chargerDeclinaisons(): void {
  for (const f of FILIERES) {
    const c = CONTEXTES[f.id];
    const par: Record<string, Record<number, [number, () => ReturnType<ReturnType<typeof miniDe>>][]>> = {};
    const seances: Record<string, SeanceFiliere> = {};
    (Object.keys(CLES) as Niv[]).forEach((niv) => {
      const seq = SEQ[CLES[niv]];
      const m = miniDe(niv);
      seq.parties.forEach((p, k) => {
        const nbAcquis = (SEQX[p.x]?.ac || ['']).length;
        par[p.x] = {
          1: [[Math.min(0, nbAcquis - 1), () => m(c, k, 1)]],
          2: [[Math.min(1, nbAcquis - 1), () => m(c, k, 2)]],
          3: [[Math.min(2, nbAcquis - 1), () => m(c, k, 3)]]
        };
      });
      const theme = niv === '2de' ? c.theme.s2 : niv === '1re' ? c.theme.s1 : c.theme.st;
      const idPb = `pf_${IDS[niv]}_${f.id}`;
      EX[idPb] = {
        t: theme,
        ic: f.ic,
        courses: [niv],
        dif: 2,
        make: () => {
          const z = problemeFiliere(c, niv);
          return { intro: z.intro, parts: z.parts.map((b) => ({ ...b.q, hint: b.a.join(' ') })) };
        }
      };
      seances[IDS[niv]] = { titre: theme, blocs: () => seanceFiliere(c, niv, theme), probleme: idPb };
    });
    // exercices au tableur : trois difficultés à la suite, proposés avec les problèmes du chapitre
    for (const e of EXOS_TABLEUR)
      EX[`tab_${e.id}_${f.id}`] = {
        t: e.titre,
        ic: '📊',
        courses: [e.niveau],
        dif: 2,
        make: () => ({ intro: '', parts: [1, 2, 3].map((lv) => e.gen(lv, f.id)) })
      };
    for (const id of Object.keys(THEMES)) {
      const z = declinerChapitre(id, f.id, f.ic);
      Object.assign(par, z.series);
      seances[id] = z.seance;
    }
    MINI_FILIERE[f.id] = par;
    SEANCES[f.id] = seances;
  }
}
