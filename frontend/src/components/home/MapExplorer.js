import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Compass,
  Layers,
  MapPin,
  Sparkles,
} from "lucide-react";
import { useCatalog } from "@/context/CatalogContext";
import { img, inr, nights } from "@/lib/sv";
import { MaskLines, Reveal } from "@/components/sv/Motion";
import WorldMap from "./WorldMap";

const PUBLIC_URL = (import.meta.env.BASE_URL || "").replace(/\/$/, "");
const MAP_BG_IMG = `${PUBLIC_URL}/assets/segments/atlas_bg_monochrome.jpg`;

function MiniPackage({ pkg, dest }) {
  const routeNames = Array.isArray(pkg.route)
    ? pkg.route.map((r) => r.name).filter(Boolean)
    : [];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link
        to={`/packages/${pkg.id}`}
        className="group relative flex items-center gap-4 rounded-xl border border-[#D6B36B]/35 bg-white/80 p-3.5 shadow-[0_4px_14px_rgba(31,36,33,0.05)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#B68B50] hover:bg-white hover:shadow-[0_10px_24px_rgba(31,36,33,0.1)]"
        data-testid={`map-package-${pkg.id}`}
      >
        <span className="h-16 w-20 shrink-0 overflow-hidden rounded-lg border border-[#D6B36B]/30 sm:h-20 sm:w-24">
          <img
            src={img(pkg.image, 320)}
            alt={pkg.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9A7432]">
            <MapPin className="h-3 w-3 shrink-0" />
            <span>{dest?.name || "Reserve"}</span>
            <span className="text-[#1F2421]/30">•</span>
            <span className="text-[#3C423E]">{nights(pkg.duration_days)}</span>
          </span>
          <span className="mt-1 block truncate font-serif text-lg text-[#1F2421] transition-colors group-hover:text-[#9A7432]">
            {pkg.title}
          </span>
          {routeNames.length > 0 && (
            <span className="mt-0.5 block truncate text-[11px] text-[#555B57]">
              Route: {routeNames.slice(0, 4).join(" → ")}
            </span>
          )}
          <span className="mt-1 block text-xs font-medium text-[#3C423E]">
            from <strong className="text-[#9A7432]">{inr(pkg.price_inr)}</strong>
          </span>
        </span>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D6B36B]/55 bg-[#FAF6EE] text-[#9A7432] transition-all duration-300 group-hover:bg-[#1F2421] group-hover:border-[#1F2421] group-hover:text-[#FAF6EE]">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </Link>
    </motion.div>
  );
}

