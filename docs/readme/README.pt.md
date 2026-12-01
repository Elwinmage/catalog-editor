<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../../custom_components/catalog_editor/brand/dark_logo.png">
    <img src="../../custom_components/catalog_editor/brand/logo.png" alt="Catalog editor" width="420">
  </picture>
</p>

# Catalog editor
> <a href="https://elwinmage.github.io/elwintech/pt/"><img src="https://raw.githubusercontent.com/Elwinmage/elwintech/main/assets/icones/ha-house-view-component.webp" height="24" align="absmiddle" alt="ElwinTech" /></a> Faz parte do [**ElwinTech**](https://elwinmage.github.io/elwintech/pt/) — toda a casa no Home Assistant, com a sua vista 3D animada: edifício, água, aquário, manutenção e infraestrutura.

[![GH-release](https://img.shields.io/github/v/release/Elwinmage/catalog-editor.svg?style=flat-square)](https://github.com/Elwinmage/catalog-editor/releases)
[![GH-last-commit](https://img.shields.io/github/last-commit/Elwinmage/catalog-editor.svg?style=flat-square)](https://github.com/Elwinmage/catalog-editor/commits/main)
[![CI](https://img.shields.io/github/actions/workflow/status/Elwinmage/catalog-editor/ci.yml?branch=main&style=flat-square&label=CI)](https://github.com/Elwinmage/catalog-editor/actions/workflows/ci.yml)
[![Marketplace Badge](https://img.shields.io/badge/Marketplace-Custom-41BDF5.svg?style=flat-square)](https://github.com/Elwinmage/catalog-editor)

**Idiomas disponíveis:**
[<img src="https://flagcdn.com/48x36/fr.png" width="24" height="18" alt="Français" />](README.fr.md)
[<img src="https://flagcdn.com/48x36/gb.png" width="24" height="18" alt="English" />](../../README.md)
[<img src="https://flagcdn.com/48x36/es.png" width="24" height="18" alt="Español" />](README.es.md)
[<img src="https://flagcdn.com/48x36/de.png" width="24" height="18" alt="Deutsch" />](README.de.md)
[<img src="https://flagcdn.com/48x36/pl.png" width="24" height="18" alt="Polski" />](README.pl.md)
[<img src="https://flagcdn.com/48x36/pt.png" width="24" height="18" alt="Português" />](README.pt.md)
[<img src="https://flagcdn.com/48x36/it.png" width="24" height="18" alt="Italiano" />](README.it.md)
[<img src="https://flagcdn.com/48x36/nl.png" width="24" height="18" alt="Nederlands" />](README.nl.md)

Uma integração do Home Assistant para acrescentar e editar, a partir da interface, as entradas do
[catálogo ReefTech](https://github.com/Elwinmage/reeftech-catalog) (equipamentos,
suplementos, parâmetros, testes de água), do
[catálogo da casa](https://github.com/Elwinmage/house-catalog) (árvores e objetos
da vista da casa) e as espécies do
[catálogo reeftank](https://github.com/Elwinmage/reeftank-catalog) (peixes,
corais, plantas, invertebrados), com o envio de imagens incluído
(as imagens de uma espécie são um atlas construído pelas ferramentas do seu catálogo:
o editor edita a sua descrição).

Uma entrada que guarda é escrita na **camada de utilizador partilhada por todas as integrações
que leem o catálogo** (`<config>/reeftech_catalog/user/<section>/`): pode ser
usada de imediato, sem esperar por uma versão. Contribuí-la para o próprio
catálogo (um pull request) vem por acréscimo.

> A interface da integração e do cartão existe em inglês e em francês. Os nomes dos botões e dos menus são citados aqui em inglês, tal como aparecem.

<p align="center">
  <img src="../guide/img/en/02-home.png" alt="O cartão do editor de catálogos: a lista de entradas de um catálogo" width="640">
</p>

## Guia do utilizador

Um guia passo a passo com capturas de ecrã (instalar, descarregar um catálogo, encontrar e editar uma entrada, os três níveis de representação de um peixe, foto e animação, propor ao catálogo, acompanhar os seus pull requests):

[<img src="https://flagicons.lipis.dev/flags/4x3/gb.svg" width="5%" alt="English" title="English"/>](../guide/guide.en.md) [<img src="https://flagicons.lipis.dev/flags/4x3/fr.svg" width="5%" alt="Français" title="Français"/>](../guide/guide.fr.md) [<img src="https://flagicons.lipis.dev/flags/4x3/de.svg" width="5%" alt="Deutsch" title="Deutsch"/>](../guide/guide.de.md) [<img src="https://flagicons.lipis.dev/flags/4x3/es.svg" width="5%" alt="Español" title="Español"/>](../guide/guide.es.md) [<img src="https://flagicons.lipis.dev/flags/4x3/it.svg" width="5%" alt="Italiano" title="Italiano"/>](../guide/guide.it.md) [<img src="https://flagicons.lipis.dev/flags/4x3/nl.svg" width="5%" alt="Nederlands" title="Nederlands"/>](../guide/guide.nl.md) [<img src="https://flagicons.lipis.dev/flags/4x3/pl.svg" width="5%" alt="Polski" title="Polski"/>](../guide/guide.pl.md) [<img src="https://flagicons.lipis.dev/flags/4x3/pt.svg" width="5%" alt="Português" title="Português"/>](../guide/guide.pt.md)

## Instalação

1. Instale a integração (repositório personalizado do HACS, ou copie
   `custom_components/catalog_editor`) e adicione-a em *Configuração →
   Dispositivos & serviços*.
2. Pede o **ID de cliente de uma aplicação OAuth do GitHub** (ver abaixo). É público
   (com o device flow não é preciso nenhum segredo). Pergunta também quais os **catálogos
   a subscrever** (equipamentos, suplementos, parâmetros, testes de água, árvores, objetos;
   todos por omissão);
   altere-os mais tarde no menu *Configure* da integração, que a recarrega.
   Um catálogo que não subscreveu não é descarregado nem editável.
3. Adicione o cartão a um painel: `type: custom:catalog-editor-card`. A
   integração serve-o e carrega-o sozinha, nada a acrescentar aos
   recursos, e não há nenhum passo de compilação.

O editor funciona **sozinho**: descarrega os catálogos que edita (equipamentos,
suplementos, parâmetros) para o **pack partilhado**
(`<config>/reeftech_catalog/pack/<section>/`) da primeira vez que abre o cartão
(botão *Download*), e o botão *Check for updates* vai buscar uma versão mais recente.
Quando está instalada uma integração que lê o mesmo catálogo (`maintenance_hub`,
`reef_maintenance`, `redsea`, `reeftank`), partilham esse pack: um único download para
todos, e uma atualização é vista por todas.

### A aplicação OAuth do GitHub

Só é necessária para propor entradas ao catálogo (a edição local funciona sem ela).
Crie a aplicação num minuto:

1. Abra <https://github.com/settings/applications/new> (inicie sessão no GitHub).
2. *Application name*: o que quiser (por exemplo `Catalog editor`). *Homepage URL* e
   *Authorization callback URL*: um endereço qualquer, por exemplo
   `https://github.com/Elwinmage/catalog-editor`; não são usados.
3. Assinale **Enable Device Flow** e depois **Register application**.
4. Copie o **Client ID** da página seguinte (não é preciso nenhum segredo) para a
   integração (na configuração, ou mais tarde removendo-a e adicionando-a de novo).

Depois, *Connect to GitHub* no cartão: recebe um código para escrever numa página do GitHub.
O editor pede apenas o âmbito `public_repo`: faz um fork do catálogo, envia um
ramo do fork e abre o pull request. O token fica no armazenamento do Home Assistant
(`.storage/catalog_editor`).

## Como funciona

- O **formulário** de cada tipo de entrada é gerado a partir dos JSON Schemas
  publicados com as versões do catálogo (`schema.zip`), pelo que um campo novo do
  catálogo aparece aqui sem uma nova versão do editor nem do cartão.
- Um rascunho é verificado com as **mesmas regras da CI do catálogo**: o que o editor
  aceita é o que a CI aceita. Cada repositório de catálogo é dono das suas regras e
  copia-as para aqui com o seu `sync_client.py` (`catalog_rules.py` do
  reeftech-catalog, `house_catalog_rules.py` do house-catalog,
  `reeftank_catalog_rules.py` do reeftank-catalog); `rules.py` escolhe as
  de um tipo de entrada.
- O cliente de catálogo só conhece as secções do reeftech-catalog. Outro
  catálogo descreve-se a si próprio (repositório, secções, estrutura) num módulo que copia
  para aqui (`house_catalog_sections.py`, `reeftank_catalog_sections.py`), que
  `catalogs.py` declara ao cliente: uma nova secção desse catálogo normalmente
  só precisa aqui das suas traduções.
- O reeftank-catalog publica **uma única versão para todas as suas espécies** (o que a
  integração reeftank lê), e não uma por secção: `reeftank_pack.py` divide o seu
  manifesto pelas secções do editor (peixes, corais, plantas,
  invertebrados) e lê os respetivos JSON Schemas do `schema.zip` dessa
  versão.
- Os catálogos são escolhidos numa **lista pendente**, cada um seguido da sua família:
  *(reeftech)*, *(reeftank)* ou *(house view)*.
- **Foto de um peixe e a sua animação** (reeftank): um peixe não tem imagem para
  enviar; uma foto (vista de lado, cabeça para a direita, fundo liso magenta ou verde)
  é transformada no atlas *degradado* que a integração reeftank reproduz
  (`swim`, `idle`, `turn`; o mesmo código de `scripts/still_atlas.py` do
  reeftank-catalog, copiado para aqui como `reeftank_catalog_still.py`). A foto
  vem de um modelo de imagem, com o **prompt fixo e versionado** do
  reeftank-catalog (`prompts/still_photo.json`) e **a sua própria chave de API**, ou
  da sua própria foto (indique então o autor e a licença). *Show the prompt*
  permite usar à mão qualquer outra ferramenta de imagem. A foto é verificada primeiro (fundo
  liso, peixe inteiro, suficientemente grande). A entrada regista a proveniência
  (`source`: `ai-generated` e o modelo, ou `photo`, autor, licença), e
  o pull request contém o atlas e a sua miniatura, **nunca a foto**. Uma
  espécie com uma animação real feita a partir de vídeos não é substituída, a menos que o
  peça. *Play the animation* abre ao lado do formulário um painel que repete uma sequência:
  `stay`, `swim`, `turn`, depois `turn` de novo, desenhado em espelho (para que o peixe fique virado
  para onde começou), e assim sucessivamente. Reproduz a animação da entrada, ou a que
  acabou de ser construída, sobre um fundo de água, escuro ou claro.
- **Foto de uma planta, e tentar de novo até servir**: uma planta tem uma única
  imagem (um exemplar assente na base de uma moldura quadrada, clip `still`),
  feita a partir do prompt de plantas do reeftank-catalog (`prompts/still_plant.json`;
  a forma da planta vem da sua zona, por isso escolha primeiro a zona; o código
  é `reeftank_catalog_plant.py`). Uma planta é pedida sobre um fundo **magenta**:
  o verde é só para as espécies listadas em `species_keys` (plantas vermelhas, rosa ou
  roxas), porque uma planta verde sobre fundo verde é recortada com ele e fica
  cinzenta. Após cada geração, o cartão mostra a imagem recebida **ao lado da
  mesma imagem depois de retirado o fundo**, sobre um xadrez, para que uma planta
  cinzenta ou comida seja vista antes de se construir seja o que for, com o resultado das
  verificações automáticas. Depois, *Keep it* constrói a imagem, ou *Try again* volta a pedi-la
  ao modelo de imagem, **sobre o mesmo fundo ou sobre o outro** (escolher o
  verde para uma planta que não está listada mostra um aviso). As tentativas da
  sessão ficam como miniaturas para comparar e voltar a uma delas. Uma entrada que
  já tem imagem mostra-a no topo do painel, por cima das tentativas, para
  comparar, e propõe *Regenerate the picture*; nada muda na entrada
  até a nova imagem estar construída e a entrada guardada.
  Escolha o fornecedor (Google Gemini, OpenAI ou Cloudflare Workers AI, cuja chave se escreve `<account id>:<API token>` e que tem uma quota diária gratuita; outro é uma função em
  `image_providers.py`), a chave e, se quiser, um modelo nas **opções** da
  integração. A chave fica na entrada de configuração e nunca é devolvida ao
  cartão.
- Uma **cor** de uma entrada (árvores, objetos) é escolhida ou escrita como `#rrggbb`.
- As imagens são normalizadas (WebP transparente, 512 px e 128 px, limites de tamanho).
- O editor lê ele próprio o pack partilhado e a camada de utilizador partilhada, pelo que vê
  a mesma vista fundida que as integrações. Um consumidor demasiado antigo para uma nova versão
  mantém a sua própria cópia do pack anterior.
- **Save** escreve a entrada na camada de utilizador partilhada pelas integrações: utilizável
  de imediato. Uma entrada do catálogo é editada como substituição local; a substituição
  mantém a sua imagem, a menos que seja enviada uma nova.
- **Propose to the catalog** (exige certificar que qualquer imagem é sua,
  CC BY 4.0) faz um commit com a entrada e abre um pull request a partir do
  seu fork. Guardar de novo enquanto o pull request está aberto acrescenta-lhe um commit.
  Depois de fundido e publicado, a sua cópia local é removida automaticamente quando
  é idêntica à do catálogo (caso contrário fica; elimine-a à mão).
- Um pull request vai para o **repositório do catálogo** da sua entrada.
  *Propose all my entries* abre, portanto, um pull request por repositório
  quando as suas entradas pertencem a ambos.
- A lista dos seus pull requests é filtrada: **Open** (por omissão), **Merged**
  (ainda não numa versão), **In the catalog** (publicados) e **All**; os pull requests
  recusados (fechados) só aparecem em *All*, com um distintivo.

## API (apenas administradores)

Comandos websocket `catalog_editor/…`: `catalogs`, `refresh`, `form`, `entries`,
`entry`, `suggest_id`, `validate`, `save`, `delete`, `github_status`,
`github_login`, `github_login_poll`, `github_logout`, `contribute`,
`contributions`, e para a foto de um peixe ou de uma planta `image_status`, `image_prompt`,
`image_generate`, `image_build`. As imagens são enviadas com
`POST /api/catalog_editor/image` (campo multipart `file`); a resposta
traz um `token` a passar a `validate` / `save`. Uma foto de uma espécie é
enviada com `POST /api/catalog_editor/photo` (campos `file`, `key` opcional);
`image_build` transforma a foto num atlas e responde com um `token` a passar
a `validate` / `save` como `atlas`.

## Ficheiros sincronizados

`custom_components/catalog_editor/catalog_pack.py`,
`catalog_runtime.py` e `catalog_rules.py` são **cópias** feitas por
`scripts/sync_client.py` do repositório do catálogo, tal como
`house_catalog_*.py` e `reeftank_catalog_*.py` (incluindo o código do atlas
`reeftank_catalog_still.py`; cada um a partir do seu próprio
repositório). Não os edite aqui.

## Desenvolvimento

```
pip install -r requirements.txt
ruff check . && ruff format --check .
pyright custom_components/catalog_editor tests
pytest --cov=custom_components --cov-fail-under=100
cd tests/js && npm install && node --test   # o cartão, em jsdom
```

## Licença

Código: ver o repositório do catálogo. As imagens contribuídas para o catálogo são
publicadas sob CC BY 4.0 e têm de ser suas.
