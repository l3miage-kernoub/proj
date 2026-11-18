import { expect, type Page } from '@playwright/test';
import type { Erreur, Produit, SauceDemo, Utilisateur } from './saucedemo';

const MOT_DE_PASSE = 'secret_sauce';

const MESSAGES: Record<Erreur, string> = {
  'compte bloqué': 'Epic sadface: Sorry, this user has been locked out.',
};

export class PlaywrightSauceDemo implements SauceDemo {
  constructor(private readonly page: Page) {}

  async ouvrirLaBoutique() {
    await this.page.goto('/');
  }

  async seConnecter(utilisateur: Utilisateur) {
    await this.page.getByTestId('username').fill(utilisateur);
    await this.page.getByTestId('password').fill(MOT_DE_PASSE);
    await this.page.getByTestId('login-button').click();
  }

  async ajouterAuPanier(produit: Produit) {
    await this.page
      .getByTestId('inventory-item')
      .filter({ has: this.page.getByTestId('inventory-item-name').getByText(produit, { exact: true }) })
      .getByRole('button', { name: 'Add to cart' })
      .click();
  }

  async voitLeCatalogue() {
    await expect(this.page.getByTestId('title')).toHaveText('Products');
  }

  async voitLErreur(erreur: Erreur) {
    await expect(this.page.getByTestId('error')).toHaveText(MESSAGES[erreur]);
  }

  async laPastilleDuPanierIndique(nombre: number) {
    const pastille = this.page.getByTestId('shopping-cart-badge');
    if (nombre === 0) await expect(pastille).toHaveCount(0);
    else await expect(pastille).toHaveText(String(nombre));
  }
}
