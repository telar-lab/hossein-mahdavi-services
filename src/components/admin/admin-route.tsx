"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AdminApiError, adminApi, errorMessage } from "@/lib/admin-api";

type AdminIdentity = { id: string; name: string; email: string | null; role: string };
const nav = [
  { href: "/admin", label: "داشبورد" },
  { href: "/admin/requests", label: "درخواست‌ها" },
  { href: "/admin/services", label: "خدمات" },
  { href: "/admin/articles", label: "مقالات" },
  { href: "/admin/portfolio", label: "نمونه‌کارها" },
  { href: "/admin/settings", label: "تنظیمات" },
  { href: "/admin/notifications", label: "پیامک‌ها" },
];

export function AdminRoute({ children }: Readonly<{ children: React.ReactNode }>) {
  const pathname = usePathname();
  if (pathname === "/admin/login") return <>{children}</>;
  return <AdminGate>{children}</AdminGate>;
}

function AdminGate({ children }: Readonly<{ children: React.ReactNode }>) {
  const router = useRouter();
  const [identity, setIdentity] = useState<AdminIdentity | null>(null);
  const [error, setError] = useState("");
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    let active = true;
    adminApi<{ data: AdminIdentity }>("/auth/me")
      .then((response) => { if (active) setIdentity(response.data); })
      .catch((reason: unknown) => {
        if (!active) return;
        if (reason instanceof AdminApiError && reason.status === 401) router.replace("/admin/login");
        else setError(errorMessage(reason));
      })
      .finally(() => { if (active) setChecking(false); });
    return () => { active = false; };
  }, [router]);

  if (checking) return <div className="admin-login"><div className="admin-login-card">در حال بررسی نشست مدیریتی…</div></div>;
  if (!identity) return <div className="admin-login"><div className="admin-login-card"><h1>پنل مدیریت دما گستر</h1><p>{error || "برای ادامه، وارد حساب مدیر شوید."}</p><Link className="admin-button" href="/admin/login">ورود به پنل</Link></div></div>;

  return <AdminShell identity={identity}>{children}</AdminShell>;
}

function AdminShell({ identity, children }: Readonly<{ identity: AdminIdentity; children: React.ReactNode }>) {
  const pathname = usePathname();
  const router = useRouter();
  const [logoutError, setLogoutError] = useState("");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  async function logout() {
    setLogoutError("");
    try {
      await adminApi<null>("/auth/logout", { method: "POST" });
      router.replace("/admin/login");
    } catch (error) { setLogoutError(errorMessage(error)); }
  }

  return <div className="admin-shell">
    <aside className="admin-sidebar">
      <div className="admin-brand">
        <Image className="admin-brand-mark" src="/brand/dama-gostar-emblem.jpeg" alt="" width={42} height={42} />
        <span><strong>دما گستر</strong><small>فضای مدیریت</small></span>
      </div>
      <button className="admin-nav-toggle" type="button" aria-controls="admin-primary-navigation" aria-expanded={mobileNavOpen} onClick={() => setMobileNavOpen((open) => !open)}>{mobileNavOpen ? "بستن منو" : "نمایش منو"}</button>
      <nav id="admin-primary-navigation" className={`admin-nav${mobileNavOpen ? " is-open" : ""}`} aria-label="ناوبری مدیریت">
        {nav.map((item) => <Link href={item.href} key={item.href} aria-current={pathname === item.href ? "page" : undefined} onClick={() => setMobileNavOpen(false)}>{item.label}</Link>)}
      </nav>
      <div className="admin-sidebar-footer">
        <span>{identity.name}</span>
        {identity.email ? <span dir="ltr">{identity.email}</span> : null}
        {logoutError ? <span role="alert">{logoutError}</span> : null}
        <button className="admin-logout" type="button" onClick={logout}>خروج امن</button>
      </div>
    </aside>
    <div className="admin-workspace">
      <div className="admin-topbar"><p>سامانه مدیریت محتوای دما گستر</p><strong>{identity.name}</strong></div>
      {children}
    </div>
  </div>;
}
