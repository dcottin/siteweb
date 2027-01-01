import { test, expect } from '@playwright/test';
import { connecter, sansDebordement, largeur, PC, surveillerErreurs } from './outils';

const ECRANS = [
  // lot 1 : suites et statistiques
  '/sequence/premiere-k0/activite/0',
  '/sequence/premiere-k0/exercices/1/1',
  '/sequence/terminale-k0/activite/1',
  '/sequence/terminale-k4/cours/2',
  '/sequence/premiere-k6/filiere',
  '/sequence/seconde-k3/activite/2',
  '/sequence/seconde-k3/exercices/2/2',
  // lot 2 : fonctions, analyse, calculs commerciaux et financiers
  '/sequence/seconde-k0/activite/1',
  '/sequence/seconde-k1/exercices/0/1',
  '/sequence/seconde-k2/activite/0',
  '/sequence/seconde-k5/filiere',
  '/sequence/seconde-k6/activite/2',
  '/sequence/premiere-k1/activite/1',
  '/sequence/premiere-k2/filiere',
  '/sequence/premiere-k5/activite/2',
  '/sequence/terminale-k1/activite/0',
  '/sequence/terminale-k2/exercices/1/2',
  '/sequence/terminale-k5/filiere',
  // lot 3 : géométrie, vecteurs, trigonométrie, algorithmique
  '/sequence/seconde-k4/activite/1',
  '/sequence/seconde-k8/exercices/0/2',
  '/sequence/premiere-k4/activite/2',
  '/sequence/premiere-k7/activite/0',
  '/sequence/premiere-k8/filiere',
  '/sequence/terminale-k6/activite/1',
  '/sequence/terminale-k7/activite/0',
  '/sequence/terminale-k8/activite/0',
  // lot 4 : collège et brevet
  '/brevet',
  '/sequence/sixieme-k2/activite/0',
  '/sequence/sixieme-k5/exercices/1/1',
  '/sequence/cinquieme-k1/activite/1',
  '/sequence/cinquieme-k8/cours/0',
  '/sequence/quatrieme-k3/activite/0',
  '/sequence/quatrieme-k7/jeux',
  '/sequence/troisieme-k3/activite/1',
  '/sequence/troisieme-k2/problemes',
  '/sequence/brevet-3/activite/1',
  '/prof/activation',
  '/prof/apercu',
  // probabilités
  '/sequence/probas-2de',
  '/sequence/probas-2de/rappels',
  '/sequence/probas-2de/controle',
  '/sequence/probas-2de/activite/0',
  '/sequence/probas-2de/cours/0',
  '/sequence/probas-2de/exercices/1/2',
  '/sequence/probas-2de/simulation',
  '/sequence/probas-2de/jeux',
  '/sequence/probas-2de/bilan',
  '/sequence/probas-1re/activite/2',
  '/sequence/probas-1re/exercices/0/1',
  '/sequence/probas-1re/problemes',
  '/sequence/probas-tle/activite/0',
  '/sequence/probas-tle/exercices/0/1',
  '/sequence/probas-tle/filiere',
  '/exerciseur',
  '/tableur'
];

test.describe('mise en page (aperçu professeur, tout est ouvert)', () => {
  test.beforeEach(async ({ page }) => connecter(page, 'Professeur'));

  for (const r of ECRANS)
    test(`pas de débordement : ${r}`, async ({ page }) => {
      const E = surveillerErreurs(page);
      await page.goto('/#' + r);
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(r === '/tableur' ? 1500 : 300);
      await sansDebordement(page);
      expect(E).toEqual([]);
    });

  test('le plan de la séquence est en haut, au-dessus du contenu, jamais en barre latérale', async ({ page }) => {
    await page.goto('/#/sequence/probas-2de/activite/0');
    const plan = page.getByTestId('plan');
    await expect(plan).toBeVisible();
    const bp = (await plan.boundingBox())!;
    const h1 = (await page.locator('main h1').first().boundingBox())!;
    expect(bp.y + bp.height).toBeLessThanOrEqual(h1.y + 1);
    expect(bp.width).toBeGreaterThan(largeur(page) * 0.8);
  });

  test('disposition 1/3 – 2/3 sur ordinateur, empilement sur téléphone', async ({ page }) => {
    await page.goto('/#/sequence/probas-1re/exercices/1/2');
    const duo = page.locator('.duo.actif').first();
    await expect(duo).toBeVisible();
    const g = page.locator('.duo.actif .duo-g').first();
    const d = page.locator('.duo.actif .duo-d').first();
    if (largeur(page) >= PC) {
      const bg = (await g.boundingBox())!,
        bd = (await d.boundingBox())!;
      expect(bg.width).toBeGreaterThanOrEqual(340);
      expect(bg.x + bg.width).toBeLessThanOrEqual(bd.x);
      expect(bd.width / bg.width).toBeGreaterThan(1.6);
      expect(await g.evaluate((e) => getComputedStyle(e).position)).toBe('sticky');
    } else {
      await expect(g).toBeHidden();
      const bd = (await d.boundingBox())!;
      expect(bd.width).toBeGreaterThan(largeur(page) * 0.85);
    }
  });

  test('tableau, figure à régler : 1/3 – 2/3 sur ordinateur dans les nouveaux chapitres', async ({ page }) => {
    for (const r of ['/sequence/seconde-k2/activite/0', '/sequence/terminale-k5/filiere', '/sequence/quatrieme-k3/activite/0']) {
      await page.goto('/#' + r);
      const d = page.locator('.duo.actif .duo-d').first();
      await expect(d).toBeVisible();
      const g = page.locator('.duo.actif .duo-g').first();
      if (largeur(page) >= PC) expect((await g.boundingBox())!.width).toBeGreaterThanOrEqual(340);
      else expect((await d.boundingBox())!.width).toBeGreaterThan(largeur(page) * 0.85);
      await expect(page.getByTestId('plan')).toBeVisible();
    }
  });

  test('question courte : colonne centrée', async ({ page }) => {
    await page.goto('/#/sequence/probas-2de/controle');
    const c = page.locator('.colonne').first();
    await expect(c).toBeVisible();
    const b = (await c.boundingBox())!;
    if (largeur(page) >= PC) {
      expect(b.width).toBeLessThanOrEqual(830);
      expect(Math.abs(b.x + b.width / 2 - largeur(page) / 2)).toBeLessThan(40);
    }
  });

  test('arbre pondéré seulement en Terminale', async ({ page }) => {
    await page.goto('/#/sequence/probas-tle/exercices/0/1');
    await expect(page.locator('[data-arbre="pondere"]:visible, [data-testid="arbre-svg"]:visible').first()).toBeVisible();
    for (const r of ['/sequence/troisieme-k4/activite/1', '/sequence/quatrieme-k5/exercices/2/3', '/sequence/probas-2de/activite/2', '/sequence/probas-1re/activite/2', '/sequence/probas-1re/exercices/2/3']) {
      await page.goto('/#' + r);
      await page.waitForTimeout(300);
      expect(await page.locator('[data-arbre="pondere"], [data-testid="arbre-svg"]').count()).toBe(0);
    }
  });
});
