import { expect, type Page } from '@playwright/test';
import type { Coordonnees, Erreur, Produit, SauceDemo, Utilisateur } from './saucedemo';

const MOT_DE_PASSE = 'secret_sauce';

const MESSAGES: Record<Erreur, string> = {
  'compte bloqué': 'Epic sadface: Sorry, this user has been locked out.',
  'identifiants incorrects': 'Epic sadface: Username and password do not match any user in this service',
  'code postal obligatoire': 'Error: Postal Code is required',
};

export class PlaywrightSauceDemo implements SauceDemo {
  constructor(private readonly page: Page) {}

  async ouvrirLaBoutique() {
    await this.page.goto('/');
  }

  async seConnecter(utilisateur: Utilisateur) {
    await this.seConnecterAvecLeMotDePasse(utilisateur, MOT_DE_PASSE);
  }

  async seConnecterAvecLeMotDePasse(utilisateur: Utilisateur, motDePasse: string) {
    await this.page.getByTestId('username').fill(utilisateur);
    await this.page.getByTestId('password').fill(motDePasse);
    await this.page.getByTestId('login-button').click();
  }

  async ajouterAuPanier(produit: Produit) {
    await this.page
      .getByTestId('inventory-item')
      .filter({ has: this.page.getByTestId('inventory-item-name').getByText(produit, { exact: true }) })
      .getByRole('button', { name: 'Add to cart' })
      .click();
  }

  async consulterLePanier() {
    await this.page.getByTestId('shopping-cart-link').click();
  }

  async commencerLaCommande() {
    await this.page.getByTestId('checkout').click();
  }

  async renseignerMesCoordonnees({ prenom, nom, codePostal }: Coordonnees) {
    if (prenom !== undefined) await this.page.getByTestId('firstName').fill(prenom);
    if (nom !== undefined) await this.page.getByTestId('lastName').fill(nom);
    if (codePostal !== undefined) await this.page.getByTestId('postalCode').fill(codePostal);
  }

  async validerMesCoordonnees() {
    await this.page.getByTestId('continue').click();
  }

  async voitLaPageDeConnexion() {
    await expect(this.page.getByTestId('login-button')).toBeVisible();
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

  async leTotalDesArticlesEst(montant: number) {
    await expect(this.page.getByTestId('subtotal-label')).toHaveText(`Item total: $${montant.toFixed(2)}`);
  }
}
