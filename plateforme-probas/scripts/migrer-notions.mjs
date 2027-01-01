/**
 * Migration du fonds de notions de « Maths en série » (6e à Terminale et automatismes du brevet)
 * vers des modules TypeScript : src/content/maths/*.ts.
 * Usage : node scripts/migrer-notions.mjs <dossier src de Maths en série>
 *
 * Chaque fichier source devient un module qui exporte ses constantes ; les imports sont déduits des identifiants
 * libres. Le hasard passe par `alea` (reproductible par graine). Les lecteurs DOM de l'ancienne application
 * (films, guide, composants) ne sont pas repris : le moteur React les remplace.
 * Ne jamais modifier les modules générés à la main : corriger ici (CORRECTIONS) puis relancer.
 */
import fs from 'node:fs';
import path from 'node:path';
import * as acorn from 'acorn';
import { analyze } from 'eslint-scope';
import * as prettier from 'prettier';
import { CORRECTIONS, PARTOUT } from './corrections-notions.mjs';

const SRC = process.argv[2];
if (!SRC) throw new Error('Indiquer le dossier src de Maths en série');
const OUT = path.resolve('src/content/maths');
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

/** fichiers du fonds, dans l'ordre de chargement */
const FONDS =
  'content texte figures film brevet rappels exos niveaux situations problemes plus plus2 pas1 pas2 pas3 nouveau pbcollege nouveau2 cours lyc0 lyc1 lyc2 lyc3 lyc4 lyc5 col1 col2 col3 col4 parcours vary lexique film1 film2 film3 film4 act1 act2 act3 act4 film5 act5 actimg actplus schemas vis1 vis2 vis3 vis4 vis5 vis6 vis7 vis8 vis9'.split(' ');
/** petits exercices par notion, écrits avec les outils des séquences */
const PETITS = ['nomi1', 'nomi2', 'nomi3', 'nomi4', 'nomi5', 'nomi6', 'nomi7'];
const GLOBALS = new Set('Math Array Object String Number Map Set JSON undefined Infinity NaN isFinite parseInt parseFloat Boolean RegExp Error'.split(' '));
/** déclarations liées à l'écran de l'ancienne application : retirées */
const RETIRER = new Set(['egalise', 'graine', 'leconDe', 'placeDe', 'lettres_']);
const AIDE = `import { alea, avecGraine as graine } from '../../engine/random';\n`;
/** outils du format séquence, fournis par le moteur */
const RUNTIME = ['X', 'N', 'Y', 'Z', 'D', 'br', 'fg', 'T'];
const OUTILS = ['v4', 'eg', 'croise', 'oN'];

const parse = (c) => acorn.parse(c, { ecmaVersion: 'latest', sourceType: 'script', ranges: true });

/** annote `: any` toutes les déclarations : les contenus historiques manipulent des listes hétérogènes */
function annoter(code) {
  const ast = acorn.parse(code, { ecmaVersion: 'latest', sourceType: 'module', ranges: true });
  const ins = [];
  const visit = (n, parent, cle) => {
    if (!n || typeof n.type !== 'string') return;
    if (/^(ArrowFunctionExpression|FunctionExpression|FunctionDeclaration)$/.test(n.type)) {
      const simple = (p) => p.type === 'Identifier' || p.type === 'AssignmentPattern' || p.type === 'RestElement';
      n.params.forEach((p, i) => {
        const opt = n.params.slice(i + 1).every(simple);
        if (p.type === 'Identifier') ins.push([p.end, opt ? '?: any' : ': any']);
        else if (p.type === 'AssignmentPattern') ins.push([p.left.end, ': any']);
        else if (p.type === 'RestElement') ins.push([p.end, ': any[]']);
        else ins.push([p.end, ': any']);
      });
      if (n.type === 'ArrowFunctionExpression' && n.params.length === 1 && n.params[0].type === 'Identifier' && code[n.start] !== '(') {
        ins.push([n.params[0].start, '(']);
        ins.push([n.params[0].end, ')', 1]);
      }
    }
    if (n.type === 'VariableDeclarator' && !/^For(Of|In)Statement$/.test(parent?.gp || '')) ins.push([n.id.end, ': any']);
    if (n.type === 'MemberExpression' && n.computed && n.object.type === 'ObjectExpression') {
      ins.push([n.object.start, '(']);
      ins.push([n.object.end, ' as any)']);
    }
    if (n.type === 'CallExpression' && n.callee.type === 'MemberExpression' && n.callee.property.name === 'find') ins.push([n.end, '!']);
    for (const k of Object.keys(n)) {
      if (k === 'parent' || k === 'gp') continue;
      const v = n[k];
      for (const c of Array.isArray(v) ? v : [v])
        if (c && typeof c.type === 'string') {
          if (c.type === 'VariableDeclaration') c.gp = k === 'left' ? n.type : '';
          visit(c, n, k);
        }
    }
  };
  visit(ast, null);
  ins.sort((a, b) => b[0] - a[0] || (b[2] || 0) - (a[2] || 0));
  let s = code;
  for (const [p, t] of ins) s = s.slice(0, p) + t + s.slice(p);
  return s;
}

