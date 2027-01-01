import { test, expect } from '@playwright/test';
import { connecter, sansDebordement, surveillerErreurs } from './outils';

test.describe('parcours élève (mode démo)', () => {
  test('séquence verrouillée par le contrôle des prérequis, exerciseur, DM', async ({ page }) => {
    const E = surveillerErreurs(page);
    await connecter(page, 'Élève de Seconde (commerce)');
    await expect(page.getByRole('heading', { name: /Bonjour/ })).toBeVisible();
    await page.getByRole('link', { name: /Probabilités et fluctuation/ }).click();
    await expect(page.getByTestId('plan')).toBeVisible();
    await sansDebordement(page);

    // les rappels guidés et le contrôle sont accessibles, l'activité 1 est fermée avant le contrôle
    await expect(page.getByTestId('plan').getByRole('link', { name: 'Activité 1' })).toHaveAttribute('aria-disabled', 'true');
    await page.goto('/#/sequence/probas-2de/controle');
    await page.getByRole('button', { name: 'Commencer le contrôle' }).click();
    await expect(page.getByText(/Question 1/i).first()).toBeVisible();
    await sansDebordement(page);

    // exerciseur : seulement les chapitres de la classe
    await page.goto('/#/exerciseur');
    await expect(page.getByText(/Arbres pondérés/)).toHaveCount(0);
    await sansDebordement(page);

    // devoirs maison
    await page.goto('/#/dm');
    const dm = page.getByTestId('dm-eleve').first();
    await expect(dm).toBeVisible();
    await dm.click();
    await expect(page.getByText(/Question 1/i).first()).toBeVisible();
    await sansDebordement(page);
    expect(E).toEqual([]);
  });

  test('tableur : formule française et recopie', async ({ page }) => {
    await connecter(page, 'Élève de Première (industrie)');
    await page.goto('/#/tableur');
    const t = page.getByTestId('tableur');
    await expect(t).toBeVisible({ timeout: 20_000 });
    const fx = page.getByTestId('barre-formule');
    await t.locator('[data-cell="A1"]').click();
    await fx.fill('2,5');
    await fx.press('Enter');
    await t.locator('[data-cell="B1"]').click();
    await fx.fill('=SOMME(A1;4)');
    await fx.press('Enter');
    await expect(t.locator('[data-cell="B1"]')).toHaveText('6,5');
    await sansDebordement(page);
  });
});

test.describe('parcours élève au collège (mode démo)', () => {
  test('3e : chapitres de la classe, onglet Brevet, exerciseur, pas de filière', async ({ page }) => {
    const E = surveillerErreurs(page);
    await connecter(page, 'Élève de Troisième');
    await page.getByRole('link', { name: /Brevet/ }).first().click();
    await expect(page.getByRole('heading', { name: 'Automatismes du brevet' })).toBeVisible();
    await page.getByTestId('brevet-0').getByRole('link', { name: 'Activité' }).first().click();
    await expect(page.getByRole('heading', { name: /Activité/ }).first()).toBeVisible();
    await sansDebordement(page);
    await page.goto('/#/sequence/troisieme-k3');
    await expect(page.getByTestId('plan')).toBeVisible();
    await expect(page.getByTestId('plan').getByRole('link', { name: /filière/i })).toHaveCount(0);
    await page.goto('/#/exerciseur');
    await sansDebordement(page);
    expect(E).toEqual([]);
  });
  test('6e : pas d’onglet Brevet, chapitres d’un autre niveau fermés', async ({ page }) => {
    await connecter(page, 'Élève de Sixième');
    await expect(page.getByRole('link', { name: /Brevet/ })).toHaveCount(0);
    await page.goto('/#/sequence/terminale-k0');
    await expect(page.getByTestId('plan')).toHaveCount(0);
    await page.goto('/#/sequence/sixieme-k2/rappels');
    await expect(page.getByTestId('plan')).toBeVisible();
    await sansDebordement(page);
  });
});

