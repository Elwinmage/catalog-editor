<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../../custom_components/catalog_editor/brand/dark_logo.png">
    <img src="../../custom_components/catalog_editor/brand/logo.png" alt="Catalog editor" width="420">
  </picture>
</p>

# Catalog editor
> <a href="https://elwinmage.github.io/elwintech/pl/"><img src="https://raw.githubusercontent.com/Elwinmage/elwintech/main/assets/icones/ha-house-view-component.webp" height="24" align="absmiddle" alt="ElwinTech" /></a> Część [**ElwinTech**](https://elwinmage.github.io/elwintech/pl/) — cały dom w Home Assistant, z animowanym widokiem 3D: budynek, woda, akwarium, konserwacja i infrastruktura.

[![GH-release](https://img.shields.io/github/v/release/Elwinmage/catalog-editor.svg?style=flat-square)](https://github.com/Elwinmage/catalog-editor/releases)
[![GH-last-commit](https://img.shields.io/github/last-commit/Elwinmage/catalog-editor.svg?style=flat-square)](https://github.com/Elwinmage/catalog-editor/commits/main)
[![CI](https://img.shields.io/github/actions/workflow/status/Elwinmage/catalog-editor/ci.yml?branch=main&style=flat-square&label=CI)](https://github.com/Elwinmage/catalog-editor/actions/workflows/ci.yml)
[![Marketplace Badge](https://img.shields.io/badge/Marketplace-Custom-41BDF5.svg?style=flat-square)](https://github.com/Elwinmage/catalog-editor)

**Dostępne języki:**
[<img src="https://flagcdn.com/48x36/fr.png" width="24" height="18" alt="Français" />](README.fr.md)
[<img src="https://flagcdn.com/48x36/gb.png" width="24" height="18" alt="English" />](../../README.md)
[<img src="https://flagcdn.com/48x36/es.png" width="24" height="18" alt="Español" />](README.es.md)
[<img src="https://flagcdn.com/48x36/de.png" width="24" height="18" alt="Deutsch" />](README.de.md)
[<img src="https://flagcdn.com/48x36/pl.png" width="24" height="18" alt="Polski" />](README.pl.md)
[<img src="https://flagcdn.com/48x36/pt.png" width="24" height="18" alt="Português" />](README.pt.md)
[<img src="https://flagcdn.com/48x36/it.png" width="24" height="18" alt="Italiano" />](README.it.md)
[<img src="https://flagcdn.com/48x36/nl.png" width="24" height="18" alt="Nederlands" />](README.nl.md)

Integracja Home Assistant do dodawania i edytowania z poziomu interfejsu wpisów
[katalogu ReefTech](https://github.com/Elwinmage/reeftech-catalog) (wyposażenie,
suplementy, parametry, testy wody),
[katalogu domu](https://github.com/Elwinmage/house-catalog) (drzewa i obiekty
widoku domu) oraz gatunków z
[katalogu reeftank](https://github.com/Elwinmage/reeftank-catalog) (ryby,
koralowce, rośliny, bezkręgowce), łącznie z przesyłaniem obrazów
(obrazy gatunku to atlas budowany przez narzędzia jego katalogu:
edytor edytuje jego opis).

Zapisany wpis trafia do **warstwy użytkownika współdzielonej przez wszystkie integracje
czytające katalog** (`<config>/reeftech_catalog/user/<section>/`): można go
używać od razu, bez czekania na wydanie. Przekazanie go do samego
katalogu (pull request) to krok dodatkowy.

> Interfejs integracji i karty jest dostępny po angielsku i po francusku. Nazwy przycisków i menu są tu podane po angielsku, tak jak się wyświetlają.

<p align="center">
  <img src="../guide/img/en/02-home.png" alt="Karta edytora katalogów: lista wpisów katalogu" width="640">
</p>

## Przewodnik użytkownika

Przewodnik krok po kroku ze zrzutami ekranu (instalacja, pobranie katalogu, wyszukanie i edycja wpisu, trzy poziomy renderowania ryby, zdjęcie i animacja, zgłoszenie do katalogu, śledzenie swoich pull requestów):

[<img src="https://flagicons.lipis.dev/flags/4x3/gb.svg" width="5%" alt="English" title="English"/>](../guide/guide.en.md) [<img src="https://flagicons.lipis.dev/flags/4x3/fr.svg" width="5%" alt="Français" title="Français"/>](../guide/guide.fr.md) [<img src="https://flagicons.lipis.dev/flags/4x3/de.svg" width="5%" alt="Deutsch" title="Deutsch"/>](../guide/guide.de.md) [<img src="https://flagicons.lipis.dev/flags/4x3/es.svg" width="5%" alt="Español" title="Español"/>](../guide/guide.es.md) [<img src="https://flagicons.lipis.dev/flags/4x3/it.svg" width="5%" alt="Italiano" title="Italiano"/>](../guide/guide.it.md) [<img src="https://flagicons.lipis.dev/flags/4x3/nl.svg" width="5%" alt="Nederlands" title="Nederlands"/>](../guide/guide.nl.md) [<img src="https://flagicons.lipis.dev/flags/4x3/pl.svg" width="5%" alt="Polski" title="Polski"/>](../guide/guide.pl.md) [<img src="https://flagicons.lipis.dev/flags/4x3/pt.svg" width="5%" alt="Português" title="Português"/>](../guide/guide.pt.md)

## Instalacja

1. Zainstaluj integrację (niestandardowe repozytorium HACS albo skopiuj
   `custom_components/catalog_editor`) i dodaj ją w *Ustawienia →
   Urządzenia oraz usługi*.
2. Prosi o **identyfikator klienta aplikacji OAuth GitHub** (patrz niżej). Jest publiczny
   (przy device flow nie potrzeba żadnego sekretu). Pyta też, które **katalogi
   subskrybować** (wyposażenie, suplementy, parametry, testy wody, drzewa, obiekty;
   domyślnie wszystkie);
   zmienisz to później w menu *Configure* integracji, które ją przeładowuje.
   Katalog, którego nie subskrybujesz, nie jest pobierany ani edytowalny.
3. Dodaj kartę do pulpitu: `type: custom:catalog-editor-card`.
   Integracja sama ją serwuje i ładuje, nie trzeba niczego dodawać do
   zasobów i nie ma żadnego kroku budowania.

Edytor działa **samodzielnie**: pobiera katalogi, które edytuje (wyposażenie,
suplementy, parametry), do **wspólnego packa**
(`<config>/reeftech_catalog/pack/<section>/`) przy pierwszym otwarciu karty
(przycisk *Download*), a przycisk *Check for updates* pobiera nowsze wydanie.
Gdy zainstalowana jest integracja czytająca ten sam katalog (`maintenance_hub`,
`reef_maintenance`, `redsea`, `reeftank`), współdzielą ten pack: jedno pobranie dla
wszystkich, a aktualizację widzą wszystkie.

### Aplikacja OAuth GitHub

Potrzebna tylko do zgłaszania wpisów do katalogu (edycja lokalna działa bez niej).
Aplikację utworzysz w minutę:

1. Otwórz <https://github.com/settings/applications/new> (zaloguj się do GitHuba).
2. *Application name*: dowolna (np. `Catalog editor`). *Homepage URL* i
   *Authorization callback URL*: dowolny adres, np.
   `https://github.com/Elwinmage/catalog-editor`; nie są używane.
3. Zaznacz **Enable Device Flow**, a następnie **Register application**.
4. Skopiuj **Client ID** z następnej strony (sekret nie jest potrzebny) do
   integracji (przy konfiguracji albo później, usuwając ją i dodając ponownie).

Potem *Connect to GitHub* w karcie: dostajesz kod do wpisania na stronie GitHuba.
Edytor prosi tylko o zakres `public_repo`: tworzy fork katalogu, wypycha
gałąź forka i otwiera pull request. Token pozostaje w magazynie Home Assistant
(`.storage/catalog_editor`).

## Jak to działa

- **Formularz** każdego rodzaju wpisu jest generowany z JSON Schemas
  publikowanych z wydaniami katalogu (`schema.zip`), więc nowe pole
  katalogu pojawia się tutaj bez nowej wersji edytora ani karty.
- Szkic jest sprawdzany **tymi samymi regułami co CI katalogu**: to, co edytor
  przyjmuje, przyjmuje też CI. Każde repozytorium katalogu ma własne reguły i
  kopiuje je tutaj swoim `sync_client.py` (`catalog_rules.py` z
  reeftech-catalog, `house_catalog_rules.py` z house-catalog,
  `reeftank_catalog_rules.py` z reeftank-catalog); `rules.py` wybiera te
  dla danego rodzaju wpisu.
- Klient katalogu zna tylko sekcje reeftech-catalog. Inny
  katalog opisuje sam siebie (repozytorium, sekcje, układ) w module, który kopiuje
  tutaj (`house_catalog_sections.py`, `reeftank_catalog_sections.py`), a który
  `catalogs.py` zgłasza klientowi: nowa sekcja tego katalogu zwykle
  wymaga tutaj tylko swoich tłumaczeń.
- reeftank-catalog publikuje **jedno wydanie dla wszystkich swoich gatunków** (to, co czyta
  integracja reeftank), a nie po jednym na sekcję: `reeftank_pack.py` dzieli jego
  manifest na sekcje edytora (ryby, koralowce, rośliny,
  bezkręgowce) i czyta ich JSON Schemas z `schema.zip` tego
  wydania.
- Katalogi wybiera się z **listy rozwijanej**, przy każdym podana jest jego rodzina:
  *(reeftech)*, *(reeftank)* lub *(house view)*.
- **Zdjęcie ryby i jej animacja** (reeftank): ryba nie ma obrazu do
  przesłania; zdjęcie (widok z boku, głowa w prawo, jednolite tło magenta lub zielone)
  jest zamieniane w *uproszczony* atlas odtwarzany przez integrację reeftank
  (`swim`, `idle`, `turn`; ten sam kod co `scripts/still_atlas.py` z
  reeftank-catalog, skopiowany tutaj jako `reeftank_catalog_still.py`). Zdjęcie
  pochodzi z modelu obrazów, ze **stałym, wersjonowanym promptem** z
  reeftank-catalog (`prompts/still_photo.json`) i **Twoim własnym kluczem API**, albo
  z Twojego własnego zdjęcia (podaj wtedy autora i licencję). *Show the prompt*
  pozwala ręcznie użyć dowolnego innego narzędzia do obrazów. Zdjęcie jest najpierw sprawdzane (jednolite
  tło, cała ryba, dostatecznie duża). Wpis zapisuje, skąd pochodzi
  (`source`: `ai-generated` i model albo `photo`, autor, licencja), a
  pull request zawiera atlas i jego miniaturę, **nigdy zdjęcie**. Gatunek
  z prawdziwą animacją zrobioną z filmów nie jest zastępowany, chyba że tak
  zdecydujesz. *Play the animation* otwiera obok formularza panel odtwarzający w pętli jedną sekwencję:
  `stay`, `swim`, `turn`, potem znów `turn` narysowany w lustrzanym odbiciu (aby ryba patrzyła
  w stronę, z której zaczęła), i od nowa. Odtwarza animację wpisu albo tę
  właśnie zbudowaną, na tle wody, ciemnym lub jasnym.
- **Zdjęcie rośliny i ponawianie, aż będzie dobre**: roślina ma jeden
  obraz (jeden okaz stojący na dole kwadratowej ramki, klip `still`),
  tworzony z promptu roślin z reeftank-catalog (`prompts/still_plant.json`;
  kształt rośliny wynika z jej strefy, więc najpierw wybierz strefę; kod
  to `reeftank_catalog_plant.py`). O roślinę prosi się na tle **magenta**:
  zielone jest tylko dla gatunków wymienionych w `species_keys` (rośliny czerwone, różowe lub
  fioletowe), bo zielona roślina na zielonym tle zostaje wycięta razem z nim i robi się
  szara. Po każdym generowaniu karta pokazuje otrzymany obraz **obok tego
  samego obrazu po usunięciu tła**, na szachownicy, tak aby szarą
  lub nadgryzioną roślinę było widać, zanim cokolwiek zostanie zbudowane, wraz z wynikiem
  automatycznych kontroli. Potem *Keep it* buduje obraz, a *Try again* ponownie pyta
  model obrazów, **na tym samym tle albo na drugim** (wybór
  zielonego dla rośliny spoza listy pokazuje ostrzeżenie). Próby z danej
  sesji zostają jako miniatury, żeby je porównać i wrócić do którejś z nich. Wpis, który
  ma już obraz, pokazuje go na górze panelu, nad próbami, do
  porównania, i proponuje *Regenerate the picture*; we wpisie nic się nie zmienia,
  dopóki nowy obraz nie zostanie zbudowany, a wpis zapisany.
  Wybierz dostawcę (Google Gemini, OpenAI lub Cloudflare Workers AI, którego klucz zapisuje się jako `<account id>:<API token>` i który ma darmowy limit dzienny; inny to funkcja w
  `image_providers.py`), klucz i, jeśli chcesz, model w **opcjach**
  integracji. Klucz pozostaje we wpisie konfiguracji i nigdy nie jest odsyłany do
  karty.
- **Kolor** wpisu (drzewa, obiekty) wybiera się lub wpisuje jako `#rrggbb`.
- Obrazy są normalizowane (przezroczysty WebP, 512 px i 128 px, limity rozmiaru).
- Edytor sam czyta wspólny pack i wspólną warstwę użytkownika, więc widzi
  ten sam scalony widok co integracje. Konsument zbyt stary na nowe wydanie
  zachowuje własną kopię poprzedniego packa.
- **Save** zapisuje wpis w warstwie użytkownika współdzielonej przez integracje: do użycia
  od razu. Wpis katalogu jest edytowany jako lokalne nadpisanie; nadpisanie
  zachowuje jego obraz, chyba że zostanie przesłany nowy.
- **Propose to the catalog** (wymaga oświadczenia, że każdy obraz jest Twój,
  CC BY 4.0) tworzy jeden commit z wpisem i otwiera pull request z
  Twojego forka. Ponowny zapis, gdy pull request jest otwarty, dodaje do niego commit.
  Po scaleniu i wydaniu Twoja lokalna kopia jest usuwana automatycznie, gdy
  jest identyczna z tą z katalogu (w przeciwnym razie zostaje; usuń ją ręcznie).
- Pull request trafia do **repozytorium katalogu** swojego wpisu.
  *Propose all my entries* otwiera więc po jednym pull requeście na repozytorium,
  gdy Twoje wpisy należą do obu.
- Lista Twoich pull requestów jest filtrowana: **Open** (domyślnie), **Merged**
  (jeszcze nie w wydaniu), **In the catalog** (wydane) i **All**; odrzucone
  (zamknięte) pull requesty widać tylko w *All*, z plakietką.

## API (tylko administratorzy)

Polecenia websocket `catalog_editor/…`: `catalogs`, `refresh`, `form`, `entries`,
`entry`, `suggest_id`, `validate`, `save`, `delete`, `github_status`,
`github_login`, `github_login_poll`, `github_logout`, `contribute`,
`contributions`, a dla zdjęcia ryby lub rośliny `image_status`, `image_prompt`,
`image_generate`, `image_build`. Obrazy przesyła się przez
`POST /api/catalog_editor/image` (pole multipart `file`); odpowiedź
zawiera `token` do przekazania do `validate` / `save`. Zdjęcie gatunku
przesyła się przez `POST /api/catalog_editor/photo` (pola `file`, opcjonalnie `key`);
`image_build` zamienia zdjęcie w atlas i odpowiada tokenem `token` do przekazania
do `validate` / `save` jako `atlas`.

## Pliki synchronizowane

`custom_components/catalog_editor/catalog_pack.py`,
`catalog_runtime.py` i `catalog_rules.py` to **kopie** tworzone przez
`scripts/sync_client.py` repozytorium katalogu, podobnie jak
`house_catalog_*.py` i `reeftank_catalog_*.py` (w tym kod atlasu
`reeftank_catalog_still.py`; każdy ze swojego własnego
repozytorium). Nie edytuj ich tutaj.

## Rozwój

```
pip install -r requirements.txt
ruff check . && ruff format --check .
pyright custom_components/catalog_editor tests
pytest --cov=custom_components --cov-fail-under=100
cd tests/js && npm install && node --test   # karta, w jsdom
```

## Licencja

Kod: zobacz repozytorium katalogu. Obrazy przekazane do katalogu są
publikowane na licencji CC BY 4.0 i muszą być Twoje.
