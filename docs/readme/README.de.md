<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../../custom_components/catalog_editor/brand/dark_logo.png">
    <img src="../../custom_components/catalog_editor/brand/logo.png" alt="Catalog editor" width="420">
  </picture>
</p>

# Catalog editor
> <a href="https://elwinmage.github.io/elwintech/de/"><img src="https://raw.githubusercontent.com/Elwinmage/elwintech/main/assets/icones/ha-house-view-component.webp" height="24" align="absmiddle" alt="ElwinTech" /></a> Teil von [**ElwinTech**](https://elwinmage.github.io/elwintech/de/) — das ganze Haus in Home Assistant, mit seiner animierten 3D-Ansicht: Gebäude, Wasser, Aquarium, Wartung und Infrastruktur.

[![GH-release](https://img.shields.io/github/v/release/Elwinmage/catalog-editor.svg?style=flat-square)](https://github.com/Elwinmage/catalog-editor/releases)
[![GH-last-commit](https://img.shields.io/github/last-commit/Elwinmage/catalog-editor.svg?style=flat-square)](https://github.com/Elwinmage/catalog-editor/commits/main)
[![CI](https://img.shields.io/github/actions/workflow/status/Elwinmage/catalog-editor/ci.yml?branch=main&style=flat-square&label=CI)](https://github.com/Elwinmage/catalog-editor/actions/workflows/ci.yml)
[![Marketplace Badge](https://img.shields.io/badge/Marketplace-Custom-41BDF5.svg?style=flat-square)](https://github.com/Elwinmage/catalog-editor)

**Verfügbare Sprachen:**
[<img src="https://flagcdn.com/48x36/fr.png" width="24" height="18" alt="Français" />](README.fr.md)
[<img src="https://flagcdn.com/48x36/gb.png" width="24" height="18" alt="English" />](../../README.md)
[<img src="https://flagcdn.com/48x36/es.png" width="24" height="18" alt="Español" />](README.es.md)
[<img src="https://flagcdn.com/48x36/de.png" width="24" height="18" alt="Deutsch" />](README.de.md)
[<img src="https://flagcdn.com/48x36/pl.png" width="24" height="18" alt="Polski" />](README.pl.md)
[<img src="https://flagcdn.com/48x36/pt.png" width="24" height="18" alt="Português" />](README.pt.md)
[<img src="https://flagcdn.com/48x36/it.png" width="24" height="18" alt="Italiano" />](README.it.md)
[<img src="https://flagcdn.com/48x36/nl.png" width="24" height="18" alt="Nederlands" />](README.nl.md)

Eine Home-Assistant-Integration, mit der sich über die Oberfläche die Einträge des
[ReefTech-Katalogs](https://github.com/Elwinmage/reeftech-catalog) (Geräte,
Zusätze, Parameter, Wassertests), des
[Hauskatalogs](https://github.com/Elwinmage/house-catalog) (Bäume und Objekte
der Hausansicht) und die Arten des
[reeftank-Katalogs](https://github.com/Elwinmage/reeftank-catalog) (Fische,
Korallen, Pflanzen, Wirbellose) hinzufügen und bearbeiten lassen, Bild-Upload inbegriffen
(die Bilder einer Art sind ein Atlas, den die Werkzeuge ihres Katalogs bauen: Der
Editor bearbeitet ihre Beschreibung).

Ein Eintrag, den Sie speichern, wird in die **Benutzerebene geschrieben, die sich alle Integrationen
teilen, die den Katalog lesen** (`<config>/reeftech_catalog/user/<section>/`): Er ist
sofort nutzbar, ohne auf ein Release zu warten. Ihn dem Katalog selbst beizusteuern
(ein Pull Request) kommt obendrauf.

> Die Oberfläche der Integration und der Karte gibt es auf Englisch und Französisch. Die Namen von Schaltflächen und Menüs stehen hier auf Englisch, so wie sie angezeigt werden.

<p align="center">
  <img src="../guide/img/en/02-home.png" alt="Die Karte des Katalog-Editors: die Liste der Einträge eines Katalogs" width="640">
</p>

## Benutzerhandbuch

Eine Schritt-für-Schritt-Anleitung mit Screenshots (installieren, einen Katalog herunterladen, einen Eintrag finden und bearbeiten, die drei Darstellungsstufen eines Fisches, Foto und Animation, dem Katalog vorschlagen, die eigenen Pull Requests verfolgen):

[<img src="https://flagicons.lipis.dev/flags/4x3/gb.svg" width="5%" alt="English" title="English"/>](../guide/guide.en.md) [<img src="https://flagicons.lipis.dev/flags/4x3/fr.svg" width="5%" alt="Français" title="Français"/>](../guide/guide.fr.md) [<img src="https://flagicons.lipis.dev/flags/4x3/de.svg" width="5%" alt="Deutsch" title="Deutsch"/>](../guide/guide.de.md) [<img src="https://flagicons.lipis.dev/flags/4x3/es.svg" width="5%" alt="Español" title="Español"/>](../guide/guide.es.md) [<img src="https://flagicons.lipis.dev/flags/4x3/it.svg" width="5%" alt="Italiano" title="Italiano"/>](../guide/guide.it.md) [<img src="https://flagicons.lipis.dev/flags/4x3/nl.svg" width="5%" alt="Nederlands" title="Nederlands"/>](../guide/guide.nl.md) [<img src="https://flagicons.lipis.dev/flags/4x3/pl.svg" width="5%" alt="Polski" title="Polski"/>](../guide/guide.pl.md) [<img src="https://flagicons.lipis.dev/flags/4x3/pt.svg" width="5%" alt="Português" title="Português"/>](../guide/guide.pt.md)

## Installation

1. Installieren Sie die Integration (benutzerdefiniertes HACS-Repository oder Kopie von
   `custom_components/catalog_editor`) und fügen Sie sie unter *Einstellungen →
   Geräte & Dienste* hinzu.
2. Sie fragt nach der **Client-ID einer GitHub-OAuth-App** (siehe unten). Diese ist öffentlich
   (mit dem Device Flow wird kein Secret gebraucht). Außerdem fragt sie, welche **Kataloge
   abonniert werden sollen** (Geräte, Zusätze, Parameter, Wassertests, Bäume, Objekte;
   standardmäßig alle);
   ändern Sie das später im Menü *Configure* der Integration, das sie neu lädt.
   Ein Katalog, den Sie nicht abonniert haben, wird weder heruntergeladen noch ist er bearbeitbar.
3. Fügen Sie die Karte einem Dashboard hinzu: `type: custom:catalog-editor-card`. Die
   Integration liefert sie aus und lädt sie selbst, den Ressourcen ist nichts
   hinzuzufügen, und es gibt keinen Build-Schritt.

Der Editor arbeitet **eigenständig**: Er lädt die Kataloge, die er bearbeitet (Geräte,
Zusätze, Parameter), beim ersten Öffnen der Karte in das **gemeinsame Pack**
(`<config>/reeftech_catalog/pack/<section>/`) herunter
(Schaltfläche *Download*), und die Schaltfläche *Check for updates* holt ein neueres Release.
Ist eine Integration installiert, die denselben Katalog liest (`maintenance_hub`,
`reef_maintenance`, `redsea`, `reeftank`), teilen sie sich dieses Pack: ein Download für
alle, und eine Aktualisierung sehen alle.

### Die GitHub-OAuth-App

Nur nötig, um dem Katalog Einträge vorzuschlagen (lokales Bearbeiten funktioniert ohne).
Die App ist in einer Minute angelegt:

1. Öffnen Sie <https://github.com/settings/applications/new> (bei GitHub anmelden).
2. *Application name*: beliebig (z. B. `Catalog editor`). *Homepage URL* und
   *Authorization callback URL*: irgendeine Adresse, z. B.
   `https://github.com/Elwinmage/catalog-editor`; sie werden nicht verwendet.
3. Kreuzen Sie **Enable Device Flow** an, dann **Register application**.
4. Kopieren Sie die **Client ID** der nächsten Seite (kein Secret nötig) in die
   Integration (bei der Einrichtung, oder später, indem Sie sie entfernen und erneut hinzufügen).

Dann *Connect to GitHub* in der Karte: Sie erhalten einen Code, den Sie auf einer GitHub-Seite eingeben.
Der Editor verlangt nur den Scope `public_repo`: Er forkt den Katalog, pusht einen
Branch des Forks und eröffnet den Pull Request. Das Token bleibt im Speicher von Home Assistant
(`.storage/catalog_editor`).

## Funktionsweise

- Das **Formular** jeder Eintragsart wird aus den JSON-Schemas erzeugt, die mit
  den Releases des Katalogs veröffentlicht werden (`schema.zip`); ein neues Feld des
  Katalogs erscheint hier also ohne neue Version des Editors oder der Karte.
- Ein Entwurf wird mit **denselben Regeln wie in der CI des Katalogs** geprüft: Was der Editor
  annimmt, nimmt auch die CI an. Jedes Katalog-Repository besitzt seine Regeln und
  kopiert sie mit seinem `sync_client.py` hierher (`catalog_rules.py` aus
  reeftech-catalog, `house_catalog_rules.py` aus house-catalog,
  `reeftank_catalog_rules.py` aus reeftank-catalog); `rules.py` wählt die
  einer Eintragsart aus.
- Der Katalog-Client kennt nur die Abschnitte von reeftech-catalog. Ein anderer
  Katalog beschreibt sich selbst (Repository, Abschnitte, Aufbau) in einem Modul, das er
  hierher kopiert (`house_catalog_sections.py`, `reeftank_catalog_sections.py`) und das
  `catalogs.py` dem Client bekannt macht: Ein neuer Abschnitt dieses Katalogs braucht hier
  normalerweise nur seine Übersetzungen.
- reeftank-catalog veröffentlicht **ein Release für alle seine Arten** (das, was die
  reeftank-Integration liest), nicht eines je Abschnitt: `reeftank_pack.py` teilt sein
  Manifest in die Abschnitte des Editors auf (Fische, Korallen, Pflanzen,
  Wirbellose) und liest deren JSON-Schemas aus der `schema.zip` dieses
  Releases.
- Die Kataloge werden in einer **Auswahlliste** gewählt, jeweils gefolgt von ihrer Familie:
  *(reeftech)*, *(reeftank)* oder *(house view)*.
- **Foto eines Fisches und seine Animation** (reeftank): Ein Fisch hat kein Bild zum
  Hochladen; ein Foto (Seitenansicht, Kopf nach rechts, einfarbiger magentafarbener oder grüner
  Hintergrund) wird in den *vereinfachten* Atlas umgewandelt, den die reeftank-Integration abspielt
  (`swim`, `idle`, `turn`; derselbe Code wie `scripts/still_atlas.py` von
  reeftank-catalog, hier als `reeftank_catalog_still.py` kopiert). Das Foto
  stammt von einem Bildmodell, mit dem **festen, versionierten Prompt** von
  reeftank-catalog (`prompts/still_photo.json`) und **Ihrem eigenen API-Schlüssel**, oder
  von Ihrem eigenen Foto (geben Sie dann Urheber und Lizenz an). *Show the prompt*
  erlaubt es, jedes andere Bildwerkzeug von Hand zu nutzen. Das Foto wird zuerst geprüft (einfarbiger
  Hintergrund, ganzer Fisch, groß genug). Der Eintrag hält fest, woher es stammt
  (`source`: `ai-generated` und das Modell, oder `photo`, Urheber, Lizenz), und
  der Pull Request enthält den Atlas und sein Vorschaubild, **nie das Foto**. Eine
  Art mit einer echten, aus Videos erstellten Animation wird nicht ersetzt, es sei denn, Sie verlangen
  es. *Play the animation* öffnet neben dem Formular ein Panel, das eine Sequenz in Schleife zeigt:
  `stay`, `swim`, `turn`, dann erneut `turn`, gespiegelt gezeichnet (sodass der Fisch in die
  Ausgangsrichtung blickt), und wieder von vorn. Es spielt die Animation des Eintrags ab, oder die
  gerade gebaute, auf einem Wasser-, dunklen oder hellen Hintergrund.
- **Foto einer Pflanze, und so lange wiederholen, bis es passt**: Eine Pflanze hat ein einziges
  Bild (ein Exemplar, das auf dem unteren Rand eines quadratischen Rahmens steht, Clip `still`),
  erstellt mit dem Pflanzen-Prompt von reeftank-catalog (`prompts/still_plant.json`;
  die Form der Pflanze ergibt sich aus ihrer Zone, wählen Sie also zuerst die Zone; der Code
  ist `reeftank_catalog_plant.py`). Eine Pflanze wird auf **magentafarbenem** Hintergrund angefordert:
  Grün ist nur für die in `species_keys` aufgeführten Arten gedacht (rote, rosa oder violette
  Pflanzen), weil eine grüne Pflanze auf grünem Hintergrund mit freigestellt und
  grau wird. Nach jeder Erzeugung zeigt die Karte das erhaltene Bild **neben demselben
  Bild nach dem Entfernen des Hintergrunds**, auf einem Schachbrettmuster, damit eine graue
  oder angefressene Pflanze auffällt, bevor irgendetwas gebaut wird, zusammen mit dem Ergebnis der
  automatischen Prüfungen. Dann baut *Keep it* das Bild, oder *Try again* fragt das
  Bildmodell erneut, **auf demselben Hintergrund oder auf dem anderen** (Grün für
  eine nicht aufgeführte Pflanze zu wählen zeigt eine Warnung). Die Versuche der
  Sitzung bleiben als Vorschaubilder erhalten, um zu vergleichen und zu einem zurückzukehren. Ein Eintrag, der
  bereits ein Bild hat, zeigt es oben im Panel, über den Versuchen, zum
  Vergleich, und bietet *Regenerate the picture* an; am Eintrag ändert sich nichts,
  bis das neue Bild gebaut und der Eintrag gespeichert ist.
  Wählen Sie den Anbieter (Google Gemini, OpenAI oder Cloudflare Workers AI, dessen Schlüssel als `<account id>:<API token>` geschrieben wird und das ein kostenloses Tageskontingent hat; ein weiterer ist eine Funktion in
  `image_providers.py`), den Schlüssel und, wenn Sie möchten, ein Modell in den **Optionen** der
  Integration. Der Schlüssel bleibt im Konfigurationseintrag und wird nie an
  die Karte zurückgeschickt.
- Eine **Farbe** eines Eintrags (Bäume, Objekte) wird ausgewählt oder als `#rrggbb` eingegeben.
- Bilder werden normalisiert (transparentes WebP, 512 px und 128 px, Größenlimits).
- Der Editor liest das gemeinsame Pack und die gemeinsame Benutzerebene selbst, er sieht also
  dieselbe zusammengeführte Sicht wie die Integrationen. Ein Verbraucher, der für ein neues Release zu alt ist,
  behält seine eigene Kopie des vorherigen Packs.
- **Save** schreibt den Eintrag in die Benutzerebene, die sich die Integrationen teilen: sofort
  nutzbar. Ein Eintrag des Katalogs wird als lokale Überschreibung bearbeitet; die Überschreibung
  behält sein Bild, sofern kein neues hochgeladen wird.
- **Propose to the catalog** (verlangt die Bestätigung, dass jedes Bild von Ihnen stammt,
  CC BY 4.0) erstellt einen Commit mit dem Eintrag und eröffnet einen Pull Request von
  Ihrem Fork aus. Erneutes Speichern, solange der Pull Request offen ist, fügt ihm einen Commit hinzu.
  Sobald er gemergt und veröffentlicht ist, wird Ihre lokale Kopie automatisch entfernt, wenn
  sie mit der des Katalogs identisch ist (andernfalls bleibt sie; löschen Sie sie von Hand).
- Ein Pull Request geht an das **Repository des Katalogs** seines Eintrags.
  *Propose all my entries* eröffnet daher einen Pull Request je Repository,
  wenn Ihre Einträge zu beiden gehören.
- Die Liste Ihrer Pull Requests ist gefiltert: **Open** (Standard), **Merged**
  (noch nicht in einem Release), **In the catalog** (veröffentlicht) und **All**; abgelehnte
  (geschlossene) Pull Requests erscheinen nur unter *All*, mit einem Badge.

## API (nur Administratoren)

Websocket-Befehle `catalog_editor/…`: `catalogs`, `refresh`, `form`, `entries`,
`entry`, `suggest_id`, `validate`, `save`, `delete`, `github_status`,
`github_login`, `github_login_poll`, `github_logout`, `contribute`,
`contributions`, und für das Foto eines Fisches oder einer Pflanze `image_status`, `image_prompt`,
`image_generate`, `image_build`. Bilder werden mit
`POST /api/catalog_editor/image` hochgeladen (Multipart-Feld `file`); die Antwort
enthält ein `token`, das an `validate` / `save` übergeben wird. Ein Foto einer Art wird
mit `POST /api/catalog_editor/photo` hochgeladen (Felder `file`, optional `key`);
`image_build` wandelt das Foto in einen Atlas um und antwortet mit einem `token`, das
an `validate` / `save` als `atlas` übergeben wird.

## Synchronisierte Dateien

`custom_components/catalog_editor/catalog_pack.py`,
`catalog_runtime.py` und `catalog_rules.py` sind **Kopien**, die
`scripts/sync_client.py` des Katalog-Repositorys anlegt, ebenso
`house_catalog_*.py` und `reeftank_catalog_*.py` (einschließlich des Atlas-Codes
`reeftank_catalog_still.py`; jede aus ihrem eigenen
Repository). Bearbeiten Sie sie nicht hier.

## Entwicklung

```
pip install -r requirements.txt
ruff check . && ruff format --check .
pyright custom_components/catalog_editor tests
pytest --cov=custom_components --cov-fail-under=100
cd tests/js && npm install && node --test   # die Karte, in jsdom
```

## Lizenz

Code: siehe das Repository des Katalogs. Bilder, die dem Katalog beigesteuert werden, werden
unter CC BY 4.0 veröffentlicht und müssen Ihre eigenen sein.
