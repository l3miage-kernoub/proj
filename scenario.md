
Strategie utilisée : Given / When / Then 

- SCENARIO 1 : Ajout d'un produit au panier

GIVEN : l'utilisateur est connecté à la boutique avec le compte standard_user.
WHEN : il ajoute le produit « Sauce Labs Backpack » au panier.
THEN : la vignette du panier affiche 1, ce qui montre que l'article a bien été ajouté.


- SCENARIO 2 : Connexion d'un utilisateur bloqué

GIVEN : l'utilisateur est sur la page de connexion de la boutique.
WHEN : il essaie de se connecter avec le compte bloqué locked_out_user.
THEN : un message d'erreur lui indique que son compte est bloqué, et il ne peut pas accéder à la boutique.
