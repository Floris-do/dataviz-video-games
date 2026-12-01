# Qu'est-ce qui fait vendre un jeu vidéo ?

Site web de datavisualisation qui répond à une question : **qu'est-ce qui fait le succès commercial d'un jeu vidéo ?** En faisant défiler la page, on suit une histoire en 7 parties, illustrée par 13 diagrammes interactifs, à partir des ventes de plus de 16 000 jeux (années 1980 jusqu'à environ 2016).

Projet réalisé dans le cadre d'un projet SAE en BUT MMI.

**Site en ligne : https://floris-do.github.io/dataviz-video-games/**

## Contenu du site

1. Introduction : la question, les données et les chiffres clés
2. L'évolution du marché dans le temps
3. Les genres : lesquels vendent le plus ?
4. Les plateformes : l'effet console
5. Les régions : on ne joue pas partout pareil
6. Les éditeurs : le poids des grands noms
7. Les hits : un marché de superstars
8. Conclusion et limites de l'analyse

## Données

- **Jeu de données** : *Video Game Sales* (`vgsales.csv`), publié sur [Kaggle](https://www.kaggle.com/), 16 598 jeux, 11 colonnes (nom, plateforme, année, genre, éditeur, ventes par région).
- **Origine** : ventes collectées à partir du site VGChartz.
- **Unité** : millions d'unités vendues (pas de chiffre d'affaires).
- **Limites** : certaines années sont manquantes, les dernières années sont incomplètes, et les ventes numériques ne sont pas comptées.

Le fichier est placé tel quel dans `base/vgsales.csv`.

## Technologies

- HTML, CSS et JavaScript (modules ES), sans framework
- [Plotly.js](https://plotly.com/javascript/) 2.35.2 pour les diagrammes
- [D3.js](https://d3js.org/) 7.9.0 pour le chargement et le traitement des données
- Polices Bricolage Grotesque et Source Serif 4 (hébergées dans `fonts/`)

Plotly et D3 sont chargés depuis des CDN : une connexion internet est nécessaire.

## Structure du projet

```
.
├── index.html            Page unique du site
├── css/style.css         Styles
├── fonts/                Polices (woff2)
├── base/vgsales.csv      Données
└── js/
    ├── script.js         Point d'entrée
    ├── bigViewDiag.js    Affichage agrandi des diagrammes
    ├── utils.js          Fonctions utilitaires
    ├── config/           Configuration (chemin des données, etc.)
    ├── data/loadData.js  Chargement et nettoyage du CSV
    └── diagrammes/       Un fichier par diagramme (diag1 à diag13)
```

## Lancer le site en local

Le site charge le CSV avec JavaScript : ouvrir `index.html` par double-clic ne fonctionne pas. Il faut le servir avec un petit serveur local.

```bash
git clone https://github.com/Floris-do/dataviz-video-games.git
cd dataviz-video-games
python -m http.server 8000
```

Puis ouvrir http://localhost:8000 dans un navigateur.

## Licences et crédits

- **Code** : à compléter (par exemple licence MIT, voir le fichier `LICENSE`).
- **Données** : *Video Game Sales*, publié sur Kaggle, collecté à partir de VGChartz. Les conditions d'utilisation sont celles indiquées sur la page du jeu de données.
- **Polices** : Bricolage Grotesque et Source Serif 4, distribuées sous licence SIL Open Font License 1.1 (à vérifier sur leur page).
- **Bibliothèques** : Plotly.js (licence MIT), D3.js (licence ISC).

## Auteurs

- Floris Doreau, [@Floris-do](https://github.com/Floris-do)
- Enzo Morgand, [@enzomorgand1-collab](https://github.com/enzomorgand1-collab)
