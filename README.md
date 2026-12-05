# CLOCA Basket Achères — Site vitrine (maquette prête à l'emploi)

Site statique (HTML/CSS/JS, sans dépendance ni build) basé sur la maquette
moderne conçue pour remplacer/inspirer la refonte du site actuel du club
(hébergé sur AssoConnect).

## Contenu du projet

```
.
├── index.html          Page d'accueil
├── matchs.html          Planning des matchs, filtrable par catégorie
├── css/style.css        Toute la feuille de style (couleurs en variables CSS)
├── js/main.js            Menu mobile (hamburger)
├── js/matchs.js          Données du planning + filtre interactif par catégorie
└── assets/               Dossier pour vos photos/logos (voir README_ASSETS.md)
```

## Utiliser le site tout de suite

Aucune installation nécessaire. Double-cliquez sur `index.html` pour l'ouvrir
dans votre navigateur, ou lancez un petit serveur local (recommandé pour que
les polices et les chemins relatifs se chargent normalement) :

```bash
cd cloca-basket-acheres-site
python3 -m http.server 8000
# puis ouvrez http://localhost:8000
```

## Personnaliser

- **Couleurs** : tout est centralisé en haut de `css/style.css`, dans le bloc
  `:root { --navy: ...; --accent: ...; }`. Changez ces deux valeurs pour
  retondre l'ensemble du site.
- **Textes et contenu** : directement dans `index.html` / `matchs.html`
  (contenu actuel = exemples réalistes à remplacer par vos vrais textes).
- **Planning des matchs** : modifiez le tableau `MATCHES` en haut de
  `js/matchs.js` (catégorie, jour, heure, adversaire, domicile/extérieur,
  gymnase). L'affichage et le filtre se mettent à jour automatiquement.
- **Photos/logos** : voir `assets/README_ASSETS.md`.

## Choix délibérés issus de l'audit du site actuel

- **Pas de noms/numéros de licence d'arbitres ou marqueurs** affichés
  publiquement dans le planning (contrairement au site actuel) — une phrase
  dans l'en-tête de la page Matchs explique que les convocations partent par
  email aux équipes concernées.
- **Plannings en cartes, pas en tableau Excel brut** : lisible sur mobile,
  pas de scroll horizontal.
- **Titre et meta description** avec le nom du club et la ville (Achères)
  pour un meilleur référencement, contrairement au titre générique actuel
  ("Accueil | BASKETBALL").
- **Menu mobile fonctionnel** (bouton hamburger) en dessous de 768px.

## Déployer en ligne

Ce site peut être hébergé gratuitement en quelques minutes sur :
- **GitHub Pages** (glisser le dossier dans un repo, activer Pages)
- **Netlify** ou **Vercel** (glisser-déposer le dossier sur leur interface)

## Limite importante

Le site actuel du club est géré sur **AssoConnect**, une plateforme SaaS
fermée : on ne peut pas y injecter du HTML/CSS personnalisé comme celui-ci à
la place des pages existantes. Ce projet est donc :
1. soit un site indépendant à héberger ailleurs (ex. en page "vitrine" avec
   un lien vers l'espace AssoConnect pour les inscriptions/licences), soit
2. une référence visuelle/fonctionnelle précise à donner à qui gère le
   compte AssoConnect pour retravailler la page "Accueil" existante dans
   leur éditeur.
