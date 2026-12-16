// Words for the inner pages, taken from the current kaema.com.au and tidied.
export const ABOUT_VALUES = [
  { title: "Ethical business practices", body: "We operate with transparency, honesty and integrity. We prioritise fair trade and hold every business dealing to ethical guidelines. That commitment runs through our whole supply chain, from sourcing to distribution, so clients and partners can rely on us." },
  { title: "Social responsibility", body: "We take part in initiatives that help the communities we work in. We support local charities and promote diversity and inclusion in our workplace. When you work with us, you support a company that invests in the wellbeing of society." },
  { title: "Sustainable sourcing", body: "We are committed to keeping our footprint small. We choose suppliers who share that care for the environment, and we favour products grown and made responsibly, in ways that protect biodiversity and cut waste." },
];

export const MODEL = [
  {
    id: "plan", name: "Plan", line: "Know the market before you commit to it.",
    items: [
      { title: "Market entry strategy", body: "We work with you on a tailored market entry strategy, including pricing, positioning and distribution channels." },
      { title: "Market research", body: "We give you a clear view of the Australian market, including consumer preferences, trends and competitors, so you can make informed decisions." },
      { title: "Competitive analysis", body: "We show you who you are up against, and how your brand performs beside them on Australian shelves." },
      { title: "Consumer insights", body: "We share what Australian consumers prefer and how they behave, to guide your product development and marketing." },
    ],
  },
  {
    id: "clear", name: "Clear", line: "Meet the rules, protect the brand.",
    items: [
      { title: "Regulatory compliance", body: "We help you work through Australian regulations and standards, so your products meet the requirements that apply to them." },
      { title: "Legal and intellectual property", body: "We help make sure your intellectual property rights are protected in the Australian market." },
      { title: "Sustainability and CSR", body: "We advise on building sustainability and CSR practices into your brand, in line with what Australian consumers value." },
    ],
  },
  {
    id: "move", name: "Move", line: "Get it here, and keep it in stock.",
    items: [
      { title: "Logistics and supply chain", body: "Our logistics experience keeps the supply chain efficient, with fewer delays and better product availability." },
      { title: "Local distribution partners", body: "Our distribution network is already in place. You use its reach and experience to get your products out effectively." },
    ],
  },
  {
    id: "sell", name: "Sell", line: "Give Australians a reason to choose it.",
    items: [
      { title: "Local partnerships", body: "We connect you with local influencers, retailers and industry associations." },
      { title: "Marketing and branding", body: "We support your marketing and branding with strategies that suit Australian consumers and messages that fit the culture." },
    ],
  },
];

