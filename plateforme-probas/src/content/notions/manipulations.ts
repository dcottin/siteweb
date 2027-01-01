/**
 * Figures du tronc commun refaites avec de vrais objets à manipuler. Les réglages, la question et la réponse
 * restent ceux du fonds (content/maths) : seule la figure et le geste changent.
 */
import type { Manip } from '../../engine/questions';
import { nf } from '../../engine/format';
import { etiquette, panier } from '../../engine/scenes';

type G = NonNullable<Manip['s'][number]['g']>;
const avec = (f: Pick<Manip, 'h' | 'd' | 'b'>, ...g: (G | undefined)[]) => (m: Manip): Manip => ({ ...m, ...f, b: f.b, objets: true, s: m.s.map((c, k) => (g[k] ? { ...c, g: g[k] } : c)) });
const s_ = (n: number) => (n > 1 ? 's' : '');
const kg = (n: number) => String(n).replace('.', ',') + ' kg';
const cerises = panier({ ic: 'cherries', prix: () => '500 g', max: 14, lieu: 'Plateau de la balance', vide: 'Plateau vide', lignes: (n) => [`Masse : ${kg(n / 2)}`], caisses: [{ t: 'Prix', v: (n) => 2 * n }] });
const velo = avec(panier({ ic: 'bicycle', prix: () => '2 €/h', max: 10, lieu: 'Heures de location', lignes: (n) => ['Départ : 4 €', `${n} heure${s_(n)} à 2 €`], caisses: [{ t: 'Prix', v: (n) => 4 + 2 * n }] }), { moins: 'Retirer une heure', plus: 'Ajouter une heure' });

export const RICHES: Record<string, (m: Manip) => Manip> = {
  n_fonction: avec({ h: cerises.h, d: (v) => cerises.d(Math.round(v * 2)) }, { moins: 'Retirer 500 g', plus: 'Ajouter 500 g' }),
  priorites: avec(panier({ ic: 'carousel-horse', prix: () => '2 €', max: 6, lieu: 'Tours de manège', lignes: (n) => ['Entrée : 5 €', `${n} tour${s_(n)} à 2 €`], caisses: [{ t: 'Prix', v: (n) => 5 + 2 * n }] }), { moins: 'Retirer un tour', plus: 'Ajouter un tour' }),
  substitution: velo,
  b_valeur: velo,
  l_ineq: avec(panier({ ic: 'admission-tickets', prix: () => '+ 1', max: 12, lieu: 'Séances de cinéma', caisses: [{ t: 'Sans carte', v: (n) => 9 * n }, { t: 'Avec la carte', v: (n) => 24 + 5 * n }] }), { moins: 'Retirer une séance', plus: 'Ajouter une séance' }),
  l_prix: avec(etiquette({ ic: 'headphone', n: 3, titre: 'Prix affiché', max: 100, grad: 5, cible: 60, L: (x) => [{ t: 'Coût d’achat', v: 40, c: 1 }, { t: 'Marge', v: x, c: 3 }, { t: 'TVA (20 %)', v: (40 + x) * 0.2, c: 2 }] }), { moins: 'Enlever 5 €', plus: 'Ajouter 5 €' }),
  coef_mult: avec(etiquette({ ic: 'backpack', n: 1, titre: 'Nouveau prix', max: 210, grad: 5, cible: 115, fond: { t: 'Ancien prix', v: 100 }, L: (x) => [{ t: `100 × ${nf(x)}`, v: 100 * x, c: 2 }] }), { moins: 'Diminuer', plus: 'Augmenter', pas: [0.5] }),
  tva: avec(etiquette({ ic: 'receipt', n: 2, titre: 'Prix TTC', max: 150, grad: 10, cible: 120, L: (x) => [{ t: 'Prix HT', v: x, c: 1 }, { t: 'TVA (20 %)', v: x * 0.2, c: 2 }] }), { moins: 'Enlever 1 €', plus: 'Ajouter 1 €', pas: [10] }),
  evolution: avec(etiquette({ ic: 'hot-beverage', n: 2, titre: 'Nouveau prix', max: 3.2, grad: 0.1, cible: 2.5, fond: { t: 'Ancien prix', v: 2 }, L: (x) => [{ t: 'Ancien prix', v: 2, c: 1 }, { t: `Hausse de ${x} %`, v: (2 * x) / 100, c: 2 }] }), { moins: 'Enlever 5 %', plus: 'Ajouter 5 %' })
};
