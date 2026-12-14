import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Settings2, Search, X, ChevronDown, ChevronLeft, Eye, EyeOff } from 'lucide-react';
import { APP_TITLE, APP_SUBTITLE } from '../constants/brand';
import { translateCategoryHeading, translateLayerDisplayName } from '../utils/displayLabels';
import { getCategoryInfo, getVariableInfo } from '../constants/infoContent';
import InfoButton from './InfoButton';

// One accent colour per category, cycling if there are more than 8 categories
const CATEGORY_COLORS = [
  '#4FC3F7', '#81C784', '#FFB74D', '#F48FB1',
  '#CE93D8', '#80DEEA', '#FFCC02', '#A5D6A7',
];

// ─────────────────────────────────────────────────────────────────────────────
// Main Sidebar component
// ─────────────────────────────────────────────────────────────────────────────
const Sidebar = ({
  // ── Base map controls (your existing props) ──
  BaseMapTransparency,
  setBaseMapTransparency,
  // ── Master time control — drives every active multi-band layer at once ──
  masterTimePct,       // number 0-100
  onMasterTimeChange,  // function(pct) — updates the slider and every active layer's band
  showMasterTimeControl, // boolean — whether any active layer can actually be scrubbed
                         // (sequence-mode, bandCount > 1); hidden otherwise rather than
                         // shown doing nothing, which read as more confusing than useful
  // ── Layer browser props (new, passed from App.jsx) ──
  groupedLayers,      // { [category]: { [subcategory]: layer[] } }
  activeLayers,       // { [layerId]: true/false }
  opacities,          // { [layerId]: 0-100 }
  loading,            // boolean — true while fetching from backend
  error,              // string | null — set if fetch failed (mock data used)
  searchQuery,        // string — current search text
  setSearchQuery,     // function — updates search text
  rasterCount,        // number | null — total COG files found
  expandedCategories, // { [category]: true/false }
  activeCount,        // number — how many layers are currently visible
  toggleLayer,        // function(layerId) — show/hide a layer
  setLayerOpacity,    // function(layerId, 0-100) — change a layer's opacity
  toggleCategory,     // function(category) — collapse/expand a category section
  clearAllLayers,     // function() — hide all layers at once
  // ── Whole-sidebar collapse (new) ──
  collapsed,          // boolean — true when the sidebar is retracted to a thin rail
  onToggleCollapsed,  // function() — flips `collapsed`
}) => {

  // Build a stable category → colour mapping so colours don't shift as
  // categories are filtered by search
  const allCategoryNames = Object.keys(groupedLayers);
  const catColor = {};
  allCategoryNames.forEach((cat, i) => {
    catColor[cat] = CATEGORY_COLORS[i % CATEGORY_COLORS.length];
  });

  // The master time slider fires onChange on every pixel of drag; committing
  // each one would cascade into a fresh TiTiler request per active layer per
  // pixel. Its visual position follows the drag instantly via local state,
  // but onMasterTimeChange (which triggers those requests) only fires on
  // release — mouse, touch, or keyboard.
  const [dragTimePct, setDragTimePct] = useState(masterTimePct);
  useEffect(() => {
    setDragTimePct(masterTimePct);
  }, [masterTimePct]);
  const commitMasterTime = (e) => onMasterTimeChange(Number(e.target.value));

  // w-96 (not the original w-80): the longest German variable names (e.g.
  // "Höchsttemperatur des wärmsten Monats (°C)") wrapped their "(°C)" unit
  // onto its own line at 320px, pushing the info button down with it — see
  // the subcategory label below.
  return (
    <aside className={`${collapsed ? 'w-12' : 'w-96'} relative transition-all duration-300 ease-in-out bg-bawu-schwarz text-white font-bawu-sans h-full flex flex-col shadow-xl z-10 flex-shrink-0`}>

      {/* ── Collapse/expand toggle — always rendered, rides the aside's own
           width transition so it ends up pinned to the screen's left edge
           once collapsed ─────────────────────────────────────────────────── */}
      <button
        onClick={onToggleCollapsed}
        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        className="absolute -right-3 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center w-7 h-7 rounded-full bg-bawu-grau-5 hover:bg-bawu-grau-4 border border-bawu-grau-5 shadow-lg"
      >
        <ChevronLeft size={16} className={`transition-transform ${collapsed ? 'rotate-180' : ''}`} />
      </button>

      {!collapsed && (
      <>
      {/* ── Header ─────────────────────────────────────────────────────────── */}
      <div className="p-5 border-b border-bawu-grau-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img
            src="/BaWue_Logo_Flag_rgb.svg"
            alt="Land Baden-Württemberg"
            className="h-8 w-auto flex-shrink-0"
            onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = '/logo-placeholder.svg'; }}
          />
          <div className="leading-tight">
            <h1 className="text-lg font-bold tracking-tight">{APP_TITLE}</h1>
            <p className="text-[11px] font-normal text-bawu-grau-4 tracking-wide">{APP_SUBTITLE}</p>
          </div>
        </div>
        {/* Total raster count badge */}
        {rasterCount !== null && (
          <div className="flex flex-col items-end leading-none">
            <span className="text-bawu-gelb font-mono font-bold text-sm">
              {rasterCount.toLocaleString()}
            </span>
            <span className="text-bawu-grau-4 text-xs uppercase tracking-widest">Layer</span>
          </div>
        )}
      </div>
      
      {/* ── Base Map Controls (your existing slider) ───────────────────── */}
      <div className="p-5 border-b border-bawu-grau-6">
        <div className="flex items-center gap-2 mb-3 text-bawu-grau-3">
          <Settings2 size={15} />
          <span className="text-xs font-semibold uppercase tracking-wider">Karteneinstellungen</span>
        </div>
        <div className="bg-bawu-grau-6 p-4 rounded-lg border border-bawu-grau-5">
          <label className="block text-sm font-medium mb-3">
            Transparenz Hintergrundkarte
          </label>
          <input
            type="range"
            className="w-full h-2 bg-bawu-grau-5 rounded-lg appearance-none cursor-pointer accent-bawu-gelb"
            min="0" max="100"
            value={BaseMapTransparency}
            onChange={(e) => setBaseMapTransparency(Number(e.target.value))}
          />
          <div className="flex justify-between text-xs text-bawu-grau-4 mt-2 font-mono">
            <span>0%</span>
            <span>{BaseMapTransparency}%</span>
            <span>100%</span>
          </div>
        </div>

        {/* Master time control — moves every active time-series (sequence-
            mode) layer at once. Hidden entirely when no active layer can
            actually be scrubbed (applyMasterPercentage already no-ops for
            single-band and distribution-mode layers) — showing a slider
            that visibly does nothing is more confusing than just not
            showing it, and it also frees up space for the layer list
            below when it isn't relevant. */}
        {showMasterTimeControl && (
          <div className="bg-bawu-grau-6 p-4 rounded-lg border border-bawu-grau-5 mt-3">
            <label className="block text-sm font-medium mb-3">
              Time Position
            </label>
            <input
              type="range"
              className="w-full h-2 bg-bawu-grau-5 rounded-lg appearance-none cursor-pointer accent-bawu-gelb"
              min="0" max="100"
              value={dragTimePct}
              onChange={(e) => setDragTimePct(Number(e.target.value))}
              onMouseUp={commitMasterTime}
              onTouchEnd={commitMasterTime}
              onKeyUp={commitMasterTime}
            />
            <div className="flex justify-between text-xs text-bawu-grau-4 mt-2 font-mono">
              <span>Earliest</span>
              <span>{dragTimePct}%</span>
              <span>Latest</span>
            </div>
            <p className="text-[11px] text-bawu-grau-4 mt-2 leading-snug">
              Scrubs every active multi-band layer to the same relative position in
              its own time range. Layers without multiple timesteps are unaffected.
            </p>
          </div>
        )}
      </div>

      {/* Search bar */}
      <div className="px-4 py-3 border-b border-bawu-grau-6">
        <div className="flex items-center gap-2 bg-bawu-grau-6 border border-bawu-grau-5 rounded-lg px-3 py-2 focus-within:border-bawu-gelb focus-within:ring-1 focus-within:ring-bawu-gelb/20">
          <Search size={13} className="text-bawu-grau-4 flex-shrink-0" />
          <input
            type="text"
            placeholder="Klimavariable suchen"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 bg-transparent border-none outline-none text-sm text-white placeholder-bawu-grau-4"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              aria-label="Suche löschen"
              title="Suche löschen"
              className="text-bawu-grau-4 hover:text-bawu-grau-2 text-base leading-none"
            >
              <X size={14} />
            </button>
          )}
        </div>
      </div>
      <div>
        {/* Active layers summary bar */}
          {activeCount > -1 && (
            <div className="flex items-center gap-2 px-4 py-2 bg-bawu-grau-6/50 border-b border-bawu-grau-6">
              {/* Animated pulse dot */}
              <span className="w-2 h-2 rounded-full bg-bawu-gelb animate-pulse flex-shrink-0" />
              <span className="text-xs text-bawu-grau-3 flex-1">
                Sichtbare Layer: {activeCount}
              </span>
              <button
                onClick={clearAllLayers}
                className="text-xs text-bawu-grau-4 border border-bawu-grau-5 rounded px-2 py-0.5 hover:border-bawu-fehler-hell hover:text-bawu-fehler-hell transition-colors"
              >
                Alle entfernen
              </button>
            </div>
          )}
      </div>

      {/* ── Scrollable content ─────────────────────────────────────────────── */}
      <div className="flex-1 overflow-y-auto flex flex-col">

        {/* ── Layer Browser ──────────────────────────────────────────────── */}
        <div className="flex flex-col flex-1">

          {/* Active layers summary bar */}
          {/* Loading state */}
          {loading && (
            <div className="flex items-center gap-3 px-4 py-6 text-bawu-grau-4 text-sm">
              <div className="w-4 h-4 border-2 border-bawu-grau-5 border-t-bawu-gelb rounded-full animate-spin flex-shrink-0" />
              Loading layers…
            </div>
          )}

          {/* Error / offline notice */}
          {error && !loading && (
            <div className="flex items-center gap-2 px-4 py-2 text-bawu-orange-hell text-xs border-b border-bawu-grau-6 bg-bawu-orange-dunkel/20">
              <span>⚠</span> Backend unavailable — showing demo data
            </div>
          )}

          {/* Empty search result */}
          {!loading && Object.keys(groupedLayers).length === 0 && (
            <p className="px-4 py-6 text-sm text-bawu-grau-4 text-center">
              No layers match your search.
            </p>
          )}

          {/* Category list */}
          {!loading && Object.entries(groupedLayers).map(([category, subgroups], catIndex) => {
            const isExpanded = expandedCategories[category] !== false;
            const color = catColor[category] || CATEGORY_COLORS[0];
            const totalInCat = Object.values(subgroups).flat().length;
            const activeInCat = Object.values(subgroups).flat()
              .filter((l) => activeLayers[l.id]).length;

            return (
              <CategorySection
                key={category}
                category={category}
                subgroups={subgroups}
                isExpanded={isExpanded}
                color={color}
                totalInCat={totalInCat}
                activeInCat={activeInCat}
                activeLayers={activeLayers}
                opacities={opacities}
                onToggleCategory={() => toggleCategory(category)}
                onToggleLayer={toggleLayer}
                onSetOpacity={setLayerOpacity}
              />
            );
          })}
        </div>
      </div>

      {/* ── Footer ─────────────────────────────────────────────────────────── */}
      <div className="px-4 py-3 border-t border-bawu-grau-6 flex flex-col gap-1.5 text-xs text-bawu-grau-4">
        <div className="flex gap-2 font-mono">
          <span>{APP_TITLE}</span>
          <span>·</span>
          <span>© {new Date().getFullYear()}</span>
          <span>·</span>
          <Link to="/projektinfo" className="hover:text-bawu-grau-2 hover:underline">
            Projektinfo
          </Link>
        </div>
        <nav aria-label="Rechtliche Seiten" className="flex gap-3">
          <Link to="/impressum" className="hover:text-bawu-grau-2 hover:underline">
            Impressum
          </Link>
          <Link to="/datenschutz" className="hover:text-bawu-grau-2 hover:underline">
            Datenschutz
          </Link>
          <Link to="/barrierefreiheit" className="hover:text-bawu-grau-2 hover:underline">
            Barrierefreiheit
          </Link>
        </nav>
      </div>
      </>
      )}
    </aside>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// CategorySection — one collapsible group (e.g. "Topography")
