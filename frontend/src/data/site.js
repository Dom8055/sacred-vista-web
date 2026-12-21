// Central business configuration — edit here, never inside components.
export const SITE = {
  name: "Sacred Vista",
  tagline: "Private wildlife expeditions & curated journeys",
  description:
    "Sacred Vista designs private wildlife safaris and curated journeys across India and East Africa — from tiger country to the Masai Mara, planned by hand and confirmed personally.",
  email: "obhalane@gmail.com",
  phone: "+91 72496 0354",
  whatsapp: "+91 72496 0354", // digits only, include country code for wa.me (e.g. 91XXXXXXXXXX)
  address: null, // e.g. "Studio 4, ... Pune, India" — hidden while null
  socials: [
    { id: "instagram", label: "Instagram", handle: "@sacredvista", url: "https://www.instagram.com/" },
    { id: "facebook", label: "Facebook", handle: "Sacred Vista Expeditions", url: "https://www.facebook.com/" },
    { id: "youtube", label: "YouTube", handle: "Sacred Vista Films", url: "https://www.youtube.com/" },
    { id: "linkedin", label: "LinkedIn", handle: "Sacred Vista", url: "https://www.linkedin.com/" },
    { id: "twitter", label: "X (Twitter)", handle: "@sacredvista", url: "https://x.com/" },
    { id: "whatsapp", label: "WhatsApp", handle: "+91 72496 0354", url: "https://wa.me/724960354" },
  ],
  policyUpdated: "31 October 2026",
};

export const NAV = [
  { label: "Home", to: "/" },
  { label: "Destinations", to: "/destinations" },
  { label: "Packages", to: "/packages" },
  { label: "Gallery", to: "/gallery" },
  { label: "Blog", to: "/blog" },
  { label: "Reviews", to: "/reviews" },
  { label: "Contact Us", to: "/contact" },
];

export const LEGAL_LINKS = [
  { label: "Privacy Policy", to: "/privacy-policy" },
  { label: "Terms & Conditions", to: "/terms-conditions" },
];

export const HOME_DEFAULT = {
  eyebrow: "Private wildlife expeditions · India & East Africa",
  lines: ["Enter the wild,", "unhurried."],
  description:
    "Naturalist-led safaris and journeys composed by hand — through tiger forests, rhino grasslands, Himalayan silence and the golden savannah.",
  accent: "Seven destinations · Two continents · One quiet philosophy",
  image: "https://images.unsplash.com/photo-1586617356423-52763004deac?auto=format&fit=crop&q=80",
};

export const WHY = [
  {
    title: "Curated travel experiences",
    eyebrow: "Bespoke Journeys",
    text: "Tailor-made wildlife safaris, corporate MICE retreats, school trips, and heritage tours — never fixed templates.",
    detail:
      "Sacred Vista designs every itinerary around your goals, season, and pace — from private tiger safaris and executive off-sites to structured student field expeditions and luxury leisure getaways.",
    highlights: ["Custom travel itineraries", "Wildlife, MICE & school tours", "Zero fixed templates"],
    image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80",
  },
  {
    title: "Expert itinerary planning",
    eyebrow: "Field-Led Specialists",
    text: "Experienced naturalists, certified educators, retreat planners, and local hosts guide every step of your trip.",
    detail:
      "From veteran wildlife trackers in Central India and East Africa to dedicated corporate tour managers and student trip coordinators, every journey is backed by deep local expertise and 24/7 on-ground support.",
    highlights: ["Certified naturalists & guides", "Corporate & school specialists", "24/7 on-ground concierge"],
    image: "https://images.unsplash.com/photo-1444464666168-49d633b86797?auto=format&fit=crop&q=80",
  },
  {
    title: "Authentic destinations",
    eyebrow: "India & East Africa",
    text: "Iconic wildlife reserves, Himalayan valleys, heritage estates, and peaceful retreats chosen for character over crowds.",
    detail:
      "Explore Tadoba, Kaziranga, Corbett, Masai Mara, Rajasthan, and the Himalayas through quieter routes, trusted local access, and handpicked cultural and nature destinations.",
    highlights: ["Premier national parks", "Himalayan & heritage circuits", "Crowd-free curated access"],
    image: "https://images.unsplash.com/photo-1653844573020-71f77a0ccb8c?auto=format&fit=crop&q=80",
  },
  {
    title: "Personalised journeys",
    eyebrow: "Tailored From Day One",
    text: "Dates, accommodations, transport, and activities are customized through a one-on-one planning consultation.",
    detail:
      "Whether planning a private family holiday, a corporate leadership retreat, an educational school excursion, or a photography expedition, every transfer, meal, and schedule fits your group seamlessly.",
    highlights: ["Private & group customization", "Seamless transfers & permits", "Flexible daily pacing"],
    image: "https://images.unsplash.com/photo-1549414279-6984e1b270cd?auto=format&fit=crop&q=80",
  },
  {
    title: "Quality, safety & comfort",
    eyebrow: "Verified Hospitality",
    text: "Handpicked eco-lodges, boutique resorts, heritage stays, and safe transport vetted for comfort and reliability.",
    detail:
      "Stay in trusted wilderness lodges, restored heritage properties, and retreat resorts selected for high safety standards, warm hospitality, and authentic regional dining.",
    highlights: ["Boutique lodges & resorts", "Verified safety standards", "Curated regional dining"],
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80",
  },
  {
    title: "Responsible exploration",
    eyebrow: "Sustainable Travel",
    text: "Ethical wildlife viewing, local community partnerships, and low-impact travel that respects every destination.",
    detail:
      "Every Sacred Vista journey supports local guides, conservation-focused lodges, and responsible tourism practices across India and East Africa.",
    highlights: ["Ethical wildlife tourism", "Local community support", "Conservation-backed stays"],
    image: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&q=80",
  },
];

