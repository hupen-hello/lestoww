import type { Metadata } from "next";
import Link from "next/link";
import { BlogGrid } from "../components/BlogGrid";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import { BLOG_POSTS, BLOGS_PER_PAGE } from "../data/blogs";

export const metadata: Metadata = {
  title: "Blogs | Lestow",
  description: "Notes on websites, iOS apps, UI/UX design, and how clear calls to action keep users moving.",
};

export default function BlogsPage() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-[#f3f4f6]">
        <section className="lestow-grid border-b border-white/15 text-white">
          <div className="mx-auto max-w-6xl px-4 pt-8 pb-14 sm:pt-10 sm:pb-16">
            <nav aria-label="Breadcrumb" className="text-xs text-white/75 sm:text-sm">
              <ol className="flex items-center gap-1.5">
                <li>
                  <Link href="/" className="transition hover:text-lestow-lime">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">›</li>
                <li className="font-semibold text-white">Blogs</li>
              </ol>
            </nav>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-8 sm:py-10">
          <BlogGrid posts={BLOG_POSTS} pageSize={BLOGS_PER_PAGE} />
        </section>
      </main>
      <Footer />
    </>
  );
}
