"use client";

import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import {
  IconChevron,
  IconClose,
  IconMenu,
  IconSearch,
} from "./icons";
import { useDirectory } from "./directory-context";

const NAV = [
  { label: "Home", items: [] as string[] },
  { label: "Developer", items: ["iOS Development", "Android", "Web Design", "Flutter"] },
  { label: "App Developers", items: ["iOS Development", "React Native", "Android", "Flutter"] },
  { label: "Digital Marketing", items: ["UI/UX", "E-commerce"] },
  { label: "Pr Agency", items: ["UI/UX", "Web Design"] },
  { label: "Staffing", items: ["iOS Development", "Android", "React Native"] },
  { label: "Tourism", items: ["Web Design", "UI/UX"] },
  { label: "Services", items: ["iOS Development", "Web Design", "E-commerce"] },
  { label: "Traders", items: ["E-commerce", "Web Design"] },
  { label: "Design", items: ["UI/UX", "Web Design"] },
];

export function Header() {
  const { query, setQuery, setService, goHome, focusListings } = useDirectory();
  const [menuOpen, setMenuOpen] = useState(false);
  const [listOpen, setListOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);

  function pickService(service: string) {
    setService(service);
    setMenuOpen(false);
    focusListings();
  }

  return (
    <header className="sticky top-0 z-40">
      <div className="lestow-grid text-white">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
          <a
            href="#top"
            className="shrink-0"
            aria-label="Lestow home"
            onClick={(event) => {
              event.preventDefault();
              setMenuOpen(false);
              goHome();
            }}
          >
            <Logo inverted priority />
          </a>

          <form
            className="mx-auto hidden w-full max-w-md md:block"
            onSubmit={(event) => {
              event.preventDefault();
              focusListings();
            }}
          >
            <SearchField value={query} onChange={setQuery} />
          </form>

          <div className="ml-auto flex items-center gap-2">
            <button
              type="button"
              onClick={() => setListOpen(true)}
              className="rounded-md bg-black px-3 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-zinc-900 sm:text-sm"
            >
              <span className="sm:hidden">List</span>
              <span className="hidden sm:inline">List Your Company</span>
            </button>
            <button
              type="button"
              onClick={() => setLoginOpen(true)}
              className="rounded-md border border-white/50 px-3 py-2 text-xs font-semibold text-white transition hover:bg-white/10 sm:text-sm"
            >
              Login
            </button>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/30 lg:hidden"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <IconClose className="h-5 w-5" /> : <IconMenu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        <form
          className="mx-auto max-w-6xl px-4 pb-3 md:hidden"
          onSubmit={(event) => {
            event.preventDefault();
            focusListings();
          }}
        >
          <SearchField value={query} onChange={setQuery} />
        </form>
      </div>

      <nav className="hidden bg-[#1e46d6] text-white lg:block" aria-label="Primary">
        <ul className="mx-auto flex max-w-6xl items-center gap-0.5 px-2">
          {NAV.map((item) =>
            item.items.length === 0 ? (
              <li key={item.label}>
                <button
                  type="button"
                  onClick={goHome}
                  className="px-3 py-3 text-sm font-medium text-white/90 hover:text-lestow-lime"
                >
                  {item.label}
                </button>
              </li>
            ) : (
              <li key={item.label} className="group relative">
                <button
                  type="button"
                  className={`inline-flex items-center gap-1 px-2.5 py-3 text-sm font-medium hover:text-lestow-lime ${
                    item.label === "App Developers" ? "text-lestow-lime" : "text-white/90"
                  }`}
                >
                  {item.label}
                  <IconChevron className="h-3.5 w-3.5" />
                </button>
                <div className="invisible absolute left-0 top-full z-30 min-w-52 rounded-b-lg bg-white py-1 text-[#070b12] opacity-0 shadow-xl transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  {item.items.map((service) => (
                    <button
                      key={service}
                      type="button"
                      onClick={() => pickService(service)}
                      className="block w-full px-4 py-2 text-left text-sm hover:bg-[#eef3ff] hover:text-lestow"
                    >
                      {service}
                    </button>
                  ))}
                </div>
              </li>
            ),
          )}
        </ul>
      </nav>

      {menuOpen ? (
        <div className="max-h-[70vh] overflow-y-auto border-t border-white/15 bg-[#1e46d6] text-white lg:hidden">
          {NAV.map((item) =>
            item.items.length === 0 ? (
              <button
                key={item.label}
                type="button"
                className="block w-full border-b border-white/10 px-4 py-3 text-left text-sm font-medium"
                onClick={() => {
                  setMenuOpen(false);
                  goHome();
                }}
              >
                {item.label}
              </button>
            ) : (
              <details key={item.label} className="border-b border-white/10">
                <summary className="cursor-pointer px-4 py-3 text-sm font-medium">{item.label}</summary>
                <div className="pb-2">
                  {item.items.map((service) => (
                    <button
                      key={service}
                      type="button"
                      onClick={() => pickService(service)}
                      className="block w-full px-6 py-2 text-left text-sm text-white/85"
                    >
                      {service}
                    </button>
                  ))}
                </div>
              </details>
            ),
          )}
        </div>
      ) : null}

      {listOpen ? (
        <ListCompanyDialog onClose={() => setListOpen(false)} />
      ) : null}
      {loginOpen ? <LoginDialog onClose={() => setLoginOpen(false)} /> : null}
    </header>
  );
}

