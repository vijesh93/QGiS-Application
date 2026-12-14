// frontend/src/constants/infoContent.js
// German explanatory text shown in InfoButton popovers next to scenario /
// reference-period / climate-variable names in the sidebar. Source text is
// translations/Page_Info_DE_261201.docx ("Kartenlayer" section) — the
// stakeholder-reviewed wording, kept verbatim rather than re-summarised so
// the popover never says something the full info page doesn't also say.

export const CATEGORY_INFO = {
  reference: {
    title: 'Bezugszeitraum (1971–2000)',
    body: 'Der Bezugszeitraum beschreibt das beobachtete Klima der Jahre 1971–2000 auf Grundlage der HYRAS-DE-Rasterdaten (v6.1) des Deutschen Wetterdienstes (DWD, 2025). Er ist die Basis für alle im Portal dargestellten Änderungen: Die Auswahl eines „Änderung“-Layers zeigt die Differenz zwischen dem jeweiligen Zukunftszeitraum und diesem Bezugszeitraum.',
  },
  'ssp2-4.5': {
    title: 'SSP2-4.5 – Mittlerer Weg',
    // Short scenario name, rendered as its own line under the category
    // heading in the Sidebar (see CATEGORY_HEADINGS/CategorySection) —
    // only present for the two scenario categories, not for Bezugszeitraum,
    // which has no separate short name distinct from the heading itself.
    heading: 'Mittlerer Weg',
    body: 'Dieses Szenario beschreibt einen „mittleren Weg“: Die heutigen gesellschaftlichen, wirtschaftlichen und technologischen Trends setzen sich weitgehend fort, und die Klimapolitik macht mäßige, aber ungleichmäßige Fortschritte. Die Emissionen bleiben bis zur Mitte des Jahrhunderts etwa auf heutigem Niveau und gehen danach langsam zurück. Bis zum Ende des Jahrhunderts erreicht die globale Erwärmung etwa 2,7 °C gegenüber dem vorindustriellen Niveau. Damit werden die Pariser Klimaziele verfehlt, die stärkste Erwärmung wird jedoch vermieden.',
  },
  'ssp3-7.0': {
    title: 'SSP3-7.0 – Regionale Rivalität',
    heading: 'Regionale Rivalität',
    body: 'In diesem Szenario stellen die Staaten nationale Interessen und Sicherheit in den Vordergrund, und die internationale Zusammenarbeit beim Klimaschutz bleibt schwach. Die Emissionen steigen im gesamten Jahrhundert weiter an. Bis zum Ende des Jahrhunderts erreicht die globale Erwärmung etwa 3,6 °C gegenüber dem vorindustriellen Niveau. Es handelt sich um ein Szenario mit hohen Emissionen, das die Folgen von wenig oder keinem zusätzlichen Klimaschutz zeigt. SSP3-7.0 wird in diesem Sinne als realistisches Hochemissions-Referenzszenario betrachtet.',
  },
};

// Each entry's `name` replaces the raw "BIO01" etc. code everywhere it's
// shown in the UI (sidebar subcategory heading, Active Layers panel,
// pixel-value popup header) — see translateVariableName() below. `unit` is
// the measurement unit for that variable's values, used as the pixel-value
// popup's percentile-table column header. `title`/`body` are unchanged,
// still used by the InfoButton popover (title keeps the "BIO1 –" code
// prefix there since it's useful context inside the detailed popover).
export const VARIABLE_INFO = {
  bio01: {
    name: 'Jahresdurchschnittstemperatur (°C)',
    unit: '°C',
    title: 'BIO1 – Jahresdurchschnittstemperatur (°C)',
    body: 'Die mittlere Lufttemperatur über das gesamte Jahr. Sie ist das allgemeinste Maß dafür, wie warm ein Ort ist, und fasst die Erwärmung im Zeitverlauf am deutlichsten zusammen. Für Gewässer ist sie ein guter Näherungswert für langfristige Änderungen der Wassertemperatur.',
  },
  bio05: {
    name: 'Höchsttemperatur des wärmsten Monats (°C)',
    unit: '°C',
    title: 'BIO5 – Höchsttemperatur des wärmsten Monats (°C)',
    body: 'Das Mittel der täglichen Höchsttemperaturen im wärmsten Monat des Jahres, meist Juli oder August. Sie beschreibt die Sommerhitze und ist relevant für Hitzestress, Sauerstoffmangel und die oberen Temperaturgrenzen von kälteliebenden Arten wie Forelle und Äsche.',
  },
  bio06: {
    name: 'Tiefsttemperatur des kältesten Monats (°C)',
    unit: '°C',
    title: 'BIO6 – Tiefsttemperatur des kältesten Monats (°C)',
    body: 'Das Mittel der täglichen Tiefsttemperaturen im kältesten Monat des Jahres, meist Januar. Sie beschreibt die Winterkälte und ist relevant für Eisbedeckung, Überwinterungsbedingungen und die Frage, ob sich Warmwasserarten etablieren können.',
  },
  bio12: {
    name: 'Jahresniederschlag (mm)',
    unit: 'mm',
    title: 'BIO12 – Jahresniederschlag (mm)',
    body: 'Der gesamte Niederschlag eines Jahres, einschließlich Regen und Schnee. Der Niederschlag speist die Flüsse, Bäche, Seen und das Grundwasser Baden-Württembergs und ist daher ein zentraler Indikator dafür, auf wie viel Wasser die Ökosysteme der Region zählen können.',
  },
};

export function getCategoryInfo(category) {
  if (!category) return null;
  return CATEGORY_INFO[category.toLowerCase()] || null;
}

export function getVariableInfo(subcategory) {
  if (!subcategory) return null;
  return VARIABLE_INFO[subcategory.toLowerCase()] || null;
}

// Display label used everywhere a variable's raw code ("bio01") would
// otherwise show — falls back to the raw code for any variable not yet in
// VARIABLE_INFO, so a future dataset doesn't go blank.
export function translateVariableName(subcategory) {
  if (!subcategory) return subcategory;
  return getVariableInfo(subcategory)?.name || subcategory;
}
