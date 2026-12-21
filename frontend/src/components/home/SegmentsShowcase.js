import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { img } from "@/lib/sv";
import { Reveal, SectionHead } from "@/components/sv/Motion";

const PUBLIC_URL = (import.meta.env.BASE_URL || "").replace(/\/$/, "");
const SECTION_BG = `${PUBLIC_URL}/assets/segments/segments_bg_dawn.jpg`;

const COUNT_WORDS = [
  "Zero",
  "One",
  "Two",
  "Three",
  "Four",
  "Five",
  "Six",
  "Seven",
  "Eight",
  "Nine",
  "Ten",
];

function SegmentDeckCard({ segment, index, total, onSelect, prefersReducedMotion }) {
  const cardRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  // Scroll-driven depth: gently scales down as the next card glides over it
  const isLast = index === total - 1;
  const cardScale = useTransform(
    scrollYProgress,
    [0.55, 1],
    isLast || prefersReducedMotion ? [1, 1] : [1, 0.94]
  );
  const cardOpacity = useTransform(
    scrollYProgress,
    [0.65, 1],
    isLast || prefersReducedMotion ? [1, 1] : [1, 0.72]
  );

  // Scroll-linked vertical parallax & subtle un-zoom inside the photography frame
  const imageY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? ["0%", "0%"] : ["-7%", "7%"]
  );
  const imageScale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    prefersReducedMotion ? [1, 1, 1] : [1.14, 1.05, 1.02]
  );

  const num = String(index + 1).padStart(2, "0");
  const totalStr = String(total).padStart(2, "0");
  const reverse = index % 2 === 1;

  return (
    <div
      ref={cardRef}
      className="sm:sticky"
      style={{
        top: `${92 + index * 22}px`,
        zIndex: index + 1,
      }}
    >
      <motion.div
        style={{ scale: cardScale, opacity: cardOpacity }}
        initial={prefersReducedMotion ? false : { opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        className="origin-top transform-gpu"
      >
        <button
          type="button"
          onClick={() => onSelect(segment.id)}
          data-testid={`segment-tile-${segment.id}`}
          aria-label={`Discover ${segment.label || segment.name}`}
          className="group relative flex min-h-[340px] sm:min-h-[390px] lg:min-h-[440px] w-full flex-col justify-between overflow-hidden rounded-2xl border border-[#D6B36B]/35 bg-[#10251B] p-6 sm:p-9 lg:p-12 text-left shadow-[0_24px_70px_rgba(0,0,0,0.48)] transition-colors duration-500 hover:border-[#D6B36B]/80"
        >
          {/* ── FULL-BLEED BACKGROUND PHOTOGRAPHY WITH SCROLL PARALLAX ── */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <motion.img
              src={img(segment.image, 1600)}
              alt={segment.name}
              loading="lazy"
              style={{ y: imageY, scale: imageScale }}
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06] transform-gpu"
            />
            <div
              className={`absolute inset-0 ${
                reverse
                  ? "bg-gradient-to-t from-[#0A1611]/90 via-[#0A1611]/40 to-[#0A1611]/20 lg:bg-gradient-to-l lg:from-[#0A1611]/88 lg:via-[#0A1611]/42 lg:to-[#0A1611]/12"
                  : "bg-gradient-to-t from-[#0A1611]/90 via-[#0A1611]/40 to-[#0A1611]/20 lg:bg-gradient-to-r lg:from-[#0A1611]/88 lg:via-[#0A1611]/42 lg:to-[#0A1611]/12"
              }`}
            />
          </div>

          {/* ── TOP ROW: FLOATING GOLD CHAPTER TAG ── */}
          <div
            className={`relative z-10 flex w-full items-center ${
              reverse ? "lg:justify-end" : "justify-start"
            }`}
          >
            <div className="flex items-center gap-2 rounded-full border border-[#D6B36B]/45 bg-[#10251B]/55 px-3.5 py-1 backdrop-blur-md">
              <span className="font-['Cormorant_Garamond',serif] italic text-xs font-semibold text-[#D6B36B]">
                {num}
              </span>
              <span className="h-px w-3 bg-[#D6B36B]/55" />
              <span className="font-['Inter',sans-serif] text-[10px] uppercase tracking-[0.22em] text-[#F7F1E5]/90">
                {totalStr}
              </span>
            </div>
          </div>

          {/* ── BOTTOM EDITORIAL CONTENT OVER FULL-BLEED IMAGE ── */}
          <div
            className={`relative z-10 mt-auto flex flex-col max-w-xl ${
              reverse ? "lg:ml-auto lg:items-end lg:text-right" : "items-start text-left"
            }`}
          >
            <div className="flex items-center gap-2.5">
              <span className="h-[1px] w-7 bg-[#D6B36B]" />
              <span className="font-['Inter',sans-serif] text-[10px] font-semibold uppercase tracking-[0.28em] text-[#D6B36B] drop-shadow-[0_1px_6px_rgba(0,0,0,0.8)]">
                {segment.accent || "Curated Travel Style"}
              </span>
            </div>

            <h3 className="mt-3 font-['Cinzel',serif] text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[0.06em] text-[#FAF6EE] drop-shadow-[0_2px_16px_rgba(0,0,0,0.85)] transition-colors duration-300 group-hover:text-[#D6B36B]">
              {segment.name}
            </h3>

            <p className="mt-3 font-['Inter',sans-serif] text-sm leading-relaxed text-[#F7F1E5]/90 sm:text-[15px] drop-shadow-[0_1px_8px_rgba(0,0,0,0.85)]">
              {segment.description}
            </p>

            <div className="mt-6 inline-flex items-center gap-2 border-b border-[#D6B36B]/70 pb-1 font-['Inter',sans-serif] text-xs font-semibold uppercase tracking-[0.24em] text-[#D6B36B] transition-colors duration-300 group-hover:border-[#FAF6EE] group-hover:text-[#FAF6EE]">
              <span>Discover Journey</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </div>
          </div>
        </button>
      </motion.div>
    </div>
  );
}

export default function SegmentsShowcase({ segments, onSelect }) {
  const sectionRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end end"],
  });
  const progressScaleX = useTransform(scrollYProgress, [0.1, 0.95], [0, 1]);

  if (!segments || segments.length === 0) return null;
  const countWord = COUNT_WORDS[segments.length] || String(segments.length);
  const eyebrow = `${countWord} ${segments.length === 1 ? "way" : "ways"} to travel`;

  return (
    <section
      ref={sectionRef}
      className="grain relative bg-[#0B1712] py-24 text-ivory sm:py-32"
      data-testid="segments-showcase"
    >
      {/* ── FULL-SECTION ATMOSPHERIC BACKGROUND PHOTOGRAPHY ── */}
      <div className="pointer-events-none absolute inset-0 overflow-clip">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <img
            src={SECTION_BG}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="h-full w-full object-cover object-center scale-105 opacity-75"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A1611]/65 via-[#0A1611]/30 to-[#0A1611]/75" />
        </div>
      </div>

      <div className="shell relative z-10">
        {/* ── SECTION HEADER + SCROLL PROGRESS LINE ── */}
        <div className="mb-14 flex flex-col justify-between gap-8 lg:mb-16 lg:flex-row lg:items-end">
          <SectionHead
            dark
            eyebrow={eyebrow}
            title={["Choose the shape", "of your journey."]}
          />
          <div className="flex flex-col items-start gap-5 lg:items-end">
            <Reveal
              as="p"
              className="max-w-sm text-sm leading-relaxed text-[#F7F1E5]/75 lg:text-right"
            >
              Each travel style reshapes the experience above — imagery, stories
              and curated expeditions crafted by hand.
            </Reveal>
            <Link
              to="/packages"
              data-testid="segments-view-all-link"
              className="group inline-flex items-center gap-2.5 rounded-full border border-[#D6B36B]/55 bg-[#10251B]/70 px-5 py-2.5 font-['Inter',sans-serif] text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D6B36B] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#D6B36B] hover:text-[#10251B]"
            >
              <span>Browse Every Journey</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>

        {/* Subtle Scroll-Linked Gold Progress Rule */}
        <div className="mb-12 h-[1px] w-full overflow-hidden bg-[#D6B36B]/15">
          <motion.div
            style={{ scaleX: prefersReducedMotion ? 1 : progressScaleX }}
            className="h-full origin-left bg-gradient-to-r from-[#D6B36B]/40 via-[#D6B36B] to-[#FAF6EE]"
          />
        </div>

        {/* ── STICKY SCROLL-DRIVEN EDITORIAL CARD STACK ── */}
        <div className="flex flex-col gap-8 sm:gap-12">
          {segments.map((s, i) => (
            <SegmentDeckCard
              key={s.id}
              segment={s}
              index={i}
              total={segments.length}
              onSelect={onSelect}
              prefersReducedMotion={prefersReducedMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
