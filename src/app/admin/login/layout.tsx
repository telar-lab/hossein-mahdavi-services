import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ورود مدیر",
};

export default function AdminLoginLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
