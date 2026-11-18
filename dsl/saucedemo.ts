export type Utilisateur =
  | 'standard_user'
  | 'locked_out_user'
  | 'problem_user'
  | 'performance_glitch_user'
  | 'error_user'
  | 'visual_user';

export type Produit =
  | 'Sauce Labs Backpack'
  | 'Sauce Labs Bike Light'
  | 'Sauce Labs Bolt T-Shirt'
  | 'Sauce Labs Fleece Jacket'
  | 'Sauce Labs Onesie'
  | 'Test.allTheThings() T-Shirt (Red)';

export type Tri = 'nom A-Z' | 'nom Z-A' | 'prix croissant' | 'prix décroissant';

export type Erreur =
  | 'identifiant requis'
  | 'mot de passe requis'
  | 'identifiants invalides'
  | 'compte bloqué'
  | 'connexion requise'
  | 'prénom requis'
  | 'nom requis'
  | 'code postal requis';

export interface Coordonnees {
  prenom?: string;
  nom?: string;
  codePostal?: string;
}

export interface SauceDemo {
  seConnecter(utilisateur: Utilisateur): Promise<void>;
  seConnecterAvec(identifiant: string, motDePasse: string): Promise<void>;
  seDeconnecter(): Promise<void>;
  accederAuCatalogueSansEtreConnecte(): Promise<void>;
  reinitialiserLaBoutique(): Promise<void>;

  trierLeCatalogue(tri: Tri): Promise<void>;
  consulterLaFicheDe(produit: Produit): Promise<void>;
  revenirAuCatalogue(): Promise<void>;

  ajouterAuPanier(produit: Produit): Promise<void>;
  retirerDuPanier(produit: Produit): Promise<void>;
  consulterLePanier(): Promise<void>;
  continuerMesAchats(): Promise<void>;

  passerCommande(): Promise<void>;
  renseignerMesCoordonnees(coordonnees: Coordonnees): Promise<void>;
  confirmerLaCommande(): Promise<void>;
  annulerLaCommande(): Promise<void>;

  voitLeCatalogue(): Promise<void>;
  voitLaPageDeConnexion(): Promise<void>;
  voitLErreur(erreur: Erreur): Promise<void>;
  voitLeRecapitulatifDeLaCommande(): Promise<void>;
  laPastilleDuPanierIndique(nombre: number): Promise<void>;
  leProduitEstMarqueCommeAjoute(produit: Produit): Promise<void>;
  lePanierContientExactement(produits: Produit[]): Promise<void>;
  leCatalogueEstTrie(tri: Tri): Promise<void>;
  leSousTotalEst(montant: number): Promise<void>;
  leTotalEstLeSousTotalPlusLesTaxes(): Promise<void>;
  laCommandeEstConfirmee(): Promise<void>;
}
