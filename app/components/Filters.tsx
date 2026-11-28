"use client";

import {
  BUDGET_OPTIONS,
  HOURLY_OPTIONS,
  REVIEW_OPTIONS,
  SERVICE_OPTIONS,
  companies,
} from "../data/companies";
import { useDirectory } from "./directory-context";

const selectClass =
  "h-10 w-full rounded-md border border-zinc-200 bg-white px-3 text-sm text-zinc-700 outline-none focus:border-lestow focus:ring-2 focus:ring-lestow/20";

export function Filters() {
  const {
    location,
    service,
    budget,
    hourly,
    review,
    setLocation,
    setService,
    setBudget,
    setHourly,
    setReview,
    clearFilters,
  } = useDirectory();

  const locations = [...new Set(companies.map((company) => company.location))].sort();
  const active = [location, service, budget, hourly, review].filter(Boolean).length;

  return (
    <div className="rounded-lg border border-zinc-200 bg-white p-3 shadow-sm">
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-6">
        <select
          aria-label="Location"
          className={selectClass}
          value={location}
          onChange={(event) => setLocation(event.target.value)}
        >
          <option value="">Location</option>
          {locations.map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>
        <select
          aria-label="Services"
          className={selectClass}
          value={service}
          onChange={(event) => setService(event.target.value)}
        >
          <option value="">Services</option>
          {SERVICE_OPTIONS.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
        <select
          aria-label="Client budget"
          className={selectClass}
          value={budget}
          onChange={(event) => setBudget(event.target.value)}
        >
          <option value="">Client Budget</option>
          {BUDGET_OPTIONS.map((item) => (
            <option key={item.label} value={item.label}>
              {item.label}
            </option>
          ))}
        </select>
        <select
          aria-label="Hourly rate"
          className={selectClass}
          value={hourly}
          onChange={(event) => setHourly(event.target.value)}
        >
          <option value="">Hourly Rate</option>
          {HOURLY_OPTIONS.map((item) => (
            <option key={item.label} value={item.label}>
              {item.label}
            </option>
          ))}
        </select>
        <select
          aria-label="Reviews"
          className={selectClass}
          value={review}
          onChange={(event) => setReview(event.target.value)}
        >
          <option value="">Reviews</option>
          {REVIEW_OPTIONS.map((item) => (
            <option key={item.label} value={item.label}>
              {item.label}
            </option>
          ))}
        </select>
        <button
          type="button"
          onClick={clearFilters}
          className="h-10 rounded-md border border-zinc-200 text-sm font-semibold text-lestow hover:border-lestow hover:bg-[#eef3ff]"
        >
          Clear{active ? ` (${active})` : ""}
        </button>
      </div>
    </div>
  );
}
