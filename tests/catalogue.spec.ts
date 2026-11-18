import { test, Given, When, Then, type Tri } from '../dsl';

const tris: { id: string; tri: Tri }[] = [
  { id: 'S09', tri: 'nom A-Z' },
  { id: 'S10', tri: 'nom Z-A' },
  { id: 'S11', tri: 'prix croissant' },
  { id: 'S12', tri: 'prix décroissant' },
];

for (const { id, tri } of tris) {
  test(`${id} - trier le catalogue par ${tri}`, async ({ boutique }) => {
    await Given('je suis connecté en tant que standard_user', () => boutique.seConnecter('standard_user'));
    await When(`je trie le catalogue par ${tri}`, () => boutique.trierLeCatalogue(tri));
    await Then(`le catalogue est trié par ${tri}`, () => boutique.leCatalogueEstTrie(tri));
  });
}
