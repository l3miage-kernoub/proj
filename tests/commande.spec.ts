import { test, Given, When, Then, And, type Coordonnees, type Erreur } from '../dsl';

const coordonneesValides: Coordonnees = { prenom: 'Ada', nom: 'Lovelace', codePostal: '38000' };

test.beforeEach(async ({ boutique }) => {
  await Given('je suis connecté en tant que standard_user', () => boutique.seConnecter('standard_user'));
  await And('j\'ai ajouté « Sauce Labs Backpack » et « Sauce Labs Bike Light » au panier', async () => {
    await boutique.ajouterAuPanier('Sauce Labs Backpack');
    await boutique.ajouterAuPanier('Sauce Labs Bike Light');
  });
});

test('S20 - passer une commande complète', async ({ boutique }) => {
  await When('je passe commande avec des coordonnées valides', async () => {
    await boutique.consulterLePanier();
    await boutique.passerCommande();
    await boutique.renseignerMesCoordonnees(coordonneesValides);
  });
  await Then('je vois le récapitulatif de la commande', () => boutique.voitLeRecapitulatifDeLaCommande());
  await And('le récapitulatif contient mes deux produits', () =>
    boutique.lePanierContientExactement(['Sauce Labs Backpack', 'Sauce Labs Bike Light']),
  );
  await And('le sous-total vaut 29.99 + 9.99 = 39.98', () => boutique.leSousTotalEst(39.98));
  await And('le total est le sous-total plus les taxes', () => boutique.leTotalEstLeSousTotalPlusLesTaxes());
  await When('je confirme la commande', () => boutique.confirmerLaCommande());
  await Then('la commande est confirmée', () => boutique.laCommandeEstConfirmee());
  await And('le panier est vidé', () => boutique.laPastilleDuPanierIndique(0));
});

const coordonneesIncompletes: { id: string; manque: string; coordonnees: Coordonnees; erreur: Erreur }[] = [
  { id: 'S21', manque: 'le prénom', coordonnees: { nom: 'Lovelace', codePostal: '38000' }, erreur: 'prénom requis' },
  { id: 'S22', manque: 'le nom', coordonnees: { prenom: 'Ada', codePostal: '38000' }, erreur: 'nom requis' },
  { id: 'S23', manque: 'le code postal', coordonnees: { prenom: 'Ada', nom: 'Lovelace' }, erreur: 'code postal requis' },
];

for (const { id, manque, coordonnees, erreur } of coordonneesIncompletes) {
  test(`${id} - la commande est bloquée sans ${manque}`, async ({ boutique }) => {
    await Given('je passe commande', async () => {
      await boutique.consulterLePanier();
      await boutique.passerCommande();
    });
    await When(`je renseigne mes coordonnées sans ${manque}`, () => boutique.renseignerMesCoordonnees(coordonnees));
    await Then(`je vois l'erreur « ${erreur} »`, () => boutique.voitLErreur(erreur));
  });
}

test('S24 - annuler la commande au récapitulatif conserve le panier', async ({ boutique }) => {
  await Given('je suis au récapitulatif de la commande', async () => {
    await boutique.consulterLePanier();
    await boutique.passerCommande();
    await boutique.renseignerMesCoordonnees(coordonneesValides);
    await boutique.voitLeRecapitulatifDeLaCommande();
  });
  await When('j\'annule la commande', () => boutique.annulerLaCommande());
  await Then('je reviens au catalogue', () => boutique.voitLeCatalogue());
  await And('la pastille du panier indique toujours 2', () => boutique.laPastilleDuPanierIndique(2));
});
