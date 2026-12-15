// frontend/src/utils/displayLabels.js
// Presentation-only German labels for category/layer-name strings that come
// straight from the data pipeline (catalog_portal.csv / data/register_layers.py).
// The underlying category/display_name values are left completely untouched —
// they're used as object keys, sort order, and band_display_modes.json lookups —
// only what's rendered here is translated, per translations/UI_translation_EN_DE-CC.xlsx.

const CATEGORY_LABELS = {
  reference: 'Bezugszeitraum',
};

// Category headers (Sidebar group header, Active Layers panel's
// category/subcategory label). SSP2-4.5 / SSP3-7.0 are left unchanged per
// the translation sheet ("Scenario names, probably unchanged").
export function translateCategoryLabel(category) {
  if (!category) return category;
  return CATEGORY_LABELS[category.toLowerCase()] || category;
}

// Fuller heading used only in the Sidebar's layer-browser category header,
// which has room for it — prefixes the scenario code with "Klimaszenario"
// (singular — each category header names exactly one scenario, so the
// earlier "Klimaszenarien" plural was grammatically wrong, caught in
// stakeholder review) so SSP2-4.5/SSP3-7.0 read as climate scenarios rather
// than bare codes. Deliberately NOT used in the compact Active Layers panel
// label (translateCategoryLabel above), which has no room for it and would
// just truncate it away.
const CATEGORY_HEADINGS = {
  reference: 'Bezugszeitraum',
  'ssp2-4.5': 'Klimaszenario SSP2-4.5',
  'ssp3-7.0': 'Klimaszenario SSP3-7.0',
};

export function translateCategoryHeading(category) {
  if (!category) return category;
  return CATEGORY_HEADINGS[category.toLowerCase()] || category;
}

const KIND_LABELS = {
  absolute: 'Absolutwerte',
  delta: 'Änderung',
};

// display_name is always "<kind> <yyyy>-<yyyy>" (e.g. "absolute 1971-2000",
// "delta 2021-2050" — see catalog_portal.csv). Swaps the English kind word
// for German and the hyphen for an en dash, matching the two examples in
// the translation sheet ('Absolute 1971-2000' -> 'Absolutwerte 1971–2000').
const DISPLAY_NAME_RE = /^(absolute|delta)\s+(\d{4})-(\d{4})$/i;

export function translateLayerDisplayName(name) {
  if (!name) return name;
  const match = name.match(DISPLAY_NAME_RE);
  if (!match) return name;
  const kind = KIND_LABELS[match[1].toLowerCase()];
  return `${kind} ${match[2]}–${match[3]}`;
}

// Pixel-value popup row labels (layer.bandLabels, DB-sourced — e.g.
// "median", "p17", "p83", "p05", "p95", "agree"). "agree" is the model
// agreement row on delta layers (the share of models whose projected change
// has the same sign as the median change — see docs/Methodik, Ensemble-
// Statistik), translated to "Trendkonsens". The p-notation labels
// (p17/p83/...) are standard statistical shorthand understood as-is in
// German too, so they're deliberately left unchanged — anything not listed
// here passes through.
const BAND_LABEL_TRANSLATIONS = {
  median: 'Median',
  agree: 'Trendkonsens',
};

export function translateBandLabel(label) {
  if (!label) return label;
  return BAND_LABEL_TRANSLATIONS[label.toLowerCase()] || label;
}
