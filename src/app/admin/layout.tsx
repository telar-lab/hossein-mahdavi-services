import type { Metadata } from "next";
import { AdminRoute } from "@/components/admin/admin-route";

export const metadata: Metadata = {
  title: {
    default: "پنل مدیریت دما گستر",
    template: "%s | پنل مدیریت دما گستر",
  },
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <AdminRoute>{children}</AdminRoute>;
}
