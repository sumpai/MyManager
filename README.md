# MyManager — Backoffice de Gestion

## 1. Description Générale
MyManager est une application Backoffice développée en **JavaScript Vanilla, HTML5 et CSS3**, permettant de gérer différentes entités avec des fonctionnalités **CRUD (Créer, Lire, Mettre à jour, Supprimer)** et d’afficher des statistiques via un dashboard.

L’application est responsive et adaptée aux mobiles et tablettes.

---

## 2. Objectifs Réalisés
- Implémentation de l’entité **Produits** avec :  
  - Création de produits via un formulaire  
  - Lecture et affichage dans un tableau dynamique  
  - Modification (Update) d’un produit  
  - Suppression avec confirmation (Delete)  
  - Recherche par nom (Filtre)  
  - Tri par nom ou prix  
  - Pagination (3 produits par page)  
  - Export CSV  
  - Page “Voir Détails” avec export PDF
- Gestion du **login/logout** avec protection des pages
- Interface **responsive** avec Navbar et Sidebar
- Utilisation de **localStorage** pour la session utilisateur

---

## 3. Structure du Projet

MyManager/
├─ assets/
│ ├─ css/
│ │ └─ style.css
│ └─ js/
│ └─ auth.js
├─ modules/
│ └─ products/
│ ├─ products.html
│ ├─ products.js
│ ├─ product_detail.html
│ └─ product_detail.js
├─ dashboard.html
└─ index.html

---

## 4. Instructions d’Installation
1. Cloner le repository :
```bash
git clone https://github.com/sumpai/MyManager.git
```
2.Ouvrir index.html dans un navigateur.

3.Login avec :
#Utilisateur : admin
#Mot de passe : admin
4.Naviguer vers Produits pour tester le CRUD complet.

5. Fonctionnalités Développées
*Login / Logout
*CRUD complet sur l’entité Produits, Clients
*Recherche, tri et pagination
*Export CSV et PDF des détails d’un produit
*Interface responsive avec Navbar et Sidebar

6. Prochaines Étapes
*Ajouter d’autres entités : Commandes, Catégories, Fournisseurs
*Implémenter le Dashboard avec statistiques et graphiques (Chart.js)
*Ajouter des fonctionnalités avancées : permissions, filtres dynamiques, etc.

7. Auteur
**Sohayl Belfkih