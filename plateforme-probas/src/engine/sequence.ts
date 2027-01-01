/** Règles de progression d'une séquence (prérequis, activités, cours, exercices). */
import { avecGraine, shuffle } from './random';
import { estActivite, ordonne, numerote, estAnimation, estCours, estExemple, estQuestion, estRepere, estSituation, estTitre, type Bloc, type BlocCours, type BlocQuestion, type BlocSituation } from './blocks';
import { cleQuestion } from './questions';
import { ACTIVITES, AUTRES, TRANSITIONS, BUTS, COURS, EXEMPLES, EXEMPLES_COURS, SITU, type CoursFiliere, type SequenceDef } from './registre';

/** Note sur 20 strictement supérieure au seuil (15) pour ouvrir la séquence. */
export const prerequisAcquis = (note: number, seq: SequenceDef): boolean => note > seq.seuil;

export interface QuestionControle {
  t: number;
  k: number;
  bloc: BlocQuestion;
}

/** Contrôle des prérequis : deux questions par rappel, de formes différentes, 2 points chacune. */
export function genererControle(seq: SequenceDef, graine: string, dernieres: string[] = []): QuestionControle[] {
  return avecGraine(graine, () => {
    const vus = new Set<string>();
    return seq.controle.flatMap((G_, t) => {
      const nn = G_.map((_, k) => k);
      const neuf = shuffle(nn.filter((k) => !dernieres.includes(`${t}-${k}`)));
      const vieux = shuffle(nn.filter((k) => dernieres.includes(`${t}-${k}`)));
      return [...neuf, ...vieux].slice(0, 2).map((k) => {
        let b = G_[k]();
        for (let n = 0; vus.has(cleQuestion(b.q)) && n < 30; n++) b = G_[k]();
        vus.add(cleQuestion(b.q));
        return { t, k, bloc: b };
      });
    });
  });
}

/** Points d'une réponse au contrôle : 2 si juste, sinon une part proportionnelle aux cases justes (au demi-point). */
export const pointsControle = (part: number, ok: boolean): number => (ok ? 2 : Math.round(part * 2 * 2) / 2);

/**
 * Remplace la découverte de chaque section par celle de la filière. Les définitions ne changent pas ;
 * les exemples, figures et animations du cours qui citent la situation commune laissent la place à ceux de la filière.
 */
const titre = (t: string) => t.replace(/’/g, "'");
function exempleFiliere(b: BlocCours, c?: CoursFiliere): BlocCours {
  const e = c?.e[titre(b.t)], f = e?.f;
  return { ...b, lg: e?.lg, t2: e?.t2, fx: undefined, enonce: undefined, f: f === 'commune' ? b.f : f ? () => f : undefined, situ: e && c ? { s: e.s ?? c.s, f: e.s || (f && f !== 'commune') ? undefined : c.f } : undefined };
}
function decliner(B: Bloc[], serie: string, filiere: string): Bloc[] {
  const A = ACTIVITES[filiere];
  if (!A) return B;
  const sections: Bloc[][] = [];
  B.forEach((b) => {
    if (estTitre(b) || !sections.length) sections.push([]);
    sections[sections.length - 1].push(b);
  });
  let s = -1;
  return sections.flatMap((S) => {
    if (estTitre(S[0])) s++;
    const f = A[`${serie}:${s}`], i = S.findIndex((b) => estRepere(b) && b.r === 'cours');
    if (!f || i < 0) return S;
    const c0 = S.findIndex((b) => estSituation(b) && b.classique), c1 = S.findIndex((b, j) => j > c0 && estSituation(b) && !b.classique);
    const classique = c0 < 0 ? [] : S.slice(c0, c1 < 0 ? i : c1);
    const cours = COURS[filiere]?.[`${serie}:${s}`]?.();
    const redige = EXEMPLES_COURS[filiere]?.[`${serie}:${s}`];
    let exemple = false;
    // une animation vue pendant la découverte commune est reprise juste avant le cours
    const films = f.cite ? S.slice(c1 < 0 ? 0 : c1, i).filter((b) => estAnimation(b) && AUTRES[b.an]) : [];
    const suite = [S[i], ...films, ...S.slice(i + 1)].filter((b) => {
      if (estExemple(b)) exemple = true;
      return !(f.cite && ((estAnimation(b) && !AUTRES[b.an]) || (estQuestion(b) && b.ap && !exemple)));
    });
    return [...S.slice(0, estTitre(S[0]) ? 1 : 0), ...classique, ...f.b(), ...suite.map((b) => (estActivite(b) ? (f.cite ? { ...b, l: TRANSITIONS[`${serie}:${s}:${titre(b.act)}`] ?? b.l } : b) : estAnimation(b) ? (f.cite ? { ...b, autre: AUTRES[b.an] } : b) : !estCours(b) ? b : f.cite ? exempleFiliere(b, cours) : redige && b.d === 'meth' ? { ...b, t2: redige, enonce: true, fx: undefined } : b))];
  });
}

