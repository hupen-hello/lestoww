"use client";

import { useMemo, useState } from "react";
import {
  BUDGET_OPTIONS,
  HOURLY_OPTIONS,
  PAGE_SIZE,
  REVIEW_OPTIONS,
  companies,
} from "../data/companies";
import { CompanyCard } from "./CompanyCard";
import { Filters } from "./Filters";
import { Header } from "./Header";
import { KeyTags } from "./KeyTags";
import { PageHeading } from "./PageHeading";
import { Pagination } from "./Pagination";
import { ProfileDrawer } from "./ProfileDrawer";
import { useDirectory } from "./directory-context";

export function IosDirectory() {
  const { query, location, service, budget, hourly, review, sort, page } = useDirectory();
  const [profileId, setProfileId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const budgetRange = BUDGET_OPTIONS.find((option) => option.label === budget);
    const hourlyRange = HOURLY_OPTIONS.find((option) => option.label === hourly);
    const reviewFloor = REVIEW_OPTIONS.find((option) => option.label === review)?.min;

    const matched = companies.filter((company) => {
      if (location && company.location !== location) return false;
      if (service && !company.services.includes(service)) return false;
      if (budgetRange) {
        if (company.budgetMin == null) return false;
        if (company.budgetMin < budgetRange.min || company.budgetMin > budgetRange.max) return false;
      }
      if (hourlyRange) {
        if (company.hourlyMin == null) return false;
        if (company.hourlyMin < hourlyRange.min || company.hourlyMin > hourlyRange.max) return false;
      }
      if (reviewFloor != null && company.rating < reviewFloor) return false;
      if (needle) {
        const blob = [
          company.name,
          company.tagline,
          company.description,
          company.testimonial,
          company.location,
          ...company.services,
        ]
          .join(" ")
          .toLowerCase();
        if (!blob.includes(needle)) return false;
      }
      return true;
    });

    const sorted = [...matched];
    if (sort === "leaders") {
      sorted.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
    } else if (sort === "pricing") {
      sorted.sort((a, b) => {
        if (a.hourlyMin == null && b.hourlyMin == null) return 0;
        if (a.hourlyMin == null) return 1;
        if (b.hourlyMin == null) return -1;
        return a.hourlyMin - b.hourlyMin;
      });
    }
    return sorted;
  }, [query, location, service, budget, hourly, review, sort]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, pageCount);
  const start = (safePage - 1) * PAGE_SIZE;
  const visible = filtered.slice(start, start + PAGE_SIZE);
  const profile = companies.find((company) => company.id === profileId) ?? null;

  return (
    <div id="top" className="flex-1 bg-white">
      <Header />
      <main className="mx-auto max-w-6xl px-4 py-6">
        <PageHeading
          from={filtered.length === 0 ? 0 : start + 1}
          to={start + visible.length}
          total={filtered.length}
        />
        <Filters />
        <section id="listings" className="mt-4 scroll-mt-36 space-y-3" aria-label="Company listings">
          {visible.length === 0 ? (
            <div className="rounded-lg border border-dashed border-zinc-300 px-4 py-12 text-center">
              <p className="text-base font-semibold text-[#070b12]">No companies match these filters.</p>
              <p className="mt-1 text-sm text-zinc-500">Clear a filter or try another city, service, or keyword.</p>
            </div>
          ) : (
            visible.map((company, index) => (
              <CompanyCard
                key={company.id}
                company={company}
                index={start + index}
                onViewProfile={() => setProfileId(company.id)}
              />
            ))
          )}
        </section>
        <div className="mt-6">
          <Pagination pageCount={filtered.length === 0 ? 1 : pageCount} />
        </div>
        <KeyTags />
      </main>
      {profile ? <ProfileDrawer company={profile} onClose={() => setProfileId(null)} /> : null}
    </div>
  );
}
