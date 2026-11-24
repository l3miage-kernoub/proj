# Tests de SauceDemo

Binôme : KERNOU BADIS et HUGO MOUREAUX

## Lancer les tests

```
npm install
npx playwright test
```

Il faut avoir Microsoft Edge.

## Notre stratégie

Nous avons choisi trois tâches importantes de l'utilisateur : se connecter, remplir son panier et commander.
Pour ces tâches, nous testons des cas qui marchent et des cas d'erreur.
GIVEN WHEN THEN 

## Les scénarios

Ils sont écrits dans `scenario.md`, au format Given / When / Then.

| Scénario | Test | Pourquoi ce test |
|---|---|---|
| 1. Ajouter un produit au panier | `tests/panier.spec.ts` | vérifier que l'ajout fonctionne |
| 2. Utilisateur bloqué | `tests/connexion.spec.ts` | un compte bloqué ne doit pas entrer |
| 3. Mauvais mot de passe | `tests/connexion.spec.ts` | un mauvais mot de passe doit être refusé |
| 4. Commande sans code postal | `tests/commande.spec.ts` | une commande incomplète doit être refusée |
| 5. Prix total | `tests/commande.spec.ts` | le montant affiché doit être juste |

## Notre DSL

Le DSL est une interface TypeScript : `dsl/saucedemo.ts`.
Il décrit ce que l'utilisateur fait et ce qu'il voit, sans parler du HTML.

Les concepts sont l'utilisateur, le produit, le panier et la commande.

| Tâche | Ce que l'utilisateur fait | Ce que l'utilisateur voit |
|---|---|---|
| Se connecter | `ouvrirLaBoutique`, `seConnecter`, `seConnecterAvecLeMotDePasse` | `voitLaPageDeConnexion`, `voitLeCatalogue`, `voitLErreur` |
| Remplir son panier | `ajouterAuPanier`, `consulterLePanier` | `laPastilleDuPanierIndique` |
| Commander | `commencerLaCommande`, `renseignerMesCoordonnees`, `validerMesCoordonnees` | `leTotalDesArticlesEst`, `voitLErreur` |

## Comment le DSL est implémenté

Le fichier `dsl/playwright-saucedemo.ts` traduit chaque fonction du DSL en commandes Playwright.
Tous les sélecteurs sont dans ce fichier. Si le site change, les tests ne changent pas.

## Utilisation de l'IA


- « Fais-moi le DSL en restant propre. avec des exemples....»
- « Je peux rajouter quoi comme autres scénarios ? »
- « Implémente les scénarios de scenario.md, veille à ce que le niveau d'abstraction soit respecté. »
