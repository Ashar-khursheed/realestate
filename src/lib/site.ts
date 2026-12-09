// ─────────────────────────────────────────────────────────────
//  Sari website ki details yahan se change karein.
//  (Brand name, phone, email, address, areas, projects, founder)
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Eagle Star",
  fullName: "Eagle Star Estate Agency",
  tagline: "Estate Agency",
  foundedYear: 1986, // "40 years in DHA & Clifton"
  phoneDisplay: "+92 324 2470525",
  phoneTel: "+923242470525",
  whatsapp: "923242470525", // sirf digits, country code ke sath
  email: "info@eaglestar.pk",
  website: "www.eaglestar.pk",
  address: "DHA & Clifton, Karachi",
  mapsLink: "https://maps.google.com/?q=DHA+Phase+6+Karachi",
  socials: [
    { label: "Instagram", handle: "@theahmedzahid", href: "https://www.instagram.com/theahmedzahid" },
    { label: "Facebook", handle: "/theahmedzahid", href: "https://www.facebook.com/theahmedzahid" },
    { label: "LinkedIn", handle: "/in/theahmedzahid", href: "https://www.linkedin.com/in/theahmedzahid/" },
  ],
  founder: {
    name: "Zahid Iqbal",
    title: "Founder",
    role: "DHA Specialist",
    photo: "/zahid-iqbal.webp", // e.g. "/zahid-iqbal.webp" (public folder mein rakhein). Khali ho to initials dikhenge.
    short:
      "Commercial and residential agent, valuer and property manager with four decades of selling homes across Karachi — especially Defence and Clifton.",
    quote: "In Defence and Clifton every lane has a story. After forty years, I know most of them by heart.",
    bio: [
      "Zahid Iqbal is a commercial and residential agent, valuer and property manager with four decades of selling homes across Karachi — especially Defence and Clifton.",
      "A proven closer, he has built his business through networking, works hand-in-hand with owners and management, and trains teams to sell better.",
      "In 1997 he began publishing the Weekly Clifton Times and the Real Estate Agents Directory, and has since led four terms of FPCCI real estate committees alongside many civic, trade and industry roles.",
    ],
    stats: [
      { value: 40, label: "Years in real estate" },
      { value: 1997, label: "Clifton Times, first issue", plain: true },
      { value: 4, label: "Terms leading FPCCI real estate committees" },
      { value: 18, label: "Civic, trade & industry roles" },
    ],
    record: [
      { year: "1997", text: "Begins publishing Weekly Clifton Times & the Real Estate Agents Directory", tag: "Publisher" },
      { year: "2016", text: "Chairman — Central Standing Committee on Real Estate Research & Image Building", tag: "FPCCI" },
      { year: "2017", text: "Chairman — Central Standing Committee on Real Estate Development", tag: "FPCCI" },
      { year: "2018", text: "Chairman — Central Standing Committee on Real Estate Planning & Research", tag: "FPCCI" },
      { year: "2019", text: "Convener — Central Standing Committee on Real Estate", tag: "FPCCI" },
      { year: "Now", text: "Founder & President, REBIC · Vice President, DSRA · Founder Member, DEFCLAREA", tag: "Leadership" },
    ],
    memberships: [
      "Rotary Club District South",
      "Marketing Association of Pakistan",
      "Management Association of Pakistan",
      "Past Member — National Association of Realtors, USA",
      "Past Member — Managing Committee, KCCI",
      "General Secretary — Arain Business & Professional Forum",
      "Pak UK Business Council",
      "Director — Pak-Indonesia Business Forum",
      "DHA Golf & Country Club",
      "The Royal Rodale Club",
      "Past Member — Who's Who International",
    ],
  },
  nextChapter: {
    name: "Ahmed Zahid",
    title: "COO",
    line: "Broker, operator and builder — carrying four decades of trust into a digital Karachi.",
    quote: "My father built the trust. My job is to make it reachable from any phone, anywhere in the world.",
    roles: [
      { role: "COO", org: "Eagle Star Estate Agency", kind: "Real estate brokerage" },
      { role: "COO", org: "PakRealEstate.com", kind: "Real estate portal" },
      { role: "COO", org: "Clifton Times", kind: "Real estate magazine" },
      { role: "Co-founder", org: "Cubic Feet Design", kind: "Architecture & interiors" },
    ],
  },
};

export const services = [
  { title: "Sales & Acquisitions", text: "Bungalows, apartments and plots across DHA & Clifton — priced, negotiated, documented and transferred." },
  { title: "Rentals & Leasing", text: "Residential and commercial leasing, from family homes to bank branches and corporate floors." },
  { title: "Valuations", text: "Market valuations grounded in four decades of closed transactions, not portal guesses." },
  { title: "Property Management", text: "Tenants, upkeep and rent collection handled end-to-end — trusted by overseas owners." },
  { title: "Investment Advisory", text: "Where to buy, when to hold, when to sell. Straight answers from someone who has seen every cycle." },
];

export const lanes = ["DHA Phase 1", "Phase 2", "Phase 2 Ext.", "Phase 4", "Phase 5", "Phase 6", "Phase 7", "Phase 8", "Clifton Blocks 1–9", "Bath Island", "Sea View"];

export type Area = {
  name: string;
  /** Hero map par pin ki asli location */
  lat: number;
  lng: number;
  kind: "neighbourhood" | "project";
  /** Info card ke upar chhota label */
  label: string;
  blurb: string;
  /** Projects grid mein logo (public folder). Khali ho to naam wordmark ki tarah dikhega. */
  logo?: string;
};

