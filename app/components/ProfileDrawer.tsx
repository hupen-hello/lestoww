"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Company } from "../data/companies";
import { IconExternal, IconPin, IconUser } from "./icons";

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

const EXPERTISE = [
  {
    title: "Web Designers",
    items: ["PHP", "Wordpress", "Flutter", "E-commerce", "Magento", "Shopify", "Woo Commerce", "HTML", "CSS"],
  },
  {
    title: "App Developers",
    items: ["iOS Developer", "Android Developer", "Gaming App", "Finance App"],
  },
  {
    title: "Digital Marketing",
    items: ["Seo Agency", "Whatsapp Marketing", "Email Marketing", "SMO Agency"],
  },
];

const PORTFOLIO = [
  { title: "iOS product", src: "/companies/laser/portfolio-1.jpg" },
  { title: "Marketing website", src: "/companies/laser/portfolio-2.jpg" },
  { title: "Customer portal", src: "/companies/laser/portfolio-3.jpg" },
  { title: "Brand system", src: "/companies/laser/portfolio-4.jpg" },
  { title: "Commerce checkout", src: "/companies/laser/gallery-1.jpg" },
  { title: "App redesign", src: "/companies/laser/gallery-3.jpg" },
];

const CLIENTS = [
  { name: "Launch Studio", src: "/companies/laser/gallery-1.jpg", tone: "blue" as const },
  { name: "CET Partners", src: "/companies/laser/gallery-2.jpg", tone: "lime" as const },
  { name: "Northline", src: "/companies/laser/portfolio-2.jpg", tone: "blue" as const },
];

function yearFounded(id: string) {
  let total = 0;
  for (const char of id) total += char.charCodeAt(0);
  return 2004 + (total % 15);
}