export default function MapExplorer({ segment = null, compact = false }) {
  const { destinations = [], packages = [], segments = [], getDestination } =
    useCatalog() || {};

  // Active segment filter (locked to `segment.id` by default when rendered inside SegmentView)
  const [activeSegmentId, setActiveSegmentId] = useState(segment?.id || "all");
  const [selected, setSelected] = useState(null);
  const [showAllOnSegmentPage, setShowAllOnSegmentPage] = useState(false);

  // Sync when segment prop changes
  useEffect(() => {
    if (segment?.id) {
      setActiveSegmentId(segment.id);
      setShowAllOnSegmentPage(false);
    } else {
      setActiveSegmentId("all");
    }
  }, [segment?.id]);

  // Reset active filter if that segment was turned off
  useEffect(() => {
    if (
      !segment &&
      activeSegmentId !== "all" &&
      segments.length > 0 &&
      !segments.some((s) => s.id === activeSegmentId)
    ) {
      setActiveSegmentId("all");
    }
  }, [segment, activeSegmentId, segments]);

  // Packages matching the current segment scope
  const scopedPackages = useMemo(() => {
    if (segment?.id && !showAllOnSegmentPage) {
      return packages.filter((p) => p.segment_id === segment.id);
    }
    if (!segment && activeSegmentId !== "all") {
      return packages.filter((p) => p.segment_id === activeSegmentId);
    }
    return packages;
  }, [packages, segment, showAllOnSegmentPage, activeSegmentId]);

  // Destination IDs that have expeditions in the current segment scope
  const highlightedIds = useMemo(() => {
    const ids = Array.from(
      new Set(scopedPackages.map((p) => p.destination_id).filter(Boolean))
    );
    return ids.length > 0 ? ids : destinations.map((d) => d.id);
  }, [scopedPackages, destinations]);

  // Count of packages per destination in current scope
  const packageCounts = useMemo(() => {
    const counts = {};
    scopedPackages.forEach((p) => {
      if (p.destination_id) {
        counts[p.destination_id] = (counts[p.destination_id] || 0) + 1;
      }
    });
    return counts;
  }, [scopedPackages]);

  // Visible destination chips for quick selection
  const visibleDestinations = useMemo(() => {
    if (
      (segment?.id && !showAllOnSegmentPage) ||
      (!segment && activeSegmentId !== "all")
    ) {
      const filtered = destinations.filter((d) => highlightedIds.includes(d.id));
      return filtered.length > 0 ? filtered : destinations;
    }
    return destinations;
  }, [destinations, highlightedIds, segment, showAllOnSegmentPage, activeSegmentId]);

  // Auto-select the primary destination when on a segment page with 1 destination, or clear invalid selection
  useEffect(() => {
    if (segment?.id && !showAllOnSegmentPage) {
      if (highlightedIds.length === 1) {
        setSelected(highlightedIds[0]);
      } else if (selected && !highlightedIds.includes(selected)) {
        setSelected(null);
      }
    }
  }, [segment?.id, showAllOnSegmentPage, highlightedIds, selected]);

  const sel = selected ? getDestination(selected) : null;

  // Packages to list in the left dossier
  const list = useMemo(() => {
    if (sel) {
      const inScope = scopedPackages.filter((p) => p.destination_id === sel.id);
      return inScope.length > 0
        ? inScope
        : packages.filter((p) => p.destination_id === sel.id);
    }
    return scopedPackages;
  }, [sel, scopedPackages, packages]);

  const toggle = (id) => setSelected((cur) => (cur === id ? null : id));

  const stepDestination = (dir) => {
    if (visibleDestinations.length === 0) return;
    if (!selected) {
      setSelected(visibleDestinations[0].id);
      return;
    }
    const idx = visibleDestinations.findIndex((d) => d.id === selected);
    const nextIdx =
      (idx + dir + visibleDestinations.length) % visibleDestinations.length;
    setSelected(visibleDestinations[nextIdx].id);
  };

  const backdropImage = segment?.image
    ? img(segment.image, 1600)
    : sel?.banner
    ? img(sel.banner, 1600)
    : MAP_BG_IMG;

  return (
    <section
      className={`relative overflow-hidden bg-[#0b1711] text-ivory ${
        compact ? "py-14 sm:py-18 px-4 sm:px-6 lg:px-8" : "py-24 sm:py-32"
      }`}
      data-testid="map-explorer"
    >
      {/* Atmospheric Monochrome Backdrop Image for True Glassmorphism */}
      <img
        src={backdropImage}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-70 transition-all duration-700"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/55 via-black/30 to-[#0a0f0d]/85" />
      <div className="pointer-events-none absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-gold/10 blur-3xl" />

      <div className="relative z-10 w-full px-5 sm:px-8 lg:px-12">
        {/* Top Section Header + Segment Filter Bar */}
        <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/45 bg-gold/15 px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.26em] text-gold backdrop-blur-md">
              <Sparkles className="h-3 w-3" />
              {segment
                ? `${segment.label} · Expedition Atlas`
                : "Sacred Vista Interactive Atlas"}
            </span>
            <h2 className="mt-3 font-serif text-3xl leading-[1.06] text-ivory sm:text-5xl">
              {segment
                ? `Where ${segment.name} Journeys Unfold`
                : "Explore Our Reserves on the Map"}
            </h2>
            <p className="mt-2 max-w-2xl text-xs sm:text-sm leading-relaxed text-ivory/80">
              {segment
                ? `Select any highlighted pin on the map to inspect the reserves, best seasons, and curated ${segment.name.toLowerCase()} expeditions.`
                : "Filter by travel segment or click any pin across India and East Africa to inspect wildlife reserves, seasons, and private expeditions."}
            </p>
          </div>

          {/* Segment Scope Controls */}
          {segment ? (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setShowAllOnSegmentPage(false);
                  setSelected(null);
                }}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] backdrop-blur-md transition-all ${
                  !showAllOnSegmentPage
                    ? "border-gold bg-gold text-forest shadow-[0_8px_25px_rgba(182,139,80,0.4)]"
                    : "border-white/20 bg-black/35 text-ivory/80 hover:border-gold/60"
                }`}
              >
                <MapPin className="h-3.5 w-3.5" />
                {segment.name} Places ({
                  new Set(
                    packages
                      .filter((p) => p.segment_id === segment.id)
                      .map((p) => p.destination_id)
                  ).size
                })
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowAllOnSegmentPage(true);
                  setSelected(null);
                }}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] backdrop-blur-md transition-all ${
                  showAllOnSegmentPage
                    ? "border-gold bg-gold text-forest shadow-[0_8px_25px_rgba(182,139,80,0.4)]"
                    : "border-white/20 bg-black/35 text-ivory/80 hover:border-gold/60"
                }`}
              >
                <Layers className="h-3.5 w-3.5" />
                All Reserves ({destinations.length})
              </button>
            </div>
          ) : (
            <div
              className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1"
              data-lenis-prevent
            >
              <button
                type="button"
                onClick={() => {
                  setActiveSegmentId("all");
                  setSelected(null);
                }}
                className={`shrink-0 rounded-full border px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] backdrop-blur-md transition-all ${
                  activeSegmentId === "all"
                    ? "border-gold bg-gold text-forest shadow-[0_6px_20px_rgba(182,139,80,0.4)]"
                    : "border-white/20 bg-black/35 text-ivory/80 hover:border-gold/60"
                }`}
              >
                All Segments
              </button>
              {segments.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    setActiveSegmentId(s.id);
                    setSelected(null);
                  }}
                  className={`shrink-0 rounded-full border px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] backdrop-blur-md transition-all ${
                    activeSegmentId === s.id
                      ? "border-gold bg-gold text-forest shadow-[0_6px_20px_rgba(182,139,80,0.4)]"
                      : "border-white/20 bg-black/35 text-ivory/80 hover:border-gold/60"
                  }`}
                >
                  {s.name}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Main Two-Column Glassmorphic Grid */}
        <div className="grid items-start gap-8 lg:grid-cols-12">
          {/* ── LEFT COLUMN: Light Warm Ivory Destination & Expedition Dossier ── */}
          <div className="min-w-0 lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-[#D6B36B]/55 bg-[#FAF6EE]/95 p-6 text-[#1F2421] shadow-[0_28px_80px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-xl sm:p-7">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#D6B36B] to-transparent" />

              {/* Dossier Top Navigation Bar */}
              <div className="relative z-10 flex items-center justify-between gap-2 border-b border-[#D6B36B]/30 pb-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#9A7432]">
                    {sel ? "Selected Reserve" : "Active Scope"}
                  </p>
                  <p
                    className="mt-0.5 text-xs uppercase tracking-[0.18em] text-[#4A4F4B]"
                    data-testid="map-summary"
                  >
                    {sel
                      ? `${list.length} ${
                          list.length === 1 ? "expedition" : "expeditions"
                        } · ${sel.region}`
                      : `${visibleDestinations.length} ${
                          visibleDestinations.length === 1
                            ? "destination"
                            : "destinations"
                        } · ${list.length} ${
                          list.length === 1 ? "expedition" : "expeditions"
                        }`}
                  </p>
                </div>

                {/* Prev / Next Reserve Stepper */}
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => stepDestination(-1)}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D6B36B]/45 bg-white/80 text-[#1F2421] transition-colors hover:border-[#9A7432] hover:bg-[#1F2421] hover:text-[#FAF6EE]"
                    aria-label="Previous destination"
                    title="Previous destination"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepDestination(1)}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D6B36B]/45 bg-white/80 text-[#1F2421] transition-colors hover:border-[#9A7432] hover:bg-[#1F2421] hover:text-[#FAF6EE]"
                    aria-label="Next destination"
                    title="Next destination"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Headline */}
              <div className="relative z-10 mt-4">
                <MaskLines
                  key={sel?.id || activeSegmentId || "all"}
                  onMount
                  lines={
                    sel
                      ? [sel.name]
                      : segment
                      ? [`${segment.name}`, "Reserves"]
                      : ["A World of", "Wild Places"]
                  }
                  className="text-3xl leading-[1.06] sm:text-4xl lg:text-5xl text-[#1F2421]"
                  lineClassName="[&:nth-child(2)]:italic [&:nth-child(2)]:text-[#9A7432]"
                  testId="map-headline"
                />
              </div>

              {/* Selected Destination Spotlight Card */}
              <AnimatePresence mode="popLayout">
                {sel && (
                  <motion.div
                    key={sel.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="relative z-10 mt-5 rounded-xl border border-[#D6B36B]/45 bg-[#F2EBE0]/90 p-4 shadow-[0_6px_20px_rgba(31,36,33,0.06)]"
                    data-testid="map-destination-panel"
                  >
                    <div className="flex items-start gap-3.5">
                      {sel.banner && (
                        <img
                          src={img(sel.banner, 240)}
                          alt={sel.name}
                          className="h-16 w-20 shrink-0 rounded-lg border border-[#D6B36B]/40 object-cover"
                        />
                      )}
                      <div className="min-w-0 flex-1">
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#9A7432]">
                          <Compass className="h-3 w-3" /> {sel.country} ·{" "}
                          {Number(sel.lat).toFixed(1)}°N,{" "}
                          {Number(sel.lng).toFixed(1)}°E
                        </span>
                        <p className="mt-0.5 font-serif text-lg italic text-[#1F2421]">
                          “{sel.tagline}”
                        </p>
                      </div>
                    </div>

                    <p className="mt-3 line-clamp-3 text-xs sm:text-sm leading-relaxed text-[#3F4541]">
                      {sel.description}
                    </p>

                    {sel.best_time && (
                      <p className="mt-3 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#9A7432]">
                        <CalendarDays className="h-3.5 w-3.5 shrink-0 text-[#9A7432]" />
                        <span>Best Season: {sel.best_time}</span>
                      </p>
                    )}

                    {Array.isArray(sel.wildlife) && sel.wildlife.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {sel.wildlife.slice(0, 4).map((w) => (
                          <span
                            key={w}
                            className="rounded-full border border-[#D6B36B]/40 bg-white/80 px-2.5 py-0.5 text-[10px] font-medium text-[#2F3531]"
                          >
                            {w}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-[#D6B36B]/30 pt-3.5">
                      <Link
                        to={`/destinations/${sel.id}`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#B68B50] bg-[#D6B36B] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#1F2421] shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#1F2421] hover:border-[#1F2421] hover:text-[#FAF6EE]"
                        data-testid="map-view-destination-btn"
                      >
                        Explore Destination <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                      {visibleDestinations.length > 1 && (
                        <button
                          type="button"
                          onClick={() => setSelected(null)}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#1F2421]/20 bg-white/80 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2F3531] hover:border-[#9A7432] hover:text-[#9A7432] transition-colors"
                          data-testid="map-view-all-btn"
                        >
                          Show All Places
                        </button>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Scrollable Expedition List */}
              <div className="relative z-10 mt-6">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#9A7432]">
                    {sel
                      ? `Curated Expeditions in ${sel.name}`
                      : "Matching Expeditions"}
                  </span>
                  <span className="rounded-full border border-[#D6B36B]/50 bg-[#F2EBE0] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#9A7432]">
                    {list.length}
                  </span>
                </div>

                <div
                  className="max-h-[360px] space-y-2.5 overflow-y-auto overscroll-contain pr-1"
                  data-lenis-prevent
                  data-testid="map-package-list"
                >
                  <AnimatePresence mode="popLayout" initial={false}>
                    {list.map((p) => (
                      <MiniPackage
                        key={p.id}
                        pkg={p}
                        dest={getDestination(p.destination_id)}
                      />
                    ))}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>

          {/* ── RIGHT COLUMN: Light Warm Ivory Interactive Map Stage ── */}
          <div className="min-w-0 lg:col-span-7">
            <div className="relative overflow-hidden rounded-2xl border border-[#D6B36B]/55 bg-[#FAF6EE]/95 p-5 text-[#1F2421] shadow-[0_28px_80px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-xl sm:p-7">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#D6B36B] to-transparent" />

              <div className="relative z-10">
                <Reveal y={16}>
                  <WorldMap
                    destinations={destinations}
                    selectedId={selected}
                    onSelect={toggle}
                    highlightedIds={highlightedIds}
                    packageCounts={packageCounts}
                  />
                </Reveal>

                <p className="mt-3 text-center text-[11px] text-[#555B57]">
                  Masai Mara is shown in the Kenya inset (East Africa) — click any glowing pin or destination pill below to zoom in.
                </p>

                {/* Interactive Light Destination Chips */}
                <div
                  className="no-scrollbar mt-5 flex gap-2 overflow-x-auto pb-1 lg:flex-wrap lg:justify-center"
                  data-lenis-prevent
                >
                  {visibleDestinations.length > 1 && (
                    <button
                      type="button"
                      onClick={() => setSelected(null)}
                      aria-pressed={!selected}
                      className={`flex shrink-0 items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold tracking-wide transition-all ${
                        !selected
                          ? "border-[#1F2421] bg-[#1F2421] text-[#FAF6EE] shadow-[0_6px_18px_rgba(31,36,33,0.22)]"
                          : "border-[#D6B36B]/45 bg-white/80 text-[#2F3531] hover:border-[#9A7432] hover:text-[#9A7432]"
                      }`}
                    >
                      All ({visibleDestinations.length})
                    </button>
                  )}

                  {destinations.map((d) => {
                    const isActive = selected === d.id;
                    const inScope = highlightedIds.includes(d.id);
                    const count = packageCounts[d.id] || 0;
                    return (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => toggle(d.id)}
                        aria-pressed={isActive}
                        data-testid={`map-chip-${d.id}`}
                        className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium tracking-wide transition-all ${
                          isActive
                            ? "border-[#1F2421] bg-[#1F2421] text-[#FAF6EE] font-semibold shadow-[0_6px_18px_rgba(31,36,33,0.25)]"
                            : inScope
                            ? "border-[#D6B36B]/55 bg-white/85 text-[#1F2421] hover:border-[#9A7432]"
                            : "border-[#1F2421]/10 bg-[#F2EBE0]/65 text-[#1F2421]/45 hover:border-[#D6B36B]/50 hover:text-[#1F2421]/80"
                        }`}
                      >
                        <MapPin
                          className={`h-3.5 w-3.5 ${
                            isActive
                              ? "text-[#D6B36B]"
                              : inScope
                              ? "text-[#9A7432]"
                              : "text-[#1F2421]/35"
                          }`}
                        />
                        <span>{d.name}</span>
                        {count > 0 && (
                          <span
                            className={`rounded-full px-1.5 py-0.2 font-mono text-[10px] font-bold ${
                              isActive
                                ? "bg-[#D6B36B]/25 text-[#D6B36B]"
                                : "bg-[#F2EBE0] text-[#9A7432]"
                            }`}
                          >
                            {count}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
