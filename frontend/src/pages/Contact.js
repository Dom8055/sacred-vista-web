import { useSearchParams } from "react-router-dom";
import { ArrowUpRight, Clock, Mail, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useCatalog } from "@/context/CatalogContext";
import { useSeo } from "@/hooks/useSeo";
import { FAQS, SITE } from "@/data/site";
import PageHero from "@/components/sv/PageHero";
import InquiryForm from "@/components/sv/InquiryForm";
import { Reveal, SectionHead } from "@/components/sv/Motion";
import { CatalogGate } from "@/components/sv/States";

const HERO = "https://images.unsplash.com/photo-1661174607003-d9d36388c916?auto=format&fit=crop&q=80";

export default function Contact() {
  const { getPackage, getDestination } = useCatalog();
  const [params, setParams] = useSearchParams();
  const pkg = getPackage(params.get("package"));
  const destId = getDestination(params.get("destination")) ? params.get("destination") : null;
  const segment = params.get("segment") || "";
  useSeo("Contact Us", "Plan your journey with Sacred Vista — send an inquiry and our team will reply personally.");

  const waHref = `https://wa.me/${SITE.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
    "Hello Sacred Vista, I'd like to plan a journey."
  )}`;

  const details = [
    { icon: Mail, label: "Email Desk", value: SITE.email, href: `mailto:${SITE.email}` },
    { icon: Phone, label: "Direct Line", value: SITE.phone, href: `tel:${SITE.phone}` },
    { icon: MessageCircle, label: "WhatsApp Concierge", value: SITE.whatsapp, href: waHref },
    ...(SITE.address ? [{ icon: MapPin, label: "Studio", value: SITE.address }] : []),
  ];

  return (
    <>
      <PageHero image={HERO} eyebrow="Plan your journey" title={["Let's begin", "a conversation."]} text="Tell us where your curiosity lives. Every inquiry is read by a person and answered personally." crumbs={[{ label: "Home", to: "/" }, { label: "Contact" }]} />
      <section className="bg-[#FAF6EE] py-20 sm:py-28" data-testid="contact-page">
        <div className="shell">
          {/* Unified Section Header — aligns Form & Concierge cards cleanly */}
          <div className="mb-12 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <SectionHead eyebrow="Inquiry" title="Your journey, in your words." />
            <p className="max-w-md text-sm leading-relaxed text-char/70">
              Share your dates, interests, or group details below. Our travel specialists craft a tailored proposal with zero upfront commitment.
            </p>
          </div>

          <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left: Crisp Light Editorial Inquiry Form */}
            <div className="lg:col-span-7">
              <CatalogGate>
                <InquiryForm
                  key={`${pkg?.id}-${destId}-${segment}`}
                  pkg={pkg || null}
                  destinationId={destId}
                  initialSegment={segment}
                  onClearContext={() => setParams({}, { replace: true })}
                />
              </CatalogGate>
            </div>

            {/* Right: Deep Forest Green Luxury Concierge Card */}
            <aside className="lg:col-span-5 lg:sticky lg:top-28">
              <div className="relative overflow-hidden rounded-2xl border border-[#D6B36B]/45 bg-[#10251B] p-7 text-[#FAF6EE] shadow-[0_24px_70px_rgba(16,37,27,0.28)] sm:p-9">
                <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#D6B36B] to-transparent" />
                <div className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-[#D6B36B]/15 blur-3xl" />

                <div className="relative z-10 border-b border-white/10 pb-6">
                  <p className="font-['Inter',sans-serif] text-[10px] font-semibold uppercase tracking-[0.28em] text-[#D6B36B]">
                    Reach Us Directly
                  </p>
                  <h3 className="mt-2 font-serif text-2xl sm:text-3xl text-[#FAF6EE]">
                    Speak with a curator.
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#F7F1E5]/70">
                    Prefer a quick call or message? Connect directly with our expedition desk.
                  </p>
                </div>

                <ul className="relative z-10 mt-6 space-y-3">
                  {details.map(({ icon: Icon, label, value, href }) => {
                    const inner = (
                      <>
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D6B36B]/35 bg-[#D6B36B]/12 text-[#D6B36B] transition-colors duration-300 group-hover:bg-[#D6B36B] group-hover:text-[#10251B]">
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block font-['Inter',sans-serif] text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D6B36B]/85">
                            {label}
                          </span>
                          <span className="mt-0.5 block truncate font-serif text-lg text-[#FAF6EE] sm:text-xl">
                            {value}
                          </span>
                        </span>
                        {href && (
                          <ArrowUpRight className="h-4 w-4 shrink-0 text-[#D6B36B]/60 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D6B36B]" />
                        )}
                      </>
                    );

                    return (
                      <li key={label}>
                        {href ? (
                          <a
                            href={href}
                            target={href.startsWith("http") ? "_blank" : undefined}
                            rel="noreferrer"
                            data-testid={`contact-${label.split(" ")[0].toLowerCase()}-link`}
                            className="group flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.04] p-4 transition-all duration-300 hover:border-[#D6B36B]/55 hover:bg-white/[0.08]"
                          >
                            {inner}
                          </a>
                        ) : (
                          <div className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.04] p-4">
                            {inner}
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>

                {/* Direct WhatsApp Quick Action */}
                <a
                  href={waHref}
                  target="_blank"
                  rel="noreferrer"
                  className="group relative z-10 mt-6 flex w-full items-center justify-center gap-2 rounded-full border border-[#D6B36B] bg-[#D6B36B] px-6 py-3.5 font-['Inter',sans-serif] text-xs font-bold uppercase tracking-[0.2em] text-[#10251B] shadow-[0_10px_28px_rgba(0,0,0,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#E5C67E]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Chat on WhatsApp</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                {/* Concierge Guarantees */}
                <div className="relative z-10 mt-6 space-y-2.5 border-t border-white/10 pt-5 text-xs text-[#F7F1E5]/75">
                  <p className="flex items-center gap-2.5">
                    <Clock className="h-3.5 w-3.5 shrink-0 text-[#D6B36B]" />
                    <span>Personal response within 24 hours.</span>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#D6B36B]" />
                    <span>Inquiry-based booking — nothing is charged until you approve a written proposal.</span>
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
      <section className="bg-mist py-24" data-testid="faq-section">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4"><SectionHead eyebrow="Questions" title="Before you travel" /></div>
          <Reveal className="lg:col-span-7 lg:col-start-6">
            <Accordion type="single" collapsible defaultValue="faq-0">
              {FAQS.map((f, i) => (
                <AccordionItem key={f.q} value={`faq-${i}`} className="border-char/15">
                  <AccordionTrigger className="py-6 text-left font-serif text-xl text-forest hover:no-underline" data-testid={`faq-trigger-${i}`}>{f.q}</AccordionTrigger>
                  <AccordionContent className="pb-6 text-base leading-relaxed text-char/75">{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </section>
    </>
  );
}
