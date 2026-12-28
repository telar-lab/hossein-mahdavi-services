import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const dynamicParams = false;

export function generateStaticParams() {
  return [];
}

export function generateMetadata(): Metadata {
  return {
    title: "خدمت پیدا نشد",
    robots: { index: false, follow: false },
  };
}

export default function ServiceDetailPage(): never {
  notFound();
}
