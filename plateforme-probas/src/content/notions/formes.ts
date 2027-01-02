/**
 * Formes de questions du fonds de notions : une « forme » est un exercice précis (toujours le même énoncé type),
 * dont seules les valeurs changent. Ce module tire une question d'une forme donnée et la met aux normes de la
 * plateforme : ni vrai/faux ni oui/non, signe de division remplacé, types de réponse connus du moteur.
 */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { nf } from '../../engine/format';
import { hashString } from '../../engine/random';
import type { Question } from '../../engine/questions';
import { build, modele } from '../maths/vary';
import { FR } from '../maths/content';

/** Référence compacte d'une forme : i<n> générateur, f<format>, p<n> complément, n<n> question de cours ; « notion/ » devant si elle vient d'une autre notion. */
export type RefForme = string;
export const ecrireForme = (id: string, f: any): RefForme =>
  (f.id !== id ? f.id + '/' : '') + (f.no ? `n${f.no}` : f.i !== undefined ? `i${f.i}${f.fmt ? '.' + f.fmt : ''}` : f.p !== undefined ? `p${f.p}` : `f${f.fmt}`);
export function lireForme(id: string, r: RefForme): any {
  const [a, b] = r.includes('/') ? r.split('/') : [id, r];
  const v = b.slice(1);
  if (b[0] === 'n') return { id: a, no: v };
  if (b[0] === 'p') return { id: a, p: +v };
  if (b[0] === 'f') return { id: a, fmt: v };
  const [i, fmt] = v.split('.');
  return fmt ? { id: a, i: +i, fmt } : { id: a, i: +i };
}

const nu = (h: string): string => String(h).replace(/<svg[^]*?<\/svg>/g, '').replace(/<[^>]+>/g, '');
const KINDS = new Set(['num', 'qcm', 'multi', 'match', 'place', 'frac', 'order', 'check']);
export const INTERDITS = /playlist|coffre|\bcartes? à jouer|jeu de (?:32|52) cartes|\bduels?\b|festival|camping|\bspams?\b|messagerie/i;

/** La question brute respecte-t-elle les règles (réponse non devinable, pas de nombre négatif en 6e…) ? */
export function acceptable(q: any, sansNegatif: boolean): boolean {
  if (!q || !KINDS.has(q.kind)) return false;
  const t = nu(q.q);
  if (/^Vrai ou faux|réponse est-elle juste/i.test(t)) return false;
  if (q.kind === 'qcm') {
    if (new Set(q.choices.map(String)).size < 3) return false;
    const debut = q.choices.map((c: any) => nu(c).trim());
    if (debut.every((c: string) => /^(oui|non)\b/i.test(c) && c.length < 5)) return false;
  }
  if (q.kind === 'multi' && !q.fields.length) return false;
  if (q.kind === 'match' && new Set(q.pairs.map((p: any) => p[1])).size < q.pairs.length) return false;
  if (sansNegatif && /(^|[^\d\s\u00a0\u202f)a-z²³])[\s\u00a0]*−[\s\u00a0]?\d|(^|[(;:=])[\s\u00a0]*−\d/.test(nu(JSON.stringify([q.q, q.body, q.choices, q.pairs, q.expl])))) return false;
  if (sansNegatif && ((q.kind === 'num' && q.a < 0) || (q.kind === 'multi' && q.fields.some((f: any) => typeof f.a === 'number' && f.a < 0)))) return false;
  return !INTERDITS.test(t);
}

