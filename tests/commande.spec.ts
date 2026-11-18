import { test, Given, When, Then } from '../dsl';

test('Scénario 4 - la commande est refusée sans code postal', async ({ boutique }) => {
  await Given('je suis connecté, j\'ai ajouté un produit au panier et je commence ma commande', async () => {
    await boutique.ouvrirLaBoutique();
    await boutique.seConnecter('standard_user');
    await boutique.ajouterAuPanier('Sauce Labs Backpack');
    await boutique.consulterLePanier();
    await boutique.commencerLaCommande();
  });

  await When('je renseigne mon prénom et mon nom sans code postal, puis je valide', async () => {
    await boutique.renseignerMesCoordonnees({ prenom: 'Jean', nom: 'Dupont' });
    await boutique.validerMesCoordonnees();
  });

  await Then('un message d\'erreur indique que le code postal est obligatoire', () =>
    boutique.voitLErreur('code postal obligatoire'),
  );
});

test('Scénario 5 - le récapitulatif affiche le total des articles', async ({ boutique }) => {
  await Given('je suis connecté et j\'ai ajouté « Sauce Labs Backpack » et « Sauce Labs Bike Light » au panier', async () => {
    await boutique.ouvrirLaBoutique();
    await boutique.seConnecter('standard_user');
    await boutique.ajouterAuPanier('Sauce Labs Backpack');
    await boutique.ajouterAuPanier('Sauce Labs Bike Light');
  });

  await When('je valide mon panier et je renseigne mes coordonnées', async () => {
    await boutique.consulterLePanier();
    await boutique.commencerLaCommande();
    await boutique.renseignerMesCoordonnees({ prenom: 'Jean', nom: 'Dupont', codePostal: '75001' });
    await boutique.validerMesCoordonnees();
  });

  await Then('le récapitulatif affiche un total des articles de 39,98 $', () => boutique.leTotalDesArticlesEst(39.98));
});

test('Scénario 8 - passer une commande avec trois produits', async ({ boutique }) => {
  await Given('je visualise le panier avec trois produits', async () => {
    await boutique.ouvrirLaBoutique();
    await boutique.seConnecter('standard_user');
    await boutique.ajouterAuPanier('Sauce Labs Backpack');
    await boutique.ajouterAuPanier('Sauce Labs Bike Light');
    await boutique.ajouterAuPanier('Sauce Labs Bolt T-Shirt');
    await boutique.consulterLePanier();
    await boutique.laPastilleDuPanierIndique(3);
  });

  await When('je renseigne mes coordonnées et je termine la commande', async () => {
    await boutique.commencerLaCommande();
    await boutique.renseignerMesCoordonnees({ prenom: 'Toto', nom: 'Charly', codePostal: '38100' });
    await boutique.validerMesCoordonnees();
    await boutique.terminerLaCommande();
  });

  await Then('un message confirme que la commande est terminée', () => boutique.voitLaConfirmationDeCommande());
});
