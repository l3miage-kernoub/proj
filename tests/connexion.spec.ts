import { test, Given, When, Then, And } from '../dsl';

test('Scénario 2 - un utilisateur bloqué ne peut pas se connecter', async ({ boutique }) => {
  await Given('je suis sur la page de connexion', () => boutique.ouvrirLaBoutique());

  await When('je me connecte avec le compte bloqué locked_out_user', () => boutique.seConnecter('locked_out_user'));

  await Then('un message d\'erreur indique que mon compte est bloqué', () => boutique.voitLErreur('compte bloqué'));
  await And('je reste sur la page de connexion', () => boutique.voitLaPageDeConnexion());
});

test('Scénario 3 - la connexion échoue avec un mauvais mot de passe', async ({ boutique }) => {
  await Given('je suis sur la page de connexion', () => boutique.ouvrirLaBoutique());

  await When('je me connecte avec standard_user et un mauvais mot de passe', () =>
    boutique.seConnecterAvecLeMotDePasse('standard_user', 'mauvais_mot_de_passe'),
  );

  await Then('un message d\'erreur indique que l\'identifiant ou le mot de passe est incorrect', () =>
    boutique.voitLErreur('identifiants incorrects'),
  );
  await And('je reste sur la page de connexion', () => boutique.voitLaPageDeConnexion());
});
