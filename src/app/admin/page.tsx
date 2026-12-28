"use client";

import { useEffect, useState } from "react";
import { adminApi, errorMessage } from "@/lib/admin-api";

type Dashboard = {
  summary: { total_requests: number; new_requests: number; reviewing_requests: number; in_progress_requests: number; completed_requests: number };
  recent_requests: Array<{ id: string; request_reference: string; full_name: string; service_title: string; status: string; created_at: string }>;
  generated_at: string;
};

export default function AdminDashboardPage() {
  const [data, setData] = useState<Dashboard | null>(null);
  const [error, setError] = useState("");
  useEffect(() => {
    adminApi<{ data: Dashboard }>("/admin/dashboard").then((response) => setData(response.data)).catch((reason) => setError(errorMessage(reason)));
  }, []);

  return <>
    <header className="admin-page-head"><div><h1>داشبورد</h1><p>نمای کلی درخواست‌های ثبت‌شده و وضعیت جاری آن‌ها.</p></div></header>
    {error ? <div className="admin-alert admin-alert-error" role="alert">{error}</div> : null}
    {!data && !error ? <div className="admin-card admin-empty">در حال دریافت اطلاعات…</div> : null}
    {data ? <>
      <div className="admin-grid">
        {[
          ["کل درخواست‌ها", data.summary.total_requests],
          ["جدید", data.summary.new_requests],
          ["در حال بررسی", data.summary.reviewing_requests],
          ["در حال انجام", data.summary.in_progress_requests],
        ].map(([label, value]) => <div className="admin-stat" key={label}><span>{label}</span><strong>{value}</strong></div>)}
      </div>
      <section className="admin-card">
        <h2>آخرین درخواست‌ها</h2>
        <div className="admin-table-wrap">
          <table className="admin-table"><thead><tr><th>کد پیگیری</th><th>نام</th><th>خدمت</th><th>وضعیت</th><th>تاریخ</th></tr></thead>
            <tbody>{data.recent_requests.map((item) => <tr key={item.id}><td dir="ltr">{item.request_reference}</td><td>{item.full_name}</td><td>{item.service_title}</td><td><span className="admin-badge">{item.status}</span></td><td>{new Date(item.created_at).toLocaleDateString("fa-IR")}</td></tr>)}</tbody>
          </table>
          {data.recent_requests.length === 0 ? <div className="admin-empty">هنوز درخواستی ثبت نشده است.</div> : null}
        </div>
      </section>
    </> : null}
  </>;
}
