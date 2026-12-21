# CLAUDE.md — notes pour reprendre HFARAA

Contexte : appli web de bonnes adresses de snacks à Bruxelles pour une bande de potes. Elle est d'abord hébergée comme **artifact Claude** (claude.ai), avec une base de données partagée. Le propriétaire est Aïman. Les textes de l'interface sont en français familier bruxellois (« graille », « drari », « madame »), à garder tel quel.

## Règles du projet

- **HTML, CSS et JavaScript simples**, sans framework, sans build et sans dépendance (seulement la police Rubik de Google Fonts). Seule exception : **Leaflet 1.9.4**, chargé depuis unpkg (avec empreinte SRI) uniquement quand on ouvre la carte.
- **Mobile d'abord** : environ 90 % des utilisateurs sont sur téléphone. Toute modification se teste à 390 px de large. Les cibles tactiles font au moins 44 px et les champs 16 px (sinon iOS zoome).
- **Thèmes** : Jour, Nuit (vert), Nuit bleue (fond presque noir), Cyberpunk (`data-tint="cyber"`, jaune `#fcee0a` + cyan `#00f0ff`, fond noir avec halos néon jaune/rouge/cyan et fine grille sur tout l'écran (`body::before/::after` fixes), barre floutée, titre « glitch » ; l'ancien choix `violet` est converti en `cyber`), Miami (GTA 6) : `data-tint="miami"`, rose néon `#ff2e88` + cyan `#2de2e6`, dégradé coucher de soleil (orange → rose → violet) sur tout l'écran avec soleil rétro, palmiers et flamants roses (SVG maison en `data:` dans `body::after`), barre et cartes translucides floutées. Couleurs en variables CSS avec `light-dark()` dans `:root`. `setMode(m)` pose `data-mode="light|dark"` sur `<html>`, plus `data-tint="bleu|cyber|miami"` pour les nuits en couleur (qui changent `--bg`, `--card`, `--acc`, `--on`, `--acc2`, `--accd`…). Choix gardé dans localStorage `hfaraa-mode` (`light|dark|bleu|cyber|miami`). Le bouton `#mode` passe au thème suivant ; la fenêtre du compte a un choix direct (`#thm`). Claude peut aussi poser `data-theme`, qui est respecté.
- **Dégradés** : chaque thème définit `--g1`/`--g2` (`--grad`) ; boutons principaux, note, onglet actif, `#me` et le logo utilisent ce dégradé. Le logo de l'en-tête est un SVG inline (`svg.lg`, dégradé `#lgg` + dessin `var(--on)`) ; `favTheme()` recopie ses couleurs dans le favicon (`#favsvg`).
- **Accent** : vert `--acc: #06c167`, avec le texte `--on` (vert très foncé) par-dessus. Il n'y a pas d'emoji comme icônes, les icônes sont en SVG inline.
- **Icône de l'appli installée selon le thème** : `appIcon()` (appelé par `setMode`) change `#manif` (`manifest.webmanifest` = vert, `manifest-bleu|cyber|miami.webmanifest`, tous avec `"id": "/"`) et `#appleicon` (`assets/icons/<thème>-180.png`). Icônes dans `assets/icons/` (`<t>-180/192/512.png`, `<t>-mask-512.png`, `<t>.svg`), générées depuis le logo avec le dégradé du thème. Le téléphone garde l'icône du moment de l'installation : pour changer, désinstaller puis réinstaller.
- **Logo / icône** : icône « fourchette + HFARAA » (vert `#06c167`, dessin `#06210f`), texte en tracés Rubik 900. `assets/icon.svg` (en-tête) et `favicon.svg` (coins arrondis), `icon-180/192/512.png` (carrés, l’OS arrondit), `icon-maskable-512.png` (contenu réduit pour Android), `favicon-32/48/96.png`. Les liens portent `?v=2` pour forcer la mise à jour.
- **Sécurité** : toute donnée venant de la base passe par `esc()` avant d'entrer dans du HTML.

## Architecture (`app.js`)

Tout est dans une IIFE, avec un état global léger : `rows` (les restos), `cat` (le type filtré), `db`, `editing`, `fsel` (types cochés dans le formulaire) et `fmain` (le main event).