function SearchField({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="relative block">
      <span className="sr-only">Search companies</span>
      <IconSearch className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="What are you looking for?"
        className="h-10 w-full rounded-md border border-white/30 bg-white pl-9 pr-3 text-sm text-[#070b12] outline-none ring-lestow-lime placeholder:text-zinc-400 focus:ring-2"
      />
    </label>
  );
}

function ListCompanyDialog({ onClose }: { onClose: () => void }) {
  const [sent, setSent] = useState(false);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#070b12]/60 p-4" role="presentation">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="list-company-title"
        className="w-full max-w-md rounded-xl bg-white p-5 text-[#070b12] shadow-2xl"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-lestow">Directory</p>
            <h2 id="list-company-title" className="text-xl font-bold">
              List your company
            </h2>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="rounded-md p-1 hover:bg-zinc-100">
            <IconClose className="h-5 w-5" />
          </button>
        </div>

        {sent ? (
          <p className="mt-4 rounded-md bg-lestow-lime px-3 py-3 text-sm font-medium text-[#070b12]">
            Thanks. Your company is queued for a Lestow directory review.
          </p>
        ) : (
          <form
            className="mt-4 space-y-3"
            onSubmit={(event) => {
              event.preventDefault();
              setSent(true);
            }}
          >
            <Field label="Company name" name="company" required />
            <Field label="Work email" name="email" type="email" required />
            <Field label="City" name="city" required />
            <label className="block text-sm font-medium">
              Service
              <select
                name="service"
                required
                className="mt-1 h-10 w-full rounded-md border border-zinc-200 px-3 text-sm outline-none focus:border-lestow"
                defaultValue="iOS Development"
              >
                <option>iOS Development</option>
                <option>UI/UX</option>
                <option>React Native</option>
                <option>Web Design</option>
                <option>E-commerce</option>
              </select>
            </label>
            <button
              type="submit"
              className="h-10 w-full rounded-md bg-black text-sm font-semibold text-white hover:bg-zinc-800"
            >
              Submit listing
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

function LoginDialog({ onClose }: { onClose: () => void }) {
  const [notice, setNotice] = useState("");

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#070b12]/60 p-4" role="presentation">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="login-title"
        className="w-full max-w-md rounded-xl bg-white p-5 text-[#070b12] shadow-2xl"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-lestow">Account</p>
            <h2 id="login-title" className="text-xl font-bold">
              Login
            </h2>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="rounded-md p-1 hover:bg-zinc-100">
            <IconClose className="h-5 w-5" />
          </button>
        </div>
        <form
          className="mt-4 space-y-3"
          onSubmit={(event) => {
            event.preventDefault();
            setNotice("This page is a design preview, so sign-in stays on the screen.");
          }}
        >
          <Field label="Email" name="email" type="email" required />
          <Field label="Password" name="password" type="password" required />
          <button
            type="submit"
            className="h-10 w-full rounded-md bg-lestow text-sm font-semibold text-white hover:bg-lestow-deep"
          >
            Continue
          </button>
        </form>
        {notice ? (
          <p className="mt-3 rounded-md bg-[#eef3ff] px-3 py-2 text-sm text-lestow">{notice}</p>
        ) : null}
      </div>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block text-sm font-medium">
      {label}
      <input
        name={name}
        type={type}
        required={required}
        className="mt-1 h-10 w-full rounded-md border border-zinc-200 px-3 text-sm outline-none focus:border-lestow"
      />
    </label>
  );
}
