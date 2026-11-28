import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CompanyProfile } from "../../components/CompanyProfile";
import { Footer } from "../../components/Footer";
import { Header } from "../../components/Header";
import { companies } from "../../data/companies";

export function generateStaticParams() {
  return companies.map((company) => ({ id: company.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const company = companies.find((item) => item.id === id);
  if (!company) return { title: "Company profile | Lestow" };
  return {
    title: `${company.name} | Lestow`,
    description: company.tagline,
  };
}

export default function ProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <>
      <Header />
      <Suspense fallback={<ProfileSkeleton />}>
        <ProfileBody params={params} />
      </Suspense>
      <Footer />
    </>
  );
}

async function ProfileBody({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const company = companies.find((item) => item.id === id);
  if (!company) notFound();
  return <CompanyProfile company={company} />;
}

function ProfileSkeleton() {
  return (
    <div className="flex-1 bg-[#f4f7fb]">
      <div className="mx-auto max-w-6xl space-y-4 px-4 py-6">
        <div className="h-40 animate-pulse rounded-lg bg-white" />
        <div className="h-12 animate-pulse rounded-lg bg-white" />
        <div className="h-64 animate-pulse rounded-lg bg-white" />
      </div>
    </div>
  );
}