- `CATS` : la liste des types (`id`, `n` pour le libellé, `c` pour la couleur). Pour ajouter ou retirer un type, on modifie ce tableau. Si un type est retiré, il faut aussi le retirer des documents qui l'utilisent.
- Types ajoutés par la bande : collection `cats` (`{n, c, par, ts}`, id `c-<slug>`). `rebuild()` fusionne `CATS` + `custom` dans `ALL`/`CM`, en gardant « Autre » à la fin. Quand on coche « Autre », le champ `#newcat` permet d'en créer un (`addCat()`). La couleur est validée (`#rrggbb`) avant d'aller dans un `style`.
- `COMMUNES` : correspondance code postal → nom de commune.
- `drawCats()` dessine la barre des types : « Tout » + les 7 types les plus utilisés (au moins 2 adresses, sans chiffres ni pastilles), puis « + Plus » qui ouvre `#catdlg` avec tous les types et leur nombre. Elle dessine aussi la liste des communes. `draw()` filtre, trie et dessine les cartes.
- `openForm(r)` ouvre le formulaire et `save(e)` le valide puis l'enregistre avec `db.doc('restos/'+id).set(d)`.
- `openRate(r)` ouvre la note rapide. L'enregistrement passe par `db.tx('restos/<id>/avis', fn)` : **écriture protégée** (lecture avec `X-Firebase-ETag`, écriture avec `if-match`, nouvel essai si quelqu'un a écrit entre-temps), pour ne jamais écraser la note d'un autre avec une copie périmée. Le formulaire « Modifier » relit aussi les notes du serveur juste avant `set()` et garde celles ajoutées entre-temps. Une personne est reconnue par son prénom, sans tenir compte des majuscules.
- Cartes courtes : nom, note, tous les types (main event en premier, avec ★), drapeaux Cash only / Pas sur place / Livraison, un seul avis (le sien sinon le dernier). Si l’utilisateur a déjà noté : seulement le bouton « ✓ Ta note X » (pas de contour ni de pastille). Un appui sur la carte (`data-det`) ouvre la fiche `openDet(r)` (`#det`), qui contient tout le détail et les boutons Modifier / Noter / Y aller.
- `share(r)` (bouton `#dshare` dans la fiche) : partage seulement l'adresse principale (avec code postal et commune si elle n'y est pas) : partage natif du téléphone (`navigator.share`), sinon copie, sinon WhatsApp.
- **Carte Google** (si `googleKey`) : la carte est toujours Google Maps (Maps JavaScript API chargée à la demande : `loadG`, `openG`, `drawG`), marqueurs SVG en dégradé du thème avec la note, `InfoWindow` avec le même `mapPop`, style sombre `G_DARK` en nuit/thèmes. Quota Google : `Map loads per day` = 300 (3D et Grounding = 0), clé autorisée pour Places API (New) + Maps JavaScript API. Plus de choix OpenStreetMap ; Leaflet/OSM (`openL`) ne sert plus que de secours si Google échoue (`gm_authFailure`, quota du jour atteint, réseau).
- **Carte** : bouton `#mapfab` « Carte » à côté de « Filtres » sur téléphone (dans `#qrow`), bouton `#mapbtn` « Voir la carte » dans l'en-tête sur ordinateur → `openMap()` ouvre `#mapdlg` (plein écran sur téléphone), charge Leaflet (`loadLeaflet()`), tuiles OpenStreetMap (`tile.openstreetmap.org`, attribution obligatoire ; en nuit/thèmes la couche est inversée en CSS via `.mapnight` ; CARTO demande une clé depuis 2026), vue de départ sur les adresses de la région bruxelloise, demande la position (`locateMe`, point bleu `.meDot`, centre sur toi) et place un marqueur par adresse avec `geo` (principale + `autres`) parmi les restos affichés (`shown`, donc les filtres s'appliquent). Le marqueur montre la note (gris si pas encore 3 notes). Appui → popup `mapPop(r,p)` : nom, note, commune, prix, distance, ouvert/fermé, types, drapeaux, 2 avis, boutons « Y aller » (`openGo(r,k)` sur la bonne adresse) et « Tous les avis » (`openDet`).
- `openGo(r, k)` ouvre les liens d'itinéraire pour l'adresse `k`, et en tête les applis de livraison du resto (`#godel`).
- Attention : ne jamais mettre `backdrop-filter`, `filter` ou `transform` directement sur `#bar` (ou un parent de `#sels`) : ça casse la position `fixed` de la fenêtre des filtres sur téléphone. Le flou des thèmes Cyberpunk/Miami est sur `#bar::before`.
- Filtres sur téléphone : `#sels` devient une fenêtre qui monte du bas (`openF(true/false)`, fond `#fback`, boutons `#fclear` « Tout effacer » et `#fapply` « Voir les N adresses »). Sur ordinateur, `#sels` reste une barre (`display:contents`).
- Filtre paiement : `pay` ('' | 'carte'), un seul bouton « Carte acceptée » dans `#payf`. `cash: "non"` = carte acceptée, `cash: "oui"` = cash seulement.
- Filtre livraison : `lfs` ('' | 'oui' | 'non'), boutons Oui / Non dans `#livf`. « Oui » = au moins une appli de livraison renseignée.
- Les adaptateurs `firebaseDb` et `localDb` acceptent n'importe quelle collection (`restos`, `users`, `photos`…) et ont `doc().get()`.
- Choix de la base au démarrage : d'abord `window.claude.use('db')` (dans l'artifact Claude), sinon `firebaseDb(url)` si `config.js` donne `firebaseUrl`, sinon `localDb()`.
- `firebaseDb(url)` passe par l'API REST de Firebase Realtime Database, sans SDK : `GET`, `PUT` (set), `PATCH` (update) et `DELETE` sur `/restos/<id>.json`. Le direct passe par `EventSource` sur `/restos.json`, avec un rechargement toutes les 20 s si le flux tombe. Les trois bases exposent la même petite interface : `collection().onSnapshot`, `doc().set/update/delete`.
- Firebase supprime les tableaux vides (`autres: []` disparaît), d'où les `Array.isArray(...)` dans le code.
- `localDb()` est la base de remplacement en `localStorage`, utilisée hors de Claude quand il n'y a pas de Firebase.

