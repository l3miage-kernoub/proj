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

test('Scénario 6 - supprimer un produit vide le panier', async ({ boutique }) => {
  await Given('je visualise le panier avec « Sauce Labs Backpack »', async () => {
    await boutique.ouvrirLaBoutique();
    await boutique.seConnecter('standard_user');
    await boutique.ajouterAuPanier('Sauce Labs Backpack');
    await boutique.consulterLePanier();
    await boutique.voitLeProduitDansLePanier('Sauce Labs Backpack');
  });

  await When('je supprime « Sauce Labs Backpack » du panier', () =>
    boutique.supprimerDuPanier('Sauce Labs Backpack'),
  );

  await Then('le produit est supprimé du panier', async () => {
    await boutique.voitLeProduitAbsentDuPanier('Sauce Labs Backpack');
    await boutique.laPastilleDuPanierIndique(0);
  });
});