const noms = (d) => (d.type === 'Identifier' ? [d.name] : d.type === 'ArrayPattern' ? d.elements.filter(Boolean).flatMap(noms) : d.type === 'ObjectPattern' ? d.properties.flatMap((p) => noms(p.value)) : d.type === 'AssignmentPattern' ? noms(d.left) : []);

function lire(f) {
  let s = fs.readFileSync(path.join(SRC, f + '.js'), 'utf8');
  for (const [a, b] of CORRECTIONS[f] || []) {
    if (a instanceof RegExp) {
      if (!a.test(s)) throw new Error(`correction introuvable dans ${f} : ${a}`);
      s = s.replace(a, b);
      continue;
    }
    if (!s.includes(a)) throw new Error(`correction introuvable dans ${f} : ${a}`);
    s = s.split(a).join(b);
  }
  for (const [a, b] of PARTOUT) s = s.replace(a, b);
  if (f === 'film') s = s.split('/* lecteur */')[0];
  if (f === 'figures') s = s.split('new MutationObserver')[0];
  return s.replace(/Math\.random\(\)/g, 'alea()');
}

/** garde les instructions utiles et exporte les déclarations de premier niveau */
function preparer(f) {
  const s = lire(f);
  const ast = parse(s);
  const exp = [];
  let out = '';
  let pos = 0;
  for (const n of ast.body) {
    out += s.slice(pos, n.start);
    pos = n.end;
    let t = s.slice(n.start, n.end);
    if (n.type === 'FunctionDeclaration') {
      if (RETIRER.has(n.id.name)) continue;
      exp.push(n.id.name);
      t = 'export ' + t;
    } else if (n.type === 'VariableDeclaration') {
      const gardes = n.declarations.filter((d) => !noms(d.id).every((x) => RETIRER.has(x)));
      if (!gardes.length) continue;
      if (gardes.length !== n.declarations.length) t = `${n.kind} ${gardes.map((d) => s.slice(d.start, d.end)).join(', ')};`;
      exp.push(...gardes.flatMap((d) => noms(d.id)));
      t = 'export ' + t;
    }
    out += t;
  }
  out += s.slice(pos);
  return { code: out, exp };
}

/** outils de texte utilisés partout : regroupés dans un module chargé au début */
const TEXTE = { vary: ['plain', 'UNI', 'uns'], cours: ['cz'], enonces: ['de_'], act1: ['PLUR'] };
const texte = { code: '', exp: [] };
for (const [f, L] of Object.entries(TEXTE)) {
  const s = lire(f);
  for (const n of parse(s).body)
    if (n.type === 'VariableDeclaration') {
      const d = n.declarations.filter((x) => L.includes(x.id.name));
      if (d.length) texte.code += `export const ${d.map((x) => s.slice(x.start, x.end)).join(', ')};\n`;
      d.forEach((x) => (texte.exp.push(x.id.name), RETIRER.add(x.id.name)));
    }
}
const M = new Map(FONDS.map((f) => [f, f === 'texte' ? texte : preparer(f)]));
const ou = new Map();
for (const [f, { exp }] of M) for (const n of exp) ou.set(n, f);