## Mode Monde (adresses hors Bruxelles)

- Bouton planète `#world` dans l'en-tête (texte « Monde » / « Bruxelles » sur ordinateur, icône seule sur téléphone) → `setWorld(on)`. Choix gardé dans localStorage `hfaraa-zone` (`bx|monde`). Bandeau `#wbanner` avec « Retour Bruxelles » (`#wback`).
- Collection séparée `monde/<id>` (id `w…`) : `{nom, adresse, ville, pays (ISO2 majuscules), cats, main, prix, cash, place, menu, tel (avec +indicatif, `wTel`), horaires, geo, par, ts}`. **Pas de notes ni d'avis** (la règle Firebase refuse `avis`).
- État : `bxRows` (restos), `wRows` (monde), `rows` pointe vers la liste active ; `body.world` masque tout ce qui a la classe `.bxonly` (ambiance, code postal, autres adresses, livraison, « Qui a testé ? », reco, avis) et montre `.wonly` (Pays `#f_pays` + Ville `#f_ville`). « Mes notes », « À découvrir », filtre livraison et tri « Mieux notés » sont cachés (tri par défaut « Derniers ajoutés »).
- Filtre en deux temps : le menu `#com` devient « Pays » (avec le nombre d'adresses), puis `#wcity` « Ville » (grisé tant qu'aucun pays n'est choisi, `drawCities()`, villes regroupées sans tenir compte des majuscules ni accents via `vKey`). Dans le formulaire, `#f_ville` propose les villes déjà connues du pays choisi (`datalist #f_villes`, `fillVilles()`), et `saveW()` reprend leur orthographe.
- Le menu `#com` devient « Tous les pays » (`cName()` = nom du pays en français via `Intl.DisplayNames`). Cartes : nom, ville · pays · prix, types, drapeaux, ouvert/fermé, « Y aller » + « Voir la fiche ». Fiche sans note ni avis ni bouton Noter. `saveW()` enregistre (géocodage mondial `geocodeW`). La recherche d'adresse (Google / Nominatim) n'est plus limitée à la Belgique et remplit pays + ville. La carte montre les adresses du monde et cadre sur toutes.

## Données : collection `restos`, un document par resto

```js
{
  nom: "Chez Beri",                  // obligatoire
  adresse: "Rue Haute 189, 1000 Bruxelles", // obligatoire
  cp: "1000",                        // obligatoire, 4 chiffres
  autres: [{ adresse, cp }],         // adresses en plus (cp obligatoire)
  amb: "classe" | "drari" | "deux",  // obligatoire ; « classe » s'affiche « Classe / avec madame »
  cats: ["burger", "tacos"],         // obligatoire, au moins 1 id de CATS
  main: "burger",                    // main event (facultatif, doit être dans cats)
  avis: [{ nom: "Jalil", note: 9, txt: "…" }], // notes individuelles + avis écrit facultatif (txt, 300 car.) ; la note générale est la moyenne (avgOf), seulement à partir de 3 notes (`MIN_NOTES`) ; avant, la carte affiche « 2/3 avis » et le resto passe après les notés dans « Mieux notés »
  liv: { ubereats: "https://…" | true, deliveroo: …, takeaway: … }, // dispo en livraison ; une URL https = lien direct, true = lien de recherche (livUrl)
  prix: "15-20", cash: "oui"|"non"|"?", place: "oui"|"non"|"?", // place = manger sur place ; « non » s'affiche en rouge comme Cash only reco: "oui"|"bof"|"non",
  menu: "…", commentaire: "…",
  horaires: ["11:00-23:00", "", …],  // 7 textes, lundi → dimanche ; "" = fermé ; plusieurs plages "12:00-14:30,18:00-22:00" ; fermeture après minuit OK ("16:00-03:30")
  tel: "0489123456",                // facultatif, chiffres seulement (telClean) ; affiché « 0489 12 34 56 » et appelable dans la fiche (telFmt/telHref)
  geo: { lat: 50.85, lng: 4.35 },    // position de l'adresse principale (chaque élément de autres peut aussi avoir geo)
  ts: 1797693345912                  // date d'ajout (tri « Derniers ajoutés »)
}
```

Ancien format encore lu : `par` (texte) et `note` (nombre) à la place de `avis`. `avisOf(r)` les convertit à l'affichage, et le prochain enregistrement par le formulaire les remplace par `avis`.

## Horaires, distance et droits

- `hOf(r)` lit `horaires` (sinon null = inconnu), `openNow(r)` dit ouvert / fermé / inconnu (gère les plages qui passent minuit). Pastille « Ouvert » / « Fermé » sur la carte, liste des horaires en bas de la fiche (sous les avis), avec en haut un bouton « Horaires · Ouvert/Fermé » (`data-hgo`) qui y fait descendre, filtre `openf` (bouton dans `#openf`). La page se redessine chaque minute.
- Tri « Plus proche de moi » (`sort=near`) : demande la position du téléphone (`here`), `distOf(r)` = distance à l'adresse la plus proche (principale ou `autres`), affichée sur la carte.
- Ajout d'une adresse : après 3 lettres dans le nom (`#f_nom`, pas en modification), le bouton `#acgo` « Chercher » (ou Entrée) lance `acSearch()`, **une seule** requête à **Nominatim** (OpenStreetMap, gratuit, sans clé ; limité à la région bruxelloise et aux snacks/restos/boulangeries ; `extratags` donne `opening_hours` et `phone`). Pas de recherche à chaque lettre : c'est interdit par les règles de Nominatim. `acPick()` remplit nom, adresse, code postal, position, horaires (`osmHours()` lit le format OSM, ex. `Mo-Fr 11:00-22:00; Su off`) et téléphone, sans jamais écraser un champ déjà rempli. Si `config.js` donne `googleKey`, la recherche essaie d'abord **Google Places API (New)** (`gSearch`, Text Search avec adresse, position, téléphone et `regularOpeningHours` → `gHours`), au plus **25 fois par jour pour toute la bande** : `gTicket()` incrémente `quota/<AAAA-MM-JJ>` dans Firebase, et les règles n'acceptent que +1 jusqu'à 25 (pas d'effacement). Côté Google (projet Cloud séparé `hfaraa-places`, pour que Firebase reste sur le forfait gratuit Spark) : clé limitée à `https://mangerhfara.vercel.app/*` et à Places API (New) seule, quota `SearchTextRequest per day` = 25, tous les autres quotas par jour de Places API (New) = 0, budget avec alertes email à 0,50 / 0,90 / 1 €. Au-delà, ou si Google échoue, on passe à Nominatim. Photon (photon.komoot.io) et Overpass ont été abandonnés : en décembre 2026, ils étaient en panne ou injoignables depuis le site.
- `save()` calcule `geo` avec Nominatim (OpenStreetMap) quand l'adresse est nouvelle ou a changé ; si ça échoue, pas de `geo`.
- Les horaires et numéros de téléphone de départ viennent de Google Maps (Nub : Uber Eats, pas trouvé sur Google), les positions d'Uber Eats / Takeaway et de Nominatim.
- Tout le monde peut modifier une fiche, mais seul le compte Aiman (`isAdmin()`) peut changer ou retirer les notes des autres dans « Qui a testé ? ». Pour les autres, ces lignes sont verrouillées (`trow(nm, nt, lock)`), et `save()` remet les notes des autres telles qu'elles étaient. Ce n'est pas une vraie sécurité : n'importe qui peut prendre le blaze Aiman.