// logos are the brands' own files, used exactly as supplied. `plate` only matches the background already in the file.
export const BRANDS = [
  {
    id: "basilur-tea", name: "Basilur Tea", plate: "#fff",
    body: "Basilur Tea turns everyday tea drinking into a celebration of joy and togetherness, with a wide range of blends for every occasion and season.",
    more: ["Each tea has its own character, taste notes and aroma, from deep dark brews to teas as delicate as fine champagne. Tea connoisseurs around the world know the name."],
  },
  {
    id: "tipson-tea", name: "Tipson Tea", plate: "#fff",
    body: "Tipson Tea makes functional, wellness-focused teas that are easy to enjoy every day.",
    more: ["The brand is made for health-conscious people who want products that are convenient as well as natural, and a simple, fun way to fit tea into the daily routine."],
  },
  {
    id: "olive-oil-skincare", name: "Olive Oil Skincare", plate: "#fff",
    body: "A comprehensive range of all natural products built on Extra Virgin Olive Oil, made to nourish and moisturise skin and hair.",
    more: ["Extra Virgin Olive Oil is the heart of the range. It cleanses and moisturises while helping skin and hair keep their natural moisture balance."],
  },
  {
    id: "kingsleaf-tea", name: "Kingsleaf Tea", plate: "#fff",
    body: "Kingsleaf teas carry the traditions of kings, with the bold flavours once enjoyed at royal tables.",
    more: ["The blends come from selected lush tea gardens and are inspired by those royal roots. Enjoy the true taste of a king's choice with each cup."],
  },
  {
    id: "lanka-seafood", name: "Lanka Seafood", plate: "#229589",
    body: "Established in 2009, Lanka Seafood is a leading Sri Lankan exporter of fish, shrimp, crab, cuttlefish and squid.",
    more: ["A brand of Tamasha Aqua Service (Pvt) Ltd, it runs a modern processing plant, opened in 2021, that works to HACCP and GMP standards.", "The range includes white sardines, crab, tuna and horse mackerel, caught in the deep sea by long-line fishing to keep it fresh, with a focus on sustainable practice."],
  },
  {
    id: "duke-duck", name: "Duke Duck", plate: "#fff",
    body: "Duke Duck makes rich, silky-smooth duck products at a friendly price, backed by more than 33 years in food and supply chain.",
    more: ["Their mission is to make duck a regular choice rather than a rare treat, with a diverse range that is easy for everyone to enjoy."],
  },
  {
    id: "miditer", name: "Miditer", plate: "#fff",
    body: "All natural, all organic. Miditer offers plant-based foods that are good for you, the community that grows them and the planet.",
    more: ["Products are grown, harvested and packed with a transparent supply chain, from seed to table.", "Miditer also gives farmers technical advice, support and tools, so good farming practice and good crops go together."],
  },
  {
    id: "the-house-of-caviar", name: "The House Of Caviar", plate: "#090b0a",
    body: "Premium caviar from fine sturgeon raised in pure water, for people who value the finer things in life.",
    more: ["A modern processing facility works hand in hand with the Masters of Caviar to craft an indulgent range. The word caviar comes from an ancient Persian term meaning \"egg of strength\"."],
  },
  {
    id: "colombo-coffee-company", name: "Colombo Coffee Company", plate: "#fff",
    body: "Sri Lanka's largest complete coffee service company, established over a decade ago.",
    more: ["As the authorised agent for Lavazza in Sri Lanka, it offers Lavazza, Bonomi and Toscana Ceylon coffee, along with professional machines.", "Its services cover after-sales support, machine maintenance and repairs, barista training and recipe development."],
  },
  {
    id: "littledayz", name: "LittleDayz Boutique", plate: "#fefefe",
    body: "An Australian brand, founded in 2015, with creative, high-quality picnic, beach and camping gear for children and families.",
    more: ["The idea came from the founders' graduation trip, and every product is designed to encourage exploration and imagination.", "LittleDayz favours eco-friendly materials that are safe for children and gentler on the environment."],
  },
];

export const LEGAL_DATE = "15 December 2026";

