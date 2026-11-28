export type Company = {
  id: string;
  name: string;
  rating: number;
  reviews: number;
  tagline: string;
  description: string;
  testimonial: string;
  budgetLabel: string;
  budgetMin: number | null;
  hourlyLabel: string;
  hourlyMin: number | null;
  teamLabel: string;
  location: string;
  services: string[];
  sponsored?: boolean;
  logo?: string;
  portfolioImages?: string[];
  galleryImages?: string[];
};

export type RangeOption = {
  label: string;
  min: number;
  max: number;
};

export const PAGE_SIZE = 6;

export const SERVICE_OPTIONS = [
  "iOS Development",
  "UI/UX",
  "React Native",
  "Android",
  "Flutter",
  "Web Design",
  "E-commerce",
] as const;

export const BUDGET_OPTIONS: RangeOption[] = [
  { label: "Under $5,000", min: 0, max: 4999 },
  { label: "$5,000 – $15,000", min: 5000, max: 15000 },
  { label: "$15,000 – $49,999", min: 15001, max: 49999 },
  { label: "$50,000+", min: 50000, max: Number.POSITIVE_INFINITY },
];

export const HOURLY_OPTIONS: RangeOption[] = [
  { label: "Under $25 / hr", min: 0, max: 24 },
  { label: "$25 – $49 / hr", min: 25, max: 49 },
  { label: "$50 – $99 / hr", min: 50, max: 99 },
  { label: "$100+ / hr", min: 100, max: Number.POSITIVE_INFINITY },
];

export const REVIEW_OPTIONS = [
  { label: "4.5 & up", min: 4.5 },
  { label: "4.0 & up", min: 4 },
  { label: "3.5 & up", min: 3.5 },
  { label: "3.0 & up", min: 3 },
] as const;

