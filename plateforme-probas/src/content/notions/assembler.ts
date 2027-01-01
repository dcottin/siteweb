/**
 * Compose la séquence complète d'un chapitre à partir de ses notions (parcours.ts) :
 * rappels guidés, contrôle des prérequis, trois parties (activité puis cours), séries sur trois niveaux, problèmes.
 * Chaque notion du fonds apporte : une situation à manipuler, des étapes de recherche, un cours, un schéma,
 * une animation, un exemple guidé, des formes de questions et un petit exercice par niveau.
 */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { ACT, AP, C as COURS, CF, COURSES, EX as EXV, FI, NO, SC, LX, LXCH } from '../maths/index';
import { joli } from '../maths/film';
import { pbOf } from '../maths/problemes';
import { AN, C, D, EXO, H, N, SIT, X, type Bloc, type BlocQuestion } from '../../engine/blocks';
import { BUTS, EX, F, FILMS, NIV, SEQ, SEQX, type MiniGen, type Probleme } from '../../engine/registre';
import { nf, rnd } from '../../engine/format';
import { avecGraine } from '../../engine/random';
import { vignette } from '../../engine/scenes';
import type { Manip } from '../../engine/questions';
import { LEXIQUE } from '../../data/lexique';
import { acceptable, adapter, propre, tirer } from './formes';
import { TITRES } from './nouvelles';
import { TEXTES_BUTS } from './buts';
import { RICHES } from './manipulations';
import { PETITS } from './petits';
import { retoucher, retoucheDe } from './retouches';
import { REDACTIONS, type Redaction } from './cours-rigoureux';
import { cz } from '../maths/texte';
import { BREVET, CLASSES, PARCOURS, type Classe, type PlanChapitre } from './parcours';
import PLANS_ from './plans.json';

const PLANS = PLANS_ as unknown as Record<string, [string, number, number][][]>;

/* ---------- titres ---------- */
const titres = new Map<string, string>();
export function titreNotion(id: string, classe?: string): string {
  const cle = `${classe}:${id}`;
  const vu = titres.get(cle);
  if (vu) return vu;
  const dans = (c: string): string | undefined => COURSES[c]?.units.flatMap((u: any) => u.s).find((s: any) => s[0] === id)?.[1];
  const t = (classe && dans(classe)) || TITRES[id] || Object.keys(COURSES).map(dans).find(Boolean) || id;
  titres.set(cle, t);
  return t;
}

/* ---------- blocs d'activité ---------- */
const dessin = (h: number, g: string, t = 'Schéma'): string => `<svg viewBox="0 0 340 ${h}" class="fig" style="max-width:420px" role="img" aria-label="${t}">${g}</svg>`;
const jo = (s: string): string => propre(joli(String(s)));
/** [[x]] : élément du calcul, coloré */
const allume = (l: string): string => {
  let n = 0;
  return l.replace(/\[\[(.+?)\]\](?!\])/g, (_m, t: string) => `<span class="tk c${[1, 2, 4][n++ % 3]}">${t}</span>`);
};
const nomCurseur = (s: string): string => s.replace(/ de ([xnq])$/, ' de _$1').replace(/ x$/, ' _x');

const manipDe = (M: any): Manip => ({
  h: M.h,
  s: M.s.map((c: any) => ({ nom: nomCurseur(c[0]), min: c[1], max: c[2], pas: c[3], depart: c[4], unite: c[5] })),
  d: M.d,
  b: M.b && ((...v: number[]) => jo(M.b(...v)))
});
/** figure du fonds remplacée par des objets à manipuler, quand elle existe (mêmes réglages, même réponse) */
const enrichir = (m: Manip, id?: string): Manip => (id && RICHES[id] ? RICHES[id](m) : m);
/** première position de la figure qui convient */
function cherche(M: any): number[] {
  const v = (c: any): number[] => Array.from({ length: Math.round((c[2] - c[1]) / c[3]) + 1 }, (_, k) => rnd(c[1] + k * c[3], 4));
  for (const x of v(M.s[0])) for (const y of M.s[1] ? v(M.s[1]) : [0]) if (M.ok(x, y)) return M.s[1] ? [x, y] : [x];
  return M.s.map((c: any) => c[4]);
}
export const manipuler = (M: any, id?: string): BlocQuestion => ({
  q: { q: jo(M.c), kind: 'manip', m: enrichir(manipDe(M), id), ok: M.ok, a: cherche(M), non: jo(M.non), expl: jo(M.oui) },
  a: []
});

