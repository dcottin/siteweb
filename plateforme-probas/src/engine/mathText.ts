/**
 * Écriture courte des contenus → HTML typographié.
 *
 *   _x            variable en STIX italique
 *   u~n, u~[n+1]  indice (suites, w~n)
 *   ^{2}          exposant
 *   {a|b}         vraie fraction (barre horizontale)
 *   *mot*         mot défini (gras coloré)
 *   {{mot}}       mot du cours à compléter / mot clé
 *   ¬A            événement contraire (A surligné)
 *   P[A](B)       probabilité conditionnelle P_A(B)
 *
 * Puis les règles typographiques françaises : espaces insécables avant « ? ! : ; » et autour des signes,
 * signe − typographique, unités collées à leur nombre.
 */

const V = (s: string): string => `<i class="v">${s}</i>`;
export const FR = (a: string | number, b: string | number): string =>
  `<span class="frc"><span>${a}</span><span>${b}</span></span>`;

const UNI = 'cm²|cm³|m²|m³|dm²|dm³|mm²|km²|cm|mm|dm|km\\/h|km|m|€|%|kg|g|cL|mL|L|h|min|s|°C|pas';
const RE_UNI = new RegExp(`(\\d) (?=(?:${UNI})(?![a-zà-ü]))`, 'g');

/** Mise en forme des mots, exposants, indices, fractions et variables. */
const cz = (s: string): string =>
  s
    .replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
    .replace(/\*([^*]+)\*/g, '<b class="def">$1</b>')
    .replace(/\^\{([^{}]*\{[^{}|]+\|[^{}|]+\}[^{}]*)\}/g, '<sup>$1</sup>')
    .replace(/\^\{([^{}]+)\}/g, '<sup>$1</sup>')
    .replace(/\b([uvq])~(\(?)([a-z])\b/g, (_m, u: string, _p: string, n: string) => `${V(u)}<sub>${V(n)}</sub>`)
    .replace(/\b([uv])~(\d+)/g, (_m, u: string, n: string) => `${V(u)}<sub>${n}</sub>`)
    .replace(/\{([^{}|]+)\|([^{}|]+)\}/g, (_m, a: string, b: string) => FR(a, b))
    .replace(/_([a-zA-Z])(?![a-zA-Z])/g, (_m, l: string) => V(l));

/** Espaces insécables et signes typographiques, hors balises. */
const uns = (s: string): string =>
  s
    .split(/(<[^>]+>)/)
    .map((t) =>
      t[0] === '<'
        ? t
        : t
            .replace(/(^|[\s(])-(?=\d)/g, '$1−')
            .replace(RE_UNI, '$1\u00a0')
            .replace(/ ([?!:;»])/g, '\u00a0$1')
            .replace(/« /g, '«\u00a0')
            .replace(/ ([×=−+≈]) ?/g, (m: string, o: string) => '\u00a0' + o + (m.length > 2 ? '\u00a0' : ''))
    )
    .join('')
    .replace(/\u00a0([=≈+−])\u00a0/g, ' $1\u00a0')
    .replace(/(^|[^\d,\u202f])1(<i class="v">)/g, '$1$2');

const memo = new Map<string, string>();

/** Convertit l'écriture courte en HTML typographié (fonction pure, mise en cache). Dessins et programmes restent intacts. */
export function toHtml(src: string | number | null | undefined): string {
  if (src === null || src === undefined) return '';
  // « x < 3 » : un chevron qui n'ouvre pas de balise est du texte
  const s = String(src).replace(/<(?![a-zA-Z/!])/g, '&lt;');
  if (/<(svg|pre)\b/.test(s))
    return s
      .split(/(<svg[^]*?<\/svg>|<pre[^]*?<\/pre>)/)
      .map((z, k) => (k % 2 ? z : convertir(z)))
      .join('');
  return convertir(s);
}
function convertir(s: string): string {
  const hit = memo.get(s);
  if (hit !== undefined) return hit;
  const out = uns(
    cz(
      s
        .replace(/P\[([^\]]+)\]/g, 'P<sub>$1</sub>')
        .replace(/¬([A-Z])/g, '<span class="ovl">$1</span>')
        .replace(/ ([∩∪]) /g, '\u00a0$1\u00a0')
        .replace(/\) = (?=[\d{])/g, ')\u00a0= ')
        .replace(/([uvw])~\[(.+?)\]/g, (_m, u: string, i: string) => `${V(u)}<sub>${i}</sub>`)
        .replace(/w~(\d+|_?n)/g, (_m, i: string) => `${V('w')}<sub>${i === 'n' ? '_n' : i}</sub>`)
    )
      .replace(/⩾/g, '≥')
      .replace(/⩽/g, '≤')
  )
    // une fraction courte ne passe jamais seule à la ligne : elle reste avec le mot qui la précède
    .replace(/([a-zà-ÿ’']{1,12}|[:=≈×−+])[ \u00a0](<span class="frc"><span>[^<]{1,6}<\/span><span>[^<]{1,6}<\/span><\/span>[.,]?)/gi, '<span class="nw">$1\u00a0$2</span>')
    .replace(/ ([≥≤]) /g, '\u00a0$1\u00a0')
    .replace(/\(([^()<>;]{1,6})[ \u00a0];[ \u00a0]([^()<>;]{1,6})\)/g, '($1\u00a0;\u00a0$2)')
    .replace(/(?<![\p{L}>])(?:[\p{L}]+-(?:t-)?(?:elles?|ils?|on)|au-dess(?:us|ous))(?![\p{L}])/giu, '<span class="nw">$&</span>')
    .replace(/\((<i class="v">[nx]<\/i>)[\s\u00a0]−[\s\u00a0]1\)/g, '<span class="nw">($1 − 1)</span>')
    // le dernier mot d'une phrase ne reste jamais seul sur sa ligne
    .replace(/(?<=[^<>]{14}) ([^\s<>]{1,11})(?=$|<br>)/g, '\u00a0$1');
  if (memo.size > 3000) memo.clear();
  memo.set(s, out);
  return out;
}

/** Mots du cours à compléter : affichés en clair (`mode = 'cle'`) ou remplacés par des cases (`'trou'`). */
export const cles = (html: string, mode: 'cle' | 'trou' = 'cle'): string =>
  html.replace(/\{\{(.+?)\}\}/g, (_m, t: string) =>
    mode === 'cle' ? `<b class="cle">${t}</b>` : `<span class="trou" data-mot="${t.replace(/"/g, '&quot;')}"></span>`
  );

/** Texte visible d'un HTML (sans balises, espaces normalisés). */
export const visible = (h: string): string => h.replace(/<[^>]+>/g, '').replace(/&[a-z]+;/g, ' ').replace(/[\u00a0\u202f]/g, ' ').trim();

/** Repères de couleur des explications animées : `[clé:texte:couleur←sources]` et `<couleur:texte>`. */
export const jetons = (s: string): string =>
  s
    .replace(/\[(\w+):([^\]]*?)(?::(\d))?(?:←([\w,]+))?\]/g, (_m, k: string, t: string, c?: string, de?: string) => `<span class="tk c${c || 0}" data-k="${k}"${de ? ` data-f="${de}"` : ''}>${t}</span>`)
    .replace(/<(\d):(.+?)>/g, '<b class="tc$1">$2</b>');
