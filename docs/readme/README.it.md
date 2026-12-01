<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../../custom_components/catalog_editor/brand/dark_logo.png">
    <img src="../../custom_components/catalog_editor/brand/logo.png" alt="Catalog editor" width="420">
  </picture>
</p>

# Catalog editor
> <a href="https://elwinmage.github.io/elwintech/it/"><img src="https://raw.githubusercontent.com/Elwinmage/elwintech/main/assets/icones/ha-house-view-component.webp" height="24" align="absmiddle" alt="ElwinTech" /></a> Fa parte di [**ElwinTech**](https://elwinmage.github.io/elwintech/it/) — tutta la casa in Home Assistant, con la sua vista 3D animata: edificio, acqua, acquario, manutenzione e infrastruttura.

[![GH-release](https://img.shields.io/github/v/release/Elwinmage/catalog-editor.svg?style=flat-square)](https://github.com/Elwinmage/catalog-editor/releases)
[![GH-last-commit](https://img.shields.io/github/last-commit/Elwinmage/catalog-editor.svg?style=flat-square)](https://github.com/Elwinmage/catalog-editor/commits/main)
[![CI](https://img.shields.io/github/actions/workflow/status/Elwinmage/catalog-editor/ci.yml?branch=main&style=flat-square&label=CI)](https://github.com/Elwinmage/catalog-editor/actions/workflows/ci.yml)
[![Marketplace Badge](https://img.shields.io/badge/Marketplace-Custom-41BDF5.svg?style=flat-square)](https://github.com/Elwinmage/catalog-editor)

**Lingue disponibili:**
[<img src="https://flagcdn.com/48x36/fr.png" width="24" height="18" alt="Français" />](README.fr.md)
[<img src="https://flagcdn.com/48x36/gb.png" width="24" height="18" alt="English" />](../../README.md)
[<img src="https://flagcdn.com/48x36/es.png" width="24" height="18" alt="Español" />](README.es.md)
[<img src="https://flagcdn.com/48x36/de.png" width="24" height="18" alt="Deutsch" />](README.de.md)
[<img src="https://flagcdn.com/48x36/pl.png" width="24" height="18" alt="Polski" />](README.pl.md)
[<img src="https://flagcdn.com/48x36/pt.png" width="24" height="18" alt="Português" />](README.pt.md)
[<img src="https://flagcdn.com/48x36/it.png" width="24" height="18" alt="Italiano" />](README.it.md)
[<img src="https://flagcdn.com/48x36/nl.png" width="24" height="18" alt="Nederlands" />](README.nl.md)

Un'integrazione per Home Assistant per aggiungere e modificare, dall'interfaccia, le voci del
[catalogo ReefTech](https://github.com/Elwinmage/reeftech-catalog) (apparecchiature,
integratori, parametri, test dell'acqua), del
[catalogo della casa](https://github.com/Elwinmage/house-catalog) (alberi e oggetti
della vista della casa) e le specie del
[catalogo reeftank](https://github.com/Elwinmage/reeftank-catalog) (pesci,
coralli, piante, invertebrati), caricamento delle immagini compreso
(le immagini di una specie sono un atlante costruito dagli strumenti del suo catalogo:
l'editor ne modifica la descrizione).

Una voce salvata viene scritta nel **livello utente condiviso da tutte le integrazioni
che leggono il catalogo** (`<config>/reeftech_catalog/user/<section>/`): è
utilizzabile subito, senza attendere una release. Proporla al catalogo
stesso (una pull request) viene in aggiunta.

> L'interfaccia dell'integrazione e della scheda esiste in inglese e in francese. I nomi dei pulsanti e dei menu sono citati qui in inglese, così come compaiono.

<p align="center">
  <img src="../guide/img/en/02-home.png" alt="La scheda dell'editor dei cataloghi: l'elenco delle voci di un catalogo" width="640">
</p>

## Guida per l'utente

Una guida passo passo con schermate (installare, scaricare un catalogo, trovare e modificare una voce, i tre livelli di resa di un pesce, foto e animazione, proporre al catalogo, seguire le proprie pull request):

[<img src="https://flagicons.lipis.dev/flags/4x3/gb.svg" width="5%" alt="English" title="English"/>](../guide/guide.en.md) [<img src="https://flagicons.lipis.dev/flags/4x3/fr.svg" width="5%" alt="Français" title="Français"/>](../guide/guide.fr.md) [<img src="https://flagicons.lipis.dev/flags/4x3/de.svg" width="5%" alt="Deutsch" title="Deutsch"/>](../guide/guide.de.md) [<img src="https://flagicons.lipis.dev/flags/4x3/es.svg" width="5%" alt="Español" title="Español"/>](../guide/guide.es.md) [<img src="https://flagicons.lipis.dev/flags/4x3/it.svg" width="5%" alt="Italiano" title="Italiano"/>](../guide/guide.it.md) [<img src="https://flagicons.lipis.dev/flags/4x3/nl.svg" width="5%" alt="Nederlands" title="Nederlands"/>](../guide/guide.nl.md) [<img src="https://flagicons.lipis.dev/flags/4x3/pl.svg" width="5%" alt="Polski" title="Polski"/>](../guide/guide.pl.md) [<img src="https://flagicons.lipis.dev/flags/4x3/pt.svg" width="5%" alt="Português" title="Português"/>](../guide/guide.pt.md)

## Installazione

1. Installare l'integrazione (repository personalizzato HACS, oppure copia di
   `custom_components/catalog_editor`) e aggiungerla in *Impostazioni →
   Dispositivi e servizi*.
2. Chiede l'**ID client di un'app OAuth di GitHub** (vedere più sotto). È pubblico
   (con il device flow non serve alcun segreto). Chiede anche a quali **cataloghi
   abbonarsi** (apparecchiature, integratori, parametri, test dell'acqua, alberi, oggetti;
   tutti per impostazione predefinita);
   si possono cambiare in seguito nel menu *Configure* dell'integrazione, che la ricarica.
   Un catalogo a cui non si è abbonati non viene né scaricato né reso modificabile.
3. Aggiungere la scheda a una plancia: `type: custom:catalog-editor-card`.
   L'integrazione la serve e la carica da sola, nulla da aggiungere alle
   risorse, e non c'è alcun passaggio di compilazione.

L'editor funziona **da solo**: scarica i cataloghi che modifica (apparecchiature,
integratori, parametri) nel **pack condiviso**
(`<config>/reeftech_catalog/pack/<section>/`) la prima volta che si apre la scheda
(pulsante *Download*), e il pulsante *Check for updates* recupera una release più recente.
Quando è installata un'integrazione che legge lo stesso catalogo (`maintenance_hub`,
`reef_maintenance`, `redsea`, `reeftank`), condividono quel pack: un solo download per
tutti, e un aggiornamento è visto da tutte.

### L'app OAuth di GitHub

Serve soltanto per proporre voci al catalogo (la modifica in locale funziona anche senza).
L'app si crea in un minuto:

1. Aprire <https://github.com/settings/applications/new> (accedere a GitHub).
2. *Application name*: qualsiasi (per esempio `Catalog editor`). *Homepage URL* e
   *Authorization callback URL*: un indirizzo qualunque, per esempio
   `https://github.com/Elwinmage/catalog-editor`; non vengono usati.
3. Spuntare **Enable Device Flow**, poi **Register application**.
4. Copiare il **Client ID** della pagina successiva (nessun segreto necessario)
   nell'integrazione (alla configurazione, o più tardi rimuovendola e aggiungendola di nuovo).

Poi *Connect to GitHub* nella scheda: si riceve un codice da digitare in una pagina di GitHub.
L'editor chiede soltanto l'ambito `public_repo`: fa un fork del catalogo, invia un
ramo del fork e apre la pull request. Il token resta nell'archivio di Home Assistant
(`.storage/catalog_editor`).

## Come funziona

- Il **modulo** di ogni tipo di voce è generato dai JSON Schema
  pubblicati con le release del catalogo (`schema.zip`), quindi un nuovo campo del
  catalogo compare qui senza una nuova versione dell'editor o della scheda.
- Una bozza è verificata con le **stesse regole della CI del catalogo**: ciò che l'editor
  accetta è ciò che accetta la CI. Ogni repository di catalogo possiede le proprie regole e
  le copia qui con il suo `sync_client.py` (`catalog_rules.py` da
  reeftech-catalog, `house_catalog_rules.py` da house-catalog,
  `reeftank_catalog_rules.py` da reeftank-catalog); `rules.py` sceglie quelle
  di un tipo di voce.
- Il client del catalogo conosce soltanto le sezioni di reeftech-catalog. Un altro
  catalogo descrive se stesso (repository, sezioni, struttura) in un modulo che copia
  qui (`house_catalog_sections.py`, `reeftank_catalog_sections.py`), che
  `catalogs.py` dichiara al client: una nuova sezione di quel catalogo di norma
  richiede qui solo le sue traduzioni.
- reeftank-catalog pubblica **una sola release per tutte le sue specie** (ciò che legge
  l'integrazione reeftank), non una per sezione: `reeftank_pack.py` suddivide il suo
  manifesto nelle sezioni dell'editor (pesci, coralli, piante,
  invertebrati) e ne legge i JSON Schema dallo `schema.zip` di quella
  release.
- I cataloghi si scelgono in un **elenco a discesa**, ciascuno seguito dalla sua famiglia:
  *(reeftech)*, *(reeftank)* o *(house view)*.
- **Foto di un pesce e la sua animazione** (reeftank): un pesce non ha un'immagine da
  caricare; una foto (vista di lato, testa a destra, sfondo uniforme magenta o verde)
  viene trasformata nell'atlante *semplificato* che l'integrazione reeftank riproduce
  (`swim`, `idle`, `turn`; lo stesso codice di `scripts/still_atlas.py` di
  reeftank-catalog, copiato qui come `reeftank_catalog_still.py`). La foto
  proviene da un modello di immagini, con il **prompt fisso e versionato** di
  reeftank-catalog (`prompts/still_photo.json`) e **la propria chiave API**, oppure
  da una propria foto (indicarne allora autore e licenza). *Show the prompt*
  permette di usare a mano qualsiasi altro strumento di immagini. La foto viene prima controllata (sfondo
  uniforme, pesce intero, abbastanza grande). La voce registra la provenienza
  (`source`: `ai-generated` e il modello, oppure `photo`, autore, licenza), e
  la pull request contiene l'atlante e la sua miniatura, **mai la foto**. Una
  specie con una vera animazione ricavata da video non viene sostituita, a meno che lo si
  chieda. *Play the animation* apre accanto al modulo un pannello che ripete una sequenza:
  `stay`, `swim`, `turn`, poi di nuovo `turn` disegnato a specchio (così il pesce guarda nella
  direzione di partenza), e da capo. Riproduce l'animazione della voce, o quella
  appena costruita, su uno sfondo d'acqua, scuro o chiaro.
- **Foto di una pianta, e riprovare finché non va bene**: una pianta ha una sola
  immagine (un esemplare appoggiato sul fondo di una cornice quadrata, clip `still`),
  ottenuta dal prompt per le piante di reeftank-catalog (`prompts/still_plant.json`;
  la forma della pianta dipende dalla sua zona, quindi scegliere prima la zona; il codice
  è `reeftank_catalog_plant.py`). Una pianta viene richiesta su sfondo **magenta**:
  il verde è riservato alle specie elencate in `species_keys` (piante rosse, rosa o
  viola), perché una pianta verde su sfondo verde viene scontornata insieme allo sfondo e diventa
  grigia. Dopo ogni generazione, la scheda mostra l'immagine ricevuta **accanto alla
  stessa immagine una volta rimosso lo sfondo**, su una scacchiera, in modo che una pianta
  grigia o mangiata si veda prima di costruire qualsiasi cosa, con il risultato dei
  controlli automatici. Poi *Keep it* costruisce l'immagine, oppure *Try again* la richiede di nuovo
  al modello di immagini, **sullo stesso sfondo o sull'altro** (scegliere il
  verde per una pianta non elencata mostra un avviso). I tentativi della
  sessione restano come miniature per confrontarli e tornare a uno di essi. Una voce che
  ha già un'immagine la mostra in cima al pannello, sopra i tentativi, per il
  confronto, e propone *Regenerate the picture*; nella voce non cambia nulla
  finché la nuova immagine non è costruita e la voce salvata.
  Scegliere il fornitore (Google Gemini, OpenAI o Cloudflare Workers AI, la cui chiave si scrive `<account id>:<API token>` e che ha una quota giornaliera gratuita; un altro è una funzione in
  `image_providers.py`), la chiave e, volendo, un modello nelle **opzioni**
  dell'integrazione. La chiave resta nella voce di configurazione e non viene mai rimandata alla
  scheda.
- Un **colore** di una voce (alberi, oggetti) si sceglie o si digita come `#rrggbb`.
- Le immagini sono normalizzate (WebP trasparente, 512 px e 128 px, limiti di dimensione).
- L'editor legge da sé il pack condiviso e il livello utente condiviso, quindi vede
  la stessa vista unificata delle integrazioni. Un consumatore troppo vecchio per una nuova release
  conserva la propria copia del pack precedente.
- **Save** scrive la voce nel livello utente condiviso dalle integrazioni: utilizzabile
  subito. Una voce del catalogo viene modificata come sostituzione locale; la sostituzione
  mantiene la sua immagine, a meno che ne venga caricata una nuova.
- **Propose to the catalog** (richiede di certificare che ogni immagine è propria,
  CC BY 4.0) crea un commit con la voce e apre una pull request dal
  proprio fork. Salvare di nuovo mentre la pull request è aperta le aggiunge un commit.
  Una volta unita e pubblicata, la copia locale viene rimossa automaticamente quando
  è identica a quella del catalogo (altrimenti resta; eliminarla a mano).
- Una pull request va al **repository del catalogo** della sua voce.
  *Propose all my entries* apre quindi una pull request per repository
  quando le voci appartengono a entrambi.
- L'elenco delle proprie pull request è filtrato: **Open** (predefinito), **Merged**
  (non ancora in una release), **In the catalog** (pubblicate) e **All**; le pull request
  rifiutate (chiuse) compaiono solo in *All*, con un badge.

## API (solo amministratori)

Comandi websocket `catalog_editor/…`: `catalogs`, `refresh`, `form`, `entries`,
`entry`, `suggest_id`, `validate`, `save`, `delete`, `github_status`,
`github_login`, `github_login_poll`, `github_logout`, `contribute`,
`contributions`, e per la foto di un pesce o di una pianta `image_status`, `image_prompt`,
`image_generate`, `image_build`. Le immagini si caricano con
`POST /api/catalog_editor/image` (campo multipart `file`); la risposta
contiene un `token` da passare a `validate` / `save`. Una foto di una specie si
carica con `POST /api/catalog_editor/photo` (campi `file`, `key` facoltativo);
`image_build` trasforma la foto in un atlante e risponde con un `token` da passare
a `validate` / `save` come `atlas`.

## File sincronizzati

`custom_components/catalog_editor/catalog_pack.py`,
`catalog_runtime.py` e `catalog_rules.py` sono **copie** fatte da
`scripts/sync_client.py` del repository del catalogo, così come
`house_catalog_*.py` e `reeftank_catalog_*.py` (compreso il codice dell'atlante
`reeftank_catalog_still.py`; ciascuno dal proprio
repository). Non modificarli qui.

## Sviluppo

```
pip install -r requirements.txt
ruff check . && ruff format --check .
pyright custom_components/catalog_editor tests
pytest --cov=custom_components --cov-fail-under=100
cd tests/js && npm install && node --test   # la scheda, in jsdom
```

## Licenza

Codice: vedere il repository del catalogo. Le immagini fornite al catalogo sono
pubblicate con licenza CC BY 4.0 e devono essere proprie.
