import { readFileSync } from 'node:fs';
import { test, expect } from '@playwright/test';
import { PDFDocument } from 'pdf-lib';
import { connecter, sansDebordement, surveillerErreurs } from './outils';

test('fiche à imprimer : le PDF contient exactement les documents cochés', async ({ page }) => {
  const erreurs = surveillerErreurs(page);
  await page.addInitScript(() => {
    window.print = () => {
      throw new Error('fenêtre d’impression');
    };
  });
  await connecter(page, 'Professeur');
  await page.goto('/#/sequence/troisieme-k3/fiche');
  const atelier = page.locator('.atelier');
  await expect(page.getByTestId('page-a4').first()).toBeVisible();
  for (const c of await atelier.getByRole('checkbox', { checked: true }).all()) expect(await c.evaluate((e) => e.parentElement!.textContent)).toMatch(/Cours/);
  while (await atelier.getByRole('checkbox', { checked: true }).count()) await atelier.getByRole('checkbox', { checked: true }).first().uncheck();
  await expect(atelier.getByRole('button', { name: 'Créer le PDF' })).toBeDisabled();
  await atelier.getByLabel('Cours 1').check();
  await atelier.getByLabel('Problèmes').check();
  await atelier.getByLabel('Les deux').check();
  const bouton = atelier.getByRole('button', { name: /^Créer le PDF \(\d+ pages\)/ });
  await expect(bouton).toBeVisible();
  const n = Number((await bouton.textContent())!.match(/\d+/)![0]);
  const [d] = await Promise.all([page.waitForEvent('download'), bouton.click()]);
  expect(d.suggestedFilename()).toBe('thales.pdf');
  const pdf = readFileSync(await d.path());
  expect(pdf.subarray(0, 4).toString()).toBe('%PDF');
  expect((await PDFDocument.load(pdf)).getPageCount()).toBe(n);
  // aucun contenu coupé dans les pages
  expect(await page.locator('.page .pc').evaluateAll((L) => L.filter((e) => e.scrollHeight > e.clientHeight + 1).length)).toBe(0);
  await sansDebordement(page);
  expect(erreurs).toEqual([]);
});

test('fiche à imprimer : un élève n’obtient que le cours et les mots croisés', async ({ page }) => {
  await connecter(page, 'Élève de Seconde');
  await page.evaluate(() => {
    const K = 'plateforme-probas:demo:v2', d = JSON.parse(localStorage.getItem(K)!), m = localStorage.getItem('plateforme-probas:demo:session');
    d.progressions = d.progressions.filter((x: { eleveId: string; cle: string }) => x.eleveId !== m || x.cle !== 'seconde-k2:controle');
    d.progressions.push({ eleveId: m, cle: 'seconde-k2:controle', donnees: { notes: [20], meilleure: 20, dernieres: [] }, maj: new Date().toISOString() });
    localStorage.setItem(K, JSON.stringify(d));
    location.hash = '#/sequence/seconde-k2/fiche';
    location.reload();
  });
  await expect(page.getByTestId('page-a4').first()).toBeVisible();
  for (const t of await page.locator('.atelier label').allInnerTexts()) expect(t.trim()).toMatch(/^(Cours \d|Mots croisés)$/);
  await sansDebordement(page);
});
