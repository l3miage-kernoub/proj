import { test, Given, When, Then } from '../dsl';

test('Scénario 1 - ajouter un produit fait passer la vignette du panier à 1', async ({ boutique }) => {
  await Given('je suis connecté avec le compte standard_user', async () => {
    await boutique.ouvrirLaBoutique();
    await boutique.seConnecter('standard_user');
    await boutique.voitLeCatalogue();
  });

  await When('j\'ajoute « Sauce Labs Backpack » au panier', () => boutique.ajouterAuPanier('Sauce Labs Backpack'));

  await Then('la vignette du panier affiche 1', () => boutique.laPastilleDuPanierIndique(1));
});
