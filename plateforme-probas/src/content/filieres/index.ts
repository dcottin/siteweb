/**
 * Inscription des déclinaisons : petits exercices de filière dans les séries, séances d'approfondissement
 * et problèmes métiers. Le tronc commun (filière « commun ») a lui aussi ses situations générales.
 */
import { FILIERES, type FiliereId } from '../../data/filieres';
import { MINI_FILIERE } from '../../engine/series';
import { SEQ, EX, SEQX } from '../../engine/registre';
import type { Bloc } from '../../engine/blocks';
import { CONTEXTES } from './contextes';
import { miniDe, problemeFiliere, seanceFiliere } from './declinaisons';

type Niv = '2de' | '1re' | 'Tle';
const CLES: Record<Niv, string> = { '2de': 'seconde:7', '1re': 'premiere:3', Tle: 'terminale:3' };

export interface SeanceFiliere {
  titre: string;
  blocs: () => Bloc[];
  probleme: string;
}
/** SEANCES[filière][niveau] */
export const SEANCES: Partial<Record<FiliereId, Record<Niv, SeanceFiliere>>> = {};

export function chargerDeclinaisons(): void {
  for (const f of FILIERES) {
    const c = CONTEXTES[f.id];
    const par: Record<string, Record<number, [number, () => ReturnType<ReturnType<typeof miniDe>>][]>> = {};
    const seances = {} as Record<Niv, SeanceFiliere>;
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
      const idPb = `pf_${niv}_${f.id}`;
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
      seances[niv] = { titre: theme, blocs: () => seanceFiliere(c, niv, theme), probleme: idPb };
    });
    MINI_FILIERE[f.id] = par;
    SEANCES[f.id] = seances;
  }
}
