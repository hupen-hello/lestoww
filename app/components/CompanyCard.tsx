"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import type { Company } from "../data/companies";
import {
  IconBudget,
  IconExternal,
  IconPin,
  IconRate,
  IconStar,
  IconTeam,
  IconUser,
} from "./icons";

function Stars({ value }: { value: number }) {
  return (
    <span className="inline-flex gap-0.5" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((index) => {
        const fill = Math.max(0, Math.min(1, value - index));
        return (
          <span key={index} className="relative inline-block h-3.5 w-3.5">
            <IconStar className="h-3.5 w-3.5 text-zinc-300" />
            <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
              <IconStar className="h-3.5 w-3.5 text-amber-400" />
            </span>
          </span>
        );
      })}
    </span>
  );
}

export function CompanyCard({
  company,
  onViewProfile,
}: {
  company: Company;
  index?: number;
  onViewProfile: () => void;
}) {
  const [quoteOpen, setQuoteOpen] = useState(false);

  return (
    <article
      className={`overflow-hidden rounded-lg border border-zinc-200 bg-white shadow-sm ${
        company.sponsored ? "border-l-4 border-l-lestow-lime" : ""
      }`}
    >
      <div className="p-4 sm:p-5">
        <div className="flex gap-3 sm:gap-4">
          <Image
            src={company.logo || "/companies/laser/logo.jpg"}
            alt={company.name}
            width={56}
            height={56}
            className="h-14 w-14 shrink-0 rounded-md border border-zinc-200 object-cover"
          />
          <div className="flex min-w-0 flex-1 flex-col gap-4 lg:flex-row lg:justify-between">
            <div className="min-w-0">
              {company.sponsored ? (
                <span className="mb-1 inline-flex rounded bg-lestow-lime px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#070b12]">
                  Sponsored
                </span>
              ) : null}
              <h2 className="text-lg font-bold">
                <Link href={`/profile/${company.id}`} className="text-lestow hover:underline">
                  {company.name}
                </Link>
              </h2>
              <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
                <Stars value={company.rating} />
                <span className="font-semibold text-lestow">{company.rating.toFixed(1)}</span>
                <span className="text-zinc-500">
                  ({company.reviews} review{company.reviews === 1 ? "" : "s"})
                </span>
              </div>
              <p className="mt-1 text-sm text-zinc-500">{company.tagline}</p>
            </div>
            <div className="lg:w-52 lg:shrink-0 lg:text-right">
              <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs lg:justify-end">
                <Stat icon={<IconBudget className="h-3.5 w-3.5" />} label={company.budgetLabel} />
                <Stat icon={<IconRate className="h-3.5 w-3.5" />} label={company.hourlyLabel} />
                <Stat icon={<IconTeam className="h-3.5 w-3.5" />} label={company.teamLabel} />
                <Stat icon={<IconPin className="h-3.5 w-3.5" />} label={company.location} />
              </div>
              <div className="mt-3 flex flex-col gap-2 sm:max-w-[180px] lg:ml-auto">
                <button
                  type="button"
                  onClick={onViewProfile}
                  className="inline-flex h-9 items-center justify-center gap-1.5 rounded-md bg-black px-3 text-xs font-semibold text-white hover:bg-zinc-800"
                >
                  Visit Website
                  <IconExternal className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={onViewProfile}
                  className="inline-flex h-9 items-center justify-center gap-1.5 rounded-md bg-lestow px-3 text-xs font-semibold text-white hover:bg-lestow-deep"
                >
                  View Profile
                  <IconUser className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-4 text-sm leading-6 text-zinc-600">{company.description}</p>
      </div>

      <div className="border-t border-zinc-100 bg-zinc-50 px-4 py-2.5 text-sm text-zinc-600 sm:px-5">
        <p className={quoteOpen ? "" : "line-clamp-1"}>
          <span className="font-semibold text-zinc-800">Testimonial: </span>
          {company.testimonial}
        </p>
        <button
          type="button"
          onClick={() => setQuoteOpen((open) => !open)}
          className="mt-0.5 font-semibold text-lestow hover:underline"
        >
          {quoteOpen ? "show less" : "read more"}
        </button>
      </div>
    </article>
  );
}

function Stat({ icon, label }: { icon: ReactNode; label: string }) {
  return (
    <span className="inline-flex items-center gap-1 text-lestow">
      {icon}
      <span className="font-semibold">{label}</span>
    </span>
  );
}
