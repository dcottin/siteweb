import { test, expect } from '@playwright/test';
import { connecter, sansDebordement } from './outils';

test('la situation d’une activité change avec la filière', async ({ page }) => {
  await connecter(page, 'Professeur');
  await page.goto('/#/sequence/premiere-k0/activite/1');
  const lire = async (f: string) => {
    await page.getByLabel(/^Filière/).selectOption(f);
    return page.locator('.titre-doc:visible').first().locator('..').innerText();
  };
  const L = [];
  for (const f of ['commun', 'industrie', 'commerce', 'gestion', 'hotellerie', 'sanitaire']) L.push(await lire(f));
  expect(new Set(L).size).toBe(6);
  await sansDebordement(page);
});

test('activation : les noms de chapitres ne passent pas sous les interrupteurs', async ({ page }) => {
  await connecter(page, 'Professeur');
  await page.goto('/#/prof/activation');
  const ligne = page.locator('.matrice tbody tr').first();
  await expect(ligne).toBeVisible();
  const [a, b] = await Promise.all([ligne.locator('th, td').nth(0).boundingBox(), ligne.locator('th, td').nth(1).boundingBox()]);
  expect(a!.x + a!.width).toBeLessThanOrEqual(b!.x + 1);
  await sansDebordement(page);
});

test('cours à compléter : aucun champ ne sort de l’encadré', async ({ page }) => {
  await connecter(page, 'Élève de Première');
  for (const [k, pos] of [[0, 4], [2, 4]]) {
    await page.evaluate(
      ([k, pos]) => {
        const K = 'plateforme-probas:demo:v2', d = JSON.parse(localStorage.getItem(K)!), m = localStorage.getItem('plateforme-probas:demo:session');
        const P = (cle: string, donnees: unknown) => {
          d.progressions = d.progressions.filter((x: { eleveId: string; cle: string }) => x.eleveId !== m || x.cle !== cle);
          d.progressions.push({ eleveId: m, cle, donnees, maj: new Date().toISOString() });
        };
        P('premiere-k0:controle', { notes: [20], meilleure: 20, dernieres: [] });
        P(`premiere-k0:act:${k}`, { graine: 'g1', pos, justes: 0, total: 30, fini: false });
        localStorage.setItem(K, JSON.stringify(d));
        location.hash = `#/sequence/premiere-k0/activite/${k}`;
      },
      [k, pos]
    );
    await page.reload();
    const champs = page.locator('.cle-b .trou-champ');
    await expect(champs.first()).toBeVisible();
    const sorties = await champs.evaluateAll((L) => L.filter((e) => e.getBoundingClientRect().right > e.closest('.cle-b')!.getBoundingClientRect().right).length);
    expect(sorties).toBe(0);
  }
});

test('figure à manipuler : toucher les objets change le prix, et le but de l’activité est annoncé', async ({ page }) => {
  await connecter(page, 'Professeur');
  await page.goto('/#/sequence/seconde-k2/activite/0');
  await page.getByLabel(/^Filière/).selectOption('commerce');
  await expect(page.locator('[data-but]').first()).toBeVisible();
  await expect(page.locator('svg.schema:visible').first()).toBeVisible();
  await expect(page.locator('.vignette')).toHaveCount(0);
  const scene = page.locator('.reglable .scene').first(), prix = () => scene.innerText();
  const vide = await prix();
  await scene.locator('[data-r="0:+1"]').first().click();
  await scene.locator('[data-r="0:+1"]').first().click();
  const deux = await prix();
  expect(deux).not.toBe(vide);
  await expect(scene.locator('[data-r="0:-1"]')).toHaveCount(2);
  await scene.locator('[data-r="0:-1"]').first().click();
  await expect(scene.locator('[data-r="0:-1"]')).toHaveCount(1);
  await page.getByRole('button', { name: 'Augmenter : Articles' }).click();
  expect(await prix()).toBe(deux);
  await sansDebordement(page);
});

/** Place l'élève connecté à une question précise d'une activité, prérequis validés. */
async function placer(page: import('@playwright/test').Page, seq: string, k: number, pos: number) {
  await page.evaluate(
    ([seq, k, pos]) => {
      const K = 'plateforme-probas:demo:v2', d = JSON.parse(localStorage.getItem(K)!), m = localStorage.getItem('plateforme-probas:demo:session');
      d.progressions = d.progressions.filter((x: { eleveId: string }) => x.eleveId !== m);
      const P = (cle: string, donnees: unknown) => d.progressions.push({ eleveId: m, cle, donnees, maj: new Date().toISOString() });
      P(`${seq}:controle`, { notes: [20], meilleure: 20, dernieres: [] });
      P(`${seq}:act:${k}`, { graine: 'g1', pos, justes: 0, total: 40, fini: false });
      localStorage.setItem(K, JSON.stringify(d));
      location.hash = `#/sequence/${seq}/activite/${k}`;
    },
    [seq, k, pos] as const
  );
  await page.reload();
  await expect(page.locator('progress.avance')).toBeVisible();
}

test('explication animée : elle avance seule, et on peut revenir en arrière', async ({ page }) => {
  test.setTimeout(60_000);
  await connecter(page, 'Élève de Première');
  const film = page.locator('.film').last();
  for (let pos = 2; pos < 30 && !(await film.count()); pos++) await placer(page, 'premiere-k0', 0, pos);
  await film.scrollIntoViewIfNeeded();
  await expect(film).toHaveAttribute('data-etape', '1');
  const dessin = () => film.locator('svg').first().innerHTML();
  const avant = await dessin();
  await expect.poll(dessin, { timeout: 10_000 }).not.toBe(avant);
  await expect(film).toHaveAttribute('data-etape', '2', { timeout: 20_000 });
  await film.getByRole('button', { name: 'Précédent' }).click();
  await expect(film).toHaveAttribute('data-etape', '1');
  await sansDebordement(page);
});

test('la figure manipulée reste affichée à chaque question suivante', async ({ page }) => {
  await connecter(page, 'Élève de Troisième');
  let gardees = 0;
  for (let pos = 0; pos < 9; pos++) {
    await placer(page, 'troisieme-k3', 0, pos);
    const question = page.locator('[data-bloc]').last();
    await expect(question.locator('.reglable svg').first()).toBeVisible();
    gardees += await question.locator('[data-memoire]').count();
    await sansDebordement(page);
  }
  expect(gardees).toBeGreaterThan(3);
});
