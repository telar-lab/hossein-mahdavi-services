import type { Metadata } from "next";
import { notFound } from "next/navigation";

// No client-approved articles are available yet. Keep every unknown, draft,
// inactive, deleted, or unpublished slug indistinguishable from a missing
// article until the publication-aware content and safe-rendering contracts
// are implemented.
export const dynamicParams = false;

export function generateStaticParams() {
  return [];
}

export function generateMetadata(): Metadata {
  return {
    title: "مطلب پیدا نشد",
    robots: { index: false, follow: false },
  };
}

export default function ArticleDetailPage(): never {
  notFound();
}
