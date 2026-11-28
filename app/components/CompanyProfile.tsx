"use client";

import Image from "next/image";
import { useMemo, useState, type ReactNode } from "react";
import type { Company } from "../data/companies";
import {
  IconBudget,
  IconChevron,
  IconClose,
  IconExternal,
  IconFacebook,
  IconInstagram,
  IconLinkedin,
  IconPin,
  IconRate,
  IconStar,
  IconTag,
  IconTeam,
  IconX,
} from "./icons";

const TABS = [
  { id: "about", label: "About" },
  { id: "portfolio", label: "Portfolio" },
  { id: "services", label: "Services" },
  { id: "gallery", label: "Gallery" },
  { id: "clients", label: "Clients" },
  { id: "faq", label: "Faq" },
  { id: "contact", label: "Contact" },
  { id: "detail", label: "Detail" },
  { id: "reviews", label: "Reviews" },
  { id: "blogs", label: "Blogs" },
] as const;

const SERVICE_TAGS = [
  "Web Designers",
  "App Developers",
  "Digital Marketing",
  "Seo Agency",
  "PHP",
  "Wordpress",
  "Flutter",
  "E-commerce",
  "Magento",
  "Shopify",
  "Woo Commerce",
  "iOS Developer",
  "Android Developer",
  "Gaming App",
  "Finance App",
  "Whatsapp Marketing",
  "Email Marketing",
  "SMO Agency",
  "HTML",
  "CSS",
];

const CLIENTS = [
  { name: "Aria", logo: "/companies/laser/logo.jpg" },
  { name: "Northline", logo: "/companies/laser/portfolio-1.jpg" },
  { name: "Fieldnote", logo: "/companies/laser/portfolio-2.jpg" },
  { name: "Medicio", logo: "/companies/laser/portfolio-3.jpg" },
  { name: "Harbor", logo: "/companies/laser/portfolio-4.jpg" },
  { name: "Maple", logo: "/companies/laser/gallery-1.jpg" },
];

const DEFAULT_LOGO = "/companies/laser/logo.jpg";
const DEFAULT_PORTFOLIO_IMAGES = [
  "/companies/laser/portfolio-1.jpg",
  "/companies/laser/portfolio-2.jpg",
  "/companies/laser/portfolio-3.jpg",
  "/companies/laser/portfolio-4.jpg",
];
const DEFAULT_GALLERY_IMAGES = [
  "/companies/laser/gallery-1.jpg",
  "/companies/laser/gallery-2.jpg",
  "/companies/laser/gallery-3.jpg",
  "/companies/laser/portfolio-1.jpg",
];

function foundedYear(id: string) {
  if (id === "tomsher") return 2012;
  let sum = 0;
  for (const char of id) sum += char.charCodeAt(0);
  return 2004 + (sum % 15);
}

function Stars({ value, className = "h-3.5 w-3.5" }: { value: number; className?: string }) {
  return (
    <span className="inline-flex gap-0.5" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((index) => {
        const fill = Math.max(0, Math.min(1, value - index));
        return (
          <span key={index} className={`relative inline-block ${className}`}>
            <IconStar className={`${className} text-zinc-300`} />
            <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
              <IconStar className={`${className} text-lestow`} />
            </span>
          </span>
        );
      })}
    </span>
  );
}

