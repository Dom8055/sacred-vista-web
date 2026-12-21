import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useCatalog } from "@/context/CatalogContext";
import { HOME_DEFAULT } from "@/data/site";
import { img } from "@/lib/sv";
import { scrollToTop, scrollToEl } from "@/hooks/useLenis";

const PUBLIC_URL = (import.meta.env.BASE_URL || "").replace(/\/$/, "");
const LUXURY_EASE = [0.16, 1, 0.3, 1];
const LUXURY_EASE_CSS = "cubic-bezier(0.16, 1, 0.3, 1)";

// Seven travel segments with Wildlife as the primary signature centrepiece
const SLICES = [
  {
    id: "adventure",
    name: "Nature & Adventure",
    title: "NATURE & ADVENTURE",
    subtitle: "High-Altitude Trails & Passes",
    description:
      "Guided Himalayan trails, scenic mountain passes, and raw wilderness camps crafted for unhurried outdoor exploration.",
    gif: `${PUBLIC_URL}/assets/segments/nature_adventure_home.gif`,
    poster: `${PUBLIC_URL}/assets/segments/nature_adventure_home.jpeg`,
    objectPosition: "50% 42%",
  },
  {
    id: "corporate",
    name: "Corporate MICE",
    title: "CORPORATE MICE",
    subtitle: "Off-sites & Leadership Retreats",
    description:
      "Seamless executive off-sites and incentive retreats in serene nature lodges designed for focus, bonding, and clarity.",
    video: `${PUBLIC_URL}/assets/segments/corporate_hero.mp4`,
    poster: `${PUBLIC_URL}/assets/segments/corporate_home.jpg`,
    objectPosition: "50% 45%",
  },
  {
    id: "leisure",
    name: "Leisure",
    title: "LEISURE",
    subtitle: "Slow Travel & Private Villas",
    description:
      "Unhurried private getaways, handpicked boutique estates, and bespoke family escapes curated around your pace.",
    gif: `${PUBLIC_URL}/assets/segments/leisure_trip.gif`,
    poster: `${PUBLIC_URL}/assets/segments/leisure_home.jpeg`,
    objectPosition: "50% 48%",
  },
  {
    id: "wildlife",
    name: "Wildlife",
    title: "WILDLIFE",
    subtitle: "Private Safaris & Reserves",
    description:
      "Naturalist-led private safaris across India's iconic tiger reserves and East Africa's savannah, timed to the rhythm of the wild.",
    video: `${PUBLIC_URL}/assets/segments/wildlife_hero.mp4`,
    poster: `${PUBLIC_URL}/assets/segments/wildlife_home.jpg`,
    objectPosition: "55% 40%",
    isCenter: true,
  },
  {
    id: "spiritual",
    name: "Spiritual",
    title: "SPIRITUAL",
    subtitle: "Sacred Ghats & Ashrams",
    description:
      "Quiet pilgrimage journeys, sacred river evenings, and restorative Himalayan retreats shaped with depth and stillness.",
    gif: `${PUBLIC_URL}/assets/segments/spiritual_home.gif`,
    poster: `${PUBLIC_URL}/assets/segments/spiritual_home.jpg`,
    objectPosition: "50% 44%",
  },
  {
    id: "school",
    name: "School Trips",
    title: "SCHOOL TRIPS",
    subtitle: "Educational Field Expeditions",
    description:
      "Safe, structured outdoor expeditions with certified educators that turn nature reserves and heritage sites into living classrooms.",
    video: `${PUBLIC_URL}/assets/segments/school_hero.mp4`,
    poster: `${PUBLIC_URL}/assets/segments/schooltrip_home.jpg`,
    objectPosition: "50% 45%",
  },
  {
    id: "culture",
    name: "Culture & Heritage",
    title: "CULTURE & HERITAGE",
    subtitle: "Forts, Folklore & Artisans",
    description:
      "Timeless royal forts, living artisan traditions, and intimate cultural evenings curated across historic heritage estates.",
    gif: `${PUBLIC_URL}/assets/segments/heritage.gif`,
    poster: `${PUBLIC_URL}/assets/segments/heritage_home.jpg`,
    objectPosition: "50% 40%",
  },
];

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Destinations", to: "/destinations" },
  { label: "Packages", to: "/packages" },
  { label: "Gallery", to: "/gallery" },
  { label: "Blog", to: "/blog" },
  { label: "Reviews", to: "/reviews" },
  { label: "Contact Us", to: "/contact" },
];

