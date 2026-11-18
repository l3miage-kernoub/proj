import { test, Given, When, Then, And, type Erreur } from '../dsl';

test('S01 - un utilisateur standard se connecte et voit le catalogue', async ({ boutique }) => {
  await When('je me connecte en tant que standard_user', () => boutique.seConnecter('standard_user'));
  await Then('je vois le catalogue', () => boutique.voitLeCatalogue());
  await And('mon panier est vide', () => boutique.laPastilleDuPanierIndique(0));
});

const connexionsRefusees: { id: string; cas: string; identifiant: string; motDePasse: string; erreur: Erreur }[] = [
  { id: 'S02', cas: 'un compte bloqué', identifiant: 'locked_out_user', motDePasse: 'secret_sauce', erreur: 'compte bloqué' },
  { id: 'S03', cas: 'un mauvais mot de passe', identifiant: 'standard_user', motDePasse: 'mauvais', erreur: 'identifiants invalides' },
  { id: 'S04', cas: 'un identifiant inconnu', identifiant: 'inconnu', motDePasse: 'secret_sauce', erreur: 'identifiants invalides' },
  { id: 'S05', cas: 'un identifiant vide', identifiant: '', motDePasse: 'secret_sauce', erreur: 'identifiant requis' },
  { id: 'S06', cas: 'un mot de passe vide', identifiant: 'standard_user', motDePasse: '', erreur: 'mot de passe requis' },
];

for (const { id, cas, identifiant, motDePasse, erreur } of connexionsRefusees) {
  test(`${id} - la connexion est refusée avec ${cas}`, async ({ boutique }) => {
    await When(`je me connecte avec ${cas}`, () => boutique.seConnecterAvec(identifiant, motDePasse));
    await Then(`je vois l'erreur « ${erreur} »`, () => boutique.voitLErreur(erreur));
    await And('je reste sur la page de connexion', () => boutique.voitLaPageDeConnexion());
  });
}

test('S07 - le catalogue est inaccessible sans connexion', async ({ boutique }) => {
  await When("j'accède directement au catalogue sans être connecté", () =>
    boutique.accederAuCatalogueSansEtreConnecte(),
  );
  await Then("je vois l'erreur « connexion requise »", () => boutique.voitLErreur('connexion requise'));
  await And('je suis sur la page de connexion', () => boutique.voitLaPageDeConnexion());
});

test('S08 - après déconnexion le catalogue redevient inaccessible', async ({ boutique }) => {
  await Given('je suis connecté en tant que standard_user', () => boutique.seConnecter('standard_user'));
  await When('je me déconnecte', () => boutique.seDeconnecter());
  await Then('je suis sur la page de connexion', () => boutique.voitLaPageDeConnexion());
  await When("j'accède directement au catalogue", () => boutique.accederAuCatalogueSansEtreConnecte());
  await Then("je vois l'erreur « connexion requise »", () => boutique.voitLErreur('connexion requise'));
});
