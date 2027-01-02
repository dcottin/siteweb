/**
 * Déclinaisons par filière des chapitres de bac pro : pour chaque chapitre, une situation de métier par partie.
 * Chaque situation compte cinq questions de difficulté croissante ; un niveau en utilise trois.
 * Ajouter un chapitre = une ligne dans THEMES.
 */
import { EX, SEQ, SEQX, type MiniExo } from '../../engine/registre';
import { H, SIT, type Bloc } from '../../engine/blocks';
import type { Question } from '../../engine/questions';
import { infoSequence } from '../index';
import type { FiliereId } from '../../data/filieres';
import { METIERS } from './metiers';
import type { Situation, Theme } from './outils';
import { schemaExercice } from './schemas-exercices';
import * as S from './themes-seconde';
import * as S2 from './themes-seconde-neuf';
import * as P from './themes-premiere';
import * as T from './themes-terminale';

/** séquence → un titre de séance et une situation par partie */
export const THEMES: Record<string, { titre: string; p: [Theme, Theme, Theme] }> = {
  'seconde-k0': { titre: 'Gérer une commande et un stock', p: [S.panier, S.fractions, S.puissances] },
  'seconde-k1': { titre: 'Prévoir des quantités et suivre des prix', p: [S.proportion, S.coef, S.taux] },
  'seconde-k5': { titre: 'Acheter, vendre et placer', p: [S.tva, S.marge, S.intsimp] },
  'seconde-k6': { titre: 'Choisir un tarif et retrouver un prix', p: [S.equation, S2.intervalle, S.inequation] },
  'seconde-k2': { titre: 'Modéliser un prix et lire une courbe', p: [S.fonction, S.lecture, S2.solutions] },
  'seconde-k9': { titre: 'Comparer des prix et calculer une aire', p: [S.affineT, S2.deuxOffres, S2.carre2] },
  'seconde-k3': { titre: 'Analyser des relevés', p: [S.classes, S.moyenneT, S.quartiles] },
  'seconde-k4': { titre: 'Mesurer, contrôler et calculer un volume', p: [S.pythagoreT, S.thalesT, S.volumeT] },
  'seconde-k8': { titre: 'Automatiser un calcul', p: [S.pyvar, S.pysi, S.pyboucle] },
  'premiere-k0': { titre: 'Prévoir une progression régulière', p: [P.suiteT, P.arith, P.somme] },
  'premiere-k5': { titre: 'Étudier un bénéfice', p: [P.poly, P.racines, P.comparer] },
  'premiere-k1': { titre: 'Étudier une évolution et un coût', p: [P.tangente, P.derivee, P.extremum] },
  'premiere-k2': { titre: 'Suivre les prix et le résultat', p: [P.evolsucc, P.couts, S.intsimp] },
  'premiere-k6': { titre: 'Relier deux grandeurs et prévoir', p: [P.pointmoyen, P.ajust, P.tabajust] },
  'premiere-k4': { titre: 'Calculer un angle, une position, un déplacement', p: [P.trigoT, P.cercleT, P.vecteursT] },
  'premiere-k7': { titre: 'Étudier des récipients', p: [S.volumeT, P.sections, P.agrandir] },
  'premiere-k8': { titre: 'Programmer un calcul de prix', p: [S.pyboucle, P.pyfonc, P.pyliste] },
  'terminale-k0': { titre: 'Prévoir une évolution en pourcentage', p: [T.geoReco, T.geoTerme, T.geoSomme] },
  'terminale-k1': { titre: 'Modéliser une croissance ou une perte de valeur', p: [T.expoT, T.logT, T.expineq] },
  'terminale-k2': { titre: 'Chercher le meilleur résultat', p: [T.deriv3, T.varia3, T.extremum3] },
  'terminale-k4': { titre: 'Choisir un modèle et prévoir', p: [P.ajust, P.tabajust, T.modele] },
  'terminale-k5': { titre: 'Financer un projet', p: [T.interetsT, T.tauxequiv, T.emprunt] },
  'terminale-k6': { titre: 'Décrire un déplacement', p: [P.vecteursT, T.colin, T.espace] },
  'terminale-k7': { titre: 'Étudier une rotation', p: [P.cercleT, T.angles, T.eqtrig] },
  'terminale-k8': { titre: 'Programmer une prévision', p: [S.pyboucle, T.pyseuil, P.pyliste] }
};