interface Etape { l: string; q: string; a: any; h: string }
const texte = (v: any): string => (typeof v === 'number' ? nf(v) : String(v));

/** Étapes guidées → questions. Un choix entre deux réponses seulement est joint à l'étape voisine (jamais une chance sur deux). */
function etapes(E: Etape[]): BlocQuestion[] {
  const L = E.map((e) => {
    const l = propre(allume(e.l)),
      choix = Array.isArray(e.a);
    return { l: l.includes('§') ? l : `${l} : §`, sansCase: !l.includes('§'), q: propre(e.q), h: propre(e.h), choix, a: choix ? e.a.map((z: any) => propre(texte(z))) : e.a };
  });
  const rendu = (e: (typeof L)[number]) => e.l.replace('§', `<b class="rep">${e.choix ? e.a[0] : nf(e.a)}</b>`);
  const seule = (l: string): boolean => l.replace(/<[^>]+>/g, '').replace(/[§\s.:]/g, '').length < 2;
  const groupes: (typeof L)[] = [];
  for (const e of L) {
    const faible = e.choix && e.a.length < 3;
    const prec = groupes[groupes.length - 1];
    if (prec && prec.length < 3 && (faible || (prec.length === 1 && prec[0].choix && prec[0].a.length < 3))) prec.push(e);
    else groupes.push([e]);
  }
  return groupes.map((g) => {
    if (g.length === 1) {
      const e = g[0];
      if (e.choix && e.a.length >= 3) return C(e.q, e.a[0], e.a.slice(1), rendu(e), e.h, seule(e.l) ? {} : { phrase: (/^[a-zà-ü]/.test(e.l) ? e.l[0].toUpperCase() + e.l.slice(1) : e.l).replace('§', '<b class="rep">…</b>') });
      if (e.choix) return X(e.q, (f) => [e.l.replace('§', f.s(e.a[0], e.a))], rendu(e), e.h);
      if (e.sansCase) return N(e.q, e.a, rendu(e), e.h);
      return X(e.q, (f) => [e.l.replace('§', f(e.a))], rendu(e), e.h);
    }
    return X(
      'Répondre aux questions dans l\u2019ordre.',
      (f) => g.flatMap((e) => [`<span class="sous-q">${e.q}</span>`, e.l.replace('§', e.choix ? f.s(e.a[0], e.a) : f(e.a))]),
      g.map(rendu).join('<br>'),
      g.map((e) => e.h)
    );
  });
}

/**
 * Relevé de mesures sur la figure, suivi d'une comparaison. Il n'existe que si chaque valeur attendue se lit vraiment
 * sur la figure réglée : sinon l'élève chercherait un nombre qui n'y est pas.
 */
export function releve(id: string): BlocQuestion[] {
  const [l1, l2, col, f, qu, rep] = AP[id].o;
  const m = enrichir(manipDe(ACT[id].m), id);
  const V: [number, number][] = col.map((e: any) => (Array.isArray(e) ? e[0] : e)).map((x: number) => [x, rnd(f(x), 4)]);
  const lisible = (x: number, y: number): boolean => {
    const c = m.s[0];
    if (m.s.length > 1 || x < c.min || x > c.max || Math.abs((x - c.min) / c.pas - Math.round((x - c.min) / c.pas)) > 1e-6) return false;
    const t = (m.d(x, 0) + ' ' + (m.b ? m.b(x, 0) : '')).replace(/<[^>]+>/g, ' ').replace(/[\s\u00a0\u202f]+/g, ' ');
    const n = nf(y).replace(/[\s\u00a0\u202f]+/g, ' ').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp(`(^|[^\\d,])${n}(?![\\d]|,\\d)`).test(t);
  };
  if (retoucheDe(id)?.tab === false || !V.every(([x, y]) => lisible(x, y))) return [];
  const t = X(
    'Régler la figure sur chaque valeur de la première ligne, puis compléter le tableau.',
    (c) => [`<div class="tw"><table class="qt"><tr><th>${jo(l1)}</th>${V.map((v) => `<td>${nf(v[0])}</td>`).join('')}</tr><tr><th>${jo(l2)}</th>${V.map((v, k) => `<td>${k ? c(v[1]) : nf(v[1])}</td>`).join('')}</tr></table></div>`],
    V.map((v) => `${nf(v[0])} → ${nf(v[1])}`).join(' ; '),
    'La première colonne est un exemple. Placer le curseur sur la valeur suivante, puis lire la figure.',
    { manip: m }
  );
  return [t, ...(qu && new Set(rep).size >= 3 ? [C(jo(qu), jo(rep[0]), rep.slice(1).map(jo), jo(rep[0]) + '.', 'Comparer les colonnes du tableau deux à deux.')] : [])];
}

