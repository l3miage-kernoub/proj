# Scénarios de test – SauceDemo

Système testé : https://www.saucedemo.com
Outil : Playwright (TypeScript), navigateur Microsoft Edge.

---

## 1. Stratégie de production des cas de test

Les cas de test ne sont pas écrits au hasard : ils sont dérivés des **tâches** que l'utilisateur réalise sur la boutique et des **concepts** qu'il manipule.

| Concept | Ce que l'utilisateur en perçoit |
|---|---|
| Utilisateur (compte) | il peut se connecter, être bloqué, se déconnecter |
| Catalogue | la liste des produits, son ordre de tri |
| Produit | nom, prix, état « ajouté » ou non |
| Panier | la pastille (nombre d'articles), son contenu |
| Commande | coordonnées, récapitulatif, sous-total, total, confirmation |

| Tâche | Scénarios |
|---|---|
| Se connecter / se déconnecter | S01 à S08 |
| Trier le catalogue | S09 à S12 |
| Gérer son panier (ajouter, retirer, consulter) | S13 à S19 |
| Passer commande | S20 à S24 |
| Toutes les tâches clés, pour chaque profil | S25 à S27 |

Pour chaque tâche, on applique les règles suivantes :

1. **Cas nominal** : la tâche réussit (ex. S01 connexion, S20 commande complète).
2. **Classes d'équivalence des entrées invalides** : un scénario par type d'erreur, chacun avec son message (S02 à S06 pour la connexion, S21 à S23 pour les coordonnées).
3. **Transitions d'état du panier** : vide → 1 → plusieurs → vide (S13, S14, S15, S16, S19).
4. **Valeurs limites** : panier à 0 (la pastille disparaît), panier à 1, panier à plusieurs articles.
5. **Persistance et sécurité** : le panier survit à une déconnexion (S18), le catalogue est interdit sans connexion (S07, S08).
6. **Propriétés vérifiables (oracles)** : la pastille correspond au nombre d'articles, le sous-total est la somme des prix (S20), le total est le sous-total plus les taxes (S20), le catalogue est bien trié (S09 à S12).
7. **Test différentiel par profil** : SauceDemo propose des comptes volontairement défectueux. On rejoue les mêmes scénarios avec chaque profil ; `standard_user` sert de référence. Les écarts constatés sont des **défauts détectés** (S25 à S27, voir section 4).

---

## 2. Liste des scénarios et correspondance avec le code

Chaque scénario porte un identifiant `Sxx` que l'on retrouve dans le titre du test TypeScript.

### Connexion – `tests/authentification.spec.ts`

| Id | Scénario (Given / When / Then) |
|---|---|
| S01 | **Quand** je me connecte en tant que `standard_user`, **alors** je vois le catalogue **et** mon panier est vide. |
| S02 | **Quand** je me connecte avec un compte bloqué (`locked_out_user`), **alors** je vois l'erreur « compte bloqué » et je reste sur la page de connexion. |
| S03 | **Quand** je me connecte avec un mauvais mot de passe, **alors** je vois l'erreur « identifiants invalides ». |
| S04 | **Quand** je me connecte avec un identifiant inconnu, **alors** je vois l'erreur « identifiants invalides ». |
| S05 | **Quand** je me connecte sans identifiant, **alors** je vois l'erreur « identifiant requis ». |
| S06 | **Quand** je me connecte sans mot de passe, **alors** je vois l'erreur « mot de passe requis ». |
| S07 | **Quand** j'accède directement au catalogue sans être connecté, **alors** je vois l'erreur « connexion requise » et je suis sur la page de connexion. |
| S08 | **Étant donné** que je suis connecté, **quand** je me déconnecte, **alors** je reviens à la page de connexion **et** le catalogue redevient inaccessible. |

Exemple de traduction (S01) :

```ts
test('S01 - un utilisateur standard se connecte et voit le catalogue', async ({ boutique }) => {
  await When('je me connecte en tant que standard_user', () => boutique.seConnecter('standard_user'));
  await Then('je vois le catalogue', () => boutique.voitLeCatalogue());
  await And('mon panier est vide', () => boutique.laPastilleDuPanierIndique(0));
});
```

### Catalogue – `tests/catalogue.spec.ts`

| Id | Scénario |
|---|---|
| S09 | **Étant donné** que je suis connecté, **quand** je trie par nom A-Z, **alors** le catalogue est trié par nom A-Z. |
| S10 | Idem avec le tri par nom Z-A. |
| S11 | Idem avec le tri par prix croissant. |
| S12 | Idem avec le tri par prix décroissant. |

### Panier – `tests/panier.spec.ts`

| Id | Scénario |
|---|---|
| S13 | **Étant donné** que je suis connecté, **quand** j'ajoute « Sauce Labs Backpack » au panier, **alors** la pastille du panier passe à 1, ce qui montre que l'article a bien été ajouté, **et** le produit est marqué comme ajouté. |
| S14 | **Quand** j'ajoute trois produits, **alors** la pastille indique 3 **et** le panier contient exactement ces trois produits. |
| S15 | **Étant donné** un seul produit dans le panier, **quand** je le retire depuis le catalogue, **alors** la pastille disparaît. |
| S16 | **Étant donné** deux produits dans le panier, **quand** j'en retire un depuis la page du panier, **alors** il ne reste que l'autre **et** la pastille indique 1. |
| S17 | **Étant donné** que je consulte la fiche d'un produit, **quand** je l'ajoute au panier puis reviens au catalogue, **alors** la pastille indique 1 **et** le produit est marqué comme ajouté. |
| S18 | **Étant donné** deux produits dans le panier, **quand** je me déconnecte puis me reconnecte, **alors** la pastille indique toujours 2. |
| S19 | **Étant donné** deux produits dans le panier, **quand** je réinitialise la boutique, **alors** la pastille disparaît **et** le panier est vide. |

Exemple de traduction (S13, le scénario 1 de départ) :

```ts
test('S13 - ajouter un produit fait passer la pastille du panier à 1', async ({ boutique }) => {
  // Given : connecté en tant que standard_user (dans le beforeEach du fichier)
  await When('j\'ajoute « Sauce Labs Backpack » au panier', () => boutique.ajouterAuPanier('Sauce Labs Backpack'));
  await Then('la pastille du panier indique 1', () => boutique.laPastilleDuPanierIndique(1));
  await And('le produit est marqué comme ajouté', () => boutique.leProduitEstMarqueCommeAjoute('Sauce Labs Backpack'));
});
```

### Commande – `tests/commande.spec.ts`

Pour tous ces scénarios : **étant donné** que je suis connecté **et** que j'ai ajouté « Sauce Labs Backpack » (29,99 $) et « Sauce Labs Bike Light » (9,99 $) au panier.

| Id | Scénario |
|---|---|
| S20 | **Quand** je passe commande avec des coordonnées valides, **alors** je vois le récapitulatif avec mes deux produits, le sous-total vaut 39,98 $ et le total est le sous-total plus les taxes ; **quand** je confirme, **alors** la commande est confirmée **et** le panier est vidé. |
| S21 | **Quand** je renseigne mes coordonnées sans prénom, **alors** je vois l'erreur « prénom requis ». |
| S22 | **Quand** je renseigne mes coordonnées sans nom, **alors** je vois l'erreur « nom requis ». |
| S23 | **Quand** je renseigne mes coordonnées sans code postal, **alors** je vois l'erreur « code postal requis ». |
| S24 | **Étant donné** que je suis au récapitulatif, **quand** j'annule la commande, **alors** je reviens au catalogue **et** la pastille indique toujours 2. |

### Profils utilisateurs – `tests/profils.spec.ts`

Chaque scénario est rejoué pour `standard_user`, `problem_user`, `performance_glitch_user`, `error_user` et `visual_user`.

| Id | Scénario |
|---|---|
| S25 | **Quand** j'ajoute trois produits au panier, **alors** la pastille indique 3. |
| S26 | **Quand** je trie le catalogue par prix croissant, **alors** il est trié par prix croissant. |
| S27 | **Quand** je passe et confirme une commande, **alors** la commande est confirmée. |

---

## 3. Le DSL de test

### Niveau d'abstraction

Le DSL parle le langage de la **boutique** (produits, panier, commande), jamais celui de la page HTML. Aucun sélecteur (`#id`, `[data-test]`, `div`…) n'apparaît dans le DSL ni dans les tests : on écrit `ajouterAuPanier('Sauce Labs Backpack')` et non `cliquer('#add-to-cart-sauce-labs-backpack')`. Les sélecteurs n'existent que dans l'interpréteur.

Conséquence : si le HTML du site change, seul l'interpréteur est à modifier ; les scénarios et les tests restent identiques.

### Interface – `dsl/saucedemo.ts`

Types du domaine : `Utilisateur`, `Produit`, `Tri`, `Erreur`, `Coordonnees`.

**Actions** (tâches de l'utilisateur) :

| Action | Tâche / concept |
|---|---|
| `seConnecter(utilisateur)`, `seConnecterAvec(identifiant, motDePasse)` | se connecter |
| `seDeconnecter()` | se déconnecter |
| `accederAuCatalogueSansEtreConnecte()` | tenter d'accéder au catalogue |
| `reinitialiserLaBoutique()` | réinitialiser l'état |
| `trierLeCatalogue(tri)` | trier le catalogue |
| `consulterLaFicheDe(produit)`, `revenirAuCatalogue()` | consulter un produit |
| `ajouterAuPanier(produit)`, `retirerDuPanier(produit)` | gérer le panier |
| `consulterLePanier()`, `continuerMesAchats()` | consulter le panier |
| `passerCommande()`, `renseignerMesCoordonnees(coordonnees)` | passer commande |
| `confirmerLaCommande()`, `annulerLaCommande()` | finaliser ou abandonner la commande |

**Perceptions** (ce que l'utilisateur constate) :

| Perception | Concept observé |
|---|---|
| `voitLeCatalogue()`, `voitLaPageDeConnexion()`, `voitLeRecapitulatifDeLaCommande()` | où se trouve l'utilisateur |
| `voitLErreur(erreur)` | message d'erreur (exprimé par sa signification : « compte bloqué », « prénom requis »…) |
| `laPastilleDuPanierIndique(n)` | pastille du panier (0 = pastille absente) |
| `leProduitEstMarqueCommeAjoute(produit)` | état d'un produit |
| `lePanierContientExactement(produits)` | contenu du panier |
| `leCatalogueEstTrie(tri)` | ordre du catalogue |
| `leSousTotalEst(montant)`, `leTotalEstLeSousTotalPlusLesTaxes()` | montants de la commande |
| `laCommandeEstConfirmee()` | confirmation de commande |

### Mots-clés Given / When / Then – `dsl/index.ts`

`Given`, `When`, `Then` et `And` enveloppent chaque étape dans un `test.step` de Playwright. Le rapport et le mode UI affichent donc le scénario étape par étape, sous la forme `GIVEN …`, `WHEN …`, `THEN …`. Ce fichier fournit aussi à chaque test un objet `boutique`, qui implémente l'interface du DSL.

### Stratégie d'implémentation – `dsl/playwright-saucedemo.ts`

La classe `PlaywrightSauceDemo` est l'**interpréteur** du DSL : elle implémente l'interface `SauceDemo` avec Playwright.

- **Sélecteurs** : on utilise de préférence les attributs `data-test` du site (`getByTestId`, configuré dans `playwright.config.ts`) et les rôles accessibles (`getByRole('button', { name: 'Add to cart' })`). Un produit est retrouvé par son **nom affiché**, et non par un identifiant technique.
- **Actions** : une action du DSL correspond à une suite d'interactions Playwright (remplir, cliquer, choisir une option).
- **Perceptions** : chaque perception est une assertion `expect` de Playwright, qui réessaie automatiquement jusqu'à ce que la page soit stable. Les perceptions calculées (tri, total) utilisent `expect.poll`.
- **Messages d'erreur** : le test indique la signification (`'compte bloqué'`) ; l'interpréteur la traduit en texte exact du site.
- On pourrait écrire un autre interpréteur (Selenium, API…) sans toucher aux tests.

---

## 4. Résultats et défauts détectés

Les 39 tests passent sur Edge. Le test différentiel par profil révèle 7 défauts, déclarés comme **défauts connus** (`test.fail()` avec une annotation) : le test passe tant que le défaut est présent, et signalera un changement s'il est corrigé.

| Profil | Scénario | Défaut constaté |
|---|---|---|
| `problem_user` | S25 | certains boutons « Add to cart » restent sans effet (pastille à 1 au lieu de 3) |
| `problem_user` | S26 | le tri choisi n'est pas appliqué |
| `problem_user` | S27 | la saisie du nom écrit dans le champ prénom, la commande ne peut pas aboutir |
| `error_user` | S25 | certains boutons « Add to cart » restent sans effet |
| `error_user` | S26 | le tri choisi n'est pas appliqué |
| `error_user` | S27 | le bouton « Finish » ne termine pas la commande |
| `visual_user` | S26 | le catalogue affiché ne respecte pas le tri par prix |

`performance_glitch_user` fonctionne, mais lentement : la connexion prend environ 5 secondes. C'est pourquoi le délai maximal par action est fixé à 10 secondes.

---

## 5. Lancer les tests

Depuis le dossier du projet :

```powershell
npx playwright test
```

Interface graphique, pour voir chaque étape GIVEN / WHEN / THEN :

```powershell
npx playwright test --ui
```

Rapport HTML du dernier lancement :

```powershell
npx playwright show-report
```
