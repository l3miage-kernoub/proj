import { test, Given, When, Then } from '../dsl';

// TEST TENTATIVE D'AJOUT D'UN ARTICLE AU PANIER AVEC LA VIGNETTE 1 QUI S'AFFICHE SUR LE PANIER
test('ajouter un produit met la pastille du panier à 1', async ({ boutique }) => {
  await Given('je suis connecté en tant que standard_user', async () => {
    await boutique.ouvrirLaBoutique();
    await boutique.seConnecter('standard_user');
    await boutique.voitLeCatalogue();
  });

  await When('j\'ajoute « Sauce Labs Backpack » au panier', () => boutique.ajouterAuPanier('Sauce Labs Backpack'));

  await Then('la pastille du panier indique 1', () => boutique.laPastilleDuPanierIndique(1));
});
// TEST TENTATIVE CONNEXION AVEC UTILISER BLOQUER
test('un utilisateur bloqué ne peut pas se connecter', async ({ boutique }) => {
  await Given('je suis sur la page de connexion', () => boutique.ouvrirLaBoutique());

  await When('je me connecte avec locked_out_user', () => boutique.seConnecter('locked_out_user'));

  await Then('un message d\'erreur indique que le compte est bloqué', () => boutique.voitLErreur('compte bloqué'));
});