/** Section d'une notion dans une activité ; `part` = nombre de notions de la partie (plus il y en a, plus chacune est courte). */
function section(id: string, classe: string, n: number, part: number): Bloc[] {
  const A = ACT[id],
    c = COURS[id],
    R = retoucheDe(id),
    redac = REDACTIONS[id] as Redaction | undefined,
    t = titreNotion(id, classe);
  const image = (): string => (typeof R?.im === 'string' ? vignette(R.im) : R?.im ? R.im() : A.im ? dessin(A.ih || A.m.h, A.im(), A.t) : '');
  const B: Bloc[] = [H(`${n}. ${t}`), ...(R?.classique ? R.classique() : []), SIT(jo(A.s), { t: jo(A.t), f: image, pb: jo(A.q), rep: jo(A.av[0]) })];
  B.push(manipuler(A.m, id), ...etapes(A.e.map((e: any) => ({ ...e, l: jo(e.l), q: jo(e.q), h: jo(e.h), a: Array.isArray(e.a) ? e.a.map(jo) : e.a }))));
  if (part === 1) B.push(...releve(id));
  if (FI[id]) B.push(AN(`film:${id}`));
  const sc = SC[id] && SC[id]();
  B.push(
    D('def', redac?.td ?? t, c.d.map(propre), sc ? { f: () => dessin(sc[0], sc[1], 'Schéma du cours'), lg: CF[id] && propre(CF[id]) } : {}),
    D('prop', redac ? propre(cz(redac.t[0])) : t, c.r.map(propre), redac?.fr ? { f: redac.fr } : {}),
    D('meth', redac ? propre(cz(redac.t[1])) : t, c.m.map(propre), { t2: c.ex.map(propre).join('<br>'), enonce: true, ...(redac?.fx ? { fx: redac.fx } : {}) }),
    ...exemple(id, t)
  );
  if (part < 3) {
    const [q, a, h] = AP[id].t;
    B.push({ ...N(jo(q), a, jo(h), jo(h), R?.apf ? { fig: R.apf() } : {}), ap: 2 });
  }
  return B;
}
function exemple(id: string, t: string): Bloc[] {
  const [e, E] = NO[id].p();
  return [EXO(t, propre(e)), ...etapes(E)];
}

/* ---------- séries d'exercices ---------- */
type Entree = { id: string; lv: number; ref: string; tpl: number; ac: number };

const LONGUEUR = { lycee: 22, college: 24 };

/** Formes retenues pour un niveau : chaque notion à son tour, puis les mêmes formes avec d'autres valeurs. */
function composer(ids: string[], lv: number, combien: number): Entree[] {
  const choisies: Entree[] = [];
  const pris = new Map<string, number>();
  const tour = (niveau: number, copie: number) => {
    const files = ids.map((id) => (PLANS[id]?.[niveau - 1] || []).filter((p) => p[2] > copie));
    for (let k = 0; choisies.length < combien && files.some((f) => f.length > k); k++)
      files.forEach((f, ac) => {
        const p = f[k];
        if (!p || choisies.length >= combien) return;
        const cle = `${ids[ac]}|${p[0]}|${p[1]}`;
        if ((pris.get(cle) || 0) > copie) return;
        pris.set(cle, (pris.get(cle) || 0) + 1);
        choisies.push({ id: ids[ac], lv: niveau, ref: p[0], tpl: p[1], ac });
      });
  };
  tour(lv, 0);
  tour(lv, 1);
  for (const v of [lv - 1, lv + 1]) if (v >= 1 && v <= 3 && choisies.length < combien) tour(v, 0);
  tour(lv, 2);
  for (const v of [lv - 1, lv + 1]) if (v >= 1 && v <= 3 && choisies.length < combien) tour(v, 1);
  return choisies;
}

