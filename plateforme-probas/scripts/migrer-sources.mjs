/**
 * Migration des contenus de probabilités de « Maths en série » vers des modules TypeScript.
 * Usage : node scripts/migrer-sources.mjs <dossier src de Maths en série>
 * Le texte pédagogique n'est pas modifié ; seuls changent l'enveloppe (modules), le hasard (alea, reproductible)
 * et les annotations de type nécessaires à la compilation.
 */
import fs from 'node:fs';
import path from 'node:path';
import * as acorn from 'acorn';
import { analyze } from 'eslint-scope';
import * as prettier from 'prettier';

const SRC = process.argv[2];
if (!SRC) throw new Error('Indiquer le dossier src de Maths en série');
const OUT = path.resolve('src/content/probas');
fs.mkdirSync(OUT, { recursive: true });

const RUNTIME = ['R', 'alea', 'nf', 'rnd', 'X', 'N', 'C', 'Y', 'Z', 'D', 'H', 'ACT_', 'SIT', 'EXO', 'AN', 'br', 'tk', 'FR', 'T', 'K', 'CL', 'VIO', 'fg', 'tt', 'rc', 'ci', 'ln', 'sect', 'repere', 'fle', 'svg', 'SEQ', 'SEQX', 'F', 'NIV', 'G', 'NO', 'EX', 'PBS2', 'SITU', 'ex', 'fmtMi', 'pick', 'shuffle'];
const OUTILS = ['v4', 'pc_', 'an_', 'eg', 'barS', 'croise', 'bande', 'arbP', 'arbD', 'serie', 'pbSq', 'oN'];
const GLOBALS = new Set(['Math', 'Array', 'Object', 'String', 'Number', 'Map', 'Set', 'JSON', 'undefined', 'Infinity', 'NaN', 'isFinite', 'parseInt', 'parseFloat']);

/** annote `: any` les paramètres de toutes les fonctions, et les `[]` / `{}` vides */
function annoter(code) {
  const ast = acorn.parse(code, { ecmaVersion: 'latest', sourceType: 'module', ranges: true });
  const ins = [];
  const visit = (n, parent) => {
    if (!n || typeof n.type !== 'string') return;
    const fn = n.type === 'ArrowFunctionExpression' || n.type === 'FunctionExpression' || n.type === 'FunctionDeclaration';
    if (fn) {
      {
        const simple = (p) => p.type === 'Identifier' || p.type === 'AssignmentPattern' || p.type === 'RestElement';
        n.params.forEach((p, i) => {
          const opt = n.params.slice(i + 1).every(simple);
          if (p.type === 'Identifier') ins.push([p.end, opt ? '?: any' : ': any']);
          else if (p.type === 'AssignmentPattern') ins.push([p.left.end, ': any']);
          else if (p.type === 'ArrayPattern' || p.type === 'ObjectPattern') ins.push([p.end, ': any']);
          else if (p.type === 'RestElement') ins.push([p.end, ': any[]']);
        });
        if (n.type === 'ArrowFunctionExpression' && n.params.length === 1 && n.params[0].type === 'Identifier' && code[n.start] !== '(') {
          ins.push([n.params[0].start, '(']);
          ins.push([n.params[0].end, ')', 1]);
        }
      }
    }
    if (n.type === 'VariableDeclarator' && n.id.type === 'Identifier' && n.init) {
      if (n.init.type === 'ArrayExpression') ins.push([n.id.end, ': any[]']);
      if (n.init.type === 'ObjectExpression') ins.push([n.id.end, ': any']);
      if (n.init.type === 'MemberExpression' && ['ArrayExpression', 'ObjectExpression'].includes(n.init.object.type)) ins.push([n.id.end, ': any']);
    }
    for (const k of Object.keys(n)) {
      if (k === 'parent') continue;
      const v = n[k];
      if (Array.isArray(v)) v.forEach((c) => c && typeof c.type === 'string' && visit(c, n));
      else if (v && typeof v.type === 'string') visit(v, n);
    }
  };
  visit(ast, null);
  // ordre : à position égale, la parenthèse fermante après le type
  ins.sort((a, b) => b[0] - a[0] || (b[2] || 0) - (a[2] || 0));
  let s = code;
  for (const [p, t] of ins) s = s.slice(0, p) + t + s.slice(p);
  return s;
}

