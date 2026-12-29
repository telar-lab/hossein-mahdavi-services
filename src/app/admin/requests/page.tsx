"use client";

import { useCallback, useEffect, useState } from "react";
import { adminApi, errorMessage } from "@/lib/admin-api";

type RequestRow = { id: string; request_reference: string; full_name: string; phone: string; service_title: string; status: string; created_at: string };
const statuses = ["new", "reviewing", "contact_needed", "in_progress", "completed", "cancelled"];

export default function AdminRequestsPage() {
  const [items, setItems] = useState<RequestRow[]>([]);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState<string | null>(null);
  const load = useCallback(async () => {
    try { const response = await adminApi<{ data: RequestRow[] }>("/admin/service-requests?per_page=50"); setItems(response.data); setError(""); }
    catch (reason) { setError(errorMessage(reason)); }
  }, []);
  useEffect(() => { void Promise.resolve().then(load); }, [load]);

  async function changeStatus(id: string, status: string) {
    setBusy(id); setError("");
    try { await adminApi("/admin/service-requests/" + id + "/status", { method: "PATCH", body: JSON.stringify({ status }) }); await load(); }
    catch (reason) { setError(errorMessage(reason)); }
    finally { setBusy(null); }
  }

  return <>
    <header className="admin-page-head"><div><h1>درخواست‌های مشتریان</h1><p>مشاهده و تغییر وضعیت درخواست‌ها طبق گردش‌کار مصوب.</p></div><button className="admin-button admin-button-secondary" onClick={() => void load()}>به‌روزرسانی</button></header>
    {error ? <div className="admin-alert admin-alert-error" role="alert">{error}</div> : null}
    <section className="admin-card"><div className="admin-table-wrap"><table className="admin-table">
      <thead><tr><th>کد پیگیری</th><th>نام مشتری</th><th>تلفن</th><th>خدمت</th><th>وضعیت</th><th>تاریخ</th></tr></thead>
      <tbody>{items.map((item) => <tr key={item.id}>
        <td dir="ltr">{item.request_reference}</td><td>{item.full_name}</td><td dir="ltr">{item.phone}</td><td>{item.service_title}</td>
        <td><select className="admin-select" value={item.status} disabled={busy === item.id} onChange={(event) => void changeStatus(item.id, event.target.value)} aria-label={"تغییر وضعیت درخواست "+item.request_reference}>{statuses.map((status) => <option key={status} value={status}>{status}</option>)}</select></td>
        <td>{new Date(item.created_at).toLocaleDateString("fa-IR")}</td>
      </tr>)}</tbody></table>
      {items.length === 0 ? <div className="admin-empty">درخواستی برای نمایش وجود ندارد.</div> : null}
    </div></section>
  </>;
}
