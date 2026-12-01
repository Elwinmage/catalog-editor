<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../../custom_components/catalog_editor/brand/dark_logo.png">
    <img src="../../custom_components/catalog_editor/brand/logo.png" alt="Catalog editor" width="420">
  </picture>
</p>

# Catalog editor
> <a href="https://elwinmage.github.io/elwintech/"><img src="https://raw.githubusercontent.com/Elwinmage/elwintech/main/assets/icones/ha-house-view-component.webp" height="24" align="absmiddle" alt="ElwinTech" /></a> Fait partie d'[**ElwinTech**](https://elwinmage.github.io/elwintech/) — toute la maison dans Home Assistant, avec sa vue 3D animée : bâtiment, eau, aquarium, entretien et infrastructure.

[![GH-release](https://img.shields.io/github/v/release/Elwinmage/catalog-editor.svg?style=flat-square)](https://github.com/Elwinmage/catalog-editor/releases)
[![GH-last-commit](https://img.shields.io/github/last-commit/Elwinmage/catalog-editor.svg?style=flat-square)](https://github.com/Elwinmage/catalog-editor/commits/main)
[![CI](https://img.shields.io/github/actions/workflow/status/Elwinmage/catalog-editor/ci.yml?branch=main&style=flat-square&label=CI)](https://github.com/Elwinmage/catalog-editor/actions/workflows/ci.yml)
[![Marketplace Badge](https://img.shields.io/badge/Marketplace-Custom-41BDF5.svg?style=flat-square)](https://github.com/Elwinmage/catalog-editor)

**Langues disponibles :**
[<img src="https://flagcdn.com/48x36/fr.png" width="24" height="18" alt="Français" />](README.fr.md)
[<img src="https://flagcdn.com/48x36/gb.png" width="24" height="18" alt="English" />](../../README.md)
[<img src="https://flagcdn.com/48x36/es.png" width="24" height="18" alt="Español" />](README.es.md)
[<img src="https://flagcdn.com/48x36/de.png" width="24" height="18" alt="Deutsch" />](README.de.md)
[<img src="https://flagcdn.com/48x36/pl.png" width="24" height="18" alt="Polski" />](README.pl.md)
[<img src="https://flagcdn.com/48x36/pt.png" width="24" height="18" alt="Português" />](README.pt.md)
[<img src="https://flagcdn.com/48x36/it.png" width="24" height="18" alt="Italiano" />](README.it.md)
[<img src="https://flagcdn.com/48x36/nl.png" width="24" height="18" alt="Nederlands" />](README.nl.md)

Une intégration Home Assistant pour ajouter et modifier, depuis l'interface, les entrées du
[catalogue ReefTech](https://github.com/Elwinmage/reeftech-catalog) (équipements,
suppléments, paramètres, tests d'eau), du
[catalogue de la maison](https://github.com/Elwinmage/house-catalog) (arbres et objets
de la vue de la maison) et les espèces du
[catalogue reeftank](https://github.com/Elwinmage/reeftank-catalog) (poissons,
coraux, plantes, invertébrés), envoi des images compris
(les images d'une espèce sont un atlas construit par les outils de son catalogue :
l'éditeur modifie sa description).

Une entrée que vous enregistrez est écrite dans la **couche utilisateur partagée par toutes les
intégrations qui lisent le catalogue** (`<config>/reeftech_catalog/user/<section>/`) : elle est
utilisable aussitôt, sans attendre une version. La proposer au catalogue
lui-même (une pull request) vient en plus.

<p align="center">
  <img src="../guide/img/fr/02-home.png" alt="La carte de l'éditeur de catalogues : la liste des entrées d'un catalogue" width="640">
</p>

## Guide d'utilisation

Un guide pas à pas avec des captures d'écran (installer, télécharger un catalogue, trouver et modifier une entrée, les trois niveaux de rendu d'un poisson, photo et animation, proposer au catalogue, suivre vos pull requests) :

[<img src="https://flagicons.lipis.dev/flags/4x3/gb.svg" width="5%" alt="English" title="English"/>](../guide/guide.en.md) [<img src="https://flagicons.lipis.dev/flags/4x3/fr.svg" width="5%" alt="Français" title="Français"/>](../guide/guide.fr.md) [<img src="https://flagicons.lipis.dev/flags/4x3/de.svg" width="5%" alt="Deutsch" title="Deutsch"/>](../guide/guide.de.md) [<img src="https://flagicons.lipis.dev/flags/4x3/es.svg" width="5%" alt="Español" title="Español"/>](../guide/guide.es.md) [<img src="https://flagicons.lipis.dev/flags/4x3/it.svg" width="5%" alt="Italiano" title="Italiano"/>](../guide/guide.it.md) [<img src="https://flagicons.lipis.dev/flags/4x3/nl.svg" width="5%" alt="Nederlands" title="Nederlands"/>](../guide/guide.nl.md) [<img src="https://flagicons.lipis.dev/flags/4x3/pl.svg" width="5%" alt="Polski" title="Polski"/>](../guide/guide.pl.md) [<img src="https://flagicons.lipis.dev/flags/4x3/pt.svg" width="5%" alt="Português" title="Português"/>](../guide/guide.pt.md)

## Installation

1. Installez l'intégration (dépôt personnalisé HACS, ou copie de
   `custom_components/catalog_editor`) et ajoutez-la dans *Paramètres →
   Appareils et services*.
2. Elle demande l'**identifiant client d'une application OAuth GitHub** (voir plus bas). Il est public
   (aucun secret n'est nécessaire avec le device flow). Elle demande aussi à quels **catalogues
   s'abonner** (équipements, suppléments, paramètres, tests d'eau, arbres, objets ;
   tous par défaut) ;
   changez-les plus tard dans le menu *Configurer* de l'intégration, qui la recharge.
   Un catalogue auquel vous n'êtes pas abonné n'est ni téléchargé ni modifiable.
3. Ajoutez la carte à un tableau de bord : `type: custom:catalog-editor-card`.
   L'intégration la sert et la charge d'elle-même, rien à ajouter aux
   ressources, et il n'y a aucune étape de construction.

L'éditeur fonctionne **tout seul** : il télécharge les catalogues qu'il modifie (équipements,
suppléments, paramètres) dans le **pack partagé**
(`<config>/reeftech_catalog/pack/<section>/`) la première fois que vous ouvrez la carte
(bouton *Télécharger*), et le bouton *Rechercher des mises à jour* récupère une version plus récente.
Quand une intégration qui lit le même catalogue est installée (`maintenance_hub`,
`reef_maintenance`, `redsea`, `reeftank`), elles partagent ce pack : un seul téléchargement pour
tout le monde, et une mise à jour est vue par toutes.

### L'application OAuth GitHub

Nécessaire seulement pour proposer des entrées au catalogue (la modification en local fonctionne sans).
Créez l'application en une minute :

1. Ouvrez <https://github.com/settings/applications/new> (connectez-vous à GitHub).
2. *Application name* : ce que vous voulez (par exemple `Catalog editor`). *Homepage URL* et
   *Authorization callback URL* : n'importe quelle adresse, par exemple
   `https://github.com/Elwinmage/catalog-editor` ; elles ne sont pas utilisées.
3. Cochez **Enable Device Flow**, puis **Register application**.
4. Copiez le **Client ID** de la page suivante (aucun secret nécessaire) dans
   l'intégration (à l'installation, ou plus tard en la supprimant puis en l'ajoutant de nouveau).

Ensuite, *Se connecter à GitHub* dans la carte : vous recevez un code à saisir sur une page GitHub.
L'éditeur ne demande que la portée `public_repo` : il fait un fork du catalogue, pousse une
branche du fork et ouvre la pull request. Le jeton reste dans le stockage de Home Assistant
(`.storage/catalog_editor`).

## Fonctionnement

- Le **formulaire** de chaque type d'entrée est généré à partir des JSON Schemas
  publiés avec les versions du catalogue (`schema.zip`), donc un nouveau champ du
  catalogue apparaît ici sans nouvelle version de l'éditeur ni de la carte.
- Un brouillon est vérifié avec les **mêmes règles que la CI du catalogue** : ce que l'éditeur
  accepte est ce que la CI accepte. Chaque dépôt de catalogue possède ses règles et
  les copie ici avec son `sync_client.py` (`catalog_rules.py` depuis
  reeftech-catalog, `house_catalog_rules.py` depuis house-catalog,
  `reeftank_catalog_rules.py` depuis reeftank-catalog) ; `rules.py` choisit celles
  d'un type d'entrée.
- Le client de catalogue ne connaît que les sections de reeftech-catalog. Un autre
  catalogue se décrit lui-même (dépôt, sections, arborescence) dans un module qu'il copie
  ici (`house_catalog_sections.py`, `reeftank_catalog_sections.py`), que
  `catalogs.py` déclare au client : une nouvelle section de ce catalogue ne demande
  normalement que ses traductions ici.
- reeftank-catalog publie **une seule version pour toutes ses espèces** (ce que lit
  l'intégration reeftank), et non une par section : `reeftank_pack.py` découpe son
  manifeste selon les sections de l'éditeur (poissons, coraux, plantes,
  invertébrés) et lit leurs JSON Schemas dans le `schema.zip` de cette
  version.
- Les catalogues se choisissent dans une **liste déroulante**, chacun suivi de sa famille :
  *(reeftech)*, *(reeftank)* ou *(house view)*.
- **Photo d'un poisson et son animation** (reeftank) : un poisson n'a pas d'image à
  envoyer ; une photo (vue de profil, tête à droite, fond uni magenta ou vert)
  est transformée en l'atlas *dégradé* que joue l'intégration reeftank
  (`swim`, `idle`, `turn` ; le même code que `scripts/still_atlas.py` de
  reeftank-catalog, copié ici sous le nom `reeftank_catalog_still.py`). La photo
  vient d'un modèle d'image, avec le **prompt fixe et versionné** de
  reeftank-catalog (`prompts/still_photo.json`) et **votre propre clé d'API**, ou
  de votre propre photo (indiquez alors son auteur et sa licence). *Afficher le prompt*
  permet d'utiliser à la main n'importe quel autre outil d'image. La photo est d'abord vérifiée (fond
  uni, poisson entier, assez grand). L'entrée enregistre sa provenance
  (`source` : `ai-generated` et le modèle, ou `photo`, auteur, licence), et
  la pull request contient l'atlas et sa vignette, **jamais la photo**. Une
  espèce qui a une vraie animation tirée de vidéos n'est pas remplacée, sauf si vous le
  demandez. *Jouer l'animation* ouvre à côté du formulaire un panneau qui passe une séquence en boucle :
  `stay`, `swim`, `turn`, puis `turn` de nouveau, dessiné en miroir (pour que le poisson regarde
  dans le sens de départ), et ainsi de suite. Il joue l'animation de l'entrée, ou celle
  qui vient d'être construite, sur un fond d'eau, sombre ou clair.
- **Photo d'une plante, et recommencer jusqu'à ce qu'elle convienne** : une plante a une seule
  image (un spécimen posé en bas d'un cadre carré, clip `still`),
  faite à partir du prompt des plantes de reeftank-catalog (`prompts/still_plant.json` ;
  la forme de la plante vient de sa zone, donc choisissez d'abord la zone ; le code
  est `reeftank_catalog_plant.py`). Une plante est demandée sur un fond **magenta** :
  le vert est réservé aux espèces listées dans `species_keys` (plantes rouges, roses ou
  violettes), parce qu'une plante verte sur fond vert est détourée avec lui et devient
  grise. Après chaque génération, la carte montre l'image reçue **à côté de la
  même image une fois son fond retiré**, sur un damier, pour qu'une plante
  grise ou rognée se voie avant toute construction, avec le résultat des
  contrôles automatiques. Ensuite, *Garder* construit l'image, ou *Réessayer* redemande
  au modèle d'image, **sur le même fond ou sur l'autre** (choisir le
  vert pour une plante qui n'est pas listée affiche un avertissement). Les essais de la
  session restent en vignettes, pour comparer et revenir à l'un d'eux. Une entrée qui
  a déjà une image la montre en haut du panneau, au-dessus des essais, pour
  comparer, et propose *Régénérer l'image* ; rien ne change dans l'entrée
  tant que la nouvelle image n'est pas construite et l'entrée enregistrée.
  Choisissez le fournisseur (Google Gemini, OpenAI ou Cloudflare Workers AI, dont la clé s'écrit `<account id>:<API token>` et qui a un quota quotidien gratuit ; un autre est une fonction dans
  `image_providers.py`), la clé et, si vous voulez, un modèle dans les **options** de
  l'intégration. La clé reste dans l'entrée de configuration et n'est jamais renvoyée à
  la carte.
- Une **couleur** d'une entrée (arbres, objets) se choisit ou se saisit sous la forme `#rrggbb`.
- Les images sont normalisées (WebP transparent, 512 px et 128 px, limites de taille).
- L'éditeur lit lui-même le pack partagé et la couche utilisateur partagée, donc il voit
  la même vue fusionnée que les intégrations. Un consommateur trop ancien pour une nouvelle version
  garde sa propre copie du pack précédent.
- **Enregistrer** écrit l'entrée dans la couche utilisateur partagée par les intégrations : utilisable
  aussitôt. Une entrée du catalogue est modifiée sous forme de surcharge locale ; la surcharge
  garde son image, sauf si une nouvelle est envoyée.
- **Proposer au catalogue** (demande de certifier que toute image est la vôtre,
  CC BY 4.0) fait un commit qui contient l'entrée et ouvre une pull request depuis
  votre fork. Enregistrer de nouveau pendant que la pull request est ouverte lui ajoute un commit.
  Une fois fusionnée et publiée, votre copie locale est supprimée automatiquement quand
  elle est identique à celle du catalogue (sinon elle reste ; supprimez-la à la main).
- Une pull request va au **dépôt du catalogue** de son entrée.
  *Proposer toutes mes entrées* ouvre donc une pull request par dépôt
  quand vos entrées appartiennent aux deux.
- La liste de vos pull requests est filtrée : **Ouvertes** (par défaut), **Fusionnées**
  (pas encore dans une version), **Dans le catalogue** (publiées) et **Toutes** ; les pull requests
  refusées (fermées) n'apparaissent que dans *Toutes*, avec un badge.

## API (administrateurs seulement)

Commandes websocket `catalog_editor/…` : `catalogs`, `refresh`, `form`, `entries`,
`entry`, `suggest_id`, `validate`, `save`, `delete`, `github_status`,
`github_login`, `github_login_poll`, `github_logout`, `contribute`,
`contributions`, et pour la photo d'un poisson ou d'une plante `image_status`, `image_prompt`,
`image_generate`, `image_build`. Les images sont envoyées par
`POST /api/catalog_editor/image` (champ multipart `file`) ; la réponse
porte un `token` à donner à `validate` / `save`. Une photo d'espèce est
envoyée par `POST /api/catalog_editor/photo` (champs `file`, `key` optionnel) ;
`image_build` transforme la photo en atlas et répond avec un `token` à donner
à `validate` / `save` comme `atlas`.

## Fichiers synchronisés

`custom_components/catalog_editor/catalog_pack.py`,
`catalog_runtime.py` et `catalog_rules.py` sont des **copies** faites par
`scripts/sync_client.py` du dépôt du catalogue, tout comme
`house_catalog_*.py` et `reeftank_catalog_*.py` (y compris le code d'atlas
`reeftank_catalog_still.py` ; chacun depuis son propre
dépôt). Ne les modifiez pas ici.

## Développement

```
pip install -r requirements.txt
ruff check . && ruff format --check .
pyright custom_components/catalog_editor tests
pytest --cov=custom_components --cov-fail-under=100
cd tests/js && npm install && node --test   # la carte, dans jsdom
```

## Licence

Code : voir le dépôt du catalogue. Les images apportées au catalogue sont
publiées sous CC BY 4.0 et doivent être les vôtres.