function inscrireSerie(serie: string, titre: string, ids: string[], classe: string): void {
  const sansNegatif = classe === 'sixieme';
  const ac = ids.map((id) => titreNotion(id, classe));
  const mi: Record<string, MiniGen[]> = {};
  const L: (Entree & { niv: number })[] = [];
  for (const lv of [1, 2, 3]) {
    const avec = ids.filter((id) => PETITS[id]?.[lv]);
    const choisis = avec.length > 2 ? [avec[(lv - 1) % avec.length], avec[lv % avec.length]] : avec;
    mi[lv] = choisis.map((id) => [ids.indexOf(id), () => neutre(PETITS[id][lv][0][1], sansNegatif)] as MiniGen);
    const petites = choisis.reduce((s, id) => s + avecGraine(1, () => PETITS[id][lv][0][1]().q.length), 0);
    const vise = CLASSES.find((c) => c.c === classe)?.cycle === 'lycee' ? LONGUEUR.lycee : LONGUEUR.college;
    composer(ids, lv, vise - petites).forEach((e) => L.push({ ...e, niv: lv }));
  }
  SEQX[serie] = { t: titre, ac, ai: L.map((e) => e.ac), mi };
  F[serie] = L.map((e) => () => tirer(e.id, e.lv, e.ref, e.tpl, sansNegatif));
  NIV[serie] = L.map((e) => e.niv);
}
/** petit exercice remis aux normes (divisions en fraction, pas de négatif en 6e) */
function neutre(g: MiniGen[1], sansNegatif: boolean): ReturnType<MiniGen[1]> {
  for (let n = 0; ; n++) {
    const e = g();
    if (!sansNegatif || n > 60 || e.q.every((b) => acceptable(b.q, true))) return { i: propre(e.i), f: e.f, q: e.q.map((b) => ({ ...b, a: b.a.map(propre), q: adapter(b.q) })) };
  }
}

/* ---------- rappels et contrôle ---------- */
const rappel = (id: string, classe: string) => ({
  t: titreNotion(id, classe),
  b: (): Bloc[] => [D('rap', titreNotion(id, classe), COURS[id].r.slice(0, 3).map(propre)), ...exemple(id, titreNotion(id, classe))]
});
const controle = (id: string, classe: string): (() => BlocQuestion)[] => {
  const vus = new Set<string>();
  const formes = [0, 1]
    .flatMap((n) => (PLANS[id][n] || []).filter((p) => !/^n|\/n/.test(p[0])).map((p) => ({ p, lv: n + 1 })))
    .filter(({ p }) => !vus.has(p[0]) && vus.add(p[0]))
    .slice(0, 5);
  return formes.map(({ p, lv }) => () => {
    const q = tirer(id, lv, p[0], p[1], classe === 'sixieme');
    return { q, a: q.hint ? [q.hint] : [] };
  });
};

/* ---------- problèmes ---------- */
function probleme(x: string, sansNegatif: boolean): string {
  const id = sansNegatif ? `${x}_6` : x;
  if (!EX[id]) {
    const o = EXV[x];
    EX[id] = {
      t: o.t,
      ic: o.ic,
      courses: o.courses,
      dif: o.dif,
      make: () => {
        for (let n = 0; ; n++) {
          const p = o.make();
          const parts = p.parts.filter((q: any) => acceptable(q, sansNegatif));
          if (parts.length >= Math.min(3, p.parts.length) && (parts.length === p.parts.length || n > 20)) return { intro: propre(p.intro), parts: parts.map(adapter) };
          if (n > 60) return { intro: propre(p.intro), parts: p.parts.map(adapter) };
        }
      }
    } satisfies Probleme;
  }
  return id;
}

