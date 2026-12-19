# HFARAA · Graille Bruxelles

Les bonnes adresses de graille de la bande, à Bruxelles et autour. On choisit ce qu'on veut manger (burger, kapsalon, tacos, pizza…), on voit où aller, et tout le monde peut ajouter des adresses et donner sa note.

Pensée à 90 % pour le téléphone.

## Fonctionnalités

- **Filtres en un tap** par type de graille : burger, pizza, kapsalon, tacos, hot-dog, sandwich, snack / pita, grillades, poulet, pâtes, dessert, autre. Les types avec le plus d'adresses sont rangés à gauche. La barre se fait glisser au doigt, à la molette, en cliquer-glisser ou avec les flèches.
- **Recherche** par nom, plat, rue, commune ou testeur.
- **Filtres** par commune et par ambiance (« Classe / avec madame » ou « Avec les drari »), et **tri** par note, prix, nom ou date d'ajout.
- **Main event** : la spécialité du resto est mise en avant sur la carte et remonte en premier quand on filtre ce type.
- **Plusieurs adresses** par resto, chacune avec son code postal.
- **Notes de tout le monde** : chacun donne sa note avec « Noter », et la note générale est la moyenne. Si on note deux fois, la note est remplacée.
- **« Y aller »** ouvre l'itinéraire dans Google Maps, Waze, Plans (iPhone), Citymapper ou Uber, ou copie l'adresse.
- **Mode jour / nuit**, retenu sur chaque appareil.
- **Pop-up d'accueil** à la première visite et **guide d'installation** sur l'écran d'accueil (iPhone et Android).

## Fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | Structure de la page : en-tête, filtres, liste, fenêtres (formulaire, noter, y aller, accueil, installation) |
| `style.css` | Tout le style, avec thème jour/nuit (`light-dark()`) et adaptation mobile (`@media (max-width:700px)`) |
| `app.js` | Toute la logique : affichage, filtres, formulaire, notes, itinéraire, base de données |
| `hot-reload.js` | Remet les champs remplis après une mise à jour de la page (sert seulement dans Claude) |
| `assets/logo.jpg` | Le logo |
| `CLAUDE.md` | Notes techniques pour Claude (ou un autre développeur) qui reprend le code |

## Où sont enregistrées les adresses

- **Dans Claude** (la version partagée de l'appli) : les adresses sont dans la base de données de l'artifact Claude. Tous ceux qui ont accès à la page avec le droit de contribuer voient et modifient la même liste.
- **En dehors de Claude** (ce dépôt ouvert dans un navigateur ou sur GitHub Pages) : l'appli passe en **mode local**. Les adresses sont enregistrées dans le navigateur (`localStorage`), seulement sur cet appareil, et la liste commence vide.

## Lancer en local

Aucune installation, aucun build. Il suffit d'ouvrir `index.html` dans un navigateur, ou de lancer un petit serveur :

```bash
python3 -m http.server 8000
# puis ouvrir http://localhost:8000
```

## Mettre en ligne avec GitHub Pages

Dans le dépôt : **Settings → Pages → Branch : `main` / root → Save**. Le site sera en ligne à l'adresse `https://aiman1080.github.io/MangerHfara/`, en mode local.

## Installer sur le téléphone

- **iPhone** : ouvrir le lien dans Safari, toucher Partager, choisir « Sur l'écran d'accueil », puis « Ajouter ».
- **Android** : ouvrir le lien dans Chrome, toucher le menu ⋮, choisir « Ajouter à l'écran d'accueil » ou « Installer l'application ».
