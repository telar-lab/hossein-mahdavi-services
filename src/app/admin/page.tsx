"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { adminApi, errorMessage } from "@/lib/admin-api";

type DashboardStatus = "new" | "reviewing" | "contact_needed" | "in_progress" | "completed" | "cancelled";
type Dashboard = {
  summary?: {
    total_requests?: number;
    new_requests?: number;
    reviewing_requests?: number;
    in_progress_requests?: number;
    completed_requests?: number;
  };
  recent_requests?: Array<{
    id: string;
    request_reference: string;
    full_name: string;
    service_title: string;
    status: string;
    created_at: string;
  }>;
  generated_at?: string;
};

const statusLabels: Record<DashboardStatus, string> = {
  new: "جدید",
  reviewing: "در حال بررسی",
  contact_needed: "نیازمند تماس",
  in_progress: "در حال انجام",
  completed: "تکمیل‌شده",
  cancelled: "لغوشده",
};

function formatCount(value: number | undefined): string {
  return typeof value === "number" && Number.isFinite(value)
    ? new Intl.NumberFormat("fa-IR").format(value)
    : "—";
}

function formatDateTime(value: string): string {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "—"
    : new Intl.DateTimeFormat("fa-IR", {
        dateStyle: "medium",
        timeStyle: "short",
        timeZone: "Asia/Tehran",
      }).format(date);
}

function getStatusLabel(value: string): string {
  return Object.prototype.hasOwnProperty.call(statusLabels, value)
    ? statusLabels[value as DashboardStatus]
    : "وضعیت نامشخص";
}

