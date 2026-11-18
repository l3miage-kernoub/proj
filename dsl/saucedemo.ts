export type Utilisateur = 'standard_user' | 'locked_out_user';

export type Produit =
  | 'Sauce Labs Backpack'
  | 'Sauce Labs Bike Light'
  | 'Sauce Labs Bolt T-Shirt'
  | 'Sauce Labs Fleece Jacket'
  | 'Sauce Labs Onesie'
  | 'Test.allTheThings() T-Shirt (Red)';

export type Erreur = 'compte bloqué' | 'identifiants incorrects' | 'code postal obligatoire';

export interface Coordonnees {
  prenom?: string;
  nom?: string;
  codePostal?: string;
}

export interface SauceDemo {
  ouvrirLaBoutique(): Promise<void>;
  seConnecter(utilisateur: Utilisateur): Promise<void>;
  seConnecterAvecLeMotDePasse(utilisateur: Utilisateur, motDePasse: string): Promise<void>;
  ajouterAuPanier(produit: Produit): Promise<void>;
  supprimerDuPanier(produit: Produit): Promise<void>;
  consulterLePanier(): Promise<void>;
  commencerLaCommande(): Promise<void>;
  renseignerMesCoordonnees(coordonnees: Coordonnees): Promise<void>;
  validerMesCoordonnees(): Promise<void>;
  terminerLaCommande(): Promise<void>;
  seDeconnecter(): Promise<void>;

  voitLaPageDeConnexion(): Promise<void>;
  voitLeCatalogue(): Promise<void>;
  voitLeProduitDansLePanier(produit: Produit): Promise<void>;
  voitLeProduitAbsentDuPanier(produit: Produit): Promise<void>;
  voitLErreur(erreur: Erreur): Promise<void>;
  laPastilleDuPanierIndique(nombre: number): Promise<void>;
  leTotalDesArticlesEst(montant: number): Promise<void>;
  trierParNomDecroissant(): Promise<void>;
  trierParPrixDecroissant(): Promise<void>;
  voitLesProduitsDansLOrdreDesNomsDecroissants(): Promise<void>;
  voitLesProduitsDansLOrdreDesPrixDecroissants(): Promise<void>;
  voitLaConfirmationDeCommande(): Promise<void>;
}
