import { expect, type Page } from '@playwright/test';

export const PC = 1080;

export async function connecter(page: Page, compte: string) {
  await page.goto('/#/connexion');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.getByTestId('comptes-demo').getByRole('button', { name: compte }).click();
  await expect(page.getByRole('button', { name: /Déconnexion/ })).toBeVisible();
  // attendre la redirection d'après connexion : sinon elle peut annuler la navigation suivante du test
  await expect(page).toHaveURL(/#\/(prof|eleve)$/);
}

/** Aucun débordement horizontal de la page. */
export async function sansDebordement(page: Page) {
  const d = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(d, 'débordement horizontal').toBeLessThanOrEqual(0);
}

export const largeur = (page: Page) => page.viewportSize()!.width;

export function surveillerErreurs(page: Page): string[] {
  const E: string[] = [];
  page.on('pageerror', (e) => E.push(e.message));
  return E;
}
