<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../../custom_components/catalog_editor/brand/dark_logo.png">
    <img src="../../custom_components/catalog_editor/brand/logo.png" alt="Catalog editor" width="420">
  </picture>
</p>

# Catalog editor
> <a href="https://elwinmage.github.io/elwintech/es/"><img src="https://raw.githubusercontent.com/Elwinmage/elwintech/main/assets/icones/ha-house-view-component.webp" height="24" align="absmiddle" alt="ElwinTech" /></a> Forma parte de [**ElwinTech**](https://elwinmage.github.io/elwintech/es/) — toda la casa en Home Assistant, con su vista 3D animada: edificio, agua, acuario, mantenimiento e infraestructura.

[![GH-release](https://img.shields.io/github/v/release/Elwinmage/catalog-editor.svg?style=flat-square)](https://github.com/Elwinmage/catalog-editor/releases)
[![GH-last-commit](https://img.shields.io/github/last-commit/Elwinmage/catalog-editor.svg?style=flat-square)](https://github.com/Elwinmage/catalog-editor/commits/main)
[![CI](https://img.shields.io/github/actions/workflow/status/Elwinmage/catalog-editor/ci.yml?branch=main&style=flat-square&label=CI)](https://github.com/Elwinmage/catalog-editor/actions/workflows/ci.yml)
[![Marketplace Badge](https://img.shields.io/badge/Marketplace-Custom-41BDF5.svg?style=flat-square)](https://github.com/Elwinmage/catalog-editor)

**Idiomas disponibles:**
[<img src="https://flagcdn.com/48x36/fr.png" width="24" height="18" alt="Français" />](README.fr.md)
[<img src="https://flagcdn.com/48x36/gb.png" width="24" height="18" alt="English" />](../../README.md)
[<img src="https://flagcdn.com/48x36/es.png" width="24" height="18" alt="Español" />](README.es.md)
[<img src="https://flagcdn.com/48x36/de.png" width="24" height="18" alt="Deutsch" />](README.de.md)
[<img src="https://flagcdn.com/48x36/pl.png" width="24" height="18" alt="Polski" />](README.pl.md)
[<img src="https://flagcdn.com/48x36/pt.png" width="24" height="18" alt="Português" />](README.pt.md)
[<img src="https://flagcdn.com/48x36/it.png" width="24" height="18" alt="Italiano" />](README.it.md)
[<img src="https://flagcdn.com/48x36/nl.png" width="24" height="18" alt="Nederlands" />](README.nl.md)

Una integración de Home Assistant para añadir y editar, desde la interfaz, las entradas del
[catálogo ReefTech](https://github.com/Elwinmage/reeftech-catalog) (equipos,
suplementos, parámetros, tests de agua), del
[catálogo de la casa](https://github.com/Elwinmage/house-catalog) (árboles y objetos
de la vista de la casa) y las especies del
[catálogo reeftank](https://github.com/Elwinmage/reeftank-catalog) (peces,
corales, plantas, invertebrados), con la subida de imágenes incluida
(las imágenes de una especie son un atlas construido por las herramientas de su catálogo:
el editor modifica su descripción).

Una entrada que usted guarda se escribe en la **capa de usuario compartida por todas las
integraciones que leen el catálogo** (`<config>/reeftech_catalog/user/<section>/`): se puede
usar de inmediato, sin esperar a una versión. Aportarla al propio
catálogo (una pull request) viene además.

> La interfaz de la integración y de la tarjeta existe en inglés y en francés. Los nombres de botones y menús se citan aquí en inglés, tal como aparecen.

<p align="center">
  <img src="../guide/img/en/02-home.png" alt="La tarjeta del editor de catálogos: la lista de entradas de un catálogo" width="640">
</p>

## Guía de uso

Una guía paso a paso con capturas de pantalla (instalar, descargar un catálogo, encontrar y editar una entrada, los tres niveles de representación de un pez, foto y animación, proponer al catálogo, seguir sus pull requests):

[<img src="https://flagicons.lipis.dev/flags/4x3/gb.svg" width="5%" alt="English" title="English"/>](../guide/guide.en.md) [<img src="https://flagicons.lipis.dev/flags/4x3/fr.svg" width="5%" alt="Français" title="Français"/>](../guide/guide.fr.md) [<img src="https://flagicons.lipis.dev/flags/4x3/de.svg" width="5%" alt="Deutsch" title="Deutsch"/>](../guide/guide.de.md) [<img src="https://flagicons.lipis.dev/flags/4x3/es.svg" width="5%" alt="Español" title="Español"/>](../guide/guide.es.md) [<img src="https://flagicons.lipis.dev/flags/4x3/it.svg" width="5%" alt="Italiano" title="Italiano"/>](../guide/guide.it.md) [<img src="https://flagicons.lipis.dev/flags/4x3/nl.svg" width="5%" alt="Nederlands" title="Nederlands"/>](../guide/guide.nl.md) [<img src="https://flagicons.lipis.dev/flags/4x3/pl.svg" width="5%" alt="Polski" title="Polski"/>](../guide/guide.pl.md) [<img src="https://flagicons.lipis.dev/flags/4x3/pt.svg" width="5%" alt="Português" title="Português"/>](../guide/guide.pt.md)

## Instalación

1. Instale la integración (repositorio personalizado de HACS, o copie
   `custom_components/catalog_editor`) y añádala en *Configuración →
   Dispositivos y servicios*.
2. Pide el **identificador de cliente de una aplicación OAuth de GitHub** (véase más abajo). Es público
   (con el device flow no hace falta ningún secreto). También pregunta a qué **catálogos
   suscribirse** (equipos, suplementos, parámetros, tests de agua, árboles, objetos;
   todos por defecto);
   cámbielos después en el menú *Configure* de la integración, que la recarga.
   Un catálogo al que no está suscrito ni se descarga ni se puede editar.
3. Añada la tarjeta a un panel: `type: custom:catalog-editor-card`. La
   integración la sirve y la carga por sí misma, no hay nada que añadir a los
   recursos y no hay ningún paso de compilación.

El editor funciona **por sí solo**: descarga los catálogos que edita (equipos,
suplementos, parámetros) en el **pack compartido**
(`<config>/reeftech_catalog/pack/<section>/`) la primera vez que abre la tarjeta
(botón *Download*), y el botón *Check for updates* obtiene una versión más reciente.
Cuando está instalada una integración que lee el mismo catálogo (`maintenance_hub`,
`reef_maintenance`, `redsea`, `reeftank`), comparten ese pack: una sola descarga para
todos, y una actualización la ven todas.

### La aplicación OAuth de GitHub

Solo hace falta para proponer entradas al catálogo (la edición en local funciona sin ella).
Cree la aplicación en un minuto:

1. Abra <https://github.com/settings/applications/new> (inicie sesión en GitHub).
2. *Application name*: lo que quiera (por ejemplo `Catalog editor`). *Homepage URL* y
   *Authorization callback URL*: cualquier dirección, por ejemplo
   `https://github.com/Elwinmage/catalog-editor`; no se usan.
3. Marque **Enable Device Flow** y después **Register application**.
4. Copie el **Client ID** de la página siguiente (no hace falta ningún secreto) en la
   integración (en la configuración inicial, o más tarde eliminándola y volviendo a añadirla).

Después, *Connect to GitHub* en la tarjeta: recibe un código que debe escribir en una página de GitHub.
El editor solo pide el permiso `public_repo`: hace un fork del catálogo, sube una
rama del fork y abre la pull request. El token se queda en el almacenamiento de Home Assistant
(`.storage/catalog_editor`).

## Cómo funciona

- El **formulario** de cada tipo de entrada se genera a partir de los JSON Schemas
  publicados con las versiones del catálogo (`schema.zip`), así que un campo nuevo del
  catálogo aparece aquí sin una nueva versión del editor ni de la tarjeta.
- Un borrador se comprueba con las **mismas reglas que la CI del catálogo**: lo que el editor
  acepta es lo que acepta la CI. Cada repositorio de catálogo es dueño de sus reglas y
  las copia aquí con su `sync_client.py` (`catalog_rules.py` desde
  reeftech-catalog, `house_catalog_rules.py` desde house-catalog,
  `reeftank_catalog_rules.py` desde reeftank-catalog); `rules.py` elige las
  de un tipo de entrada.
- El cliente de catálogo solo conoce las secciones de reeftech-catalog. Otro
  catálogo se describe a sí mismo (repositorio, secciones, estructura) en un módulo que copia
  aquí (`house_catalog_sections.py`, `reeftank_catalog_sections.py`), que
  `catalogs.py` declara al cliente: una nueva sección de ese catálogo normalmente
  solo necesita aquí sus traducciones.
- reeftank-catalog publica **una sola versión para todas sus especies** (lo que lee la
  integración reeftank), no una por sección: `reeftank_pack.py` divide su
  manifiesto en las secciones del editor (peces, corales, plantas,
  invertebrados) y lee sus JSON Schemas del `schema.zip` de esa
  versión.
- Los catálogos se eligen en una **lista desplegable**, cada uno seguido de su familia:
  *(reeftech)*, *(reeftank)* o *(house view)*.
- **Foto de un pez y su animación** (reeftank): un pez no tiene imagen que
  subir; una foto (vista lateral, cabeza a la derecha, fondo liso magenta o verde)
  se convierte en el atlas *degradado* que reproduce la integración reeftank
  (`swim`, `idle`, `turn`; el mismo código que `scripts/still_atlas.py` de
  reeftank-catalog, copiado aquí como `reeftank_catalog_still.py`). La foto
  procede de un modelo de imagen, con el **prompt fijo y versionado** de
  reeftank-catalog (`prompts/still_photo.json`) y **su propia clave de API**, o
  de su propia foto (indique entonces su autor y su licencia). *Show the prompt*
  permite usar a mano cualquier otra herramienta de imagen. La foto se comprueba primero (fondo
  liso, pez entero, suficientemente grande). La entrada registra de dónde procede
  (`source`: `ai-generated` y el modelo, o `photo`, autor, licencia), y
  la pull request contiene el atlas y su miniatura, **nunca la foto**. Una
  especie con una animación real hecha a partir de vídeos no se sustituye, salvo que usted lo
  indique. *Play the animation* abre junto al formulario un panel que repite una secuencia:
  `stay`, `swim`, `turn`, y de nuevo `turn` dibujado en espejo (para que el pez mire hacia
  donde empezó), y vuelta a empezar. Reproduce la animación que tiene la entrada, o la
  recién construida, sobre un fondo de agua, oscuro o claro.
- **Foto de una planta, y repetir hasta que convenza**: una planta tiene una sola
  imagen (un ejemplar apoyado en la parte inferior de un marco cuadrado, clip `still`),
  hecha con el prompt de plantas de reeftank-catalog (`prompts/still_plant.json`;
  la forma de la planta depende de su zona, así que elija primero la zona; el código
  es `reeftank_catalog_plant.py`). Una planta se pide sobre un fondo **magenta**:
  el verde es solo para las especies listadas en `species_keys` (plantas rojas, rosas o
  moradas), porque una planta verde sobre fondo verde se recorta con él y queda
  gris. Tras cada generación, la tarjeta muestra la imagen recibida **junto a la
  misma imagen una vez quitado el fondo**, sobre un damero, para que una planta
  gris o recortada se vea antes de construir nada, con el resultado de las
  comprobaciones automáticas. Después, *Keep it* construye la imagen, o *Try again* vuelve a pedirla
  al modelo de imagen, **sobre el mismo fondo o sobre el otro** (elegir el
  verde para una planta que no está en la lista muestra una advertencia). Los intentos de la
  sesión quedan como miniaturas para comparar y volver a uno de ellos. Una entrada que
  ya tiene imagen la muestra en la parte superior del panel, encima de los intentos, para
  comparar, y ofrece *Regenerate the picture*; nada cambia en la entrada
  hasta que la nueva imagen esté construida y la entrada guardada.
  Elija el proveedor (Google Gemini, OpenAI o Cloudflare Workers AI, cuya clave se escribe `<account id>:<API token>` y que tiene una cuota diaria gratuita; otro es una función en
  `image_providers.py`), la clave y, si quiere, un modelo en las **opciones** de
  la integración. La clave se queda en la entrada de configuración y nunca se devuelve a
  la tarjeta.
- Un **color** de una entrada (árboles, objetos) se elige o se escribe como `#rrggbb`.
- Las imágenes se normalizan (WebP transparente, 512 px y 128 px, límites de tamaño).
- El editor lee él mismo el pack compartido y la capa de usuario compartida, así que ve
  la misma vista fusionada que las integraciones. Un consumidor demasiado antiguo para una nueva versión
  conserva su propia copia del pack anterior.
- **Save** escribe la entrada en la capa de usuario compartida por las integraciones: utilizable
  de inmediato. Una entrada del catálogo se edita como una sobrescritura local; la sobrescritura
  conserva su imagen salvo que se suba una nueva.
- **Propose to the catalog** (requiere certificar que toda imagen es suya,
  CC BY 4.0) hace un commit con la entrada y abre una pull request desde
  su fork. Guardar de nuevo mientras la pull request está abierta le añade un commit.
  Una vez fusionada y publicada, su copia local se elimina automáticamente cuando
  es idéntica a la del catálogo (si no, se queda; elimínela a mano).
- Una pull request va al **repositorio del catálogo** de su entrada.
  *Propose all my entries* abre por tanto una pull request por repositorio
  cuando sus entradas pertenecen a ambos.
- La lista de sus pull requests está filtrada: **Open** (por defecto), **Merged**
  (aún no en una versión), **In the catalog** (publicadas) y **All**; las pull requests
  rechazadas (cerradas) solo aparecen en *All*, con una insignia.

## API (solo administradores)

Comandos websocket `catalog_editor/…`: `catalogs`, `refresh`, `form`, `entries`,
`entry`, `suggest_id`, `validate`, `save`, `delete`, `github_status`,
`github_login`, `github_login_poll`, `github_logout`, `contribute`,
`contributions`, y para la foto de un pez o de una planta `image_status`, `image_prompt`,
`image_generate`, `image_build`. Las imágenes se suben con
`POST /api/catalog_editor/image` (campo multipart `file`); la respuesta
lleva un `token` que se pasa a `validate` / `save`. Una foto de una especie se
sube con `POST /api/catalog_editor/photo` (campos `file`, `key` opcional);
`image_build` convierte la foto en un atlas y responde con un `token` que se pasa
a `validate` / `save` como `atlas`.

## Archivos sincronizados

`custom_components/catalog_editor/catalog_pack.py`,
`catalog_runtime.py` y `catalog_rules.py` son **copias** hechas por
`scripts/sync_client.py` del repositorio del catálogo, igual que
`house_catalog_*.py` y `reeftank_catalog_*.py` (incluido el código de atlas
`reeftank_catalog_still.py`; cada uno desde su propio
repositorio). No los edite aquí.

## Desarrollo

```
pip install -r requirements.txt
ruff check . && ruff format --check .
pyright custom_components/catalog_editor tests
pytest --cov=custom_components --cov-fail-under=100
cd tests/js && npm install && node --test   # la tarjeta, en jsdom
```

## Licencia

Código: véase el repositorio del catálogo. Las imágenes aportadas al catálogo se
publican bajo CC BY 4.0 y deben ser suyas.