- Mode anonyme : réglage du compte (case `#a_anon` dans `#acct`) → `anon: true` dans `users/<slug>`. Toutes les notes et tous les avis de cette personne sont alors anonymes (`isAnon(a)` = `users[].anon` ou ancien `a.anon`). `dispName(a)` affiche « Anonyme » pour tout le monde, « Toi (anonyme) » pour l'auteur, et « Anonyme (Prénom) » pour le compte Aiman. Le vrai prénom reste dans la base (pour reconnaître l'auteur) et n'apparaît pas dans la recherche. Les enregistrements du formulaire gardent `anon` (`keepAv`).

## Photos des avis

- Dans « Noter » (`#rate`), bouton « Ajouter une photo » (`#r_ph`, 3 max). `shrink()` réduit chaque photo sur le téléphone (JPEG, 1280 px max, < 380 Ko visé). À l'enregistrement, `phSave()` écrit chaque photo dans `photos/<pid>` (`{r, par, d: "data:image/jpeg;base64,…", ts}`) et l'avis garde `ph: [pid, …]` (`phOf(a)`, conservé par `keepAv` et le formulaire). Les photos retirées sont supprimées.
- Les photos ne sont pas dans `restos` (le flux reste léger) : elles sont chargées à la demande (`photoGet`, `doc().get()` dans les adaptateurs, cache `phCache`).
- « Voir la photo » (`.phbtn` dans la fiche, lien `.phmini` sur la carte du resto et dans la popup de la carte, attribut `data-ph`/`data-pn`) ouvre la visionneuse plein écran `#phdlg` (`openPh`, flèches si plusieurs).
- Règle Firebase `photos/*` : écriture libre, `d` doit commencer par `data:image/jpeg;base64,` et faire moins de 600 000 caractères.

