# Galère

Simulateur de vie façon BitLife, au ton trash, de la préhistoire au futur.

- Sources : un fichier `.js` par système (moteur, époques, carrières, sport, musique, politique, guerre…).
- `build.sh` assemble `head.html` + tous les scripts (dans l'ordre de dépendance) en une seule page : `dist/galere.html`.
- Ouvre `dist/galere.html` dans un navigateur pour jouer.

## Jouer comme une appli (iPhone / Android)

Le jeu est publié avec GitHub Pages : **https://lucas-pzj.github.io/Gal-rr/**

1. Ouvre ce lien dans **Safari** (sur iPhone, obligatoirement Safari).
2. Bouton **Partager** → **Sur l'écran d'accueil** → **Ajouter**.
3. L'icône Galère apparaît : le jeu s'ouvre en plein écran, sans barre de navigateur, et marche hors connexion.

`build.sh` génère `index.html` (le jeu + manifeste + service worker). Les sauvegardes de l'appli restent sur le téléphone.