/** Annonce ce que l'on cherche sous le titre de chaque section, et ce qui a été trouvé avant le cours. */
function guider(B: Bloc[], p: SequenceDef['parties'][number]): Bloc[] {
  let s = -1,
    sit: BlocSituation | undefined;
  return B.map((b) => {
    if (estTitre(b)) (s++, (sit = undefined));
    if (estSituation(b) && b.pb) sit = b;
    const z = BUTS[`${p.x}:${s}`] || (/^s[sq]/.test(p.x) ? undefined : BUTS[p.ids[s]]);
    if (!z) return b;
    return estTitre(b) ? { ...b, but: z[0] } : estRepere(b) && b.r === 'cours' ? { ...b, bilan: z[1], pb: sit?.pb, rep: sit?.rep } : b;
  });
}

/** Blocs d'une activité (rangés, numérotés), reproductibles par graine, avec les situations de la filière. */
export const blocsActivite = (seq: SequenceDef, k: number, graine: string, filiere = 'commun'): Bloc[] =>
  avecGraine(graine, () => numerote(guider(decliner(ordonne(seq.parties[k].b()), seq.parties[k].x, filiere), seq.parties[k]), seq.parties[k].e0));

/** Blocs d'un rappel guidé. */
export const blocsRappel = (seq: SequenceDef, k: number, graine: string): Bloc[] => avecGraine(graine, () => seq.rappels[k].b());

export interface SectionCours {
  h: string;
  encadres: BlocCours[];
}

/** Le cours d'une partie : une notion (un encadré) par écran, regroupées par section. */
export function coursPartie(seq: SequenceDef, k: number, filiere = 'commun', graine = 'cours'): SectionCours[] {
  const B = blocsActivite(seq, k, graine, filiere);
  const S: SectionCours[] = [];
  B.forEach((b) => {
    if (estTitre(b)) S.push({ h: b.h, encadres: [] });
    else if (estCours(b) && b.d !== 'rap') {
      if (!S.length) S.push({ h: seq.parties[k].t, encadres: [] });
      S[S.length - 1].encadres.push(b);
    }
  });
  return S.filter((s) => s.encadres.length);
}

/** Situation à rappeler quand un encadré est lu sans l'activité : celle de la filière, sinon celle du tronc commun. */
export function situationEncadre(cle: string, k: number, section: number, b: BlocCours): { s: string; f?: string } | undefined {
  if (b.situ) return b.situ;
  const z = SITU[cle]?.[k], s = Array.isArray(z) ? z[section] : z;
  return s && (b.lg || b.t2 || b.f) ? { s } : undefined;
}

/** Exemple du métier à la fin du cours d'une partie : une situation et trois questions, toujours avec les mêmes nombres. */
export const exempleCours = (seq: SequenceDef, k: number, filiere = 'commun'): Bloc[] => {
  const f = EXEMPLES[filiere]?.[seq.parties[k].x];
  return f ? avecGraine(`exemple:${seq.parties[k].x}:${filiere}`, () => numerote(f(), 1)) : [];
};

/** Les exercices de la partie k s'ouvrent après l'activité k OU le cours k. */
export const exercicesOuverts = (activiteFinie: boolean, coursVu: boolean): boolean => activiteFinie || coursVu;

export interface QuestionBilan {
  partie: number;
  serie: string;
  i: number;
  ac: number;
  lv: number;
  question: import('./questions').Question;
}

/** Bilan de 15 questions : 5 par partie (2 de niveau 1, 2 de niveau 2, 1 de niveau 3), dans l'ordre du cours, sans doublon. */
export function genererBilan(seq: SequenceDef, graine: string, F_: Record<string, (() => import('./questions').Question)[]>, NIV_: Record<string, number[]>, ai_: (x: string) => number[] | undefined): QuestionBilan[] {
  return avecGraine(graine, () => {
    const vus = new Set<string>();
    return seq.parties.flatMap((p, partie) => {
      const pris = new Set<number>();
      const niv = NIV_[p.x] || [];
      const ai = ai_(p.x);
      const choisir = (lv: number, n: number) =>
        shuffle(niv.map((v, i) => (v === lv && (!ai || ai[i] >= 0) ? i : -1)).filter((i) => i >= 0))
          .slice(0, n)
          .sort((a, b) => a - b);
      const plan = ([[1, 2], [2, 2], [3, 1]] as const).flatMap(([lv, n]) => choisir(lv, n).map((i) => (pris.add(i), { lv: lv as number, i })));
      // un niveau sans assez de formes est complété par les autres niveaux : toujours 5 questions par partie
      for (const i of shuffle(niv.map((_, k) => k))) if (plan.length < 5 && !pris.has(i) && (!ai || ai[i] >= 0)) (pris.add(i), plan.push({ lv: niv[i], i }));
      return plan.sort((a, b) => a.lv - b.lv || a.i - b.i).map(({ lv, i }) => {
          let q = F_[p.x][i]();
          for (let e = 0; vus.has(cleQuestion(q)) && e < 20; e++) q = F_[p.x][i]();
          // question sans variante déjà posée dans une autre partie : une forme voisine la remplace
          for (let e = 0; vus.has(cleQuestion(q)) && e < 60; e++) {
            const j = (i + 1 + e) % niv.length;
            if (!pris.has(j) && (!ai || ai[j] >= 0)) q = F_[p.x][j]();
          }
          vus.add(cleQuestion(q));
          return { partie, serie: p.x, i, ac: ai ? ai[i] : 0, lv, question: q };
        });
    });
  });
}
