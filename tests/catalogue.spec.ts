import { test, Given, When, Then } from '../dsl';

test('Scénario 7 - trier le catalogue par nom décroissant', async ({ boutique }) => {
  await Given('je visualise le catalogue dans l’ordre alphabétique', async () => {
    await boutique.ouvrirLaBoutique();
    await boutique.seConnecter('standard_user');
    await boutique.voitLeCatalogue();
  });

  await When('je trie les produits par nom décroissant', () => boutique.trierParNomDecroissant());

  await Then('les produits sont affichés du nom le plus grand au plus petit', () =>
    boutique.voitLesProduitsDansLOrdreDesNomsDecroissants(),
  );
});

test('Scénario 10 - trier le catalogue du prix le plus cher au moins cher', async ({ boutique }) => {
  await Given('je visualise le catalogue dans l’ordre alphabétique', async () => {
    await boutique.ouvrirLaBoutique();
    await boutique.seConnecter('standard_user');
    await boutique.voitLeCatalogue();
  });

  await When('je trie les produits par prix décroissant', () => boutique.trierParPrixDecroissant());

  await Then('les produits sont affichés du prix le plus cher au moins cher', () =>
    boutique.voitLesProduitsDansLOrdreDesPrixDecroissants(),
  );
});