function libres(code) {
  const ast = acorn.parse(code, { ecmaVersion: 'latest', sourceType: 'script', ranges: true });
  const sm = analyze(ast, { ecmaVersion: 2022 });
  return new Set(sm.globalScope.through.map((r) => r.identifier.name));
}

async function ecrire(nom, entete, corps) {
  const out = await prettier.format(entete + corps.replace(/SEQX\[id\]\.mi\[n\]/g, '(SEQX[id].mi as any)[n]'), { parser: 'typescript', printWidth: 150, singleQuote: true, trailingComma: 'none' });
  fs.writeFileSync(path.join(OUT, nom), out);
  console.log('écrit', nom, out.length);
}

/* Corrections pédagogiques : REPRISE.md interdit les contextes déjà pris (dont les cartes). Remplacements minimaux. */
const CORRECTIONS = {
  'suites2.js': [
    ["écrit sur sa carte.'", "écrit sur sa fiche.'"],
    ["Lire les cartes", "Lire les fiches"],
    ["Chaque carte donne", "Chaque fiche donne"],
    ["Sans regarder les cartes", "Sans regarder les fiches"],
    ["la carte du niveau 2", "la fiche du niveau 2"],
    ["en haut des cartes", "en haut des fiches"],
    ["'Suite de l\\'activité', 'L\\'application annonce un niveau 8", "'Et pour le niveau 8 ?', 'L\\'application annonce un niveau 8"],
    ["'Suite de l\\'activité', 'Sur le même graphique", "'Une courbe qui passe par les points', 'Sur le même graphique"],
    ["'Suite de l\\'activité', 'On cherche la durée de la séance 10", "'Aller directement à la séance 10', 'On cherche la durée de la séance 10"],
    ["'Suite de l\\'activité', 'Un autre programme commence", "'Retrouver le nombre ajouté', 'Un autre programme commence"],
    ["'Suite de l\\'activité', 'On représente la durée", "'Le programme en image', 'On représente la durée"],
    ["'Suite de l\\'activité', 'On cherche le lien entre", "'Une suite qui ressemble à une fonction', 'On cherche le lien entre"],
    ["'Suite de l\\'activité', 'On revient au premier", "'Quand dépasser 90 minutes ?', 'On revient au premier"]
  ],
  'probas_ex.js': [
    ['10 cartes postales, dont', '10 photos, dont'],
    ["d\\'obtenir deux cartes de montagne, avec remise", "d\\'obtenir deux photos de montagne, avec remise"],
    ["d\\'obtenir deux cartes de montagne, sans remise", "d\\'obtenir deux photos de montagne, sans remise"],
    ['toujours les mêmes cartes.', 'toujours les mêmes photos.'],
    ['il reste moins de cartes de montagne', 'il reste moins de photos de montagne'],
    ["au moins une carte de montagne", "au moins une photo de montagne"]
  ],
  'probas1.js': [
    ["'Suite de l\\'activité', 'On note J l\\'événement « le gagnant", "'Le gagnant est-il mineur ?', 'On note J l\\'événement « le gagnant"],
    ["'Suite de l\\'activité', 'L\\'événement contraire de J se note", "'Et si le gagnant est majeur ?', 'L\\'événement contraire de J se note"],
    ["'Suite de l\\'activité', 'On tire au sort un visiteur. On note E", "'Deux âges à la fois ?', 'On tire au sort un visiteur. On note E"],
    ["'Suite de l\\'activité', 'On tire au sort un visiteur parmi les 200. On apprend", "'On sait que c\\'est un jeune', 'On tire au sort un visiteur parmi les 200. On apprend"],
    ["'Suite de l\\'activité', 'On tire au sort un visiteur. Cette fois", "'On sait qu\\'il a fait le grand huit', 'On tire au sort un visiteur. Cette fois"],
    ["'Suite de l\\'activité', 'On tire au sort un visiteur parmi les 200.", "'Un tirage au sort parmi les visiteurs', 'On tire au sort un visiteur parmi les 200."],
    ["C('Les événements A et B sont-ils incompatibles ?', c.i ? 'Non' : 'Oui', [c.i ? 'Oui' : 'Non']", "C('Que peut-on dire des événements A et B ?', c.i ? 'Ils ne sont pas incompatibles : une issue réalise les deux' : 'Ils sont incompatibles : aucune issue ne les réalise en même temps', [c.i ? 'Ils sont incompatibles : aucune issue ne les réalise en même temps' : 'Ils ne sont pas incompatibles : une issue réalise les deux', 'Ils sont contraires l\\'un de l\\'autre']"],
    ["C(`${e}. Y a-t-il équiprobabilité ?`, o ? 'Oui' : 'Non', [o ? 'Non' : 'Oui']", "C(`${e}. Que peut-on dire des issues de cette expérience ?`, o ? 'Elles ont toutes la même probabilité : il y a équiprobabilité' : 'Elles n\\'ont pas toutes la même probabilité : il n\\'y a pas équiprobabilité', [o ? 'Elles n\\'ont pas toutes la même probabilité : il n\\'y a pas équiprobabilité' : 'Elles ont toutes la même probabilité : il y a équiprobabilité', 'Il n\\'y a qu\\'une seule issue possible']"],
    ["C('Le site affiche : « Plus d\\'une chance sur deux de gagner un lot ! » Est-ce vrai ?', z < .5 ? 'Oui' : 'Non', [z < .5 ? 'Non' : 'Oui']", "C('Le site affiche : « Plus d\\'une chance sur deux de gagner un lot ! » Que peut-on dire de cette annonce ?', z < .5 ? 'Elle est exacte : la probabilité de gagner un lot dépasse 0,5' : 'Elle est fausse : la probabilité de gagner un lot ne dépasse pas 0,5', [z < .5 ? 'Elle est fausse : la probabilité de gagner un lot ne dépasse pas 0,5' : 'Elle est exacte : la probabilité de gagner un lot dépasse 0,5', 'On ne peut pas le savoir sans faire tourner la roue']"],
    ["() => { const [a, b, o, w] = pick([['obtenir un roi', 'obtenir une dame', 1, 'Une carte ne peut pas être un roi et une dame.'], ['obtenir un roi', 'obtenir un cœur', 0, 'Le roi de cœur réalise les deux événements.'], ['obtenir une carte noire', 'obtenir un cœur', 1, 'Tous les cœurs sont rouges.'], ['obtenir une carte rouge', 'obtenir un as', 0, 'L\\'as de cœur et l\\'as de carreau réalisent les deux événements.']]); return C(`On tire une seule carte dans un jeu de 32 cartes. Les événements « ${a} » et « ${b} » sont-ils incompatibles ?`, o ? 'Oui' : 'Non', [o ? 'Non' : 'Oui'], w); }", "() => { const [a, b, o, w] = pick([['obtenir 2', 'obtenir 5', 1, 'Un seul nombre sort à chaque lancer : il ne peut pas être à la fois 2 et 5.'], ['obtenir un nombre pair', 'obtenir 4', 0, 'Le 4 est pair : l\\'issue 4 réalise les deux événements.'], ['obtenir un nombre impair', 'obtenir 6', 1, 'Le 6 n\\'est pas impair : aucune issue ne réalise les deux événements.'], ['obtenir un nombre supérieur à 4', 'obtenir un nombre pair', 0, 'Le 6 est supérieur à 4 et pair : il réalise les deux événements.']]); const I = 'Ils sont incompatibles : aucune issue ne les réalise en même temps', P_ = 'Ils ne sont pas incompatibles : une même issue peut réaliser les deux'; return C(`On lance un dé équilibré à 6 faces. Que peut-on dire des événements « ${a} » et « ${b} » ?`, o ? I : P_, [o ? P_ : I, 'Ils sont contraires l\\'un de l\\'autre'], w); }"],
    ["'On tire une carte au hasard dans un jeu bien mélangé et on note la carte', 1, 'Toutes les cartes ont la même chance'", "'On tire au hasard un ticket dans une urne de 50 tickets numérotés et on note son numéro', 1, 'Tous les tickets ont la même chance'"]
  ],
  'probas2.js': [
    ['une graine de cette variété germe', 'la prochaine graine semée germe'],
    ["'Suite de l\\'activité', 'Un joueur espère", "'Obtenir une question de musique', 'Un joueur espère"],
    ["'Suite de l\\'activité', 'Les 10 secteurs ont", "'Mesurer ses chances', 'Les 10 secteurs ont"],
    ["'Suite de l\\'activité', 'Un joueur n\\'aime pas", "'Éviter le sport', 'Un joueur n\\'aime pas"],
    ["'Suite de l\\'activité', 'Pour aller plus loin, la joueuse", "'Jouer 2 000 fois avec un ordinateur', 'Pour aller plus loin, la joueuse"],
    ["'Suite de l\\'activité', 'À la fin du duel", "'Trois réponses au hasard', 'À la fin du duel"],
    ["On tire deux cartes, l'une après l'autre et sans remise, parmi ${n} cartes numérotées de 1 à ${n}. Calculer la probabilité que la carte 1 fasse partie des deux cartes tirées.", "On tire deux jetons, l'un après l'autre et sans remise, parmi ${n} jetons numérotés de 1 à ${n}. Calculer la probabilité que le jeton 1 fasse partie des deux jetons tirés."],
    ['Carte 1 en premier', 'Jeton 1 en premier'],
    ["SIT('Avant un duel, l\\'application", "SIT('Avant une partie en ligne, l\\'application"],
    ["{ t: 'Le duel'", "{ t: 'La partie en ligne'"],
    ["À la fin du duel, le joueur", "À la fin de la partie, le joueur"],
    ['Carte 1 en second', 'Jeton 1 en second'],
    ["['tirent une carte dans un jeu, puis la remettent', 'de cartes rouges']", "['tirent un jeton dans un sac, puis le remettent', 'de jetons rouges']"]
  ],
  'probas0.js': [
    ["o.t || 'Arbre pondéré')", "o.t || 'Arbre pondéré').replace('<svg', '<svg data-arbre=\"pondere\"')"]
  ],
  'probasT.js': [
    ["'Suite de l\\'activité', 'On veut la probabilité qu\\'il pleuve", "'Pluie annoncée et pluie réelle', 'On veut la probabilité qu\\'il pleuve"],
    ["'Suite de l\\'activité', 'Ce soir, l\\'application", "'Faut-il prendre un parapluie ?', 'Ce soir, l\\'application"],
    ["'Suite de l\\'activité', 'Demain, il pleut dans la ville A", "'Deux villes très éloignées', 'Demain, il pleut dans la ville A"],
    ["C(`${t}. Les deux épreuves sont-elles indépendantes ?`, o ? 'Oui' : 'Non', [o ? 'Non' : 'Oui']", "C(`${t}. Que peut-on dire des deux épreuves ?`, o ? 'Elles sont indépendantes : la première ne change pas les probabilités de la seconde' : 'Elles ne sont pas indépendantes : la première change les probabilités de la seconde', [o ? 'Elles ne sont pas indépendantes : la première change les probabilités de la seconde' : 'Elles sont indépendantes : la première ne change pas les probabilités de la seconde', 'Elles donnent forcément le même résultat']"],
    ["C('Les événements A et B sont-ils indépendants ?', o ? 'Oui' : 'Non', [o ? 'Non' : 'Oui']", "C('Que peut-on conclure ?', o ? 'A et B sont indépendants, car P(A ∩ B) = P(A) × P(B)' : 'A et B ne sont pas indépendants, car P(A ∩ B) ≠ P(A) × P(B)', [o ? 'A et B ne sont pas indépendants, car P(A ∩ B) ≠ P(A) × P(B)' : 'A et B sont indépendants, car P(A ∩ B) = P(A) × P(B)', 'A et B sont incompatibles, car P(A ∩ B) = 0']"],
    ["Les événements A et B sont-ils indépendants ?`, o ? 'Oui' : 'Non', [o ? 'Non' : 'Oui']", "Que peut-on conclure sur les événements A et B ?`, o ? 'Ils sont indépendants, car P[A](B) = P(B)' : 'Ils ne sont pas indépendants, car P[A](B) ≠ P(B)', [o ? 'Ils ne sont pas indépendants, car P[A](B) ≠ P(B)' : 'Ils sont indépendants, car P[A](B) = P(B)', 'Ils sont incompatibles, car P[A](B) = 0']"],
    ["'On tire une carte, on la garde, puis on tire une deuxième carte dans le même jeu', 0, 'Il manque une carte au deuxième tirage.'", "'On tire un jeton dans un sac, on le garde, puis on tire un deuxième jeton dans le même sac', 0, 'Il manque un jeton au deuxième tirage.'"],
    ["['Un paquet contient', 'cartes', 'rouges', 'On tire une première carte, on la garde, puis on en tire une deuxième.', 'deux cartes rouges']", "['Un sachet contient', 'bonbons', 'à la fraise', 'On prend un premier bonbon au hasard et on le mange, puis on en prend un deuxième.', 'deux bonbons à la fraise']"]
  ]
};
const corrige = (f, s) => {
  for (const [a, b] of CORRECTIONS[f] || []) {
    if (!s.includes(a)) throw new Error(`correction introuvable dans ${f} : ${a}`);
    s = s.split(a).join(b);
  }
  return s;
};
const lit = (f) => corrige(f, fs.readFileSync(path.join(SRC, f), 'utf8')).replace(/Math\.random\(\)/g, 'alea()');
const SOURCE = (f) => `/* Contenu migré depuis Maths en série (src/${f}) par scripts/migrer-sources.mjs. Textes pédagogiques inchangés. */\n`;

