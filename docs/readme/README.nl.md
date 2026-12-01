<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../../custom_components/catalog_editor/brand/dark_logo.png">
    <img src="../../custom_components/catalog_editor/brand/logo.png" alt="Catalog editor" width="420">
  </picture>
</p>

# Catalog editor
> <a href="https://elwinmage.github.io/elwintech/nl/"><img src="https://raw.githubusercontent.com/Elwinmage/elwintech/main/assets/icones/ha-house-view-component.webp" height="24" align="absmiddle" alt="ElwinTech" /></a> Onderdeel van [**ElwinTech**](https://elwinmage.github.io/elwintech/nl/) — het hele huis in Home Assistant, met zijn geanimeerde 3D-weergave: gebouw, water, aquarium, onderhoud en infrastructuur.

[![GH-release](https://img.shields.io/github/v/release/Elwinmage/catalog-editor.svg?style=flat-square)](https://github.com/Elwinmage/catalog-editor/releases)
[![GH-last-commit](https://img.shields.io/github/last-commit/Elwinmage/catalog-editor.svg?style=flat-square)](https://github.com/Elwinmage/catalog-editor/commits/main)
[![CI](https://img.shields.io/github/actions/workflow/status/Elwinmage/catalog-editor/ci.yml?branch=main&style=flat-square&label=CI)](https://github.com/Elwinmage/catalog-editor/actions/workflows/ci.yml)
[![Marketplace Badge](https://img.shields.io/badge/Marketplace-Custom-41BDF5.svg?style=flat-square)](https://github.com/Elwinmage/catalog-editor)

**Beschikbare talen:**
[<img src="https://flagcdn.com/48x36/fr.png" width="24" height="18" alt="Français" />](README.fr.md)
[<img src="https://flagcdn.com/48x36/gb.png" width="24" height="18" alt="English" />](../../README.md)
[<img src="https://flagcdn.com/48x36/es.png" width="24" height="18" alt="Español" />](README.es.md)
[<img src="https://flagcdn.com/48x36/de.png" width="24" height="18" alt="Deutsch" />](README.de.md)
[<img src="https://flagcdn.com/48x36/pl.png" width="24" height="18" alt="Polski" />](README.pl.md)
[<img src="https://flagcdn.com/48x36/pt.png" width="24" height="18" alt="Português" />](README.pt.md)
[<img src="https://flagcdn.com/48x36/it.png" width="24" height="18" alt="Italiano" />](README.it.md)
[<img src="https://flagcdn.com/48x36/nl.png" width="24" height="18" alt="Nederlands" />](README.nl.md)

Een Home Assistant-integratie om vanuit de interface items toe te voegen en te bewerken van de
[ReefTech-catalogus](https://github.com/Elwinmage/reeftech-catalog) (apparatuur,
supplementen, parameters, watertests) en van de
[huiscatalogus](https://github.com/Elwinmage/house-catalog) (bomen en objecten
van de huisweergave), en de soorten van de
[reeftank-catalogus](https://github.com/Elwinmage/reeftank-catalog) (vissen,
koralen, planten, ongewervelden), inclusief het uploaden van afbeeldingen
(de afbeeldingen van een soort zijn een atlas die door de tools van de catalogus wordt gebouwd: de
editor bewerkt de beschrijving).

Een item dat je opslaat, wordt geschreven in de **gebruikerslaag die gedeeld wordt door elke integratie
die de catalogus leest** (`<config>/reeftech_catalog/user/<section>/`): het is
meteen bruikbaar, zonder op een release te wachten. Het aan de catalogus zelf bijdragen
(een pull request) komt daar bovenop.

> De interface van de integratie en van de kaart bestaat in het Engels en het Frans. De namen van knoppen en menu's staan hier in het Engels, zoals ze verschijnen.

<p align="center">
  <img src="../guide/img/en/02-home.png" alt="De kaart van de cataloguseditor: de lijst met items van een catalogus" width="640">
</p>

## Gebruikershandleiding

Een stapsgewijze handleiding met schermafbeeldingen (installeren, een catalogus downloaden, een item vinden en bewerken, de drie weergaveniveaus van een vis, foto en animatie, voorstellen aan de catalogus, je pull requests volgen):

[<img src="https://flagicons.lipis.dev/flags/4x3/gb.svg" width="5%" alt="English" title="English"/>](../guide/guide.en.md) [<img src="https://flagicons.lipis.dev/flags/4x3/fr.svg" width="5%" alt="Français" title="Français"/>](../guide/guide.fr.md) [<img src="https://flagicons.lipis.dev/flags/4x3/de.svg" width="5%" alt="Deutsch" title="Deutsch"/>](../guide/guide.de.md) [<img src="https://flagicons.lipis.dev/flags/4x3/es.svg" width="5%" alt="Español" title="Español"/>](../guide/guide.es.md) [<img src="https://flagicons.lipis.dev/flags/4x3/it.svg" width="5%" alt="Italiano" title="Italiano"/>](../guide/guide.it.md) [<img src="https://flagicons.lipis.dev/flags/4x3/nl.svg" width="5%" alt="Nederlands" title="Nederlands"/>](../guide/guide.nl.md) [<img src="https://flagicons.lipis.dev/flags/4x3/pl.svg" width="5%" alt="Polski" title="Polski"/>](../guide/guide.pl.md) [<img src="https://flagicons.lipis.dev/flags/4x3/pt.svg" width="5%" alt="Português" title="Português"/>](../guide/guide.pt.md)

## Installatie

1. Installeer de integratie (aangepaste HACS-repository, of kopieer
   `custom_components/catalog_editor`) en voeg ze toe in *Instellingen →
   Apparaten en diensten*.
2. Ze vraagt om de **client-ID van een GitHub OAuth-app** (zie hieronder). Die is openbaar
   (met de device flow is geen geheim nodig). Ze vraagt ook op welke **catalogi je je
   wilt abonneren** (apparatuur, supplementen, parameters, watertests, bomen, objecten;
   standaard allemaal);
   wijzig dat later in het menu *Configure* van de integratie, dat ze herlaadt.
   Een catalogus waarop je niet geabonneerd bent, wordt niet gedownload en is niet bewerkbaar.
3. Voeg de kaart toe aan een dashboard: `type: custom:catalog-editor-card`. De
   integratie serveert en laadt ze zelf, er hoeft niets aan de bronnen te worden
   toegevoegd, en er is geen buildstap.

De editor werkt **op zichzelf**: hij downloadt de catalogi die hij bewerkt (apparatuur,
supplementen, parameters) naar het **gedeelde pack**
(`<config>/reeftech_catalog/pack/<section>/`) de eerste keer dat je de kaart opent
(knop *Download*), en de knop *Check for updates* haalt een nieuwere release op.
Is er een integratie geïnstalleerd die dezelfde catalogus leest (`maintenance_hub`,
`reef_maintenance`, `redsea`, `reeftank`), dan delen ze dat pack: één download voor
iedereen, en een update wordt door alle gezien.

### De GitHub OAuth-app

Alleen nodig om items aan de catalogus voor te stellen (lokaal bewerken werkt zonder).
Maak de app in een minuut aan:

1. Open <https://github.com/settings/applications/new> (meld je aan bij GitHub).
2. *Application name*: om het even wat (bijvoorbeeld `Catalog editor`). *Homepage URL* en
   *Authorization callback URL*: een willekeurig adres, bijvoorbeeld
   `https://github.com/Elwinmage/catalog-editor`; ze worden niet gebruikt.
3. Vink **Enable Device Flow** aan, en daarna **Register application**.
4. Kopieer de **Client ID** van de volgende pagina (geen geheim nodig) naar de
   integratie (bij de installatie, of later door ze te verwijderen en opnieuw toe te voegen).

Daarna *Connect to GitHub* in de kaart: je krijgt een code die je op een GitHub-pagina intypt.
De editor vraagt alleen de scope `public_repo`: hij forkt de catalogus, pusht een
branch van de fork en opent de pull request. Het token blijft in de opslag van Home Assistant
(`.storage/catalog_editor`).

## Hoe het werkt

- Het **formulier** van elk soort item wordt gegenereerd uit de JSON Schemas
  die met de releases van de catalogus worden gepubliceerd (`schema.zip`), dus een nieuw veld van de
  catalogus verschijnt hier zonder nieuwe versie van de editor of van de kaart.
- Een concept wordt gecontroleerd met **dezelfde regels als de CI van de catalogus**: wat de editor
  aanvaardt, aanvaardt de CI ook. Elke catalogusrepository bezit zijn regels en
  kopieert ze hierheen met zijn `sync_client.py` (`catalog_rules.py` uit
  reeftech-catalog, `house_catalog_rules.py` uit house-catalog,
  `reeftank_catalog_rules.py` uit reeftank-catalog); `rules.py` kiest die
  van een soort item.
- De catalogusclient kent alleen de secties van reeftech-catalog. Een andere
  catalogus beschrijft zichzelf (repository, secties, indeling) in een module die hij
  hierheen kopieert (`house_catalog_sections.py`, `reeftank_catalog_sections.py`) en die
  `catalogs.py` bij de client aanmeldt: een nieuwe sectie van die catalogus heeft hier normaal
  alleen haar vertalingen nodig.
- reeftank-catalog publiceert **één release voor al zijn soorten** (wat de
  reeftank-integratie leest), niet één per sectie: `reeftank_pack.py` verdeelt zijn
  manifest over de secties van de editor (vissen, koralen, planten,
  ongewervelden) en leest hun JSON Schemas uit de `schema.zip` van die
  release.
- De catalogi worden gekozen in een **keuzelijst**, elk gevolgd door zijn familie:
  *(reeftech)*, *(reeftank)* of *(house view)*.
- **Foto van een vis en zijn animatie** (reeftank): een vis heeft geen afbeelding om te
  uploaden; een foto (zijaanzicht, kop naar rechts, effen magenta of groene
  achtergrond) wordt omgezet in de *vereenvoudigde* atlas die de reeftank-integratie afspeelt
  (`swim`, `idle`, `turn`; dezelfde code als `scripts/still_atlas.py` van
  reeftank-catalog, hier gekopieerd als `reeftank_catalog_still.py`). De foto
  komt van een beeldmodel, met de **vaste, geversioneerde prompt** van
  reeftank-catalog (`prompts/still_photo.json`) en **je eigen API-sleutel**, of
  van je eigen foto (geef dan de auteur en de licentie op). Met *Show the prompt*
  kun je met de hand elk ander beeldgereedschap gebruiken. De foto wordt eerst gecontroleerd (effen
  achtergrond, hele vis, groot genoeg). Het item legt vast waar ze vandaan komt
  (`source`: `ai-generated` en het model, of `photo`, auteur, licentie), en
  de pull request bevat de atlas en zijn miniatuur, **nooit de foto**. Een
  soort met een echte animatie op basis van video's wordt niet vervangen, tenzij je dat
  aangeeft. *Play the animation* opent naast het formulier een paneel dat één reeks in een lus afspeelt:
  `stay`, `swim`, `turn`, daarna opnieuw `turn`, gespiegeld getekend (zodat de vis weer in de
  beginrichting kijkt), en zo verder. Het speelt de animatie van het item af, of de
  zojuist gebouwde, op een water-, donkere of lichte achtergrond.
- **Foto van een plant, en opnieuw proberen tot ze bevalt**: een plant heeft één
  afbeelding (één exemplaar dat op de onderkant van een vierkant kader staat, clip `still`),
  gemaakt met de plantenprompt van reeftank-catalog (`prompts/still_plant.json`;
  de vorm van de plant volgt uit haar zone, kies dus eerst de zone; de code
  is `reeftank_catalog_plant.py`). Een plant wordt gevraagd op een **magenta** achtergrond:
  groen is alleen voor de soorten in `species_keys` (rode, roze of paarse
  planten), omdat een groene plant op een groene achtergrond mee wordt weggesneden en grijs
  wordt. Na elke generatie toont de kaart de ontvangen afbeelding **naast dezelfde
  afbeelding zonder achtergrond**, op een dambordpatroon, zodat een grijze
  of aangevreten plant opvalt voordat er iets wordt gebouwd, met het resultaat van de
  automatische controles. Daarna bouwt *Keep it* de afbeelding, of vraagt *Try again* het
  beeldmodel opnieuw, **op dezelfde achtergrond of op de andere** (groen kiezen
  voor een plant die niet in de lijst staat, geeft een waarschuwing). De pogingen van de
  sessie blijven als miniaturen staan om te vergelijken en naar een ervan terug te keren. Een item dat
  al een afbeelding heeft, toont die bovenaan het paneel, boven de pogingen, om te
  vergelijken, en biedt *Regenerate the picture* aan; er verandert niets aan het item
  totdat de nieuwe afbeelding is gebouwd en het item is opgeslagen.
  Kies de aanbieder (Google Gemini, OpenAI of Cloudflare Workers AI, waarvan de sleutel als `<account id>:<API token>` wordt geschreven en dat een gratis dagtegoed heeft; een andere is een functie in
  `image_providers.py`), de sleutel en, als je wilt, een model in de **opties** van
  de integratie. De sleutel blijft in het configuratie-item en wordt nooit naar
  de kaart teruggestuurd.
- Een **kleur** van een item (bomen, objecten) wordt gekozen of getypt als `#rrggbb`.
- Afbeeldingen worden genormaliseerd (transparante WebP, 512 px en 128 px, groottelimieten).
- De editor leest zelf het gedeelde pack en de gedeelde gebruikerslaag, dus hij ziet
  dezelfde samengevoegde weergave als de integraties. Een afnemer die te oud is voor een nieuwe release
  houdt zijn eigen kopie van het vorige pack.
- **Save** schrijft het item in de gebruikerslaag die de integraties delen: meteen
  bruikbaar. Een item van de catalogus wordt bewerkt als een lokale overschrijving; de overschrijving
  behoudt zijn afbeelding, tenzij er een nieuwe wordt geüpload.
- **Propose to the catalog** (vereist de verklaring dat elke afbeelding van jou is,
  CC BY 4.0) maakt één commit met het item en opent een pull request vanuit
  je fork. Opnieuw opslaan terwijl de pull request open is, voegt er een commit aan toe.
  Zodra hij is gemerged en uitgebracht, wordt je lokale kopie automatisch verwijderd als
  ze identiek is aan die van de catalogus (anders blijft ze staan; verwijder ze met de hand).
- Een pull request gaat naar de **repository van de catalogus** van zijn item.
  *Propose all my entries* opent dus één pull request per repository
  wanneer je items bij beide horen.
- De lijst van je pull requests is gefilterd: **Open** (standaard), **Merged**
  (nog niet in een release), **In the catalog** (uitgebracht) en **All**; geweigerde
  (gesloten) pull requests staan alleen in *All*, met een badge.

## API (alleen beheerders)

Websocket-commando's `catalog_editor/…`: `catalogs`, `refresh`, `form`, `entries`,
`entry`, `suggest_id`, `validate`, `save`, `delete`, `github_status`,
`github_login`, `github_login_poll`, `github_logout`, `contribute`,
`contributions`, en voor de foto van een vis of een plant `image_status`, `image_prompt`,
`image_generate`, `image_build`. Afbeeldingen worden geüpload met
`POST /api/catalog_editor/image` (multipart-veld `file`); het antwoord
bevat een `token` om aan `validate` / `save` mee te geven. Een foto van een soort wordt
geüpload met `POST /api/catalog_editor/photo` (velden `file`, optioneel `key`);
`image_build` zet de foto om in een atlas en antwoordt met een `token` om
aan `validate` / `save` mee te geven als `atlas`.

## Gesynchroniseerde bestanden

`custom_components/catalog_editor/catalog_pack.py`,
`catalog_runtime.py` en `catalog_rules.py` zijn **kopieën** die
`scripts/sync_client.py` van de catalogusrepository maakt, net als
`house_catalog_*.py` en `reeftank_catalog_*.py` (inclusief de atlascode
`reeftank_catalog_still.py`; elk uit zijn eigen
repository). Bewerk ze hier niet.

## Ontwikkeling

```
pip install -r requirements.txt
ruff check . && ruff format --check .
pyright custom_components/catalog_editor tests
pytest --cov=custom_components --cov-fail-under=100
cd tests/js && npm install && node --test   # de kaart, in jsdom
```

## Licentie

Code: zie de repository van de catalogus. Afbeeldingen die aan de catalogus worden bijgedragen, worden
gepubliceerd onder CC BY 4.0 en moeten van jou zijn.