/** élisions (« de interventions » → « d’interventions ») et parenthèses inutiles autour d'un nombre positif */
export const soin = (s: string): string =>
  s
    .split(/(<svg[^]*?<\/svg>|<pre[^]*?<\/pre>)/)
    .map((z, k) => (k % 2 ? z : z.replace(/(?<!\p{L})([dD])e (?=[aeiouéèêâîô][a-zà-ÿ]|heure)/gu, '$1’').replace(/([−+×]) \((\d[\d\u202f]*(?:,\d+)?)\)/g, '$1 $2')))
    .join('');
export function soigner(q: Question): Question {
  const r = { ...q, q: soin(q.q), expl: soin(q.expl) };
  if (r.kind === 'multi') r.body = soin(r.body);
  if (r.kind === 'qcm') {
    r.a = soin(r.a);
    r.choices = r.choices.map(soin);
  }
  return r;
}
/** tirage d'une situation pour une filière */
export function situation(t: Theme, f: FiliereId, lv: number): Situation {
  const z = t(METIERS[f], lv);
  return { i: soin(z.i), f: z.f ?? schemaExercice(t, z.i, f, METIERS[f]), q: z.q.map((b) => ({ ...b, q: soigner(b.q), a: b.a.map(soin) })) };
}

const mini = (t: Theme, f: FiliereId, lv: number): MiniExo => {
  const z = situation(t, f, lv);
  return { i: z.i, f: z.f, q: z.q.slice(lv - 1, lv + 2) };
};
const bloc = (t: Theme, f: FiliereId, titre: string, de: number, a: number): Bloc[] => {
  const z = situation(t, f, 2), fig = z.f;
  return [H(titre), SIT(z.i, fig ? { f: () => fig } : {}), ...z.q.slice(de, a)];
};

/** Déclinaison d'un chapitre pour une filière : petits exercices, séance et problème. */
export function declinerChapitre(id: string, f: FiliereId, ic: string) {
  const th = THEMES[id], info = infoSequence(id)!, seq = SEQ[info.cle];
  const series: Record<string, Record<number, [number, () => MiniExo][]>> = {};
  seq.parties.forEach((p, k) => {
    const n = (SEQX[p.x]?.ac || ['']).length;
    series[p.x] = Object.fromEntries([1, 2, 3].map((lv) => [lv, [[Math.min(lv - 1, n - 1), () => mini(th.p[k], f, lv)]]])) as Record<number, [number, () => MiniExo][]>;
  });
  const idPb = `pf_${id}_${f}`;
  // le problème reprend la situation de la partie la plus complète, avec ses cinq questions
  EX[idPb] = {
    t: th.titre,
    ic,
    courses: [info.niveau],
    dif: 2,
    make: () => {
      const z = situation(th.p[2], f, 3);
      return { intro: z.i, fig: z.f, parts: z.q.map((b) => ({ ...b.q, hint: b.a.join(' ') })) };
    }
  };
  return {
    exemples: Object.fromEntries(seq.parties.map((p, k) => [p.x, () => {
      const z = situation(th.p[k], f, 1);
      return [SIT(z.i, { t: 'Situation', ...(z.f ? { f: () => z.f! } : {}) }), ...z.q.slice(0, 3)];
    }])) as Record<string, () => Bloc[]>,
    series,
    seance: {
      titre: th.titre,
      probleme: idPb,
      blocs: () => seq.parties.flatMap((p, k) => bloc(th.p[k], f, `${k + 1}. ${p.t}`, 0, k < 2 ? 5 : 3))
    }
  };
}
