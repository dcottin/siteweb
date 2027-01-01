/** Activités de filière, notions de Terminale. Mêmes règles que activites-seconde.ts. */
import { R } from '../../engine/random';
import { nf, rnd } from '../../engine/format';
import { ci, K, tt } from '../../engine/svg';
import { py } from '../notions/nouvelles';
import { C, N, X, enU, maj } from './outils';
import { ech, lecture, G, M, objet, par, plan, S, tab, trait, type Activite } from './figures';
import { origine } from './origine';
import { etapes, niveaux, plaque, volets } from '../../engine/scenes';

const pct = (t: number) => `${nf(t)}\u00a0%`;
const ap = (v: number, d = 0) => `${Math.abs(v - rnd(v, d)) < 1e-9 ? '=' : '≈'} ${nf(rnd(v, d))}`;

export const TERMINALE: Record<string, Activite> = {
  n_suite: (c) => {
    const r = c.rythme, u = R(...r.u1), d = R(...r.r), V = [0, 1, 2, 3, 4, 5].map((k) => u + k * d), mel = [3, 0, 5, 4, 1, 2].map((k) => V[k]), rang = maj(r.rang);
    return {
      t: 'Des nombres sans étiquette',
      s: `On a relevé ${r.nom}${enU(r.u)}, qui augmente chaque ${r.rang}. Sur une feuille, on lit : ${mel.join(' ; ')}. Personne n’a écrit le numéro du relevé.`,
      q: [
        M(`Les nombres sont remis dans l'ordre. Trouver le numéro du relevé qui donne ${V[3]}.`, [G(S(rang, 1, 6, 1, 1), 'Numéro précédent', 'Numéro suivant')], objet(volets(V, r.rang, r.u)), (x) => x === 4, `Le nombre ${V[3]} est le quatrième de la liste rangée.`, 'Le nombre affiché n’est pas le bon.'),
        N('Quel nombre porte le numéro 1 ?', V[0], `Le plus petit nombre est ${V[0]}, car les valeurs augmentent.`, 'Chercher le plus petit nombre de la liste.'),
        N('Quel nombre porte le numéro 6 ?', V[5], `Le plus grand nombre est ${V[5]}.`, 'Chercher le plus grand nombre de la liste.'),
        C('Pourquoi la liste mélangée ne suffit-elle pas ?', `On ne sait pas à quel relevé correspond chaque nombre`, ['Il manque des nombres', 'Les nombres ne sont pas tous différents', 'Les nombres sont trop grands'], 'L’ordre des nombres donne une information : le numéro du relevé.', 'Chercher ce que l’ordre permet de savoir.')
      ]
    };
  },
  geo_reco: (c, f) => {
    const [V, r, t] = par<[number, number, number]>(f, [[2000, 240, 10], [1000, 250, 20], [5000, 400, 7], [3000, 540, 15], [2000, 260, 12]]), z = c.croissance;
    const A = (n: number) => V + r * (n - 1), B = (n: number) => V * (1 + t / 100) ** (n - 1);
    let n = 2; while (B(n) <= A(n)) n++;
    const b2 = B(2), b3 = B(3);
    return {
      t: 'Deux scénarios pour l’avenir',
      s: `On prévoit ${z.nom} pour les prochaines années. L’année 1, la valeur est de ${nf(V)} ${z.u}. Scénario A : ${r} ${z.u} de plus chaque année. Scénario B : ${pct(t)} de plus chaque année.`,
      q: [
        M('Trouver la première année où le scénario B dépasse le scénario A.', [G(S('Année', 1, n + 3, 1, 1), 'Année précédente', 'Année suivante')], objet(etapes({ nom: 'Année', de: 1, a: n + 3, V: A, W: B, noms: ['Scénario A', 'Scénario B'], u: z.u, d: 0 })), (x) => x === n, `L'année ${n}, le scénario B donne environ ${nf(rnd(B(n), 0))} ${z.u} et le scénario A ${nf(A(n))} ${z.u}.`, 'Chercher la première année où la colonne orange est la plus haute.'),
        N('Scénario A : quel nombre ajoute-t-on chaque année ?', r, `On passe de ${nf(A(1))} à ${nf(A(2))} : ${nf(A(2))} − ${nf(A(1))} = ${r}`, 'Relire la description du scénario A.'),
        N('Scénario B : par quel nombre multiplie-t-on chaque année ?', rnd(1 + t / 100, 2), `1 + {${t}|100} = ${nf(1 + t / 100)}`, `Après une hausse de ${t} %, on a ${100 + t} % de l'ancienne valeur.`),
        X('Scénario B : calculer deux quotients.', (h) => [`{${nf(rnd(b2, 2))}|${nf(V)}} = ${h(rnd(1 + t / 100, 2))}`, `{${nf(rnd(b3, 2))}|${nf(rnd(b2, 2))}} = ${h(rnd(1 + t / 100, 2))}`], 'Les deux quotients sont égaux : on multiplie toujours par le même nombre.', 'Diviser chaque valeur par la valeur de l’année précédente.')
      ]
    };
  },
  geo_suiv: (_c, f) => {
    const [t, s, u1, q, n, u, lib] = par<[string, string, number, number, number, string, string]>(f, [
      ['Nettoyer un bain de traitement', 'Un bain contient 80 g de polluant par litre. À chaque filtration, cette quantité est divisée par 2.', 80, 2, 4, 'g/L', 'filtration'],
      ['Un produit à déstocker', 'Un article de fin de série coûte 160 €. Chaque semaine, son prix est divisé par 2 jusqu’à la vente.', 160, 2, 5, '€', 'semaine'],
      ['Rattraper un retard', 'Un service a 243 dossiers en retard. Chaque mois, ce nombre est divisé par 3.', 243, 3, 4, 'dossiers', 'mois'],
      ['Diluer un sirop', 'La concentration en sucre d’un sirop est de 320 g/L. À chaque dilution, elle est divisée par 2.', 320, 2, 4, 'g/L', 'dilution'],
      ['L’élimination d’un médicament', 'Un patient reçoit 400 mg d’un médicament. Toutes les 4 heures, la quantité présente dans son corps est divisée par 2.', 400, 2, 4, 'mg', 'période de 4 heures']
    ]);
    const V = (k: number) => u1 / q ** k;
    return {
      t, s,
      q: [
        M(`Trouver le nombre d'étapes nécessaires pour obtenir ${nf(V(n))} ${u}.`, [G(S('Étapes', 0, 6, 1, 0), 'Étape précédente', 'Étape suivante')], objet(etapes({ nom: 'Étape', de: 0, a: 6, V, u, seuil: { v: V(n), t: `${nf(V(n))} ${u}` } })), (x) => x === n, `Après ${n} étapes, on obtient ${nf(V(n))} ${u}.`, 'La valeur affichée n’est pas la bonne.'),
        X('Calculer les trois valeurs suivantes.', (h) => [`${u1} ; ${h(V(1))} ; ${h(V(2))} ; ${h(V(3))}`], `On divise par ${q} à chaque ${lib}.`, `Diviser chaque valeur par ${q}.`),
        q === 2 ? N('Diviser par 2 revient à multiplier par un nombre décimal. Lequel ?', 0.5, '{1|2} = 0,5', 'Chercher la moitié de 1.') : C('Diviser par 3 revient à multiplier par une fraction. Laquelle ?', '{1|3}', ['{3|1}', '{2|3}', '{1|30}'], `${u1} × {1|3} = ${V(1)}`, 'Chercher le tiers de 1.'),
        N(`Une autre quantité est multipliée par 3 à chaque étape : 5 ; 15 ; 45. Calculer la valeur suivante.`, 135, '45 × 3 = 135', 'Multiplier la dernière valeur par 3.')
      ]
    };
  },
  geo_terme: (_c, f) => {
    const [t, s, a, q, L, r, u] = par<[string, string, number, number, number, string, string]>(f, [
      ['Une tache de rouille', 'Une tache de rouille mesure 3 cm² la première semaine. Son aire double chaque semaine. Il faut repeindre quand elle dépasse 100 cm².', 3, 2, 100, 'semaine', 'cm²'],
      ['Une offre qui circule', 'Une offre est partagée 4 fois le premier jour. Le nombre de partages triple chaque jour. Le magasin attend le jour où il dépassera 1 000 partages.', 4, 3, 1000, 'jour', 'partages'],
      ['Un virus informatique', 'Un virus touche 2 fichiers la première heure. Le nombre de fichiers touchés triple chaque heure. Le serveur est coupé au-delà de 500 fichiers.', 2, 3, 500, 'heure', 'fichiers'],
      ['Le levain du boulanger', 'Un levain pèse 50 g le premier jour. Après chaque rafraîchi, sa masse double. Il faut plus de 1 000 g pour la fournée.', 50, 2, 1000, 'jour', 'g'],
      ['Une culture de bactéries', 'Une boîte contient 10 bactéries la première heure. Leur nombre double chaque heure. Le résultat est visible au-delà de 1 500 bactéries.', 10, 2, 1500, 'heure', 'bactéries']
    ]);
    const le = r === 'heure' ? 'l’heure' : `${r === 'semaine' ? 'la' : 'le'} ${r}`;
    const V = (n: number) => a * q ** (n - 1); let n = 1; while (V(n) <= L) n++;
    return {
      t, s,
      q: [
        M(`Trouver ${r === 'semaine' || r === 'heure' ? 'la première' : 'le premier'} ${r} où l’on dépasse ${nf(L)} ${u}.`, [G(S(maj(r), 1, n + 1, 1, 1), 'Revenir en arrière', `Avancer d’${/heure|semaine/.test(r) ? 'une' : 'un'} ${r}`)], objet(etapes({ nom: maj(r), de: 1, a: n + 1, V, u, seuil: { v: L, t: `${nf(L)} ${u}` } })), (x) => x === n, `${maj(r)} ${n} : ${a} × ${q}^{${n - 1}} = ${nf(V(n))}`, 'Chercher la première valeur qui dépasse le seuil.'),
        N(`Pour ${le} 4, combien de fois a-t-on multiplié la valeur de départ par ${q} ?`, 3, `${a} ; ${V(2)} ; ${V(3)} ; ${V(4)} : il y a 3 multiplications.`, `${maj(le)} 1 donne la valeur de départ : on n’a encore rien multiplié.`),
        N(`Pour ${le} 15, combien de fois a-t-on multiplié la valeur de départ par ${q} ?`, 14, '15 − 1 = 14', `Comparer avec ${le} 4.`),
        C(`Et pour ${le} _n ?`, '_n − 1 fois', ['_n fois', '_n + 1 fois', `${q}_n fois`], `Il y a toujours une multiplication de moins que le numéro ${r === 'jour' ? 'du jour' : `de ${le}`}.`, 'Comparer 4 et 3, puis 15 et 14.')
      ]
    };
  },
  l_qsomme: (_c, f) => {
    const [t, s, a, q, r, u] = par<[string, string, number, number, string, string]>(f, [
      ['Le rodage d’une machine', 'Une machine neuve produit 10 pièces le premier jour. Pendant son rodage, sa production double chaque jour.', 10, 2, 'jour', 'pièces'],
      ['Une vente flash', 'Une vente flash commence doucement : 5 commandes la première heure. Ensuite, le nombre de commandes triple chaque heure.', 5, 3, 'heure', 'commandes'],
      ['Une plateforme de demandes', 'Un service ouvre une plateforme en ligne. Il reçoit 4 demandes la première semaine. Ensuite, le nombre de demandes double chaque semaine.', 4, 2, 'semaine', 'demandes'],
      ['Un restaurant qui se fait connaître', 'Un restaurant reçoit 3 réservations en ligne le premier mois. Ensuite, le nombre de réservations double chaque mois.', 3, 2, 'mois', 'réservations'],
      ['Une campagne de don du sang', 'Une campagne enregistre 6 inscriptions le premier jour. Ensuite, le nombre d’inscriptions double chaque jour.', 6, 2, 'jour', 'inscriptions']
    ]);
    const V = (n: number) => a * q ** (n - 1), T = (n: number) => Array.from({ length: n }, (_, k) => V(k + 1)).reduce((x, y) => x + y, 0), N5 = 5;
    return {
      t, s: `${s} On s’intéresse au total depuis le début.`,
      q: [
        M(`Trouver à partir de quel moment le total atteint ${nf(T(N5))} ${u}.`, [G(S(maj(r), 1, 6, 1, 1), 'Revenir en arrière', `Avancer d’${/heure|semaine/.test(r) ? 'une' : 'un'} ${r}`)], objet(etapes({ nom: maj(r), de: 1, a: 6, V, u, cumul: true, seuil: { v: T(N5), t: nf(T(N5)) } })), (x) => x === N5, `${[1, 2, 3, 4, 5].map((k) => nf(V(k))).join(' + ')} = ${nf(T(5))}`, 'Le total affiché n’est pas le bon.'),
        N(`Calculer le nombre de ${u} pour ${r === 'heure' ? 'l’heure' : r === 'semaine' ? 'la semaine' : `le ${r}`} 4.`, V(4), `${a} × ${q} × ${q} × ${q} = ${V(4)}`, `Multiplier par ${q} trois fois.`),
        N(`Calculer le nombre total de ${u} pour les quatre ${/heure|semaine/.test(r) ? 'premières' : 'premiers'} ${r}s.`.replace('moiss', 'mois'), T(4), `${[1, 2, 3, 4].map(V).join(' + ')} = ${T(4)}`, 'Additionner les quatre valeurs.'),
        C('Pourquoi ne fait-on pas ce calcul à la main pour 30 valeurs ?', 'Il faudrait additionner 30 nombres, dont certains sont très grands', ['Le total devient négatif', 'Les valeurs ne sont plus entières', 'Le total ne change plus'], 'Une formule permettra de calculer le total directement.', 'Imaginer la longueur du calcul.')
      ]
    };
  },
  /* ---------- exponentielles, logarithme ---------- */
  expo: (_c, f) => {
    const [t, s] = par<[string, string]>(f, [
      ['La production selon un seul nombre', 'La production d’un atelier est multipliée chaque année'], ['Les ventes selon un seul nombre', 'Les ventes d’un article sont multipliées chaque mois'], ['Le courrier selon un seul nombre', 'Le volume de courrier papier d’un service est multiplié chaque année'], ['Les réservations selon un seul nombre', 'Le nombre de réservations d’un hôtel est multiplié chaque saison'], ['Une épidémie selon un seul nombre', 'Pendant une épidémie, le nombre de nouveaux malades est multiplié chaque semaine']
    ]), per = /année/.test(s) ? 'ans' : /mois/.test(s) ? 'mois' : /saison/.test(s) ? 'saisons' : 'semaines', Q = (q: number) => (x: number) => q ** x;
    const u = s.replace(/^.*(chaque \S+)$/, '$1');
    return {
      t, s: `${s} par un même nombre _q. Après _x ${per}, la valeur de départ a été multipliée par _q^{_x}.`,
      q: [
        M('Trouver la valeur de _q pour laquelle la valeur de départ ne change pas.', [S('Nombre _q', 0.5, 2, 0.1, 1.6)], { h: 210, d: (q) => plan({ x1: 4, y1: 5, px: 1, py: 1, xn: per, yn: 'multiplié par' }, (X, Y) => trait(X, Y, ech(Q(q), 0, 4, 80).filter(([, y]) => y <= 5))), b: (q) => `_q = <b>${nf(q)}</b>. Après 2 ${per} : × <b>${nf(rnd(q * q, 2))}</b>` }, (q) => Math.abs(q - 1) < 1e-6, 'Multiplier par 1 ne change rien : la courbe est horizontale.', 'La courbe monte ou descend encore.'),
        N(`On choisit _q = 2. Par combien la valeur de départ est-elle multipliée après 3 ${per} ?`, 8, '2³ = 2 × 2 × 2 = 8', `On multiplie par 2 ${u}.`),
        N(`On choisit _q = 0,5. Par combien la valeur de départ est-elle multipliée après 2 ${per} ?`, 0.25, '0,5² = 0,5 × 0,5 = 0,25', 'Multiplier 0,5 par lui-même.'),
        X('Compléter.', (h) => [`Quand _q est plus grand que 1, la valeur ${h.s('augmente', ['augmente', 'diminue', 'ne change pas'])}.`, `Quand _q est compris entre 0 et 1, la valeur ${h.s('diminue', ['augmente', 'diminue', 'ne change pas'])}.`], 'Multiplier par 2 agrandit. Multiplier par 0,5 revient à diviser par 2.', 'Essayer plusieurs valeurs de _q sur la figure.')
      ]
    };
  },
  logdec: (_c, f) => {
    const [s, T, e] = par<[string, number, number]>(f, [
      ['Un capteur de pression affiche un signal. À chaque cran, sa sensibilité est multipliée par 10 : au cran _x, elle vaut 10^{_x}. L’opérateur a besoin d’une sensibilité de 200.', 200, 2.3],
      ['Une marque classe ses vidéos selon leur nombre de vues. Le niveau _x correspond à 10^{_x} vues. Une vidéo atteint 5 000 vues.', 5000, 3.7],
      ['Un logiciel classe les bases de données selon leur taille. Le niveau _x correspond à 10^{_x} fiches. Une base contient 800 fiches.', 800, 2.9],
      ['Un laboratoire contrôle un plat préparé. Le niveau _x correspond à 10^{_x} bactéries par gramme. L’analyse donne 2 000 bactéries par gramme.', 2000, 3.3],
      ['Un laboratoire mesure la quantité de virus dans un échantillon. Le niveau _x correspond à 10^{_x} virus par millilitre. L’analyse donne 50 virus par millilitre.', 50, 1.7]
    ]);
    const a = Math.floor(e);
    return {
      t: 'Un niveau qui n’est pas entier',
      s,
      q: [
        X('Calculer.', (h) => [`10^{${a}} = ${h(10 ** a)}`, `10^{${a + 1}} = ${h(10 ** (a + 1))}`], `10^{${a}} = ${nf(10 ** a)} et 10^{${a + 1}} = ${nf(10 ** (a + 1))}`, 'L’exposant donne le nombre de zéros.'),
        C(`Où se trouve le niveau qui correspond à ${nf(T)} ?`, `Entre ${a} et ${a + 1}`, [`Entre ${a - 1} et ${a}`, `Entre ${a + 1} et ${a + 2}`, `Exactement à ${a + 1}`], `${nf(T)} est compris entre ${nf(10 ** a)} et ${nf(10 ** (a + 1))}.`, 'Comparer avec les deux puissances calculées.'),
        M(`Régler le niveau pour s'approcher le plus possible de ${nf(T)}.`, [G(S('Niveau', a, a + 1, 0.1, a), 'Descendre de 0,1', 'Monter de 0,1')], objet(niveaux(a, T)), (x) => Math.abs(x - e) < 1e-6, `10^{${nf(e)}} ≈ ${nf(rnd(10 ** e, 0))}`, 'Un autre niveau est plus proche.'),
        N('Quel niveau correspond à 10 000 ?', 4, '10⁴ = 10 000', 'Compter les zéros.')
      ]
    };
  },
  l_expineq: (c) => {
    const z = c.croissance, t = z.t[Math.min(2, z.t.length - 1)], v = z.v[0], q = 1 + t / 100, L = v * 1.5, B = (x: number) => v * q ** x;
    let n = 1; while (B(n) <= L) n++;
    return {
      t: 'Quand le seuil sera-t-il dépassé ?',
      s: `${z.phrase(nf(v), pct(t))} On note _x le nombre d’années écoulées depuis la première année. On veut savoir quand la valeur dépassera ${nf(L)}.`,
      q: [
        M(`Trouver le plus petit nombre entier d'années écoulées pour dépasser ${nf(L)}.`, [G(S('Années écoulées', 0, n + 3, 1, 0), 'Un an de moins', 'Un an de plus')], objet({ ...etapes({ nom: 'Années écoulées', de: 0, a: n + 3, V: B, u: z.u, d: 0, seuil: { v: L, t: `${nf(L)} ${z.u}` } }), b: (x) => `Après ${x} an${x > 1 ? 's' : ''} : <b>${nf(rnd(B(x), 0))} ${z.u}</b>` }), (x) => x === n, `${nf(v)} × ${nf(q)}^{${n}} ${ap(B(n))}`, 'Chercher la première valeur qui dépasse le seuil.'),
        N('Par quel nombre la valeur est-elle multipliée chaque année ?', rnd(q, 2), `1 + {${t}|100} = ${nf(q)}`, `Après une hausse de ${t} %, on a ${100 + t} % de l'ancienne valeur.`),
        N('Par combien la valeur de départ doit-elle être multipliée pour atteindre le seuil ?', 1.5, `{${nf(L)}|${nf(v)}} = 1,5`, 'Diviser le seuil par la valeur de départ.'),
        C('Quelle condition faut-il résoudre ?', `${nf(q)}^{_x} > 1,5`, [`${nf(q)} × _x > 1,5`, `1,5^{_x} > ${nf(q)}`, `_x^{${nf(q)}} > 1,5`], `Après _x années, la valeur de départ est multipliée par ${nf(q)}^{_x}.`, 'On multiplie par le même nombre chaque année.')
      ]
    };
  },
  /* ---------- degré 3 ---------- */
  derivee3: (_c, f) => ({
    t: 'Un volume qui augmente de plus en plus vite',
    s: par(f, ['Un atelier découpe des blocs d’acier cubiques', 'Un magasin commande des emballages cubiques', 'Un service commande des boîtes de rangement cubiques', 'Un bar fabrique des glaçons cubiques', 'Une crèche commande des cubes en mousse']) + '. Pour un côté _x, le volume est _f(_x) = _x³. On étudie la pente de cette courbe. Pour la courbe de _x², on sait déjà que la pente est 2_x.',
    q: [
      origine('derivee3', {}),
      X('Compléter le calcul de la pente pour deux valeurs de _x.', (h) => [`Pour _x = 1 : 3 × 1² = ${h(3)}`, `Pour _x = 2 : 3 × 2² = ${h(12)}`], '3 × 1 = 3 et 3 × 4 = 12', 'Calculer le carré en premier.'),
      C('Quelle expression donne la pente pour toutes les valeurs de _x ?', '3_x²', ['3_x', '2_x³', '_x²'], 'Dans les deux calculs, on multiplie 3 par le carré de _x.', 'Comparer les deux calculs.'),
      N('Calculer la pente pour _x = 10.', 300, '3 × 10² = 3 × 100 = 300', 'Utiliser l’expression trouvée.')
    ]
  }),
  l_degre3: (_c, f) => {
    const [o, a] = par<[string, number]>(f, [['Un atelier fabrique un bac sans couvercle dans une tôle carrée', 30], ['Un magasin fabrique un présentoir sans couvercle dans un carton carré', 24], ['Un service fabrique une corbeille à courrier dans une plaque cartonnée carrée', 36], ['Un pâtissier fabrique une caissette dans une feuille alimentaire carrée', 18], ['Une aide-soignante fabrique une boîte de tri dans une plaque plastique carrée', 42]]), m = a / 6, V = (x: number) => x * (a - 2 * x) ** 2, mx = [500, 1200, 2500, 4000, 6000].find((z) => z > V(m))!, h_ = a / 2;
    return {
      t: 'La boîte la plus grande possible',
      s: `${o} de ${a} cm de côté. On découpe un carré de côté _x à chaque coin, puis on plie les bords.`,
      q: [
        M('Régler le côté des carrés découpés pour obtenir le plus grand volume.', [S('Côté _x', 0, h_, 1, 1, 'cm')], { h: 312, d: (x) => plaque(a, x) + `<g transform="translate(0 102)">` + plan({ x1: h_, y1: mx, px: a / 6, py: mx / 5, xn: 'x', yn: 'volume (cm³)' }, (X, Y) => trait(X, Y, ech(V, 0, h_, 80)) + lecture(X, Y, x, V(x))) + '</g>', b: (x) => `Côté <b>${x} cm</b> : volume <b>${nf(V(x))} cm³</b>` }, (x) => x === m, `Le plus grand volume est ${nf(V(m))} cm³, pour des carrés de ${m} cm.`, 'Un autre point de la courbe est plus haut.'),
        N('On découpe des carrés de 1 cm. Calculer le côté du fond de la boîte.', a - 2, `${a} − 2 × 1 = ${a - 2}`, 'On enlève un carré à chaque extrémité du côté.', { unit: 'cm' }),
        N('Calculer alors le volume de la boîte.', V(1), `1 × ${a - 2} × ${a - 2} = ${nf(V(1))}`, 'Multiplier la hauteur par l’aire du fond.', { unit: 'cm³' }),
        N('Quelle est la pente de la tangente au point le plus haut de la courbe ?', 0, 'Au sommet, la tangente est horizontale : sa pente est nulle.', 'Imaginer une règle posée sur le sommet de la courbe.')
      ]
    };
  },
  l_modele: (_c, f) => {
    const [t, s, a, q, u] = par<[string, string, number, number, string]>(f, [
      ['Des pannes de plus en plus nombreuses', 'Une vieille machine tombe en panne de plus en plus souvent. Chaque année, on note le nombre d’heures d’arrêt.', 2, 1.5, 'heures'],
      ['Le succès d’une boutique en ligne', 'Une boutique en ligne note chaque mois son nombre de commandes, en centaines.', 1, 1.6, 'centaines'],
      ['Le stockage des fichiers', 'Un service note chaque année la taille de ses archives numériques, en téraoctets.', 3, 1.4, 'téraoctets'],
      ['La pâte qui lève', 'Un boulanger mesure chaque heure le volume d’une pâte qui lève, en litres.', 1, 1.5, 'litres'],
      ['Une croissance de bactéries', 'Un laboratoire compte chaque heure les bactéries d’une culture, en milliers.', 2, 1.6, 'milliers']
    ]);
    const P = [0, 1, 2, 3, 4, 5].map((x) => rnd(a * q ** x * (1 + [0, 0.03, -0.02, 0.02, -0.01, 0][x]), 1)), mx = Math.ceil((P[5] * 1.15) / 5) * 5, E = (k: number) => P.reduce((z, y, x) => z + Math.abs(y - a * k ** x), 0), A = a === 1 ? '' : `${a} × `;
    return {
      t, s: `${s} Les points ne sont pas alignés. On cherche une courbe qui passe près d’eux.`,
      f: tab([['_x', [0, 1, 2, 3, 4, 5]], ['_y', P]]),
      q: [
        M(`Régler le nombre _q pour que la courbe _y = ${A}_q^{_x} passe au plus près des points.`, [S('Nombre _q', 1, 2, 0.1, 1.1)], { h: 210, d: (k) => plan({ x1: 5, y1: mx, px: 1, py: mx / 5, xn: 'x', yn: u }, (X, Y) => trait(X, Y, ech((x) => a * k ** x, 0, 5, 80).filter(([, y]) => y <= mx)) + P.map((y, x) => ci(X(x), Y(y), 5, K[2])).join('')), b: (k) => `_q = <b>${nf(k)}</b> ; écart total : <b>${nf(rnd(E(k), 1))}</b>` }, (k) => Math.abs(k - q) < 1e-6, `Avec ${nf(q)}, la courbe passe tout près de tous les points.`, 'On peut encore réduire l’écart entre la courbe et les points.'),
        N('Par quel nombre la valeur est-elle multipliée à chaque étape, selon ce modèle ?', q, `Le modèle multiplie par _q = ${nf(q)} à chaque étape.`, 'Regarder la valeur de _q.'),
        N('Calculer la valeur donnée par le modèle pour _x = 2.', rnd(a * q * q, 2), `${A}${nf(q)}² = ${nf(rnd(a * q * q, 2))}`, 'Calculer le carré en premier.'),
        C('Pourquoi ne pas utiliser une droite ?', 'La hausse est de plus en plus forte d’une étape à l’autre', ['Les valeurs sont trop grandes', 'Il y a trop de points', 'Une droite ne permet jamais de prévoir'], `De 0 à 1, la hausse est de ${nf(rnd(P[1] - P[0], 1))}. De 4 à 5, elle est de ${nf(rnd(P[5] - P[4], 1))}.`, 'Comparer la première et la dernière hausse.')
      ]
    };
  },
  /* ---------- calculs financiers ---------- */
  interets: (c, f) => {
    const [V, t] = par<[number, number]>(f, [[5000, 4], [2000, 5], [3000, 6], [8000, 5], [4000, 10]]), I = (V * t) / 100, A = (n: number) => V + I * n, B = (n: number) => V * (1 + t / 100) ** n, L = V * 1.5;
    let n = 1; while (B(n) <= L) n++;
    return {
      t: 'Deux façons de faire grandir une somme',
      s: `Pour ${c.projet}, on place ${nf(V)} € à ${t} % par an. Placement A : ${I} € de gain chaque année. Placement B : le gain de l’année est ajouté à la somme placée, et il rapporte à son tour. On voudrait dépasser ${nf(L)} €.`,
      q: [
        M(`Trouver le nombre d'années pour que le placement B dépasse ${nf(L)} €.`, [G(S('Années', 0, n + 2, 1, 0), 'Un an de moins', 'Un an de plus')], objet(etapes({ nom: 'Année', de: 0, a: n + 2, V: A, W: B, noms: ['Placement A', 'Placement B'], u: '€', d: 0, seuil: { v: L, t: `${nf(L)} €` } })), (x) => x === n, `Après ${n} ans, le placement B donne environ ${nf(rnd(B(n), 0))} € et le placement A ${nf(A(n))} €.`, 'Chercher la première année où la colonne orange dépasse la ligne en pointillés.'),
        N('Placement B : calculer la somme après 1 an.', B(1), `${nf(V)} × ${nf(1 + t / 100)} = ${nf(rnd(B(1), 2))}`, 'Ajouter le gain de la première année.', { unit: '€' }),
        N('Placement B : calculer la somme après 2 ans.', rnd(B(2), 2), `${nf(rnd(B(1), 2))} × ${nf(1 + t / 100)} = ${nf(rnd(B(2), 2))}`, `Multiplier la somme précédente par ${nf(1 + t / 100)}.`, { unit: '€' }),
        C('Pourquoi le placement B rapporte-t-il davantage la deuxième année ?', 'Le gain est calculé sur une somme plus grande', ['Le pourcentage augmente chaque année', 'La somme de départ est plus grande', 'La banque ajoute une prime'], `La deuxième année, le gain est calculé sur ${nf(rnd(B(1), 2))} €, et non sur ${nf(V)} €.`, 'Chercher sur quelle somme le gain est calculé.')
      ]
    };
  },
  l_taux: (c, f) => {
    const [V, m] = par<[number, number]>(f, [[2000, 1], [1000, 2], [5000, 0.5], [3000, 1.5], [4000, 0.8]]), q = 1 + m / 100, B = (x: number) => V * q ** x, A = rnd(12 * m, 2), g = rnd((q ** 12 - 1) * 100, 2);
    return {
      t: 'Un petit pourcentage chaque mois',
      s: `Pour ${c.projet}, on veut placer ${nf(V)} € pendant un an. La banque A propose ${pct(m)} par mois : chaque gain est ajouté à la somme placée. La banque B propose ${pct(A)} en une seule fois, à la fin de l’année.`,
      q: [
        M('Avancer jusqu’à la fin de l’année dans la banque A.', [G(S('Mois', 0, 12, 1, 0), 'Un mois de moins', 'Un mois de plus')], objet(etapes({ nom: 'Gain de la banque A, mois', de: 0, a: 12, V: (x) => B(x) - V, u: '€', seuil: { v: (V * A) / 100, t: `Banque B : ${nf((V * A) / 100)} € de gain` } })), (x) => x === 12, `La banque A donne ${nf(rnd(B(12), 2))} € et la banque B ${nf(rnd(V * (1 + A / 100), 2))} €.`, 'Une année compte 12 mois.'),
        N('Banque B : calculer la somme après un an.', rnd(V * (1 + A / 100), 2), `${nf(V)} × ${nf(rnd(1 + A / 100, 4))} = ${nf(rnd(V * (1 + A / 100), 2))}`, `Ajouter ${nf(A)} % de la somme placée.`, { unit: '€' }),
        N('Banque A : calculer la somme après 2 mois. Arrondir au centième si besoin.', rnd(B(2), 2), `${nf(V)} × ${nf(q)}² ${ap(B(2), 2)}`, `Multiplier deux fois par ${nf(q)}.`, { unit: '€', tol: 0.006 }),
        C(`En un an, la banque A multiplie la somme par ${nf(q)}^{12} ≈ ${nf(rnd(q ** 12, 4))}. Quel pourcentage de gain cela représente-t-il ?`, `Environ ${pct(g)}`, [`Exactement ${pct(A)}`, `Environ ${pct(rnd(100 + g, 2))}`, `Environ ${pct(rnd(g / 12, 2))}`], `${nf(rnd(q ** 12, 4))} − 1 = ${nf(rnd(q ** 12 - 1, 4))}, soit ${pct(g)}.`, 'Retirer 1, puis multiplier par 100.')
      ]
    };
  },
  l_emprunt: (c, f) => {
    const [V, A, t] = par<[number, number, number]>(f, [[6000, 1500, 4], [8000, 2000, 3], [10000, 2500, 5], [12000, 3000, 5], [4500, 1500, 6]]), n = V / A, D = (k: number) => V - (k - 1) * A, I = (k: number) => (D(k) * t) / 100, tot = Array.from({ length: n }, (_, k) => I(k + 1)).reduce((x, y) => x + y, 0);
    return {
      t: 'Le vrai coût d’un emprunt',
      s: `Pour ${c.projet}, ${c.lieu.charAt(0).toLowerCase() + c.lieu.slice(1)} emprunte ${nf(V)} € à ${t} % par an. Chaque année, on rend ${nf(A)} € de la somme empruntée, plus les intérêts calculés sur la somme encore due.`,
      q: [
        M(`Trouver l'année où les intérêts sont de ${I(n)} €.`, [G(S('Année', 1, n, 1, 1), 'Année précédente', 'Année suivante')], objet({ ...etapes({ nom: 'Intérêts de l’année', de: 1, a: n, V: I, u: '€' }), b: (x) => `Année ${x}. Somme encore due : <b>${nf(D(x))} €</b><br>Intérêts de l’année : <b>${nf(rnd(I(x), 2))} €</b>` }), (x) => x === n, `L'année ${n}, on doit encore ${nf(D(n))} € : ${nf(D(n))} × {${t}|100} = ${I(n)}`, 'Les intérêts diminuent chaque année.'),
        N('Calculer les intérêts de la première année.', I(1), `${nf(V)} × {${t}|100} = ${I(1)}`, `Calculer ${t} % de la somme empruntée.`, { unit: '€' }),
        N('Calculer la somme totale payée la première année.', A + I(1), `${nf(A)} + ${I(1)} = ${nf(A + I(1))}`, 'Ajouter les intérêts à la somme rendue.', { unit: '€' }),
        N('Calculer le total des intérêts payés jusqu’à la fin.', tot, `${Array.from({ length: n }, (_, k) => nf(I(k + 1))).join(' + ')} = ${nf(tot)}`, 'Additionner les intérêts de toutes les années.', { unit: '€' })
      ]
    };
  },
  /* ---------- espace, trigonométrie ---------- */
  l_espace: (_c, f) => {
    const [s, m] = par<[string, string]>(f, [
      ['Un pont roulant déplace une charge dans un atelier.', 'la charge'], ['Un drone fait l’inventaire d’une réserve de magasin.', 'le drone'], ['Un bras automatique range des boîtes dans un local d’archives.', 'le bras'], ['Un robot range des bouteilles dans une grande cave.', 'le robot'], ['Un lève-personne sur rail déplace un patient dans une chambre.', 'le lève-personne']
    ]), M_ = maj(m);
    return {
      t: 'Trois nombres pour une position',
      s: `${s} Sa position est donnée par trois nombres, en mètres : l’avancée _x, le décalage _y et la hauteur _z. Ici, l’avancée est fixée à 2 m.`,
      q: [
        origine('l_espace', { c: `Amener ${m} sur la cible.`, non: `${M_} n'est pas sur la cible.` }),
        X('Lire les coordonnées de la cible.', (h) => [`(2 ; ${h(5)} ; ${h(4)})`], 'Le décalage est de 5 m et la hauteur de 4 m.', 'Lire les deux réglages de la figure.'),
        N('Calculer 2² + 5² + 4².', 45, '4 + 25 + 16 = 45', 'Calculer chaque carré, puis additionner.'),
        N('Pour la position (2 ; 4 ; 4), la somme des carrés est 36. La distance au départ est la racine carrée de ce nombre. Calculer cette distance.', 6, '6 × 6 = 36', 'Chercher le nombre positif dont le carré est 36.', { unit: 'm' })
      ]
    };
  },
  l_eqtrig: (_c, f) => {
    const s = par(f, ['Un bras de soudure de 1 m tourne autour d’un axe fixe.', 'Le bras d’un portique antivol de 1 m tourne autour d’un axe fixe.', 'La barrière d’un parking d’entreprise mesure 1 m et tourne autour d’un axe fixe.', 'Le bras d’un batteur géant mesure 1 m et tourne autour d’un axe fixe.', 'Le bras d’un appareil de radiologie mesure 1 m et tourne autour d’un axe fixe.']);
    return {
      t: 'Deux angles pour une même mesure',
      s: `${s} Un capteur mesure seulement la position horizontale de son extrémité. Pour un angle de 60°, le capteur affiche 0,5 m.`,
      q: [
        origine('l_eqtrig', {}),
        N('Quelle est la plus grande valeur que le capteur peut afficher ?', 1, 'Le bras mesure 1 m : son extrémité ne peut pas être plus loin.', 'Placer le bras à l’horizontale, vers la droite.', { unit: 'm' }),
        N('Le capteur peut-il afficher 1,5 m ? Donner le nombre d’angles qui conviennent.', 0, 'La position horizontale reste comprise entre −1 et 1.', 'Comparer 1,5 m à la longueur du bras.'),
        N('Pour 45°, le capteur affiche environ 0,71 m. Quel angle négatif donne la même valeur ?', -45, 'Les deux positions du bras sont symétriques par rapport à l’axe horizontal.', 'Utiliser la symétrie trouvée avec 60°.', { unit: '°' })
      ]
    };
  },
  py_seuil: (_c, f) => {
    const [t, s, a, q, L, u] = par<[string, string, number, number, number, string]>(f, [
      ['Une fuite qui s’aggrave', 'Une fuite d’huile fait perdre 5 mL le premier jour. La perte double chaque jour. Il faut arrêter la machine dès qu’elle atteint au moins 100 mL.', 5, 2, 100, 'mL'],
      ['Une annonce qui fait le tour', 'Une annonce de vente est vue 10 fois le premier jour. Son nombre de vues triple chaque jour. On attend au moins 500 vues.', 10, 3, 500, 'vues'],
      ['Des demandes en hausse', 'Un nouveau service en ligne reçoit 15 demandes le premier jour. Ce nombre double chaque jour. Il faut du renfort dès qu’il atteint au moins 200 demandes.', 15, 2, 200, 'demandes'],
      ['Des avis en ligne', 'Un restaurant reçoit 3 avis le premier mois. Ce nombre double chaque mois. Le patron attend au moins 50 avis dans le mois.', 3, 2, 50, 'avis'],
      ['Des moustiques dans un jardin', 'Un piège capture 4 moustiques le premier jour. Ce nombre triple chaque jour. Il faut traiter dès qu’il atteint au moins 300 moustiques.', 4, 3, 300, 'moustiques']
    ]);
    const V = (n: number) => a * q ** (n - 1); let n = 1; while (V(n) < L) n++;
    const r = f === 'hotellerie' ? 'mois' : 'jour';
    return {
      t, s,
      f: py(`u = ${a}`, 'n = 1', `while u < ${L}:`, `    u = u * ${q}`, '    n = n + 1', 'print(n)'),
      q: [
        M(`Trouver le premier ${r} où la valeur atteint au moins ${L}.`, [G(S(maj(r), 1, n + 1, 1, 1), 'Revenir en arrière', `Avancer d’un ${r}`)], objet(etapes({ nom: maj(r), de: 1, a: n + 1, V, u, seuil: { v: L, t: `${L} ${u}` } })), (x) => x === n, `${maj(r)} ${n} : ${nf(V(n))} ${u}`, 'Chercher la première valeur qui atteint le seuil.'),
        X('Suivre le programme pas à pas.', (h) => [`Au départ : u = ${h(a)} et n = ${h(1)}`, `Après une répétition : u = ${h(V(2))} et n = ${h(2)}`, `Après deux répétitions : u = ${h(V(3))} et n = ${h(3)}`], `On multiplie u par ${q} et on ajoute 1 à n.`, 'Lire les deux lignes décalées.'),
        C('À quel moment le programme arrête-t-il de répéter ?', `Dès que u est supérieur ou égal à ${L}`, [`Dès que n est égal à ${L}`, `Dès que u est inférieur à ${L}`, 'Après une seule répétition'], `Le programme répète tant que u est plus petit que ${L}.`, 'Lire la ligne qui commence par while.'),
        N('Quel nombre le programme affiche-t-il à la fin ?', n, `La valeur ${nf(V(n))} est obtenue au numéro ${n}.`, 'La dernière ligne affiche n.')
      ]
    };
  }
};
void tt;
