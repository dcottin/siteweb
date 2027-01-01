import { toHtml } from '../src/engine/mathText';

/** Recalcule les égalités numériques écrites dans un texte (« 3 × 4 + 2 = 14 ») ; renvoie celles qui sont fausses. */
const NB = String.raw`−?\d[\d\u202f\u00a0]*(?:,\d+(?:[\u202f\u00a0 ]\d+)*)?`;
export function calculer(e: string): number {
  const s = e.replace(/[\s\u202f\u00a0]/g, '').replace(/,/g, '.').replace(/−/g, '-').replace(/×/g, '*').replace(/²/g, '^2').replace(/³/g, '^3').replace(/π/g, '(3.141592653589793)');
  if (!/^[\d.+\-*/()^√]+$/.test(s)) return NaN;
  let i = 0;
  const somme = (): number => {
    let v = produit();
    while (s[i] === '+' || s[i] === '-') v = s[i++] === '+' ? v + produit() : v - produit();
    return v;
  };
  const produit = (): number => {
    let v = unaire();
    while (s[i] === '*' || s[i] === '/') v = s[i++] === '*' ? v * unaire() : v / unaire();
    return v;
  };
  const unaire = (): number => (s[i] === '-' ? (i++, -unaire()) : puissance());
  const puissance = (): number => {
    const b = atome();
    return s[i] === '^' ? (i++, b ** unaire()) : b;
  };
  const atome = (): number => {
    if (s[i] === '√') return i++, Math.sqrt(atome());
    if (s[i] === '(') {
      i++;
      const v = somme();
      if (s[i++] !== ')') return NaN;
      return v;
    }
    const m = s.slice(i).match(/^\d+(\.\d+)?/);
    if (!m) return NaN;
    i += m[0].length;
    return +m[0];
  };
  const v = somme();
  return i === s.length ? v : NaN;
}
/** texte linéaire d'un contenu mis en forme : vraies fractions, exposants et racines réécrits sur une ligne */
export function lineaire(html: string): string {
  const d = new DOMParser().parseFromString(`<body>${html}</body>`, 'text/html');
  const lire = (n: Node): string => {
    if (n.nodeType === 3) return n.textContent || '';
    if (n.nodeType !== 1) return '';
    const e = n as Element,
      t = e.tagName.toLowerCase(),
      c = e.classList;
    const dedans = () => [...e.childNodes].map(lire).join('');
    if (['svg', 'pre', 'table', 'style'].includes(t) || c.contains('py') || c.contains('film')) return ' ; ';
    if (c.contains('frc')) return `((${lire(e.children[0])})/(${lire(e.children[1])}))`;
    if (c.contains('ovl') || c.contains('ang') || c.contains('vec')) return 'X' + dedans();
    if (c.contains('rac')) return `√(${lire(e.lastElementChild!)})`;
    if (t === 'sup') return /^(e|er|re|ère|ème)$/.test(dedans()) ? 'e' : `^(${dedans()})`;
    if (t === 'sub') return `_{${dedans()}}`;
    if (t === 'br') return ' ; ';
    if (e.hasAttribute('data-f')) return ' □ ';
    return ['div', 'p', 'li', 'tr', 'td', 'ul'].includes(t) ? ` ; ${dedans()} ; ` : dedans();
  };
  return lire(d.body);
}
/** Recalcule toutes les égalités écrites dans un contenu (écriture courte ou HTML). */
export function verifierEgalites(src: string): string[] {
  // une égalité citée entre guillemets est une affirmation à corriger : elle n'est pas contrôlée
  const t = lineaire(toHtml(String(src))).replace(/«[^»]*»/g, ' ; ').replace(/^.*\bfaux\..*$/m, (z) => z.replace(/^[^;]*faux\./, ''));
  // « 7,5 : 2 = 3,75 » (division) ou « Pour t = 3 : 5 + 4 × 3 = 17 » (ponctuation) : une des deux lectures doit être juste
  return t.split(';').flatMap((ligne) => {
    const A = controler(ligne, false);
    return A.length && controler(ligne, true).length ? A : [];
  });
}
function controler(t: string, division: boolean): string[] {
  const faux: string[] = [];
  for (const phrase of (division ? t.replace(/(\d)[\s\u00a0]:[\s\u00a0](?=\d)/g, '$1 / ') : t).split(/[;:]|\.(?:\s|$)|, | soit | donc | et /)) {
    const P = phrase.split(/(=|≈)/);
    for (let k = 1; k < P.length; k += 2) {
      // dernière expression numérique à gauche, première à droite
      const g = P[k - 1].match(/[\d\s\u202f\u00a0,+−×/()^²³√π]+$/)?.[0].trim(),
        d = P[k + 1].match(new RegExp(`^\\s*(${NB}(?:[\\s\\u00a0]*[+−×/^][^a-zA-Z€%=≈]*)?|\\(.*\\)[\\d\\s×+−/()^,]*)`))?.[1]?.trim();
      if (!g || !d) continue;
      const avant = P[k - 1].slice(0, P[k - 1].lastIndexOf(g));
      // à droite, le nombre est suivi d'une lettre (2x) ou d'un pourcentage
      const suite = P[k + 1].slice(P[k + 1].indexOf(d) + d.length);
      // radians à gauche, degrés à droite
      if (/^\s*[π°]/.test(suite)) continue;
      if (/^\s*[_A-Za-zà-ÿ]/.test(suite) && !/^\s+[a-zà-ÿ€]/.test(suite)) continue;
      if (/(□|\bde|divisé par)[\s\u00a0]*$/.test(avant)) continue;
      if (/~\s*$/.test(avant) || /^[²³]/.test(suite)) continue;
      if (/^[\s\u00a0]*[%×(]/.test(suite) || /%/.test(P[k - 1])) continue;
      // l'expression de gauche est coupée par une lettre (variable, fonction) : pas de contrôle
      if (/[A-Za-zÀ-ÿ_€%°'’′\]]\s*$/.test(avant) && /^[+−×/^)]|^\(/.test(g) && !/\s$/.test(avant)) continue;
      if (/[_A-Za-z)]\s*$/.test(avant) && /^[+−×]/.test(g)) continue;
      const a = calculer(g),
        b = calculer(d);
      if (!Number.isFinite(a) || !Number.isFinite(b)) continue;
      const dec = (d.replace(/[\s\u202f\u00a0]/g, '').match(/,(\d+)$/)?.[1] || '').length;
      const tol = P[k] === '≈' ? 0.5 * 10 ** -dec + 1e-9 : 1e-6 * Math.max(1, Math.abs(a));
      if (Math.abs(a - b) > tol) faux.push(`${g} ${P[k]} ${d} (calculé : ${+a.toFixed(6)}) dans « ${t.trim().replace(/\s+/g, ' ').slice(0, 150)} »`);
    }
  }
  return faux;
}