const libres = (code) => {
  const ast = acorn.parse(code, { ecmaVersion: 'latest', sourceType: 'module', ranges: true });
  const sm = analyze(ast, { ecmaVersion: 2022, sourceType: 'module' });
  return [...new Set(sm.globalScope.through.map((r) => r.identifier.name))];
};

const entete = (f) => `/* Contenu migré depuis Maths en série (src/${f}.js) par scripts/migrer-notions.mjs : ne pas modifier à la main. */\n/* eslint-disable */\n`;
const ecrire = async (f, code) => {
  const t = await prettier.format(code, { parser: 'typescript', printWidth: 160, singleQuote: true, trailingComma: 'none' });
  fs.writeFileSync(path.join(OUT, f + '.ts'), t);
  return t.length;
};
const lignesImport = (L, soi, rang) => {
  const par = new Map();
  for (const n of L) {
    const m = ou.get(n);
    if (!m) continue;
    if (FONDS.indexOf(m) > rang) throw new Error(`${soi} utilise ${n}, défini plus loin (${m})`);
    par.set(m, [...(par.get(m) || []), n]);
  }
  return [...par].map(([m, l]) => `import { ${l.join(', ')} } from './${m}';\n`).join('');
};

let total = 0;
for (const [i, f] of FONDS.entries()) {
  const { code } = M.get(f);
  const L = libres(code);
  const inc = L.filter((x) => !GLOBALS.has(x) && !ou.has(x) && x !== 'alea' && x !== 'graine');
  if (inc.length) throw new Error(`${f} : identifiants inconnus : ${inc.join(', ')}`);
  const h = L.includes('alea') || L.includes('graine') ? AIDE : '';
  total += await ecrire(f, entete(f) + h + lignesImport(L, f, i) + annoter(code));
}

/* petits exercices : outils du format séquence d'abord, fonds de notions ensuite */
{
  const mn = new Map();
  const P = new Map(PETITS.map((f) => [f, preparer(f)]));
  for (const [f, { exp }] of P) for (const n of exp) mn.set(n, f);
  for (const f of PETITS) {
    const { code } = P.get(f);
    const L = libres(code).filter((x) => !GLOBALS.has(x));
    const rt = L.filter((x) => RUNTIME.includes(x));
    const ot = L.filter((x) => OUTILS.includes(x));
    const freres = L.filter((x) => !RUNTIME.includes(x) && !OUTILS.includes(x) && mn.has(x) && mn.get(x) !== f);
    const fonds = L.filter((x) => ![...rt, ...ot, ...freres].includes(x) && x !== 'C' && ou.has(x));
    const inc = L.filter((x) => ![...rt, ...ot, ...freres, ...fonds, 'alea', 'MN', 'C'].includes(x));
    if (inc.length) throw new Error(`${f} : identifiants inconnus : ${inc.join(', ')}`);
    const par = {};
    freres.forEach((x) => (par[mn.get(x)] ||= []).push(x));
    total += await ecrire(
      f,
      entete(f) +
        (L.includes('alea') ? `import { alea } from '../../engine/random';\n` : '') +
        `import { ${rt.join(', ')} } from '../runtime';\n` +
        (ot.length ? `import { ${ot.join(', ')} } from '../probas/outils';\n` : '') +
        `import { MN${L.includes('C') ? ', C' : ''} } from '../notions/petits';\n` +
        Object.entries(par).map(([m, l]) => `import { ${l.join(', ')} } from './${m}';\n`).join('') +
        lignesImport(fonds, f, 999) +
        annoter(code)
    );
  }
}
fs.writeFileSync(path.join(OUT, 'index.ts'), entete('*') + [...FONDS, ...PETITS].map((f) => `import './${f}';`).join('\n') + `\nexport { COURSES, G } from './content';\nexport { F } from './brevet';\nexport { NIV } from './niveaux';\nexport { C } from './rappels';\nexport { CF } from './cours';\nexport { EX } from './exos';\nexport { NO } from './pas1';\nexport { FI } from './film';\nexport { ACT } from './act1';\nexport { AP } from './actplus';\nexport { SC } from './schemas';\nexport { LX, LXCH } from './lexique';\n`);
console.log('fonds de notions écrit :', FONDS.length + PETITS.length, 'modules,', Math.round(total / 1024), 'ko');