export const FAQS = [
  { q: "How does booking work?", a: "Sacred Vista is inquiry-based. Share your interests through the form or WhatsApp, and our team replies with a tailored proposal. Arrangements are confirmed manually once you approve the plan." },
  // { q: "Are the listed prices final?", a: "Prices shown are indicative starting prices per person. Final pricing depends on dates, lodge availability, group size and permits, and is confirmed in writing before any payment." },
  { q: "Can itineraries be customised?", a: "Yes. Every itinerary can be lengthened, shortened or combined with another destination. Tell us what matters most to you." },
  { q: "Are wildlife sightings guaranteed?", a: "No responsible operator can guarantee sightings. We maximise your chances through experienced naturalists, the right season and enough time in the field." },
  { q: "Do you arrange international trips such as Kenya?", a: "Yes — our Masai Mara safari includes in-country flights, camps and game drives. International flights and visas are usually arranged by the traveller with our guidance." },
];

const note = "This is sample policy content prepared for review. Please have it checked by your legal advisor before launch.";

export const POLICIES = {
  privacy: {
    title: "Privacy Policy",
    intro: "How Sacred Vista collects, uses and protects the information you share with us.",
    notice: note,
    sections: [
      { h: "Information we collect", p: ["When you send an inquiry we collect your name, email address, phone number, travel interests and any message you provide.", "We may also receive basic technical information such as browser type and pages visited, used only to keep the website working well."] },
      { h: "How we use your information", p: ["To respond to your inquiry, prepare travel proposals and coordinate arrangements with lodges, guides and transport partners you approve.", "We do not sell your personal information."] },
      { h: "Sharing with partners", p: ["Where a journey is confirmed, relevant details (such as names and ID for permits) are shared only with the service providers needed to deliver it."] },
      { h: "Data retention", p: ["Inquiry information is kept for as long as necessary to serve you and meet legal or accounting obligations, after which it is deleted or anonymised."] },
      { h: "Your choices", p: ["You may ask us to access, correct or delete your information at any time by writing to the email listed on our Contact page."] },
      { h: "Updates", p: ["We may update this policy from time to time. The date at the top of this page shows when it was last revised."] },
    ],
  },
  terms: {
    title: "Terms & Conditions",
    intro: "The terms that apply when you use this website and plan a journey with Sacred Vista.",
    notice: note,
    sections: [
      { h: "Use of this website", p: ["Content on this website is provided for general information and inspiration. Itineraries, images and prices are illustrative and may change."] },
      { h: "Inquiries and proposals", p: ["Submitting an inquiry does not create a booking. A journey is confirmed only after you accept a written proposal and our team confirms availability."] },
      { h: "Itinerary changes", p: ["Wildlife reserves, weather, permits and local conditions can require changes. We will always seek comparable alternatives and keep you informed."] },
      { h: "Traveller responsibilities", p: ["Travellers are responsible for valid passports, visas, vaccinations and travel insurance, and for following guide and park instructions at all times."] },
      { h: "Liability", p: ["Sacred Vista coordinates services from independent providers. Our responsibility is limited to the services we directly provide, to the extent permitted by law."] },
      { h: "Intellectual property", p: ["Text, design and branding on this website belong to Sacred Vista. Stock images are used under their respective licences."] },
    ],
  },
};
