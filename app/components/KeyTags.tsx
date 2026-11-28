"use client";

import { useDirectory } from "./directory-context";

const TAGS = [
  { label: "iOS Developer", service: "iOS Development" },
  { label: "Swift", query: "Swift" },
  { label: "iPhone App", query: "iPhone" },
  { label: "React Native", service: "React Native" },
  { label: "Flutter", service: "Flutter" },
  { label: "UI/UX", service: "UI/UX" },
  { label: "E-commerce", service: "E-commerce" },
  { label: "Noida", location: "Noida" },
  { label: "Dubai", location: "Dubai" },
  { label: "Doha", location: "Doha" },
  { label: "Jaipur", location: "Jaipur" },
  { label: "Ghaziabad", location: "Ghaziabad" },
];

export function KeyTags() {
  const { setService, setLocation, setQuery, focusListings } = useDirectory();

  return (
    <section className="mt-8" aria-labelledby="key-tags-heading">
      <h2 id="key-tags-heading" className="text-base font-bold text-[#070b12]">
        Key Tags
      </h2>
      <ul className="mt-3 flex flex-wrap gap-2">
        {TAGS.map((tag) => (
          <li key={tag.label}>
            <button
              type="button"
              onClick={() => {
                if ("service" in tag && tag.service) setService(tag.service);
                if ("location" in tag && tag.location) setLocation(tag.location);
                if ("query" in tag && tag.query) setQuery(tag.query);
                focusListings();
              }}
              className="rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-sm text-zinc-700 transition hover:border-lestow hover:bg-[#eef3ff] hover:text-lestow"
            >
              {tag.label}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