/** mots qui gardent leur s au singulier */
const INVARIABLES = 'vers|divers|univers|travers|revers|envers|toujours|jamais|alors|lors|ailleurs|dessous|dessus|dehors|près|exprès|progrès|procès|palais|engrais|marais|frais|français|anglais|souris|brebis|os|ours|velours|parcours|discours|concours|secours|recours|sucs|inox|laps|biceps|albatros|héros|fois|cas|bus|jus|mois|pas|repas|os|as|plus|moins|sous|bras|temps|tapis|corps|colis|radis|cours|fils|bois|poids|prix|noix|choix|croix|voix|dans|sans|puis|mais|les|des|ses|ces|est|accès|succès|relais|ils|gros|après|treillis|châssis|rebus|talus|virus|sas|tas|gaz|dans|dès|très|sept|avis|devis|permis|tournevis|radis|anis|vis|puits|bas|compas|matelas|cadenas|verglas|ananas|lilas';
const UN_SEUL = new RegExp(`(?<![\\d,.|×+−=][\\s\\u00a0]?)(?<![\\d\\p{L}])1([\\s\\u00a0])(?!(?:${INVARIABLES})(?![\\p{L}]))(\\p{Ll}{2,})s(?![\\p{L}’'])`, 'gu');
/** « 1 parts » devient « 1 part » */
export const accords = (s: string): string => s.replace(UN_SEUL, '1$1$2');
/** « l'âge de Inès » devient « l'âge d'Inès » */
const ELISION = /(?<!\p{L})([DdLlQq]|[Qq]u|[Jj]usqu|[Ll]orsqu|[Pp]uisqu)e[\s\u00a0](?=(?:Inès|Emma|Ilyes|Enzo|Aya|Adam|Alice|Anna|Axel|Élise|Ethan|Inaya|Idriss|Amina|Ali|Omar|Oscar|Arthur|Eva|Éva|Anaïs|Ines|Aïcha)(?!\p{L}))/gu;
export const elisions = (s: string): string => s.replace(ELISION, '$1’');
/** sommes d'argent à deux décimales (12,50 €) et espace entre les tranches de trois chiffres, hors dessins, programmes et années */
export function nombres(s: string): string {
  return s
    .split(/(<pre[^]*?<\/pre>|<svg[^]*?<\/svg>|<[^>]*>)/)
    .map((z, k) => (k % 2 ? z : elisions(accords(z)).replace(/(\d,\d)(?=[\s\u00a0\u202f]*€)/g, '$10').replace(/(^|[^\d,.#&])(\d{4,})(?![\d;])/g, (m, a: string, n: string, o: number, t: string) => (/^(?:1[5-9]|20)\d\d$/.test(n) && /(?:^|[\s(\u00a0])(?:en|En|année|depuis|Depuis|entre|et|à|janvier|juin|septembre|novembre)[\s\u00a0]$/.test(t.slice(Math.max(0, o - 12), o) + a) && !/^[\s\u00a0](?:€|m|cm|km|g|kg|L|h|élèves|×|÷|[+−=])/.test(t.slice(o + m.length)) ? m : a + nf(+n)))))
    .join('');
}

/** « ≈ » devient « = » quand le quotient écrit est exact */
const exacts = (s: string): string =>
  s.replace(/(<span class="frc"><span>([\d\s\u00a0\u202f,]+)<\/span><span>([\d\s\u00a0\u202f,]+)<\/span><\/span>[\s\u00a0]*)≈([\s\u00a0]*)(\d+(?:,\d+)?)(?![\d,])/g, (m, f: string, a: string, b: string, e: string, r: string) => {
    const v = (t: string) => +t.replace(/[\s\u00a0\u202f]/g, '').replace(',', '.');
    return Math.abs(v(a) / v(b) - v(r)) < 1e-9 ? `${f}=${e}${r}` : m;
  });

/** a ÷ b devient une fraction quand les deux termes sont simples, sinon deux-points. Les astérisques de Python sont protégés. */
export function propre(s: any): string {
  if (s === undefined || s === null) return '';
  return exacts(nombres(String(s)))
    .split(/(<svg[^]*?<\/svg>)/)
    .map((z, k) =>
      k % 2
        ? z.replace(/÷/g, ':')
        : z
            .replace(/\*/g, '&#42;')
            .replace(/(−?\d[\d\u202f]*(?:,\d+)?)[\s\u00a0]*÷[\s\u00a0]*(−?\d[\d\u202f]*(?:,\d+)?)/g, (_m, a: string, b: string) => FR(a, b))
            .replace(/÷/g, ':')
    )
    .join('');
}
const texteChoix = (c: any): string => propre(typeof c === 'number' ? nf(c) : c);

/** Met une question du fonds au format du moteur. */
export function adapter(q: any): Question {
  const r: any = { q: propre(q.q), kind: q.kind, a: q.a, expl: propre(q.expl) };
  for (const k of ['unit', 'pre', 'round', 'swap', 'geo', 'any', 'feuille', 'manip']) if (q[k] !== undefined) r[k] = q[k];
  if (q.fig) r.fig = typeof q.fig === 'string' ? q.fig.replace(/÷/g, ':') : q.fig;
  if (q.hint) r.hint = propre(q.hint);
  if (q.kind === 'qcm') {
    r.a = texteChoix(q.a);
    r.choices = [...new Set(q.choices.map(texteChoix))];
  } else if (q.kind === 'order' || q.kind === 'check') {
    r.a = q.a.map(texteChoix);
    r.choices = q.choices.map(texteChoix);
  } else if (q.kind === 'match') {
    r.pairs = q.pairs.map((p: any) => p.map(texteChoix));
    r.right = q.right.map(texteChoix);
    delete r.a;
  } else if (q.kind === 'multi') {
    r.body = propre(q.body);
    r.fields = q.fields.map((f: any) => (f.opts ? { ...f, a: texteChoix(f.a), opts: f.opts.map(texteChoix) } : f));
    delete r.a;
  }
  return r as Question;
}

/** empreinte de l'énoncé type d'une question */
export const empreinte = (q: any): number => hashString(modele(q));

/** Tire une question d'une forme ; `tpl` impose l'énoncé type (0 : indifférent). */
export function tirer(id: string, lv: number, ref: RefForme, tpl: number, sansNegatif = false): Question {
  const form = lireForme(id, ref);
  let secours: any = null;
  for (let n = 0; n < 400; n++) {
    const q = build(form, lv);
    if (!acceptable(q, sansNegatif)) continue;
    if (!tpl || empreinte(q) === tpl) return adapter(q);
    secours = secours || q;
  }
  if (!secours) throw new Error(`aucune question acceptable : ${id} ${ref} niveau ${lv}`);
  return adapter(secours);
}
