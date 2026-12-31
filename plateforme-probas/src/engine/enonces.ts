/**
 * Mise en page des énoncés (portage de enonces.js) : une information par ligne, les données en puces,
 * la consigne en gras à part. Un nombre reste collé au mot qu'il précise (« niveau 3 », « 10 séances »).
 * Fonctionne dans le navigateur et sous jsdom (tests).
 */

const vis_ = (h: string): string => h.replace(/<[^>]+>/g, '').replace(/[\u00a0\u202f]/g, ' ').trim();

const equil_ = (h: string): boolean => {
  let n = 0;
  for (const m of h.matchAll(/<(\/?)([a-z]+)[^>]*?(\/?)>/g)) if (!m[3] && !['br', 'img', 'input'].includes(m[2])) n += m[1] ? -1 : 1;
  const v = vis_(h);
  const c = (z: string) => v.split(z).length;
  return n === 0 && c('«') === c('»') && c('(') === c(')');
};

const coupe_ = (h: string, re: RegExp): string[] => {
  const P: string[] = [];
  let d = 0;
  for (const m of h.matchAll(re)) {
    const f = (m.index ?? 0) + (m[1] || '').length;
    if (equil_(h.slice(d, f))) {
      P.push(h.slice(d, f));
      d = (m.index ?? 0) + m[0].length;
    }
  }
  P.push(h.slice(d));
  return P.map((s) => s.trim()).filter(Boolean);
};

const phrases_ = (h: string): string[] => coupe_(h, /([.?!](?:[\s\u00a0]»)?(?:<\/[a-z]+>)*) +(?=(?:<[^>]+>)*[«A-ZÀÂÉÈÊÎÔ\d])/g);
const DEB_ = String.raw`(?:<[^>]+>)*(?:\d|−\d|[A-Z]{1,3}[ \u00a0]=|P\(|P<sub>)`;
const RD_ = new RegExp(`()(?:,| et| puis)[ \\u00a0]+(?=${DEB_})`, 'g');
const R1_ = new RegExp(`(?:^|(?<=[ \\u00a0(>]))${DEB_}`);

type Liste = { t: string; I: string[] };

