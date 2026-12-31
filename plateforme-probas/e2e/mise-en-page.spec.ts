import { test, expect } from '@playwright/test';
import { connecter, sansDebordement, largeur, PC, surveillerErreurs } from './outils';

const ECRANS = [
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
    for (const r of ['/sequence/probas-2de/activite/2', '/sequence/probas-1re/activite/2', '/sequence/probas-1re/exercices/2/3']) {
      await page.goto('/#' + r);
      await page.waitForTimeout(300);
      expect(await page.locator('[data-arbre="pondere"], [data-testid="arbre-svg"]').count()).toBe(0);
    }
  });
});
