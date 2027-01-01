/* Contenu migré depuis Maths en série (src/vary.js) par scripts/migrer-notions.mjs : ne pas modifier à la main. */
/* eslint-disable */
import { alea, avecGraine as graine } from '../../engine/random';
import { rnd, qcm, nf, pick, PRENOMS, FR, shuffle, G } from './content';
import { some, vf, cite, match, check, order } from './figures';
import { plain, uns } from './texte';
import { NO } from './pas1';
import { F, EXTRA } from './brevet';
import { formsLv, NIV } from './niveaux';
import { PLUS } from './plus';
import { C } from './rappels';
export const NOMI: any = {}; // petits exercices par notion et par niveau (nomi*.js)
/* ===== Variété : une même compétence sous plusieurs formes ===== */

// « 1x » s'écrit « x » ; un nombre reste collé à son unité et le signe « : » ou « ? » au mot qui précède

export const keyOf: any = (q?: any) => q.q + '|' + (q.body || '') + '|' + JSON.stringify(q.pairs || q.fields || q.items || q.a) + (q.fig || '');
export const decOf: any = (x?: any) => {
  const s: any = String(rnd(x, 6));
  return s.includes('.') ? s.split('.')[1].length : 0;
};
export function leurres(a?: any) {
  // réponses fausses mais crédibles
  const d: any = decOf(a),
    u: any = 10 ** -d,
    z: any = [rnd(a + u, d), rnd(a - u, d), rnd(a + 10 * u, d), rnd(a - 10 * u, d), rnd(a * 10, d), rnd(a / 10, d + 1), rnd(a * 2, d), -a, rnd(a + 2 * u, d)];
  return some(
    [...new Set(z)].filter((x?: any) => x !== a && (a < 0 || x > 0)),
    3
  );
}
export const FMT: any = {
  qcm: (q?: any) =>
    q.kind !== 'num'
      ? null
      : qcm(
          q.q,
          nf(q.a) + (q.unit ? '\u00a0' + q.unit : ''),
          leurres(q.a).map((x?: any) => nf(x) + (q.unit ? '\u00a0' + q.unit : '')),
          q.expl,
          { fig: q.fig }
        ),
  juge: (q?: any) => {
    if (q.kind !== 'num' && !(q.kind === 'qcm' && plain(q.a).length < 30 && q.choices.length > 2)) return null;
    const v: any = alea() < 0.5,
      w: any = q.kind === 'num' ? nf(v ? q.a : leurres(q.a)[0]) + (q.unit ? '\u00a0' + q.unit : '') : v ? q.a : pick(q.choices.filter((c?: any) => c !== q.a));
    return {
      ...vf(`${q.q}${cite(`${pick(PRENOMS)} répond : ${w}`)}Cette réponse est-elle juste ?`, true, q.expl, { fig: q.fig }),
      a: v ? 'Oui' : 'Non',
      choices: ['Oui', 'Non']
    };
  },
  trou: (q?: any) => {
    // la rédaction est donnée, l'élève complète les résultats
    if (q.kind !== 'num' || q.round !== undefined) return null;
    const parts: any = q.expl.split(/(<[^>]+>)/),
      re: any = /([=≈] )(−?\d[\d\u202f]*(?:,\d+)?)(?=(?:\s*(?:€|%|km\/h|[a-zà-ü]+[²³]?|°)?)?\s*(?:[.;]|,(?!\d)|$))/g,
      fields: any = [],
      hid: any = [],
      last: any = nf(q.a);
    let out: any = parts
      .map((t?: any, i?: any) =>
        t[0] === '<' || (parts[i + 1] || '').startsWith('<sup') || (parts[i + 1] || '').startsWith('<i')
          ? t
          : t.replace(re, (m?: any, e?: any, n?: any) => {
              fields.push({
                a: Number(
                  n
                    .replace(/\u202f/g, '')
                    .replace(',', '.')
                    .replace('−', '-')
                )
              });
              hid.push(n);
              return `${e}<span data-f="${fields.length - 1}"></span>`;
            })
      )
      .join('');
    if (fields.length < 2 || fields.length > 5 || hid[hid.length - 1] !== last || new Set(hid).size < 2) return null;
    // un résultat intermédiaire repris plus loin devient aussi une case
    const std: any = (n?: any) => new RegExp(`(^|[^\\d,\u202f])${n}(?![\\d\u202f]|,\\d)`);
    for (let k: any = 0, m: any = hid.length - 1; k < m; k++) {
      if (Number.isInteger(fields[k].a) && Math.abs(fields[k].a) < 3 && std(hid[k]).test(plain(out))) return null;
      const cut: any = out.indexOf(`data-f="${k}"`) + 20,
        z: any = out
          .slice(cut)
          .split(/(<[^>]+>)/)
          .map((t?: any) =>
            t[0] === '<'
              ? t
              : t.replace(std(hid[k]), (m?: any, p?: any) => {
                  fields.push({ a: fields[k].a });
                  return `${p}<span data-f="${fields.length - 1}"></span>`;
                })
          );
      out = out.slice(0, cut) + z.join('');
    }
    if (fields.length > 7) return null;
    const rest: any = ' ' + plain(out) + ' ',
      stay: any = hid.some((h?: any) => new RegExp(`(^|[^\\d,\u202f])${h}(?![\\d\u202f]|,\\d)`).test(rest));
    return stay && new RegExp(`(^|[^\\d,\u202f])${last}(?![\\d\u202f]|,\\d)`).test(rest)
      ? null
      : {
          q: q.q + '<div class="sub">Compléter la rédaction.</div>',
          kind: 'multi',
          body: `<div class="lg">${out.replace(/<br>/g, '</div><div class="lg">')}</div>`,
          fields,
          expl: q.expl,
          fig: q.fig
        };
  },
  assoc: (q?: any, more?: any) => {
    const G_: any = [
      [/^Calculer (?!l[ae'])(.+?)\.(?: Do.*)?$/, 'chaque calcul à son résultat'],
      [/^Convertir (.+)\.$/, 'chaque mesure à sa conversion'],
      [/^Résoudre l'équation (.+?)\. Donner la valeur.*$/, 'chaque équation à sa solution'],
      [/^Réduire (.+)\.$/, 'chaque expression à sa forme réduite'],
      [/^Développer (?:et réduire )?(.+)\.$/, 'chaque expression à sa forme développée'],
      [/^Quelle est la dérivée de (.+) \?$/, 'chaque fonction à sa dérivée'],
      [/^Quel est le coefficient multiplicateur associé à (.+) \?$/, 'chaque évolution à son coefficient multiplicateur'],
      [/^Simplifier la fraction (.+) pour .*$/, 'chaque fraction à sa forme irréductible']
    ];
    const g: any = G_.find((x?: any) => x[0].test(q.q))!;
    if (!g || q.fig) return null;
    const rep: any = (x?: any) => (x.kind === 'num' ? nf(x.a) + (x.unit ? '\u00a0' + x.unit : '') : x.kind === 'frac' ? FR(...x.a) : x.a),
      cut: any = (x?: any) => x.q.replace(g[0], '$1');
    const ok: any = (x?: any) =>
      ['num', 'qcm', 'frac'].includes(x.kind) && !x.fig && x.round === undefined && g[0].test(x.q) && plain(cut(x)).length < 32 && !x.q.includes('<table');
    if (!ok(q)) return null;
    const L_: any = [q];
    for (let i: any = 0; i < 40 && L_.length < 4; i++) {
      const x: any = more();
      if (ok(x) && !L_.some((y?: any) => rep(y) === rep(x) || y.q === x.q)) L_.push(x);
    }
    return L_.length < 4
      ? null
      : match(
          `Associer ${g[1]}.`,
          L_.map((x?: any) => [cut(x), rep(x)]),
          L_.map((x?: any) => `${cut(x)} : ${rep(x)}`).join('<br>')
        );
  },
  direct: (q?: any) => q
};
// file des formes d'une compétence : aucune forme ne revient avant que les autres soient passées
// questions de cours : vrai ou faux, éléments à relier, méthode à remettre dans l'ordre
export const NOF: any = {
  vf: (N?: any) => {
    const v: any = alea() < 0.5,
      t: any = pick(v ? N.v : N.f);
    return vf(v ? t : t[0], v, v ? 'Cette affirmation est vraie.' : t[1]);
  },
  vfs: (N?: any) => {
    const k: any = pick([1, 2]),
      it: any = shuffle([...some(N.v, k).map((t?: any) => ({ t, ok: true })), ...some(N.f, 3 - k).map((t?: any) => ({ t: t[0], ok: false, c: t[1] }))]);
    return {
      q: 'Vrai ou faux ? Répondre pour chaque affirmation.',
      kind: 'vfs',
      items: it,
      expl: it
        .filter((z?: any) => !z.ok)
        .map((z?: any) => `Faux : « ${z.t} »<br>${z.c}`)
        .join('<br>')
    };
  },
  err: (N?: any) => {
    const t: any = pick(N.f),
      z: any = shuffle([...N.f.filter((x?: any) => x[1] !== t[1]).map((x?: any) => x[1]), ...N.v])
        .filter((x?: any, i?: any, A?: any) => A.indexOf(x) === i)
        .slice(0, 3);
    return qcm(`Cette affirmation est fausse : ${cite(t[0])}Quelle phrase corrige l'erreur ?`, t[1], z, `« ${t[0]} » est faux.<br>${t[1]}`);
  },
  coche: (N?: any) => {
    const g: any = some(N.v, 2),
      b: any = some(N.f, 2);
    return check(
      'Cocher les affirmations vraies.',
      g,
      b.map((z?: any) => z[0]),
      b.map((z?: any) => `Faux : « ${z[0]} »<br>${z[1]}`).join('<br>')
    );
  },
  rel: (N?: any) => {
    const p: any = some(N.r, 4);
    return match('Relier les éléments qui vont ensemble.', p, p.map((z?: any) => `${z[0]} : ${z[1]}`).join('<br>'));
  },
  ord: (N?: any) => order("Remettre les étapes de la méthode dans l'ordre.", N.o, N.o.map((z?: any, i?: any) => `${i + 1}. ${z}`).join('<br>'))
};
export const coursOf: any = (id?: any, lv?: any) => {
  const N: any = NO[id];
  if (!N) return [];
  return [
    ['err', 'coche', 'rel', 'ord'],
    ['err', 'rel', 'coche'],
    ['err', 'rel', 'ord'],
    ['coche', 'err', 'ord']
  ][lv]
    .filter((k?: any) => (k === 'rel' ? N.r : k === 'ord' ? N.o : true))
    .map((no?: any) => ({ id, no }));
};
export const formsOf: any = (id?: any, lv: any = 0) => [...formsCalc(id, lv), ...coursOf(id, lv)];
export function formsCalc(id?: any, lv: any = 0) {
  if (F[id]) return lv ? formsLv(id, lv) : F[id].map((_?: any, i?: any) => ({ id, i }));
  const base: any = ['direct', 'trou', 'qcm', 'juge', 'assoc', 'direct'].map((fmt?: any) => ({ id, fmt }));
  if (PLUS[id])
    base.push(
      ...PLUS[id].flatMap((_?: any, i?: any) =>
        [
          { id, p: i },
          { id, p: i }
        ].slice(0, PLUS[id].length > 1 ? 1 : 2)
      )
    );
  return EXTRA[id]
    ? [
        ...base,
        ...(lv ? formsLv(EXTRA[id], lv) : F[EXTRA[id]].map((_?: any, i?: any) => ({ id: EXTRA[id], i })))
          .filter((f?: any) => id !== 'decimaux' || ![2, 3, 8, 9, 11, 12].includes(f.i))
          .slice(0, 6)
      ]
    : base;
}
export function build(form?: any, lv?: any) {
  let q: any;
  if (form.no) q = NOF[form.no](NO[form.id]);
  else if (form.i !== undefined) {
    q = F[form.id][form.i](lv);
    if (form.fmt) q = FMT[form.fmt](q) || q;
  } else if (form.p !== undefined) q = PLUS[form.id][form.p](lv);
  else {
    for (let k: any = 0; k < 6 && !q; k++) q = FMT[form.fmt](G[form.id](lv), () => G[form.id](lv));
    if (!q) q = G[form.id](lv);
  }
  q.form = form;
  q.q = uns(q.q).replace(/ ([=≈+−])\u00a0/g, '\u00a0$1\u00a0');
  q.expl = uns(q.expl);
  if (q.body) q.body = uns(q.body);
  if (form.no) {
    if (q.items)
      q.items.forEach((z?: any) => {
        z.t = uns(z.t);
      });
    if (q.pairs) {
      q.pairs = q.pairs.map((z?: any) => z.map(uns));
      q.right = q.right.map(uns);
    }
    if (q.choices) {
      q.choices = q.choices.map(uns);
      q.a = Array.isArray(q.a) ? q.a.map(uns) : uns(q.a);
    }
  }
  return q;
}

/* ----- leçons à ordre fixe : à chaque place, toujours le même exercice ; seules les valeurs changent ----- */
export const PRENOM_: any = new RegExp(`\\b(${PRENOMS.join('|')})(?![a-zà-ü])`, 'g');
export const texteNu: any = (h?: any) =>
  plain(
    String(h)
      .replace(/<svg.*?<\/svg>/gs, '')
      .replace(/<(br|div|td|th|span|sup)[^>]*>/g, ' ')
  )
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/[\u00a0\u202f]/g, ' ')
    .replace(/(\d) (?=\d{3}(?!\d))/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
export const modele: any = (q?: any) =>
  q.kind +
  ' ' +
  (texteNu(q.q) + (q.body ? ' ' + texteNu(q.body).slice(0, 60) : ''))
    .replace(PRENOM_, 'N')
    .replace(/(?<![A-Za-zÀ-ü(])(?!TTC|HT|TVA)[A-Z]{1,4}(?![A-Za-zà-ü(])/g, 'L')
    .replace(/−?\d+(,\d+)?/g, '#')
    .replace(/([a-zà-ü]{3,})[sx](?![a-zà-ü])/g, '$1');
export const VAL: any = (q?: any) => {
  const n: any = (texteNu(q.q).match(/−?\d+(,\d+)?/g) || []).filter((x?: any) => x !== '3,14');
  return n.length > 1 ? n.sort().join(';') : n.join() + '|' + JSON.stringify(q.pairs || q.fields || q.items || q.a) + (q.fig || '');
};
export const PLANS: any = {};
export function planDe(id?: any, lv?: any) {
  // deux leçons de 8 places : { form, tpl }
  const key: any = id + lv;
  if (PLANS[key]) return PLANS[key];
  return (PLANS[key] = graine(key, () => {
    const cours: any = coursOf(id, lv).filter((f?: any) => ['vfs', 'rel', 'ord', 'coche'].includes(f.no)),
      fs: any = formsCalc(id, lv),
      vu: any = new Set(),
      rang: any = [];
    if (F[id])
      NIV[id].forEach((v?: any, i?: any) => {
        if (Math.abs(v - lv) === 1 && !fs.some((f?: any) => f.i === i)) fs.push({ id, i });
      });
    fs.forEach((form?: any, o?: any) => {
      const m: any = new Map();
      for (let k: any = 0; k < 40; k++) {
        const q: any = build(form, lv),
          t: any = modele(q);
        if (!m.has(t)) m.set(t, { n: 0, v: new Set() });
        const z: any = m.get(t);
        z.n++;
        z.v.add(VAL(q));
      }
      const L_: any = [...m].filter(([, z]: any) => z.v.size > 2).sort((a?: any, b?: any) => b[1].n - a[1].n);
      (L_.length ? L_ : [[null]]).forEach(([tpl]: any, r?: any) =>
        rang.push({ form, tpl, r, o, d: form.i !== undefined && F[id] && form.id === id ? NIV[id][form.i] : lv })
      );
    });
    const devine: any = (f?: any) => {
        let n: any = 0;
        for (let k: any = 0; k < 6; k++) {
          const q: any = build(f, lv);
          if (q.kind === 'qcm' && q.choices.length < 3) n++;
        }
        return n > 3;
      },
      sur: any = rang.filter((s?: any) => !devine(s.form));
    if (sur.length > 3) rang.splice(0, rang.length, ...sur); // pas de question à deux réponses possibles
    const S_: any = rang
      .sort((a?: any, b?: any) => Math.abs(a.d - lv) - Math.abs(b.d - lv) || a.r - b.r || a.o - b.o)
      .filter((s?: any) => {
        const t: any = s.tpl || 'f' + s.o;
        if (vu.has(t)) return false;
        vu.add(t);
        return true;
      });
    const debut: any = (s?: any) => (s.tpl ? s.tpl.slice(s.tpl.indexOf(' ') + 1).slice(0, 45) : 'f' + s.o),
      use: any = new Map(),
      prendre: any = (ici?: any) => {
        // jamais deux fois le même énoncé dans une leçon tant qu'un autre exercice existe
        let b: any,
          bs: any = Infinity;
        S_.forEach((s?: any, k?: any) => {
          const v: any = (ici.includes(s) ? 1e6 : 0) + ici.filter((x?: any) => debut(x) === debut(s)).length * 1e4 + (use.get(s) || 0) * 100 + k;
          if (v < bs) {
            bs = v;
            b = s;
          }
        });
        use.set(b, (use.get(b) || 0) + 1);
        return b;
      };
    if (S_.length < 4)
      [...S_]
        .filter((s?: any) => s.tpl && s.tpl.startsWith('num ') && !s.form.fmt)
        .slice(0, 8 - S_.length)
        .forEach((s?: any) => {
          const form: any = { ...s.form, fmt: 'juge' },
            m: any = {};
          for (let k: any = 0; k < 60; k++) {
            const t: any = modele(build(form, lv));
            m[t] = (m[t] || 0) + 1;
          }
          const tpl: any = Object.keys(m)
            .filter((t?: any) => t.startsWith('qcm') && !vu.has(t))
            .sort((a?: any, b?: any) => m[b] - m[a])[0];
          if (tpl) {
            vu.add(tpl);
            S_.push({ ...s, form, tpl });
          }
        });
    return [0, 1].map((v?: any) => {
      const c0: any = cours.length,
        plus: any = c0 > 2 ? Math.min(c0 - 2, Math.max(0, 6 - S_.length)) : 0,
        n: any = (c0 ? 6 : 8) - plus,
        c: any = [],
        c1: any = cours[(v * 2) % c0],
        c2: any = cours[(v * 2 + 1) % c0],
        c3: any = cours
          .filter((f?: any) => f !== c1 && f !== c2)
          .slice(0, plus)
          .map((form?: any) => ({ form }));
      while (c.length < n) c.push(prendre(c));
      c.sort((a?: any, b?: any) => a.d - b.d || +(a.form.fmt === 'juge') - +(b.form.fmt === 'juge') || a.o - b.o || a.r - b.r);
      return cours.length ? [{ form: c1 }, ...c.slice(0, 4), { form: c2 }, ...c.slice(4), ...c3] : c;
    });
  }));
}
/* une leçon : 12 questions, puis un petit exercice de la notion dans la deuxième leçon du niveau */
/* nombre de fois où une question peut être posée dans une leçon : 1 si elle n'a qu'une version */
export const capQ: any = {};
export function capDe(id?: any, lv?: any, s?: any) {
  const c: any = id + lv + (s.tpl || JSON.stringify(s.form));
  if (capQ[c]) return capQ[c];
  const K: any = new Set();
  for (let i: any = 0; i < 16 && K.size < 3; i++) K.add(keyOf(remplir({ ...s, sid: id, lv }, lv, new Set(), new Set(), () => false)));
  return (capQ[c] = K.size);
}

export function remplir(s?: any, lv?: any, deja?: any, vals?: any, recent?: any) {
  // mêmes exercices, valeurs nouvelles
  let q: any,
    best: any = null,
    bs: any = -1;
  for (let i: any = 0; i < 260; i++) {
    q = build(s.form, lv);
    const k: any = keyOf(q),
      t: any = !s.tpl || modele(q) === s.tpl,
      n: any = !deja.has(k),
      v: any = !vals.has(VAL(q)),
      r: any = !recent(k),
      sc: any = (n ? 8 : 0) + (v ? 4 : 0) + (t ? 2 : 0) + (r ? 1 : 0);
    if (sc > bs) {
      bs = sc;
      best = q;
    }
    if (sc === 15) break;
  }
  return best;
}

for (const id in C)
  if (!C[id].ok) {
    C[id].r = C[id].r.map(uns);
    C[id].ex = C[id].ex.map(uns);
    C[id].d = (C[id].d || []).map(uns);
    C[id].m = (C[id].m || []).map(uns);
    C[id].ok = 1;
  }
