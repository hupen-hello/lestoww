"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import type { BlogPost } from "../data/blogs";
import {
  IconFacebook,
  IconLinkedin,
  IconSearch,
  IconTag,
  IconX,
} from "./icons";

export function BlogDetail({
  post,
  allPosts,
}: {
  post: BlogPost;
  allPosts: BlogPost[];
}) {
  const [sidebarQuery, setSidebarQuery] = useState("");

  const q = sidebarQuery.trim().toLowerCase();
  const popularPosts = allPosts.filter((item) =>
    q
      ? item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      : true,
  );

  const categories = Array.from(
    allPosts.reduce((map, item) => {
      map.set(item.category, (map.get(item.category) ?? 0) + 1);
      return map;
    }, new Map<string, number>()),
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:py-10">
      <nav aria-label="Breadcrumb" className="mb-6 text-xs text-zinc-500 sm:text-sm">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <Link href="/" className="transition hover:text-lestow">
              Home
            </Link>
          </li>
          <li aria-hidden="true">›</li>
          <li>
            <Link href="/blogs" className="transition hover:text-lestow">
              Blogs
            </Link>
          </li>
          <li aria-hidden="true">›</li>
          <li className="line-clamp-1 font-medium text-[#070b12]">{post.title}</li>
        </ol>
      </nav>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
        {/* Main Article Content */}
        <article className="rounded-xl border border-zinc-200/90 bg-white p-5 shadow-sm sm:p-8">
          <div className="overflow-hidden rounded-lg bg-zinc-100">
            <Image
              src={post.image}
              alt={post.title}
              width={960}
              height={540}
              priority
              unoptimized={post.image.endsWith(".svg")}
              className="aspect-[16/9] w-full object-cover"
            />
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-500 sm:text-sm">
            <span>
              Posted On: <strong className="font-semibold text-[#070b12]">{post.date}</strong>
            </span>
            <span aria-hidden="true">•</span>
            <span>
              By: <strong className="font-semibold text-lestow">{post.author}</strong>
            </span>
            <span aria-hidden="true">•</span>
            <span>{post.readTime}</span>
          </div>

          <h1 className="mt-3 text-2xl font-bold leading-snug tracking-tight text-[#070b12] sm:text-3xl">
            {post.title}
          </h1>

          <div className="mt-6 space-y-6">
            {post.sections.map((section, sectionIndex) => (
              <section key={sectionIndex} className="space-y-3">
                {section.heading ? (
                  <h2 className="text-lg font-bold text-[#070b12] sm:text-xl">
                    {section.heading}
                  </h2>
                ) : null}
                {section.paragraphs.map((paragraph, pIndex) => (
                  <p
                    key={pIndex}
                    className="text-sm leading-7 text-zinc-700 sm:text-[15px]"
                  >
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>

          <div className="mt-8 rounded-xl border border-lestow/15 bg-[#eef3ff]/70 p-5">
            <h2 className="text-xs font-bold uppercase tracking-wider text-lestow">
              Key Takeaways
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-[#070b12]">
              {post.takeaways.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lestow" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-col gap-4 border-t border-zinc-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
              <IconTag className="h-4 w-4 shrink-0 text-lestow" />
              {post.tags.map((tag, index) => (
                <span key={tag}>
                  {tag}
                  {index < post.tags.length - 1 ? "," : ""}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-zinc-500">Share:</span>
              <ShareLink
                label="Share on Facebook"
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(`/blogs/${post.id}`)}`}
              >
                <IconFacebook className="h-3.5 w-3.5" />
              </ShareLink>
              <ShareLink
                label="Share on X"
                href={`https://x.com/intent/tweet?text=${encodeURIComponent(post.title)}`}
              >
                <IconX className="h-3.5 w-3.5" />
              </ShareLink>
              <ShareLink
                label="Share on LinkedIn"
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`/blogs/${post.id}`)}`}
              >
                <IconLinkedin className="h-3.5 w-3.5" />
              </ShareLink>
            </div>
          </div>
        </article>

        {/* Sticky Right Sidebar */}
        <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
          {/* Search Widget */}
          <div className="rounded-xl border border-zinc-200/90 bg-white p-4 shadow-sm">
            <form
              className="flex overflow-hidden rounded-md border border-zinc-200 focus-within:border-lestow"
              onSubmit={(event) => event.preventDefault()}
            >
              <label className="sr-only" htmlFor="blog-sidebar-search">
                Search blog posts
              </label>
              <input
                id="blog-sidebar-search"
                type="search"
                value={sidebarQuery}
                onChange={(event) => setSidebarQuery(event.target.value)}
                placeholder="Search..."
                className="h-10 min-w-0 flex-1 bg-white px-3 text-sm text-[#070b12] outline-none placeholder:text-zinc-400"
              />
              <button
                type="submit"
                aria-label="Search posts"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center bg-lestow text-white transition hover:bg-lestow-deep"
              >
                <IconSearch className="h-4 w-4" />
              </button>
            </form>
          </div>

          {/* Popular Posts Widget */}
          <div className="rounded-xl border border-zinc-200/90 bg-white p-5 shadow-sm">
            <h2 className="text-base font-bold text-[#070b12]">Popular Posts</h2>
            <ul className="mt-4 space-y-4">
              {popularPosts.length === 0 ? (
                <li className="text-xs text-zinc-500">No matching articles found.</li>
              ) : (
                popularPosts.map((item) => {
                  const isCurrent = item.id === post.id;
                  return (
                    <li key={item.id}>
                      <Link
                        href={`/blogs/${item.id}`}
                        className="group flex items-start gap-3"
                      >
                        <Image
                          src={item.image}
                          alt=""
                          width={72}
                          height={54}
                          unoptimized={item.image.endsWith(".svg")}
                          className="h-14 w-16 shrink-0 rounded-md object-cover bg-zinc-100"
                        />
                        <div className="min-w-0">
                          <p className="text-[11px] font-semibold uppercase tracking-wide text-zinc-400">
                            {item.date}
                          </p>
                          <p
                            className={`mt-0.5 line-clamp-2 text-xs font-bold leading-snug transition-colors group-hover:text-lestow ${
                              isCurrent ? "text-lestow" : "text-[#070b12]"
                            }`}
                          >
                            {item.title}
                          </p>
                        </div>
                      </Link>
                    </li>
                  );
                })
              )}
            </ul>
          </div>

          {/* Blog Category Widget */}
          <div className="rounded-xl border border-zinc-200/90 bg-white p-5 shadow-sm">
            <h2 className="text-base font-bold text-[#070b12]">Blog Category</h2>
            <ul className="mt-4 space-y-2.5">
              {categories.map(([category, count]) => (
                <li key={category}>
                  <Link
                    href="/blogs"
                    className="flex items-center justify-between rounded-lg border border-zinc-100 px-3 py-2 text-sm font-medium text-[#070b12] transition hover:border-lestow/30 hover:bg-[#eef3ff]/60 hover:text-lestow"
                  >
                    <span>{category}</span>
                    <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs font-semibold text-zinc-600">
                      {count}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}

function ShareLink({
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
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-lestow text-white shadow-xs transition hover:-translate-y-0.5 hover:bg-lestow-deep hover:shadow-md"
    >
      {children}
    </a>
  );
}