/* ---------- vocabulaire ---------- */
const sansAccent = (w: string) => w.normalize('NFD').replace(/[^a-zA-Z]/g, '').toUpperCase();
function vocabulaire(cle: string, themes: string[]): void {
  const m = new Map<string, { m: string; d: string }>();
  for (const t of themes)
    LX[t].split('\n').forEach((l: string) => {
      const [w, d] = l.split('|');
      if (w && d && !m.has(sansAccent(w))) m.set(sansAccent(w), { m: w, d });
    });
  LEXIQUE[cle] = [...m.values()];
}

/* ---------- assemblage ---------- */
export const cleLexique = (classe: string, k: number): string => `${classe}-${k}`;
export const idSerie = (classe: string, k: number, p: number): string => `${CLASSES.find((c) => c.c === classe)!.id}-k${k}-p${p + 1}`.toLowerCase();

function assembler(classe: Classe, ch: PlanChapitre): void {
  const cle = `${classe}:${ch.k}`;
  const pb: Record<string, string> = {};
  ch.parties.forEach((p) =>
    p.ids.forEach((id) => {
      pb[id] = pbOf(id, classe)
        .map((x: string) => probleme(x, classe === 'sixieme'))
        .join(' ');
    })
  );
  let e0 = 0;
  SEQ[cle] = {
    seuil: 15,
    rappels: ch.pre.map((id) => rappel(id, classe)),
    controle: ch.pre.map((id) => controle(id, classe)),
    pb,
    parties: ch.parties.map((p, k) => {
      const x = idSerie(classe, ch.k, k);
      inscrireSerie(x, p.t, p.ids, classe);
      const debut = e0;
      e0 += p.ids.length;
      return { t: p.t, ic: ch.ic, ids: p.ids, x, e0: debut, b: () => p.ids.flatMap((id, n) => section(id, classe, n + 1, p.ids.length)) };
    })
  };
}

/** Entraînements de l'onglet « Automatismes du brevet » : une série par automatisme, regroupées par thème. */
export const serieBrevet = (id: string): string => `brevet-${id}`;
function assemblerBrevet(): void {
  BREVET.forEach((th, k) => {
    SEQ[`brevet:${k}`] = {
      seuil: 15,
      rappels: [],
      controle: [],
      pb: {},
      parties: th.ids.map((id) => {
        inscrireSerie(serieBrevet(id), titreNotion(id, 'brevet'), [id], 'troisieme');
        return { t: titreNotion(id, 'brevet'), ic: th.ic, ids: [id], x: serieBrevet(id), e0: 0, b: () => section(id, 'brevet', 1, 1) };
      })
    };
  });
}

export function chargerNotions(): void {
  retoucher();
  Object.assign(BUTS, TEXTES_BUTS);
  Object.keys(FI).filter((id) => FI[id]).forEach((id) => (FILMS[id] = { titre: titreNotion(id), film: () => { const F = FI[id](); return { ...F, s: F.s.map(([a, b, ...r]: [string, string]) => [a && jo(a), jo(b), ...r]) } as typeof F; } }));
  (Object.keys(PARCOURS) as Classe[]).forEach((classe) => {
    // un chapitre ajouté depuis (sa clé dépasse la liste d'origine) a ses propres mots et ne décale pas les autres
    let rang = 0;
    PARCOURS[classe].forEach((ch) => {
      const r = ch.k < (LXCH[classe]?.length || 0) ? rang++ : -1;
      const themes = (ch.lex || LXCH[classe]?.[r] || '').split(' ').filter(Boolean);
      if (themes.length && !(classe !== 'premiere' && ch.ecrit)) vocabulaire(cleLexique(classe, ch.k), themes);
      if (!ch.ecrit) assembler(classe, ch);
    });
  });
  assemblerBrevet();
  // problèmes des suites de première (séquence écrite)
  const s = SEQ['premiere:0'];
  if (s)
    s.parties.forEach((p) =>
      p.ids.forEach((id) => {
        s.pb[id] = pbOf(id, 'premiere')
          .filter((x: string) => x !== 'x_portail')
          .map((x: string) => probleme(x, false))
          .join(' ');
      })
    );
}