export function CompanyProfile({ company }: { company: Company }) {
  const year = foundedYear(company.id);
  const years = 2026 - year;
  const [tab, setTab] = useState("about");
  const [openFaq, setOpenFaq] = useState(0);
  const [enquireOpen, setEnquireOpen] = useState(false);
  const [enquireSent, setEnquireSent] = useState(false);
  const [claimed, setClaimed] = useState(false);
  const [copied, setCopied] = useState(false);
  const [serviceFilter, setServiceFilter] = useState("All Services");
  const [sort, setSort] = useState("Relevance");
  const [reviewOpen, setReviewOpen] = useState(false);
  const [reviewNote, setReviewNote] = useState("");

  const faqs = useMemo(
    () => [
      {
        q: `Does ${company.name} provide SEO-friendly websites?`,
        a: `${company.name} plans pages in ${company.location} so the content stays readable on phones and desktops. The same team that ships the interface also keeps the structure clear for search.`,
      },
      {
        q: `Why should you hire ${company.name} for website designing in ${company.location}?`,
        a: company.tagline + " " + company.description,
      },
      {
        q: `How to get started with ${company.name} for your website designing project in ${company.location}?`,
        a: `Share the product goal, the budget, and the first release date. ${company.name} replies with a scope, then moves from screens to a build you can review.`,
      },
      {
        q: `How much does a website designing company cost with ${company.name}?`,
        a: `Published starting budget is ${company.budgetLabel}, with an hourly band of ${company.hourlyLabel}. The final figure follows the number of screens and the release plan.`,
      },
      {
        q: `What are the services that ${company.name} offers?`,
        a: `${company.name} is listed for ${company.services.join(", ")}. The wider practice also covers the service tags shown on this page.`,
      },
      {
        q: `What technologies does ${company.name} employ for website development in ${company.location}?`,
        a: "Typical builds use Swift, Flutter, React Native, PHP, WordPress, Shopify, and front-end HTML and CSS, chosen to fit the product.",
      },
      {
        q: `Does ${company.name} provide ongoing support and maintenance services?`,
        a: `Yes. After launch the team stays available for fixes, content updates, and the next release, which is how repeat clients in ${company.location} keep the same studio.`,
      },
      {
        q: `Is ${company.name} the most reliable company for website related services in ${company.location}?`,
        a: `${company.name} holds a ${company.rating.toFixed(1)} rating from ${company.reviews} published review${company.reviews === 1 ? "" : "s"} on Lestow.`,
      },
      {
        q: "Do you provide SEO-friendly websites?",
        a: "Yes. Layouts are built so headings, links, and page content remain available on small screens as well as desktop.",
      },
      {
        q: company.name.split(" ")[0] ?? company.name,
        a: `${company.name} is an active listing on Lestow, based in ${company.location}, with a team size of ${company.teamLabel}.`,
      },
    ],
    [company],
  );

  const reviews = useMemo(() => {
    const base = [
      {
        quote: company.testimonial,
        meta: `best website designing company in ${company.location}`,
        service: company.services[0] ?? "iOS Development",
        date: "Mar 05, 2024",
      },
      {
        quote: `${company.name} kept the work clear from the first call through launch. ${company.tagline}`,
        meta: `iOS and web partner in ${company.location}`,
        service: company.services[1] ?? company.services[0] ?? "Web Design",
        date: "Mar 05, 2024",
      },
      {
        quote: `The team explained scope, budget, and the release plan before building. We would hire ${company.name} again for the next product.`,
        meta: `repeat client in ${company.location}`,
        service: company.services[0] ?? "iOS Development",
        date: "Mar 05, 2024",
      },
    ];
    const filtered =
      serviceFilter === "All Services" ? base : base.filter((review) => review.service === serviceFilter);
    return sort === "Newest" ? [...filtered].reverse() : filtered;
  }, [company, serviceFilter, sort]);

  function jump(id: string) {
    setTab(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  async function share() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  const highlighted = new Set(
    company.services.flatMap((service) => {
      if (service === "iOS Development") return ["iOS Developer", "App Developers"];
      if (service === "Web Design") return ["Web Designers"];
      if (service === "UI/UX") return ["Digital Marketing"];
      if (service === "E-commerce") return ["E-commerce", "Shopify"];
      if (service === "Flutter") return ["Flutter"];
      if (service === "Android") return ["Android Developer"];
      if (service === "React Native") return ["App Developers"];
      return [service];
    }),
  );

  return (
    <main className="flex-1 bg-[#f4f7fb]">
      <div className="mx-auto max-w-6xl px-4 py-6">
        <section className="rounded-lg border border-[#2855ed]/15 bg-white p-4 shadow-sm sm:p-5">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex min-w-0 gap-4">
              <Image
                src={company.logo || DEFAULT_LOGO}
                alt={company.name}
                width={64}
                height={64}
                className="h-16 w-16 shrink-0 rounded-lg border border-zinc-200 object-cover"
              />
              <div className="min-w-0">
                <h1 className="flex flex-wrap items-center gap-2 text-xl font-bold text-[#070b12]">
                  {company.name}
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-lestow text-[10px] text-white" title="Verified listing">
                    ✓
                  </span>
                </h1>
                <p className="mt-1 text-sm text-zinc-500">{company.tagline}</p>
                <p className="mt-2 flex flex-wrap items-center gap-2 text-sm">
                  <Stars value={company.rating} />
                  <span className="font-semibold text-lestow">{company.rating.toFixed(1)}</span>
                  <span className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
                    {company.reviews} review{company.reviews === 1 ? "" : "s"}
                  </span>
                </p>
                <p className="mt-1 text-xs text-zinc-500">
                  Since {year} ({years} Year{years === 1 ? "" : "s"})
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <Social label="Facebook">
                    <IconFacebook className="h-4 w-4" />
                  </Social>
                  <Social label="X">
                    <IconX className="h-4 w-4" />
                  </Social>
                  <Social label="Instagram">
                    <IconInstagram className="h-4 w-4" />
                  </Social>
                  <Social label="LinkedIn">
                    <IconLinkedin className="h-4 w-4" />
                  </Social>
                  <button
                    type="button"
                    onClick={share}
                    className="ml-1 inline-flex h-8 items-center rounded-full bg-[#eef3ff] px-3 text-xs font-semibold text-lestow transition hover:bg-lestow hover:text-white"
                  >
                    {copied ? "Link copied" : "Share"}
                  </button>
                </div>
              </div>
            </div>

            <div className="w-full shrink-0 lg:w-56">
              <ul className="space-y-1.5 text-sm text-[#1e3a8a]">
                <Meta icon={<IconPin className="h-4 w-4" />} label={company.location} />
                <Meta icon={<IconBudget className="h-4 w-4" />} label={company.budgetLabel} />
                <Meta icon={<IconRate className="h-4 w-4" />} label={company.hourlyLabel} />
                <Meta icon={<IconTeam className="h-4 w-4" />} label={company.teamLabel} />
                <Meta icon={<Globe />} label="English" />
              </ul>
              <div className="mt-3 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => setEnquireOpen(true)}
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-black text-sm font-semibold text-white hover:bg-zinc-900"
                >
                  Enquire Now
                  <span aria-hidden="true">›</span>
                </button>
                <button
                  type="button"
                  onClick={() => jump("contact")}
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-lestow text-sm font-semibold text-white hover:bg-lestow-deep"
                >
                  Visit Website
                  <IconExternal className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setClaimed(true)}
                  className="text-center text-xs font-semibold text-lestow hover:underline"
                >
                  {claimed ? "Claim request sent" : "Claim This Profile"}
                </button>
              </div>
            </div>
          </div>
        </section>

        <nav className="no-scrollbar mt-4 flex gap-1 overflow-x-auto rounded-lg border border-[#2855ed]/10 bg-white px-2" aria-label="Profile sections">
          {TABS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => jump(item.id)}
              className={`shrink-0 border-b-2 px-3 py-3 text-sm font-medium ${
                tab === item.id
                  ? "border-lestow text-lestow"
                  : "border-transparent text-zinc-500 hover:text-lestow"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="mt-4 space-y-8">
          <section id="about" className="scroll-mt-28 rounded-lg border border-[#2855ed]/20 bg-white p-4 sm:p-5">
            <h2 className="text-lg font-bold text-[#070b12]">About</h2>
            <p className="mt-3 text-sm leading-7 text-zinc-600">{company.description}</p>
          </section>

          <section id="portfolio" className="scroll-mt-28">
            <h2 className="text-lg font-bold text-[#070b12]">Portfolio</h2>
            <ul className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {((company.portfolioImages ?? []).length > 0
                ? company.portfolioImages!
                : DEFAULT_PORTFOLIO_IMAGES
              ).map((src, index) => (
                <li key={src} className="overflow-hidden rounded-md border border-[#2855ed]/10 bg-white shadow-sm">
                  <Image
                    src={src}
                    alt={`${company.name} portfolio ${index + 1}`}
                    width={640}
                    height={400}
                    className="aspect-[16/10] w-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                </li>
              ))}
            </ul>
          </section>

          <section id="services" className="scroll-mt-28">
            <h2 className="text-lg font-bold text-[#070b12]">Services</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {SERVICE_TAGS.map((tag) => (
                <li key={tag}>
                  <span
                    className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
                      highlighted.has(tag)
                        ? "bg-lestow-lime text-[#070b12]"
                        : "border border-[#2855ed]/15 bg-white text-[#1e3a8a]"
                    }`}
                  >
                    {tag}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section id="gallery" className="scroll-mt-28">
            <h2 className="text-lg font-bold text-[#070b12]">Gallery</h2>
            <ul className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {((company.galleryImages ?? []).length >= 4
                ? company.galleryImages!.slice(0, 4)
                : [
                    ...(company.galleryImages ?? []),
                    ...DEFAULT_GALLERY_IMAGES.filter(
                      (img) => !(company.galleryImages ?? []).includes(img),
                    ),
                  ].slice(0, 4)
              ).map((src, index) => (
                <li key={src} className="overflow-hidden rounded-md border border-[#2855ed]/10 bg-white shadow-sm">
                  <Image
                    src={src}
                    alt={`${company.name} gallery ${index + 1}`}
                    width={640}
                    height={400}
                    className="aspect-[16/10] w-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                </li>
              ))}
            </ul>
          </section>

          <section id="clients" className="scroll-mt-28">
            <h2 className="text-lg font-bold text-[#070b12]">Clients</h2>
            <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {CLIENTS.map((client) => (
                <li
                  key={client.name}
                  className="flex h-16 items-center gap-2.5 rounded-md border border-[#2855ed]/15 bg-white px-3 text-sm font-bold tracking-wide text-[#070b12] shadow-xs transition hover:border-lestow/40"
                >
                  <Image
                    src={client.logo}
                    alt={client.name}
                    width={36}
                    height={36}
                    className="h-9 w-9 shrink-0 rounded-md border border-zinc-200 object-cover"
                  />
                  <span className="truncate text-lestow">{client.name}</span>
                </li>
              ))}
            </ul>
          </section>

          <section id="faq" className="scroll-mt-28">
            <h2 className="text-lg font-bold text-[#070b12]">Frequently Asked Questions</h2>
            <ul className="mt-3 overflow-hidden rounded-md border border-[#2855ed]/15 bg-white">
              {faqs.map((item, index) => {
                const open = openFaq === index;
                return (
                  <li key={item.q} className="border-b border-[#2855ed]/10 last:border-b-0">
                    <button
                      type="button"
                      aria-expanded={open}
                      onClick={() => setOpenFaq(open ? -1 : index)}
                      className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-sm font-semibold text-[#070b12] hover:bg-[#f4f7ff]"
                    >
                      {item.q}
                      <IconChevron className={`h-4 w-4 shrink-0 text-lestow transition ${open ? "rotate-180" : ""}`} />
                    </button>
                    {open ? <p className="px-4 pb-4 text-sm leading-6 text-zinc-600">{item.a}</p> : null}
                  </li>
                );
              })}
            </ul>
          </section>

          <section id="contact" className="scroll-mt-28">
            <h2 className="text-lg font-bold text-[#070b12]">Contact</h2>
            <div className="relative mt-3 h-80 overflow-hidden rounded-md border border-[#2855ed]/15 bg-[#e7eefc]">
              <iframe
                title={`${company.name} location map`}
                src={`https://maps.google.com/maps?q=${encodeURIComponent(company.location)}&t=&z=13&ie=UTF8&iwloc=&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
              />
              <div className="pointer-events-auto absolute left-3 top-3 max-w-xs rounded-md bg-white/95 p-3 text-xs leading-5 text-zinc-600 shadow-md backdrop-blur-xs">
                <p className="font-bold text-[#070b12]">{company.name}</p>
                <p>
                  {company.services.join(" · ")} · {company.location}
                </p>
                <p className="mt-1">{company.location}</p>
                <a href="mailto:info@lestow.com" className="mt-1 inline-block font-semibold text-lestow hover:underline">
                  info@lestow.com
                </a>
              </div>
            </div>
          </section>

          <section id="detail" className="scroll-mt-28">
            <h2 className="text-lg font-bold text-[#070b12]">Verification</h2>
            <p className="mt-2 text-sm text-zinc-600">
              In {year}, {company.name} started taking client work in {company.location}. The listing below is maintained on Lestow.
            </p>
            <dl className="mt-3 grid overflow-hidden rounded-md border border-[#2855ed]/15 bg-white sm:grid-cols-2 lg:grid-cols-4">
              <Stat label="Overall Review Rating" value={company.rating.toFixed(1)} stars={company.rating} />
              <Stat label="Verified Client Reviews" value={String(company.reviews)} />
              <Stat label="Source" value="Lestow" />
              <Stat label="Last Updated" value="Mar 06, 2024" />
            </dl>

            <h3 className="mt-6 text-base font-bold text-[#070b12]">Business Entity Details</h3>
            <dl className="mt-3 overflow-hidden rounded-md border border-[#2855ed]/15 bg-white text-sm">
              <Row label="Status" value="Active" />
              <Row label="Source" value="Lestow" />
              <Row label="Last Updated" value="06 Mar 2024" />
            </dl>
          </section>

          <section id="reviews" className="scroll-mt-28">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-lg font-bold text-[#070b12]">{company.name} Review</h2>
              <button
                type="button"
                onClick={() => setReviewOpen((open) => !open)}
                className="inline-flex h-9 items-center rounded-md bg-lestow px-3 text-xs font-semibold text-white hover:bg-lestow-deep"
              >
                Write a Review
              </button>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
              <Stars value={company.rating} />
              <span className="font-semibold text-lestow">{company.rating.toFixed(1)}</span>
              <span className="text-zinc-500">
                {company.reviews} Review{company.reviews === 1 ? "" : "s"}
              </span>
              <label className="text-zinc-600">
                <span className="sr-only">Filter reviews by service</span>
                <select
                  value={serviceFilter}
                  onChange={(event) => setServiceFilter(event.target.value)}
                  className="h-9 rounded-md border border-[#2855ed]/20 bg-white px-2 text-sm"
                >
                  <option>All Services</option>
                  {company.services.map((service) => (
                    <option key={service}>{service}</option>
                  ))}
                </select>
              </label>
              <label className="text-zinc-600">
                Sort By{" "}
                <select
                  value={sort}
                  onChange={(event) => setSort(event.target.value)}
                  className="h-9 rounded-md border border-[#2855ed]/20 bg-white px-2 text-sm"
                >
                  <option>Relevance</option>
                  <option>Newest</option>
                </select>
              </label>
            </div>

            {reviewOpen ? (
              <form
                className="mt-4 space-y-3 rounded-md border border-[#2855ed]/15 bg-white p-4"
                onSubmit={(event) => {
                  event.preventDefault();
                  setReviewNote("Thanks. Your review is queued for this listing.");
                  setReviewOpen(false);
                }}
              >
                <input required placeholder="Your name" className="h-10 w-full rounded-md border border-zinc-200 px-3 text-sm outline-none focus:border-lestow" />
                <textarea required rows={3} placeholder="Your review" className="w-full rounded-md border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-lestow" />
                <button type="submit" className="h-10 rounded-md bg-lestow-lime px-4 text-sm font-bold text-[#070b12]">
                  Submit review
                </button>
              </form>
            ) : null}
            {reviewNote ? <p className="mt-3 text-sm font-semibold text-lestow">{reviewNote}</p> : null}

            <ul className="mt-4 space-y-4">
              {reviews.slice(0, 1).map((review) => (
                <li key={review.meta} className="overflow-hidden rounded-md border border-zinc-200 bg-white">
                  <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <p className="text-sm font-bold text-[#070b12]">Verified client</p>
                      <p className="mt-1 text-xs text-zinc-500">Posted on {review.date}</p>
                    </div>
                    <div className="w-full rounded-md border border-zinc-200 p-3 sm:max-w-md">
                      <p className="text-sm font-semibold text-[#070b12]">Rating Breakdown</p>
                      <div className="mt-2 grid grid-cols-1 gap-x-6 gap-y-1.5 text-xs text-zinc-700 min-[420px]:grid-cols-2">
                        <Breakdown label="Quality" value={company.rating} />
                        <Breakdown label="Schedule & Timing" value={company.rating} />
                        <Breakdown label="Communication" value={Math.max(1, company.rating - 0.4)} />
                        <Breakdown label="Overall Rating" value={company.rating} />
                      </div>
                    </div>
                  </div>
                  <div className="border-t border-zinc-200 px-4 py-3">
                    <p className="text-sm font-semibold text-[#070b12]">Review Summary</p>
                    <p className="mt-2 text-sm leading-6 text-zinc-600">{review.quote}</p>
                  </div>
                </li>
              ))}
              {reviews.length === 0 ? (
                <li className="rounded-md border border-dashed border-zinc-300 bg-white px-4 py-6 text-sm text-zinc-500">
                  No reviews in this service yet.
                </li>
              ) : null}
            </ul>
          </section>

          <section id="blogs" className="scroll-mt-28">
            <h2 className="text-lg font-bold text-[#070b12]">Blogs</h2>
            <ul className="mt-3 grid gap-3 sm:grid-cols-2">
              <li className="rounded-md border border-[#2855ed]/15 bg-white p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-lestow">Notes</p>
                <h3 className="mt-1 font-bold text-[#070b12]">How {company.name} ships iOS work in {company.location}</h3>
                <p className="mt-2 text-sm leading-6 text-zinc-600">{company.tagline}</p>
              </li>
              <li className="rounded-md border border-[#2855ed]/15 bg-white p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-lestow">Guide</p>
                <h3 className="mt-1 font-bold text-[#070b12]">What to send before the first sprint</h3>
                <p className="mt-2 text-sm leading-6 text-zinc-600">
                  A short brief, the budget band ({company.budgetLabel}), and the screens that have to be in the first release.
                </p>
              </li>
            </ul>
          </section>

          <section aria-labelledby="key-tags-heading">
            <h2 id="key-tags-heading" className="border-b border-zinc-200 pb-2 text-lg font-bold text-[#070b12]">
              Key Tags
            </h2>
            <ul className="mt-3 flex flex-wrap items-center gap-2">
              <li className="text-lestow" aria-hidden="true">
                <IconTag className="h-4 w-4" />
              </li>
              {SERVICE_TAGS.map((tag) => (
                <li key={tag} className="rounded-sm bg-zinc-100 px-2 py-1 text-xs text-zinc-600">
                  {company.name} {tag} in {company.location}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      {enquireOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <button type="button" aria-label="Close enquire form" className="absolute inset-0 bg-[#070b12]/50" onClick={() => setEnquireOpen(false)} />
          <div role="dialog" aria-modal="true" aria-labelledby="enquire-title" className="relative z-10 w-full max-w-md rounded-xl bg-white p-5 shadow-xl">
            <div className="flex items-start justify-between gap-3">
              <h2 id="enquire-title" className="text-lg font-bold text-[#070b12]">
                Enquire Now
              </h2>
              <button type="button" aria-label="Close" onClick={() => setEnquireOpen(false)} className="text-zinc-500 hover:text-[#070b12]">
                <IconClose className="h-5 w-5" />
              </button>
            </div>
            {enquireSent ? (
              <p className="mt-4 rounded-md bg-lestow-lime px-3 py-3 text-sm font-semibold text-[#070b12]">
                Thanks. Your enquiry is queued for {company.name}.
              </p>
            ) : (
              <form
                className="mt-4 space-y-3"
                onSubmit={(event) => {
                  event.preventDefault();
                  setEnquireSent(true);
                }}
              >
                <input required placeholder="Your name" className="h-10 w-full rounded-md border border-zinc-200 px-3 text-sm outline-none focus:border-lestow" />
                <input required type="email" placeholder="Email" className="h-10 w-full rounded-md border border-zinc-200 px-3 text-sm outline-none focus:border-lestow" />
                <input required type="tel" placeholder="Phone" className="h-10 w-full rounded-md border border-zinc-200 px-3 text-sm outline-none focus:border-lestow" />
                <textarea required rows={4} placeholder="Message" className="w-full rounded-md border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-lestow" />
                <button type="submit" className="h-10 w-full rounded-md bg-lestow-lime text-sm font-bold text-[#070b12]">
                  SUBMIT ›
                </button>
              </form>
            )}
          </div>
        </div>
      ) : null}
    </main>
  );
}

function Breakdown({ label, value }: { label: string; value: number }) {
  return (
    <p className="flex items-center justify-between gap-2">
      <span>{label}</span>
      <Stars value={value} className="h-3 w-3 text-lestow" />
    </p>
  );
}

function Social({ label, children }: { label: string; children: ReactNode }) {
  return (
    <a
      href={`https://www.${label === "X" ? "x.com" : label.toLowerCase() + ".com"}`}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-lestow text-white shadow-xs transition hover:-translate-y-0.5 hover:bg-lestow-deep hover:shadow-md"
    >
      {children}
    </a>
  );
}

function Meta({ icon, label }: { icon: ReactNode; label: string }) {
  return (
    <li className="flex items-center gap-2.5 font-semibold">
      <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#eef3ff] text-lestow">
        {icon}
      </span>
      {label}
    </li>
  );
}

function Globe() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <circle cx="12" cy="12" r="8" />
      <path d="M4 12h16M12 4c2.5 2.4 2.5 13.6 0 16M12 4c-2.5 2.4-2.5 13.6 0 16" />
    </svg>
  );
}

function Stat({ label, value, stars }: { label: string; value: string; stars?: number }) {
  return (
    <div className="border-t-4 border-lestow px-4 py-4">
      <dt className="text-xs font-semibold text-zinc-500">{label}</dt>
      <dd className="mt-2 text-2xl font-bold text-[#070b12]">{value}</dd>
      {stars != null ? (
        <div className="mt-1">
          <Stars value={stars} />
        </div>
      ) : null}
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-2 border-b border-[#2855ed]/10 px-4 py-3 last:border-b-0">
      <dt className="text-zinc-500">{label}</dt>
      <dd className="font-semibold text-[#070b12]">{value}</dd>
    </div>
  );
}