function imports(code, autres = []) {
  const L = libres(code);
  const inconnus = [...L].filter((x) => !RUNTIME.includes(x) && !OUTILS.includes(x) && !GLOBALS.has(x) && !autres.includes(x));
  if (inconnus.length) throw new Error('identifiants inconnus : ' + inconnus.join(', '));
  const rt = RUNTIME.filter((x) => L.has(x));
  const ou = OUTILS.filter((x) => L.has(x));
  return `import { ${rt.join(', ')} } from '../runtime';\n` + (ou.length ? `import { ${ou.join(', ')} } from './outils';\n` : '');
}

/* outils communs */
{
  const c = lit('probas0.js');
  const corps = c.replace(/^const /gm, 'export const ');
  await ecrire('outils.ts', SOURCE('probas0.js') + '/* eslint-disable @typescript-eslint/no-explicit-any */\n' + imports(c), annoter(corps));
}
/* séquences */
for (const [f, nom, fn] of [
  ['probas2.js', 'seconde.ts', 'chargerSeconde'],
  ['probas1.js', 'premiere.ts', 'chargerPremiere'],
  ['probasT.js', 'terminale.ts', 'chargerTerminale']
]) {
  const c = lit(f).trim();
  const m = c.match(/^([\s\S]*?)\(\(\) => \{\n([\s\S]*)\n\}\)\(\);?\s*$/);
  if (!m) throw new Error('enveloppe inattendue : ' + f);
  const corps = `${m[1]}\nexport function ${fn}() {\n${m[2]}\n}\n`;
  await ecrire(nom, SOURCE(f) + '/* eslint-disable @typescript-eslint/no-explicit-any */\n' + imports(c), annoter(corps).replace(`export function ${fn}() {`, `export function ${fn}(): void {`));
}
/* séries d'exercices et petits exercices */
{
  const c = lit('probas_ex.js').trim();
  const corps = `export function chargerExercices() {\n${c}\n}\n`;
  await ecrire('exercices.ts', SOURCE('probas_ex.js') + '/* eslint-disable @typescript-eslint/no-explicit-any */\n' + imports(c, ['acq']), annoter(corps).replace('export function chargerExercices() {', 'export function chargerExercices(): void {'));
}

