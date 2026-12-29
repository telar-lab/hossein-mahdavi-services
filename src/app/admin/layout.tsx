import { AdminRoute } from "@/components/admin/admin-route";

export default function AdminLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <AdminRoute>{children}</AdminRoute>;
}
