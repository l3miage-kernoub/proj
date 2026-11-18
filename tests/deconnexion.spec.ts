import { test, Given, When, Then } from '../dsl';

test('Scénario 9 - se déconnecter ramène à la page de connexion', async ({ boutique }) => {
  await Given('je visualise le catalogue connecté', async () => {
    await boutique.ouvrirLaBoutique();
    await boutique.seConnecter('standard_user');
    await boutique.voitLeCatalogue();
  });

  await When('je me déconnecte du site', () => boutique.seDeconnecter());

  await Then('je visualise la page de connexion', () => boutique.voitLaPageDeConnexion());
});
