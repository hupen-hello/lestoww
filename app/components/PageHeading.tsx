"use client";

import type { ReactNode } from "react";
import { IconChart, IconTag } from "./icons";
import { useDirectory } from "./directory-context";

export function PageHeading({
  from,
  to,
  total,
}: {
  from: number;
  to: number;
  total: number;
}) {
  const { sort, setSort } = useDirectory();

  return (
    <div className="mb-4">
      <div className="flex flex-col gap-3 border-b border-lestow/15 pb-4 sm:flex-row sm:items-start sm:justify-between">
        <nav aria-label="Breadcrumb" className="text-sm text-zinc-500">
          <ol className="flex items-center gap-1.5">
            <li>
              <a href="#top" className="hover:text-lestow">
                Home
              </a>
            </li>
            <li aria-hidden="true">›</li>
            <li className="font-medium text-[#070b12]">iOS Developer</li>
          </ol>
        </nav>
        <div className="sm:text-right">
          <span className="inline-flex rounded-md bg-lestow-lime px-2.5 py-1 text-sm font-bold text-[#070b12]">
            2026 Rating
          </span>
          <p className="mt-1 text-[11px] font-semibold uppercase tracking-wide text-lestow">
            Last updated November 26, 2026
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#070b12] sm:text-[1.7rem]">
            Top 14906 iOS Developer Companies for the Year November 2026
          </h1>
          <p className="mt-1 text-sm text-zinc-500" aria-live="polite">
            Showing {from}–{to} of {total} featured companies
          </p>
        </div>
        <div className="flex gap-4">
          <SortButton
            label="Leaders Matrix"
            active={sort === "leaders"}
            icon={<IconChart className="h-4 w-4" />}
            onClick={() => setSort(sort === "leaders" ? "default" : "leaders")}
          />
          <SortButton
            label="Pricing"
            active={sort === "pricing"}
            icon={<IconTag className="h-4 w-4" />}
            onClick={() => setSort(sort === "pricing" ? "default" : "pricing")}
          />
        </div>
      </div>
    </div>
  );
}

function SortButton({
  label,
  active,
  icon,
  onClick,
}: {
  label: string;
  active: boolean;
  icon: ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 border-b-2 pb-1 text-sm font-semibold ${
        active ? "border-lestow text-lestow" : "border-transparent text-zinc-500 hover:text-lestow"
      }`}
    >
      {icon}
      {label}
    </button>
  );
}
