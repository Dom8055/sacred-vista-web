import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  MessageCircle,
  Quote,
  Sparkles,
  Star,
} from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { FAQS, SITE, WHY } from "@/data/site";
import { useCatalog } from "@/context/CatalogContext";
import { http, img } from "@/lib/sv";
import { INITIAL_REVIEWS, SEGMENT_NAMES } from "@/pages/Reviews";
import { MaskLines, Reveal, SectionHead } from "@/components/sv/Motion";

export function WhySection({ stats }) {
  const [active, setActive] = useState(0);
  const current = WHY[active] || WHY[0];

  return (
    <section className="bg-mist py-28 sm:py-36" data-testid="why-section">
      <div className="shell">
        <SectionHead eyebrow="Why Sacred Vista" title={["Six quiet promises,", "kept on every journey."]} />
        <div className="mt-16 grid gap-12 lg:grid-cols-12">
          <div className="relative hidden lg:col-span-5 lg:block">
            <div className="group sticky top-28 aspect-[4/5] overflow-hidden bg-forest shadow-xl">
              <AnimatePresence initial={false}>
                <motion.img
                  key={active}
                  src={img(current.image, 1100)}
                  alt={current.title}
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9 }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </AnimatePresence>

              {/* 70% Opacity Dark Blur Layer over the image */}
              <div className="absolute inset-0 bg-black/70 backdrop-blur-[2px] transition-opacity duration-500" />

              {/* Related Section Text Content on the Image */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10 flex h-full flex-col justify-between p-7 sm:p-9 text-ivory"
                >
                  {/* Top Row: Index + Eyebrow Badge */}
                  <div className="flex items-center justify-between gap-4 border-b border-ivory/20 pb-4">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-gold">
                      {current.eyebrow || "Sacred Vista Promise"}
                    </span>
                    <span className="font-serif text-4xl italic text-ivory/90">
                      0{active + 1}
                    </span>
                  </div>

                  {/* Bottom Content: Title, Description, Detail & Highlights */}
                  <div>
                    <div className="mb-3 h-[2px] w-12 bg-gold" />
                    <h3 className="font-serif text-3xl sm:text-4xl leading-tight text-ivory drop-shadow-sm">
                      {current.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base font-medium leading-relaxed text-ivory/95">
                      {current.text}
                    </p>
                    {current.detail && (
                      <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-ivory/80">
                        {current.detail}
                      </p>
                    )}

                    {current.highlights?.length > 0 && (
                      <ul className="mt-5 flex flex-wrap gap-2 border-t border-ivory/20 pt-4">
                        {current.highlights.map((item) => (
                          <li
                            key={item}
                            className="inline-flex items-center gap-1.5 rounded-full border border-gold/45 bg-black/35 px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-sand"
                          >
                            <span className="h-1 w-1 rounded-full bg-gold" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
          <ol className="lg:col-span-7">
            {WHY.map((w, i) => (
              <Reveal as="li" key={w.title} delay={i * 0.05}>
                <button
                  type="button"
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  className="group grid w-full grid-cols-[3.5rem_1fr] gap-4 border-t border-char/15 py-7 text-left sm:grid-cols-[5rem_1fr]"
                  data-testid={`why-item-${i}`}
                >
                  <span className={`font-serif text-3xl italic transition-colors ${active === i ? "text-gold" : "text-char/40"}`}>0{i + 1}</span>
                  <span>
                    <span className={`block font-serif text-2xl transition-colors sm:text-3xl ${active === i ? "text-forest" : "text-char/80"}`}>{w.title}</span>
                    <span className="mt-2 block max-w-lg text-sm leading-relaxed text-char/75 md:text-base">{w.text}</span>
                  </span>
                </button>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

const CLOSE = "https://images.unsplash.com/photo-1564760055775-d63b17a55c44?auto=format&fit=crop&q=80";

export function FaqSection() {
  return (
    <section id="faq" className="bg-ivory py-24 sm:py-28 border-t border-char/10" data-testid="faq-section">
      <div className="shell grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHead eyebrow="FAQ" title={["Questions before", "you travel."]} />
        </div>
        <Reveal className="lg:col-span-7 lg:col-start-6">
          <Accordion type="single" collapsible defaultValue="faq-0">
            {FAQS.map((f, i) => (
              <AccordionItem key={f.q} value={`faq-${i}`} className="border-char/15">
                <AccordionTrigger className="py-6 text-left font-serif text-xl text-forest hover:no-underline" data-testid={`faq-trigger-${i}`}>
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-6 text-base leading-relaxed text-char/75">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}

export function ClosingCTA() {
  return (
    <section className="grain relative overflow-hidden bg-forest text-ivory" data-testid="closing-cta">
      <img src={img(CLOSE, 2200)} alt="Elephants on the savannah at sunset" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-forest/65" />
      <div className="shell relative z-10 flex min-h-[85vh] flex-col items-start justify-center py-28">
        <p className="eyebrow mb-6">Begin here</p>
        <MaskLines lines={["Every expedition", "begins with a", "conversation."]} className="max-w-4xl text-5xl leading-[1.02] sm:text-7xl lg:text-8xl" lineClassName="[&:nth-child(3)]:italic" />
        <Reveal delay={0.2} as="p" className="mt-8 max-w-lg text-base text-ivory/80 md:text-lg">Tell us where your curiosity lives. We'll reply personally with ideas, seasons and a journey shaped around you.</Reveal>
        <Reveal delay={0.3} className="mt-10 flex flex-wrap gap-3">
          <Link to="/contact" className="btn-gold" data-testid="closing-plan-btn">Plan Your Journey <ArrowUpRight className="h-4 w-4" /></Link>
          <a href={`https://wa.me/${SITE.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noreferrer" className="btn-ghost" data-testid="closing-whatsapp-btn"><MessageCircle className="h-4 w-4" /> Talk on WhatsApp</a>
        </Reveal>
      </div>
    </section>
  );
}

export function ReviewsCarousel() {
  const { segments = [], status } = useCatalog() || {};
  const [approvedReviews, setApprovedReviews] = useState([]);
  const [segmentFilter, setSegmentFilter] = useState("All");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const activeSegmentNames = useMemo(() => {
    if (status === "ready" || segments.length > 0) {
      return segments.map((s) => s.name || s.label).filter(Boolean);
    }
    return SEGMENT_NAMES;
  }, [segments, status]);

  useEffect(() => {
    if (segmentFilter !== "All" && !activeSegmentNames.includes(segmentFilter)) {
      setSegmentFilter("All");
    }
  }, [segmentFilter, activeSegmentNames]);

  useEffect(() => {
    http
      .get("/reviews")
      .then((r) => {
        if (Array.isArray(r.data)) setApprovedReviews(r.data);
      })
      .catch(() => {});
  }, []);

  const allReviews = useMemo(() => {
    const combined = [...approvedReviews, ...INITIAL_REVIEWS];
    if (status === "ready") {
      const allowed = new Set(activeSegmentNames);
      const known = new Set(SEGMENT_NAMES);
      return combined.filter((r) => !known.has(r.segment) || allowed.has(r.segment));
    }
    return combined;
  }, [approvedReviews, activeSegmentNames, status]);

  const filtered = useMemo(() => {
    if (segmentFilter === "All") return allReviews;
    return allReviews.filter((r) => r.segment === segmentFilter);
  }, [allReviews, segmentFilter]);

  const total = filtered.length;

  useEffect(() => {
    setCurrentIndex(0);
  }, [segmentFilter]);

  useEffect(() => {
    if (paused || total <= 1) return undefined;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % total);
    }, 5500);
    return () => clearInterval(timer);
  }, [paused, total]);

  const step = (dir) => {
    if (total === 0) return;
    setCurrentIndex((prev) => (prev + dir + total) % total);
  };

  // Build up to 3 visible cards starting from currentIndex
  const visibleCards = useMemo(() => {
    if (total === 0) return [];
    const count = Math.min(3, total);
    const items = [];
    for (let i = 0; i < count; i += 1) {
      items.push(filtered[(currentIndex + i) % total]);
    }
    return items;
  }, [filtered, currentIndex, total]);

  return (
    <section
      className="relative overflow-hidden border-y border-gold/25 bg-ivory py-24 sm:py-28"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      data-testid="home-reviews-carousel"
    >
      {/* Subtle ambient background accents */}
      <div className="pointer-events-none absolute -top-28 left-1/4 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-28 right-1/4 h-72 w-72 rounded-full bg-forest/5 blur-3xl" />

      <div className="shell relative z-10">
        {/* Top Header Row — Minimal & Scannable */}
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <p className="eyebrow">Guest Voices</p>
            <h2 className="mt-2 font-serif text-3xl leading-[1.08] text-forest sm:text-5xl">
              In their <span className="italic text-gold">words.</span>
            </h2>
          </div>

          {/* Right Controls: Compact Rating + Arrows + View All */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-1.5 rounded-full border border-char/15 bg-mist px-3.5 py-2 text-xs font-medium text-forest">
              <Star className="h-3.5 w-3.5 fill-gold text-gold" />
              <span className="font-serif text-sm font-semibold text-forest">4.9</span>
              <span className="text-[10px] uppercase tracking-[0.14em] text-char/60">
                ({allReviews.length})
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous review"
                data-testid="reviews-carousel-prev"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-char/20 bg-ivory text-forest transition-all hover:border-forest hover:bg-forest hover:text-gold"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next review"
                data-testid="reviews-carousel-next"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-char/20 bg-ivory text-forest transition-all hover:border-forest hover:bg-forest hover:text-gold"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <Link
              to="/reviews"
              className="btn-dark !px-5 !py-2.5 !text-xs"
              data-testid="reviews-carousel-all-btn"
            >
              All Reviews <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Segment Filter Pills */}
        <div
          className="no-scrollbar mt-6 flex items-center gap-2 overflow-x-auto pb-1"
          data-lenis-prevent
        >
          {["All", ...activeSegmentNames].map((seg) => {
            const active = segmentFilter === seg;
            return (
              <button
                key={seg}
                type="button"
                onClick={() => setSegmentFilter(seg)}
                className={`shrink-0 rounded-full border px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] transition-all ${
                  active
                    ? "border-forest bg-forest text-gold shadow-sm"
                    : "border-char/15 bg-mist/70 text-char/75 hover:border-gold hover:text-forest"
                }`}
              >
                {seg}
              </button>
            );
          })}
        </div>

        {/* Minimal Carousel Cards */}
        <div className="mt-7 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {visibleCards.map((r, idx) => (
              <motion.article
                key={`${r.id}-${idx}`}
                layout
                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -14, scale: 0.98 }}
                transition={{
                  duration: 0.42,
                  delay: idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-char/10 bg-white shadow-[0_14px_40px_rgba(20,39,31,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-[0_20px_50px_rgba(20,39,31,0.12)] ${
                  idx === 2 ? "hidden lg:flex" : idx === 1 ? "hidden md:flex" : "flex"
                }`}
                data-testid={`carousel-review-card-${r.id}`}
              >
                <div>
                  {/* Clean Image Header: Location + Rating only */}
                  <div className="relative h-40 w-full overflow-hidden bg-forest">
                    {r.image && (
                      <img
                        src={img(r.image, 700)}
                        alt={r.location}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-forest/80 via-forest/15 to-transparent" />

                    <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-ivory">
                        <MapPin className="h-3 w-3 text-gold" /> {r.location}
                      </span>
                      <div className="inline-flex items-center gap-0.5">
                        {[1, 2, 3, 4, 5].map((n) => (
                          <Star
                            key={n}
                            className={`h-3 w-3 ${
                              n <= (r.rating || 5)
                                ? "fill-gold text-gold"
                                : "text-gold/30"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Concise Card Body */}
                  <div className="p-5">
                    <h3 className="line-clamp-2 font-serif text-lg leading-snug text-forest">
                      “{r.title}”
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-char/70 sm:text-sm">
                      {r.review}
                    </p>
                  </div>
                </div>

                {/* Minimal Card Footer */}
                <div className="flex items-center justify-between gap-3 border-t border-char/10 px-5 py-3.5">
                  <p className="truncate font-serif text-sm font-medium text-forest">
                    {r.name}
                  </p>
                  <Link
                    to={`/reviews?segment=${encodeURIComponent(
                      r.segment
                    )}&location=${encodeURIComponent(r.location)}`}
                    className="shrink-0 text-[10px] font-bold uppercase tracking-[0.18em] text-gold hover:text-forest transition-colors"
                  >
                    Read →
                  </Link>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        {/* Clean Pagination Dots */}
        <div className="mt-7 flex items-center justify-center gap-2">
          {filtered.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Go to review ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === currentIndex
                  ? "w-7 bg-gold"
                  : "w-1.5 bg-char/20 hover:bg-char/40"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
