import { test, Given, When, Then, And, type Utilisateur } from '../dsl';

const profils: Utilisateur[] = ['standard_user', 'problem_user', 'performance_glitch_user', 'error_user', 'visual_user'];

const defautsConnus: Record<string, string> = {
  'S25 problem_user': 'certains boutons « Add to cart » restent sans effet',
  'S26 problem_user': 'le tri choisi n\'est pas appliqué',
  'S27 problem_user': 'la saisie du nom écrit dans le champ prénom, la commande ne peut pas aboutir',
  'S25 error_user': 'certains boutons « Add to cart » restent sans effet',
  'S26 error_user': 'le tri choisi n\'est pas appliqué',
  'S27 error_user': 'le bouton « Finish » ne termine pas la commande',
  'S26 visual_user': 'le catalogue affiché ne respecte pas le tri par prix',
};

const signalerDefautConnu = (scenario: string, utilisateur: Utilisateur) => {
  const defaut = defautsConnus[`${scenario} ${utilisateur}`];
  if (defaut) {
    test.info().annotations.push({ type: 'défaut connu', description: defaut });
    test.fail();
  }
};

for (const utilisateur of profils) {
  test.describe(`profil ${utilisateur}`, () => {
    test.beforeEach(({}, testInfo) => {
      signalerDefautConnu(testInfo.title.slice(0, 3), utilisateur);
    });

    test(`S25 - ${utilisateur} ajoute trois produits au panier`, async ({ boutique }) => {
      await Given(`je suis connecté en tant que ${utilisateur}`, () => boutique.seConnecter(utilisateur));
      await When('j\'ajoute trois produits au panier', async () => {
        await boutique.ajouterAuPanier('Sauce Labs Backpack');
        await boutique.ajouterAuPanier('Sauce Labs Bolt T-Shirt');
        await boutique.ajouterAuPanier('Sauce Labs Fleece Jacket');
      });
      await Then('la pastille du panier indique 3', () => boutique.laPastilleDuPanierIndique(3));
    });

    test(`S26 - ${utilisateur} trie le catalogue par prix croissant`, async ({ boutique }) => {
      await Given(`je suis connecté en tant que ${utilisateur}`, () => boutique.seConnecter(utilisateur));
      await When('je trie le catalogue par prix croissant', () => boutique.trierLeCatalogue('prix croissant'));
      await Then('le catalogue est trié par prix croissant', () => boutique.leCatalogueEstTrie('prix croissant'));
    });

    test(`S27 - ${utilisateur} passe une commande complète`, async ({ boutique }) => {
      await Given(`je suis connecté en tant que ${utilisateur}`, () => boutique.seConnecter(utilisateur));
      await And('j\'ai ajouté « Sauce Labs Onesie » au panier', () => boutique.ajouterAuPanier('Sauce Labs Onesie'));
      await When('je passe et confirme la commande', async () => {
        await boutique.consulterLePanier();
        await boutique.passerCommande();
        await boutique.renseignerMesCoordonnees({ prenom: 'Ada', nom: 'Lovelace', codePostal: '38000' });
        await boutique.confirmerLaCommande();
      });
      await Then('la commande est confirmée', () => boutique.laCommandeEstConfirmee());
    });
  });
}