// ─────────────────────────────────────────────────────────────────────────────
function CategorySection({
  category, subgroups, isExpanded, color,
  totalInCat, activeInCat,
  activeLayers, opacities,
  onToggleCategory, onToggleLayer, onSetOpacity,
}) {
  const categoryInfo = getCategoryInfo(category);
  return (
    <div className="border-b border-bawu-grau-6">
      {/* Category header — a div (not a <button>) because it contains its
          own nested InfoButton <button>; nesting a real <button> inside a
          <button> is invalid HTML and browsers mangle it, so keyboard
          activation is wired up manually instead. */}
      <div
        role="button"
        tabIndex={0}
        onClick={onToggleCategory}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onToggleCategory(); }
        }}
        className="w-full flex items-center gap-2 px-4 py-2.5 text-left hover:bg-bawu-grau-6/60 transition-colors group cursor-pointer"
      >
        {/* Coloured accent bar */}
        <span
          className="w-0.5 h-4 rounded-full flex-shrink-0"
          style={{ background: color }}
        />
        {/* Two-line layout for scenario categories (SSP2-4.5/SSP3-7.0): the
            code on top, the scenario's short name + info button below it —
            cramming both onto one uppercase, tracking-wider line overflowed
            the sidebar's width. Categories with no `heading` (Bezugszeitraum)
            keep the single-line layout with the info button inline. */}
        <span className="flex-1 min-w-0 leading-tight">
          <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-bawu-grau-3 group-hover:text-white transition-colors">
            {translateCategoryHeading(category)}
            {categoryInfo && !categoryInfo.heading && (
              <InfoButton id={`category:${category}`} title={categoryInfo.title} body={categoryInfo.body} />
            )}
          </span>
          {categoryInfo?.heading && (
            <span className="flex items-center gap-1.5 text-[11px] font-normal normal-case tracking-normal text-bawu-grau-4">
              {categoryInfo.heading}
              <InfoButton id={`category:${category}`} title={categoryInfo.title} body={categoryInfo.body} />
            </span>
          )}
        </span>
        {/* Active layer dot + count */}
        <span className="flex items-center gap-1 text-xs font-mono text-bawu-grau-4">
          {activeInCat > 0 && (
            <span
              className="w-1.5 h-1.5 rounded-full animate-pulse"
              style={{ background: color }}
            />
          )}
          {totalInCat}
        </span>
        {/* Chevron */}
        <ChevronDown
          size={14}
          className={`text-bawu-grau-4 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
        />
      </div>

      {/* Subcategory + layer rows */}
      {isExpanded && (
        <div className="pb-1">
          {Object.entries(subgroups).map(([subcategory, layers]) => {
            const variableInfo = getVariableInfo(subcategory);
            return (
            <div key={subcategory}>
              {/* Subcategory label (only shown if non-empty). Shows the
                  variable's full German name (e.g. "Jahresdurchschnitts-
                  temperatur (°C)") rather than the raw code ("bio01") —
                  no longer forced uppercase/tracking-widest like a short
                  code tag, since it's now a readable phrase that can wrap. */}
              {subcategory && (
                <div className="px-4 pl-7 pt-2 pb-1 flex items-center gap-1.5 text-xs font-semibold text-bawu-grau-4">
                  {variableInfo?.name || subcategory}
                  {variableInfo && (
                    <InfoButton
                      id={`variable:${category}:${subcategory}`}
                      title={variableInfo.title}
                      body={variableInfo.body}
                    />
                  )}
                </div>
              )}
              {/* Individual layer rows */}
              {layers.map((layer) => (
                <LayerRow
                  key={layer.id}
                  layer={layer}
                  isActive={!!activeLayers[layer.id]}
                  opacity={opacities[layer.id] ?? 80}
                  accentColor={color}
                  onToggle={() => onToggleLayer(layer.id)}
                  onOpacityChange={(val) => onSetOpacity(layer.id, val)}
                />
              ))}
            </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// LayerRow — a single layer with toggle checkbox and expandable opacity slider
// ─────────────────────────────────────────────────────────────────────────────
function LayerRow({ layer, isActive, opacity, accentColor, onToggle, onOpacityChange }) {
  // Controls whether the opacity slider panel is shown
  const [opacityOpen, setOpacityOpen] = useState(false);

  return (
    <div className={`transition-colors ${isActive ? 'bg-bawu-grau-6/30' : ''}`}>
      {/* Main row */}
      <div className="flex items-center gap-2 px-4 pl-7 py-1.5 hover:bg-bawu-grau-6/40 group">

        {/* Toggle checkbox */}
        <button
          onClick={onToggle}
          title={isActive ? 'Hide layer' : 'Show layer'}
          aria-label={`${layer.name}: ${isActive ? 'Hide layer' : 'Show layer'}`}
          aria-pressed={isActive}
          className={`w-4 h-4 rounded flex-shrink-0 border flex items-center justify-center transition-all ${
            isActive
              ? 'border-transparent'
              : 'border-bawu-grau-5 hover:border-bawu-grau-3 bg-transparent'
          }`}
          style={isActive ? { background: accentColor, boxShadow: `0 0 6px ${accentColor}66` } : {}}
        >
          {isActive && (
            <svg width="9" height="9" viewBox="0 0 10 10" fill="none">
              <path d="M2 5l2.5 2.5L8 3" stroke="white" strokeWidth="1.6"
                strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </button>

        {/* Layer name + metadata tags */}
        <div className="flex-1 min-w-0">
          <span className="text-sm text-bawu-grau-2 block truncate">{translateLayerDisplayName(layer.name)}</span>
          <div className="flex gap-1 mt-0.5 flex-wrap">
            {layer.resolution && (
              <span className="text-bawu-grau-4 font-mono text-xs bg-bawu-grau-6 border border-bawu-grau-5 rounded px-1">
                {layer.resolution}
              </span>
            )}
            {layer.year && (
              <span className="text-bawu-grau-4 font-mono text-xs bg-bawu-grau-6 border border-bawu-grau-5 rounded px-1">
                {layer.year}
              </span>
            )}
          </div>
        </div>

        {/* Opacity button — only shown when the layer is active */}
        {isActive && (
          <button
            onClick={() => setOpacityOpen(!opacityOpen)}
            title="Adjust opacity"
            aria-label={`${layer.name}: opacity ${opacityOpen ? 'controls open' : 'controls closed'}, currently ${opacity}%`}
            aria-expanded={opacityOpen}
            className={`flex items-center gap-1 text-xs font-mono px-1.5 py-0.5 rounded border transition-colors ${
              opacityOpen
                ? 'border-bawu-gelb text-bawu-gelb'
                : 'border-bawu-grau-5 text-bawu-grau-4 hover:border-bawu-grau-3 hover:text-bawu-grau-2'
            }`}
          >
            {opacityOpen ? <EyeOff size={11} /> : <Eye size={11} />}
            {opacity}%
          </button>
        )}
      </div>

      {/* Opacity slider panel — slides open when the eye button is clicked */}
      {isActive && opacityOpen && (
        <div className="px-4 pl-11 pb-3 bg-black/30 border-t border-bawu-grau-6/60">
          <div className="pt-2">
            <div className="flex items-center gap-2">
              <span className="text-xs text-bawu-grau-4 font-mono w-6">0%</span>
              <input
                type="range"
                min="0" max="100" step="5"
                value={opacity}
                onChange={(e) => onOpacityChange(Number(e.target.value))}
                className="flex-1 h-1.5 rounded appearance-none cursor-pointer"
                style={{ accentColor: accentColor }}
                aria-label={`${layer.name} opacity`}
              />
              <span className="text-xs text-bawu-grau-4 font-mono w-8 text-right">100%</span>
            </div>
            {layer.description && (
              <p className="text-xs text-bawu-grau-4 mt-2 leading-relaxed border-t border-bawu-grau-6 pt-2">
                {layer.description}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Sidebar;