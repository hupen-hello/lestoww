"use client";

import Image from "next/image";
import { useEffect, useState, type ReactNode } from "react";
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
      {loginOpen ? (
        <LoginDialog
          onClose={() => setLoginOpen(false)}
          onListCompany={() => {
            setLoginOpen(false);
            setListOpen(true);
          }}
        />
      ) : null}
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

  return (
    <SplitDialog
      onClose={onClose}
      titleId="list-company-title"
      eyebrow="Directory"
      headline="Get listed"
      detail="Put your studio in front of teams hiring on Lestow."
    >
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-lestow">Free listing</p>
      <h2 id="list-company-title" className="mt-2 text-3xl font-bold tracking-tight text-[#070b12]">
        List your company
      </h2>
      {sent ? (
        <p className="mt-6 rounded-2xl bg-lestow-lime px-4 py-4 text-sm font-medium text-[#070b12]">
          Thanks. Your company is queued for a Lestow directory review.
        </p>
      ) : (
        <form
          className="mt-6 space-y-4"
          onSubmit={(event) => {
            event.preventDefault();
            setSent(true);
          }}
        >
          <LineField label="Company name *" name="company" required />
          <LineField label="Work email *" name="email" type="email" required />
          <LineField label="City *" name="city" required />
          <label className="block">
            <span className="text-xs text-zinc-500">Service *</span>
            <select
              name="service"
              required
              className="mt-1 w-full border-0 border-b border-zinc-300 bg-transparent py-2 text-sm text-[#070b12] outline-none focus:border-lestow"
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
            className="mt-2 h-11 w-full rounded-full bg-lestow-lime text-sm font-bold tracking-wide text-[#070b12] hover:brightness-95"
          >
            SUBMIT LISTING
          </button>
        </form>
      )}
    </SplitDialog>
  );
}

function LoginDialog({
  onClose,
  onListCompany,
}: {
  onClose: () => void;
  onListCompany: () => void;
}) {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [notice, setNotice] = useState("");
  const login = mode === "login";

  return (
    <SplitDialog
      onClose={onClose}
      titleId="login-title"
      eyebrow="For studios"
      headline="Get listed"
      detail="Put your company in front of teams hiring on Lestow."
      actionLabel="List your company"
      onAction={onListCompany}
    >
      <h2 id="login-title" className="text-3xl font-bold tracking-tight text-[#070b12]">
        {login ? "Log In" : "Create Account"}
      </h2>
      <form
        className="mt-6 space-y-4"
        onSubmit={(event) => {
          event.preventDefault();
          setNotice(
            login
              ? "This page is a design preview, so sign-in stays on the screen."
              : "This page is a design preview, so the account stays on the screen.",
          );
        }}
      >
        {login ? null : <LineField label="Full name *" name="name" required />}
        <LineField label="Username or email *" name="email" type="email" required />
        <LineField label="Password *" name="password" type="password" required />
        {login ? (
          <label className="flex items-center gap-2 text-sm text-zinc-600">
            <input type="checkbox" name="remember" className="accent-[#2d5bf1]" />
            Remember me
          </label>
        ) : null}
        <button
          type="submit"
          className="h-11 w-full rounded-full bg-lestow text-sm font-bold tracking-wide text-white hover:bg-lestow-deep"
        >
          {login ? "LOG IN" : "SIGN UP"}
        </button>
      </form>
      <p className="mt-5 text-center text-sm text-zinc-500">
        <button
          type="button"
          className="font-semibold text-lestow hover:underline"
          onClick={() => {
            setNotice("");
            setMode(login ? "signup" : "login");
          }}
        >
          {login ? "Sign up" : "Log in"}
        </button>
        <span className="px-2 text-zinc-300">|</span>
        <button
          type="button"
          className="hover:text-lestow"
          onClick={() => setNotice("Password reset is a preview on this screen.")}
        >
          Lost your password?
        </button>
      </p>
      {notice ? (
        <p className="mt-4 rounded-xl bg-[#eef3ff] px-3 py-2 text-sm text-lestow">{notice}</p>
      ) : null}
    </SplitDialog>
  );
}

function SplitDialog({
  onClose,
  titleId,
  eyebrow,
  headline,
  detail,
  actionLabel,
  onAction,
  children,
}: {
  onClose: () => void;
  titleId: string;
  eyebrow: string;
  headline: string;
  detail: string;
  actionLabel?: string;
  onAction?: () => void;
  children: ReactNode;
}) {
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#070b12]/65 p-4 backdrop-blur-[2px]"
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="grid max-h-[92vh] w-full max-w-3xl overflow-hidden rounded-2xl bg-white text-[#070b12] shadow-2xl md:grid-cols-[0.92fr_1.08fr]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="relative min-h-36 md:min-h-[520px]">
          <Image
            src="/auth/panel.jpg"
            alt=""
            fill
            className="object-cover"
            sizes="(min-width: 768px) 360px, 100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#2855ed]/70 via-[#2d5bf1]/45 to-[#070b12]/80" />
          <div className="relative flex h-full flex-col items-center justify-center px-8 py-8 text-center text-white">
            <Logo inverted className="mb-5 h-9" />
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-lestow-lime">{eyebrow}</p>
            <p className="mt-2 text-3xl font-bold">{headline}</p>
            <p className="mt-2 max-w-xs text-sm text-white/85">{detail}</p>
            {actionLabel && onAction ? (
              <button
                type="button"
                onClick={onAction}
                className="mt-6 rounded-full border border-white px-8 py-2 text-sm font-semibold text-white transition hover:bg-white hover:text-lestow"
              >
                {actionLabel}
              </button>
            ) : null}
          </div>
        </div>
        <div className="relative overflow-y-auto px-6 py-8 sm:px-8">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-4 top-4 rounded-full p-1 text-zinc-500 hover:bg-zinc-100 hover:text-[#070b12]"
          >
            <IconClose className="h-5 w-5" />
          </button>
          {children}
        </div>
      </div>
    </div>
  );
}

function LineField({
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
    <label className="block">
      <span className="text-xs text-zinc-500">{label}</span>
      <input
        name={name}
        type={type}
        required={required}
        className="mt-1 w-full border-0 border-b border-zinc-300 bg-transparent py-2 text-sm text-[#070b12] outline-none focus:border-lestow"
      />
    </label>
  );
}