## Réponses et notifications

- Collection `reps/<id>` : `{ r: idResto, to: auteurDeLAvis, par: auteurDeLaReponse, txt (≤300), ts }`. `thread(r, to)` donne le fil d'un avis. Un auteur peut supprimer sa réponse (`data-rdel`).
- `myNotifs()` = réponses à mes avis + réponses arrivées après la mienne dans un fil où j'ai répondu. Non lues = `ts > localStorage hfaraa-notif-vu`. Cloche `#bell` + fenêtre `#notifs`.
- Notifs système : `Notification.requestPermission()` puis `registration.showNotification` (service worker `sw.js`, sans cache) quand une nouvelle réponse arrive par le flux en direct. Pas de vraie push quand l'appli est fermée (il faudrait FCM + un serveur). `?r=<id>&m=<idRéponse>` ouvre la fiche d'un resto. Un appui sur une notif (cloche ou notif du téléphone, via `sw.js`) appelle `goRep(idResto, idRéponse)` : la fiche s'ouvre, descend jusqu'à la réponse (`#rep-<id>`) et la fait clignoter en vert (`.rep.hi`).

## Comptes (prénom seulement)

- Il n'y a pas de mot de passe. Le « compte » est le blaze stocké dans `localStorage` (`hfaraa-nom`), enregistré aussi dans la collection `users/<slug>` (`{nom, depuis, vu}`) pour proposer les prénoms existants.
- Plus de liste des blazes à l'écran (on ne peut plus devenir quelqu'un d'autre en un appui). À la connexion, `checkName()` : si le blaze existe déjà (sans tenir compte des majuscules) → fenêtre `#who` « Un compte « X » existe déjà. C'est bien toi ? » (Oui / Changer de nom) ; si un blaze proche existe (`nearName`, 1 ou 2 lettres de différence, accents ignorés) → « Tu es « X » ? » (Oui / Non, je suis nouveau).
- Majuscules : « Aiman », « aiman » et « AIMAN » sont le même compte partout. `canon(n)` donne l'orthographe officielle (celle de `users`, sinon celle déjà vue dans les avis) ; elle est utilisée à la connexion, quand on note, dans le formulaire (les doublons comme « Aiman » + « aiman » sont fusionnés) et au démarrage (un vieux « aiman » enregistré sur le téléphone devient « Aiman »).
- `login(n)` réutilise l'orthographe d'un prénom déjà connu (`same()` ne tient pas compte des majuscules). `isMine(r)` dit si l'utilisateur a noté le resto. Le filtre « À découvrir » (`disc`, bouton `#discbtn`) montre les restos pas encore notés par l'utilisateur ; il s'exclut avec « Mes notes ». Le filtre « Mes notes » est un booléen `mine`, séparé des types (bouton `#minebtn` à droite du compteur), et il se combine avec un type.
- Sans compte, impossible de noter, donner un avis, répondre ou ajouter/modifier une adresse : `needAccount(raison, ensuite)` ouvre `#hello` avec la raison (`#h_why`), puis relance l'action (`afterLogin`) une fois le blaze choisi.
- La fenêtre `#hello` est l'écran d'inscription, montré tant qu'il n'y a pas de blaze. `#acct` est la fenêtre du compte, ouverte par le bouton `#me` de l'en-tête.
- Limite assumée : n'importe qui peut prendre le blaze de quelqu'un d'autre. C'est une appli entre potes.

