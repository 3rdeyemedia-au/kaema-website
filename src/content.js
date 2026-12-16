// All words and contact details on the page live here.
export const EMAIL = "sales@kaema.com.au";
export const PHONE = "02 7806 7529";
export const PHONE_HREF = "tel:+61278067529";
export const ADDRESS = ["Office 7 / 7 Carrington Road", "Castle Hill NSW 2154"];
export const MAP_HREF = "https://www.google.com/maps/search/?api=1&query=7+Carrington+Road+Castle+Hill+NSW+2154";

// the menu, in order. The addresses match the old site so existing links keep working.
export const PAGES = [
  { id: "home", name: "Home", href: "/" },
  { id: "about", name: "About us", href: "/about/" },
  { id: "model", name: "Our Success Model", href: "/our-success-model/" },
  { id: "partners", name: "Brand Partners", href: "/brand-partners/" },
  { id: "contact", name: "Contact us", href: "/contact-us/" },
];

export const STRIP = ["Compliance", "Logistics", "Distribution", "Marketing"];

// the services, stacked like containers on a wharf
export const STEPS = [
  {
    name: "Strategy", tone: "blue",
    line: "Know the market before you spend a dollar in it.",
    items: ["Market entry strategy: pricing, positioning, channels", "Market research and consumer insights", "Competitive analysis of who is already on the shelf"],
  },
  {
    name: "Compliance", tone: "navy",
    line: "Australian rules, cleared in advance.",
    items: ["Food standards, labelling and import permits", "Biosecurity and customs paperwork", "Trademark and brand IP protection in Australia"],
  },
  {
    name: "Logistics", tone: "orange",
    line: "From your dock to ours without surprises.",
    items: ["Freight forwarding by sea and air", "Customs clearance", "Warehousing and local fulfilment"],
  },
  {
    name: "Distribution", tone: "blue",
    line: "Shelf space, not just storage.",
    items: ["Retail, grocery and independent stores", "Cafes, restaurants and foodservice", "Online and marketplace channels"],
  },
  {
    name: "Growth", tone: "navy",
    line: "Launch loud, then keep selling.",
    items: ["Marketing and branding that fits Australian culture", "Influencer and industry partnerships", "Sustainability and CSR guidance buyers trust"],
  },
];

export const PARTNERS = [
  { name: "Basilur Tea", line: "Everyday blends made for sharing." },
  { name: "Tipson Tea", line: "Functional teas for health-minded drinkers." },
  { name: "Kingsleaf Tea", line: "Ceylon tea with a royal tradition." },
  { name: "Colombo Coffee Company", line: "Coffee, machines and barista training." },
  { name: "The House Of Caviar", line: "Premium sturgeon caviar." },
  { name: "Lanka Seafood", line: "Sri Lankan fish, prawns, crab and squid since 2009." },
  { name: "Duke Duck", line: "Duck products backed by 33 years of farming." },
  { name: "Miditer", line: "All natural, all organic pantry staples." },
  { name: "Olive Oil Skincare", line: "Natural care built on extra virgin olive oil." },
  { name: "LittleDayz Boutique", line: "Eco-friendly picnic, beach and camping gear." },
];

export const VALUES = [
  { title: "Ethical business", body: "Fair terms, honest pricing and contracts you can read in one sitting." },
  { title: "Social responsibility", body: "We back brands that treat their growers, makers and communities well." },
  { title: "Sustainable sourcing", body: "Supply chains that hold up to the questions Australian buyers ask." },
];

// approximate, ABS 2024: confirm before launch
export const MARKET = [
  { label: "People", pre: "", n: 27.2, post: "M" },
  { label: "Retail sales a year", pre: "A$", n: 430, post: "B" },
  { label: "Food retail a year", pre: "A$", n: 190, post: "B" },
];
