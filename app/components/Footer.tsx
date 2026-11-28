"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { Logo } from "./Logo";
import { IconFacebook, IconInstagram, IconLinkedin, IconX } from "./icons";
import { useDirectory } from "./directory-context";

const SERVICES: { label: string; service: string }[] = [
  { label: "Web Designers", service: "Web Design" },
  { label: "App Developers", service: "iOS Development" },
  { label: "Digital Marketing", service: "UI/UX" },
  { label: "Pr Agency", service: "UI/UX" },
  { label: "Staffing", service: "iOS Development" },
  { label: "Tourism", service: "Web Design" },
  { label: "Services", service: "E-commerce" },
  { label: "Traders", service: "E-commerce" },
];

export function Footer() {
  const { setService, focusListings, goHome } = useDirectory();

  return (
    <footer className="mt-10 border-t-4 border-lestow-lime bg-[#070b12] text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo inverted className="h-14" />
          <a href="mailto:info@lestow.com" className="mt-4 inline-block text-sm text-zinc-300 hover:text-lestow-lime">
            info@lestow.com
          </a>
        </div>
        <FooterColumn title="Information">
          <li>
            <button type="button" onClick={goHome} className="text-sm text-zinc-300 hover:text-lestow-lime">
              <Caret /> Careers
            </button>
          </li>
          <li>
            <a href="mailto:info@lestow.com" className="text-sm text-zinc-300 hover:text-lestow-lime">
              <Caret /> Contact Us
            </a>
          </li>
        </FooterColumn>
        <FooterColumn title="Quick Links">
          <li>
            <Link href="/blogs" className="text-sm text-zinc-300 hover:text-lestow-lime">
              <Caret /> Blogs
            </Link>
          </li>
          <li>
            <button type="button" onClick={goHome} className="text-sm text-zinc-300 hover:text-lestow-lime">
              <Caret /> FAQs
            </button>
          </li>
        </FooterColumn>
        <FooterColumn title="Service Providers">
          {SERVICES.map((item) => (
            <li key={item.label}>
              <button
                type="button"
                onClick={() => {
                  setService(item.service);
                  focusListings();
                }}
                className="text-left text-sm text-zinc-300 hover:text-lestow-lime"
              >
                <Caret /> {item.label}
              </button>
            </li>
          ))}
        </FooterColumn>
      </div>
      <div className="bg-[#2855ed]">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-4 py-3 text-sm sm:flex-row sm:justify-between">
          <p>© 2026 Copyright. All Rights Reserved.</p>
          <div className="flex items-center gap-3">
            <Social label="Facebook" href="https://www.facebook.com">
              <IconFacebook className="h-4 w-4" />
            </Social>
            <Social label="X" href="https://x.com">
              <IconX className="h-4 w-4" />
            </Social>
            <Social label="Instagram" href="https://www.instagram.com">
              <IconInstagram className="h-4 w-4" />
            </Social>
            <Social label="LinkedIn" href="https://www.linkedin.com">
              <IconLinkedin className="h-4 w-4" />
            </Social>
          </div>
          <p className="flex gap-3">
            <a href="#top" className="hover:underline">
              Terms of Use
            </a>
            <span aria-hidden="true">|</span>
            <a href="#top" className="hover:underline">
              Privacy Policy
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="text-sm font-semibold">{title}</h2>
      <ul className="mt-3 space-y-2">{children}</ul>
    </div>
  );
}

function Caret() {
  return <span className="mr-1 text-lestow-lime">›</span>;
}

function Social({
  label,
  href,
  children,
}: {
  label: string;
  href: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      target="_blank"
      rel="noreferrer"
      className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 hover:bg-lestow-lime hover:text-[#070b12]"
    >
      {children}
    </a>
  );
}
