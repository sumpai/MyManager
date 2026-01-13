# **MyManager — Backoffice de Gestion**

##  Description Générale

**MyManager** est une application web de type **Backoffice** développée en **JavaScript Vanilla, HTML5 et CSS3**.
Elle permet aux administrateurs de gérer plusieurs entités métier via des interfaces **CRUD complètes** et de visualiser des statistiques en temps réel à travers un **dashboard interactif**.

L’application est **responsive**, moderne et prête pour un déploiement en ligne.

---

##  Fonctionnalités principales

* Authentification (Login / Logout)
* Dashboard avec statistiques et graphiques dynamiques
* Gestion des entités :

  * Produits
  * Clients
  * Commandes
  * Catégories
  * Fournisseurs
* CRUD complet pour chaque entité :

  * Création
  * Lecture (tableaux dynamiques)
  * Mise à jour
  * Suppression avec confirmation
* Pages “Voir détails” pour chaque entité
* Export CSV (listes)
* Export PDF (Produits, Commandes, Clients)
* Recherche, tri et pagination
* Interface moderne (Sidebar, Navbar, Dashboard, Cartes statistiques)

---

##  Dashboard

Le tableau de bord affiche :

* Nombre total de produits
* Nombre de commandes
* Revenus générés
* Répartition des commandes par statut
* Produits par catégorie
  (avec graphiques Chart.js)

---

##  Technologies utilisées

* HTML5
* CSS3
* JavaScript (Vanilla)
* LocalStorage
* Chart.js
* jsPDF
* Tailwind CSS
* Font Awesome

---

##  Structure du projet

```
MyManager/
├─ assets/
│  ├─ css/
│  │  └─ style.css
│  ├─ js/
│  │  └─ auth.js
│  └─ img/
│     └─ logo.png
│
├─ modules/
│  ├─ products/
│  ├─ clients/
│  ├─ orders/
│  ├─ categories/
│  └─ suppliers/
│
├─ dashboard.html
└─ index.html
```

---

##  Accès

**Utilisateur** : `admin`
**Mot de passe** : `admin`

---

##  Démo en ligne

*(À ajouter après déploiement GitHub Pages)*

```
https://sumpai.github.io/MyManager/
```

---

##  Auteur

**Sohayl Belfkih**

---