export const companies: Company[] = [
  {
    id: "laser-web-maker",
    name: "Laser Web Maker",
    rating: 4,
    reviews: 4,
    tagline: "Noida studio focused on affordable iOS products and clear user journeys.",
    description:
      "Laser Web Maker is a Noida web and iOS team hired for strategy, interface design, and launch support. They plan around a client’s budget, then ship Swift and web experiences that stay easy to use. Brands come here for corporate sites, product screens, and app flows that feel considered without a heavy retainership.",
    testimonial:
      "Classic website, excellent service by the Laser Web Maker team. After the site went live I could already see the difference in how people moved through it.",
    budgetLabel: "$280+",
    budgetMin: 280,
    hourlyLabel: "$25 / hr",
    hourlyMin: 25,
    teamLabel: "20 – 49",
    location: "Noida",
    services: ["iOS Development", "Web Design", "UI/UX"],
    sponsored: true,
    logo: "/companies/laser/logo.jpg",
    portfolioImages: [
      "/companies/laser/portfolio-1.jpg",
      "/companies/laser/portfolio-2.jpg",
      "/companies/laser/portfolio-3.jpg",
      "/companies/laser/portfolio-4.jpg",
    ],
    galleryImages: [
      "/companies/laser/gallery-1.jpg",
      "/companies/laser/gallery-2.jpg",
      "/companies/laser/gallery-3.jpg",
    ],
  },
  {
    id: "zinger-stick-software",
    name: "Zinger Stick Software",
    rating: 4,
    reviews: 2,
    tagline: "Doha product studio setting a high bar for interface quality.",
    description:
      "Zinger Stick Software builds iOS and web products in Doha for companies that want the work to feel premium. Their designers and engineers treat every screen as part of the brand, from the first tap to the last checkout. Clients looking for a top-tier web designer in Doha often start the conversation here.",
    testimonial:
      "Since 2004 the team has kept showing up for us. The work is careful, and the suggestions they make after launch are the ones we actually use.",
    budgetLabel: "$5,000+",
    budgetMin: 5000,
    hourlyLabel: "$100 – $149 / hr",
    hourlyMin: 100,
    teamLabel: "10 – 49",
    location: "Doha",
    services: ["iOS Development", "UI/UX", "Web Design"],
    sponsored: true,
  },
  {
    id: "techahead-corp",
    name: "TechaHead Corp",
    rating: 4,
    reviews: 3,
    tagline: "Noida engineers known for polished iOS apps and patient delivery.",
    description:
      "TechaHead Corp puts a large Noida bench on iOS, React Native, and custom product work. They are hired when a business needs a feature-rich app that still feels calm to use. The team is known for staying with a build until the details match the brief, which is why local clients keep them on longer engagements.",
    testimonial:
      "Put in the effort to understand the scope, and the suggested solutions will land. TechaHead treated our product like it was their own.",
    budgetLabel: "$15,000+",
    budgetMin: 15000,
    hourlyLabel: "$25 – $49 / hr",
    hourlyMin: 25,
    teamLabel: "50 – 249",
    location: "Noida",
    services: ["iOS Development", "React Native", "Android"],
  },
  {
    id: "fine-soft-technologies",
    name: "Fine Soft Technologies",
    rating: 4,
    reviews: 2,
    tagline: "Ghaziabad team blending visual design with dependable iOS delivery.",
    description:
      "Fine Soft Technologies works from Ghaziabad on iOS apps and marketing sites that have to look sharp and hold up in production. They mix UI craft with practical engineering so a first release can actually ship. Clients use them for Swift products, redesigns, and web work that needs a steady hand.",
    testimonial:
      "I am really pleased with the outcome. The Vikas team kept the build moving and the final screens felt finished, not halfway there.",
    budgetLabel: "$8,000+",
    budgetMin: 8000,
    hourlyLabel: "$25 – $49 / hr",
    hourlyMin: 25,
    teamLabel: "10 – 49",
    location: "Ghaziabad",
    services: ["iOS Development", "UI/UX"],
  },
  {
    id: "innobayt",
    name: "Innobayt Innovative Solutions",
    rating: 4.5,
    reviews: 2,
    tagline: "Dubai agency recognized for iOS work that is both useful and distinctive.",
    description:
      "Innobayt Innovative Solutions is a Dubai design and engineering firm. Their iOS and web projects start with how a customer actually moves, then layer on a visual system that still feels current a year later. Teams hire them when the product has to work across phones and a marketing site at the same time.",
    testimonial:
      "I cannot express enough gratitude for the outstanding work. Innobayt listened, then delivered an app flow our customers understood immediately.",
    budgetLabel: "$10,000+",
    budgetMin: 10000,
    hourlyLabel: "$25 – $49 / hr",
    hourlyMin: 25,
    teamLabel: "10 – 49",
    location: "Dubai",
    services: ["iOS Development", "UI/UX", "Web Design"],
    sponsored: true,
  },
  {
    id: "owebest",
    name: "Owebest Technologies",
    rating: 4,
    reviews: 3,
    tagline: "Jaipur studio known for robust commerce builds and tidy iOS apps.",
    description:
      "Owebest Technologies designs from Jaipur for brands that need an iOS app and a store that can take real orders. They care about aesthetics, but the reputation comes from projects that stay fast after launch. Retail and service companies use them for e-commerce, Swift apps, and ongoing improvements.",
    testimonial:
      "We have been working together for a long time. Owebest still treats each release with the same care as the first one.",
    budgetLabel: "$5,000+",
    budgetMin: 5000,
    hourlyLabel: "$25 / hr",
    hourlyMin: 25,
    teamLabel: "50 – 249",
    location: "Jaipur",
    services: ["iOS Development", "E-commerce", "Web Design"],
  },
  {
    id: "tomsher",
    name: "Tomsher Technologies LLC",
    rating: 4.3,
    reviews: 3,
    tagline: "Dubai iOS partner with a long record of client-side product work.",
    description:
      "Tomsher Technologies LLC is an established Dubai firm. Their iOS and Flutter teams are used to regulated industries and consumer apps that cannot afford a sloppy release. They combine technical depth with a client style that keeps stakeholders in the loop from discovery through store submission.",
    testimonial:
      "Outstanding work and a highly satisfied service. We wholeheartedly choose Tomsher when the next iOS release has to be right.",
    budgetLabel: "$50,000+",
    budgetMin: 50000,
    hourlyLabel: "$25 – $49 / hr",
    hourlyMin: 25,
    teamLabel: "10 – 49",
    location: "Dubai",
    services: ["iOS Development", "Flutter"],
  },
  {
    id: "redspider",
    name: "RedSpider",
    rating: 4.3,
    reviews: 3,
    tagline: "Dubai boutique known for creative websites and focused iOS builds.",
    description:
      "RedSpider is a smaller Dubai team with a reputation for visually strong websites and careful iOS delivery. They take on fewer projects so senior people stay on the work. Brands hire them when the public site and the phone app need to feel like one product.",
    testimonial:
      "I am extremely satisfied with RedSpider. The site and the app finally look like they belong to the same brand.",
    budgetLabel: "$8,000+",
    budgetMin: 8000,
    hourlyLabel: "$25 – $49 / hr",
    hourlyMin: 25,
    teamLabel: "2 – 9",
    location: "Dubai",
    services: ["iOS Development", "Web Design", "UI/UX"],
  },
  {
    id: "softzenia",
    name: "Softzenia",
    rating: 3,
    reviews: 1,
    tagline: "Noida-region team shipping practical iOS and Android products.",
    description:
      "Softzenia takes on iOS and Android work for businesses that want a clear scope and a team that can explain tradeoffs. Their Ghaziabad delivery crew is used to turning a rough brief into a store-ready build. The portfolio leans practical: booking flows, catalogs, and service apps.",
    testimonial:
      "My overall experience was excellent. I started my business two years ago and Softzenia helped the first app feel credible.",
    budgetLabel: "$8,000+",
    budgetMin: 8000,
    hourlyLabel: "$25 – $49 / hr",
    hourlyMin: 25,
    teamLabel: "10 – 49",
    location: "Ghaziabad",
    services: ["iOS Development", "Android"],
  },
  {
    id: "starbit",
    name: "Starbit IT Solutions Pvt. Ltd.",
    rating: 4.5,
    reviews: 1,
    tagline: "Jaipur firm delivering iOS products with a calm, structured process.",
    description:
      "Starbit IT Solutions Pvt. Ltd. is a Jaipur company that pairs iOS development with e-commerce programs. They are comfortable owning a build from the first workshop to the release checklist. Clients mention the way the team explains risk before it becomes a surprise.",
    testimonial:
      "I have had a very positive experience with the Starbit tech team. They are responsive, and the iOS release went out without drama.",
    budgetLabel: "$5,000+",
    budgetMin: 5000,
    hourlyLabel: "$25 – $49 / hr",
    hourlyMin: 25,
    teamLabel: "50 – 249",
    location: "Jaipur",
    services: ["iOS Development", "E-commerce"],
  },
  {
    id: "aashonline",
    name: "Aashonline",
    rating: 3.5,
    reviews: 2,
    tagline: "Ghaziabad design-led team for iOS interfaces and marketing sites.",
    description:
      "Aashonline works from Ghaziabad on interface-heavy iOS projects and the sites that introduce them. The team is smaller, so founders talk to the people doing the work. They are a fit when the product needs a warmer visual system and a straightforward build plan.",
    testimonial:
      "Hello everyone. Aashonline designed our first customer app and stayed available while we learned what to change next.",
    budgetLabel: "N/A",
    budgetMin: null,
    hourlyLabel: "N/A",
    hourlyMin: null,
    teamLabel: "N/A",
    location: "Ghaziabad",
    services: ["iOS Development", "UI/UX"],
  },
  {
    id: "d2-web-solution",
    name: "D2 Web Solution",
    rating: 4,
    reviews: 2,
    tagline: "Noida web and iOS shop with a reputation for reliable delivery.",
    description:
      "D2 Web Solution is a Noida team that crosses web design and iOS development. They are often brought in to replace a tired site and add a companion app. The work is practical, documented, and aimed at businesses that want a partner they can call after launch.",
    testimonial:
      "Very grateful for the web and application work in Delhi-NCR. During the project the team stayed very supportive.",
    budgetLabel: "$3,000+",
    budgetMin: 3000,
    hourlyLabel: "$25 – $49 / hr",
    hourlyMin: 25,
    teamLabel: "10 – 49",
    location: "Noida",
    services: ["iOS Development", "Web Design"],
  },
  {
    id: "dubai-website-design",
    name: "Dubai Website Design",
    rating: 4,
    reviews: 1,
    tagline: "Dubai studio for brand sites that also extend into iOS.",
    description:
      "Dubai Website Design is known first for high-end marketing sites, and the same team now pairs that craft with iOS companions. They are a strong match for hospitality, retail, and service brands that need the public website and the phone app to share one visual language.",
    testimonial:
      "We were looking for website design and found an excellent partner for our travel brand. The iOS follow-up matched the site.",
    budgetLabel: "$5,000 – $10,000",
    budgetMin: 5000,
    hourlyLabel: "$100+ / hr",
    hourlyMin: 100,
    teamLabel: "10 – 49",
    location: "Dubai",
    services: ["Web Design", "iOS Development", "UI/UX"],
  },
  {
    id: "webcastle",
    name: "WebCastle Technologies LLC",
    rating: 4.3,
    reviews: 3,
    tagline: "Dubai company setting a steady standard for iOS and commerce.",
    description:
      "WebCastle Technologies LLC builds iOS apps and e-commerce platforms from Dubai. Their portfolio covers corporate tools and customer-facing products, with a process that keeps design and engineering in the same room. They are trusted by teams that want one partner for the store and the app.",
    testimonial:
      "It was a pleasure dealing with WebCastle. They did a good job developing a website and the iOS layer that sits beside it.",
    budgetLabel: "$3,000+",
    budgetMin: 3000,
    hourlyLabel: "$25 – $49 / hr",
    hourlyMin: 25,
    teamLabel: "10 – 49",
    location: "Dubai",
    services: ["iOS Development", "E-commerce", "Web Design"],
  },
  {
    id: "future-gen-apps",
    name: "Future Gen Apps",
    rating: 4.7,
    reviews: 3,
    tagline: "Ghaziabad iOS specialists with a sharp eye for product detail.",
    description:
      "Future Gen Apps is a dedicated app team in Ghaziabad. Swift and Flutter builds are planned around real customer tasks, then polished until the interactions feel obvious. They are a strong pick for companies that want an iPhone product with a clear roadmap after version one.",
    testimonial:
      "Thank you to the Future Gen Apps team for the company website and app. I am impressed with the final release.",
    budgetLabel: "$5,000+",
    budgetMin: 5000,
    hourlyLabel: "$25 / hr",
    hourlyMin: 25,
    teamLabel: "10 – 49",
    location: "Ghaziabad",
    services: ["iOS Development", "Flutter", "UI/UX"],
    sponsored: true,
  },
  {
    id: "zoondia",
    name: "Zoondia",
    rating: 4.5,
    reviews: 2,
    tagline: "Doha product team pairing iOS engineering with Android delivery.",
    description:
      "Zoondia, based in Doha, takes on iOS and Android products for brands that need both stores covered. Their designers and engineers work from a shared system so the iPhone app does not drift away from the Android one. Clients mention the steady communication during longer builds.",
    testimonial:
      "They used current tools and tricks to deliver a high-quality iOS and Android pair. The handoff was clean.",
    budgetLabel: "$5,000+",
    budgetMin: 5000,
    hourlyLabel: "$25 / hr",
    hourlyMin: 25,
    teamLabel: "50 – 249",
    location: "Doha",
    services: ["iOS Development", "Android"],
  },
  {
    id: "synarion",
    name: "Synarion IT Solutions",
    rating: 3,
    reviews: 2,
    tagline: "Jaipur team for straightforward iOS apps and business websites.",
    description:
      "Synarion IT Solutions works from Jaipur on iOS apps and the websites that support them. They are a practical choice for companies that want a defined scope, a visible timeline, and a team that will say when a feature should wait. Service businesses are their most common clients.",
    testimonial:
      "We want to share our gratitude to Synarion for the sports app. The team kept the build understandable for our staff.",
    budgetLabel: "$3,000+",
    budgetMin: 3000,
    hourlyLabel: "$25 – $49 / hr",
    hourlyMin: 25,
    teamLabel: "50 – 249",
    location: "Jaipur",
    services: ["iOS Development", "Web Design"],
  },
  {
    id: "daddy-cool",
    name: "Daddy Cool Technologies",
    rating: 4.5,
    reviews: 2,
    tagline: "Dubai studio for expressive brands that also need a solid iOS app.",
    description:
      "Daddy Cool Technologies is a Dubai team that treats visual identity and iOS development as one job. They are hired by brands that want the marketing site and the app to feel bold, then still pass a careful QA pass. The result is work that looks designed, not assembled.",
    testimonial:
      "They got the most creative brief we had and turned it into something our customers could count on. The iOS app feels like the brand.",
    budgetLabel: "$5,000+",
    budgetMin: 5000,
    hourlyLabel: "$25 / hr",
    hourlyMin: 25,
    teamLabel: "50 – 249",
    location: "Dubai",
    services: ["iOS Development", "UI/UX", "Web Design"],
  },
  {
    id: "tekrevol",
    name: "Tekrevol",
    rating: 4.5,
    reviews: 2,
    tagline: "Doha company for larger iOS programs and React Native products.",
    description:
      "Tekrevol runs bigger iOS and React Native engagements from Doha. They have the bench for products that need research, design, and a release train, not a single freelance sprint. Companies with a growing user base use them when the app has to stay stable while new features land.",
    testimonial:
      "They’ve shown they can keep their promises. The iOS work in Doha was organized, and the team explained every tradeoff.",
    budgetLabel: "$25,000+",
    budgetMin: 25000,
    hourlyLabel: "$25 – $49 / hr",
    hourlyMin: 25,
    teamLabel: "250 – 999",
    location: "Doha",
    services: ["iOS Development", "React Native"],
  },
  {
    id: "lead-panther",
    name: "Lead Panther",
    rating: 3,
    reviews: 1,
    tagline: "Noida web and iOS crew focused on clear local-business products.",
    description:
      "Lead Panther is a Noida team for businesses that need a website and a simple iOS app to match. They emphasize usable flows over decoration, which suits service companies taking their first step into the App Store. The process is direct and founder-friendly.",
    testimonial:
      "Lead Panther is excellent. They designed a modern, user-friendly website and a starter iOS app for our shop.",
    budgetLabel: "N/A",
    budgetMin: null,
    hourlyLabel: "N/A",
    hourlyMin: null,
    teamLabel: "N/A",
    location: "Noida",
    services: ["iOS Development", "Web Design"],
  },
  {
    id: "creative-percept",
    name: "Creative Percept FZCO",
    rating: 4.6,
    reviews: 2,
    tagline: "Dubai design company pushing iOS products past a template look.",
    description:
      "Creative Percept FZCO in Dubai is hired when a brand wants the iOS app to feel custom. They combine interface design with Swift delivery and stay close to the people who will use the product. The studio is a fit for teams that care about first impressions and the second session equally.",
    testimonial:
      "Creative Percept pushed the idea further than the brief. The iOS screens feel specific to us, not borrowed from a kit.",
    budgetLabel: "$5,000+",
    budgetMin: 5000,
    hourlyLabel: "$25 – $49 / hr",
    hourlyMin: 25,
    teamLabel: "10 – 49",
    location: "Dubai",
    services: ["iOS Development", "UI/UX"],
  },
  {
    id: "gigx",
    name: "Gigx - Software & Web Development",
    rating: 4.7,
    reviews: 3,
    tagline: "Dubai team known for detailed websites and companion iOS apps.",
    description:
      "Gigx builds websites and iOS apps from Dubai for companies that want the details checked. Their process is careful: structure, visual design, then a Swift or cross-platform implementation that follows the same system. Clients stay because the work remains understandable after handoff.",
    testimonial:
      "Gigx stands out for care. The website and the iPhone app were delivered with the same attention we saw in the first call.",
    budgetLabel: "$3,000+",
    budgetMin: 3000,
    hourlyLabel: "$25 – $49 / hr",
    hourlyMin: 25,
    teamLabel: "10 – 49",
    location: "Dubai",
    services: ["iOS Development", "Web Design", "UI/UX"],
  },
  {
    id: "axiom-infosoft",
    name: "Axiom Infosoft",
    rating: 4,
    reviews: 1,
    tagline: "Ghaziabad studio for iOS apps and Android products in one program.",
    description:
      "Axiom Infosoft works from Ghaziabad across iOS and Android. They are used by teams that want one partner to cover both stores and the marketing site that explains the product. The tone of the work is clean, documented, and aimed at businesses that expect a weekly update.",
    testimonial:
      "Really great. You are after-sales support every time we need help improving the app. Axiom stays with the product.",
    budgetLabel: "$5,000+",
    budgetMin: 5000,
    hourlyLabel: "$25 / hr",
    hourlyMin: 25,
    teamLabel: "10 – 49",
    location: "Ghaziabad",
    services: ["iOS Development", "Android"],
  },
  {
    id: "star-web-maker",
    name: "Star Web Maker Services Pvt Ltd",
    rating: 3,
    reviews: 2,
    tagline: "Noida web and iOS services firm for growing local brands.",
    description:
      "Star Web Maker Services Pvt Ltd is a Noida company that designs websites and lighter iOS products. They suit businesses that are ready to look more established online and want a team nearby. Projects tend to be marketing sites first, with an app phase once the offer is clear.",
    testimonial:
      "Star Web Maker is a professional website and development company. They helped us look credible before we hired a larger team.",
    budgetLabel: "N/A",
    budgetMin: null,
    hourlyLabel: "N/A",
    hourlyMin: null,
    teamLabel: "N/A",
    location: "Noida",
    services: ["Web Design", "iOS Development"],
  },
  {
    id: "konstant",
    name: "Konstant Infosolutions",
    rating: 4,
    reviews: 1,
    tagline: "Jaipur company for larger iOS, commerce, and product teams.",
    description:
      "Konstant Infosolutions runs a large Jaipur delivery team across iOS, e-commerce, and custom platforms. They are used when a company needs more than a single squad: design, engineering, and a way to keep releasing. The work is structured, which suits longer product roadmaps.",
    testimonial:
      "At Konstant we strive to see the same care in the build that we were promised in the first meeting. The iOS squad delivered.",
    budgetLabel: "$5,000+",
    budgetMin: 5000,
    hourlyLabel: "$25 – $49 / hr",
    hourlyMin: 25,
    teamLabel: "250 – 999",
    location: "Jaipur",
    services: ["iOS Development", "E-commerce", "Android"],
  },
  {
    id: "vigro",
    name: "Vigro Technology",
    rating: 4,
    reviews: 2,
    tagline: "Ghaziabad design and iOS team for brands that want a distinct look.",
    description:
      "Vigro Technology combines interface design and iOS development in Ghaziabad. They are brought in when a generic template would undersell the brand. Each project gets a visual system first, then a Swift build that follows it, so the app and the site feel related.",
    testimonial:
      "I really like the sense of design, and I like that the website and iOS app feel like one piece of work.",
    budgetLabel: "$3,000+",
    budgetMin: 3000,
    hourlyLabel: "$25 – $49 / hr",
    hourlyMin: 25,
    teamLabel: "10 – 49",
    location: "Ghaziabad",
    services: ["iOS Development", "UI/UX"],
  },
  {
    id: "rayo",
    name: "Rayo IT Solutions",
    rating: 4,
    reviews: 1,
    tagline: "Doha team for detailed iOS products and user-centered websites.",
    description:
      "Rayo IT Solutions works from Doha on iOS apps and the sites that introduce them. They have a reputation for patient communication and for interfaces that respect how a customer actually finishes a task. Service brands use them when the first version has to feel trustworthy.",
    testimonial:
      "Best website and app team we have worked with in Doha. Rayo made the scope clear and then stuck to it.",
    budgetLabel: "N/A",
    budgetMin: null,
    hourlyLabel: "N/A",
    hourlyMin: null,
    teamLabel: "N/A",
    location: "Doha",
    services: ["iOS Development", "UI/UX", "Web Design"],
  },
  {
    id: "sterco-digitex",
    name: "Sterco Digitex",
    rating: 4,
    reviews: 2,
    tagline: "Noida technology company with a long web and iOS practice.",
    description:
      "Sterco Digitex is a Noida firm with years of website and app delivery behind it. Their iOS and React Native work sits alongside a large web practice, which helps brands that need both. They are a fit for companies that want a seasoned team rather than a brand-new studio.",
    testimonial:
      "Put in a lot of effort to understand the scope. Sterco’s suggested iOS flow was the one our operations team could actually run.",
    budgetLabel: "$50,000+",
    budgetMin: 50000,
    hourlyLabel: "$25 – $49 / hr",
    hourlyMin: 25,
    teamLabel: "50 – 249",
    location: "Noida",
    services: ["iOS Development", "React Native", "Web Design"],
  },
  {
    id: "glaxom",
    name: "Glaxom Solutions Pvt. Ltd",
    rating: 4,
    reviews: 2,
    tagline: "Ghaziabad company for complex web platforms and senior iOS work.",
    description:
      "Glaxom Solutions Pvt. Ltd stands in Ghaziabad as a larger engineering house. They take on demanding websites and iOS products where performance and accessibility matter as much as the first visual. Teams hire them when the build has to survive real traffic, not just a demo.",
    testimonial:
      "The company consistently delivers, driven by innovation and dedication. Glaxom’s iOS and web work held up after launch.",
    budgetLabel: "N/A",
    budgetMin: null,
    hourlyLabel: "$300 – $360 / hr",
    hourlyMin: 300,
    teamLabel: "1,000 – 9,999",
    location: "Ghaziabad",
    services: ["iOS Development", "Web Design", "E-commerce"],
  },
  {
    id: "consummate",
    name: "Consummate Technologies",
    rating: 4,
    reviews: 2,
    tagline: "Ghaziabad team for iOS products and commerce experiences.",
    description:
      "Consummate Technologies builds iOS apps and e-commerce experiences from Ghaziabad. They mix interface work with the unglamorous parts: catalogs, accounts, and the flows a customer repeats every week. Brands use them when the app has to sell, not only introduce.",
    testimonial:
      "My internship and later the client work at Consummate were excellent. The team culture shows up in the iOS releases.",
    budgetLabel: "N/A",
    budgetMin: null,
    hourlyLabel: "N/A",
    hourlyMin: null,
    teamLabel: "N/A",
    location: "Ghaziabad",
    services: ["iOS Development", "E-commerce"],
  },
];