export const PRIVACY = {
  title: "Privacy policy",
  intro: "This policy explains what personal information Kaema Australia collects, why we collect it and what your choices are. We handle personal information in line with the Australian Privacy Principles in the Privacy Act 1988 (Cth).",
  parts: [
    ["What we collect", ["We collect the details you choose to give us when you email, call or meet us. This usually means your name, company, country, email address, phone number, how you prefer to be contacted and what your message says.", "If we go on to do business together, we may also collect details we need for orders, delivery, accounts and compliance.", "Please do not send us sensitive information, such as health details, unless we ask for it and you agree."]],
    ["How we collect it", ["The enquiry forms on this website do not send or store anything themselves. They open a message in your own email app with your details filled in. We receive your details only when you press send there.", "We may also receive business contact details from our brand partners, retailers and industry contacts, or from public sources such as company websites."]],
    ["Why we use it", ["We use personal information to:", ["answer your enquiry and prepare advice or a proposal", "supply products and services, and manage our business relationships", "meet legal, tax, customs and food safety obligations", "send you news about our services, where you have agreed or the law allows it"], "You can ask us to stop sending marketing messages at any time."]],
    ["Who we share it with", ["We do not sell personal information. We share it only where it is needed for the purposes above, for example with brand partners, freight, customs and warehouse providers, IT and email providers, professional advisers, or government agencies where the law requires it."]],
    ["Information sent overseas", ["We work with international brands, so your details may be shared with partners or service providers outside Australia. This often includes Sri Lanka, and depends on the brand you are dealing with. We take reasonable steps to make sure overseas recipients protect your information."]],
    ["Cookies and website data", ["This website does not set advertising or analytics cookies. It keeps one small note in your browser, until you close the tab, so the opening animation is shorter when you return to the home page.", "Our web host may keep standard server logs, such as IP address, browser type and pages visited, for security. The site loads its fonts from Google Fonts, so Google receives your IP address when the fonts load. Links to other websites, such as Google Maps, are covered by those sites' own policies."]],
    ["How we keep it safe", ["We take reasonable steps to protect personal information from misuse, loss and unauthorised access. When we no longer need it, and the law does not require us to keep it, we delete it or remove the details that identify you.", "No email or internet service is completely secure, so please take care with what you send."]],
    ["Seeing or correcting your details", ["You can ask for a copy of the personal information we hold about you, or ask us to correct it. Contact us using the details below. We may need to confirm who you are first. If we refuse a request, we will tell you why."]],
    ["Questions and complaints", ["If you have a question or a complaint about your privacy, please contact us first. We will look into it and reply within a reasonable time, usually 30 days.", "If you are not happy with our answer, you can contact the Office of the Australian Information Commissioner at oaic.gov.au or on 1300 363 992."]],
    ["Changes to this policy", ["We may update this policy from time to time. The latest version will always be on this page, with the date it was last updated."]],
  ],
};

export const TERMS = {
  title: "Terms and conditions",
  intro: "These terms apply when you use this website. By using it, you agree to them. If you do not agree, please do not use the website.",
  parts: [
    ["About these terms", ["In these terms, \"Kaema\", \"we\" and \"us\" mean Kaema Australia, of Office 7 / 7 Carrington Road, Castle Hill NSW 2154."]],
    ["General information only", ["The content on this website is general information about our services, our brand partners and the Australian market. It is not legal, tax, customs, financial or regulatory advice, and it does not take your situation into account.", "Market figures are approximate and may change. Please get advice for your own circumstances before you act on anything here."]],
    ["Enquiries and services", ["Sending us an enquiry does not create a contract, and we may decline an enquiry. Any services, distribution or supply of products are covered by a separate written agreement between us. If that agreement and these terms differ, the agreement applies."]],
    ["Brand partners and products", ["Product and brand descriptions are based on information from our brand partners. Ranges, availability and specifications may change without notice. Always read the product label before use, especially for ingredients and allergens."]],
    ["Intellectual property", ["The Kaema name and logo, and the text, images, film and design of this website, belong to us or are used with permission. Brand partner names and logos belong to their owners.", "You may view and share links to this website. You may not copy, change or use its content for commercial purposes without our written permission."]],
    ["Using the website", ["You agree not to:", ["break any law or infringe anyone's rights when using the website", "try to gain unauthorised access to it, or interfere with how it works", "send us false or misleading information, or harmful code"]]],
    ["Links to other websites", ["Links to other websites are there for convenience. We do not control those sites and are not responsible for their content."]],
    ["Availability", ["We aim to keep the website accurate and online, but we cannot promise that it will always be available, complete or free of errors. We may change or remove any part of it at any time."]],
    ["Our liability", ["Nothing in these terms excludes, restricts or changes any right or remedy you have under the Australian Consumer Law, or any other law, that cannot be excluded.", "Subject to that, and as far as the law allows, we are not liable for loss or damage that comes from using this website or relying on its content."]],
    ["Privacy", ["Our privacy policy explains how we handle personal information."]],
    ["Governing law", ["These terms are governed by the laws of New South Wales, Australia. You and Kaema agree to the non-exclusive jurisdiction of its courts."]],
    ["Changes to these terms", ["We may update these terms from time to time. The version on this page applies from the date shown above."]],
  ],
};
