/*
 * Catalog editor card.
 *
 * A plain renderer: everything it shows (catalogs, entries, the fields of a
 * form, the verdict of the checks, the pull requests) comes from the websocket
 * commands of the catalog_editor integration, which reads the JSON
 * Schemas of the catalog. No build step, no dependency.
 */
(() => {
  "use strict";

  const DOMAIN = "catalog_editor";

  const TEXTS = {
    en: {
      title: "Catalog editor",
      catalog_equipment: "Equipment",
      catalog_supplements: "Supplements",
      catalog_parameters: "Parameters",
      catalog_water_tests: "Water tests",
      catalog_trees: "Trees",
      catalog_objects: "Objects",
      catalog_pond_fish: "Pond fish",
      catalog_fish: "Fish",
      catalog_corals: "Corals",
      catalog_invertebrates: "Invertebrates",
      catalog_plants: "Plants",
      origin_reeftech: "reeftech",
      origin_reeftank: "reeftank",
      origin_house: "house view",
      catalog_select: "Catalog",
      kind_task: "Tasks",
      kind_category: "Categories",
      kind_item: "Items",
      kind_supplement: "Supplements",
      kind_parameter: "Parameters",
      kind_water_test: "Water tests",
      kind_tree: "Trees",
      kind_object: "Objects",
      new: "New",
      search: "Search…",
      water_all: "All waters",
      water_marine: "Marine",
      water_freshwater: "Freshwater",
      water_brackish: "Brackish",
      back: "Back",
      empty: "Nothing here yet.",
      no_brand: "No brand",
      no_category: "No category",
      no_scope: "No scope",
      shared_tasks: "Shared",
      scope_aquarium: "Aquarium",
      scope_pool: "Pool",
      scope_home: "Home",
      not_installed: "This catalog is not downloaded yet.",
      download: "Download",
      refresh_catalog: "Check for updates",
      catalog_version: "Catalog",
      update_available: "update available",
      downloading: "Downloading…",
      no_schemas: "The schemas of this catalog are not available yet",
      source_pack: "catalog",
      source_builtin: "catalog",
      source_user: "yours",
      id: "Identifier",
      id_help: "Lower case letters, digits, - and _",
      overrides: "This entry comes from the catalog: saving it creates your own version.",
      picture: "Picture",
      picture_help: "Any picture: it is converted to a transparent WebP (512 px) and a thumbnail.",
      remove_picture: "Remove the picture",
      atlas_title: "Photo and animation",
      atlas_help: "A photo (side view, head to the right, flat magenta or green background) is enough for a simple animation. The photo itself is not sent to the catalog, only the animation built from it.",
      atlas_now_none: "This species has no picture yet.",
      atlas_now_degraded: "Its animation was made from a photo (it will be replaced by a real one built from videos).",
      atlas_now_real: "Its animation was made from videos: a photo does not replace it.",
      atlas_species: "Species in the prompt",
      atlas_background: "Background colour",
      atlas_prompt: "Show the prompt",
      atlas_prompt_help: "Use it with any image tool, then send the photo below.",
      atlas_generate: "Generate the photo",
      atlas_generating: "The image model is working…",
      atlas_not_configured: "To generate the photo, choose an image provider and enter your own API key in the options of the integration.",
      atlas_provider: "Image model",
      atlas_upload: "Or use your own photo",
      atlas_photo: "Photo",
      atlas_author: "Author of the photo",
      atlas_license: "License of the photo",
      atlas_force: "Use it anyway (ignore the checks)",
      atlas_build: "Keep it (build the animation)",
      atlas_retry_same: "Try again (same background)",
      atlas_retry_other: "Try again on a {key} background",
      atlas_regenerate: "Regenerate the picture",
      atlas_raw: "Picture received",
      atlas_current: "Current picture of the entry (to compare)",
      atlas_keyed: "Once the background is removed (checkerboard = transparent)",
      atlas_history: "Previous attempts (click to look again)",
      atlas_attempt: "Attempt {n}: {key} background",
      atlas_green_advice: "A green background turns a green plant grey: keep green for red, pink or purple plants.",
      atlas_help_plant: "A plant is one specimen on a flat magenta background (green only for red, pink or purple plants). Check the picture once its background is removed: a grey or eaten plant means trying again, on another background if needed. The photo itself is not sent to the catalog, only the picture built from it.",
      atlas_no_growth_form: "Choose the zone of the plant first.",
      atlas_building: "Building the animation…",
      atlas_ready: "Animation ready: it is attached when you save the entry.",
      atlas_play: "Play the animation",
      preview_title: "Animation preview",
      preview_close: "Close",
      preview_loading: "Loading the animation…",
      preview_degraded: "Degraded animation, made from a photo.",
      preview_real: "Animation made from videos.",
      preview_background: "Background",
      preview_water: "Water",
      preview_dark: "Dark",
      preview_light: "Light",
      clip_idle: "Stay (idle)",
      clip_swim: "Swim",
      clip_turn: "Turn",
      clip_still: "Picture",
      atlas_stale: "The identifier changed: build the animation again.",
      atlas_source_ai: "Generated by",
      atlas_source_photo: "Photo by",
      uploading: "Processing the picture…",
      no_alpha: "No transparent background",
      validate_ok: "Everything checks out.",
      errors: "To fix",
      copy: "Copy",
      copied: "Copied",
      warnings: "Warnings",
      save: "Save",
      saved: "Saved: usable at once by the integrations.",
      delete: "Delete my copy",
      deleted: "Deleted.",
      confirm_delete: "Delete your copy of this entry?",
      propose: "Save and propose to the catalog",
      attest: "I certify that any picture is my own work (or I hold the rights) and I agree to publish it under CC BY 4.0.",
      proposed: "Pull request opened",
      propose_all: "Propose all my entries",
      batch_help: "One pull request with one commit per entry, the entries others rely on first.",
      batch_none: "You have no entry of your own to propose.",
      batch_open: "already in the open pull request",
      batch_go: "Propose the selected entries",
      proposed_batch: "Pull request opened, entries:",
      proposed_update: "Added to your open pull request",
      github: "GitHub",
      connected_as: "Connected as",
      connect: "Connect to GitHub",
      disconnect: "Disconnect",
      connect_help: "Open the page below and type this code:",
      waiting: "Waiting for your confirmation on GitHub…",
      login_expired: "The code expired, try again.",
      login_denied: "GitHub login refused.",
      needs_github: "Connect to GitHub to propose entries to the catalog.",
      contributions: "Your pull requests",
      translate: "Translate",
      translate_hint: "Fill the empty languages with a machine translation (the text is sent to Google Translate, or MyMemory)",
      translate_done: "Machine translation: please check it.",
      translate_nothing: "Every language is already filled.",
      translate_empty: "Write a text first.",
      refresh: "Refresh",
      login_resume: "GitHub login expired: sign in again, your proposal will be sent right after.",
      icon_prefix: "The icon must start with",
      brand_known: "Same brand as",
      brand_use: "Use this spelling",
      state_open: "open",
      state_merged: "merged",
      state_closed: "closed",
      filter_open: "Open",
      filter_merged: "Merged",
      filter_released: "In the catalog",
      filter_all: "All",
      no_contributions: "No pull request in this view.",
      released: "in the catalog",
      add_item: "Add",
      remove: "Remove",
      other_languages: "Other languages",
      interval: "Every",
      seasonal: "Each year",
      unit: "Unit",
      default: "default",
      min: "min",
      max: "max",
      month: "Month",
      day: "Day",
      window_days: "Days before",
      invalid_json: "Not valid JSON",
      choose: "—",
      error: "Error",
    },
    fr: {
      title: "Éditeur de catalogue",
      catalog_equipment: "Équipements",
      catalog_supplements: "Suppléments",
      catalog_parameters: "Paramètres",
      catalog_water_tests: "Tests d'eau",
      catalog_trees: "Arbres",
      catalog_objects: "Objets",
      catalog_pond_fish: "Poissons de bassin",
      catalog_fish: "Poissons",
      catalog_corals: "Coraux",
      catalog_invertebrates: "Invertébrés",
      catalog_plants: "Plantes",
      origin_reeftech: "reeftech",
      origin_reeftank: "reeftank",
      origin_house: "vue maison",
      catalog_select: "Catalogue",
      kind_task: "Tâches",
      kind_category: "Catégories",
      kind_item: "Éléments",
      kind_supplement: "Suppléments",
      kind_parameter: "Paramètres",
      kind_water_test: "Tests d'eau",
      kind_tree: "Arbres",
      kind_object: "Objets",
      new: "Nouveau",
      search: "Rechercher…",
      water_all: "Tous types d'eau",
      water_marine: "Eau de mer",
      water_freshwater: "Eau douce",
      water_brackish: "Eau saumâtre",
      back: "Retour",
      empty: "Rien pour l'instant.",
      no_brand: "Sans marque",
      no_category: "Sans catégorie",
      no_scope: "Sans scope",
      shared_tasks: "Communes",
      scope_aquarium: "Aquarium",
      scope_pool: "Piscine",
      scope_home: "Maison",
      not_installed: "Ce catalogue n'est pas encore téléchargé.",
      download: "Télécharger",
      refresh_catalog: "Rechercher une mise à jour",
      catalog_version: "Catalogue",
      update_available: "mise à jour disponible",
      downloading: "Téléchargement…",
      no_schemas: "Les schémas de ce catalogue ne sont pas encore disponibles",
      source_pack: "catalogue",
      source_builtin: "catalogue",
      source_user: "à vous",
      id: "Identifiant",
      id_help: "Minuscules, chiffres, - et _",
      overrides: "Cet élément vient du catalogue : l'enregistrer crée votre propre version.",
      picture: "Image",
      picture_help: "Toute image : elle est convertie en WebP transparent (512 px) avec une miniature.",
      remove_picture: "Retirer l'image",
      atlas_title: "Photo et animation",
      atlas_help: "Une photo (vue de profil, tête à droite, fond uni magenta ou vert) suffit pour une animation simple. La photo elle-même n'est pas envoyée au catalogue, seulement l'animation construite à partir d'elle.",
      atlas_now_none: "Cette espèce n'a pas encore d'image.",
      atlas_now_degraded: "Son animation vient d'une photo (elle sera remplacée par une vraie, construite à partir de vidéos).",
      atlas_now_real: "Son animation vient de vidéos : une photo ne la remplace pas.",
      atlas_species: "Espèce dans le prompt",
      atlas_background: "Couleur du fond",
      atlas_prompt: "Afficher le prompt",
      atlas_prompt_help: "Utilisez-le avec n'importe quel outil d'images, puis envoyez la photo ci-dessous.",
      atlas_generate: "Générer la photo",
      atlas_generating: "Le modèle d'images travaille…",
      atlas_not_configured: "Pour générer la photo, choisissez un fournisseur d'images et saisissez votre propre clé API dans les options de l'intégration.",
      atlas_provider: "Modèle d'images",
      atlas_upload: "Ou utilisez votre propre photo",
      atlas_photo: "Photo",
      atlas_author: "Auteur de la photo",
      atlas_license: "Licence de la photo",
      atlas_force: "L'utiliser quand même (ignorer les contrôles)",
      atlas_build: "Garder (construire l'animation)",
      atlas_retry_same: "Réessayer (même fond)",
      atlas_retry_other: "Réessayer sur un fond {key}",
      atlas_regenerate: "Régénérer l'image",
      atlas_raw: "Image reçue",
      atlas_current: "Image actuelle de la fiche (pour comparer)",
      atlas_keyed: "Une fois le fond retiré (damier = transparent)",
      atlas_history: "Essais précédents (cliquer pour revoir)",
      atlas_attempt: "Essai {n} : fond {key}",
      atlas_green_advice: "Un fond vert rend une plante verte grise : réservez le vert aux plantes rouges, roses ou violettes.",
      atlas_help_plant: "Une plante est un seul spécimen sur fond uni magenta (vert seulement pour les plantes rouges, roses ou violettes). Vérifiez l'image une fois le fond retiré : une plante grise ou mangée demande un nouvel essai, sur un autre fond si besoin. La photo elle-même n'est pas envoyée au catalogue, seulement l'image construite à partir d'elle.",
      atlas_no_growth_form: "Choisissez d'abord la zone de la plante.",
      atlas_building: "Construction de l'animation…",
      atlas_ready: "Animation prête : elle est jointe à l'enregistrement de la fiche.",
      atlas_play: "Voir l'animation",
      preview_title: "Aperçu de l'animation",
      preview_close: "Fermer",
      preview_loading: "Chargement de l'animation…",
      preview_degraded: "Animation dégradée, faite à partir d'une photo.",
      preview_real: "Animation faite à partir de vidéos.",
      preview_background: "Fond",
      preview_water: "Eau",
      preview_dark: "Sombre",
      preview_light: "Clair",
      clip_idle: "Immobile (stay)",
      clip_swim: "Nage (swim)",
      clip_turn: "Demi-tour (turn)",
      clip_still: "Image",
      atlas_stale: "L'identifiant a changé : reconstruisez l'animation.",
      atlas_source_ai: "Générée par",
      atlas_source_photo: "Photo de",
      uploading: "Traitement de l'image…",
      no_alpha: "Pas de fond transparent",
      validate_ok: "Tout est en règle.",
      errors: "À corriger",
      copy: "Copier",
      copied: "Copié",
      warnings: "Avertissements",
      save: "Enregistrer",
      saved: "Enregistré : utilisable tout de suite par les intégrations.",
      delete: "Supprimer ma copie",
      deleted: "Supprimé.",
      confirm_delete: "Supprimer votre copie de cet élément ?",
      propose: "Enregistrer et proposer au catalogue",
      attest: "Je certifie que toute image est mon œuvre (ou que j'en détiens les droits) et j'accepte de la publier sous CC BY 4.0.",
      proposed: "Pull request ouverte",
      propose_all: "Tout proposer",
      batch_help: "Une seule pull request, un commit par élément, ceux dont les autres dépendent d'abord.",
      batch_none: "Vous n'avez aucun élément personnel à proposer.",
      batch_open: "déjà dans la pull request ouverte",
      batch_go: "Proposer les éléments sélectionnés",
      proposed_batch: "Pull request ouverte, éléments :",
      proposed_update: "Ajouté à votre pull request ouverte",
      github: "GitHub",
      connected_as: "Connecté en tant que",
      connect: "Se connecter à GitHub",
      disconnect: "Se déconnecter",
      connect_help: "Ouvrez la page ci-dessous et saisissez ce code :",
      waiting: "En attente de votre confirmation sur GitHub…",
      login_expired: "Le code a expiré, recommencez.",
      login_denied: "Connexion à GitHub refusée.",
      needs_github: "Connectez-vous à GitHub pour proposer des éléments au catalogue.",
      contributions: "Vos pull requests",
      translate: "Traduire",
      translate_hint: "Remplit les langues vides par une traduction automatique (le texte est envoyé à Google Traduction, ou MyMemory)",
      translate_done: "Traduction automatique : à relire.",
      translate_nothing: "Toutes les langues sont déjà remplies.",
      translate_empty: "Saisissez d'abord un texte.",
      refresh: "Actualiser",
      login_resume: "La connexion GitHub a expiré : reconnectez-vous, votre proposition sera envoyée juste après.",
      icon_prefix: "L'icône doit commencer par",
      brand_known: "Même marque que",
      brand_use: "Utiliser cette graphie",
      state_open: "ouverte",
      state_merged: "fusionnée",
      state_closed: "fermée",
      filter_open: "Ouvertes",
      filter_merged: "Fusionnées",
      filter_released: "Dans le catalogue",
      filter_all: "Toutes",
      no_contributions: "Aucune pull request dans cette vue.",
      released: "dans le catalogue",
      add_item: "Ajouter",
      remove: "Retirer",
      other_languages: "Autres langues",
      interval: "Tous les",
      seasonal: "Chaque année",
      unit: "Unité",
      default: "défaut",
      min: "min",
      max: "max",
      month: "Mois",
      day: "Jour",
      window_days: "Jours avant",
      invalid_json: "JSON invalide",
      choose: "—",
      error: "Erreur",
    },
  };

  const STYLE = `
    .split { display: flex; flex-wrap: wrap; gap: 16px; align-items: flex-start; }
    .split > .main { flex: 1 1 420px; min-width: 0; }
    .preview { flex: 1 1 320px; max-width: 460px; position: sticky; top: 8px; box-sizing: border-box; border: 1px solid var(--divider-color); border-radius: 12px; padding: 12px; }
    .preview .tiles { display: grid; gap: 10px; }
    .preview canvas { width: 100%; height: auto; border-radius: 8px; display: block; }
    .preview.bg-water canvas { background: linear-gradient(#2a7fb8, #0d3b66); }
    .preview.bg-dark canvas { background: #111; }
    .preview.bg-light canvas { background: #eee; }
    :host { display: block; }
    ha-card, .card { display: block; padding: 16px; box-sizing: border-box; }
    h2 { margin: 0 0 12px; font-size: 1.3em; font-weight: 500; }
    h3 { margin: 16px 0 8px; font-size: 1.05em; font-weight: 500; }
    .tabs { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 10px; }
    .tabs button, button.btn {
      border: 1px solid var(--divider-color); background: transparent; color: var(--primary-text-color);
      border-radius: 16px; padding: 6px 14px; cursor: pointer; font: inherit;
    }
    .tabs button.on, button.primary { background: var(--primary-color); color: var(--text-primary-color, #fff); border-color: var(--primary-color); }
    button:disabled { opacity: 0.5; cursor: default; }
    button.danger { color: var(--error-color); border-color: var(--error-color); }
    .row { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }
    .grow { flex: 1; min-width: 0; }
    input, select, textarea {
      font: inherit; color: var(--primary-text-color); background: var(--card-background-color);
      border: 1px solid var(--divider-color); border-radius: 6px; padding: 6px 8px; box-sizing: border-box; max-width: 100%;
    }
    input[type=text], input[type=search], input:not([type]), select, textarea { width: 100%; }
    .color { display: flex; gap: 8px; align-items: center; }
    .color input[type=color] { flex: none; width: 44px; height: 32px; padding: 0; border: none; background: none; cursor: pointer; }
    input[type=number] { width: 7em; }
    input[type=checkbox] { width: auto; }
    textarea { min-height: 5em; font-family: monospace; }
    .list { display: flex; flex-direction: column; margin-top: 8px; }
    .entry {
      display: flex; gap: 10px; align-items: center; padding: 8px 4px; cursor: pointer;
      border-bottom: 1px solid var(--divider-color); background: none; border-left: 0; border-right: 0; border-top: 0;
      color: inherit; font: inherit; text-align: left; width: 100%;
    }
    details.group { margin: 2px 0; }
    details.group > summary { cursor: pointer; padding: 6px 2px; font-weight: 500; }
    details.group details.group { margin-left: 14px; }
    details.group .entry { padding-left: 14px; }
    .entry img, .thumb { width: 40px; height: 40px; object-fit: contain; border-radius: 6px; background: var(--secondary-background-color); }
    .thumb.empty { display: inline-block; }
    .sub { color: var(--secondary-text-color); font-size: 0.85em; }
    .badge { border-radius: 10px; padding: 1px 8px; font-size: 0.75em; border: 1px solid var(--divider-color); color: var(--secondary-text-color); }
    .badge.user, .badge.open { color: var(--primary-color); border-color: var(--primary-color); }
    .auto { font-style: italic; border-style: dashed; }
    .badge.closed { color: var(--error-color); border-color: var(--error-color); }
    .badge.merged { color: var(--success-color, #43a047); border-color: var(--success-color, #43a047); }
    .field { margin: 10px 0; }
    .field > label, .label { display: block; font-weight: 500; margin-bottom: 3px; }
    .req { color: var(--error-color); }
    .help { color: var(--secondary-text-color); font-size: 0.82em; margin-top: 2px; }
    fieldset { border: 1px solid var(--divider-color); border-radius: 8px; margin: 6px 0; padding: 4px 10px 8px; }
    legend { color: var(--secondary-text-color); font-size: 0.9em; }
    .item { display: flex; gap: 8px; align-items: flex-start; margin: 6px 0; }
    .checks { display: flex; flex-wrap: wrap; gap: 4px 14px; }
    .checks label { font-weight: normal; display: flex; align-items: center; gap: 4px; }
    .msg { margin: 10px 0; padding: 8px 12px; border-radius: 8px; }
    .msg.error { background: var(--error-color); color: #fff; }
    .msg.info { background: var(--secondary-background-color); }
    .report ul { margin: 4px 0 8px 18px; padding: 0; }
    .report .bad { color: var(--error-color); }
    .report .warn { color: var(--warning-color, #ef6c00); }
    .report .good { color: var(--success-color, #43a047); }
    .msg, .report, .code, .sub, .help, .entry .grow { user-select: text; -webkit-user-select: text; cursor: text; }
    .msg.error { display: flex; gap: 8px; align-items: flex-start; }
    .msg.error .grow { flex: 1; }
    .code { font-size: 1.6em; letter-spacing: 0.15em; font-family: monospace; margin: 6px 0; }
    .actions { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 14px; align-items: center; }
    .picture { display: flex; gap: 12px; align-items: center; flex-wrap: wrap; }
    .atlas textarea { width: 100%; box-sizing: border-box; font-size: 0.85em; }
    .atlas label.sub { display: block; margin-top: 6px; }
    .atlas label.sub input[type=text], .atlas label.sub select { display: block; width: 100%; box-sizing: border-box; }
    .picture img { width: 96px; height: 96px; object-fit: contain; background: var(--secondary-background-color); border-radius: 8px; }
    .picture.compare img { width: 160px; height: 160px; }
    .picture.compare figure { margin: 0; text-align: center; }
    .picture.compare figcaption { font-size: 0.8em; max-width: 160px; }
    .history { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 6px; }
    .history button { padding: 0; border: 2px solid transparent; border-radius: 8px; background: none; cursor: pointer; }
    .history button.current { border-color: var(--primary-color); }
    .current { margin: 8px 0; }
    .current figure { margin: 0; display: inline-block; text-align: center; }
    .current figcaption { font-size: 0.8em; }
    .checker { background: repeating-conic-gradient(#cdcdcd 0% 25%, #f5f5f5 0% 50%) 0 0 / 16px 16px; border-radius: 8px; }
    .current-frame { background-repeat: no-repeat; background-position: 0 0; }
    .history img { width: 56px; height: 56px; object-fit: contain; border-radius: 6px; display: block; }
    a { color: var(--primary-color); }
  `;

  function el(tag, attrs, ...children) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs || {})) {
      if (value === undefined || value === null || value === false) continue;
      if (key === "class") node.className = value;
      else if (key === "text") node.textContent = value;
      else if (key.startsWith("on")) node.addEventListener(key.slice(2), value);
      else if (key === "style") node.setAttribute("style", value);
      else if (key in node && key !== "list" && key !== "type") node[key] = value;
      else node.setAttribute(key, value === true ? "" : value);
    }
    for (const child of children.flat()) {
      if (child === undefined || child === null || child === false) continue;
      node.append(child.nodeType ? child : document.createTextNode(String(child)));
    }
    return node;
  }

  const isEmpty = (value) =>
    value === undefined ||
    value === null ||
    value === "" ||
    (Array.isArray(value) && value.length === 0) ||
    (typeof value === "object" && !Array.isArray(value) && Object.keys(value).length === 0);

  const humanize = (name) => String(name).replace(/_/g, " ");

  // The view survives the card being built again (Home Assistant does it when the person
  // leaves the dashboard tab, or the page reloads): section, list, and the entry being edited
  const VIEW_KEY = "catalog-editor-card:view";
  const loadView = () => {
    try {
      return JSON.parse(window.sessionStorage.getItem(VIEW_KEY));
    } catch (err) {
      return null; // no storage, or nothing readable: start from the first catalog
    }
  };
  const saveView = (view) => {
    try {
      window.sessionStorage.setItem(VIEW_KEY, JSON.stringify(view));
    } catch (err) {
      // too big (a picture) or no storage: keep what is small
      try {
        const { photo, atlas, ...rest } = view;
        window.sessionStorage.setItem(VIEW_KEY, JSON.stringify(rest));
      } catch (again) {
        // nothing to do: the view is simply not remembered
      }
    }
  };

  class CatalogEditorCard extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" });
      this._s = {
        catalogs: null,
        contribFilter: "open",
        pending: null,
        section: null,
        kind: null,
        entries: [],
        query: "",
        water: "",
        mode: "list",
        github: { connected: false, login: null },
        login: null,
        contribs: [],
        message: null,
        busy: false,
      };
      this._refs = {};
      this._open = new Set();
      this._catLabels = {};
      this._started = false;
      this._timers = {};
    }

    // -- Home Assistant contract -------------------------------------------------

    setConfig(config) {
      this._config = config || {};
    }

    set hass(hass) {
      this._hass = hass;
      if (!this._started) {
        this._started = true;
        this._start();
      }
    }

    get hass() {
      return this._hass;
    }

    getCardSize() {
      return 8;
    }

    static getStubConfig() {
      return {};
    }

    disconnectedCallback() {
      this._stopPreview();
      Object.values(this._timers).forEach(clearTimeout);
      this._timers = {};
      this._polling = false;
    }

    // -- helpers -----------------------------------------------------------------

    t(key) {
      const lang = ((this._hass && this._hass.language) || "en").slice(0, 2);
      return (TEXTS[lang] && TEXTS[lang][key]) || TEXTS.en[key] || key;
    }

    ws(command, fields) {
      return this._hass.callWS({ type: `${DOMAIN}/${command}`, ...(fields || {}) });
    }

    later(name, ms, fn) {
      clearTimeout(this._timers[name]);
      this._timers[name] = setTimeout(fn, ms);
    }

    fail(err) {
      this._s.message = { kind: "error", text: (err && err.message) || this.t("error") };
      if (err && err.code === "auth_required") this._githubStatus();
      this.render();
    }

    // -- start-up and navigation -------------------------------------------------

    async _start() {
      try {
        const [catalogs] = await Promise.all([this.ws("catalogs"), this._githubStatus(false)]);
        this._s.catalogs = catalogs;
        const saved = loadView();
        const back = saved && catalogs.find((c) => c.installed && c.section === saved.section && c.kinds.includes(saved.kind));
        const first = catalogs.find((c) => c.installed) || catalogs[0];
        if (back) await this._restore(saved);
        else if (first) await this._openCatalog(first.section, first.kinds[0], false);
      } catch (err) {
        this.fail(err);
        return;
      }
      this.render();
    }

    // Back to the catalog, and to the entry being edited, where the person left
    async _restore(saved) {
      const s = this._s;
      await this._openCatalog(saved.section, saved.kind, false);
      Object.assign(s, { query: saved.query || "", water: saved.water || "", contribFilter: saved.contribFilter || "open" });
      if (saved.mode !== "form" || s.message) return;
      await this._edit(saved.isNew ? null : saved.entryId);
      if (s.mode !== "form" || !saved.data) return; // the entry is gone: the list is shown
      Object.assign(s, {
        data: saved.data,
        entryId: saved.entryId || "",
        idTouched: Boolean(saved.idTouched),
        species: saved.species || "",
        photoKey: saved.photoKey || "magenta",
        photo: saved.photo || null,
        atlas: saved.atlas || null,
      });
      this.render();
      this._validateSoon(0);
    }

    _persist() {
      const s = this._s;
      if (!s.section) return;
      const view = { section: s.section, kind: s.kind, mode: s.mode, query: s.query, water: s.water, contribFilter: s.contribFilter };
      if (s.mode === "form") {
        Object.assign(view, {
          entryId: s.entryId,
          isNew: s.isNew,
          idTouched: s.idTouched,
          data: s.data,
          species: s.species,
          photoKey: s.photoKey,
          photo: s.photo,
          atlas: s.atlas,
        });
      }
      saveView(view);
    }

    async _githubStatus(redraw = true) {
      try {
        const status = await this.ws("github_status");
        this._s.github = { connected: status.connected, login: status.login };
        this._s.contribs = await this.ws("contributions");
      } catch (err) {
        this._s.message = { kind: "error", text: err.message };
      }
      if (redraw) this.render();
    }

    async _openCatalog(section, kind, redraw = true) {
      Object.assign(this._s, { section, kind, mode: "list", query: "", water: "", entries: [], message: null });
      this._refs = {};
      const info = (this._s.catalogs || []).find((c) => c.section === section);
      if (info && info.installed) {
        try {
          if (kind === "item" || kind === "task") {
            const categories = await this.ws("entries", { section, kind: "category" });
            this._catLabels = Object.fromEntries(categories.map((c) => [c.id, c.label]));
          }
          this._s.entries = await this.ws("entries", { section, kind });
        } catch (err) {
          this.fail(err);
          return;
        }
      }
      if (redraw) this.render();
    }

    // -- rendering: frame ----------------------------------------------------------

    render() {
      const s = this._s;
      this._persist();
      this._stopPreview();
      const root = this.shadowRoot;
      root.replaceChildren(el("style", { text: STYLE }));
      const card = el("ha-card", { class: "card" }, el("h2", { text: this._config.title || this.t("title") }));
      if (s.catalogs) card.append(this._renderTabs());
      if (s.message) {
        const text = s.message.text;
        card.append(
          s.message.kind === "error"
            ? el("div", { class: "msg error" }, el("span", { class: "grow", text }), this._copyButton(() => text))
            : el("div", { class: `msg ${s.message.kind}`, text }),
        );
      }
      if (s.catalogs) card.append(s.mode === "form" ? this._renderForm() : s.mode === "batch" ? this._renderBatch() : this._renderList());
      if (s.catalogs) card.append(this._renderGithub());
      root.append(card);
    }

    // Which catalog family a section belongs to (shown after its name)
    _origin(section) {
      if (["trees", "objects", "pond_fish"].includes(section)) return "origin_house";
      if (["fish", "corals", "invertebrates", "plants"].includes(section)) return "origin_reeftank";
      return "origin_reeftech";
    }

    _catalogLabel(catalog) {
      return `${this.t(`catalog_${catalog.section}`)} (${this.t(this._origin(catalog.section))})`;
    }

    _renderTabs() {
      const s = this._s;
      const wrap = el("div");
      // Too many catalogs for buttons: a drop-down list, "name (family)"
      const picker = el("select", {
        class: "catalog-select",
        "aria-label": this.t("catalog_select"),
        onchange: (event) => {
          const catalog = s.catalogs.find((c) => c.section === event.target.value);
          if (catalog) this._openCatalog(catalog.section, catalog.kinds[0]);
        },
      });
      for (const catalog of s.catalogs) {
        picker.append(el("option", { value: catalog.section, text: this._catalogLabel(catalog) }));
      }
      picker.value = s.section;
      const catalogs = el("div", { class: "row", style: "margin-bottom: 10px" }, el("div", { class: "grow" }, picker));
      wrap.append(catalogs);
      const info = s.catalogs.find((c) => c.section === s.section);
      if (info && info.kinds.length > 1) {
        const kinds = el("div", { class: "tabs" });
        for (const kind of info.kinds) {
          kinds.append(
            el("button", {
              class: kind === s.kind ? "on" : "",
              text: this.t(`kind_${kind}`),
              onclick: () => this._openCatalog(s.section, kind),
            }),
          );
        }
        wrap.append(kinds);
      }
      return wrap;
    }

    // -- catalog download / refresh --------------------------------------------------

    _renderCatalogStatus(info) {
      const label = `${this.t("catalog_version")} ${info.installed}${info.update_available ? ` — ${this.t("update_available")} (${info.latest})` : ""}`;
      return el(
        "div",
        { class: "row" },
        el("span", { class: "grow", text: info.in_progress ? this.t("downloading") : label }),
        el("button", { class: "btn", text: this.t("refresh_catalog"), disabled: !!info.in_progress, onclick: () => this._refreshCatalog(info.section) }),
      );
    }

    async _refreshCatalog(section) {
      const info = (this._s.catalogs || []).find((c) => c.section === section);
      if (info) info.in_progress = true;
      this.render();
      try {
        await this.ws("refresh", { section });
        this._s.catalogs = await this.ws("catalogs");
        const now = this._s.catalogs.find((c) => c.section === section);
        if (this._s.section === section) await this._openCatalog(section, this._s.kind, false);
        if (now && now.in_progress) this.later("catalogs", 2000, () => this._pollCatalogs(section));
      } catch (err) {
        this._s.message = { kind: "error", text: err.message };
        try {
          this._s.catalogs = await this.ws("catalogs");
        } catch (_) {
          /* keep the previous state */
        }
      }
      this.render();
    }

    async _pollCatalogs(section) {
      try {
        this._s.catalogs = await this.ws("catalogs");
        const now = this._s.catalogs.find((c) => c.section === section);
        if (now && now.in_progress) this.later("catalogs", 2000, () => this._pollCatalogs(section));
        else if (this._s.section === section) await this._openCatalog(section, this._s.kind, false);
      } catch (_) {
        return;
      }
      this.render();
    }

    // -- rendering: list -----------------------------------------------------------

    _renderList() {
      const s = this._s;
      const info = s.catalogs.find((c) => c.section === s.section);
      const wrap = el("div");
      if (!info) return wrap;
      if (!info.installed) {
        const text = info.in_progress ? this.t("downloading") : info.error || this.t("not_installed");
        wrap.append(
          el(
            "div",
            { class: `msg ${info.error ? "error" : "info"}` },
            el("span", { class: "grow", text }),
            el("button", { class: "btn primary", text: this.t("download"), disabled: !!info.in_progress, onclick: () => this._refreshCatalog(info.section) }),
          ),
        );
        return wrap;
      }
      wrap.append(this._renderCatalogStatus(info));
      if (!info.schemas) {
        wrap.append(el("div", { class: "msg info", text: `${this.t("no_schemas")}${info.schema_error ? `: ${info.schema_error}` : ""}` }));
      }
      const query = el("input", {
        type: "search",
        placeholder: this.t("search"),
        value: s.query,
        oninput: (event) => {
          s.query = event.target.value;
          this._fillList(list);
        },
      });
      wrap.append(
        el(
          "div",
          { class: "row" },
          el("div", { class: "grow" }, query),
          el("button", { class: "btn primary", text: `+ ${this.t("new")}`, disabled: !info.schemas, onclick: () => this._edit(null) }),
        ),
      );
      const list = el("div", { class: "list" });
      // Species say which waters they live in: filter the list by water type
      if (s.entries.some((e) => Array.isArray(e.water_types))) {
        const tabs = el("div", { class: "tabs" });
        for (const water of ["", "marine", "freshwater", "brackish"]) {
          const count = s.entries.filter((e) => !water || (e.water_types || []).includes(water)).length;
          tabs.append(
            el("button", {
              class: water === s.water ? "on" : "",
              text: `${this.t(water ? `water_${water}` : "water_all")} (${count})`,
              onclick: (ev) => {
                s.water = water;
                for (const button of tabs.children) button.className = button === ev.currentTarget ? "on" : "";
                this._fillList(list);
              },
            }),
          );
        }
        wrap.append(tabs);
      }
      this._fillList(list);
      wrap.append(list);
      return wrap;
    }

    _fillList(list) {
      const s = this._s;
      const needle = s.query.trim().toLowerCase();
      const shown = s.entries.filter(
        (e) =>
          (!s.water || (e.water_types || []).includes(s.water)) &&
          (!needle || `${e.id} ${e.label} ${e.brand || ""}`.toLowerCase().includes(needle)),
      );
      list.replaceChildren();
      if (!shown.length) {
        list.append(el("div", { class: "sub", text: this.t("empty") }));
        return;
      }
      // Scope (n) > kind of equipment (n) > tasks, the shared ones apart
      if (s.kind === "task") {
        const byScope = new Map();
        for (const entry of shown) {
          const [scope = "", category = ""] = entry.path || [];
          if (!byScope.has(scope)) byScope.set(scope, new Map());
          const byCategory = byScope.get(scope);
          if (!byCategory.has(category)) byCategory.set(category, []);
          byCategory.get(category).push(entry);
        }
        for (const [scope, byCategory] of this._sortKeys(byScope, (id) => this._scopeLabel(id))) {
          const body = [];
          let count = 0;
          // tasks several kinds of this scope ask for sit on its branch
          for (const entry of byCategory.get("") || []) body.push(this._entryRow(entry));
          byCategory.delete("");
          count += body.length;
          for (const [category, rows] of this._sortKeys(byCategory, (id) => this._catLabels[id] || id)) {
            const title = this._catLabels[category] || category;
            body.push(this._branch(`task/${scope}/${category}`, `${title} (${rows.length})`, rows.map((e) => this._entryRow(e)), needle));
            count += rows.length;
          }
          const title = scope ? this._scopeLabel(scope) : this.t("shared_tasks");
          list.append(this._branch(`task/${scope}`, `${title} (${count})`, body, needle));
        }
        return;
      }
      // Scope (n) > kinds of equipment; one serving two scopes shows under both
      if (s.kind === "category") {
        const byScope = new Map();
        for (const entry of shown) {
          for (const scope of entry.scopes?.length ? entry.scopes : [""]) {
            if (!byScope.has(scope)) byScope.set(scope, []);
            byScope.get(scope).push(entry);
          }
        }
        for (const [scope, rows] of this._sortKeys(byScope, (id) => this._scopeLabel(id))) {
          const title = scope ? this._scopeLabel(scope) : this.t("no_scope");
          list.append(this._branch(`category/${scope}`, `${title} (${rows.length})`, rows.map((e) => this._entryRow(e)), needle));
        }
        return;
      }
      if (s.kind !== "item" && s.kind !== "supplement" && s.kind !== "water_test") {
        shown.forEach((entry) => list.append(this._entryRow(entry)));
        return;
      }
      // Brand (n) > category (n) > entries for items, brand (n) > entries for supplements and water tests
      const byBrand = this._group(shown, (e) => e.brand || "");
      for (const [brand, entries] of byBrand) {
        const body = [];
        if (s.kind === "item") {
          for (const [category, rows] of this._group(entries, (e) => e.category || "", (id) => this._catLabels[id] || id)) {
            const title = category ? this._catLabels[category] || category : this.t("no_category");
            body.push(this._branch(`${brand}/${category}`, `${title} (${rows.length})`, rows.map((e) => this._entryRow(e)), needle));
          }
        } else {
          entries.forEach((e) => body.push(this._entryRow(e)));
        }
        list.append(this._branch(brand, `${brand || this.t("no_brand")} (${entries.length})`, body, needle));
      }
    }

    // Name of a scope of the catalog ("pool" > "Piscine"), its id when unknown
    _scopeLabel(scope) {
      const key = `scope_${scope}`;
      const label = this.t(key);
      return label === key ? scope : label;
    }

    // Entries of a Map sorted by the name of their key; no key goes last
    _sortKeys(groups, labelOf = (key) => key) {
      return [...groups.entries()].sort(([a], [b]) => (a === "") - (b === "") || labelOf(a).localeCompare(labelOf(b), undefined, { sensitivity: "base" }));
    }

    // Groups by key, sorted by name (labelOf maps a key to the name sorted on); no key goes last
    _group(entries, keyOf, labelOf = (key) => key) {
      const groups = new Map();
      for (const entry of entries) {
        const key = keyOf(entry);
        if (!groups.has(key)) groups.set(key, []);
        groups.get(key).push(entry);
      }
      return [...groups.entries()].sort(([a], [b]) => (a === "") - (b === "") || labelOf(a).localeCompare(labelOf(b), undefined, { sensitivity: "base" }));
    }

    _branch(key, title, children, forceOpen) {
      const node = el("details", { class: "group" }, el("summary", { text: title }), children);
      node.open = Boolean(forceOpen) || this._open.has(key);
      node.addEventListener("toggle", () => {
        if (node.open) this._open.add(key);
        else this._open.delete(key);
      });
      return node;
    }

    _entryRow(entry) {
      const source = entry.source === "user" ? "user" : "pack";
      return el(
        "button",
        { class: "entry", onclick: () => this._edit(entry.id) },
        entry.thumb ? el("img", { src: entry.thumb, alt: "" }) : el("span", { class: "thumb empty" }),
        el("span", { class: "grow" }, el("div", { text: entry.label }), el("div", { class: "sub", text: entry.id })),
        el("span", { class: `badge ${source}`, text: this.t(`source_${source}`) }),
      );
    }

    // -- the form ------------------------------------------------------------------

    async _edit(entryId) {
      const s = this._s;
      try {
        const form = await this.ws("form", { section: s.section, kind: s.kind });
        await this._preloadRefs(form.fields);
        this._brandList = form.fields.some((field) => field.type === "brand") ? await this.ws("brands") : [];
        let entry = { data: {}, source: null, image: null, thumb: null, user_copy: false };
        if (entryId !== null) {
          entry = await this.ws("entry", { section: s.section, kind: s.kind, entry_id: entryId });
        }
        Object.assign(s, {
          mode: "form",
          form,
          data: JSON.parse(JSON.stringify(entry.data)),
          entryId: entryId || "",
          isNew: entryId === null,
          idTouched: entryId !== null,
          origin: entry,
          upload: null,
          removeVisual: false,
          photo: null,
          atlas: null,
          preview: null,
          prompt: null,
          force: false,
          species: "",
          photoKey: "magenta",
          photoKeyTouched: false,
          history: [],
          current: undefined,
          imageStatus: null,
          busy: null,
          report: null,
          attest: false,
          message: null,
        });
        this.render();
        this._validateSoon(0);
      } catch (err) {
        this.fail(err);
      }
    }

    // Entries a `ref` field chooses from, by group of the merged catalog
    _refTarget(group) {
      const s = this._s;
      if (group === "tasks") return { section: "equipment", kind: "task" };
      if (group === "categories") return { section: "equipment", kind: "category" };
      return { section: s.section, kind: s.kind };
    }

    async _preloadRefs(fields) {
      const groups = new Set();
      const walk = (list) => {
        for (const field of list || []) {
          if (field.type === "ref") groups.add(field.ref);
          if (field.fields) walk(field.fields);
          if (field.item) walk([field.item]);
        }
      };
      walk(fields);
      for (const group of groups) {
        if (!this._refs[group]) this._refs[group] = await this.ws("entries", this._refTarget(group));
      }
    }

    _renderForm() {
      const s = this._s;
      const wrap = el("div");
      wrap.append(el("div", { class: "row" }, el("button", { class: "btn", text: `← ${this.t("back")}`, onclick: () => this._openCatalog(s.section, s.kind) }), el("h3", { class: "grow", text: s.form.title })));
      if (s.origin.source && s.origin.source !== "user") wrap.append(el("div", { class: "msg info", text: this.t("overrides") }));

      const idInput = el("input", {
        type: "text",
        value: s.entryId,
        disabled: !s.isNew,
        oninput: (event) => {
          s.entryId = event.target.value.trim();
          s.idTouched = true;
          if (s.atlas && s.atlas.entryId !== s.entryId) {
            s.atlas = null;
            this._paintAtlas();
          }
          this._validateSoon();
        },
      });
      this._idInput = idInput;
      wrap.append(el("div", { class: "field" }, el("label", { text: this.t("id") }, el("span", { class: "req", text: " *" })), idInput, el("div", { class: "help", text: this.t("id_help") })));

      for (const field of s.form.fields) wrap.append(this._field(field, () => s.data[field.name], (value) => this._setIn(s.data, field.name, value)));

      if (s.form.has_visual) wrap.append(this._renderPicture());
      if (s.form.has_atlas) wrap.append(this._renderAtlas());
      this._reportBox = el("div", { class: "report" });
      wrap.append(this._reportBox);
      this._paintReport();
      wrap.append(this._renderActions());
      // the animation opens beside the form, which keeps its place
      return s.preview ? el("div", { class: "split" }, el("div", { class: "main" }, wrap), this._renderPreview()) : wrap;
    }

    _setIn(object, key, value) {
      if (isEmpty(value) && value !== false && value !== 0) delete object[key];
      else object[key] = value;
      this._changed();
    }

    _changed() {
      this._validateSoon();
      this._suggestSoon();
    }

    // -- widgets -------------------------------------------------------------------

    _field(field, get, set) {
      const label = el("label", { text: humanize(field.name || "") }, field.required ? el("span", { class: "req", text: " *" }) : null);
      const box = el("div", { class: "field" });
      if (field.name) box.append(label);
      box.append(this._widget(field, get, set));
      if (field.description) box.append(el("div", { class: "help", text: field.description }));
      return box;
    }

    _widget(field, get, set) {
      switch (field.type) {
        case "string":
        case "id":
          return this._text(field, get, set);
        case "icon":
          return this._icon(field, get, set);
        case "color":
          return this._color(field, get, set);
        case "brand":
          return this._brand(field, get, set);
        case "number":
        case "integer":
          return this._number(field, get, set);
        case "boolean":
          return this._boolean(field, get, set);
        case "range":
          return this._range(field, get, set);
        case "enum":
          return this._enum(field, get, set);
        case "multi_enum":
          return this._multi(field, get, set);
        case "i18n":
          return this._i18n(field, get, set);
        case "ref":
          return this._ref(field, get, set);
        case "bounded_int":
          return this._bounded(field, get, set);
        case "schedule":
          return this._schedule(field, get, set);
        case "object":
          return this._object(field, get, set);
        case "list":
          return this._list(field, get, set);
        default:
          return this._json(field, get, set);
      }
    }

    _text(field, get, set) {
      return el("input", {
        type: "text",
        value: get() ?? "",
        maxLength: field.maxLength,
        placeholder: field.type === "icon" ? "mdi:wrench" : undefined,
        oninput: (event) => set(event.target.value),
      });
    }

    // Colour (#rrggbb): the picker of the browser next to the text, each following the other
    _color(field, get, set) {
      const valid = (value) => /^#[0-9a-f]{6}$/.test(value);
      const text = el("input", { type: "text", value: get() ?? "", maxLength: 7, placeholder: "#rrggbb" });
      const picker = el("input", { type: "color", value: valid(text.value) ? text.value : "#808080" });
      text.addEventListener("input", () => {
        const value = text.value.trim().toLowerCase();
        if (valid(value)) picker.value = value;
        set(value);
      });
      picker.addEventListener("input", () => {
        text.value = picker.value.toLowerCase();
        set(text.value);
      });
      return el("div", { class: "color" }, picker, text);
    }

    // Brand: a free text with the brands of the catalogs as suggestions. A brand that
    // only differs by case, accents or punctuation from a known one is the same brand:
    // the known spelling is offered (the catalog refuses the other one).
    _brand(field, get, set) {
      const brands = this._brandList || [];
      const key = (text) => String(text).normalize("NFKD").replace(/[^A-Za-z0-9]+/g, "").toLowerCase();
      const wrap = el("div");
      const listId = "brands-list";
      const list = el("datalist", { id: listId }, brands.map((brand) => el("option", { value: brand.name })));
      const hint = el("div", { class: "help brand-hint" });
      const input = this._text(field, get, (value) => {
        set(value);
        check(value);
      });
      input.setAttribute("list", listId);
      const check = (value) => {
        hint.replaceChildren();
        const known = value && brands.find((brand) => brand.key === key(value));
        if (!known || known.name === value) return;
        hint.append(
          `${this.t("brand_known")} « ${known.name} ». `,
          el("button", {
            class: "btn",
            type: "button",
            text: this.t("brand_use"),
            onclick: () => {
              input.value = known.name;
              set(known.name);
              check(known.name);
            },
          }),
        );
      };
      wrap.append(input, list, hint);
      check(get());
      return wrap;
    }

    // Icon: the text input works at once; it is swapped for Home Assistant's own
    // picker once that (lazily loaded) element is available.
    _icon(field, get, set) {
      const wrap = el("div");
      const warn = el("div", { class: "help", text: "" });
      // `redsea:` icons are drawn only where the redsea integration provides the set
      const prefixes = ["mdi", ...(window.customIcons?.redsea || window.customIconsets?.redsea ? ["redsea"] : [])];
      const check = (value) => {
        const ok = !value || prefixes.some((prefix) => String(value).startsWith(`${prefix}:`));
        warn.textContent = ok ? "" : `${this.t("icon_prefix")} ${prefixes.map((prefix) => `${prefix}:`).join(", ")}`;
      };
      const text = this._text(field, get, (value) => {
        set(value);
        check(value);
      });
      wrap.append(text, warn);
      check(get());
      this._loadIconPicker().then((ok) => {
        if (!ok || !wrap.isConnected) return;
        const picker = document.createElement("ha-icon-picker");
        picker.hass = this._hass;
        picker.value = get() ?? "";
        picker.label = "";
        picker.addEventListener("value-changed", (event) => {
          const value = event.detail && event.detail.value ? event.detail.value : undefined;
          set(value);
          check(value);
        });
        text.replaceWith(picker);
      });
      return wrap;
    }

    // HA loads `ha-icon-picker` lazily: an icon selector rendered by `ha-form`
    // makes it load. Resolves false when it never shows up (text input stays).
    async _loadIconPicker() {
      if (customElements.get("ha-icon-picker")) return true;
      try {
        if (customElements.get("ha-form") && !this._iconLoader) {
          const form = document.createElement("ha-form");
          form.hass = this._hass;
          form.schema = [{ name: "icon", selector: { icon: {} } }];
          form.data = {};
          form.style.display = "none";
          document.body.append(form); // outlives the card's redraws while the chunk loads
          this._iconLoader = form;
        }
        await Promise.race([customElements.whenDefined("ha-icon-picker"), new Promise((resolve, reject) => setTimeout(reject, 3000))]);
        return true;
      } catch (_) {
        return false;
      }
    }

    _number(field, get, set) {
      const integer = field.type === "integer";
      const min = field.minimum ?? (field.exclusiveMinimum !== undefined ? field.exclusiveMinimum : undefined);
      return el("input", {
        type: "number",
        value: get() ?? "",
        min,
        max: field.maximum,
        step: integer ? "1" : "any",
        oninput: (event) => {
          const raw = event.target.value;
          set(raw === "" ? undefined : integer ? parseInt(raw, 10) : parseFloat(raw));
        },
      });
    }

    // A pair of numbers [smallest, largest]: stored once both are filled
    _range(field, get, set) {
      const current = Array.isArray(get()) ? get() : [];
      const bounds = field.bounds || {};
      const inputs = [0, 1].map((index) =>
        el("input", {
          type: "number",
          value: current[index] ?? "",
          min: bounds.minimum,
          max: bounds.maximum,
          step: "any",
          placeholder: this.t(index === 0 ? "min" : "max"),
          oninput: () => {
            const [low, high] = inputs.map((input) => (input.value === "" ? NaN : parseFloat(input.value)));
            set(Number.isNaN(low) || Number.isNaN(high) ? undefined : [low, high]);
          },
        }),
      );
      return el("div", { class: "row" }, el("div", { class: "grow" }, inputs[0]), el("span", { text: "–" }), el("div", { class: "grow" }, inputs[1]));
    }

    _boolean(field, get, set) {
      const current = get();
      return el("input", {
        type: "checkbox",
        checked: current === undefined ? field.default === true : current,
        onchange: (event) => set(event.target.checked),
      });
    }

    _enum(field, get, set) {
      const select = el("select", { onchange: (event) => set(event.target.value === "" ? undefined : event.target.value) });
      if (!field.required) select.append(el("option", { value: "", text: this.t("choose") }));
      for (const option of field.options) select.append(el("option", { value: option, text: String(option) }));
      select.value = get() ?? (field.required ? field.default ?? field.options[0] : "");
      if (field.required && get() === undefined) set(select.value);
      return select;
    }

    _multi(field, get, set) {
      const box = el("div", { class: "checks" });
      for (const option of field.options) {
        box.append(
          el(
            "label",
            {},
            el("input", {
              type: "checkbox",
              checked: (get() || []).includes(option),
              onchange: (event) => {
                const chosen = new Set(get() || []);
                if (event.target.checked) chosen.add(option);
                else chosen.delete(option);
                set(field.options.filter((o) => chosen.has(o)));
              },
            }),
            String(option),
          ),
        );
      }
      return box;
    }

    _i18n(field, get, set) {
      const languages = field.languages || ["en"];
      const required = new Set(field.required_languages || ["en"]);
      const inputs = {};
      const row = (lang) => {
        const input = el("input", {
          type: "text",
          value: (get() || {})[lang] ?? "",
          oninput: (event) => {
            input.classList.remove("auto");
            const next = { ...(get() || {}) };
            if (event.target.value === "") delete next[lang];
            else next[lang] = event.target.value;
            set(next);
          },
        });
        inputs[lang] = input;
        return el("div", { class: "row" }, el("span", { class: "sub", text: lang, style: "width:2em" }), el("div", { class: "grow" }, input));
      };
      const main = languages.filter((l) => required.has(l) || (get() || {})[l]);
      const box = el("div", {}, main.map(row));
      const others = languages.filter((l) => !main.includes(l));
      const details = others.length ? el("details", {}, el("summary", { class: "sub", text: this.t("other_languages") }), others.map(row)) : null;
      if (details) box.append(details);
      if (languages.length > 1) {
        const note = el("span", { class: "sub", text: "" });
        const button = el("button", { class: "btn", text: this.t("translate"), title: this.t("translate_hint") });
        button.onclick = async () => {
          const current = get() || {};
          const source = ["en", ...languages].find((lang) => current[lang]);
          const targets = languages.filter((lang) => !current[lang]);
          if (!source || !targets.length) {
            note.textContent = this.t(source ? "translate_nothing" : "translate_empty");
            return;
          }
          button.disabled = true;
          note.textContent = "…";
          try {
            const { translations } = await this.ws("translate", { text: current[source], source, targets });
            const next = { ...(get() || {}) };
            for (const [lang, value] of Object.entries(translations)) {
              if (next[lang]) continue; // typed meanwhile: never overwritten
              next[lang] = value;
              inputs[lang].value = value;
              inputs[lang].classList.add("auto");
            }
            set(next);
            if (details && targets.some((lang) => others.includes(lang) && translations[lang])) details.open = true;
            note.textContent = this.t("translate_done");
          } catch (err) {
            note.textContent = (err && err.message) || this.t("error");
          }
          button.disabled = false;
        };
        box.append(el("div", { class: "row" }, button, note));
      }
      return box;
    }

    _ref(field, get, set) {
      const select = el("select", { onchange: (event) => set(event.target.value === "" ? undefined : event.target.value) });
      select.append(el("option", { value: "", text: this.t("choose") }));
      for (const entry of this._refs[field.ref] || []) select.append(el("option", { value: entry.id, text: `${entry.label} (${entry.id})` }));
      const current = get();
      if (current && !(this._refs[field.ref] || []).some((e) => e.id === current)) select.append(el("option", { value: current, text: current }));
      select.value = current ?? "";
      return select;
    }

    _bounded(field, get, set) {
      const part = (name) =>
        el(
          "label",
          { class: "sub" },
          `${this.t(name)} `,
          el("input", {
            type: "number",
            min: 1,
            step: 1,
            value: (get() || {})[name] ?? "",
            oninput: (event) => {
              const next = { ...(get() || {}) };
              if (event.target.value === "") delete next[name];
              else next[name] = parseInt(event.target.value, 10);
              set(Object.keys(next).length ? next : undefined);
            },
          }),
        );
      return el("div", { class: "row" }, part("default"), part("min"), part("max"));
    }

    _schedule(field, get, set) {
      const box = el("div");
      const draw = () => {
        box.replaceChildren();
        const value = get() || {};
        const type = value.type || "interval";
        box.append(
          el(
            "select",
            {
              onchange: (event) => {
                set(
                  event.target.value === "seasonal"
                    ? { type: "seasonal", month: 1, day: 1 }
                    : { type: "interval", unit: "months", every: { default: 1, min: 1, max: 12 } },
                );
                draw();
              },
            },
            ["interval", "seasonal"].map((name) => el("option", { value: name, text: this.t(name), selected: name === type })),
          ),
        );
        if (type === "seasonal") {
          const num = (name, min, max) =>
            el("label", { class: "sub" }, `${this.t(name)} `, el("input", {
              type: "number", min, max, step: 1, value: value[name] ?? "",
              oninput: (event) => {
                const next = { ...get() };
                if (event.target.value === "") delete next[name];
                else next[name] = parseInt(event.target.value, 10);
                set(next);
              },
            }));
          box.append(el("div", { class: "row" }, num("month", 1, 12), num("day", 1, 31), num("window_days", 0, 120)));
        } else {
          const unit = el("select", { onchange: (event) => set({ ...get(), unit: event.target.value }) }, ["days", "weeks", "months", "years"].map((u) => el("option", { value: u, text: u, selected: u === (value.unit || "months") })));
          box.append(el("div", { class: "row" }, unit, this._bounded({}, () => get()?.every, (every) => set({ ...get(), every }))));
        }
      };
      if (!get()) set({ type: "interval", unit: "months", every: { default: 1, min: 1, max: 12 } });
      draw();
      return box;
    }

    _object(field, get, set) {
      const box = el("fieldset");
      box.append(el("legend", { text: humanize(field.name || "") }));
      for (const sub of field.fields) {
        box.append(
          this._field(
            sub,
            () => (get() || {})[sub.name],
            (value) => {
              const next = { ...(get() || {}) };
              if (isEmpty(value) && value !== false && value !== 0) delete next[sub.name];
              else next[sub.name] = value;
              set(Object.keys(next).length ? next : undefined);
            },
          ),
        );
      }
      return box;
    }

    _list(field, get, set) {
      const box = el("div");
      const draw = () => {
        box.replaceChildren();
        const items = get() || [];
        items.forEach((_, index) => {
          const widget = this._widget(
            field.item,
            () => (get() || [])[index],
            (value) => {
              const next = [...(get() || [])];
              next[index] = value;
              set(next);
            },
          );
          box.append(
            el(
              "div",
              { class: "item" },
              el("div", { class: "grow" }, widget),
              el("button", {
                class: "btn danger",
                text: "×",
                title: this.t("remove"),
                onclick: () => {
                  const next = [...(get() || [])];
                  next.splice(index, 1);
                  set(next);
                  draw();
                },
              }),
            ),
          );
        });
        box.append(
          el("button", {
            class: "btn",
            text: `+ ${this.t("add_item")}`,
            onclick: () => {
              set([...(get() || []), this._blank(field.item)]);
              draw();
            },
          }),
        );
      };
      draw();
      return box;
    }

    // What a new row of a list starts with
    _blank(item) {
      switch (item.type) {
        case "object": {
          const row = {};
          for (const sub of item.fields) {
            if (sub.required && sub.type === "schedule") row[sub.name] = { type: "interval", unit: "months", every: { default: 1, min: 1, max: 12 } };
            else if (sub.default !== undefined) row[sub.name] = sub.default;
            else if (sub.required && sub.type === "color") row[sub.name] = "#808080";
          }
          return row;
        }
        case "integer":
        case "number":
          return item.minimum ?? 1;
        case "range":
          return undefined;
        case "enum":
          return item.options[0];
        case "color":
          return "#808080";
        default:
          return "";
      }
    }

    _json(field, get, set) {
      const area = el("textarea", { value: get() === undefined ? "" : JSON.stringify(get(), null, 2) });
      const note = el("div", { class: "help bad" });
      area.addEventListener("input", () => {
        try {
          set(area.value.trim() === "" ? undefined : JSON.parse(area.value));
          note.textContent = "";
        } catch {
          note.textContent = this.t("invalid_json");
        }
      });
      return el("div", {}, area, note);
    }

    // -- the picture ---------------------------------------------------------------

    _renderPicture() {
      const s = this._s;
      const box = el("div", { class: "field" }, el("div", { class: "label", text: this.t("picture") }));
      const preview = el("div", { class: "picture" });
      const draw = () => {
        preview.replaceChildren();
        const src = s.upload ? s.upload.preview : s.removeVisual ? null : s.origin.image || s.origin.thumb;
        if (src) preview.append(el("img", { src, alt: "" }));
        preview.append(
          el("input", {
            type: "file",
            accept: "image/png,image/jpeg,image/webp",
            onchange: (event) => this._upload(event.target.files[0]),
          }),
        );
        if (s.origin.image || s.upload) {
          preview.append(
            el("label", { class: "sub" }, el("input", {
              type: "checkbox",
              checked: s.removeVisual,
              onchange: (event) => {
                s.removeVisual = event.target.checked;
                if (s.removeVisual) s.upload = null;
                draw();
                this._validateSoon();
              },
            }), ` ${this.t("remove_picture")}`),
          );
        }
        if (s.upload && !s.upload.has_alpha) preview.append(el("div", { class: "sub bad", text: this.t("no_alpha") }));
      };
      draw();
      box.append(preview, el("div", { class: "help", text: this.t("picture_help") }));
      return box;
    }

    // -- the photo and the animation built from it (species) ----------------------------

    _renderAtlas() {
      const s = this._s;
      this._atlasBox = el("div", { class: "field atlas" });
      s.species = s.species || this._speciesName();
      this._paintAtlas();
      if (!s.imageStatus) {
        this.ws("image_status", { section: s.section, kind: s.kind })
          .then((status) => {
            s.imageStatus = status;
            this._paintAtlas();
          })
          .catch(() => {});
      }
      return this._atlasBox;
    }

    // The scientific name of the species: its field, else its identifier
    _speciesName() {
      const s = this._s;
      const name = s.data.scientific || String(s.entryId || "").replace(/_/g, " ");
      return name ? name.charAt(0).toUpperCase() + name.slice(1) : "";
    }

    // The atlas the saved entry has (asked once per form): null while unknown or absent
    _loadCurrent() {
      const s = this._s;
      if (s.current !== undefined) return;
      s.current = null;
      if (s.isNew || !s.data.atlas || !s.entryId) return;
      this.ws("atlas_view", { section: s.section, kind: s.kind, entry_id: s.entryId })
        .then((view) => {
          s.current = view;
          this._paintAtlas();
        })
        .catch(() => {});
    }

    // The first frame of an atlas, at the size of the photos shown below, on a checkerboard
    _currentPicture(view) {
      const [width, height] = view.frame;
      const scale = Math.min(160 / width, 160 / height);
      const frame = el("div", { class: "current-frame checker" });
      const inner = el("div", { class: "current-frame" });
      Object.assign(frame.style, { width: `${Math.round(width * scale)}px`, height: `${Math.round(height * scale)}px` });
      Object.assign(inner.style, {
        width: "100%",
        height: "100%",
        backgroundImage: `url("${view.image || view.url}")`,
        backgroundSize: `${Math.round(view.columns * width * scale)}px auto`,
      });
      frame.append(inner);
      return el("div", { class: "current" }, el("figure", {}, frame, el("figcaption", { text: this.t("atlas_current") })));
    }

    _atlasNow() {
      const data = this._s.data;
      if (!data.atlas) return this.t("atlas_now_none");
      return this.t(data.degraded ? "atlas_now_degraded" : "atlas_now_real");
    }

    _paintAtlas() {
      const s = this._s;
      const box = this._atlasBox;
      if (!box) return;
      const status = s.imageStatus || { configured: false, providers: [], keys: ["magenta", "green"], licenses: [] };
      box.replaceChildren(
        el("div", { class: "label", text: this.t("atlas_title") }),
        el("div", { class: "help", text: this.t(s.kind === "plant" ? "atlas_help_plant" : "atlas_help") }),
        el("div", { class: "sub", text: this._atlasNow() }),
      );
      // the picture the entry has now, above the generation, to compare the new one with
      this._loadCurrent();
      if (s.current) box.append(this._currentPicture(s.current));
      const species = el("input", {
        type: "text",
        value: s.species,
        oninput: (event) => {
          s.species = event.target.value;
        },
      });
      const key = el(
        "select",
        {
          class: "photo-key",
          onchange: (event) => {
            s.photoKey = event.target.value;
            s.photoKeyTouched = true;
          },
        },
        status.keys.map((name) => el("option", { value: name, text: name, selected: name === s.photoKey })),
      );
      box.append(
        el("label", { class: "sub", text: this.t("atlas_species") }, species),
        el("label", { class: "sub", text: this.t("atlas_background") }, key),
      );
      const actions = el("div", { class: "actions" });
      actions.append(el("button", { class: "btn", text: this.t("atlas_prompt"), onclick: () => this._showPrompt() }));
      if (status.configured) {
        actions.append(
          el("button", {
            class: "btn primary generate",
            text: `${this.t(s.data.atlas ? "atlas_regenerate" : "atlas_generate")} (${status.model})`,
            disabled: Boolean(s.busy),
            onclick: () => this._generatePhoto(),
          }),
        );
      }
      if (s.atlas || s.data.atlas) {
        actions.append(el("button", { class: "btn play", text: this.t("atlas_play"), onclick: () => this._openPreview() }));
      }
      box.append(actions);
      if (!status.configured) box.append(el("div", { class: "help", text: this.t("atlas_not_configured") }));
      if (s.prompt) {
        box.append(
          el("textarea", { class: "prompt", readOnly: true, rows: 4, value: s.prompt }),
          el("div", { class: "help", text: this.t("atlas_prompt_help") }),
        );
      }
      box.append(
        el("label", { class: "sub", text: this.t("atlas_upload") }, el("input", {
          type: "file",
          class: "photo-file",
          accept: "image/png,image/jpeg,image/webp",
          onchange: (event) => this._uploadPhoto(event.target.files[0]),
        })),
      );
      if (s.busy) box.append(el("div", { class: "msg info", text: this.t(s.busy) }));
      if (s.photo) this._paintPhoto(box, status);
      if (s.atlas) {
        const ready = el("div", { class: "picture" }, el("img", { class: "atlas-preview", src: s.atlas.preview, alt: "" }));
        ready.append(el("div", { class: "sub good", text: this.t("atlas_ready") }));
        box.append(ready);
      }
    }

    // -- the animation of a species, played beside the form ------------------------

    // Frame of a clip after `ms` of play: a loop goes round, a clip played once holds its
    // last frame a moment, then starts again
    // The loop played in the preview: stay, swim, turn, then turn again drawn
    // mirrored so the fish ends up facing the way it started
    static playlist(clips) {
      const order = [["idle", false], ["swim", false], ["turn", false], ["turn", true]];
      const known = order.filter(([name]) => clips[name]).map(([name, flip]) => ({ name, flip, clip: clips[name] }));
      // a plant has a single picture (clip "still"): play whatever clips there are
      return known.length ? known : Object.entries(clips).map(([name, clip]) => ({ name, flip: false, clip }));
    }

    // What to draw `ms` after the start: the step of the playlist, its frame and whether it is mirrored
    static sequenceFrame(playlist, ms) {
      const length = (step) => (step.clip.to - step.clip.from + 1) / step.clip.fps;
      const total = playlist.reduce((sum, step) => sum + length(step), 0) * 1000;
      let left = total ? ms % total : 0;
      for (const step of playlist) {
        const span = length(step) * 1000;
        if (left < span || step === playlist[playlist.length - 1]) {
          const count = step.clip.to - step.clip.from + 1;
          const done = Math.min(Math.floor((left / 1000) * step.clip.fps), count - 1);
          return { name: step.name, flip: step.flip, index: step.clip.from + done };
        }
        left -= span;
      }
      return null;
    }

    async _openPreview() {
      const s = this._s;
      s.preview = { loading: true, background: (s.preview && s.preview.background) || "water" };
      this.render();
      try {
        const view = await this.ws("atlas_view", {
          section: s.section,
          kind: s.kind,
          entry_id: s.entryId,
          atlas: s.atlas ? s.atlas.token : undefined,
        });
        s.preview = { ...s.preview, loading: false, view };
      } catch (err) {
        s.preview = null;
        this.fail(err);
        return;
      }
      this.render();
    }

    _closePreview() {
      this._s.preview = null;
      this.render();
    }

    _renderPreview() {
      const s = this._s;
      const preview = s.preview;
      const box = el("aside", { class: `preview bg-${preview.background}` });
      box.append(
        el("div", { class: "row" }, el("h3", { class: "grow", text: this.t("preview_title") }), el("button", { class: "btn", text: this.t("preview_close"), onclick: () => this._closePreview() })),
      );
      if (preview.loading) {
        box.append(el("div", { class: "sub", text: this.t("preview_loading") }));
        return box;
      }
      const { view } = preview;
      box.append(el("div", { class: "sub", text: this.t(view.degraded ? "preview_degraded" : "preview_real") }));
      const background = el(
        "select",
        {
          class: "preview-bg",
          onchange: (event) => {
            preview.background = event.target.value;
            box.className = `preview bg-${preview.background}`;
          },
        },
        ["water", "dark", "light"].map((name) => el("option", { value: name, text: this.t(`preview_${name}`), selected: name === preview.background })),
      );
      box.append(el("label", { class: "sub", text: this.t("preview_background") }, background));
      const playlist = CatalogEditorCard.playlist(view.clips);
      const canvas = el("canvas", { class: "clip-loop", width: view.frame[0], height: view.frame[1] });
      const label = el("div", { class: "sub clip-name" });
      box.append(el("div", { class: "tiles" }, label, canvas));
      this._playPreview(view, playlist, canvas, label);
      return box;
    }

    // Plays the playlist in a loop on one canvas, once the sheet is loaded
    _playPreview(view, playlist, canvas, label) {
      const image = new Image();
      image.onload = () => {
        const [width, height] = view.frame;
        let context = null;
        try {
          context = canvas.getContext("2d");
        } catch (err) {
          context = null; // no canvas here: nothing to draw
        }
        let shown = "";
        const start = performance.now();
        const tick = (now) => {
          const step = CatalogEditorCard.sequenceFrame(playlist, now - start);
          if (step && context && `${step.index}:${step.flip}` !== shown) {
            shown = `${step.index}:${step.flip}`;
            label.textContent = this.t(`clip_${step.name}`) + (step.flip ? " ↔" : "");
            context.clearRect(0, 0, width, height);
            context.save();
            if (step.flip) {
              context.translate(width, 0);
              context.scale(-1, 1);
            }
            context.drawImage(image, (step.index % view.columns) * width, Math.floor(step.index / view.columns) * height, width, height, 0, 0, width, height);
            context.restore();
          }
          this._frame = requestAnimationFrame(tick);
        };
        this._stopPreview();
        this._frame = requestAnimationFrame(tick);
      };
      image.src = view.image || view.url;
    }

    _stopPreview() {
      if (this._frame) cancelAnimationFrame(this._frame);
      this._frame = null;
    }

    _paintPhoto(box, status) {
      const s = this._s;
      const photo = s.photo;
      const source = photo.source.type === "ai-generated" ? `${this.t("atlas_source_ai")} ${photo.source.model}` : this.t("atlas_photo");
      // the picture received beside what the atlas will be made of: a plant eaten by the
      // background key (grey, holes) shows here, before anything is built
      const shown = el("div", { class: "picture compare" });
      const figure = (cls, src, caption) =>
        el("figure", {}, el("img", { class: cls, src, alt: "" }), el("figcaption", { text: caption }));
      shown.append(figure("photo-preview", photo.preview, this.t("atlas_raw")));
      if (photo.keyed) shown.append(figure("keyed-preview", photo.keyed, this.t("atlas_keyed")));
      box.append(shown, el("div", { class: "sub", text: `${source} — ${photo.width}×${photo.height} — ${photo.key || ""}` }));
      if (photo.advice) box.append(el("div", { class: "sub bad advice", text: this.t("atlas_green_advice") }));
      for (const problem of photo.problems) box.append(el("div", { class: "sub bad", text: problem }));
      if (photo.source.type === "photo") {
        box.append(
          el("label", { class: "sub", text: this.t("atlas_author") }, el("input", {
            type: "text",
            class: "photo-author",
            value: s.author || "",
            oninput: (event) => {
              s.author = event.target.value;
            },
          })),
          el(
            "label",
            { class: "sub", text: this.t("atlas_license") },
            el(
              "select",
              {
                class: "photo-license",
                onchange: (event) => {
                  s.license = event.target.value;
                },
              },
              status.licenses.map((name) => el("option", { value: name, text: name, selected: name === s.license })),
            ),
          ),
        );
        s.license = s.license || status.licenses[0];
      }
      if (photo.problems.length || s.forceable) {
        box.append(
          el("label", { class: "sub" }, el("input", {
            type: "checkbox",
            class: "photo-force",
            checked: s.force,
            onchange: (event) => {
              s.force = event.target.checked;
            },
          }), ` ${this.t("atlas_force")}`),
        );
      }
      const actions = el("div", { class: "actions" });
      actions.append(
        el("button", {
          class: "btn primary build",
          text: this.t("atlas_build"),
          disabled: Boolean(s.busy),
          onclick: () => this._buildAtlas(),
        }),
      );
      // a photo that does not suit: ask again, on the same background or on another one
      if (status.configured) {
        const other = status.keys.find((name) => name !== (photo.key || s.photoKey));
        actions.append(
          el("button", { class: "btn retry", text: this.t("atlas_retry_same"), disabled: Boolean(s.busy), onclick: () => this._retry(photo.key || s.photoKey) }),
        );
        if (other) {
          actions.append(
            el("button", {
              class: "btn retry-other",
              text: this.t("atlas_retry_other").replace("{key}", other),
              disabled: Boolean(s.busy),
              onclick: () => this._retry(other),
            }),
          );
        }
      }
      box.append(actions);
      if ((s.history || []).length > 1) this._paintHistory(box);
    }

    // The attempts of this session as thumbnails: a click shows one again (it can be kept)
    _paintHistory(box) {
      const s = this._s;
      const list = el("div", { class: "history" });
      for (const item of s.history) {
        const label = this.t("atlas_attempt").replace("{n}", item.n).replace("{key}", item.key || "?");
        list.append(
          el(
            "button",
            {
              class: item.token === s.photo.token ? "current" : "",
              title: label,
              onclick: () => {
                s.photo = item;
                this._paintAtlas();
              },
            },
            el("img", { src: item.keyed || item.preview, alt: label }),
          ),
        );
      }
      box.append(el("div", { class: "sub", text: this.t("atlas_history") }), list);
    }

    async _atlasCall(busy, work) {
      const s = this._s;
      s.busy = busy;
      s.message = null;
      this._paintAtlas();
      try {
        await work();
      } catch (err) {
        s.busy = null;
        s.message = { kind: "error", text: err.message || this.t("error") };
        s.forceable = err.code === "real_animation";
        this.render();
        return;
      }
      s.busy = null;
      this._paintAtlas();
    }

    async _showPrompt() {
      const s = this._s;
      await this._atlasCall(null, async () => {
        const reply = await this.ws("image_prompt", this._photoRequest());
        s.prompt = reply.prompt;
        this._adoptBackground(reply);
        s.advice = reply.advice || null;
      });
    }

    // What the server needs to prompt for the species: a plant also gets its id and the
    // fields its growth form comes from; its background is the server's unless chosen
    _photoRequest() {
      const s = this._s;
      const request = { section: s.section, kind: s.kind, species: s.species };
      if (s.kind !== "plant") return { ...request, key: s.photoKey };
      if (s.entryId) request.entry_id = s.entryId;
      request.descriptor = { zone: s.data.zone, names: s.data.names && s.data.names.en ? { en: s.data.names.en } : undefined };
      if (s.photoKeyTouched) request.key = s.photoKey;
      return request;
    }

    // A background nobody chose is the one the server advises for this species
    _adoptBackground(reply) {
      const s = this._s;
      if (s.kind === "plant" && !s.photoKeyTouched && reply.default_key) s.photoKey = reply.default_key;
    }

    // The attempts of this session, to look at again: a photo stays kept until it is saved
    _remember(photo) {
      const s = this._s;
      s.history = (s.history || []).filter((item) => item.token !== photo.token);
      s.history.push({ ...photo, n: (s.attempts = (s.attempts || 0) + 1) });
      if (s.history.length > 6) s.history.shift();
    }

    async _retry(key) {
      const s = this._s;
      if (key) {
        s.photoKey = key;
        s.photoKeyTouched = true;
      }
      await this._generatePhoto();
    }

    async _generatePhoto() {
      const s = this._s;
      await this._atlasCall("atlas_generating", async () => {
        s.photo = await this.ws("image_generate", this._photoRequest());
        this._adoptBackground(s.photo);
        this._remember(s.photo);
        s.atlas = null;
        s.force = false;
        s.forceable = false;
      });
    }

    async _uploadPhoto(file) {
      if (!file) return;
      const s = this._s;
      await this._atlasCall("uploading", async () => {
        const body = new FormData();
        body.append("file", file);
        body.append("key", s.photoKey);
        body.append("kind", s.kind);
        const reply = await this._hass.fetchWithAuth(`/api/${DOMAIN}/photo`, { method: "POST", body });
        const payload = await reply.json();
        if (!reply.ok) throw new Error(payload.message || this.t("error"));
        s.photo = payload;
        this._remember(payload);
        s.atlas = null;
        s.force = false;
        s.forceable = false;
      });
    }

    async _buildAtlas() {
      const s = this._s;
      await this._atlasCall("atlas_building", async () => {
        const result = await this.ws("image_build", {
          section: s.section,
          kind: s.kind,
          entry_id: s.entryId,
          photo: s.photo.token,
          key: s.photoKey,
          author: s.photo.source.type === "photo" ? s.author || undefined : undefined,
          license: s.photo.source.type === "photo" ? s.license || undefined : undefined,
          force: s.force,
        });
        s.atlas = { token: result.token, preview: result.preview, entryId: s.entryId };
        s.forceable = false;
      });
      if (s.preview) await this._openPreview(); // what is played follows the new atlas
      this._validateSoon(0);
    }

    async _upload(file) {
      if (!file) return;
      const s = this._s;
      const body = new FormData();
      body.append("file", file);
      s.message = { kind: "info", text: this.t("uploading") };
      this.render();
      try {
        const reply = await this._hass.fetchWithAuth(`/api/${DOMAIN}/image`, { method: "POST", body });
        const payload = await reply.json();
        if (!reply.ok) throw new Error(payload.message || this.t("error"));
        s.upload = payload;
        s.removeVisual = false;
        s.message = null;
        this.render();
        this._validateSoon(0);
      } catch (err) {
        s.message = { kind: "error", text: err.message };
        this.render();
      }
    }

    // -- checks and actions --------------------------------------------------------

    _draft() {
      const s = this._s;
      return {
        section: s.section,
        kind: s.kind,
        entry_id: s.entryId,
        data: s.data,
        visual: s.upload ? s.upload.token : undefined,
        remove_visual: s.removeVisual,
        atlas: s.atlas ? s.atlas.token : undefined,
      };
    }

    _validateSoon(delay = 500) {
      this._persist(); // every change of the draft comes here
      this.later("validate", delay, async () => {
        const s = this._s;
        if (s.mode !== "form") return;
        try {
          s.report = await this.ws("validate", this._draft());
        } catch (err) {
          s.report = { errors: [err.message], warnings: [] };
        }
        this._paintReport();
      });
    }

    _suggestSoon() {
      const s = this._s;
      if (!s.isNew || s.idTouched) return;
      this.later("suggest", 400, async () => {
        try {
          const { id } = await this.ws("suggest_id", { section: s.section, kind: s.kind, data: s.data });
          if (!s.idTouched && id) {
            s.entryId = id;
            if (this._idInput) this._idInput.value = id;
            this._validateSoon(0);
          }
        } catch {
          /* a suggestion is a convenience */
        }
      });
    }

    _paintReport() {
      const box = this._reportBox;
      const report = this._s.report;
      if (!box || !report) return;
      box.replaceChildren();
      if (report.errors.length) box.append(el("div", { class: "bad", text: this.t("errors") }), el("ul", { class: "bad" }, report.errors.map((e) => el("li", { text: e }))));
      if (report.warnings.length) box.append(el("div", { class: "warn", text: this.t("warnings") }), el("ul", { class: "warn" }, report.warnings.map((w) => el("li", { text: w }))));
      if (!report.errors.length && !report.warnings.length) box.append(el("div", { class: "good", text: this.t("validate_ok") }));
      if (this._saveButton) this._saveButton.disabled = report.errors.length > 0 || !this._s.entryId;
      if (this._proposeButton) this._proposeButton.disabled = report.errors.length > 0 || !this._s.entryId || !this._s.github.connected || !this._s.attest;
    }

    _renderActions() {
      const s = this._s;
      const bar = el("div", { class: "actions" });
      this._saveButton = el("button", { class: "btn primary", text: this.t("save"), disabled: true, onclick: () => this._save() });
      bar.append(this._saveButton);
      if (s.origin.user_copy) bar.append(el("button", { class: "btn danger", text: this.t("delete"), onclick: () => this._delete() }));
      const wrap = el("div", {}, bar);
      const propose = el("div", { class: "field" });
      if (!s.github.connected) propose.append(el("div", { class: "help", text: this.t("needs_github") }));
      propose.append(
        el("label", { class: "sub" }, el("input", {
          type: "checkbox",
          checked: s.attest,
          onchange: (event) => {
            s.attest = event.target.checked;
            this._paintReport();
          },
        }), ` ${this.t("attest")}`),
      );
      this._proposeButton = el("button", { class: "btn", text: this.t("propose"), disabled: true, onclick: () => this._propose() });
      propose.append(el("div", { class: "actions" }, this._proposeButton));
      wrap.append(propose);
      return wrap;
    }

    async _save() {
      const s = this._s;
      try {
        const result = await this.ws("save", { ...this._draft(), new: s.isNew });
        if (!result.saved) {
          s.report = result;
          this._paintReport();
          return false;
        }
        await this._openCatalog(s.section, s.kind, false);
        s.message = { kind: "info", text: this.t("saved") };
        this.render();
        return true;
      } catch (err) {
        this.fail(err);
        return false;
      }
    }

    async _propose() {
      const s = this._s;
      const entryId = s.entryId;
      const [section, kind] = [s.section, s.kind];
      if (!(await this._save())) return;
      await this._submit({ section, kind, entryId });
    }

    // Send a saved entry to the catalog. A refused (expired or revoked) token
    // keeps the request and signs in again: it is sent once the login is done.
    async _submit(request) {
      const s = this._s;
      const { section, kind, entryId } = request;
      try {
        const result = request.batch
          ? await this.ws("contribute_batch", { entries: request.batch, attest: true })
          : await this.ws("contribute", { section, kind, entry_id: entryId, attest: true });
        if (!result.submitted) {
          s.message = { kind: "error", text: result.errors.join(" ") };
        } else if (request.batch) {
          // One pull request per catalog repository
          const pulls = (result.pulls || [result]).map((pull) => `#${pull.number}`).join(", ");
          s.message = { kind: "info", text: `${this.t("proposed_batch")} ${result.count} (${pulls})` };
          s.mode = "list";
        } else {
          s.message = { kind: "info", text: `${this.t(result.appended ? "proposed_update" : "proposed")}: #${result.number}` };
        }
        s.contribs = await this.ws("contributions");
        this.render();
      } catch (err) {
        if (err && err.code === "auth_required") {
          s.pending = request;
          await this._githubStatus(false);
          if (!s.login) await this._login();
          s.message = { kind: "info", text: this.t("login_resume") };
          this.render();
          this._paintReport();
          return;
        }
        this.fail(err);
      }
    }

    // -- all the entries of the user in one pull request -----------------------------------

    async _openBatch() {
      const s = this._s;
      try {
        const items = await this.ws("pending");
        const key = (item) => `${item.section}/${item.kind}/${item.id}`;
        s.batch = { items, key, checked: new Set(items.filter((item) => !item.open_pr).map(key)), attest: false };
        s.mode = "batch";
        s.message = null;
        this.render();
      } catch (err) {
        this.fail(err);
      }
    }

    _renderBatch() {
      const s = this._s;
      const batch = s.batch;
      const wrap = el("div");
      wrap.append(
        el(
          "div",
          { class: "row" },
          el("button", { class: "btn", text: `← ${this.t("back")}`, onclick: () => { s.mode = "list"; this.render(); } }),
          el("h3", { class: "grow", text: this.t("propose_all") }),
        ),
        el("div", { class: "help", text: this.t("batch_help") }),
      );
      if (!batch.items.length) {
        wrap.append(el("div", { class: "sub", text: this.t("batch_none") }));
        return wrap;
      }
      const go = el("button", { class: "btn primary", text: this.t("batch_go"), onclick: () => this._proposeBatch() });
      const refresh = () => {
        go.disabled = !batch.attest || batch.checked.size === 0;
      };
      const rows = batch.items.map((item) => {
        const id = batch.key(item);
        return el(
          "label",
          { class: "entry" },
          el("input", {
            type: "checkbox",
            checked: batch.checked.has(id),
            disabled: !!item.open_pr,
            onchange: (event) => {
              if (event.target.checked) batch.checked.add(id);
              else batch.checked.delete(id);
              refresh();
            },
          }),
          el("span", { class: "grow" }, el("div", { text: item.label }), el("div", { class: "sub", text: `${item.kind} · ${item.id}${item.open_pr ? ` · ${this.t("batch_open")} #${item.open_pr}` : ""}` })),
        );
      });
      wrap.append(el("div", { class: "list" }, rows));
      if (!s.github.connected) wrap.append(el("div", { class: "help", text: this.t("needs_github") }));
      wrap.append(
        el("label", { class: "sub" }, el("input", {
          type: "checkbox",
          checked: batch.attest,
          onchange: (event) => {
            batch.attest = event.target.checked;
            refresh();
          },
        }), ` ${this.t("attest")}`),
        el("div", { class: "actions" }, go),
      );
      refresh();
      return wrap;
    }

    async _proposeBatch() {
      const batch = this._s.batch;
      const entries = batch.items.filter((item) => batch.checked.has(batch.key(item))).map((item) => ({ section: item.section, kind: item.kind, entry_id: item.id }));
      if (entries.length) await this._submit({ batch: entries });
    }

    async _delete() {
      const s = this._s;
      if (!window.confirm(this.t("confirm_delete"))) return;
      try {
        await this.ws("delete", { section: s.section, kind: s.kind, entry_id: s.entryId });
        await this._openCatalog(s.section, s.kind, false);
        s.message = { kind: "info", text: this.t("deleted") };
        this.render();
      } catch (err) {
        this.fail(err);
      }
    }

    // -- GitHub --------------------------------------------------------------------

    // A button copying a text; works without a secure context too.
    _copyButton(getText) {
      const button = el("button", { class: "btn", text: this.t("copy") });
      button.onclick = async () => {
        const text = getText();
        try {
          await navigator.clipboard.writeText(text);
        } catch (err) {
          const area = document.createElement("textarea");
          area.value = text;
          this.shadowRoot.append(area);
          area.select();
          document.execCommand("copy");
          area.remove();
        }
        button.textContent = this.t("copied");
        setTimeout(() => (button.textContent = this.t("copy")), 1500);
      };
      return button;
    }

    // Which pull requests each filter keeps: refused ones (closed) only show in "all".
    _contribMatches(item, filter) {
      switch (filter) {
        case "open":
          return item.state === "open";
        case "merged":
          return item.state === "merged" && !item.released;
        case "released":
          return !!item.released;
        default:
          return true;
      }
    }

    _renderContributions() {
      const s = this._s;
      const filters = ["open", "merged", "released", "all"];
      const tabs = el("div", { class: "tabs" });
      for (const filter of filters) {
        const count = s.contribs.filter((item) => this._contribMatches(item, filter)).length;
        tabs.append(
          el("button", {
            class: filter === s.contribFilter ? "on" : "",
            text: `${this.t(`filter_${filter}`)} (${count})`,
            onclick: () => {
              s.contribFilter = filter;
              this.render();
            },
          }),
        );
      }
      const shown = s.contribs.filter((item) => this._contribMatches(item, s.contribFilter));
      const rows = shown.map((item) =>
        el(
          "div",
          { class: "entry" },
          el("span", { class: "grow" }, el("a", { href: item.url, target: "_blank", rel: "noopener", text: `#${item.number} ${item.label}` }), el("div", { class: "sub", text: `${item.kind} · ${item.id}` })),
          item.released ? el("span", { class: "badge merged", text: this.t("released") }) : null,
          el("span", { class: `badge ${item.state}`, text: this.t(`state_${item.state}`) }),
        ),
      );
      return [
        el("div", { class: "row" }, el("h3", { class: "grow", text: this.t("contributions") }), el("button", { class: "btn", text: this.t("refresh"), onclick: () => this._githubStatus() })),
        tabs,
        rows.length ? el("div", { class: "list" }, rows) : el("div", { class: "sub", text: this.t("no_contributions") }),
      ];
    }

    _renderGithub() {
      const s = this._s;
      const box = el("div", {}, el("h3", { text: this.t("github") }));
      if (s.github.connected) {
        box.append(
          el(
            "div",
            { class: "row" },
            el("span", { class: "grow", text: `${this.t("connected_as")} ${s.github.login}` }),
            el("button", { class: "btn", text: this.t("disconnect"), onclick: () => this._logout() }),
          ),
        );
      } else if (s.login) {
        box.append(
          el("div", { class: "sub", text: this.t("connect_help") }),
          el("div", { class: "row" }, el("span", { class: "code grow", text: s.login.user_code }), this._copyButton(() => s.login.user_code)),
          el("a", { href: s.login.verification_uri, target: "_blank", rel: "noopener", text: s.login.verification_uri }),
          el("div", { class: "sub", text: this.t("waiting") }),
        );
      } else {
        box.append(el("button", { class: "btn", text: this.t("connect"), onclick: () => this._login() }));
      }
      if (s.mode !== "batch") box.append(el("button", { class: "btn", text: this.t("propose_all"), onclick: () => this._openBatch() }));
      if (s.contribs.length) box.append(...this._renderContributions());
      return box;
    }

    async _login() {
      const s = this._s;
      try {
        s.login = await this.ws("github_login");
        s.message = null;
        this.render();
        this._polling = true;
        this._poll(s.login.interval);
      } catch (err) {
        this.fail(err);
      }
    }

    _poll(seconds) {
      this.later("poll", Math.max(seconds, 1) * 1000, async () => {
        if (!this._polling) return;
        const s = this._s;
        try {
          const result = await this.ws("github_login_poll");
          if (result.status === "pending") {
            this._poll(result.interval);
            return;
          }
          this._polling = false;
          s.login = null;
          const pending = s.pending;
          s.pending = null;
          if (result.status === "ok") await this._githubStatus(false);
          else s.message = { kind: "error", text: this.t(result.status === "expired" ? "login_expired" : "login_denied") };
          this.render();
          this._paintReport();
          if (result.status === "ok" && pending) await this._submit(pending);
        } catch (err) {
          this._polling = false;
          s.login = null;
          this.fail(err);
        }
      });
    }

    async _logout() {
      try {
        await this.ws("github_logout");
        this._s.pending = null;
        await this._githubStatus();
        this._paintReport();
      } catch (err) {
        this.fail(err);
      }
    }
  }

  if (!customElements.get("catalog-editor-card")) {
    customElements.define("catalog-editor-card", CatalogEditorCard);
  }
  window.customCards = window.customCards || [];
  window.customCards.push({
    type: "catalog-editor-card",
    name: "Catalog editor",
    description: "Add and edit entries of the ReefTech catalogs and propose them as pull requests.",
  });
  window.CatalogEditorCard = CatalogEditorCard;
})();