export default function Hero({ segments, active, onSelect }) {
  const [hoveredId, setHoveredId] = useState(null);
  const [activatedGifs, setActivatedGifs] = useState(() => new Set());
  const [loadedGifs, setLoadedGifs] = useState(() => new Set());
  const sectionRef = useRef(null);
  const rafRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const { status } = useCatalog() || {};

  const activeId = active?.id || null;

  // Build dynamic backend-driven segments list with Wildlife (or centre item) promoted to 01
  const visibleSlices = useMemo(() => {
    let raw = SLICES;
    if (status === "loading" && (!segments || segments.length === 0)) {
      return [];
    }
    if (Array.isArray(segments) && (segments.length > 0 || status === "ready")) {
      const byId = new Map(segments.map((s) => [s.id, s]));
      const matched = SLICES.filter((sl) => byId.has(sl.id)).map((sl) => ({
        ...sl,
        description: byId.get(sl.id)?.description || sl.description,
      }));
      const knownIds = new Set(SLICES.map((sl) => sl.id));
      const extras = segments
        .filter((s) => !knownIds.has(s.id))
        .map((s) => ({
          id: s.id,
          name: s.name || s.label,
          title: (s.name || s.label || s.id).toUpperCase(),
          subtitle: s.accent || s.headline || "",
          description: s.description || "",
          gif: s.image,
          poster: s.image,
          objectPosition: "50% 45%",
        }));
      raw = [...matched, ...extras];
    }
    if (raw.length === 0) return [];

    // Promote wildlife (or the middle slice) to position 01 for clean top-to-bottom editorial indexing
    const primaryIdx = raw.findIndex((s) => s.id === "wildlife");
    const centerIdx = primaryIdx !== -1 ? primaryIdx : Math.floor(raw.length / 2);
    const ordered = [
      raw[centerIdx],
      ...raw.slice(0, centerIdx),
      ...raw.slice(centerIdx + 1),
    ];

    return ordered.map((sl, idx) => ({
      ...sl,
      isCenter: idx === 0,
      code: String(idx + 1).padStart(2, "0"),
    }));
  }, [segments, status]);

  const primarySlice = visibleSlices[0] || null;

  // Active full-screen segment: hovered > selected > primary (Wildlife)
  const displaySlice = useMemo(() => {
    if (visibleSlices.length === 0) return null;
    if (hoveredId) {
      const found = visibleSlices.find((s) => s.id === hoveredId);
      if (found) return found;
    }
    if (activeId) {
      const found = visibleSlices.find((s) => s.id === activeId);
      if (found) return found;
    }
    return primarySlice;
  }, [visibleSlices, hoveredId, activeId, primarySlice]);

  // Activate only the currently displayed segment's GIF on-demand
  useEffect(() => {
    const targetId = displaySlice?.id;
    if (!targetId || prefersReducedMotion) return;
    setActivatedGifs((prev) => {
      if (prev.has(targetId)) return prev;
      const next = new Set(prev);
      next.add(targetId);
      return next;
    });
  }, [displaySlice?.id, prefersReducedMotion]);

  // Clean up any pending parallax animation frame on unmount
  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const navLinks = useMemo(() => {
    if (status === "ready" && visibleSlices.length === 0) {
      return NAV_LINKS.filter((l) => l.to !== "/#category");
    }
    return NAV_LINKS;
  }, [status, visibleSlices.length]);

  const markGifLoaded = useCallback((id) => {
    setLoadedGifs((prev) => {
      if (prev.has(id)) return prev;
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  }, []);

  // Controlled CSS-variable parallax — updates DOM without React re-renders
  const handlePointerMove = useCallback(
    (e) => {
      if (prefersReducedMotion || e.pointerType === "touch") return;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        el.style.setProperty("--hero-px", nx.toFixed(3));
        el.style.setProperty("--hero-py", ny.toFixed(3));
      });
    },
    [prefersReducedMotion]
  );

  const handlePointerLeaveSection = useCallback(() => {
    setHoveredId(null);
    const el = sectionRef.current;
    if (!el) return;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    el.style.setProperty("--hero-px", "0");
    el.style.setProperty("--hero-py", "0");
  }, []);

  const handleSelect = useCallback(
    (id) => {
      if (onSelect) onSelect(id);
    },
    [onSelect]
  );

  const handleHomeClick = useCallback(
    (e) => {
      if (e) e.preventDefault();
      setHoveredId(null);
      if (activeId) {
        if (onSelect) onSelect(null);
        window.dispatchEvent(new Event("sv:reset-home"));
        scrollToTop();
      } else {
        const storyEl = document.querySelector('[data-testid="brand-story"]');
        if (window.scrollY < 100 && storyEl) {
          scrollToEl(storyEl, 0);
        } else {
          scrollToTop();
        }
      }
    },
    [activeId, onSelect]
  );

  const handleNavClick = useCallback(
    (e, link) => {
      if (link.to === "/") {
        handleHomeClick(e);
        return;
      }
      if (link.selector) {
        e.preventDefault();
        setHoveredId(null);
        if (activeId) {
          if (onSelect) onSelect(null);
          window.dispatchEvent(new Event("sv:reset-home"));
          setTimeout(() => {
            const el = document.querySelector(link.selector);
            if (el) scrollToEl(el, -70);
          }, 120);
        } else {
          const el = document.querySelector(link.selector);
          if (el) scrollToEl(el, -70);
        }
      }
    },
    [activeId, handleHomeClick, onSelect]
  );

  const isLoading = status === "loading" && visibleSlices.length === 0;
  const isEmpty = status === "ready" && visibleSlices.length === 0;

  return (
    <section
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeaveSection}
      className="relative h-[100svh] min-h-[600px] max-h-[960px] sm:max-h-none w-full overflow-hidden bg-[#10251B] select-none"
      style={{ "--hero-px": 0, "--hero-py": 0 }}
      data-testid="home-hero"
    >
      {/* ==========================================
          LOADING / EMPTY / FULL-SCREEN HERO
      ========================================== */}
      {isLoading ? (
        <div
          className="relative h-full w-full bg-gradient-to-b from-[#10251B] via-[#193326]/70 to-[#10251B] animate-pulse"
          aria-busy="true"
          aria-label="Loading travel categories"
        />
      ) : isEmpty ? (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#10251B]">
          <img
            src={img(HOME_DEFAULT.image, 2000)}
            alt={HOME_DEFAULT.eyebrow}
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#10251B] via-[#10251B]/45 to-[#10251B]/60" />
          <div className="relative z-10 max-w-3xl px-6 text-center text-[#F7F1E5] pb-20">
            <p className="font-['Inter',sans-serif] text-[11px] uppercase tracking-[0.3em] text-[#D6B36B]">
              {HOME_DEFAULT.eyebrow}
            </p>
            <h1 className="mt-4 font-['Cinzel',serif] text-4xl sm:text-6xl lg:text-7xl leading-[1.06] tracking-[0.06em] text-[#F7F1E5]">
              {HOME_DEFAULT.lines.join(" ")}
            </h1>
            <p className="mx-auto mt-5 max-w-xl font-['Inter',sans-serif] text-sm sm:text-base text-[#F7F1E5]/80">
              {HOME_DEFAULT.description}
            </p>
          </div>
        </div>
      ) : (
        <>
          {/* ── COMPLETE FULL-SCREEN BACKGROUND MEDIA (100% WIDTH & HEIGHT) ── */}
          <div
            className="pointer-events-none absolute inset-0 h-full w-full overflow-hidden transform-gpu"
            style={{
              transform: !prefersReducedMotion
                ? "translate3d(calc(var(--hero-px, 0) * -6px), calc(var(--hero-py, 0) * -4px), 0)"
                : "translate3d(0, 0, 0)",
              transition: `transform 0.9s ${LUXURY_EASE_CSS}`,
            }}
          >
            {visibleSlices.map((slice) => {
              const isCurrent = displaySlice?.id === slice.id;
              const hasMotionMedia = Boolean(slice.video || slice.gif);
              const shouldMountMotion =
                hasMotionMedia &&
                !prefersReducedMotion &&
                activatedGifs.has(slice.id);
              const isMotionReady = shouldMountMotion && loadedGifs.has(slice.id);
              const showKenBurns =
                !prefersReducedMotion && isCurrent && !isMotionReady;

              return (
                <div
                  key={slice.id}
                  className="absolute inset-0 h-full w-full overflow-hidden transform-gpu"
                  style={{
                    opacity: isCurrent ? 1 : 0,
                    zIndex: isCurrent ? 2 : 1,
                    transition: `opacity 0.75s ${LUXURY_EASE_CSS}`,
                  }}
                >
                  {/* Full-screen Poster Image */}
                  <img
                    src={slice.poster}
                    alt={slice.name}
                    loading={slice.isCenter || isCurrent ? "eager" : "lazy"}
                    decoding="async"
                    fetchPriority={slice.isCenter ? "high" : "low"}
                    className={`absolute inset-0 h-full w-full object-cover transform-gpu ${
                      showKenBurns ? "hero-kenburns" : ""
                    }`}
                    style={{
                      objectPosition: slice.objectPosition || "50% 45%",
                      transform: showKenBurns
                        ? undefined
                        : isCurrent
                        ? "scale(1.03)"
                        : "scale(1.06)",
                      transition: `transform 1.1s ${LUXURY_EASE_CSS}`,
                    }}
                  />

                  {/* Full-screen Video or Animated GIF — loaded on-demand, crossfades smoothly once ready */}
                  {shouldMountMotion &&
                    (slice.video ? (
                      <video
                        src={slice.video}
                        poster={slice.poster}
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="auto"
                        aria-hidden="true"
                        onLoadedData={() => markGifLoaded(slice.id)}
                        onCanPlay={() => markGifLoaded(slice.id)}
                        className="absolute inset-0 h-full w-full object-cover transform-gpu"
                        style={{
                          objectPosition: slice.objectPosition || "50% 45%",
                          opacity: isCurrent && isMotionReady ? 1 : 0,
                          transform:
                            isCurrent && isMotionReady
                              ? "scale(1.02)"
                              : "scale(1.06)",
                          transition: `opacity 0.65s ${LUXURY_EASE_CSS}, transform 1.2s ${LUXURY_EASE_CSS}`,
                        }}
                      />
                    ) : (
                      <img
                        src={slice.gif}
                        alt=""
                        aria-hidden="true"
                        decoding="async"
                        onLoad={() => markGifLoaded(slice.id)}
                        className="absolute inset-0 h-full w-full object-cover transform-gpu"
                        style={{
                          objectPosition: slice.objectPosition || "50% 45%",
                          opacity: isCurrent && isMotionReady ? 1 : 0,
                          transform:
                            isCurrent && isMotionReady
                              ? "scale(1.02)"
                              : "scale(1.06)",
                          transition: `opacity 0.65s ${LUXURY_EASE_CSS}, transform 1.2s ${LUXURY_EASE_CSS}`,
                        }}
                      />
                    ))}
                </div>
              );
            })}

            {/* Left Editorial Scrim + Bottom Legibility Scrim — leaves centre & right crystal clear */}
            <div
              className="absolute inset-0 z-[3] pointer-events-none"
              style={{
                background:
                  "linear-gradient(to right, rgba(16,37,27,0.72) 0%, rgba(16,37,27,0.34) 18%, rgba(16,37,27,0.06) 36%, rgba(16,37,27,0) 54%), linear-gradient(to top, rgba(16,37,27,0.78) 0%, rgba(16,37,27,0.18) 26%, rgba(16,37,27,0) 52%)",
              }}
            />
          </div>

          {/* ── TOP-LEFT COMPACT SEGMENT LIST + BOTTOM-CENTER EDITORIAL TEXT ── */}
          <div className="relative z-10 h-full w-full">
            {/* Full-Screen Clickable Backdrop Canvas */}
            <div
              onClick={() => {
                if (displaySlice) handleSelect(displaySlice.id);
              }}
              className="absolute inset-0 cursor-pointer"
              aria-hidden="true"
            />

            {/* Top-Left: Ultra-Compact Text-Only Segment List */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: LUXURY_EASE }}
              className="absolute top-5 sm:top-6 md:top-7 left-4 sm:left-6 md:left-8 lg:left-10 z-20 flex flex-col items-start"
              onMouseLeave={() => setHoveredId(null)}
            >
              <div className="flex flex-col items-start gap-0.5">
                {visibleSlices.map((slice) => {
                  const isCurrent = displaySlice?.id === slice.id;
                  const isSelected = activeId === slice.id;

                  return (
                    <button
                      key={slice.id}
                      type="button"
                      aria-pressed={isSelected}
                      data-testid={`hero-slice-${slice.id}`}
                      onMouseEnter={() => setHoveredId(slice.id)}
                      onFocus={() => setHoveredId(slice.id)}
                      onClick={() => handleSelect(slice.id)}
                      className="group flex items-center gap-1.5 py-0.5 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D6B36B] rounded-sm"
                    >
                      {/* Compact Gold Active Dash */}
                      <span
                        aria-hidden="true"
                        className="h-[1px] transition-all duration-300"
                        style={{
                          width: isCurrent ? "16px" : "6px",
                          backgroundColor: isCurrent
                            ? "#D6B36B"
                            : "rgba(214, 179, 107, 0.45)",
                          boxShadow: isCurrent
                            ? "0 0 8px rgba(214, 179, 107, 0.65)"
                            : "none",
                          transitionTimingFunction: LUXURY_EASE_CSS,
                        }}
                      />

                      {/* Compact Italic Numeral */}
                      <span
                        className={`font-['Cormorant_Garamond',serif] italic text-[11px] tracking-[0.14em] transition-colors duration-300 ${
                          isCurrent
                            ? "font-semibold text-[#D6B36B]"
                            : "font-medium text-[#D6B36B]/75 group-hover:text-[#D6B36B]"
                        }`}
                      >
                        {slice.code}
                      </span>

                      {/* Ultra-Compact Segment Title */}
                      <span
                        className={`font-['Cinzel',serif] text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] transition-all duration-300 ${
                          isCurrent
                            ? "text-[#FAF6EE] translate-x-0.5"
                            : "text-[#F7F1E5]/75 group-hover:text-[#FAF6EE] group-hover:translate-x-0.5"
                        }`}
                        style={{
                          textShadow: isCurrent
                            ? "0 1px 8px rgba(10,22,16,0.95), 0 0 10px rgba(214,179,107,0.35)"
                            : "0 1px 5px rgba(10,22,16,0.92)",
                        }}
                      >
                        {slice.title}
                      </span>

                      <ArrowUpRight
                        className={`h-3 w-3 text-[#D6B36B] transition-all duration-300 ${
                          isCurrent
                            ? "opacity-90 translate-x-0.5"
                            : "opacity-0 group-hover:opacity-90 group-hover:translate-x-0.5"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Subtle Interaction Hint */}
              <p className="mt-1.5 font-['Inter',sans-serif] text-[10px] tracking-[0.08em] text-[#D6B36B]/85 drop-shadow-[0_1px_4px_rgba(10,22,16,0.9)]">
                Click to explore
              </p>
            </motion.div>

            {/* Bottom-Center: Active Segment Editorial Content (70% Opacity) */}
            {displaySlice && (
              <div className="pointer-events-none absolute inset-x-0 bottom-20 sm:bottom-24 md:bottom-[74px] lg:bottom-[80px] z-10 flex justify-center px-6">
                <motion.div
                  key={displaySlice.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 0.7, y: 0 }}
                  transition={{ duration: 0.55, ease: LUXURY_EASE }}
                  className="flex w-full max-w-md sm:max-w-xl md:max-w-2xl lg:max-w-4xl flex-col items-center text-center text-[#F7F1E5]"
                >
                  <h2
                    className="font-['Cinzel',serif] text-2xl sm:text-3xl md:text-4xl lg:text-[44px] font-semibold tracking-[0.16em] uppercase leading-[1.08]"
                    style={{
                      backgroundImage:
                        "linear-gradient(180deg, #FAF6EE 0%, #F7F1E5 58%, #D6B36B 100%)",
                      WebkitBackgroundClip: "text",
                      backgroundClip: "text",
                      color: "transparent",
                      filter: "drop-shadow(0 2px 14px rgba(16,37,27,0.9))",
                    }}
                  >
                    {displaySlice.title}
                  </h2>

                  <p className="mt-1.5 font-['Inter',sans-serif] text-xs sm:text-sm text-[#D6B36B] font-medium tracking-[0.06em] drop-shadow-[0_1px_8px_rgba(16,37,27,0.85)]">
                    {displaySlice.subtitle}
                  </p>

                  {displaySlice.description && (
                    <p className="mt-1.5 font-['Inter',sans-serif] text-xs sm:text-[13px] leading-relaxed text-[#F7F1E5] font-light w-full max-w-sm sm:max-w-xl md:max-w-2xl lg:max-w-4xl line-clamp-2 drop-shadow-[0_1px_8px_rgba(16,37,27,0.9)]">
                      {displaySlice.description}
                    </p>
                  )}
                </motion.div>
              </div>
            )}
          </div>

          {/* Selected Indicator Bottom Gold Rim */}
          {activeId && (
            <div className="pointer-events-none absolute bottom-0 inset-x-0 z-10 h-[3px] bg-gradient-to-r from-[#A88240] via-[#D6B36B] to-[#A88240] shadow-[0_0_16px_rgba(214,179,107,0.75)]" />
          )}
        </>
      )}

      {/* ==========================================
          CENTERED SCULPTED IVORY BRAND & NAV DOCK (DESKTOP & TABLET)
      ========================================== */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 hidden md:flex justify-center px-4">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.85,
            delay: prefersReducedMotion ? 0 : 0.25,
            ease: LUXURY_EASE,
          }}
          className="pointer-events-auto relative flex max-w-[calc(100vw-13rem)] xl:max-w-none flex-col items-center rounded-t-[20px] border-t border-x border-[#D6B36B]/55 bg-[#FAF6EE] px-5 lg:px-8 xl:px-10 py-3 shadow-[0_-14px_44px_rgba(16,37,27,0.52)]"
        >
          {/* Compact Navigation Links Bar */}
          <nav
            aria-label="Hero primary navigation"
            className="relative z-20 flex flex-wrap items-center justify-center gap-x-2 gap-y-1.5 lg:gap-x-3 xl:gap-x-3.5 font-['Inter',sans-serif]"
          >
            {navLinks.map((link, index) => (
              <div
                key={link.label}
                className="flex items-center gap-x-2.5 lg:gap-x-3.5 xl:gap-x-4"
              >
                <Link
                  to={link.to}
                  onClick={(e) => handleNavClick(e, link)}
                  className={`group relative inline-flex items-center py-0.5 text-[10px] lg:text-[11px] uppercase tracking-[0.16em] font-medium whitespace-nowrap transition-colors duration-300 hover:text-[#9E7936] ${
                    link.to === "/" && !activeId
                      ? "text-[#9E7936]"
                      : "text-[#263D2D]/85"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-0 left-0 h-[1px] bg-[#D6B36B] transition-all duration-300 ${
                      link.to === "/" && !activeId
                        ? "w-full"
                        : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>

                {index !== navLinks.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="hidden sm:block h-[3px] w-[3px] rounded-full bg-[#D6B36B]/60"
                  />
                )}
              </div>
            ))}
          </nav>
        </motion.div>
      </div>
    </section>
  );
}