## Firebase (version GitHub Pages)

- Les règles sont dans `database.rules.json` : lecture et écriture libres sur `restos/*`, `users/*`, `cats/*`, `reps/*`, `monde/*` (nom, adresse, pays ISO2, cats, sans avis), `quota/*` (compteur Google, +1 seulement, max 25) et `photos/*` (JPEG base64 < 600 000 caractères) seulement, avec une validation minimale. Il n'y a pas d'authentification.
- Ne jamais mettre de données (prénoms, avis) dans le dépôt : elles vont dans Firebase.

## Base de données dans Claude

- On l'obtient avec `const db = await window.claude.use('db')`. Elle vaut `null` si elle est indisponible.
- On s'abonne une seule fois : `db.collection('restos').onSnapshot(...)`.
- Droits : pour écrire, il faut au minimum le niveau « contribuer » (`interact`). Un simple lecteur ne peut jamais écrire, et ce n'est pas réglable.
- Ne jamais enregistrer de données de départ au chargement.

## Fonctions propres à l'artifact Claude

Hors de Claude, elles ne font rien et la page marche quand même :

- `window.claude.hot` (dans `hot-reload.js`) remet les champs remplis après une mise à jour.
- L'événement `claude:export` fournit l'export en tableau.
- `LINK` dans `app.js` est le lien de partage de l'artifact, copié par le bouton « Copier le lien » du guide d'installation.

## Mise à jour automatique

- `version.txt` contient un numéro (AAAAMMJJhhmm), recopié dans `const BUILD` (app.js) et dans `app.js?v=` / `style.css?v=` (index.html). L'appli relit `version.txt` toutes les 3 minutes et au retour au premier plan ; si le numéro a changé, elle se recharge dès qu'aucune fenêtre n'est ouverte.
- **Avant chaque commit qui touche app.js, style.css ou index.html : lancer `./bump.sh`.**

## Tester

Ouvrir `index.html` avec un serveur local (`python3 -m http.server`), à 390 × 844 en mode jour puis nuit. Vérifier que la page n'a pas de défilement horizontal, puis tester le formulaire (champs obligatoires), Noter, Y aller (plusieurs adresses) et les filtres.
