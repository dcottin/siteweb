/**
 * Inscription des déclinaisons : petits exercices de filière dans les séries, séances d'approfondissement
 * et problèmes métiers. Le tronc commun (filière « commun ») a lui aussi ses situations générales.
 */
import { avecSchema, schemaProba } from './schemas-probas';
import { schemaDe } from './schemas';
import { FILIERES, type FiliereId } from '../../data/filieres';
import { MINI_FILIERE } from '../../engine/series';
import { ACTIVITES, COURS, EXEMPLES, EXEMPLES_COURS, SEQ, EX, SEQX } from '../../engine/registre';
import { SIT } from '../../engine/blocks';
import { METIERS } from './metiers';
import { SECONDE } from './activites-seconde';
import { SECONDE_NEUF } from './activites-seconde-neuf';
import { ORIGINE } from '../notions/ecrire';
import { PREMIERE } from './activites-premiere';
import { TERMINALE } from './activites-terminale';
import { SEQUENCES } from './activites-sequences';
import { COURS_SEQUENCES } from './cours-sequences';
import { EXEMPLES_NOTIONS } from './exemples-notions';
import type { Activite } from './figures';
import { SEANCES, type SeanceFiliere } from './seances';
import { CONTEXTES } from './contextes';
import { THEMES, declinerChapitre, soigner, soin } from './chapitres';
import { EXOS_TABLEUR } from '../../tableur/exercices';
import { miniDe, problemeFiliere, seanceFiliere } from './declinaisons';

type Niv = '2de' | '1re' | 'Tle';
const IDS: Record<Niv, string> = { '2de': 'probas-2de', '1re': 'probas-1re', Tle: 'probas-tle' };
const CLES: Record<Niv, string> = { '2de': 'seconde:7', '1re': 'premiere:3', Tle: 'terminale:3' };

export { SEANCES } from './seances';

const NOTIONS: Record<string, Activite> = { ...SECONDE, ...SECONDE_NEUF, ...PREMIERE, ...TERMINALE };
/** clé de la notion, ou de la notion d'origine quand elle a été déclinée pour une classe */
const cleDans = (R: Record<string, unknown>, id: string): string | undefined => (R[id] ? id : R[ORIGINE[id]] ? ORIGINE[id] : undefined);

/** Situations d'activité propres à chaque filière, au lycée : une par section. */
function chargerActivites(f: FiliereId): void {
  const A: (typeof ACTIVITES)[string] = {};
  const poser = (cle: string, image: string, g: Activite, cite: boolean) => {
    const b = () => {
      const z = g(METIERS[f], f);
      const schema = schemaDe(image, f, METIERS[f], z.s, z.f);
      return [SIT(soin(z.s), { t: soin(z.t), f: () => schema + (z.f || '') }), ...z.q.map((b) => ({ ...b, q: soigner(b.q), a: b.a.map(soin) }))];
    };
    A[cle] = { b, cite };
  };
  const R: Record<string, string> = {};
  for (const [cle, seq] of Object.entries(SEQ))
    if (/^(seconde|premiere|terminale):/.test(cle)) seq.parties.forEach((p) => p.ids.forEach((n, s) => { const id = cleDans(NOTIONS, n); if (id && !SEQUENCES[`${p.x}:0`]) poser(`${p.x}:${s}`, id, NOTIONS[id], false); }));
  for (const [cle, g] of Object.entries(SEQUENCES)) poser(cle, cle, g, true);
  for (const [cle, seq] of Object.entries(SEQ))
    if (/^(seconde|premiere|terminale):/.test(cle)) seq.parties.forEach((p) => p.ids.forEach((n, s) => { const id = cleDans(EXEMPLES_NOTIONS, n); return id && !SEQUENCES[`${p.x}:0`] && (R[`${p.x}:${s}`] = EXEMPLES_NOTIONS[id](f).map(soin).join('<br>')); }));
  ACTIVITES[f] = A;
  EXEMPLES_COURS[f] = R;
  COURS[f] = Object.fromEntries(
    Object.entries(COURS_SEQUENCES).map(([cle, g]) => [cle, () => {
      const z = SEQUENCES[cle](METIERS[f], f);
      return { s: soin(z.s), f: z.f, e: Object.fromEntries(Object.entries(g(METIERS[f], f)).map(([t, e]) => [t, { ...e, lg: e.lg && soin(e.lg), t2: e.t2 && soin(e.t2), s: e.s && soin(e.s) }])) };
    }])
  );
}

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
          1: [[Math.min(0, nbAcquis - 1), () => avecSchema(m(c, k, 1), c, niv, k, 1)]],
          2: [[Math.min(1, nbAcquis - 1), () => avecSchema(m(c, k, 2), c, niv, k, 2)]],
          3: [[Math.min(2, nbAcquis - 1), () => avecSchema(m(c, k, 3), c, niv, k, 3)]]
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
          return { intro: z.intro, fig: schemaProba(c, niv, niv === 'Tle' ? 1 : niv === '2de' ? 0 : 1, 1, z.intro), parts: z.parts.map((b) => ({ ...b.q, hint: b.a.join(' ') })) };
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
      Object.assign((EXEMPLES[f.id] ||= {}), z.exemples);
    }
    MINI_FILIERE[f.id] = par;
    SEANCES[f.id] = seances;
    if (f.id !== 'commun') chargerActivites(f.id);
  }
}
