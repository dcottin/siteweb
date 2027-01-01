/** Niveaux 2 et 3 : notions de seconde bac pro (certaines sont reprises en première et en terminale). */
import { N, X, br } from '../runtime';
import { C } from './petits';
import { PLUS, PY } from './approfondir';
import { R, pick, shuffle } from '../../engine/random';
import { nf, rnd } from '../../engine/format';

const ap = (exact: number, arr: number): string => (Math.abs(exact - arr) < 1e-9 ? '=' : '≈');

PLUS('coef_mult', 2, () => {
  const c = pick([1.15, 0.85, 1.2, 0.7]), v = pick([200, 400, 600]), h = c > 1, t = rnd(Math.abs(c - 1) * 100, 0);
  return [
    `Une valeur de ${v} € est multipliée par ${nf(c)}.`,
    C('Comment lire ce coefficient ?', `Une ${h ? 'hausse' : 'baisse'} de ${t} %`, [`Une ${h ? 'baisse' : 'hausse'} de ${t} %`, `Une ${h ? 'hausse' : 'baisse'} de ${rnd(c * 100, 0)} %`, `Une hausse de ${nf(c)} €`], `${nf(c)} ${h ? '− 1' : ''}${h ? ` = ${nf(rnd(c - 1, 2))}` : `= 1 − ${nf(rnd(1 - c, 2))}`}`),
    N('Calculer la nouvelle valeur, en euros.', rnd(v * c, 2), `${v} × ${nf(c)} = ${nf(rnd(v * c, 2))}`),
    N('Calculer la variation, en euros.', rnd(v * c - v, 2), `${nf(rnd(v * c, 2))} − ${v} = ${nf(rnd(v * c - v, 2))}`)
  ];
});
PLUS('coef_mult', 2, () => {
  const t = pick([20, 25, 60]), v = pick([40, 80, 120]), c = 1 + t / 100;
  return [
    `Après une hausse de ${t} %, un article coûte ${nf(v * c)} €.`,
    N('Donner le coefficient multiplicateur de la hausse.', c, `1 + {${t}|100} = ${nf(c)}`),
    N('Retrouver le prix avant la hausse, en euros.', v, `{${nf(v * c)}|${nf(c)}} = ${v}`),
    C('Quelle méthode donne un résultat faux ?', `Retirer ${t} % au prix final`, [`Diviser le prix final par ${nf(c)}`, 'Chercher le nombre qui, multiplié par le coefficient, donne le prix final'], `${nf(v * c)} × ${nf(1 - t / 100)} = ${nf(rnd(v * c * (1 - t / 100), 2))}, et non ${v}.`)
  ];
});
PLUS('coef_mult', 3, () => {
  const t = pick([20, 25, 50]), c = 1 - t / 100, r = rnd(1 / c, 4);
  return [
    `Un prix baisse de ${t} %. On cherche la hausse qui permet de revenir exactement au prix de départ.`,
    N('Donner le coefficient multiplicateur de la baisse.', c, `1 − {${t}|100} = ${nf(c)}`),
    X('Calculer le coefficient qui annule cette baisse. Arrondir au centième si besoin.', (f) => [`{1|${f(c)}} ${ap(1 / c, rnd(r, 2))} ${f(rnd(r, 2))}`], 'Le produit des deux coefficients doit être égal à 1.'),
    N('En déduire le pourcentage de hausse. Arrondir à l’unité.', Math.round((r - 1) * 100), `${nf(rnd(r, 2))} − 1 = ${nf(rnd(r - 1, 2))}`),
    C(`Pourquoi n’est-ce pas ${t} % ?`, 'La hausse s’applique à un prix plus petit', ['Le prix de départ a changé', 'Les pourcentages s’ajoutent', 'La hausse s’applique à un prix plus grand'], 'Il faut un pourcentage plus grand pour regagner la même somme.')
  ];
});
PLUS('coef_mult', 3, () => {
  const a = pick([10, 20]), b = pick([5, 15]), n = 1000, g = rnd((1 + a / 100) * (1 - b / 100), 4);
  return [
    `Un atelier produit ${nf(n)} pièces par mois. La production augmente de ${a} %, puis baisse de ${b} %.`,
    X('Calculer la production à chaque étape.', (f) => [`Après la hausse : ${f(n * (1 + a / 100))}`, `Après la baisse : ${f(rnd(n * g, 1))}`], `${nf(n)} × ${nf(1 + a / 100)} = ${nf(n * (1 + a / 100))}, puis × ${nf(1 - b / 100)}.`),
    N('Calculer le coefficient multiplicateur global.', g, `${nf(1 + a / 100)} × ${nf(1 - b / 100)} = ${nf(g)}`),
    N('En déduire l’évolution globale, en pourcentage.', rnd((g - 1) * 100, 2), `${nf(g)} − 1 = ${nf(rnd(g - 1, 4))}`),
    C('On échange l’ordre des deux évolutions. Que devient la production finale ?', 'Elle est la même', ['Elle est plus grande', 'Elle est plus petite', 'Elle dépend de la production de départ'], 'L’ordre des facteurs ne change pas un produit.')
  ];
});
PLUS('evolution', 2, () => {
  const v = pick([250, 400, 800]), t = pick([-15, -20, 12, 35]), w = rnd(v * (1 + t / 100), 2);
  return [
    `La consommation d’un local passe de ${v} kWh à ${nf(w)} kWh.`,
    X('Calculer la variation absolue et le taux d’évolution.', (f) => [`Variation : ${f(w - v)} kWh`, `Taux : ${f(t)} %`], `${nf(w)} − ${v} = ${nf(w - v)} et {${nf(w - v)}|${v}} = ${nf(t / 100)}`),
    N('Le mois suivant, la consommation varie du même nombre de kWh. Calculer la nouvelle consommation.', rnd(2 * w - v, 2), `${nf(w)} ${w > v ? '+' : '−'} ${nf(Math.abs(w - v))} = ${nf(rnd(2 * w - v, 2))}`),
    C('Le taux d’évolution est-il alors le même que le mois précédent ?', 'Non, car la valeur de départ a changé', ['Oui, car la variation est la même', 'Oui, car le local est le même', 'Non, car l’unité a changé'], 'On divise toujours par la valeur de départ.')
  ];
});
PLUS('evolution', 2, () => {
  const a = pick([20, 40, 50]), b = a * pick([1.1, 1.3, 1.5]);
  return [
    `Une remise passe de ${a} € à ${nf(rnd(b, 1))} €. Un vendeur calcule {${nf(rnd(b - a, 1))}|${nf(rnd(b, 1))}} pour trouver le taux d’évolution.`,
    C('Quelle est son erreur ?', 'Il divise par la valeur d’arrivée', ['Il soustrait dans le mauvais sens', 'Il oublie de multiplier par 2', 'Il compare deux grandeurs différentes'], 'Le taux d’évolution se calcule par rapport à la valeur de départ.'),
    N('Calculer le bon taux, en pourcentage.', rnd(((b - a) / a) * 100, 1), `{${nf(rnd(b - a, 1))}|${a}} = ${nf(rnd((b - a) / a, 3))}`),
    N(`La remise augmente encore du même pourcentage. Calculer la nouvelle remise, en euros.`, rnd((b * b) / a, 2), `${nf(rnd(b, 1))} × ${nf(rnd(b / a, 2))} = ${nf(rnd((b * b) / a, 2))}`)
  ];
});
PLUS('evolution', 3, () => {
  const v = pick([2000, 5000]), t1 = pick([10, 20]), w = v * (1 + t1 / 100), obj = v * 1.5;
  return [
    `Une boutique veut passer de ${nf(v)} à ${nf(obj)} clients en deux ans. La première année, la hausse est de ${t1} %.`,
    N('Calculer le nombre de clients après un an.', w, `${nf(v)} × ${nf(1 + t1 / 100)} = ${nf(w)}`),
    N('Calculer le nombre de clients à gagner la seconde année.', obj - w, `${nf(obj)} − ${nf(w)} = ${nf(obj - w)}`),
    N('Calculer le taux d’évolution nécessaire la seconde année, en pourcentage. Arrondir au dixième si besoin.', rnd(((obj - w) / w) * 100, 1), `{${nf(obj - w)}|${nf(w)}} ${Math.abs((obj - w) / w - rnd((obj - w) / w, 3)) < 1e-9 ? '=' : '≈'} ${nf(rnd((obj - w) / w, 3))}`),
    C(`Une personne répond ${50 - t1} %. Quelle est son erreur ?`, 'Elle soustrait deux taux qui n’ont pas la même base', ['Elle oublie la première année', 'Elle prend la valeur absolue', 'Elle arrondit trop tôt'], 'Le second taux s’applique au nombre de clients après un an.')
  ];
});
PLUS('evolution', 3, () => {
  const p = pick([4, 5, 8]), q = p + pick([1, 2]);
  return [
    `Le taux de retour des colis d’un site passe de ${p} % à ${q} %.`,
    N('Calculer l’écart, en points de pourcentage.', q - p, `${q} − ${p} = ${q - p}`),
    N('Calculer le taux d’évolution de ce taux de retour, en pourcentage.', rnd(((q - p) / p) * 100, 1), `{${q} − ${p}|${p}} = ${nf(rnd((q - p) / p, 3))}`),
    N('Le site envoie 3 000 colis. Calculer le nombre de retours supplémentaires.', 30 * (q - p), `{${q - p}|100} × 3 000 = ${30 * (q - p)}`),
    C('Quelle phrase est juste ?', `Le taux a augmenté de ${q - p} point${q - p > 1 ? 's' : ''}`, [`Le taux a augmenté de ${q - p} %`, `Le nombre de colis a augmenté de ${q - p} %`, `Le taux a augmenté de ${q} points`], 'On compare deux pourcentages avec des points.')
  ];
});
PLUS('tva', 2, () => {
  const t = pick([5.5, 10, 20]), ht = pick([40, 80, 200]), ttc = rnd(ht * (1 + t / 100), 2);
  return [
    `Une facture indique ${nf(rnd(ttc - ht, 2))} € de TVA, au taux de ${nf(t)} %.`,
    N('Retrouver le prix HT, en euros.', ht, `{${nf(rnd(ttc - ht, 2))}|${nf(t / 100)}} = ${ht}`),
    N('Calculer le prix TTC, en euros.', ttc, `${ht} + ${nf(rnd(ttc - ht, 2))} = ${nf(ttc)}`),
    C('Quelle opération fait passer directement du prix TTC au prix HT ?', `Diviser par ${nf(1 + t / 100)}`, [`Multiplier par ${nf(rnd(1 - t / 100, 3))}`, `Soustraire ${nf(t)}`, `Multiplier par ${nf(1 + t / 100)}`], `Le prix TTC est égal au prix HT multiplié par ${nf(1 + t / 100)}.`)
  ];
});
PLUS('tva', 2, () => {
  const ht = pick([50, 120, 250]), r = pick([10, 20]), n = ht * (1 - r / 100);
  return [
    `Un article coûte ${ht} € HT. Un client professionnel obtient une remise de ${r} % sur le prix HT. La TVA est de 20 %.`,
    N('Calculer le prix HT après la remise, en euros.', n, `${ht} × ${nf(1 - r / 100)} = ${nf(n)}`),
    N('Calculer le prix TTC à payer, en euros.', rnd(n * 1.2, 2), `${nf(n)} × 1,2 = ${nf(rnd(n * 1.2, 2))}`),
    N('La remise est calculée sur le prix TTC au lieu du prix HT. Calculer le prix TTC obtenu, en euros.', rnd(ht * 1.2 * (1 - r / 100), 2), `${ht} × 1,2 × ${nf(1 - r / 100)} = ${nf(rnd(ht * 1.2 * (1 - r / 100), 2))}. C’est le même prix.`)
  ];
});
PLUS('tva', 3, () => {
  const a = pick([100, 200]), b = pick([300, 400]);
  const tv = a * 0.055 + b * 0.2;
  return [
    br('Une commande contient deux sortes de produits.', `• Produits alimentaires : ${a} € HT, TVA à 5,5 %`, `• Matériel : ${b} € HT, TVA à 20 %`),
    X('Calculer les montants de TVA.', (f) => [`Alimentaire : ${f(rnd(a * 0.055, 2))} €`, `Matériel : ${f(b * 0.2)} €`], `${a} × 0,055 = ${nf(rnd(a * 0.055, 2))} et ${b} × 0,2 = ${b * 0.2}`),
    N('Calculer le total TTC, en euros.', rnd(a + b + tv, 2), `${a} + ${b} + ${nf(rnd(tv, 2))} = ${nf(rnd(a + b + tv, 2))}`),
    N('Calculer le taux de TVA moyen de la commande, en pourcentage. Arrondir au dixième.', rnd((tv / (a + b)) * 100, 1), `{${nf(rnd(tv, 2))}|${a + b}} ≈ ${nf(rnd(tv / (a + b), 3))}`),
    C('Pourquoi ce taux n’est-il pas la moyenne de 5,5 et de 20 ?', 'Les deux montants HT sont différents', ['La TVA est toujours arrondie', 'Il y a deux factures', 'Les taux ne s’additionnent jamais'], 'Le taux du montant le plus élevé compte davantage.')
  ];
});
PLUS('tva', 3, () => {
  const c = pick([120, 240, 360]), v = c * 2;
  return [
    `Une entreprise achète du matériel ${nf(c * 1.2)} € TTC et le revend ${nf(v * 1.2)} € TTC. La TVA est de 20 %. Elle verse à l’État la TVA des ventes, moins celle des achats.`,
    X('Retrouver les prix HT.', (f) => [`Achat : ${f(c)} €`, `Vente : ${f(v)} €`], `{${nf(c * 1.2)}|1,2} = ${c} et {${nf(v * 1.2)}|1,2} = ${v}`),
    N('Calculer la TVA à verser, en euros.', rnd((v - c) * 0.2, 2), `${nf(v * 0.2)} − ${nf(c * 0.2)} = ${nf(rnd((v - c) * 0.2, 2))}`),
    N('Calculer la marge HT, en euros.', v - c, `${v} − ${c} = ${v - c}`)
  ];
});
PLUS('l_prix', 2, () => {
  const pa = pick([40, 60, 80]), fr = pick([5, 10]), tm = pick([30, 50]), cr = pa + fr, pv = cr * (1 + tm / 100);
  return [
    `Un commerçant achète un article ${pa} € HT, avec ${fr} € de frais. Il ajoute une marge de ${tm} % du coût.`,
    N('Calculer le coût de l’article, en euros.', cr, `${pa} + ${fr} = ${cr}`),
    N('Calculer le prix de vente HT, en euros.', rnd(pv, 2), `${cr} × ${nf(1 + tm / 100)} = ${nf(rnd(pv, 2))}`),
    N('Calculer la part de la marge dans le prix de vente HT, en pourcentage. Arrondir au dixième.', rnd(((pv - cr) / pv) * 100, 1), `{${nf(rnd(pv - cr, 2))}|${nf(rnd(pv, 2))}} ≈ ${nf(rnd((pv - cr) / pv, 3))}`),
    C('Pourquoi ce pourcentage est-il plus petit que le taux de marge de départ ?', 'On divise par le prix de vente, qui est plus grand', ['On a oublié les frais', 'La TVA est enlevée', 'La marge a diminué'], 'La marge en euros est la même, mais la référence change.')
  ];
});
PLUS('l_prix', 2, () => {
  const b = pick([500, 800, 1200]), r = pick([5, 10]), e = 2, n = b * (1 - r / 100), f2 = rnd(n * 0.98, 2);
  return [
    `Un prix brut de ${nf(b)} € HT bénéficie d’une remise de ${r} %, puis d’un escompte de ${e} % sur le prix déjà réduit.`,
    N('Calculer le prix après la remise, en euros.', n, `${nf(b)} × ${nf(1 - r / 100)} = ${nf(n)}`),
    N('Calculer le prix après l’escompte, en euros.', f2, `${nf(n)} × 0,98 = ${nf(f2)}`),
    N('Calculer le taux de réduction global, en pourcentage.', rnd((1 - (1 - r / 100) * 0.98) * 100, 2), `1 − ${nf(1 - r / 100)} × 0,98 = ${nf(rnd(1 - (1 - r / 100) * 0.98, 4))}`)
  ];
});
PLUS('l_prix', 3, () => {
  const pv = pick([60, 120, 180]), tm = pick([20, 50]), ht = pv / 1.2, co = rnd(ht / (1 + tm / 100), 2);
  return [
    `Un magasin veut vendre un article ${pv} € TTC, avec une TVA de 20 % et une marge égale à ${tm} % du coût.`,
    N('Calculer le prix de vente HT, en euros.', ht, `{${pv}|1,2} = ${nf(ht)}`),
    N('Calculer le coût maximal de l’article, en euros. Arrondir au centime si besoin.', co, `{${nf(ht)}|${nf(1 + tm / 100)}} ${ap(ht / (1 + tm / 100), co)} ${nf(co)}`),
    N('En déduire la marge par article, en euros.', rnd(ht - co, 2), `${nf(ht)} − ${nf(co)} = ${nf(rnd(ht - co, 2))}`),
    C('Le fournisseur augmente son prix. Que faut-il faire pour garder le même taux de marge ?', 'Augmenter le prix de vente', ['Baisser le prix de vente', 'Ne rien changer', 'Supprimer la TVA'], 'La marge est un pourcentage du coût.')
  ];
});
PLUS('l_prix', 3, () => {
  const c = pick([8, 10]), p = c * 2, n = pick([100, 200]), q = n / 4, s = c * 1.5;
  return [
    `Un commerçant achète ${n} écharpes à ${c} € HT. Il en vend ${n - q} à ${p} € HT, puis solde les autres à ${s} € HT.`,
    N('Calculer le coût total d’achat, en euros.', n * c, `${n} × ${c} = ${nf(n * c)}`),
    N('Calculer la recette totale HT, en euros.', (n - q) * p + q * s, `${n - q} × ${p} + ${q} × ${s} = ${nf((n - q) * p)} + ${nf(q * s)} = ${nf((n - q) * p + q * s)}`),
    N('Calculer la marge totale, en euros.', (n - q) * p + q * s - n * c, `${nf((n - q) * p + q * s)} − ${nf(n * c)} = ${nf((n - q) * p + q * s - n * c)}`),
    N('Calculer la marge moyenne par écharpe, en euros.', ((n - q) * p + q * s - n * c) / n, `{${nf((n - q) * p + q * s - n * c)}|${n}} = ${nf(((n - q) * p + q * s - n * c) / n)}`)
  ];
});
PLUS('l_intsimp', 2, () => {
  const k = pick([1200, 3600, 6000]), t = pick([3, 5]), m = pick([4, 8, 10]), i = (k * t * m) / 1200;
  return [
    `On place ${nf(k)} € pendant ${m} mois, à intérêts simples. Le taux annuel est de ${t} %.`,
    N('Calculer les intérêts pour une année complète, en euros.', (k * t) / 100, `${nf(k)} × ${nf(t / 100)} = ${nf((k * t) / 100)}`),
    N(`Calculer les intérêts pour ${m} mois, en euros.`, i, `${nf((k * t) / 100)} × {${m}|12} = ${nf(i)}`),
    N('Calculer la valeur acquise, en euros.', k + i, `${nf(k)} + ${nf(i)} = ${nf(k + i)}`),
    C('On double la durée. Que deviennent les intérêts ?', 'Ils doublent', ['Ils ne changent pas', 'Ils sont multipliés par 4', 'Ils augmentent du taux annuel'], 'Les intérêts simples sont proportionnels à la durée.')
  ];
});
PLUS('l_intsimp', 2, () => {
  const k = pick([7200, 3600]), t = pick([4, 5]), d = pick([45, 90]), i = (k * t * d) / 36000;
  return [
    `Un placement à intérêts simples de ${nf(k)} € dure ${d} jours. Le taux annuel est de ${t} %. Une année compte 360 jours pour ce calcul.`,
    X('Écrire la durée en fraction d’année.', (f) => [`{${f(d)}|${f(360)}} = {1|${f(360 / d)}}`], `On simplifie par ${d}.`),
    N('Calculer les intérêts, en euros.', i, `${nf(k)} × ${nf(t / 100)} × {1|${360 / d}} = ${nf(i)}`),
    N('Calculer le capital qui rapporterait 100 € dans les mêmes conditions, en euros.', rnd((100 * 36000) / (t * d), 0), `{100 × 36 000|${t} × ${d}} = ${nf(rnd((100 * 36000) / (t * d), 0))}`)
  ];
});
PLUS('l_intsimp', 3, () => {
  const k = pick([2000, 4000]), t1 = 3, t2 = pick([4, 5]);
  return [
    `Une personne répartit ${nf(2 * k)} € en deux placements égaux à intérêts simples. Les taux annuels sont de ${t1} % et ${t2} %.`,
    X('Calculer les intérêts annuels.', (f) => [`À ${t1} % : ${f((k * t1) / 100)} €`, `À ${t2} % : ${f((k * t2) / 100)} €`], `Chaque placement est de ${nf(k)} €.`),
    N('Calculer le taux annuel moyen obtenu sur l’ensemble, en pourcentage.', (t1 + t2) / 2, `{${(k * (t1 + t2)) / 100}|${nf(2 * k)}} = ${nf((t1 + t2) / 200)}`),
    N('Calculer la durée nécessaire pour gagner 20 % de la somme totale, en années. Arrondir au dixième.', rnd(40 / (t1 + t2), 1), `{20|${nf((t1 + t2) / 2)}} ${ap(40 / (t1 + t2), rnd(40 / (t1 + t2), 1))} ${nf(rnd(40 / (t1 + t2), 1))}`)
  ];
});
PLUS('l_intsimp', 3, () => {
  const k = pick([1500, 2500]), t = pick([2, 4]), i = (k * t) / 100;
  return [
    `La valeur acquise d’un placement à intérêts simples de ${nf(k)} € à ${t} % par an est notée V(_n), où _n est le nombre d’années.`,
    X('Calculer des valeurs.', (f) => [`V(1) = ${f(k + i)}`, `V(3) = ${f(k + 3 * i)}`], `Chaque année rapporte ${nf(i)} €.`),
    C('Quelle formule donne V(_n) ?', `V(_n) = ${nf(k)} + ${nf(i)}_n`, [`V(_n) = ${nf(k)} × ${nf(1 + t / 100)}_n`, `V(_n) = ${nf(i)} + ${nf(k)}_n`, `V(_n) = ${nf(k + i)}_n`], 'On ajoute la même somme chaque année : c’est une fonction affine.'),
    N(`Trouver le nombre d’années nécessaire pour atteindre ${nf(k + 10 * i)} €.`, 10, `{${nf(k + 10 * i)} − ${nf(k)}|${nf(i)}} = 10`)
  ];
});
PLUS('l_ineq', 2, () => {
  const a = R(2, 5), b = R(3, 9), x = R(3, 8);
  return [
    `On veut résoudre l’inéquation ${a + 2}_x − ${b} > 2_x + ${a * x - b}.`,
    X('Regrouper les termes.', (f) => [`${f(a)}_x > ${f(a * x)}`], `On soustrait 2_x et on ajoute ${b} aux deux membres.`),
    C('Quelles sont les solutions ?', `Les nombres plus grands que ${x}`, [`Les nombres plus petits que ${x}`, `Le nombre ${x} seulement`, `Les nombres plus grands que −${x}`], `On divise par ${a}, qui est positif : le sens ne change pas.`),
    C('Comment écrire cet ensemble de solutions ?', `]${x} ; +∞[`, [`[${x} ; +∞[`, `]−∞ ; ${x}[`, `]−∞ ; ${x}]`], `${x} n’est pas solution, car l’inégalité est stricte.`)
  ];
});
PLUS('l_ineq', 2, () => {
  const x = R(4, 9), a = R(2, 5);
  return [
    `On étudie l’inéquation −${a}_x ≤ −${a * x}. Deux élèves proposent une solution.`,
    C('Quel élève a raison ?', `Celui qui écrit _x ≥ ${x}`, [`Celui qui écrit _x ≤ ${x}`, 'Les deux', 'Aucun des deux'], `On divise par −${a}, qui est négatif : le sens de l’inégalité change.`),
    X('Contrôler avec deux nombres.', (f) => [`Pour _x = ${x + 1} : −${a} × ${x + 1} = ${f(-a * (x + 1))}`, `Pour _x = 0 : −${a} × 0 = ${f(0)}`], `Seul le premier résultat est inférieur ou égal à −${a * x}.`),
    N('Donner le plus petit nombre entier solution.', x, `L’inégalité est large : ${x} est solution.`)
  ];
});
PLUS('l_ineq', 3, () => {
  const f1 = pick([30, 40]), a = R(3, 5), b = a + R(4, 6), s = f1 / (b - a);
  return [
    br('Deux formules sont proposées pour un abonnement.', `• Formule A : ${f1} € par an, puis ${a} € par séance`, `• Formule B : ${b} € par séance`, 'On note _x le nombre de séances.'),
    C('Quelle inéquation traduit « la formule A est moins chère » ?', `${f1} + ${a}_x < ${b}_x`, [`${f1} + ${a}_x > ${b}_x`, `${f1} + ${b}_x < ${a}_x`, `${f1 + a}_x < ${b}_x`], 'Le prix de la formule A doit être le plus petit.'),
    N('Trouver le nombre minimal de séances pour que la formule A soit moins chère.', Math.floor(s) + 1, `${b - a}_x > ${f1}, donc _x > {${f1}|${b - a}} ${ap(s, rnd(s, 2))} ${nf(rnd(s, 2))}.`),
    N('Calculer l’économie réalisée avec la formule A pour 20 séances, en euros.', 20 * (b - a) - f1, `20 × ${b} − (${f1} + 20 × ${a}) = ${20 * b} − ${f1 + 20 * a} = ${20 * (b - a) - f1}`)
  ];
});
PLUS('l_ineq', 3, () => {
  const a = R(2, 4), b = R(1, 5), p = R(1, 3), q = p + R(4, 6);
  return [
    `Un nombre _x doit vérifier ${a * p + b} ≤ ${a}_x + ${b} ≤ ${a * q + b}.`,
    X('Encadrer le terme en _x.', (f) => [`${f(a * p)} ≤ ${a}_x ≤ ${f(a * q)}`], `On soustrait ${b} aux trois membres.`),
    X('Encadrer _x.', (f) => [`${f(p)} ≤ _x ≤ ${f(q)}`], `On divise par ${a}.`),
    N('Compter les nombres entiers solutions.', q - p + 1, `De ${p} à ${q}, bornes comprises.`),
    C('Comment écrire cet ensemble ?', `[${p} ; ${q}]`, [`]${p} ; ${q}[`, `[${p} ; ${q}[`, `]${p} ; ${q}]`], 'Les deux bornes sont solutions.')
  ];
});
PLUS('l_syst', 2, () => {
  const x = R(2, 7), y = R(1, 6), a = R(2, 4);
  return [
    `On veut résoudre le système : _x + _y = ${x + y} et ${a}_x − _y = ${a * x - y}.`,
    C('Quelle méthode élimine directement _y ?', 'Additionner les deux équations', ['Soustraire les deux équations', 'Multiplier les deux équations', 'Diviser la première par la seconde'], '_y et −_y s’annulent.'),
    X('Calculer _x.', (f) => [`${f(a + 1)}_x = ${f((a + 1) * x)}`, `_x = ${f(x)}`], `${x + y} + ${a * x - y} = ${(a + 1) * x}`),
    N('En déduire _y.', y, `${x + y} − ${x} = ${y}`)
  ];
});
PLUS('l_syst', 2, () => {
  const x = R(2, 6), y = R(2, 6);
  return [
    `Une personne propose le couple (${x} ; ${y}) pour le système : 2_x + 3_y = ${2 * x + 3 * y} et 5_x − _y = ${5 * x - y + 1}.`,
    X('Contrôler les deux équations.', (f) => [`2 × ${x} + 3 × ${y} = ${f(2 * x + 3 * y)}`, `5 × ${x} − ${y} = ${f(5 * x - y)}`], 'On remplace _x et _y dans chaque équation.'),
    C('Ce couple est-il solution du système ?', 'Non, car la seconde équation n’est pas vérifiée', ['Oui, car la première équation est vérifiée', 'Oui, car les nombres sont entiers', 'Non, car aucune équation n’est vérifiée'], 'Il faut que les deux équations soient vraies.'),
    N('Par quel nombre faut-il multiplier la seconde équation pour éliminer _y par addition ?', 3, '−_y × 3 = −3_y, qui s’annule avec 3_y.')
  ];
});
PLUS('l_syst', 3, () => {
  const a = R(3, 6), b = R(7, 12);
  const s1 = 2 * a + 3 * b, s2 = 4 * a + b;
  return [
    br('Un artisan commande des vis et des chevilles, en boîtes.', `• Commande 1 : 2 boîtes de vis et 3 boîtes de chevilles pour ${s1} €`, `• Commande 2 : 4 boîtes de vis et 1 boîte de chevilles pour ${s2} €`, 'On note _x le prix d’une boîte de vis et _y celui d’une boîte de chevilles.'),
    X('Doubler la première équation.', (f) => [`4_x + ${f(6)}_y = ${f(2 * s1)}`], `2 × ${s1} = ${2 * s1}`),
    N('Soustraire la seconde équation et calculer _y.', b, `5_y = ${2 * s1} − ${s2} = ${5 * b}, donc _y = ${b}.`),
    N('En déduire _x.', a, `4_x = ${s2} − ${b} = ${4 * a}, donc _x = ${a}.`),
    N('Calculer le prix de 5 boîtes de chaque sorte, en euros.', 5 * (a + b), `5 × (${a} + ${b}) = ${5 * (a + b)}`)
  ];
});
PLUS('l_syst', 3, () => {
  const v = pick([20, 40]), x = pick([5, 10]), hi = pick([50, 60]);
  const t = ((v - x) * 20 + x * hi) / v;
  return [
    `On mélange deux solutions, à 20 % et à ${hi} % de produit actif, pour obtenir ${v} L à ${nf(rnd(t, 2))} %. On note _x le volume de la solution à ${hi} % et _y celui de la solution à 20 %, en litres.`,
    C('Quel système traduit la situation ?', `_x + _y = ${v} et ${nf(hi / 100)}_x + 0,2_y = ${nf(rnd((t * v) / 100, 2))}`, [`_x + _y = ${v} et 0,2_x + ${nf(hi / 100)}_y = ${nf(rnd((t * v) / 100, 2))}`, `_x + _y = ${nf(rnd(t, 2))} et ${nf(hi / 100)}_x + 0,2_y = ${v}`], 'La première équation porte sur les volumes, la seconde sur la quantité de produit actif.'),
    X('Résoudre le système.', (f) => [`_x = ${f(x)}`, `_y = ${f(v - x)}`], `On remplace _y par ${v} − _x dans la seconde équation : ${nf(rnd(hi / 100 - 0.2, 2))}_x = ${nf(rnd((t * v) / 100 - 0.2 * v, 2))}.`),
    N('Calculer la quantité de produit actif du mélange, en litres.', rnd((t * v) / 100, 2), `${nf(hi / 100)} × ${x} + 0,2 × ${v - x} = ${nf(rnd((t * v) / 100, 2))}`)
  ];
});
PLUS('l_varia', 2, () => {
  const a = -R(2, 4), m = R(1, 3), M = R(5, 8);
  return [
    br('Une fonction _f a le tableau de variations suivant :', `• de ${nf(a)} à ${m}, elle décroît de ${M} à −${m}`, `• de ${m} à 6, elle croît de −${m} à ${M - 2}`),
    X('Donner le minimum et la valeur où il est atteint.', (f) => [`Minimum : ${f(-m)}`, `Atteint pour _x = ${f(m)}`], 'C’est la plus petite valeur du tableau.'),
    X('Comparer des images.', (f) => [`_f(${m + 1}) ${f.s('<', ['<', '>'])} _f(${m + 2})`], `_f est croissante de ${m} à 6.`),
    C('Combien de solutions l’équation _f(_x) = 0 possède-t-elle ?', '2', ['0', '1', '3'], 'La fonction passe une fois par 0 en descendant et une fois en montant.')
  ];
});
PLUS('l_varia', 3, () => {
  const a = R(3, 5), b = R(7, 9), m = R(10, 15);
  return [
    br('La tension d’une batterie, en volts, varie pendant 10 heures.', `• Elle diminue pendant les ${a} premières heures, de 24 V à ${m} V.`, `• Elle reste constante jusqu’à ${b} heures.`, '• Elle augmente ensuite jusqu’à 20 V.'),
    X('Donner les extremums sur les 10 heures.', (f) => [`Maximum : ${f(24)} V`, `Minimum : ${f(m)} V`], 'On compare toutes les valeurs du tableau.'),
    N('Calculer la durée pendant laquelle la tension est constante, en heures.', b - a, `${b} − ${a} = ${b - a}`),
    N(`Calculer la baisse moyenne par heure pendant les ${a} premières heures, en volts. Arrondir au dixième.`, rnd((24 - m) / a, 1), `{24 − ${m}|${a}} ${ap((24 - m) / a, rnd((24 - m) / a, 1))} ${nf(rnd((24 - m) / a, 1))}`),
    C('Peut-on affirmer que la tension est de 22 V à un moment ?', 'Oui, pendant la première phase', ['Oui, pendant la dernière phase', 'Non, car 22 n’est pas dans le tableau', 'Non, car la tension est constante'], `Entre 24 V et ${m} V, la tension prend toutes les valeurs intermédiaires.`)
  ];
});
PLUS('l_resg', 2, () => {
  const a = R(1, 3), b = a + R(3, 5);
  return [
    br('Dans un même repère, deux courbes représentent les fonctions _f et _g sur [0 ; 10].', `Elles se coupent aux points d’abscisses ${a} et ${b}.`, `Entre ces deux points, la courbe de _f est au-dessus de celle de _g. Ailleurs, elle est en dessous.`),
    X('Donner les solutions de _f(_x) = _g(_x), de la plus petite à la plus grande.', (f) => [f(a), f(b)], 'Ce sont les abscisses des points d’intersection.'),
    C('Quelles sont les solutions de _f(_x) > _g(_x) ?', `Les nombres de ]${a} ; ${b}[`, [`Les nombres de [${a} ; ${b}]`, `Les nombres de [0 ; ${a}[`, `Les nombres de ]${b} ; 10]`], 'L’inégalité est stricte : les bornes sont exclues.'),
    N('Calculer la longueur de cet intervalle.', b - a, `${b} − ${a} = ${b - a}`)
  ];
});
PLUS('l_resg', 3, () => {
  const a = R(2, 3), b = R(6, 8);
  return [
    br('Une courbe donne le bénéfice d’un stand selon le nombre _x de produits vendus, en dizaines.', `• Le bénéfice est nul pour _x = ${a} et pour _x = ${b + 2}.`, `• Il est maximal pour _x = ${b - 1} et vaut alors 450 €.`, '• Au départ, il est égal à −200 €.'),
    X('Donner l’intervalle où le bénéfice est positif ou nul.', (f) => [`[${f(a)} ; ${f(b + 2)}]`], 'La courbe est au-dessus de l’axe des abscisses entre ces deux valeurs.'),
    N('Donner le nombre de produits à vendre pour obtenir le bénéfice maximal.', 10 * (b - 1), `${b - 1} dizaines correspondent à ${10 * (b - 1)} produits.`),
    C('Combien de solutions l’équation « bénéfice = 500 » possède-t-elle ?', 'Aucune', ['Une', 'Deux', 'Une infinité'], 'Le bénéfice ne dépasse jamais 450 €.'),
    C('Que signifie la valeur −200 au départ ?', 'Le stand a 200 € de frais sans aucune vente', ['Le stand a vendu 200 produits', 'Le stand gagne 200 €', 'La courbe est fausse'], 'Un bénéfice négatif est une perte.')
  ];
});
PLUS('fct_sens', 2, () => {
  const a = R(2, 5), x0 = R(2, 6), sg = pick([1, -1]), A = sg * a, B = -A * x0;
  const e = `${A === 1 ? '' : nf(A)}_x ${B < 0 ? '−' : '+'} ${Math.abs(B)}`;
  return [
    `On considère la fonction affine _f(_x) = ${e}.`,
    C('Quel est son sens de variation ?', A > 0 ? 'Croissante' : 'Décroissante', [A > 0 ? 'Décroissante' : 'Croissante', 'Constante', 'Elle change de sens en 0'], `Son coefficient directeur est ${nf(A)}.`),
    N('Trouver la valeur de _x qui annule _f.', x0, `${nf(A)} × ${x0} = ${nf(A * x0)}, et ${nf(A * x0)} ${B < 0 ? '−' : '+'} ${Math.abs(B)} = 0.`),
    C(`Quel est le signe de _f(_x) pour _x supérieur à ${x0} ?`, A > 0 ? 'Positif' : 'Négatif', [A > 0 ? 'Négatif' : 'Positif', 'Nul', 'Il change plusieurs fois'], `On peut vérifier : _f(${x0 + 1}) = ${nf(A)}.`)
  ];
});
PLUS('fct_sens', 2, () => {
  const a = R(3, 6), b = R(40, 60);
  return [
    br('Trois fonctions affines sont données.', `• _f(_x) = −${a}_x + ${b}`, `• _g(_x) = ${a}_x − 7`, `• _h(_x) = ${a}_x + 12`),
    C('Quelles droites sont parallèles ?', 'Celles de _g et de _h', ['Celles de _f et de _g', 'Celles de _f et de _h', 'Les trois'], 'Elles ont le même coefficient directeur.'),
    N('Calculer l’écart entre _h(_x) et _g(_x) pour n’importe quelle valeur de _x.', 19, '12 − (−7) = 12 + 7 = 19'),
    X('Comparer des images.', (f) => [`_f(3) ${f.s('>', ['<', '>'])} _f(5)`, `_g(3) ${f.s('<', ['<', '>'])} _g(5)`], '_f est décroissante et _g est croissante.')
  ];
});
PLUS('fct_sens', 3, () => {
  const v = pick([1200, 1800]), d = pick([100, 150]), n = v / d;
  return [
    `Le contenu d’une cuve, en litres, est donné par _V(_t) = ${nf(v)} − ${d}_t, où _t est le temps en minutes.`,
    N('Trouver la durée nécessaire pour vider la cuve, en minutes.', n, `{${nf(v)}|${d}} = ${n}`),
    C('Sur quel intervalle cette fonction a-t-elle un sens dans cette situation ?', `[0 ; ${n}]`, [`[0 ; ${nf(v)}]`, '[0 ; +∞[', `[${n} ; +∞[`], 'Le temps est positif et le volume ne peut pas devenir négatif.'),
    N(`Une alarme se déclenche quand il reste moins de ${2 * d} L. Trouver l’instant où ce seuil est atteint, en minutes.`, n - 2, `${nf(v)} − ${d}_t = ${2 * d}, donc _t = {${nf(v - 2 * d)}|${d}} = ${n - 2}.`),
    N('La vitesse de vidange est doublée. Calculer la nouvelle durée pour vider la cuve, en minutes.', n / 2, `{${nf(v)}|${2 * d}} = ${nf(n / 2)}`)
  ];
});
PLUS('l_carre', 2, () => {
  const a = R(2, 5), b = R(6, 9);
  return [
    `On étudie la fonction carré sur l’intervalle [−${a} ; ${b}].`,
    X('Donner le minimum et le maximum de la fonction sur cet intervalle.', (f) => [`Minimum : ${f(0)}`, `Maximum : ${f(b * b)}`], `Le minimum est atteint en 0. On compare (−${a})^{2} = ${a * a} et ${b}^{2} = ${b * b}.`),
    X('Comparer des carrés sans les calculer.', (f) => [`(−${a})^{2} ${f.s('<', ['<', '>'])} (−${a + 1})^{2}`, `${a}^{2} ${f.s('<', ['<', '>'])} ${a + 1}^{2}`], 'La fonction carré est décroissante pour les nombres négatifs et croissante pour les nombres positifs.'),
    N(`Combien de solutions l’équation _x^{2} = ${b * b} possède-t-elle sur cet intervalle ?`, 1, `−${b} n’est pas dans l’intervalle : il reste ${b}.`)
  ];
});
PLUS('l_carre', 3, () => {
  const a = R(3, 7);
  return [
    `On veut résoudre _x^{2} < ${a * a}, puis _x^{2} ≥ ${a * a}.`,
    X('Trouver les nombres dont le carré est ' + a * a + ', du plus petit au plus grand.', (f) => [f(-a), f(a)], `${a} × ${a} = ${a * a} et (−${a}) × (−${a}) = ${a * a}`),
    C(`Quelles sont les solutions de _x^{2} < ${a * a} ?`, `]−${a} ; ${a}[`, [`]−∞ ; ${a}[`, `[−${a} ; ${a}]`, `]0 ; ${a}[`], 'La parabole est sous la droite horizontale entre les deux points d’intersection.'),
    C(`Une personne répond « _x ≥ ${a} » pour la seconde inéquation. Qu’a-t-elle oublié ?`, `Les nombres inférieurs ou égaux à −${a}`, ['Le nombre 0', `Les nombres compris entre −${a} et ${a}`, `Le nombre ${a}`], `Par exemple, (−${a + 1})^{2} = ${(a + 1) ** 2} est plus grand que ${a * a}.`)
  ];
});
PLUS('l_quart', 2, () => {
  const s = [R(2, 5), R(6, 8), R(9, 11), R(12, 14), R(15, 17), R(18, 20), R(21, 24), R(25, 30)];
  return [
    `Une série compte huit valeurs : ${shuffle(s).join(' ; ')}.`,
    X('Ranger la série, puis donner les quartiles.', (f) => [`Q1 = ${f(s[1])}`, `Q3 = ${f(s[5])}`], `{8|4} = 2, donc Q1 est la 2^{e} valeur, et Q3 est la 6^{e}. La série rangée est ${s.join(' ; ')}.`),
    N('Calculer l’écart interquartile.', s[5] - s[1], `${s[5]} − ${s[1]} = ${s[5] - s[1]}`),
    N('La plus grande valeur est remplacée par 90. Calculer le nouvel écart interquartile.', s[5] - s[1], 'Les 2^{e} et 6^{e} valeurs n’ont pas changé.')
  ];
});
PLUS('l_quart', 3, () => {
  const m = R(20, 26), q1 = m - R(3, 5), q3 = m + R(3, 5), lo = q1 - 6, hi = q3 + 8, n = pick([80, 120, 200]);
  return [
    `La boîte à moustaches des âges de ${n} salariés donne cinq nombres.<br>• Minimum : ${lo + 10}<br>• Premier quartile : ${q1 + 10}<br>• Médiane : ${m + 10}<br>• Troisième quartile : ${q3 + 10}<br>• Maximum : ${hi + 10}`,
    N(`Calculer le nombre minimal de salariés qui ont ${q1 + 10} ans ou plus.`, (3 * n) / 4, `Au moins 75 % des valeurs sont supérieures ou égales à Q1 : 0,75 × ${n} = ${(3 * n) / 4}.`),
    C('Entre quelles valeurs les âges sont-ils les plus étalés ?', `Entre ${q3 + 10} et ${hi + 10}`, [`Entre ${q1 + 10} et ${m + 10}`, `Entre ${m + 10} et ${q3 + 10}`, `Entre ${lo + 10} et ${q1 + 10}`], 'Chaque partie contient environ un quart des salariés : la plus longue est la plus étalée.'),
    C('Que ne peut-on pas lire sur cette boîte ?', 'La moyenne des âges', ['L’étendue des âges', 'L’écart interquartile', 'La médiane des âges'], 'La boîte n’utilise que cinq nombres, et la moyenne n’en fait pas partie.')
  ];
});
PLUS('l_ecart', 2, () => {
  const a = R(10, 12);
  return [
    br('Deux machines remplissent des sachets. On relève cinq masses, en grammes.', `• Machine A : ${a - 1} ; ${a} ; ${a} ; ${a} ; ${a + 1}`, `• Machine B : ${a - 4} ; ${a - 2} ; ${a} ; ${a + 2} ; ${a + 4}`),
    X('Calculer les moyennes.', (f) => [`Machine A : ${f(a)}`, `Machine B : ${f(a)}`], `Les écarts à ${a} se compensent dans chaque série.`),
    X('Calculer les étendues.', (f) => [`Machine A : ${f(2)}`, `Machine B : ${f(8)}`], `${a + 1} − ${a - 1} = 2 et ${a + 4} − ${a - 4} = 8`),
    C('Quelle machine a le plus petit écart type ?', 'La machine A', ['La machine B', 'Les deux écarts types sont égaux', 'On ne peut pas le prévoir'], 'Ses valeurs sont plus proches de la moyenne.')
  ];
});
PLUS('l_ecart', 3, () => {
  const m = pick([50, 80, 100]), s = pick([2, 3, 4]), h = R(2, 5);
  return [
    `Des pièces ont une longueur moyenne de ${m} mm, avec un écart type de ${s} mm. Une pièce est conforme si sa longueur est dans l’intervalle [moyenne − 2σ ; moyenne + 2σ].`,
    X('Calculer cet intervalle.', (f) => [`[${f(m - 2 * s)} ; ${f(m + 2 * s)}]`], `2 × ${s} = ${2 * s}`),
    C(`Une pièce mesure ${m + 2 * s + 1} mm. Que faut-il en faire ?`, 'La rejeter', ['L’accepter', 'L’accepter si la moyenne est juste', 'Il faut connaître la médiane'], `${m + 2 * s + 1} est plus grand que ${m + 2 * s}.`),
    X(`Un réglage ajoute ${h} mm à toutes les pièces. Donner les nouveaux indicateurs.`, (f) => [`Moyenne : ${f(m + h)} mm`, `Écart type : ${f(s)} mm`], 'L’écart entre les pièces et la moyenne reste le même.'),
    N('Les longueurs de départ sont écrites en centimètres. Donner l’écart type.', s / 10, `{${s}|10} = ${nf(s / 10)}`)
  ];
});
PLUS('py_var', 2, () => {
  const a = R(3, 9), b = R(2, 6), c = R(2, 4);
  return [
    `Voici un programme :${PY(`a = ${a}`, `b = ${b}`, `a = a + b`, `b = a * ${c}`, 'print(a, b)')}`,
    X('Suivre les variables.', (f) => [`Après la ligne 3 : a = ${f(a + b)}`, `Après la ligne 4 : b = ${f((a + b) * c)}`], `${a} + ${b} = ${a + b} et ${a + b} × ${c} = ${(a + b) * c}`),
    N('On échange les lignes 3 et 4. Calculer la nouvelle valeur affichée pour b.', a * c, `b est calculé avec la première valeur de a : ${a} × ${c} = ${a * c}.`),
    N('Calculer alors la valeur affichée pour a.', a + a * c, `${a} + ${a * c} = ${a + a * c}`)
  ];
});
PLUS('py_var', 2, () => {
  const p = R(12, 30), q = R(3, 6);
  return [
    `Un programme calcule un prix :${PY(`prix = ${p}`, `quantite = ${q}`, 'total = prix * quantite', 'print("total :", total)')}`,
    N('Donner le nombre affiché.', p * q, `${p} × ${q} = ${p * q}`),
    C('Quelle ligne ajouter avant l’affichage pour retirer 10 % ?', 'total = total * 0.9', ['total = total - 10', 'total = total * 0.1', 'prix = prix * 0.9'], 'Modifier prix après le calcul ne change pas total. Retirer 10 %, c’est multiplier par 0,9.'),
    N('Donner le nombre affiché après cet ajout.', rnd(p * q * 0.9, 2), `${p * q} × 0,9 = ${nf(rnd(p * q * 0.9, 2))}`)
  ];
});
PLUS('py_var', 3, () => {
  const a = R(3, 9), b = a + R(2, 7);
  return [
    `Un élève veut échanger les valeurs de deux variables :${PY(`x = ${a}`, `y = ${b}`, 'x = y', 'y = x', 'print(x, y)')}`,
    X('Donner les nombres affichés.', (f) => [`x = ${f(b)}`, `y = ${f(b)}`], 'La ligne 3 efface la première valeur de x.'),
    C('Quelle est l’erreur ?', 'La première valeur de x est perdue', ['Les variables ont le même nom', 'Il manque des guillemets', 'print n’affiche qu’une valeur'], 'À la ligne 4, x contient déjà la valeur de y.'),
    C('Quelles lignes corrigent le programme ?', 't = x, puis x = y, puis y = t', ['x = y, puis t = x, puis y = t', 't = y, puis x = y, puis y = t', 'x = t, puis t = y, puis y = x'], 'La variable t garde la première valeur de x.')
  ];
});
PLUS('py_var', 3, () => {
  const h = R(2, 5), m = R(10, 50), t = h * 60 + m;
  return [
    `Un programme convertit une durée en minutes :${PY(`duree = ${t}`, 'h = duree // 60', 'm = duree % 60', 'print(h, "h", m, "min")')}`,
    X('Compléter l’affichage.', (f) => [`${f(h)} h ${f(m)} min`], `${t} = 60 × ${h} + ${m}`),
    N('On remplace la première ligne par « duree = 200 ». Calculer la valeur de m.', 20, '200 = 60 × 3 + 20'),
    C('Quelle expression redonne la durée en minutes ?', 'h * 60 + m', ['h + m * 60', 'h // 60 + m', '(h + m) * 60'], 'Une heure compte 60 minutes.')
  ];
});
PLUS('py_si', 2, () => {
  const s = pick([50, 80, 100]), p = pick([5, 7]);
  return [
    `Un site calcule les frais de livraison :${PY('if montant >= ' + s + ':', '    frais = 0', 'else:', `    frais = ${p}`, 'print(montant + frais)')}`,
    X('Donner les nombres affichés.', (f) => [`montant = ${s} : ${f(s)}`, `montant = ${s - 1} : ${f(s - 1 + p)}`], `${s} vérifie la condition, mais pas ${s - 1}.`),
    C(`Un client paie ${s + 2} €, frais compris. Que peut-on dire de son montant d’achat ?`, `Il peut être ${s + 2} € ou ${s + 2 - p} €`, [`Il est forcément ${s + 2} €`, `Il est forcément ${s + 2 - p} €`, 'Ce prix est impossible'], `${s + 2 - p} + ${p} = ${s + 2}, et au-dessus de ${s} € les frais sont nuls.`),
    C('On remplace >= par >. Pour quel montant le résultat change-t-il ?', `${s} €`, [`${s + 1} €`, `${s - 1} €`, 'Aucun'], `${s} > ${s} est faux.`)
  ];
});
PLUS('py_si', 2, () => {
  const a = R(4, 8), b = R(12, 18);
  return [
    `Un programme compare deux nombres :${PY('if x > y:', '    d = x - y', 'else:', '    d = y - x', 'print(d)')}`,
    X('Donner les nombres affichés.', (f) => [`x = ${b} et y = ${a} : ${f(b - a)}`, `x = ${a} et y = ${b} : ${f(b - a)}`], 'On soustrait toujours le plus petit du plus grand.'),
    N('Donner le nombre affiché quand x et y sont égaux.', 0, 'La condition x > y est fausse : le programme calcule y − x, qui vaut 0.'),
    C('Que calcule ce programme ?', 'L’écart entre les deux nombres', ['Le plus grand des deux nombres', 'La somme des deux nombres', 'La moyenne des deux nombres'], 'Le résultat est toujours positif ou nul.')
  ];
});
PLUS('py_si', 3, () => {
  const a = pick([10, 20]), b = a * 5;
  return [
    `Un tarif dépend de la quantité commandée :${PY(`if n < ${a}:`, '    p = 5', `elif n < ${b}:`, '    p = 4', 'else:', '    p = 3', 'print(n * p)')}`,
    X('Calculer le prix affiché.', (f) => [`n = ${a - 1} : ${f(5 * (a - 1))}`, `n = ${a} : ${f(4 * a)}`, `n = ${b} : ${f(3 * b)}`], 'Chaque quantité correspond à une seule branche du programme.'),
    C('Que remarque-t-on avec les deux premiers résultats ?', `Commander ${a} articles coûte moins cher que ${a - 1}`, [`Commander ${a} articles coûte plus cher que ${a - 1}`, 'Les deux prix sont égaux', 'Le programme contient une erreur'], `${4 * a} est plus petit que ${5 * (a - 1)}.`),
    N(`Trouver la plus petite quantité pour laquelle le prix unitaire est 3 €.`, b, `n < ${b} doit être faux.`)
  ];
});
PLUS('py_si', 3, () => {
  const n = R(12, 40);
  return [
    `Un programme étudie un nombre entier :${PY('if n % 2 == 0:', '    n = n // 2', 'else:', '    n = 3 * n + 1', 'print(n)')}`,
    N(`Donner le nombre affiché pour n = ${n}.`, n % 2 ? 3 * n + 1 : n / 2, n % 2 ? `${n} est impair : 3 × ${n} + 1 = ${3 * n + 1}.` : `${n} est pair : {${n}|2} = ${n / 2}.`),
    N('Donner le nombre affiché pour n = 7.', 22, '7 est impair : 3 × 7 + 1 = 22.'),
    C('Que vérifie la condition n % 2 == 0 ?', 'Le nombre est pair', ['Le nombre est égal à 2', 'Le nombre est impair', 'Le nombre est plus grand que 2'], 'Le reste de la division par 2 est nul.'),
    N('On applique le programme trois fois de suite, à partir de n = 6. Calculer le dernier résultat.', 5, '6 donne 3, puis 3 donne 10, puis 10 donne 5.')
  ];
});
PLUS('l_python', 2, () => {
  const n = R(4, 6);
  return [
    `Voici un programme :${PY('s = 0', `for i in range(1, ${n + 1}):`, '    s = s + i', 'print(s)')}`,
    X('Donner les valeurs extrêmes de i.', (f) => [`Première : ${f(1)}`, `Dernière : ${f(n)}`], `range(1, ${n + 1}) s’arrête juste avant ${n + 1}.`),
    N('Calculer le nombre affiché.', (n * (n + 1)) / 2, `${Array.from({ length: n }, (_, i) => i + 1).join(' + ')} = ${(n * (n + 1)) / 2}`),
    C('On place print(s) dans la boucle. Que se passe-t-il ?', `Le programme affiche ${n} nombres`, ['Le programme affiche le même nombre une seule fois', 'Le programme ne s’arrête plus', 'Le programme n’affiche rien'], 'L’affichage est fait à chaque tour.')
  ];
});
PLUS('l_python', 2, () => {
  const a = pick([100, 200]), n = R(2, 3);
  return [
    `Un programme simule une épargne :${PY(`c = ${a}`, `for mois in range(${n}):`, '    c = c * 2', '    c = c - 50', 'print(c)')}`,
    X('Suivre la variable c.', (f) => [`Après le tour 1 : ${f(2 * a - 50)}`, `Après le tour 2 : ${f(4 * a - 150)}`], `${a} × 2 − 50 = ${2 * a - 50}, puis ${2 * a - 50} × 2 − 50 = ${4 * a - 150}`),
    N('Donner le nombre affiché.', n === 2 ? 4 * a - 150 : 8 * a - 350, `La boucle fait ${n} tours.`),
    C('On échange les deux lignes de la boucle. Que devient le résultat final ?', 'Il est plus petit', ['Il est plus grand', 'Il ne change pas', 'Il devient négatif'], `Le retrait de 50 est alors doublé : après le premier tour, c vaut ${2 * (a - 50)}.`)
  ];
});
PLUS('l_python', 3, () => {
  const u = R(2, 6), r = R(3, 7), n = R(8, 12);
  return [
    `On veut calculer la somme de ${n} nombres. Le premier est ${u}, puis chaque nombre vaut ${r} de plus que le précédent.${PY(`u = ${u}`, 's = 0', `for i in range(${n}):`, '    s = s + u', `    u = u + ${r}`, 'print(s)')}`,
    X('Suivre le programme.', (f) => [`Après le tour 1 : s = ${f(u)}`, `Après le tour 2 : s = ${f(2 * u + r)}`], `Au deuxième tour, u vaut ${u + r}.`),
    N('Calculer le nombre affiché à la fin.', n * u + (r * n * (n - 1)) / 2, `Les nombres vont de ${u} à ${u + (n - 1) * r} : {${n} × (${u} + ${u + (n - 1) * r})|2} = ${n * u + (r * n * (n - 1)) / 2}.`),
    C('On échange les deux lignes de la boucle. Quel nombre n’est plus compté ?', `Le premier, ${u}`, ['Le dernier', 'Aucun', 'Le deuxième'], 'u augmente avant d’être ajouté.')
  ];
});
PLUS('l_python', 3, () => {
  const k = R(3, 5), n = pick([10, 20]);
  return [
    `Un programme compte des nombres :${PY('c = 0', `for i in range(1, ${n + 1}):`, `    if i % ${k} == 0:`, '        c = c + 1', 'print(c)')}`,
    C('Que compte ce programme ?', `Les multiples de ${k} de 1 à ${n}`, [`Les nombres plus grands que ${k}`, `Les diviseurs de ${k}`, `Les nombres impairs de 1 à ${n}`], `La condition est vraie quand le reste de la division par ${k} est nul.`),
    N('Donner le nombre affiché.', Math.floor(n / k), `Le plus grand multiple de ${k} est ${k} × ${Math.floor(n / k)} = ${k * Math.floor(n / k)}.`),
    N('On remplace « c = c + 1 » par « c = c + i ». Donner le nombre affiché.', (k * Math.floor(n / k) * (Math.floor(n / k) + 1)) / 2, `On additionne ces multiples : ${Array.from({ length: Math.floor(n / k) }, (_, i) => (i + 1) * k).join(' + ')} = ${(k * Math.floor(n / k) * (Math.floor(n / k) + 1)) / 2}.`)
  ];
});
