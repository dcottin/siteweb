/** Corrections de contenu appliquées au fonds de notions pendant la migration : [texte d'origine, remplacement]. */
export const CORRECTIONS = {
  // capital multiple de 1 200 : les intérêts sur quelques mois tombent juste, l'égalité écrite est exacte
  lyc2: [['const c = R(2, 9) * 1000, m = pick([3, 4, 6]), t = pick([2, 3, 4]), q = pr()', 'const c = R(2, 9) * 1200, m = pick([3, 4, 6]), t = pick([2, 3, 4]), q = pr()']],
  vary: [["(a.form.fmt === 'juge') - (b.form.fmt === 'juge')", "+(a.form.fmt === 'juge') - +(b.form.fmt === 'juge')"]],
  // les cases attendaient un texte libre : formule écrite, puis valeurs à calculer
  lyc4: [[
    'Quelle est la troisième coordonnée ? On calcule ${nf(B[2])} − ${P(A[2])}.',
    'Quelle est la troisième coordonnée ?'
  ], [
    "row(`S = ${z.a} × ${f.fr([`1 − ${z.q}^{${z.n}}`], [`1 − ${z.q}`])}`, `S = ${f(z.S)}`)",
    "row(`S = ${z.a} × {1 − ${z.q}^{${z.n}}|1 − ${z.q}} = ${z.a} × ${f.fr(1 - z.q ** z.n, 1 - z.q)}`, `S = ${f(z.S)}`)"
  ]],
  // nom de l'axe vertical écrit à droite de la flèche, sans la recouvrir
  act5: [['La balance est réparée. Trouver la masse qui coûte 20 €.', 'La balance est réparée : une même masse donne maintenant toujours le même prix. Trouver la masse qui coûte 20 €.']],
  film: [['tt(ay + 14, Y(y1) - 4, yn, K[0], 13)', "tt(ay + 11, Y(y1) - 4, yn, K[0], 13, 1, 'start')"]],
  // patron réduit pour ne pas toucher les graduations
  vis3: [['return patron(v) + r.g', 'return `<g transform="translate(-6 14) scale(.86)">${patron(v)}</g>` + r.g']],
  // contextes déjà pris dans les séquences de Dc (coffre, cartes, camping) remplacés
  col2: [
    ["Un coffre s\\'ouvre avec trois nombres.", "Un cadenas s\\'ouvre avec trois nombres."],
    ['Le code du coffre est', 'Le code du cadenas est'],
    ["trois planches ?', 'Oui', ['Non'], `", "trois planches ?', `Oui, car ${nf(c / 10)} < ${nf(z2((a + b) / 10))}`, [`Non, car ${nf(c / 10)} > ${nf(b / 10)}`, 'Oui, car trois planches suffisent toujours'], `"],
    ["encore former un triangle ?`, 'Non', ['Oui'], `", "encore former un triangle ?`, 'Non, les deux planches les plus courtes ne se rejoignent pas', ['Oui, car il reste trois planches', 'Oui, mais le triangle est plus petit'], `"]
  ],
  niveaux: [[
    "'non', ['oui', 'on ne peut pas savoir'], 'À la même vitesse",
    "'Non, car 10 km demandent plus de 10 fois 5 minutes.', ['Oui, car la durée augmente avec la distance.', 'Oui, car la vitesse reste la même.'], 'À la même vitesse"
  ], ['une tente de camping à toit triangulaire', 'une tente à toit triangulaire'], ['une carte à jouer retournée tête en bas', 'la lettre S, identique après un demi-tour']],
  pbcollege: [["Un coffre s'ouvre avec un code.", "Un cadenas s'ouvre avec un code."], ['qui ouvre le coffre parmi', 'qui ouvre la vitrine parmi']],
  vis4: [['Une pile de cartes', 'Une pile de feuilles'], ["Une carte à jouer a une épaisseur de 0,1 mm. On empile les cartes d\\'un grand jeu.", "Une feuille de papier a une épaisseur de 0,1 mm. On empile des feuilles."], [/act: \{ t: 'Une pile de feuilles'[^]*?80 feuilles/, (z) => z.replace(/Cartes/g, 'Feuilles').replace(/cartes/g, 'feuilles')]],
  vis5: [["t: 'Tourner une carte'", "t: 'Tourner un motif'"], ["Sur une carte à jouer, la figure du haut se retrouve en bas, à l\\'envers. Ainsi, la carte se lit dans les deux sens.", "Sur une étiquette, le motif du haut se retrouve en bas, à l\\'envers. Ainsi, l\\'étiquette se lit dans les deux sens."]],
  // rédaction
  nomi6: [['Une calculatrice affiche', 'Le ticket de caisse affiche']],
  vis1: [['À partir de 7 séances, la barre bleue est plus courte.', 'À partir de 7 séances, la carte est moins chère.'], ['Sur la calculatrice, (−3)^{2} = §', '(−3)^{2} = §']],
  vis2: [['Quelle est la hauteur ? Sous le centre, elle est négative.', 'Sous le centre, la hauteur est négative. Quelle est la hauteur ?']],
  brevet: [[
    "'non', ['oui', 'on ne peut pas savoir'], `Pour ${n * 2} tickets",
    "`Non, car le prix de ${n * 2} tickets n'est pas le double du prix de ${n} tickets.`, ['Oui, car le prix augmente avec le nombre de tickets.', `Oui, car ${n * 2} est le double de ${n}.`], `Pour ${n * 2} tickets"
  ]],
  col1: [["['Oui', 'Oui, il serait équilatéral']", "['Oui, car les deux côtés sont égaux', 'Oui, il serait équilatéral']"]],
  act3: [['À ce rythme, combien de défauts la machine A aurait-elle sur 100 pièces ?', 'La machine A garde la même proportion. Régler son nombre de défauts sur 100 pièces.']],
  vis7: [
    ['Régler ce côté pour que les deux pièces aient les mêmes angles. Les deux autres côtés mesurent 6 cm et 7,5 cm.', 'Deux côtés de la grande pièce mesurent 6 cm et 7,5 cm. Régler le troisième côté pour que les deux pièces aient les mêmes angles.'],
    ['Le message complet arrive : 30° Nord et 30° Ouest. Placer le voilier. Une longitude Ouest est notée avec un signe moins.', 'Le message complet arrive : 30° Nord et 30° Ouest. Une longitude Ouest est notée avec un signe moins. Placer le voilier.'],
    ['On garde la valeur de π dans la calculatrice et', 'On garde la valeur exacte de π et']],
  exos: [["ok ? 'Oui' : 'Non', ['Oui', 'Non'], `${nf(L)}", "`${ok ? 'Oui, il reste' : 'Non, il manque'} ${nf(rnd(Math.abs(L - c), 2))} m`, [`${ok ? 'Non, il manque' : 'Oui, il reste'} ${nf(rnd(Math.abs(L - c), 2))} m`, `Oui, il reste ${nf(L)} m`], `${nf(L)}"]],
  // aucun nombre négatif en 6e : l'opération contraire est écrite en mots
  pas3: [["[`− ${b}`, `+ ${b}`, `× ${b}`]", "[`soustraire ${b}`, `ajouter ${b}`, `multiplier par ${b}`]"]]
};
/**
 * 3e, expériences à deux épreuves : aucune probabilité sur les branches d'un arbre et aucun produit de probabilités avant
 * la Terminale. Les résultats sont écrits dans un arbre ou un tableau, puis comptés.
 */
const DEUX = {
  nouveau: [
    [/return M\(`Un premier sac contient \$\{a\}[^\n]*?\); \}/, () => "return M(`Un premier sac contient ${a} ${a > 1 ? 'boules rouges' : 'boule rouge'} et ${b} boules bleues. Un second sac contient ${c} ${c > 1 ? 'boules rouges' : 'boule rouge'} et ${d} boules bleues. On tire une boule dans chaque sac. Compléter pour obtenir deux boules rouges.`, f => row(`tirages possibles : ${n} × ${m} = ${f(n * m)}`, `tirages favorables : ${a} × ${c} = ${f(a * c)}`, `probabilité : ${FR(f(a * c, { w: 3 }), f(n * m, { w: 3 }))}`), `Chaque boule du premier sac peut être suivie de chaque boule du second : ${n} × ${m} = ${n * m} tirages possibles.<br>Chaque boule rouge du premier sac peut être suivie de chaque boule rouge du second : ${a} × ${c} = ${a * c} ${a * c > 1 ? 'tirages favorables' : 'tirage favorable'}.`); }"],
    [/l => \{ const p = pick\(\[\.2, \.3, \.4, \.6, \.7, \.8\]\); return num\(`Au tir à l'arc[^\n]*/, () => "l => { const s = pick([2, 3, 4, 5, 6, 7, 8]), k = 4 - Math.abs(s - 5); return frac(`On lance deux dés équilibrés à quatre faces, numérotées de 1 à 4. Quelle est la probabilité que la somme soit égale à ${s} ?`, k, 16, `4 × 4 = 16 résultats possibles.<br>${k} ${k > 1 ? 'résultats donnent' : 'résultat donne'} la somme ${s}.`); },"],
    [/l => \{ const p = pick\(\[\.1, \.2, \.5, \.3\]\); return M\(`Une machine tombe[^\n]*/, () => "l => { const n = pick([3, 4, 5, 6]); return M(`Un cadenas a un code de deux chiffres. Chaque chiffre va de 1 à ${n}. On compose un code au hasard. Compléter.`, f => row(`codes possibles : ${f(n * n)}`, `codes avec deux chiffres identiques : ${f(n)}`, `codes avec deux chiffres différents : ${f(n * n - n)}`), `${n} × ${n} = ${n * n} codes possibles<br>Chiffres identiques : 11, 22… jusqu'à ${n}${n}, soit ${n} codes<br>${n * n} − ${n} = ${n * n - n}`); },"],
    [/'Le long d\\'un chemin de l\\'arbre, on \{\{multiplie les probabilités\}\}\.'/, () => "'Quand tous les résultats ont la même chance, on compte {{les résultats favorables}}, puis on divise par le nombre total de résultats.'"],
    [/`Premier lancer : \$\{FR\(1, 2\)\}`, `Second lancer : \$\{FR\(1, 2\)\}`, `\$\{FR\(1, 2\)\} × \$\{FR\(1, 2\)\} = \$\{FR\(1, 4\)\}`/, () => "'Résultats possibles : PP, PF, FP et FF, soit 4 résultats', 'Résultat favorable : PP, soit 1 résultat', `Probabilité : ${FR(1, 4)}`"],
    [/\[s\(`Premier sac : \$\{FR\('§', n\)\}`[^\n]*?\]\]; \}/, () => "[s(`[[${n}]] × [[${m}]] = § tirages possibles`, 'Chaque boule du premier sac peut être suivie de chaque boule du second. Combien de tirages sont possibles ?', n * m, 'Multiplier le nombre de boules du premier sac par celui du second.'), s(`[[${a}]] × [[${c}]] = § ${a * c > 1 ? 'tirages favorables' : 'tirage favorable'}`, 'Combien de tirages donnent deux boules rouges ?', a * c, 'Chaque boule rouge du premier sac peut être suivie de chaque boule rouge du second.'), s(`Probabilité : ${FR(`[[${a * c}]]`, '§')}`, 'Quel est le dénominateur de la probabilité ?', n * m, 'C\\'est le nombre de tirages possibles.')]]; }"],
    [/\['Le long d\\'un chemin, on additionne les probabilités\.', 'On les multiplie\.'\]/, () => "['Avec une pièce et un dé à six faces, il y a 8 résultats possibles.', 'Chaque côté de la pièce peut être suivi de 6 nombres : 2 × 6 = 12.']"],
    [/\['Dessiner l\\'arbre des deux épreuves'[^\]]*\]/, () => "['Dessiner l\\'arbre ou le tableau des deux épreuves', 'Compter tous les résultats possibles', 'Compter les résultats favorables', 'Écrire la fraction : résultats favorables sur résultats possibles']"]
  ],
  nomi4: [
    [/X\('Donner les probabilités pour un tirage\.'[^]*?C\('Pourquoi les deux tirages sont-ils indépendants \?'[^\n]*/, () => "X('Compter les résultats possibles pour les deux tirages.', f => [`5 × 5 = ${f(25)}`], 'Chaque jeton du premier tirage peut être suivi de chaque jeton du second.'),\n  X('Calculer la probabilité de tirer deux jetons rouges.', f => [`Résultats favorables : ${r} × ${r} = ${f(r * r)}`, `Probabilité : {${f(r * r)}|25}`], 'Chaque jeton rouge du premier tirage peut être suivi de chaque jeton rouge du second.'),\n  X('Calculer la probabilité de tirer un jeton rouge, puis un jeton vert.', f => [`Résultats favorables : ${r} × ${b} = ${f(r * b)}`, `Probabilité : {${f(r * b)}|25}`], 'Chaque jeton rouge du premier tirage peut être suivi de chaque jeton vert du second.'),\n  C('Pourquoi y a-t-il encore 5 jetons au second tirage ?', 'Le premier jeton est remis dans la boîte', ['Les jetons ont des couleurs différentes', 'On tire deux jetons', 'Il y a un nombre impair de jetons'], 'Le contenu de la boîte est le même pour les deux tirages.')]; },"]
  ],
  pbcollege: [
    [/H\(M\('Écrire les probabilités de réussir chaque épreuve\.'[^\n]*/, () => "H(num('Un résultat est formé d\\'un secteur et d\\'une clé. Combien de résultats sont possibles ?', n * m, `${n} × ${m} = ${n * m}`), 'Chaque secteur peut être suivi de chaque clé.'),"],
    [/`\$\{FR\(a, n\)\} × \$\{FR\(1, m\)\} = \$\{FR\(a, n \* m\)\}`\), 'Multiplier le long du chemin\.'/, () => "`${a} ${a > 1 ? 'secteurs verts' : 'secteur vert'} et une seule bonne clé : ${a} ${a > 1 ? 'résultats favorables' : 'résultat favorable'} sur ${n * m}`), 'Compter les résultats formés d\\'un secteur vert et de la bonne clé.'"]
  ],
  film4: [
    [/(?<=n_deux: [^\n]*?)pr_\(82, 60[^\n]*?pr_\(192, 168, p\(2\), K\[2\]\) \+/, () => "[0, 1, 2, 3].map(k => op(p(2, k * .22, k * .22 + .2), ci(326, N[k + 3][1], 10, k || !h ? K[2] : K[3]) + tt(326, N[k + 3][1] + 5, k + 1, '#fff', 13))).join('') +"],
    [/(?<=n_deux: [^\n]*?), pr_ = \(x, y, o, c\) => fsv\(x, y - 6, 1, 2, c, 12, o\)/, () => ''],
    [/\['\[a:\{1\|2\}:2\] sur chaque branche'[^\n]*/, () => "['[b:4:2] résultats', 'La pièce est équilibrée : ces <2:4 résultats> ont la même chance.'],"],
    [/\['\[a:\{1\|2\}:3\] × \[b:\{1\|2\}:3\] = \[z:\{1\|4\}:3←a,b\]'[^\]]*\]/, () => "['[z:{1|4}:3←b]', 'Un seul chemin donne « deux fois pile » : le <3:chemin vert>. C\\'est 1 résultat sur 4.']"]
  ],
  lexique: [[/(deux: `arbre\|[^\n]*\n)branche\|Trait du schéma qui porte une probabilité/, (_z, a) => a + 'branche|Trait du schéma qui relie deux étapes']],
  schemas: [["n_deux: () => arb('P', 'F', ['0,5', '0,5'], ['0,5', '0,5', '0,5', '0,5'],", "n_deux: () => arb('P', 'F', ['', ''], ['', '', '', ''],"]]
};
DEUX.cours = [
  ["L\\'arbre de deux lancers d\\'une pièce.", "L\\'arbre des résultats de deux lancers d\\'une pièce."],
  [/'Deux épreuves sont \*indépendantes\* quand la première \{\{ne change pas\}\} les chances de la seconde\.'(?=, 'L\\'\*événement contraire\*)/, () => "'L\\'ordre compte : (pile ; face) et (face ; pile) sont {{deux résultats différents}}.'"],
  ["r: ['La probabilité d\\'un chemin est {{le produit des probabilités}} de ses branches.', 'La probabilité de l\\'événement contraire", "r: ['Quand tous les résultats ont la même chance, la probabilité d\\'un événement est {{le nombre de résultats favorables}} divisé par le nombre total de résultats.', 'La probabilité de l\\'événement contraire"],
  [/m: \['Dessiner l\\'arbre ou le tableau\.'[^\n]*?\]/, () => "m: ['Écrire tous les résultats dans un arbre ou un tableau.', 'Compter les résultats favorables.', 'Diviser par le nombre total de résultats.']"]
];
for (const f in DEUX) CORRECTIONS[f] = [...(CORRECTIONS[f] || []), ...DEUX[f]];
/** Relecture du 2 janvier 2027 : phrases maladroites, mots interdits, questions qui s'écrivent mieux. */
const RELECTURE = {
  niveaux: [['billets. ${g} billets sont gagnants. Compléter.', 'billets. Parmi eux, ${g === 1 ? \'un seul est gagnant\' : `${g} sont gagnants`}. Compléter.']],
  brevet: [
    ['`${k} billets sur ${N} sont gagnants. Quelle est la fréquence', '`Sur ${N} billets, ${k === 1 ? \'un seul est gagnant\' : `${k} sont gagnants`}. Quelle est la fréquence'],
    ["`${p} % des ${N} adhérents d'un club ont moins de 18 ans. Combien d'adhérents ont moins de 18 ans ?`", "`Un club compte ${N} adhérents. Parmi eux, ${p} % ont moins de 18 ans. Combien d'adhérents ont moins de 18 ans ?`"]
  ],
  pbcollege: [['num(`${N} personnes jouent. Combien', 'num(`On compte ${N} joueurs. Combien']],
  pas1: [['Il faut faire la même opération des deux côtés.', 'Les deux membres de l’équation doivent être divisés par le même nombre.']],
  nomi6: [["return ['Le quotient de _a par _b est le nombre qui, multiplié par _b, donne _a.',", "return ['Une fraction est un quotient : {3|4} est le nombre qui, multiplié par 4, donne 3.',"]],
  exos: [['`${g} personnes lancent la roue. Combien', '`La roue est lancée ${g} fois. Combien'], ["'Multiplier le nombre de personnes par la probabilité.'", "'Multiplier le nombre de lancers par la probabilité.'"]],
  nouveau: [
    ['${b} personnes se partagent ${a} cartes équitablement. Compléter.', '${b} enfants se partagent ${a} images. Chacun en reçoit le même nombre. Compléter.'],
    ['`cartes par personne : ', '`images par enfant : '],
    ['`cartes restantes : ', '`images qui restent : ']
  ],
  col1: [
    [/Un motif contient \$\{a\} fois son numéro, plus \$\{b\}\. Quel calcul/, () => 'Pour trouver le nombre de carrés d\'un motif, on multiplie son numéro par ${a}, puis on ajoute ${b}. Quel calcul'],
    [/Un motif contient \$\{a\} fois son numéro, plus \$\{b\} carrés\. Quel est le numéro du motif qui contient/, () => 'Le nombre de carrés d\'un motif est égal à ${a} × numéro + ${b}. Quel est le numéro du motif qui contient']
  ]
};
for (const f in RELECTURE) CORRECTIONS[f] = [...(CORRECTIONS[f] || []), ...RELECTURE[f]];
/** Remplacements faits dans tous les fichiers : [expression, remplacement]. */
export const PARTOUT = [];
