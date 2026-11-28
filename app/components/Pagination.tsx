"use client";

import type { ReactNode } from "react";
import { useDirectory } from "./directory-context";

function pagesFor(current: number, total: number) {
  if (total <= 7) {
    return Array.from({ length: total }, (_, index) => index + 1);
  }
  const wanted = new Set([1, total, current - 1, current, current + 1]);
  return [...wanted].filter((page) => page >= 1 && page <= total).sort((a, b) => a - b);
}

export function Pagination({ pageCount }: { pageCount: number }) {
  const { page, setPage, focusListings } = useDirectory();
  if (pageCount <= 1) return null;

  const pages = pagesFor(page, pageCount);

  function go(next: number) {
    setPage(next);
    focusListings();
  }

  return (
    <nav className="flex flex-wrap items-center justify-center gap-1.5" aria-label="Pagination">
      <PageButton label="Previous page" disabled={page === 1} onClick={() => go(page - 1)}>
        ‹
      </PageButton>
      {pages.map((item, index) => {
        const previous = pages[index - 1];
        const gap = previous && item - previous > 1;
        return (
          <span key={item} className="contents">
            {gap ? <span className="px-1 text-zinc-400">…</span> : null}
            <PageButton label={`Page ${item}`} current={item === page} onClick={() => go(item)}>
              {item}
            </PageButton>
          </span>
        );
      })}
      <PageButton label="Next page" disabled={page === pageCount} onClick={() => go(page + 1)}>
        ›
      </PageButton>
    </nav>
  );
}

function PageButton({
  children,
  onClick,
  disabled,
  current,
  label,
}: {
  children: ReactNode;
  onClick: () => void;
  disabled?: boolean;
  current?: boolean;
  label: string;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-current={current ? "page" : undefined}
      disabled={disabled}
      onClick={onClick}
      className={`inline-flex h-9 min-w-9 items-center justify-center rounded-md border px-2 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-40 ${
        current
          ? "border-lestow bg-lestow text-white"
          : "border-zinc-200 bg-white text-zinc-700 hover:border-lestow-lime hover:bg-lestow-lime hover:text-[#070b12]"
      }`}
    >
      {children}
    </button>
  );
}