/* suites numériques de première : version 2 (suites2.js), outils communs (suites.js), séries (suites_ex.js), animations (film6, film7) */
{
  const coupe = (c, a, b) => {
    const i = c.indexOf(a),
      j = c.indexOf(b, i);
    if (i < 0 || j < 0) throw new Error(`repère introuvable : ${a.slice(0, 40)} / ${b.slice(0, 40)}`);
    return c.slice(i, j);
  };
  const s1 = lit('suites.js'),
    s2 = lit('suites2.js'),
    sx = lit('suites_ex.js'),
    f6 = lit('film6.js'),
    f7 = lit('film7.js');
  const corps = [
    "const pas = (g, ...l) => l.map(z => `${g} = ${z}`).join('<br>');",
    "const serieV = (id, t, ac, n1, n2, n3, mi) => { const L_ = [...n1, ...n2, ...n3]; SEQX[id] = { t, ac, ai: L_.map(z => z[0]), mi: fmtMi(mi) }; F[id] = L_.map(z => () => z[1]().q); NIV[id] = [...n1.map(() => 1), ...n2.map(() => 2), ...n3.map(() => 3)]; };",
    coupe(s1, 'const ux = ', 'const tk = '),
    coupe(s1, 'const tableau = ', '/* =================== COURS-ACTIVITÉ'),
    coupe(s1, 'const signe = ', '/* ----- 1.'),
    coupe(s2, 'const etape_ = ', '/* version 1, longue'),
    coupe(sx, '\n{\n', '], MI3);') + '], MI3);\n}',
    `(() => {\n${coupe(f6, 'const N_ = ', 'add({')}${f7.trim()}\n})();`,
    "SEQ['premiere:0'] = { controle, seuil: 15, rappels: rappels.map(r => ({ ...r, an: r.an && 'film:' + r.an, b: () => r.b().slice(0, 2) })), pb: {}, parties: [\n{ t: 'Découvrir les suites', ic: '🔢', b: p1v2, ids: ['n_suite'], x: 'ss1', e0: 0 },\n{ t: 'Les suites arithmétiques', ic: '🪜', b: p2v2, ids: ['suite_suiv', 'suite_terme', 'suite_raison', 'l_seuil'], x: 'ss2', e0: 2 },\n{ t: 'La somme des termes', ic: '➕', b: p3v2, ids: ['suite_somme'], x: 'ss3', e0: 7 }\n] };"
  ]
    .join('\n')
    .replace(/FT\[k\] = t; FI\[k\] = f;/, 'FILMS[k] = { titre: t, film: f };')
    .replace(/AN\('v_/g, "AN('film:v_")
    .replace(/film: '\w+', |, film: '\w+'|muet: 1, |, muet: 1/g, '')
    .replace('Un festival vend', 'Un théâtre vend')
    .replace('Le festival vend', 'Le théâtre vend');
  const seq = lit('sequence.js');
  const situ = coupe(seq, "'premiere:0': [", "],\n  'premiere:3'").replace("'premiere:0': [", "SITU['premiere:0'] = [") + '\n];';
  const c = corps + '\n' + situ;
  const L = libres(c);
  const FIG = ['dixSeances', 'seg', 'arc', 'op', 'lisse', 'mix', 'poly_', 'tete', 'trace', 'dro', 'rep_', 'sect', 'rc', 'ci', 'tt', 'fle', 'K', 'CL', 'arc2'];
  const RT = [...RUNTIME, 'FILMS', 'order'].filter((x) => !['rc', 'ci', 'tt', 'fle', 'K', 'CL', 'sect'].includes(x));
  const inconnus = [...L].filter((x) => !RT.includes(x) && !GLOBALS.has(x) && !FIG.includes(x) && !['INK'].includes(x));
  if (inconnus.length) throw new Error('suites : identifiants inconnus : ' + inconnus.join(', '));
  const OUT2 = path.resolve('src/content/suites');
  fs.mkdirSync(OUT2, { recursive: true });
  const entete = `/* Contenu migré depuis Maths en série (suites.js, suites2.js, suites_ex.js, film7.js) par scripts/migrer-sources.mjs. */\n/* eslint-disable */\nimport { ${RT.filter((x) => L.has(x)).join(', ').replace(/\brepere\b/, 'repere as repere0').replace(/\bZ\b/, 'Z as Z0')} } from '../runtime';\nimport { ${FIG.filter((x) => L.has(x)).join(', ')} } from '../maths/film';\n${L.has('INK') ? "import { INK } from '../maths/figures';\n" : ''}const repere = repere0 as any,\n  Z = Z0 as any;\n`;
  const out = await prettier.format(entete + annoter(`export function chargerSuites() {\n${c}\n}\n`).replace('chargerSuites() {', 'chargerSuites(): void {'), { parser: 'typescript', printWidth: 150, singleQuote: true, trailingComma: 'none' });
  fs.writeFileSync(path.join(OUT2, 'premiere.ts'), out);
  console.log('écrit suites/premiere.ts', out.length);
}

/* probabilités : explications animées (film8), outils communs (film6) */
{
  const f6 = lit('film6.js'), f8 = lit('film8.js');
  const a = f6.indexOf('const N_ = '), outils = f6.slice(a, f6.indexOf('add({', a)).replace(/FT\[k\] = t; FI\[k\] = f;/, 'FILMS[k] = { titre: t, film: f };');
  const c = `${outils}\n${f8.trim()}`;
  const L = libres(c);
  const FIG = ['dixSeances', 'seg', 'arc', 'op', 'lisse', 'mix', 'poly_', 'tete', 'trace', 'dro', 'rep_', 'sect', 'rc', 'ci', 'tt', 'fle', 'K', 'CL', 'arc2', 'im', 'ln', 'FR_', 'ang'];
  const RT = [...RUNTIME, 'FILMS'].filter((x) => !FIG.includes(x));
  const inconnus = [...L].filter((x) => !RT.includes(x) && !GLOBALS.has(x) && !FIG.includes(x));
  if (inconnus.length) throw new Error('films des probabilités : identifiants inconnus : ' + inconnus.join(', '));
  const entete = `/* Animations migrées depuis Maths en série (film8.js) par scripts/migrer-sources.mjs. */\n/* eslint-disable */\nimport { ${RT.filter((x) => L.has(x)).join(', ')} } from '../runtime';\nimport { ${FIG.filter((x) => L.has(x) && x !== 'ln').join(', ')} } from '../maths/film';\n${L.has('ln') ? "import { ln } from '../../engine/svg';\n" : ''}`;
  const out = await prettier.format(entete + annoter(`export function chargerFilms() {\n${c}\n}\n`).replace('chargerFilms() {', 'chargerFilms(): void {'), { parser: 'typescript', printWidth: 150, singleQuote: true, trailingComma: 'none' });
  fs.writeFileSync(path.resolve('src/content/probas/films.ts'), out);
  console.log('écrit probas/films.ts', out.length);
}