test.describe('parcours professeur (mode démo)', () => {
  test('classes, activation, DM, suivi et export Pronote', async ({ page }) => {
    const E = surveillerErreurs(page);
    await connecter(page, 'Professeur');
    await expect(page.getByTestId('carte-classe')).toHaveCount(7);

    await page.goto('/#/prof/classes');
    await expect(page.getByText('2PRO MRC').first()).toBeVisible();
    await sansDebordement(page);

    await page.goto('/#/prof/activation');
    // un chapitre du collège s'ouvre ou se ferme en un clic pour une classe
    await page.getByRole('button', { name: 'Sixième', exact: true }).click();
    const college = page.getByTestId('matrice-chapitres').getByRole('switch').first();
    const etat = await college.getAttribute('aria-checked');
    await college.click();
    await expect(college).toHaveAttribute('aria-checked', etat === 'true' ? 'false' : 'true');
    await college.click();
    await page.getByRole('button', { name: 'Seconde', exact: true }).click();
    const m = page.getByTestId('matrice');
    await expect(m).toBeVisible();
    const sw = m.getByRole('switch').first();
    const avant = await sw.getAttribute('aria-checked');
    await sw.click();
    await expect(sw).toHaveAttribute('aria-checked', avant === 'true' ? 'false' : 'true');
    await sw.click();
    await expect(sw).toHaveAttribute('aria-checked', avant!);

    await page.goto('/#/prof/dm');
    await page.locator('[data-testid^="dm-"] a').first().click();
    await expect(page.getByTestId('suivi-dm')).toBeVisible();
    await expect(page.getByTestId('suivi-dm').getByText(/Rendu|En cours|Non commencé|En retard/).first()).toBeVisible();
    const tel = page.waitForEvent('download');
    await page.getByRole('button', { name: /CSV Pronote/ }).first().click();
    const f = await tel;
    expect(f.suggestedFilename()).toMatch(/\.csv$/);
    await sansDebordement(page);

    await page.goto('/#/prof/dm/nouveau');
    await expect(page.getByText(/individualis/i).first()).toBeVisible();
    await sansDebordement(page);
    expect(E).toEqual([]);
  });

  test('donner les exercices d’une séquence en DM, puis les faire côté élève', async ({ page }) => {
    const E = surveillerErreurs(page);
    await connecter(page, 'Professeur');
    await page.goto('/#/sequence/premiere-k0/exercices/0');
    await page.getByRole('link', { name: 'Donner ces exercices en DM' }).click();
    const choix = page.getByTestId('choix-exercices');
    await choix.getByLabel('Niveau', { exact: true }).selectOption('2');
    await choix.locator('li').filter({ hasText: 'Exercice à plusieurs questions' }).first().getByRole('checkbox').check();
    await choix.locator('li').first().getByRole('checkbox').check();
    await choix.getByRole('button', { name: /Ajouter \d+ questions au DM/ }).click();
    await expect(choix.getByText('Dans le DM : décocher pour le retirer')).toHaveCount(2);
    await sansDebordement(page);
    await page.getByLabel('Titre').fill('Suites : exercices');
    await page.locator('form label').filter({ hasText: /^1/ }).getByRole('checkbox').first().check();
    await page.getByRole('button', { name: 'Aperçu d’un sujet' }).click();
    await sansDebordement(page);
    await page.getByRole('button', { name: 'Enregistrer le DM' }).click();
    await expect(page.getByTestId('suivi-dm')).toBeVisible();

    await page.getByRole('button', { name: /Déconnexion/ }).click();
    await page.goto('/#/connexion');
    await page.getByTestId('comptes-demo').getByRole('button', { name: 'Élève de Première' }).click();
    await expect(page).toHaveURL(/#\/eleve$/);
    await page.goto('/#/dm');
    await page.getByTestId('dm-eleve').filter({ hasText: 'Suites : exercices' }).click();
    await expect(page.locator('.question').first()).toBeVisible();
    await sansDebordement(page);
    await page.getByRole('button', { name: /^Question 3/ }).click();
    await expect(page.getByText(/s’ouvre quand les questions précédentes|s'ouvre quand les questions précédentes/)).toBeVisible();
    await page.getByRole('button', { name: 'Aller à la question à faire' }).click();
    await expect(page.locator('.question').first()).toBeVisible();
    await sansDebordement(page);
    expect(E).toEqual([]);
  });
});
