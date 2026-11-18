Binome : KERNOU Badis & MOUREAUX Hugo

Strategie utilisée : Given / When / Then 

- SCENARIO 1 : Ajout d'un produit au panier

GIVEN : l'utilisateur est connecté à la boutique avec le compte standard_user.
WHEN : il ajoute le produit « Sauce Labs Backpack » au panier.
THEN : la vignette du panier affiche 1, ce qui montre que l'article a bien été ajouté.


- SCENARIO 2 : Connexion d'un utilisateur bloqué

GIVEN : l'utilisateur est sur la page de connexion de la boutique.
WHEN : il essaie de se connecter avec le compte bloqué locked_out_user.
THEN : un message d'erreur lui indique que son compte est bloqué, et il ne peut pas accéder à la boutique.

- SCENARIO 3 : Connexion avec un mauvais mot de passe

GIVEN : l'utilisateur est sur la page de connexion de la boutique.
WHEN : il essaie de se connecter avec le compte standard_user et un mauvais mot de passe.
THEN : un message d'erreur lui indique que l'identifiant ou le mot de passe est incorrect, et il reste sur la page de connexion.

- SCENARIO 4 : Commander sans renseigner son code postal

GIVEN : l'utilisateur est connecté, a ajouté un produit au panier et commence sa commande.
WHEN : il renseigne son prénom et son nom, mais laisse le code postal vide, puis valide.
THEN : un message d'erreur lui indique que le code postal est obligatoire.

- SCENARIO 5 : Vérifier le prix total de la commande

GIVEN : l'utilisateur est connecté et a ajouté « Sauce Labs Backpack » (29,99 $) et « Sauce Labs Bike Light » (9,99 $) au panier.
WHEN : il valide son panier et renseigne ses coordonnées.
THEN : le récapitulatif affiche un total des articles de 39,98 $.


- SCENARIO 6 :

Un utilisateur veut supprimer un produit du panier :
Given :
L'utilisateur visualise le contenu de son panier. L'article "Sauce Labs Backpack" est présent.
When :
Il supprime le produit "Sauce Labs Backpack" de son panier.
Then :
L'article est supprimé du panier.

- SCENARIO 7 :

L'utilisateur veut trier les produits de l'inventaire par ordre non alphabétique :

Given :
L'utilisateur visualise les produits de l'inventaire dans l'ordre alphabétique.
When :
L'utilisateur trie les produits dans l'ordre non alphabétique.
Then :
L'utilisateur visualise les produits de l'inventaire dans l'ordre non alphabétique.

- SCENARIO 8 :

L'utilisateur veut passer une commande avec 3 produits dans le panier :   

Given :     
L'utilisateur visualise le contenu de son panier. Il y a 3 articles dans le panier ("Sauce Labs Backpack
", "Sauce Labs Bike Light", "Sauce Labs Bolt T-Shirt"), pour un prix total de 60.45€.   
When :    
L'utilisateur valide la commande et renseigne son prénom "Toto", son nom de famille "Charly" et son code postal "38100".  
Il continue puis termine sa commande.   
Then :   
L'utilisateur est remercié d'avoir passé sa commande.

- SCENARIO 9 :

L'utilisateur veut se déconnecter du site Internet.

Given : 
L'utilisateur visualise les produits de l'inventaire dans l'ordre alphabétique.


When :   
L'utilisateur se deconnecte du site internet 

Then :   
L'utilisateur visualise la page de connexion

- SCENARIO 10 : 
L'utilisateur veut trier du prix le plus cher au prix le moins cher.

Given :
L'utilisateur visualise les produits de l'inventaire dans l'ordre alphabétique.

When :
L'utilisateur trie les produits du prix le plus cher au prix le moins cher.

Then : 
L'utilisateur visualise les produits de l'inventaire du prix le plus cher au prix le moins cher.