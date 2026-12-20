# HFARAA · Graille Bruxelles

Les bonnes adresses de graille de la bande, à Bruxelles et autour. On choisit ce qu'on veut manger (burger, kapsalon, tacos, pizza…), on voit où aller, et tout le monde peut ajouter des adresses et donner sa note.

Pensée à 90 % pour le téléphone.

## Fonctionnalités

- **Filtres en un tap** par type de graille : burger, pizza, kapsalon, tacos, hot-dog, sandwich, snack / pita, grillades, poulet, pâtes, dessert, autre. En cochant « Autre », on peut **créer son propre type** (tajine, sushi…), qui devient dispo pour toute la bande. Les types avec le plus d'adresses sont rangés à gauche. La barre se fait glisser au doigt, à la molette, en cliquer-glisser ou avec les flèches.
- **Recherche** par nom, plat, rue, commune ou testeur.
- **Filtres** par commune et par ambiance (« Classe / avec madame » ou « Avec les drari »), et **tri** par note, prix, nom ou date d'ajout.
- **Main event** : la spécialité du resto est mise en avant sur la carte. À note égale, elle passe devant quand on filtre ce type.
- **Plusieurs adresses** par resto, chacune avec son code postal.
- **Comptes sans mot de passe** : à la première visite, on donne juste son blaze (prénom). Les notes sont liées à ce nom, et sur un autre téléphone il suffit de remettre le même blaze pour les retrouver. Le rond en haut à droite ouvre le compte (voir mes notes, changer de compte), et le filtre « Mes notes » montre ce qu'on a noté, et « À découvrir » ce qu'on n'a pas encore noté.
- **Notes de tout le monde** : chacun donne sa note avec « Noter », et la note générale est la moyenne. On peut ajouter un avis écrit avec sa note. La carte reste courte (nom, note, main event, commune et prix, un seul avis). Un appui sur la carte ouvre la fiche détaillée : toutes les adresses, tous les avis, livraison, cash, sur place, et le bouton Modifier. Si on note deux fois, la note et l'avis sont remplacés.
- **Livraison** : chaque resto peut indiquer s'il est dispo sur Uber Eats, Deliveroo ou Takeaway. Les badges sur la carte ouvrent la page du resto sur l'appli, et le filtre « Livraison » accepte plusieurs applis à la fois (ex. Uber Eats + Takeaway). « Y aller » propose aussi de commander sur ces applis.
- **Paiement** : « Paiement par carte ? » dans le formulaire, et un filtre « Carte acceptée / Cash seulement ».
- **Sur place ou à emporter** (facultatif) : « Pas sur place » s'affiche en rouge sur la carte, comme « Cash only ».
- **Réponses aux avis** : dans la fiche d'un resto, on peut répondre à un avis. La cloche en haut montre les réponses à tes avis (et dans les discussions où tu as répondu), avec une pastille rouge. « Activer les notifs » envoie une alerte du téléphone quand HFARAA est ouvert ou en arrière-plan (pas quand l'appli est complètement fermée : il faudrait un serveur pour ça).
- **« Y aller »** ouvre l'itinéraire dans Google Maps, Waze, Plans (iPhone), Citymapper ou Uber, ou copie l'adresse.
- **Mode jour / nuit**, retenu sur chaque appareil.
- **Pop-up d'accueil** à la première visite et **guide d'installation** sur l'écran d'accueil (iPhone et Android).

## Fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | Structure de la page : en-tête, filtres, liste, fenêtres (formulaire, noter, y aller, accueil, installation) |
| `style.css` | Tout le style, avec thème jour/nuit (`light-dark()`) et adaptation mobile (`@media (max-width:700px)`) |
| `app.js` | Toute la logique : affichage, filtres, formulaire, notes, itinéraire, base de données |
| `config.js` | Adresse de la base Firebase (`firebaseUrl`) |
| `database.rules.json` | Règles de sécurité à coller dans Firebase |
| `hot-reload.js` | Remet les champs remplis après une mise à jour de la page (sert seulement dans Claude) |
| `assets/icon.svg` | Le logo (fourchette + HFARAA), aussi en PNG pour l’icône de l’appli (`icon-*.png`, `favicon-*.png`) |
| `CLAUDE.md` | Notes techniques pour Claude (ou un autre développeur) qui reprend le code |

## Où sont enregistrées les adresses

- **Sur GitHub Pages (le lien à partager)** : dans une base **Firebase Realtime Database** partagée. Tout le monde peut ajouter, modifier et noter, sans compte, et les changements des autres arrivent en direct. L'adresse de la base se met dans `config.js`.
- **Dans Claude** (l'artifact d'origine) : dans la base de données de l'artifact.
- **Sans configuration** (`firebaseUrl` vide) : mode local, avec les adresses enregistrées seulement dans le navigateur de l'appareil.

## Mettre en place Firebase (une seule fois, environ 2 minutes)

1. Va sur https://console.firebase.google.com, connecte-toi avec un compte Google, puis **Créer un projet** (nom : `hfaraa`). Google Analytics n'est pas nécessaire.
2. Dans le menu **Créer → Realtime Database**, clique sur **Créer une base de données**, choisis l'emplacement **Belgique (europe-west1)**, puis **Commencer en mode verrouillé**.
3. Dans l'onglet **Règles**, colle le contenu de `database.rules.json`, puis **Publier**.
4. Dans l'onglet **Données**, copie l'adresse affichée en haut (`https://….firebasedatabase.app`) et colle-la dans `config.js` → `firebaseUrl`.
5. Pour reprendre des adresses existantes : onglet **Données**, menu **⋮**, puis **Importer un fichier JSON**.

Les règles laissent tout le monde lire et écrire dans `restos`, `users` et `cats`, mais rien d'autre, et imposent le nom, l'adresse, le code postal et les types. Il n'y a pas de comptes, donc n'importe qui avec le lien peut modifier : partage-le seulement avec la bande.

## Lancer en local

Aucune installation, aucun build. Il suffit d'ouvrir `index.html` dans un navigateur, ou de lancer un petit serveur :

```bash
python3 -m http.server 8000
# puis ouvrir http://localhost:8000
```

## Mettre en ligne avec GitHub Pages

Dans le dépôt : **Settings → Pages → Branch : `main` / root → Save**. Le site sera en ligne à l'adresse `https://aiman1080.github.io/MangerHfara/`. GitHub Pages est gratuit pour un dépôt **public**. Pour un dépôt privé, il faut GitHub Pro.

## Installer sur le téléphone

- **iPhone** : ouvrir le lien dans Safari, toucher Partager, choisir « Sur l'écran d'accueil », puis « Ajouter ».
- **Android** : ouvrir le lien dans Chrome, toucher le menu ⋮, choisir « Ajouter à l'écran d'accueil » ou « Installer l'application ».
