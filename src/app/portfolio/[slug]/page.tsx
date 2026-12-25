import type { Metadata } from "next";
import { notFound } from "next/navigation";

// No client-approved portfolio records are available yet. Keep every unknown,
// draft, inactive, or unapproved slug outside the public surface until a
// publication-aware content source and authorization contract are implemented.
export const dynamicParams = false;

export function generateStaticParams() {
  return [];
}

export function generateMetadata(): Metadata {
  return {
    title: "پروژه پیدا نشد",
    robots: { index: false, follow: false },
  };
}

export default function PortfolioDetailPage(): never {
  notFound();
}
