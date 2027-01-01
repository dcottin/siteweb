/**
 * Schémas des petits exercices de probabilités et de suites : « série|niveau|rang » → figure construite avec l'énoncé tiré au sort.
 * n[k] : k-ième nombre écrit dans l'énoncé. Ce qui est demandé est noté « ? ».
 */
import { colonnes, compo, essais, etages, numeros, roueSecteurs, surN, venn } from '../../engine/schemas-hasard';
import { sauts, tarifs, rang, figure, mot, pile, etapesSchema, rc, ln, CL, K, NUIT } from '../../engine/schemas';
import { SEQX } from '../../engine/registre';
import { nombres, valeur } from '../filieres/schemas';

type F = (n: string[], t: string) => string;
const v = valeur;
const pc = (z: string) => `${z} %`;
const suite = (a: string, op: string, r: string, o: { u?: string; seuil?: string; total?: string } = {}): string => sauts({ v: [`${a}${o.u ?? ''}`, '?', '?', '…'], r: [`${r} 1`, `${r} 2`, `${r} 3`, ''], op, seuil: o.seuil, total: o.total }, 'Évolution régulière');
const num = (n: number, p = '') => Array.from({ length: n }, (_, k) => `${p}${k + 1}`);

const SERIES: Record<string, F> = {
  /* ---------- Seconde ---------- */
  'sq2a|1|0': (n) => numeros(v(n[1])),
  'sq2a|1|1': (n, t) => { const [, tout, a, b, c] = t.match(/contient \d+ (\S+) : \d+ (\S+), \d+ (\S+) et des ([^.]+)\./)!; return compo(`${n[0]} ${tout}`, [[n[1], a], [n[2], b], ['?', c]]); },
  'sq2a|1|2': (n) => compo(`${n[0]} vélos`, [[n[1], 'vélos électriques'], ['?', 'autres vélos']]),
  'sq2a|1|3': (n) => compo(`${n[0]} billets`, [[n[1], 'un livre'], [n[2], 'un jeu'], ['?', 'perdants']]),
  'sq2a|2|1': (n) => roueSecteurs(v(n[0]), () => 1, true),
  'sq2a|2|2': (n) => compo(`${n[0]} casques`, [[n[1], 'rayure'], [n[2], 'défaut de son'], ['?', 'aucun défaut']]),
  'sq2a|2|3': (_n, t) => { const p = t.match(/0,\d+/g)!; return compo('somme des probabilités : 1', [[p[0], 'niveau 1'], [p[1], 'niveau 2'], ['?', 'niveau 3']]); },
  'sq2a|3|0': (n) => compo(`${n[0]} balles`, [['?', `vertes : probabilité ${n[1]}`], ['?', `jaunes : ${n[2]} de plus que les vertes`], ['?', 'bleues']]),
  'sq2a|3|1': (n) => surN([['Jeu 1', n[1], `${n[2]} tickets`], ['Jeu 2', n[4], `${n[5]} tickets`]], 'tickets gagnants'),
  'sq2a|3|2': (n) => compo('somme des probabilités : 1', [[n[1], 'rien'], [n[2], 'une boisson'], ['?', 'petit-déjeuner complet']]),
  'sq2a|3|3': (n) => etages([n[1], n[2], n[3]], ['adultes', 'jeunes', 'cours du samedi', 'cours du mercredi'], `${n[0]} membres`),
  'sq2b|1|1': (n, t) => roueSecteurs(v(n[0]), (k) => (k < (/Un secteur/.test(t) ? 1 : v(n[1])) ? 2 : 0), false, [[2, 'gagnant'], [0, 'perdant']]),
  'sq2b|1|3': (n) => compo(`${n[0]} lancers`, [[n[1], 'centre'], [n[2], 'bord'], ['?', 'cible manquée']]),
  'sq2b|2|0': (n) => compo(`${n[0]} lancers`, [[n[1], 'à l’endroit'], [n[2], 'sur le côté'], ['?', 'à l’envers']]),
  'sq2b|2|1': (_n, t) => { const p = t.match(/0,\d+/g)!, X = (z: string) => 24 + v(z) * 300, L = (y: number, s: string, a: string, b: string, c: number) => mot(6, y, s, { a: 'start', c: K[c] }) + rc(X(a), y - 11, X(b) - X(a), 14, CL[c], 1, 4, K[c]) + mot(X(a) - 5, y + 1, a, { z: 12, c: K[c], a: 'end' }) + mot(X(b) + 5, y + 1, b, { z: 12, c: K[c], a: 'start' }); return figure(136, L(24, 'A', p[1], p[2], 1) + L(66, 'B', p[3], p[4], 2) + ln(X(p[0]), 6, X(p[0]), 104, K[4], 2, '5 4') + ln(24, 104, 324, 104, NUIT, 2) + mot(24, 120, '0', { z: 12 }) + mot(324, 120, '1', { z: 12 }) + mot(X(p[0]), 130, `probabilité ${p[0]}`, { c: K[4] }), 'Étendue des fréquences des deux séries'); },
  'sq2b|2|2': (n) => surN([['Atelier 1', n[1], `${n[2]} lampes`], ['Atelier 2', n[4], `${n[5]} lampes`]], 'lampes défectueuses'),
  'sq2b|3|0': (n) => compo(`${n[1]} tirages`, [[n[2], 'rouges'], ['?', 'blanches']]),
  'sq2b|3|1': (n) => surN([['Une personne', n[3], `${n[2]} visites`], ['Association', n[5], `${n[4]} visites`]], 'visites gagnantes'),
  'sq2b|3|3': (n) => surN([['Habitants interrogés', n[2], n[0]], ['Toute la ville', '?', `${n[1]} habitants`]], 'personnes qui pensent venir'),
  'sq2c|1|3': (n) => colonnes([['Contenant', num(v(n[0]), 'choix ')], ['Parfum', num(v(n[1]), 'choix ')], ['Garniture', num(v(n[2]), 'choix ')]]),
  'sq2c|2|2': (n) => colonnes([['Délégué', [...'ABCDEFG'].slice(0, v(n[0])).map((c) => `candidat ${c}`)], ['Suppléant', ['un autre candidat']], ['Destination', num(v(n[1]), 'ville ')]]),
  'sq2c|2|3': (n) => roueSecteurs(v(n[0]), (k) => (k < v(n[1]) ? 2 : 0), true, [[2, 'gagnant'], [0, 'perdant']]),
  'sq2c|3|0': (n) => colonnes([['Premier portique', num(v(n[0])).map((k) => `file ${k} : ${+k <= v(n[1]) ? 'rapide' : 'lente'}`)], ['Second portique', num(v(n[2])).map((k) => `file ${k} : ${+k <= v(n[3]) ? 'rapide' : 'lente'}`)]]),
  'sq2c|3|1': (n) => essais(num(v(n[0])).map((k): [string, [string, string][]] => [`chiffre ${k}`, [[`${n[1]} à ${n[2]}`, '']]])),
  'sq2c|3|2': (n) => colonnes([['Premier biscuit', num(v(n[0])).map((k) => `${k} : ${+k <= v(n[1]) ? 'chocolat' : 'nature'}`)], ['Second biscuit', ['un des biscuits restants']]]),
  'sq2c|3|3': (n) => colonnes([['Lettre', [...'AEBCD'].slice(0, 2).concat([...'BCDF'].slice(0, Math.max(0, v(n[0]) - v(n[2])))).slice(2 - v(n[2]))], ['Chiffre', num(v(n[1]))]]),
  /* ---------- Première ---------- */
  'sq1a|1|1': (n) => roueSecteurs(v(n[0]), (k) => (k < v(n[1]) ? 4 : k < v(n[1]) + v(n[2]) ? 3 : 0), false, [[4, 'rouge'], [3, 'vert'], [0, 'blanc']]),
  'sq1a|1|2': (n) => compo('somme des probabilités : 1', [[n[1], 'en avance'], [n[0], 'à l’heure'], ['?', 'en retard']]),
  'sq1a|2|1': (n) => compo('somme des probabilités : 1', [[n[0], 'or'], ['?', 'argent : le double de l’or'], ['?', 'bronze']]),
  'sq1a|2|2': (n) => compo(`${n[0]} touristes`, [[n[1], 'espagnol'], [n[2], 'allemand'], [n[3], 'anglais']]),
  'sq1a|2|3': (n) => compo(`${n[0]} chocolats`, [[n[1], 'pralinés'], [n[2], 'caramel'], ['?', 'noirs']]),
  'sq1a|3|0': (_n, t) => { const p = t.match(/0,\d+/)![0]; return compo('somme des probabilités : 1', [[p, 'face 1'], ...[2, 3, 4, 5, 6].map((k): [string, string] => ['?', `face ${k}`])]); },
  'sq1a|3|2': (n) => compo('somme des probabilités : 1', [[n[2], `gain de ${n[1]} €`], [n[4], `gain de ${n[3]} €`], ['?', 'aucun gain']]),
  'sq1a|3|3': (n) => compo('somme des probabilités : 1', [[n[0], 'à l’heure'], ['?', 'petit retard : le triple du grand'], ['?', 'grand retard']]),
  'sq1b|1|1': (n) => venn({ A: `A : ${n[0]}`, B: `B : ${n[1]}`, deux: n[2] }),
  'sq1b|1|2': (n) => numeros(v(n[0])),
  'sq1b|1|3': (n) => venn({ A: 'M : instrument', B: 'S : sport', a: n[1], b: n[2], deux: n[3], N: `${n[0]} élèves` }),
  'sq1b|2|0': (n) => venn({ A: `C : ${n[1]}`, B: `D : ${n[2]}`, deux: n[3], N: `${n[0]} spectateurs` }),
  'sq1b|2|1': (n) => compo('somme des probabilités : 1', [[n[0], 'A : une glace'], [n[1], 'B : une tarte'], ['?', 'un autre dessert']]),
  'sq1b|2|2': (n) => numeros(v(n[1])),
  'sq1b|2|3': (n) => venn({ A: `L : ${n[0]}`, B: `F : ${n[1]}`, hors: n[2] }),
  'sq1b|3|0': (n) => venn({ A: `V : ${n[0]}`, B: `T : ${n[1]}`, N: `V ∪ T : ${n[2]}` }),
  'sq1b|3|1': (n) => venn({ A: `L : ${n[1]}`, B: 'S : ?', deux: n[3], hors: n[2], N: `${n[0]} salariés` }),
  'sq1b|3|2': (n) => compo(`probabilité de A ∪ B : ${n[1]}`, [[n[0], 'A : rouge'], ['?', 'B : bleu']]),
  'sq1b|3|3': (n) => venn({ A: `piscine : ${n[1]}`, B: `randonnée : ${n[2]}`, deux: n[3], N: `${n[0]} enfants` }),
  'sq1c|1|1': (n) => surN([['Moins de 25 ans', pc(n[2]), '100 %'], ['Les autres', pc(n[3]), '100 %']], 'lisent des livres numériques'),
  'sq1c|1|2': (n) => venn({ A: `S : ${n[0]}`, B: 'V', deux: n[1] }),
  'sq1c|1|3': (n) => surN([['Rousses', n[3], `${n[1]} poules`], ['Blanches', n[4], `${n[2]} poules`]], 'poules qui ont pondu'),
  'sq1c|2|0': (n) => etages([n[1], n[3], n[4]], ['plus de 10 ans (A)', 'plus récentes', 'réparation (R)', 'pas de réparation'], `${n[0]} voitures`),
  'sq1c|2|1': (n) => surN([['Visiteurs', pc(n[0]), n[2]], ['Visiteurs avec un téléphone', pc(n[1]), '?']], 'téléphone, puis achat'),
  'sq1c|2|2': (n) => numeros(v(n[1])),
  'sq1c|2|3': (n) => venn({ A: `E : ${n[0]}`, B: 'T', deux: n[1] }),
  'sq1c|3|0': (n) => etages([n[1], pc(n[2]), pc(n[3])], ['avec suivi (S)', 'sans suivi', 'cours terminé (T)', 'cours non terminé'], `${n[0]} inscrits`),
  'sq1c|3|1': (n) => venn({ A: `C : ${n[0]}`, B: `J : ${n[1]}`, deux: n[2] }),
  'sq1c|3|2': (n) => surN([['Midi', n[0], `${n[1]} clients`], ['Soir', n[2], `${n[3]} clients`]], 'clients satisfaits'),
  'sq1c|3|3': (n) => etages([n[1], pc(n[2]), pc(n[3])], ['orage (O)', 'pas d’orage', 'alerte (A)', 'pas d’alerte'], `${n[0]} journées`),
  /* ---------- Terminale ---------- */
  'sqTa|1|1': (n, t) => etages([pc(n[0]), pc(n[1]), pc(n[2])], /jouets/.test(t) ? ['A : anniversaire', '¬A : autre achat', 'B : paquet cadeau', '¬B'] : ['A : abonnement', '¬A : sans abonnement', 'B : vient le lundi', '¬B']),
  'sqTa|2|0': (n) => etages([pc(n[1]), pc(n[2]), pc(n[4])], ['A : machine 1', '¬A : machine 2', 'B : pièce bleue', '¬B']),
  'sqTa|2|2': (n) => etages([n[0], n[1], n[2]], ['S : jour sec', '¬S : jour de pluie', 'D : l’arrosage démarre', '¬D']),
  'sqTa|2|3': (n) => etages([pc(n[0]), pc(n[1]), pc(n[2])], ['W : week-end', '¬W : semaine', 'C : salle complète', '¬C']),
  'sqTa|3|1': (n) => etages([pc(n[1]), pc(n[2]), pc(n[3])], ['A : abîmé', '¬A : bon état', 'S : colis signalé', '¬S'], `${n[0]} colis`),
  'sqTa|3|3': (n) => etages([n[0], n[2], n[3]], ['V : à vélo', '¬V : en camion', 'M : moins de 30 minutes', '¬M']),
  'sqTb|1|1': (n) => etages([n[0], `${n[1]} sur ${n[2]}`, `${n[3]} sur ${n[4]}`], ['R : sac rouge', '¬R : sac bleu', 'G : un bon d’achat', '¬G']),
  'sqTb|2|0': (n) => etages([pc(n[0]), pc(n[1]), pc(n[2])], ['F : française', '¬F : étrangère', 'N : récente', '¬N']),
  'sqTb|2|1': (n) => etages([pc(n[1]), pc(n[2]), pc(n[3])], ['A : appartement', '¬A : autre logement', 'B : balcon', '¬B'], `${n[0]} logements`),
  'sqTb|2|3': (n) => etages([pc(n[0]), pc(n[1]), pc(n[2])], ['T : technique', '¬T : commerciale', 'S : second appel', '¬S']),
  'sqTb|3|0': (n) => etages([pc(n[0]), pc(n[1]), pc(n[2])], ['A : allergique', '¬A : non allergique', 'T : test positif', '¬T']),
  'sqTb|3|2': (n) => etages([pc(n[1]), pc(n[2]), pc(n[4])], ['U : cuisine 1', '¬U : cuisine 2', 'R : plat en retard', '¬R']),
  'sqTb|3|3': (n) => etages([pc(n[0]), n[1], n[2]], ['D : démonstration', '¬D : sans', 'V : achat', '¬V']),
  'sqTc|1|0': (n) => venn({ A: `A : ${n[0]}`, B: `B : ${n[1]}`, deux: n[2] }),
  'sqTc|1|1': (n) => essais([1, 2].map((k): [string, [string, string][]] => [`lancer ${k}`, [['R', n[0]], ['M', '?']]])),
  'sqTc|1|2': (n) => essais([1, 2].map((k): [string, [string, string][]] => [`ascenseur ${k}`, [['panne', n[0]], ['marche', '?']]])),
  'sqTc|1|3': (n) => essais([['écrit', [['E', n[0]], ['¬E', '?']]], ['oral', [['O', n[1]], ['¬O', '?']]]]),
  'sqTc|2|0': (n) => essais([[`premier : ${n[0]} bonbons`, [['C', n[1]], ['L', n[2]]]], ['second : ? bonbons', [['C', '?'], ['L', '?']]]]),
  'sqTc|2|1': (n) => essais([1, 2].map((k): [string, [string, string][]] => [`feu ${k}`, [['R', n[0]], ['¬R', '?']]])),
  'sqTc|2|3': (n) => essais([1, 2, 3].map((k): [string, [string, string][]] => [`jour ${k}`, [['gagné', n[0]], ['perdu', '?']]])),
  'sqTc|3|0': (n) => essais([1, 2, 3].map((k): [string, [string, string][]] => [`graine ${k}`, [['germe', n[0]], ['non', '?']]])),
  'sqTc|3|2': (n) => essais([['premier tirage', [['montagne', n[1]], ['autres', '?']]], ['second tirage', [['avec remise', ''], ['sans remise', '']]]]),
  'sqTc|3|3': (n) => essais([['lampe 1', [['allumée', n[0]], ['éteinte', '?']]], ['lampe 2', [['allumée', n[0]], ['éteinte', '?']]]]),
  /* ---------- suites ---------- */
  'ss1|1|1': (n) => tarifs([{ t: 'Prix des affiches', fixe: [`${n[0]} €`, v(n[0])], un: [`${n[1]} €`, v(n[1])] }], 'case grise : frais fixes ; case bleue : 1 affiche'),
  'ss1|2|0': (n) => sauts({ v: [pc(n[0]), '?', '?', '…'], r: ['départ', '1 heure', '2 heures', ''], op: `− ${n[2]} %` }, 'Charge de la batterie'),
  'ss1|2|1': (n) => { const k = 4, c = 24; return figure(146, rang(122, 6, k * k, c, 1, k) + Array.from({ length: v(n[0]) }, (_, j) => rc(238, 8 + j * 30, 20, 20, CL[2], 1, 3, K[2])).join('') + mot(170, 124, 'mosaïque 4') + mot(170, 142, 'en orange : la décoration', { c: K[2], z: 12.5 }), 'Mosaïque numéro 4'); },
  'ss1|2|2': (n) => tarifs([{ t: 'Salle A', fixe: [`${n[1]} €`, v(n[1])], un: [`${n[0]} €`, v(n[0])] }, { t: 'Salle B', fixe: [`${n[3]} €`, v(n[3])], un: [`${n[2]} €`, v(n[2])] }], 'case grise : prix fixe ; case de couleur : 1 séance'),
  'ss1|3|1': (n) => sauts({ v: [`${n[1]} €`, `${n[3]} €`, '?', '…'], r: ['1 km', '2 km', '3 km', ''], op: '+ ?' }, 'Prix du trajet'),
  'ss1|3|2': (n) => sauts({ v: [`${n[0]} L`, '?', '?', '…'], r: ['départ', 'jour 1', 'jour 2', ''], op: `− ${n[1]} L` }, 'Citerne vidée chaque jour'),
  'ss2|1|0': (n, t) => sauts({ v: [...n.slice(0, 4).map((z) => `${z} ${/plante/.test(t) ? 'cm' : '€'}`), '?'], r: [1, 2, 3, 4, 5].map((k) => `semaine ${k}`), op: '' }, 'Relevé de chaque semaine'),
  'ss2|1|1': (n) => suite(n[0], `+ ${n[1]} €`, 'jour', { u: ' €' }),
  'ss2|2|0': (n) => suite(n[0], `+ ${n[2]}`, 'rang'),
  'ss2|2|1': (n) => suite(n[0], `− ${n[1]} mm`, 'heure', { u: ' mm' }),
  'ss2|2|2': (n) => suite(n[0], `+ ${n[2]}`, 'mois', { seuil: `Premier mois avec plus de ${n[3]} adhérents : ?` }),
  'ss2|3|0': (n) => { const a = v(n[1]), b = v(n[3]), R = Array.from({ length: b - a + 1 }, (_, k) => `sem. ${a + k}`); return sauts({ v: R.map((_, k) => (k === 0 ? n[0] : k === b - a ? n[2] : '?')), r: R, op: '+ ?' }, 'Production de chaque semaine'); },
  'ss2|3|1': (n) => suite(n[1], `+ ${n[3]} €`, 'mois', { u: ' €', seuil: `Prix du vélo : ${n[0]} €` }),
  'ss2|3|2': (n) => pile([etapesSchema({ titre: 'Village A', v: [n[0], '?', '?', '…'], r: ['année 1', 'année 2', 'année 3', ''], op: `+ ${n[2]}` }), etapesSchema({ titre: 'Village B', c: 3, v: [n[3], '?', '?', '…'], r: ['année 1', 'année 2', 'année 3', ''], op: `+ ${n[5]}` })], 'Deux villages', 10),
  'ss3|1|1': (n) => { const a = v(n[1]), r = v(n[2]), p = Math.min(20, 320 / (a + 2 * r)); return figure(112, [0, 1, 2].map((k) => Array.from({ length: a + k * r }, (_, j) => `<circle cx="${(8 + (j + 0.5) * p).toFixed(1)}" cy="${16 + k * 24}" r="${(p * 0.4).toFixed(1)}" fill="${K[j < a + (k - 1) * r || !k ? 1 : 2]}"/>`).join('')).join('') + mot(8, 90, '… jusqu’à la rangée ' + n[0], { a: 'start' }) + mot(8, 108, 'en orange : les fleurs en plus', { a: 'start', c: K[2], z: 12.5 }), 'Trois premières rangées'); },
  'ss3|1|2': (_n, t) => { const [, u1] = t.match(/u~1 = (\d+)/)!, [, N, uN] = t.match(/u~(\d\d) = (\d+)/)!; return sauts({ v: [u1, '?', '…', '?', uN], r: ['rang 1', 'rang 2', '', `rang ${+N - 1}`, `rang ${N}`], op: '', total: `somme des ${N} termes : S = ?` }, 'Termes à ajouter'); },
  'ss3|2|0': (n) => suite(n[0], `+ ${n[2]}`, 'semaine', { total: `total des ${n[3]} semaines : ?` }),
  'ss3|2|1': (n) => suite(n[1], `− ${n[2]} €`, 'mois', { u: ' €', total: `prix payé en ${n[0]} mois : ?` }),
  'ss3|3|0': (n) => sauts({ v: [n[2], '?', '?', '…', '?'], r: ['rangée 1', 'rangée 2', 'rangée 3', '', `rangée ${n[0]}`], op: '+ ?', total: `${n[1]} places en tout` }, 'Places de la tribune'),
  'ss3|3|1': (n) => pile([etapesSchema({ titre: 'Offre 1', v: [`${n[2]} €`, '?', '?', '…'], r: ['mois 1', 'mois 2', 'mois 3', ''], op: `+ ${n[4]} €` }), etapesSchema({ titre: 'Offre 2', c: 3, v: [`${n[6]} €`, `${n[6]} €`, `${n[6]} €`, '…'], r: ['mois 1', 'mois 2', 'mois 3', ''], op: '' })], 'Deux offres sur 12 mois', 10)
};
export const CLES_SERIES = Object.keys(SERIES);
export const schemaSerie = (cle: string, i: string): string => { const t = i.replace(/\u00a0/g, ' ').replace(/<[^>]+>/g, ' ; '); return SERIES[cle](nombres(t), t); };
/** à appeler une fois les séries inscrites */
export function illustrerSeries(): void {
  for (const [x, S] of Object.entries(SEQX)) for (const [lv, L] of Object.entries(S.mi || {})) L.forEach((g, k) => {
    const cle = `${x}|${lv}|${k}`, faire = g[1];
    if (!SERIES[cle]) return;
    g[1] = () => {
      const e = faire();
      if (e.f) return e;
      // un énoncé inattendu reste utilisable sans figure
      try { return { ...e, f: schemaSerie(cle, e.i) }; } catch { return e; }
    };
  });
}
