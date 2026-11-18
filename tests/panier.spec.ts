import { test, Given, When, Then, And } from '../dsl';

test.beforeEach(async ({ boutique }) => {
  await Given('je suis connecté en tant que standard_user', () => boutique.seConnecter('standard_user'));
});

test("S13 - ajouter un produit fait passer la pastille du panier à 1", async ({ boutique }) => {
  await When('j\'ajoute « Sauce Labs Backpack » au panier', () => boutique.ajouterAuPanier('Sauce Labs Backpack'));
  await Then('la pastille du panier indique 1', () => boutique.laPastilleDuPanierIndique(1));
  await And('le produit est marqué comme ajouté', () => boutique.leProduitEstMarqueCommeAjoute('Sauce Labs Backpack'));
});

test('S14 - ajouter trois produits les place tous dans le panier', async ({ boutique }) => {
  await When('j\'ajoute trois produits au panier', async () => {
    await boutique.ajouterAuPanier('Sauce Labs Backpack');
    await boutique.ajouterAuPanier('Sauce Labs Onesie');
    await boutique.ajouterAuPanier('Sauce Labs Fleece Jacket');
  });
  await Then('la pastille du panier indique 3', () => boutique.laPastilleDuPanierIndique(3));
  await When('je consulte le panier', () => boutique.consulterLePanier());
  await Then('le panier contient exactement ces trois produits', () =>
    boutique.lePanierContientExactement(['Sauce Labs Backpack', 'Sauce Labs Onesie', 'Sauce Labs Fleece Jacket']),
  );
});

test('S15 - retirer depuis le catalogue le seul produit ajouté vide le panier', async ({ boutique }) => {
  await Given('j\'ai ajouté « Sauce Labs Bike Light » au panier', () => boutique.ajouterAuPanier('Sauce Labs Bike Light'));
  await When('je le retire du panier depuis le catalogue', () => boutique.retirerDuPanier('Sauce Labs Bike Light'));
  await Then('la pastille du panier disparaît', () => boutique.laPastilleDuPanierIndique(0));
});

test('S16 - retirer un produit depuis la page du panier', async ({ boutique }) => {
  await Given('j\'ai ajouté deux produits au panier', async () => {
    await boutique.ajouterAuPanier('Sauce Labs Backpack');
    await boutique.ajouterAuPanier('Sauce Labs Bike Light');
  });
  await And('je consulte le panier', () => boutique.consulterLePanier());
  await When('je retire « Sauce Labs Backpack »', () => boutique.retirerDuPanier('Sauce Labs Backpack'));
  await Then('le panier ne contient plus que « Sauce Labs Bike Light »', () =>
    boutique.lePanierContientExactement(['Sauce Labs Bike Light']),
  );
  await And('la pastille du panier indique 1', () => boutique.laPastilleDuPanierIndique(1));
});

test('S17 - ajouter un produit depuis sa fiche', async ({ boutique }) => {
  await Given('je consulte la fiche de « Sauce Labs Bolt T-Shirt »', () =>
    boutique.consulterLaFicheDe('Sauce Labs Bolt T-Shirt'),
  );
  await When('je l\'ajoute au panier', () => boutique.ajouterAuPanier('Sauce Labs Bolt T-Shirt'));
  await And('je reviens au catalogue', () => boutique.revenirAuCatalogue());
  await Then('la pastille du panier indique 1', () => boutique.laPastilleDuPanierIndique(1));
  await And('le produit est marqué comme ajouté dans le catalogue', () =>
    boutique.leProduitEstMarqueCommeAjoute('Sauce Labs Bolt T-Shirt'),
  );
});

test('S18 - le panier est conservé après déconnexion puis reconnexion', async ({ boutique }) => {
  await Given('j\'ai ajouté deux produits au panier', async () => {
    await boutique.ajouterAuPanier('Sauce Labs Backpack');
    await boutique.ajouterAuPanier('Sauce Labs Onesie');
  });
  await When('je me déconnecte puis me reconnecte', async () => {
    await boutique.seDeconnecter();
    await boutique.seConnecter('standard_user');
  });
  await Then('la pastille du panier indique toujours 2', () => boutique.laPastilleDuPanierIndique(2));
});

test('S19 - réinitialiser la boutique vide le panier', async ({ boutique }) => {
  await Given('j\'ai ajouté deux produits au panier', async () => {
    await boutique.ajouterAuPanier('Sauce Labs Backpack');
    await boutique.ajouterAuPanier('Sauce Labs Onesie');
  });
  await When('je réinitialise la boutique', () => boutique.reinitialiserLaBoutique());
  await Then('la pastille du panier disparaît', () => boutique.laPastilleDuPanierIndique(0));
  await When('je consulte le panier', () => boutique.consulterLePanier());
  await Then('le panier est vide', () => boutique.lePanierContientExactement([]));
});
