export type Utilisateur = 'standard_user' | 'locked_out_user';

export type Produit =
  | 'Sauce Labs Backpack'
  | 'Sauce Labs Bike Light'
  | 'Sauce Labs Bolt T-Shirt'
  | 'Sauce Labs Fleece Jacket'
  | 'Sauce Labs Onesie'
  | 'Test.allTheThings() T-Shirt (Red)';

export type Erreur = 'compte bloqué';

export interface SauceDemo {
  ouvrirLaBoutique(): Promise<void>;
  seConnecter(utilisateur: Utilisateur): Promise<void>;
  ajouterAuPanier(produit: Produit): Promise<void>;

  voitLeCatalogue(): Promise<void>;
  voitLErreur(erreur: Erreur): Promise<void>;
  laPastilleDuPanierIndique(nombre: number): Promise<void>;
}