const donnees_ = (p: string): Liste | null => {
  const v = vis_(p);
  if (/\?$|\bou\b|…/.test(v) || v.includes(' : ')) return null;
  const nb = (z: string) => vis_(z).split(/\s+/).length;
  const fin = (A: string[]) => A.map((z, n) => (n === A.length - 1 ? z.replace(/\.((?:<\/[a-z]+>)*)$/, '$1') : z));
  const L = coupe_(p, RD_);
  if (/^(Parmi|Sur|Dans|Pendant|Pour) /.test(v) && L.length > 2 && L.slice(1).every((z) => nb(z) >= 2) && !/^(Parmi|Sur|Dans|Pendant|Pour) [^\d]*,/.test(v))
    return { t: L[0], I: fin(L.slice(1)) };
  if (L.length < 3) return null;
  const m = R1_.exec(L[0]);
  if (!m) return null;
  const t = L[0].slice(0, m.index);
  if (!equil_(t)) return null;
  if (/\b(les|des|ces|ses|leurs|aux|de|du|sur|parmi|pendant|la|le|l'|après|entre|environ|toutes|page|jour|niveau|numéro)$|d'$/i.test(vis_(t))) return null;
  const I = [L[0].slice(m.index), ...L.slice(1)];
  return I.every((z) => nb(z) >= 3) ? { t: t.trim(), I: fin(I) } : null;
};

const evts_ = (p: string): Liste | null => {
  const m = p.match(/^On note (?=.*«.*».*«)/);
  if (!m) return null;
  const L = coupe_(p.slice(m[0].length), /(»)(?:[ \u00a0]*[,;]|[ \u00a0]et)[ \u00a0]+(?=(?:<[^>]+>)*[A-Z])/g);
  if (L.length < 2) return null;
  return {
    t: 'On note',
    I: L.map((z, n) => (n === L.length - 1 ? z.replace(/\.$/, '') : z).replace(/^((?:(?!:|«).)*?)[ \u00a0](?:l'événement[ \u00a0])?«/, '$1\u00a0: «'))
  };
};

const defs_ = (p: string): Liste | null => {
  const L = coupe_(p, /(»)[ \u00a0]*[;,][ \u00a0]*(?=(?:<[^>]+>)*[A-Z](?:<\/[^>]+>)*\u0305?[ \u00a0]:)/g);
  return L.length > 1 && /^[A-Z]\u0305? : «/.test(vis_(p)) ? { t: '', I: L.map((z) => z.replace(/\.$/, '')) } : null;
};

const ligne_ = (p: string): string => {
  const d = evts_(p) || defs_(p) || donnees_(p);
  if (d) return `${d.t ? `<p>${d.t.replace(/[ ,\u00a0]+$/, '')} :</p>` : ''}<ul class="dn">${d.I.map((z) => `<li>${z}</li>`).join('')}</ul>`;
  const v = vis_(p);
  return /^[A-Z]\u0305? : «.*»\.?$|^(Ville|Élève|Offre|Tarif|Classe|Groupe|Salle|Devis|Atelier|Ligne|Machine|Rayon|Service) [A-Z\d] : /.test(v)
    ? `<ul class="dn"><li>${p.replace(/\.$/, '')}</li></ul>`
    : `<p${/^On (note|pose|appelle)\b/.test(v) ? ' class="nt"' : ''}>${p}</p>`;
};

const BLOC_ = /^(DIV|TABLE|SVG|UL|OL|P|DETAILS|FIGURE|H\d)$/i;

const prog_ = (n: Element): string => {
  if (n.className !== 'don' || !/<br>/.test(n.innerHTML) || n.querySelector('table,svg,div')) return n.outerHTML;
  const L = n.innerHTML.split('<br>');
  if (!L.some((l) => (vis_(l).match(/[a-zà-ü]{3,}/gi) || []).length > 1)) return n.outerHTML;
  return `<div class="don pg">${L.map((l) => (/^\s*—/.test(vis_(l)) ? `<div class="et">${l.replace(/—\s*/, '')}</div>` : `<div>${l}</div>`)).join('')}</div>`;
};

type Morceau = string | { b: string };

const morceaux_ = (h: string): Morceau[] => {
  const t = document.createElement('template');
  t.innerHTML = String(h);
  const M: Morceau[] = [];
  let s = '';
  const ferme = () => {
    if (s.trim()) M.push(...phrases_(s.trim()));
    s = '';
  };
  t.content.childNodes.forEach((n) => {
    if (n.nodeType === 1) {
      const e = n as Element;
      if (BLOC_.test(e.tagName) || e.tagName === 'BR' || e.querySelector('table,div,svg,p')) {
        ferme();
        if (e.tagName !== 'BR') M.push({ b: prog_(e) });
        return;
      }
      s += e.outerHTML;
    } else if (n.nodeType === 3) s += (n.textContent || '').replace(/&/g, '&amp;').replace(/</g, '&lt;');
  });
  ferme();
  return M;
};

const memo_ = new Map<string, string>();
const garde_ = (c: string, h: string, f: (h: string) => string): string => {
  const k = c + h;
  const v = memo_.get(k);
  if (v !== undefined) return v;
  if (memo_.size > 600) memo_.clear();
  const r = f(h);
  memo_.set(k, r);
  return r;
};

/** Un nombre reste sur la même ligne que le mot qu'il précise. */
const MN_ =
  /((?<![a-zàâéèêîôû])(?:niveau|jour|séance|rang|semaine|mois|étape|partie|secteur|numéro|année|heure|minute|groupe|cas|question|figure|point|carte|salle|rangée|terme|places?|sur|parmi|par|à|de|et|les|des|il faut)s?) (?=[\d−])/gi;

export const colle = (h: string): string =>
  String(h).replace(/(^|>)([^<]+)/g, (_m, a: string, t: string) =>
    a +
    t
      .replace(MN_, '$1\u00a0')
      .replace(/(\d) (?=(?:et|ou|à) \d)/g, '$1\u00a0')
      .replace(/(\d) (?=[a-zàâéèêîôû€%°]{1,9}(?![a-zàâéèêîôû]))/g, '$1\u00a0')
  );

const estBloc = (m: Morceau): m is { b: string } => typeof m !== 'string';

/** Énoncé d'une situation : une information par ligne, données en puces. */
export const aere = (h: string): string =>
  !h ? '' : colle(garde_('e', h, (x) => morceaux_(x).map((m) => (estBloc(m) ? m.b : ligne_(m))).join('').replace(/<\/ul><ul class="dn">/g, '')));

/** Question : le contexte en lignes, puis la consigne en gras à part. */
export const aereQ = (h: string): string =>
  !h
    ? ''
    : colle(
        garde_('q', h, (x) => {
          const M = morceaux_(x);
          const P = M.filter((m): m is string => !estBloc(m));
          if (P.length < 2) return x;
          const df = (m: string) => /^[A-Z]\u0305? : «/.test(vis_(m));
          const R_ = P.filter((m) => !df(m));
          const d = M.lastIndexOf(R_.length ? R_[R_.length - 1] : P[P.length - 1]);
          let q = d;
          while (
            q > 0 &&
            !estBloc(M[q - 1]) &&
            /^(Arrondir|Conclure|Justifier|Exprimer|Répondre|Le résultat|Prendre|Donner (le|la|les|un|une|sa) (résultat|réponse|valeur|arrondi))\b/.test(vis_(M[q] as string)) &&
            !/^On /.test(vis_(M[q - 1] as string))
          )
            q--;
          return `<div class="qc">${M.slice(0, q).map((m) => (estBloc(m) ? m.b : ligne_(m))).join('')}</div>${M.slice(q)
            .map((m, n) => (estBloc(m) ? m.b : q + n > d ? ligne_(m) : `<p class="qz">${m}</p>`))
            .join('')}`.replace(/<\/ul><ul class="dn">/g, '');
        })
      );
