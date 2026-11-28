import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { BlogDetail } from "../../components/BlogDetail";
import { Footer } from "../../components/Footer";
import { Header } from "../../components/Header";
import { BLOG_POSTS } from "../../data/blogs";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ id: post.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const post = BLOG_POSTS.find((item) => item.id === id);
  if (!post) return { title: "Blog | Lestow" };
  return {
    title: `${post.title} | Lestow`,
    description: post.excerpt,
  };
}

export default function BlogDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <>
      <Header />
      <main className="flex-1 bg-[#f3f4f6]">
        <Suspense fallback={<BlogDetailSkeleton />}>
          <BlogDetailBody params={params} />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}

async function BlogDetailBody({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const post = BLOG_POSTS.find((item) => item.id === id);
  if (!post) notFound();
  return <BlogDetail post={post} allPosts={BLOG_POSTS} />;
}

function BlogDetailSkeleton() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:py-10">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="h-[520px] animate-pulse rounded-xl bg-white" />
        <div className="space-y-6">
          <div className="h-20 animate-pulse rounded-xl bg-white" />
          <div className="h-64 animate-pulse rounded-xl bg-white" />
          <div className="h-44 animate-pulse rounded-xl bg-white" />
        </div>
      </div>
    </div>
  );
}