export default function AdminDashboardPage() {
  const [data, setData] = useState<Dashboard | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const requestVersion = useRef(0);

  const load = useCallback(async () => {
    const version = ++requestVersion.current;
    try {
      const response = await adminApi<{ data: Dashboard }>("/admin/dashboard");
      if (version !== requestVersion.current) return;
      setData(response.data);
      setError("");
    } catch (reason) {
      if (version === requestVersion.current) setError(errorMessage(reason));
    } finally {
      if (version === requestVersion.current) setLoading(false);
    }
  }, []);

  const refresh = useCallback(() => {
    setLoading(true);
    setError("");
    void load();
  }, [load]);

  useEffect(() => {
    let active = true;
    const version = ++requestVersion.current;

    void Promise.resolve()
      .then(() => adminApi<{ data: Dashboard }>("/admin/dashboard"))
      .then((response) => {
        if (!active || version !== requestVersion.current) return;
        setData(response.data);
        setError("");
      })
      .catch((reason: unknown) => {
        if (active && version === requestVersion.current) setError(errorMessage(reason));
      })
      .finally(() => {
        if (active && version === requestVersion.current) setLoading(false);
      });

    return () => {
      active = false;
      requestVersion.current += 1;
    };
  }, []);

  const summary = data?.summary ?? {};
  const metrics = [
    { label: "کل درخواست‌ها", value: summary.total_requests, href: "/admin/requests" },
    { label: "جدید", value: summary.new_requests, href: "/admin/requests?status=new" },
    { label: "در حال بررسی", value: summary.reviewing_requests, href: "/admin/requests?status=reviewing" },
    { label: "در حال انجام", value: summary.in_progress_requests, href: "/admin/requests?status=in_progress" },
    { label: "تکمیل‌شده", value: summary.completed_requests, href: "/admin/requests?status=completed" },
  ];
  const recentRequests = data?.recent_requests ?? [];

  return (
    <>
      <header className="admin-page-head">
        <div>
          <h1>داشبورد</h1>
          <p>نمای کلی درخواست‌های ثبت‌شده و وضعیت جاری آن‌ها.</p>
          {data?.generated_at ? <small className="admin-dashboard-updated">آخرین به‌روزرسانی: {formatDateTime(data.generated_at)}</small> : null}
        </div>
        <button className="admin-button admin-button-secondary" type="button" onClick={refresh} disabled={loading}>
          {loading ? "در حال دریافت…" : "به‌روزرسانی"}
        </button>
      </header>

      {error ? (
        <div className="admin-alert admin-alert-error admin-dashboard-error" role="alert">
          <span>{error}</span>
          <button className="admin-button admin-button-secondary" type="button" onClick={refresh} disabled={loading}>
            {loading ? "در حال تلاش دوباره…" : "تلاش دوباره"}
          </button>
        </div>
      ) : null}

      {loading && !data ? (
        <section className="admin-grid admin-dashboard-grid" aria-label="در حال دریافت خلاصه درخواست‌ها" aria-busy="true">
          {Array.from({ length: 5 }, (_, index) => (
            <div className="admin-stat admin-dashboard-skeleton" key={index}>
              <span>در حال دریافت…</span><strong aria-hidden="true">—</strong>
            </div>
          ))}
        </section>
      ) : null}

      {data ? (
        <>
          <section className="admin-grid admin-dashboard-grid" aria-label="خلاصه درخواست‌ها">
            {metrics.map((metric) => (
              <Link className="admin-stat admin-stat-link" href={metric.href} key={metric.label}
                aria-label={metric.label + ": " + formatCount(metric.value) + "، مشاهده درخواست‌ها"}>
                <span>{metric.label}</span>
                <strong>{formatCount(metric.value)}</strong>
                <small>مشاهده فهرست <span aria-hidden="true">←</span></small>
              </Link>
            ))}
          </section>

          <section className="admin-card admin-dashboard-recent" aria-labelledby="dashboard-recent-title">
            <div className="admin-dashboard-section-head">
              <div>
                <h2 id="dashboard-recent-title">آخرین درخواست‌ها</h2>
                <p>درخواست‌های اخیر بر اساس زمان ثبت</p>
              </div>
              <Link className="admin-button admin-button-secondary" href="/admin/requests">مشاهده همه درخواست‌ها</Link>
            </div>

            {recentRequests.length > 0 ? (
              <>
                <div className="admin-table-wrap admin-dashboard-desktop">
                  <table className="admin-table">
                    <thead><tr><th>کد پیگیری</th><th>نام</th><th>خدمت</th><th>وضعیت</th><th>تاریخ ثبت</th></tr></thead>
                    <tbody>
                      {recentRequests.map((item) => (
                        <tr key={item.id}>
                          <td dir="ltr"><Link className="admin-dashboard-reference" href={"/admin/requests/" + encodeURIComponent(item.id)}
                            aria-label={"مشاهده جزئیات درخواست " + item.request_reference}>{item.request_reference || "—"}</Link></td>
                          <td>{item.full_name || "نام ثبت نشده"}</td>
                          <td>{item.service_title || "خدمت ثبت نشده"}</td>
                          <td><span className="admin-badge">{getStatusLabel(item.status)}</span></td>
                          <td>{formatDateTime(item.created_at)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="admin-dashboard-mobile">
                  {recentRequests.map((item) => (
                    <article className="admin-dashboard-request-card" key={item.id}>
                      <div className="admin-dashboard-request-top">
                        <Link className="admin-dashboard-reference" href={"/admin/requests/" + encodeURIComponent(item.id)}
                          aria-label={"مشاهده جزئیات درخواست " + item.request_reference}>{item.request_reference || "—"}</Link>
                        <span className="admin-badge">{getStatusLabel(item.status)}</span>
                      </div>
                      <h3>{item.full_name || "نام ثبت نشده"}</h3>
                      <p>{item.service_title || "خدمت ثبت نشده"}</p>
                      <time dateTime={item.created_at}>{formatDateTime(item.created_at)}</time>
                    </article>
                  ))}
                </div>
              </>
            ) : (
              <div className="admin-empty admin-dashboard-empty">
                <p>{summary.total_requests === 0 ? "هنوز درخواستی ثبت نشده است." : typeof summary.total_requests === "number" ? "در حال حاضر درخواست اخیری برای نمایش در دسترس نیست." : "اطلاعات درخواست‌های اخیر در دسترس نیست."}</p>
                <Link className="admin-button admin-button-secondary" href="/admin/requests">رفتن به فهرست درخواست‌ها</Link>
              </div>
            )}
          </section>
        </>
      ) : null}
    </>
  );
}