export const areas: Area[] = [
  { name: "DHA Karachi", lat: 24.8015, lng: 67.0655, kind: "neighbourhood", label: "Established neighbourhood", blurb: "Plots, bungalows and commercial units across all phases." },
  { name: "DHA City", lat: 25.0795, lng: 67.4585, kind: "project", label: "Developing community", blurb: "A planned, large-scale community outside the city centre." },
  { name: "Bahria Town", lat: 25.0125, lng: 67.3105, kind: "project", label: "Developing community", blurb: "A gated, planned township on the Super Highway." },
  { name: "Clifton", lat: 24.8165, lng: 67.0315, kind: "neighbourhood", label: "Established neighbourhood", blurb: "Established blocks, sea-facing apartments and family homes." },
  { name: "Bath Island", lat: 24.8335, lng: 67.0335, kind: "neighbourhood", label: "Established neighbourhood", blurb: "Quiet, leafy and among the city's most exclusive addresses." },
  { name: "Frere Town", lat: 24.8395, lng: 67.0405, kind: "neighbourhood", label: "Established neighbourhood", blurb: "Central, green and rich in heritage properties." },
  { name: "Civil Lines", lat: 24.8505, lng: 67.0325, kind: "neighbourhood", label: "Established neighbourhood", blurb: "A leafy, well-connected part of the city." },
  { name: "Emaar Pakistan", lat: 24.7905, lng: 67.0445, kind: "project", label: "Waterfront development", blurb: "Waterfront towers along the Crescent Bay frontage." },
  { name: "HMR Waterfront", lat: 24.7865, lng: 67.0525, kind: "project", label: "Waterfront development", blurb: "Sea-facing high-rise apartments in DHA Phase 8." },
  { name: "Creek Vista", lat: 24.7975, lng: 67.0815, kind: "project", label: "Residential towers", blurb: "Premium apartments overlooking the creek." },
  { name: "The Arkadians", lat: 24.7995, lng: 67.0885, kind: "project", label: "Residential towers", blurb: "Contemporary luxury residences in DHA." },
  { name: "The Trillium Towers", lat: 24.8215, lng: 67.0135, kind: "project", label: "Residential towers", blurb: "Landmark residential towers in a prime location." },
];

export const neighbourhoods = areas.filter((a) => a.kind === "neighbourhood");
export const projects = areas.filter((a) => a.kind === "project");

// ─── Downloadable maps (Maps page) ───────────────────────────
//  Apni asli map files public/maps/ mein rakhein aur "file" badal dein.
//  Abhi demo ke liye generated SVG plans lage hain.
export type MapDoc = { slug: string; area: string; title: string; desc: string; file: string; meta: string };

export const mapDocs: MapDoc[] = [
  { slug: "dha-phase-1-7", area: "DHA Karachi", title: "DHA Phase 1, 2, 4, 7 & 7 Ext, Residential", desc: "Phases 1 to 7 in one clear layout, with Phase 7 Extension included.", file: "/maps/dha-phase-1-7.svg", meta: "SVG · demo" },
  { slug: "dha-phase-5-6", area: "DHA Karachi", title: "DHA Phase 5 and 6, Residential", desc: "Phase 5 and 6 with plot numbers, Sea View apartments and Beach Avenue.", file: "/maps/dha-phase-5-6.svg", meta: "SVG · demo" },
  { slug: "dha-commercial", area: "DHA Karachi", title: "DHA Karachi, All Commercial Areas", desc: "A consolidated view of the commercial areas across DHA.", file: "/maps/dha-commercial.svg", meta: "SVG · demo" },
  { slug: "dha-city", area: "DHA City", title: "DHA City, Sectors Overview", desc: "Sector layout of DHA City with main boulevards and parks.", file: "/maps/dha-city.svg", meta: "SVG · demo" },
  { slug: "bahria-precincts-1-19", area: "Bahria Town", title: "Bahria Town, Precincts 1 to 19", desc: "Precincts 1 to 19 with Bahria Heights and the main avenues.", file: "/maps/bahria-precincts-1-19.svg", meta: "SVG · demo" },
  { slug: "bahria-sports-city", area: "Bahria Town", title: "Bahria Sports City", desc: "Sports City with its stadium, greens and key plots.", file: "/maps/bahria-sports-city.svg", meta: "SVG · demo" },
  { slug: "bahria-paradise", area: "Bahria Town", title: "Bahria Paradise, Precincts 51 to 58", desc: "Bahria Paradise with its precincts, central park and key plots.", file: "/maps/bahria-paradise.svg", meta: "SVG · demo" },
  { slug: "clifton-blocks", area: "Clifton", title: "Clifton, Blocks Overview", desc: "Clifton blocks from the shoreline inland, with major roads.", file: "/maps/clifton-blocks.svg", meta: "SVG · demo" },
  { slug: "civil-lines", area: "Civil Lines", title: "Civil Lines, Karachi", desc: "Civil Lines with its residential plots and main arteries.", file: "/maps/civil-lines.svg", meta: "SVG · demo" },
  { slug: "frere-town", area: "Frere Town", title: "Frere Town, Karachi", desc: "Frere Town with its residential plots and nearby landmarks.", file: "/maps/frere-town.svg", meta: "SVG · demo" },
  { slug: "bath-island", area: "Bath Island", title: "Bath Island, Karachi", desc: "Bath Island with its streets, bungalow plots and commercial strip.", file: "/maps/bath-island.svg", meta: "SVG · demo" },
];

export const mapAreas = Array.from(new Set(mapDocs.map((m) => m.area)));
export const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/founder", label: "Our Founder" },
  { href: "/maps", label: "Maps" },
  { href: "/contact", label: "Contact Us" },
];

export const whatsappUrl = (text?: string) =>
  `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
