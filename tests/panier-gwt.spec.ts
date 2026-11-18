import { test, expect } from '@playwright/test';

// TEST TENTATIVE D'AJOUT D'UN ARTICLE AU PANIER AVEC LA VIGNETTE 1 QUI S'AFFICHE SUR LE PANIER 
test('ajouter un produit met la pastille du panier à 1', async ({ page }) => {
  await test.step('GIVEN je suis connecté en tant que standard_user', async () => {
    await page.goto('https://www.saucedemo.com');
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();
    await expect(page.locator('.title')).toHaveText('Products');
  });

  await test.step('WHEN j\'ajoute "Sauce Labs Backpack" au panier', async () => {
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  });

  await test.step('THEN la pastille du panier indique 1', async () => {
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');
  });
});
// TEST TENTATIVE CONNEXION AVEC UTILISER BLOQUER
test('un utilisateur bloqué ne peut pas se connecter', async ({ page }) => {
  await test.step('GIVEN je suis sur la page de connexion', async () => {
    await page.goto('https://www.saucedemo.com');
  });

  await test.step('WHEN je me connecte avec locked_out_user', async () => {
    await page.locator('#user-name').fill('locked_out_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();
  });

  await test.step('THEN un message d\'erreur indique que le compte est bloqué', async () => {
    await expect(page.locator('[data-test="error"]')).toContainText('locked out');
  });
});
