/** Corrections de contenu appliquées au fonds de notions pendant la migration : [texte d'origine, remplacement]. */
export const CORRECTIONS = {
  vary: [["(a.form.fmt === 'juge') - (b.form.fmt === 'juge')", "+(a.form.fmt === 'juge') - +(b.form.fmt === 'juge')"]],
  // les cases attendaient un texte libre : formule écrite, puis valeurs à calculer
  lyc4: [[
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
  niveaux: [['une tente de camping à toit triangulaire', 'une tente à toit triangulaire'], ['une carte à jouer retournée tête en bas', 'la lettre S, identique après un demi-tour']],
  pbcollege: [["Un coffre s'ouvre avec un code.", "Un cadenas s'ouvre avec un code."], ['qui ouvre le coffre parmi', 'qui ouvre la vitrine parmi']],
  vis4: [['Une pile de cartes', 'Une pile de feuilles'], ["Une carte à jouer a une épaisseur de 0,1 mm. On empile les cartes d\\'un grand jeu.", "Une feuille de papier a une épaisseur de 0,1 mm. On empile des feuilles."], [/(act: \{ t: 'Une pile de feuilles'[^]*?)(?=\n)/, (z) => z.replace(/Cartes/g, 'Feuilles').replace(/cartes/g, 'feuilles')]],
  vis5: [["t: 'Tourner une carte'", "t: 'Tourner un motif'"], ["Sur une carte à jouer, la figure du haut se retrouve en bas, à l\\'envers. Ainsi, la carte se lit dans les deux sens.", "Sur une étiquette, le motif du haut se retrouve en bas, à l\\'envers. Ainsi, l\\'étiquette se lit dans les deux sens."]],
  // rédaction
  nomi6: [['Une calculatrice affiche', 'Le ticket de caisse affiche']],
  vis1: [['À partir de 7 séances, la barre bleue est plus courte.', 'À partir de 7 séances, la carte est moins chère.'], ['Sur la calculatrice, (−3)^{2} = §', '(−3)^{2} = §']],
  vis7: [['On garde la valeur de π dans la calculatrice et', 'On garde la valeur exacte de π et']],
  exos: [["ok ? 'Oui' : 'Non', ['Oui', 'Non'], `${nf(L)}", "`${ok ? 'Oui, il reste' : 'Non, il manque'} ${nf(rnd(Math.abs(L - c), 2))} m`, [`${ok ? 'Non, il manque' : 'Oui, il reste'} ${nf(rnd(Math.abs(L - c), 2))} m`, `Oui, il reste ${nf(L)} m`], `${nf(L)}"]],
  // aucun nombre négatif en 6e : l'opération contraire est écrite en mots
  pas3: [["[`− ${b}`, `+ ${b}`, `× ${b}`]", "[`soustraire ${b}`, `ajouter ${b}`, `multiplier par ${b}`]"]]
};
/** Remplacements faits dans tous les fichiers : [expression, remplacement]. */
export const PARTOUT = [];
