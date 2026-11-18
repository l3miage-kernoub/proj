import { expect, type Locator, type Page } from '@playwright/test';
import type { Coordonnees, Erreur, Produit, SauceDemo, Tri, Utilisateur } from './saucedemo';

const MOT_DE_PASSE = 'secret_sauce';

const MESSAGES: Record<Erreur, string> = {
  'identifiant requis': 'Epic sadface: Username is required',
  'mot de passe requis': 'Epic sadface: Password is required',
  'identifiants invalides': 'Epic sadface: Username and password do not match any user in this service',
  'compte bloqué': 'Epic sadface: Sorry, this user has been locked out.',
  'connexion requise': "Epic sadface: You can only access '/inventory.html' when you are logged in.",
  'prénom requis': 'Error: First Name is required',
  'nom requis': 'Error: Last Name is required',
  'code postal requis': 'Error: Postal Code is required',
};

const OPTIONS_DE_TRI: Record<Tri, string> = {
  'nom A-Z': 'az',
  'nom Z-A': 'za',
  'prix croissant': 'lohi',
  'prix décroissant': 'hilo',
};

const enCentimes = (texte: string) => Math.round(Number(texte.replace(/[^0-9.]/g, '')) * 100);

export class PlaywrightSauceDemo implements SauceDemo {
  constructor(private readonly page: Page) {}

  private article(produit: Produit): Locator {
    return this.page
      .getByTestId('inventory-item')
      .filter({ has: this.page.getByTestId('inventory-item-name').getByText(produit, { exact: true }) });
  }

  private async ouvrirLeMenu() {
    await this.page.getByRole('button', { name: 'Open Menu' }).click();
  }

  async seConnecter(utilisateur: Utilisateur) {
    await this.seConnecterAvec(utilisateur, MOT_DE_PASSE);
  }

  async seConnecterAvec(identifiant: string, motDePasse: string) {
    await this.page.goto('/');
    await this.page.getByTestId('username').fill(identifiant);
    await this.page.getByTestId('password').fill(motDePasse);
    await this.page.getByTestId('login-button').click();
  }

  async seDeconnecter() {
    await this.ouvrirLeMenu();
    await this.page.getByTestId('logout-sidebar-link').click();
  }

  async accederAuCatalogueSansEtreConnecte() {
    await this.page.goto('/inventory.html');
  }

  async reinitialiserLaBoutique() {
    await this.ouvrirLeMenu();
    await this.page.getByTestId('reset-sidebar-link').click();
    await this.page.getByRole('button', { name: 'Close Menu' }).click();
  }

  async trierLeCatalogue(tri: Tri) {
    await this.page.getByTestId('product-sort-container').selectOption(OPTIONS_DE_TRI[tri]);
  }

  async consulterLaFicheDe(produit: Produit) {
    await this.page.getByTestId('inventory-item-name').getByText(produit, { exact: true }).click();
  }

  async revenirAuCatalogue() {
    await this.page.getByTestId('back-to-products').click();
  }

  async ajouterAuPanier(produit: Produit) {
    await this.article(produit).getByRole('button', { name: 'Add to cart' }).click();
  }

  async retirerDuPanier(produit: Produit) {
    await this.article(produit).getByRole('button', { name: 'Remove' }).click();
  }

  async consulterLePanier() {
    await this.page.getByTestId('shopping-cart-link').click();
  }

  async continuerMesAchats() {
    await this.page.getByTestId('continue-shopping').click();
  }

  async passerCommande() {
    await this.page.getByTestId('checkout').click();
  }

  async renseignerMesCoordonnees({ prenom, nom, codePostal }: Coordonnees) {
    if (prenom !== undefined) await this.page.getByTestId('firstName').fill(prenom);
    if (nom !== undefined) await this.page.getByTestId('lastName').fill(nom);
    if (codePostal !== undefined) await this.page.getByTestId('postalCode').fill(codePostal);
    await this.page.getByTestId('continue').click();
  }

  async confirmerLaCommande() {
    await this.page.getByTestId('finish').click();
  }

  async annulerLaCommande() {
    await this.page.getByTestId('cancel').click();
  }

  async voitLeCatalogue() {
    await expect(this.page).toHaveURL(/\/inventory\.html$/);
    await expect(this.page.getByTestId('title')).toHaveText('Products');
  }

  async voitLaPageDeConnexion() {
    await expect(this.page.getByTestId('login-button')).toBeVisible();
  }

  async voitLErreur(erreur: Erreur) {
    await expect(this.page.getByTestId('error')).toHaveText(MESSAGES[erreur]);
  }

  async voitLeRecapitulatifDeLaCommande() {
    await expect(this.page).toHaveURL(/\/checkout-step-two\.html$/);
    await expect(this.page.getByTestId('title')).toHaveText('Checkout: Overview');
  }

  async laPastilleDuPanierIndique(nombre: number) {
    const pastille = this.page.getByTestId('shopping-cart-badge');
    if (nombre === 0) await expect(pastille).toHaveCount(0);
    else await expect(pastille).toHaveText(String(nombre));
  }

  async leProduitEstMarqueCommeAjoute(produit: Produit) {
    await expect(this.article(produit).getByRole('button', { name: 'Remove' })).toBeVisible();
  }

  async lePanierContientExactement(produits: Produit[]) {
    await expect
      .poll(async () => (await this.page.getByTestId('inventory-item-name').allTextContents()).sort())
      .toEqual([...produits].sort());
  }

  async leCatalogueEstTrie(tri: Tri) {
    const lire = async () => {
      const noms = await this.page.getByTestId('inventory-item-name').allTextContents();
      const prix = (await this.page.getByTestId('inventory-item-price').allTextContents()).map(enCentimes);
      return tri.startsWith('nom') ? noms : prix;
    };
    const attendu = (valeurs: (string | number)[]) => {
      const copie = [...valeurs].sort((a, b) =>
        typeof a === 'number' ? a - (b as number) : String(a).localeCompare(String(b)),
      );
      return tri === 'nom Z-A' || tri === 'prix décroissant' ? copie.reverse() : copie;
    };
    await expect.poll(async () => {
      const valeurs = await lire();
      return JSON.stringify(valeurs) === JSON.stringify(attendu(valeurs));
    }).toBe(true);
  }

  async leSousTotalEst(montant: number) {
    await expect(this.page.getByTestId('subtotal-label')).toHaveText(`Item total: $${montant.toFixed(2)}`);
  }

  async leTotalEstLeSousTotalPlusLesTaxes() {
    const sousTotal = enCentimes(await this.page.getByTestId('subtotal-label').innerText());
    const taxes = enCentimes(await this.page.getByTestId('tax-label').innerText());
    const total = enCentimes(await this.page.getByTestId('total-label').innerText());
    expect(total).toBe(sousTotal + taxes);
  }

  async laCommandeEstConfirmee() {
    await expect(this.page.getByTestId('complete-header')).toHaveText('Thank you for your order!');
  }
}
