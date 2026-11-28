"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { BLOGS_PER_PAGE, type BlogPost } from "../data/blogs";

function pagesFor(current: number, total: number) {
  if (total <= 7) {
    return Array.from({ length: total }, (_, index) => index + 1);
  }
  const wanted = new Set([1, total, current - 1, current, current + 1]);
  return [...wanted].filter((page) => page >= 1 && page <= total).sort((a, b) => a - b);
}

export function BlogGrid({
  posts,
  pageSize = BLOGS_PER_PAGE,
}: {
  posts: BlogPost[];
  pageSize?: number;
}) {
  const [page, setPage] = useState(1);

  const safePageSize = Math.max(1, pageSize);
  const pageCount = Math.max(1, Math.ceil(posts.length / safePageSize));
  const currentPage = Math.min(page, pageCount);
  const visiblePosts = posts.slice(
    (currentPage - 1) * safePageSize,
    currentPage * safePageSize,
  );

  function goToPage(next: number) {
    const clamped = Math.max(1, Math.min(next, pageCount));
    setPage(clamped);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (posts.length === 0) {
    return (
      <div className="rounded-xl border border-zinc-200 bg-white p-10 text-center">
        <p className="text-base font-semibold text-[#070b12]">No blog posts yet</p>
        <p className="mt-1 text-sm text-zinc-500">New articles will appear here once published.</p>
      </div>
    );
  }

  return (
    <div>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visiblePosts.map((post) => (
          <li key={post.id} className="flex">
            <article className="group flex w-full flex-col overflow-hidden rounded-xl border border-zinc-200/90 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-lestow/30 hover:shadow-md">
              <Link
                href={`/blogs/${post.id}`}
                className="relative block aspect-[16/10] w-full overflow-hidden bg-zinc-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-lestow"
                aria-label={`Read ${post.title}`}
              >
                <Image
                  src={post.image}
                  alt={post.title}
                  width={640}
                  height={400}
                  unoptimized={post.image.endsWith(".svg")}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 inline-flex rounded-md bg-[#070b12]/80 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-white backdrop-blur-sm">
                  {post.category}
                </span>
              </Link>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center gap-2 text-xs text-zinc-500">
                  <time>{post.date}</time>
                  <span aria-hidden="true">•</span>
                  <span>{post.readTime}</span>
                </div>

                <h2 className="mt-2.5 text-lg font-bold leading-snug text-[#070b12] transition-colors group-hover:text-lestow">
                  <Link href={`/blogs/${post.id}`} className="focus:outline-none">
                    {post.title}
                  </Link>
                </h2>

                <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-zinc-600">
                  {post.excerpt}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-zinc-100 pt-4">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-lestow-lime text-xs font-bold text-[#070b12]">
                      {post.author[0]}
                    </span>
                    <span className="text-xs font-semibold text-[#070b12]">{post.author}</span>
                  </div>
                  <Link
                    href={`/blogs/${post.id}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-lestow transition hover:text-lestow-deep"
                  >
                    Read article
                    <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
                      →
                    </span>
                  </Link>
                </div>
              </div>
            </article>
          </li>
        ))}
      </ul>

      {pageCount > 1 ? (
        <BlogPagination
          page={currentPage}
          pageCount={pageCount}
          onPageChange={goToPage}
        />
      ) : null}
    </div>
  );
}

function BlogPagination({
  page,
  pageCount,
  onPageChange,
}: {
  page: number;
  pageCount: number;
  onPageChange: (next: number) => void;
}) {
  const pages = pagesFor(page, pageCount);

  return (
    <nav
      className="mt-10 flex flex-wrap items-center justify-center gap-1.5"
      aria-label="Blog pagination"
    >
      <PageButton
        label="Previous page"
        disabled={page === 1}
        onClick={() => onPageChange(page - 1)}
      >
        ‹
      </PageButton>
      {pages.map((item, index) => {
        const previous = pages[index - 1];
        const gap = previous && item - previous > 1;
        return (
          <span key={item} className="contents">
            {gap ? <span className="px-1 text-zinc-400">…</span> : null}
            <PageButton
              label={`Page ${item}`}
              current={item === page}
              onClick={() => onPageChange(item)}
            >
              {item}
            </PageButton>
          </span>
        );
      })}
      <PageButton
        label="Next page"
        disabled={page === pageCount}
        onClick={() => onPageChange(page + 1)}
      >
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