function initials(name: string) {
  return name
    .split(/[^A-Za-z0-9]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export function ProfileDrawer({
  company,
  onClose,
}: {
  company: Company;
  onClose: () => void;
}) {
  const [shown, setShown] = useState(false);
  const [portfolioOpen, setPortfolioOpen] = useState(false);
  const [reviewsOpen, setReviewsOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number | null>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  function close() {
    setShown(false);
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => onCloseRef.current(), 280);
  }

  useEffect(() => {
    const frame = requestAnimationFrame(() => setShown(true));
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setShown(false);
        if (closeTimer.current) window.clearTimeout(closeTimer.current);
        closeTimer.current = window.setTimeout(() => onCloseRef.current(), 280);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(frame);
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
      if (closeTimer.current) window.clearTimeout(closeTimer.current);
    };
  }, []);

  function visitFullProfile() {
    scroller.current?.querySelector("#company-overview")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const owned =
    company.portfolioImages && company.portfolioImages.length > 0
      ? company.portfolioImages.map((src, index) => ({
          src,
          title: PORTFOLIO[index % PORTFOLIO.length].title,
        }))
      : [];
  const extras = PORTFOLIO.filter((item) => !owned.some((shot) => shot.src === item.src));
  const showcase = owned.length > 0 ? [...owned, ...extras] : PORTFOLIO;
  const projects = portfolioOpen ? showcase : showcase.slice(0, 3);
  const cover = company.galleryImages?.[0] ?? "/companies/laser/gallery-3.jpg";
  const logo = company.logo || "/companies/laser/logo.jpg";
  const reviews = [
    {
      quote: company.testimonial,
      meta: `best website designing company in ${company.location}`,
    },
    {
      quote: `${company.name} kept the work clear from the first call through launch. ${company.tagline}`,
      meta: `iOS and web partner in ${company.location}`,
    },
    {
      quote: `The team explained scope, budget, and the release plan before building. We would hire ${company.name} again for the next product.`,
      meta: `repeat client in ${company.location}`,
    },
  ];
  const visibleReviews = reviewsOpen ? reviews : reviews.slice(0, 2);

  return (
    <div className="fixed inset-0 z-50">
      <button
        type="button"
        aria-label="Close profile"
        className={`absolute inset-0 z-0 bg-[#070b12]/50 transition-opacity duration-300 ${shown ? "opacity-100" : "opacity-0"}`}
        onClick={close}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="profile-title"
        className={`absolute inset-y-0 right-0 left-3 z-10 flex overflow-hidden rounded-l-2xl bg-white shadow-[-24px_0_60px_rgba(40,85,237,0.18)] transition-transform duration-300 ease-out sm:left-10 ${
          shown ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex min-h-0 min-w-0 flex-1 flex-col md:flex-row">
          <div ref={scroller} className="no-scrollbar min-h-0 flex-1 overflow-y-auto">
            <div className="sticky top-0 z-10 border-b border-zinc-200 bg-white px-4 py-3 sm:px-8">
              <button
                type="button"
                onClick={close}
                className="inline-flex h-9 items-center rounded-md bg-black px-3 text-xs font-bold tracking-wide text-white hover:bg-zinc-900"
              >
                ‹ BACK TO LISTING PAGE
              </button>
            </div>

            <div className="px-4 py-6 sm:px-8">
              <div className="relative mb-5 h-36 overflow-hidden rounded-2xl shadow-sm sm:h-44">
                <Image
                  src={cover}
                  alt=""
                  width={1400}
                  height={700}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#2855ed]/80 via-[#2d5bf1]/35 to-[#070b12]/25" />
                <p className="absolute bottom-4 left-4 text-sm font-semibold text-white">
                  Featured studio · {company.location}
                </p>
              </div>

              <div className="flex gap-4">
                <div className="relative h-[4.5rem] w-24 shrink-0 overflow-hidden rounded-xl shadow-sm ring-2 ring-white">
                  <Image src={logo} alt="" width={200} height={200} className="h-full w-full object-cover" />
                  <span className="absolute inset-x-0 bottom-0 bg-[#070b12]/55 py-0.5 text-center text-[10px] font-bold tracking-wide text-white">
                    {initials(company.name)}
                  </span>
                </div>
                <div>
                  <h2 id="profile-title" className="text-2xl font-bold tracking-tight sm:text-3xl">
                    <Link href={`/profile/${company.id}`} className="text-[#070b12] hover:text-lestow">
                      {company.name}
                    </Link>
                  </h2>
                  <p className="mt-2 inline-flex items-center gap-2 text-sm">
                    <span className="rounded-md bg-lestow-lime px-2 py-0.5 font-bold text-[#070b12]">
                      {company.rating.toFixed(company.rating % 1 === 0 ? 0 : 1)}
                    </span>
                    <span className="font-medium text-zinc-500">
                      {company.reviews} review{company.reviews === 1 ? "" : "s"}
                    </span>
                  </p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-6 text-zinc-600">{company.description}</p>

              <p className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-lestow">
                <IconPin className="h-4 w-4" />
                {company.location}
              </p>

              <dl className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <Stat label="Year Founded" value={String(yearFounded(company.id))} icon="calendar" />
                <Stat label="Employees" value={company.teamLabel} icon="team" />
                <Stat label="Minimal Budget" value={company.budgetLabel} icon="budget" />
                <Stat label="Avg. Hourly Rate" value={company.hourlyLabel} icon="rate" />
              </dl>

              <section className="mt-6" aria-labelledby="portfolio-heading">
                <div className="flex items-center justify-between gap-3">
                  <h3 id="portfolio-heading" className="text-lg font-bold text-[#070b12]">
                    {company.name} Portfolio
                  </h3>
                  <button
                    type="button"
                    onClick={() => setPortfolioOpen((open) => !open)}
                    className="shrink-0 rounded-md bg-black px-3 py-1.5 text-xs font-bold text-white hover:bg-zinc-900"
                  >
                    {portfolioOpen ? "Show Less" : "View Full Portfolio"} ›
                  </button>
                </div>
                <ul className="mt-4 grid gap-3 sm:grid-cols-3">
                  {projects.map((project) => (
                    <li
                      key={project.src + project.title}
                      className="group relative h-40 overflow-hidden rounded-xl shadow-sm"
                    >
                      <Image
                        src={project.src}
                        alt={project.title}
                        width={640}
                        height={400}
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070b12]/80 via-[#2855ed]/20 to-transparent" />
                      <p className="absolute bottom-3 left-3 right-3 text-sm font-semibold text-white">
                        {project.title}
                      </p>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="mt-8" aria-labelledby="clients-heading">
                <h3 id="clients-heading" className="text-lg font-bold text-[#070b12]">
                  Clients
                </h3>
                <ul className="mt-3 flex flex-wrap gap-3">
                  {CLIENTS.map((client) => (
                    <li
                      key={client.name}
                      className={`flex h-16 w-48 items-center gap-3 rounded-xl border px-3 text-sm font-bold shadow-sm ${
                        client.tone === "lime"
                          ? "border-[#070b12]/10 bg-lestow-lime text-[#070b12]"
                          : "border-[#2855ed]/20 bg-[#eef3ff] text-lestow"
                      }`}
                    >
                      <Image
                        src={client.src}
                        alt=""
                        width={80}
                        height={80}
                        className="h-10 w-10 shrink-0 rounded-lg object-cover"
                      />
                      <span className="truncate">{client.name}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section id="company-overview" className="mt-8 scroll-mt-16">
                <h3 className="text-lg font-bold text-[#070b12]">{company.name} Overview</h3>
                <p className="mt-3 text-sm leading-7 text-zinc-600">
                  {company.description} Their work in {company.location} covers {company.services.join(", ")}. Clients
                  hire them when a website and an iOS release need to feel like one product, with a budget starting at{" "}
                  {company.budgetLabel} and a typical rate of {company.hourlyLabel}.
                </p>
              </section>

              <section className="mt-8" aria-labelledby="services-heading">
                <h3 id="services-heading" className="text-lg font-bold text-[#070b12]">
                  {company.name} Services
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {SERVICE_TAGS.map((tag) => (
                    <li key={tag}>
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
                          tag === "iOS Developer" || tag === "App Developers"
                            ? "bg-lestow-lime text-[#070b12]"
                            : "border border-[#2855ed]/20 bg-[#f4f7ff] text-[#1e3a8a]"
                        }`}
                      >
                        {tag}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="mt-8" aria-labelledby="expertise-heading">
                <h3 id="expertise-heading" className="text-lg font-bold text-[#070b12]">
                  {company.name} Areas of Expertise
                </h3>
                <div className="mt-4 grid gap-6 sm:grid-cols-3">
                  {EXPERTISE.map((group) => (
                    <div key={group.title}>
                      <h4 className="font-bold text-[#070b12]">{group.title}</h4>
                      <ul className="mt-2 space-y-1">
                        {group.items.map((item) => (
                          <li key={item} className="text-sm text-zinc-600">
                            <span className="mr-1 text-lestow">›</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-1 text-sm text-zinc-600 sm:grid-cols-3">
                  {SERVICE_TAGS.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </section>

              <section className="mt-8 mb-8" aria-labelledby="reviews-heading">
                <div className="flex items-center justify-between gap-3">
                  <h3 id="reviews-heading" className="text-lg font-bold text-[#070b12]">
                    {company.name} Reviews
                  </h3>
                  <button
                    type="button"
                    onClick={() => setReviewsOpen((open) => !open)}
                    className="shrink-0 rounded-md bg-black px-3 py-1.5 text-xs font-bold text-white hover:bg-zinc-900"
                  >
                    {reviewsOpen ? "Show Less" : "Read All Review"} ›
                  </button>
                </div>
                <ul className="mt-4 space-y-3">
                  {visibleReviews.map((review) => (
                    <li key={review.meta} className="grid gap-3 rounded-xl border border-[#2855ed]/10 bg-[#eef3ff] p-4 sm:grid-cols-[160px_1fr]">
                      <div>
                        <p className="text-sm font-semibold text-[#070b12]">Verified client</p>
                        <p className="mt-2 text-xs font-semibold text-lestow">{review.meta}</p>
                      </div>
                      <p className="text-sm leading-6 text-zinc-600">{review.quote}</p>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </div>

          <aside className="lestow-grid no-scrollbar flex max-h-[46vh] w-full shrink-0 flex-col overflow-y-auto border-t border-white/20 px-4 py-4 text-white md:max-h-none md:h-full md:w-[340px] md:border-l md:border-t-0 md:px-5 md:py-6">
            <button
              type="button"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-lestow-lime text-sm font-bold text-[#070b12] hover:brightness-95"
            >
              VISIT WEBSITE
              <IconExternal className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={visitFullProfile}
              className="mt-3 inline-flex h-11 items-center justify-center gap-2 rounded-md bg-white text-sm font-bold text-[#070b12] hover:bg-zinc-100"
            >
              VISIT FULL PROFILE
              <IconUser className="h-4 w-4" />
            </button>

            <h3 className="mt-6 text-center text-base font-bold">Company Contact Form</h3>
            {sent ? (
              <p className="mt-4 rounded-sm bg-lestow-lime px-3 py-3 text-sm font-semibold text-[#070b12]">
                Thanks. Your message is queued for {company.name}.
              </p>
            ) : (
              <form
                className="mt-4 space-y-3"
                onSubmit={(event) => {
                  event.preventDefault();
                  setSent(true);
                }}
              >
                <Field label="Your Name*" name="name" />
                <Field label="Email*" name="email" type="email" />
                <Field label="phone Number*" name="phone" type="tel" />
                <Field label="Subject*" name="subject" />
                <label className="block text-sm">
                  <span className="sr-only">Message</span>
                  <textarea
                    name="message"
                    required
                    placeholder="Message*"
                    rows={4}
                    className="w-full resize-none rounded-sm border border-white/50 bg-white/10 px-3 py-2 text-sm text-white outline-none placeholder:text-white focus:border-white"
                  />
                </label>
                <label className="flex items-start gap-2 text-xs leading-5 text-white/90">
                  <input type="checkbox" name="insights" className="mt-1" />
                  I&apos;d like to receive occasional insights from Lestow
                </label>
                <button
                  type="submit"
                  className="inline-flex h-11 w-full items-center justify-center rounded-md bg-lestow-lime text-sm font-bold text-[#070b12] hover:brightness-95"
                >
                  SUBMIT ›
                </button>
              </form>
            )}
            <p className="mt-3 text-[11px] leading-4 text-white/75">
              This site is protected by reCAPTCHA and the Google Privacy Policy and Terms of Service apply.
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value, icon }: { label: string; value: string; icon: "calendar" | "team" | "budget" | "rate" }) {
  return (
    <div className="rounded-xl border border-[#2855ed]/10 bg-[#f4f7ff] p-3">
      <StatIcon name={icon} />
      <dt className="mt-2 text-[11px] font-semibold uppercase tracking-wide text-lestow">{label}</dt>
      <dd className="text-sm font-bold text-[#070b12]">{value}</dd>
    </div>
  );
}

function StatIcon({ name }: { name: "calendar" | "team" | "budget" | "rate" }) {
  const common = "h-5 w-5 text-lestow";
  if (name === "calendar") {
    return (
      <svg viewBox="0 0 24 24" className={common} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="4" y="5" width="16" height="15" rx="2" />
        <path d="M8 3v4M16 3v4M4 10h16" />
      </svg>
    );
  }
  if (name === "team") {
    return (
      <svg viewBox="0 0 24 24" className={common} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <circle cx="12" cy="8" r="3" />
        <path d="M6 19c1.2-2.6 3.2-4 6-4s4.8 1.4 6 4" />
      </svg>
    );
  }
  if (name === "budget") {
    return (
      <svg viewBox="0 0 24 24" className={common} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="4" y="6" width="16" height="12" rx="2" />
        <path d="M4 10h16" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className={common} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <circle cx="12" cy="12" r="8" />
      <path d="M12 8v5l3 2" />
    </svg>
  );
}

function Field({ label, name, type = "text" }: { label: string; name: string; type?: string }) {
  return (
    <label className="block">
      <span className="sr-only">{label}</span>
      <input
        name={name}
        type={type}
        required
        placeholder={label}
        className="h-10 w-full rounded-sm border border-white/50 bg-white/10 px-3 text-sm text-white outline-none placeholder:text-white focus:border-white"
      />
    </label>
  );
}
