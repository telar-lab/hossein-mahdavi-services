"use client";

import type { FormEvent } from "react";
import { useCallback, useEffect, useState } from "react";
import { adminApi, errorMessage } from "@/lib/admin-api";

type ServiceItem = { id: string; title: string; slug: string; summary: string | null; status: string; is_active: boolean };
const empty = { title: "", slug: "", summary: "", description: "" };

export default function AdminServicesPage() {
  const [items, setItems] = useState<ServiceItem[]>([]);
  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [saving, setSaving] = useState(false);
  const load = useCallback(async () => {
    try { const response = await adminApi<{ data: ServiceItem[] }>("/admin/services?per_page=50"); setItems(response.data); }
    catch (reason) { setError(errorMessage(reason)); }
  }, []);
  useEffect(() => { void Promise.resolve().then(load); }, [load]);

  async function create(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setSaving(true); setError(""); setSuccess("");
    try {
      await adminApi("/admin/services", { method: "POST", body: JSON.stringify(form) });
      setForm(empty); setSuccess("خدمت به‌صورت پیش‌نویس ایجاد شد."); await load();
    } catch (reason) { setError(errorMessage(reason)); }
    finally { setSaving(false); }
  }
  async function publish(id: string) {
    try { await adminApi("/admin/services/" + id + "/publish", { method: "POST" }); await load(); }
    catch (reason) { setError(errorMessage(reason)); }
  }
  async function activate(item: ServiceItem) {
    try { await adminApi("/admin/services/" + item.id + "/activation", { method: "PATCH", body: JSON.stringify({ is_active: !item.is_active }) }); await load(); }
    catch (reason) { setError(errorMessage(reason)); }
  }

  return <>
    <header className="admin-page-head"><div><h1>مدیریت خدمات</h1><p>ایجاد پیش‌نویس، انتشار و فعال‌سازی مستقل خدمات.</p></div></header>
    {error ? <div className="admin-alert admin-alert-error" role="alert">{error}</div> : null}
    {success ? <div className="admin-alert admin-alert-success" role="status">{success}</div> : null}
    <section className="admin-card admin-stack">
      <h2>افزودن خدمت</h2>
      <form className="admin-form" onSubmit={create}>
        <div className="admin-field"><label htmlFor="service-title">عنوان</label><input id="service-title" className="admin-input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required /></div>
        <div className="admin-field"><label htmlFor="service-slug">شناسه نشانی (Slug)</label><input id="service-slug" className="admin-input" dir="ltr" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} required /></div>
        <div className="admin-field admin-field-full"><label htmlFor="service-summary">خلاصه</label><input id="service-summary" className="admin-input" value={form.summary} onChange={(e) => setForm({ ...form, summary: e.target.value })} /></div>
        <div className="admin-field admin-field-full"><label htmlFor="service-description">توضیحات (HTML محدود و پاک‌سازی‌شده)</label><textarea id="service-description" className="admin-textarea" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required /></div>
        <div className="admin-field-full"><button className="admin-button" disabled={saving}>{saving ? "در حال ذخیره…" : "ذخیره پیش‌نویس"}</button></div>
      </form>
    </section>
    <section className="admin-card" style={{ marginTop: 18 }}><h2>فهرست خدمات</h2><div className="admin-table-wrap"><table className="admin-table">
      <thead><tr><th>عنوان</th><th>Slug</th><th>وضعیت</th><th>فعال</th><th>عملیات</th></tr></thead>
      <tbody>{items.map((item) => <tr key={item.id}><td>{item.title}</td><td dir="ltr">{item.slug}</td><td><span className="admin-badge">{item.status}</span></td><td>{item.is_active ? "بله" : "خیر"}</td><td><div className="admin-actions">{item.status !== "published" && item.status !== "archived" ? <button className="admin-button" onClick={() => void publish(item.id)}>انتشار</button> : null}{item.status !== "archived" ? <button className="admin-button admin-button-secondary" onClick={() => void activate(item)}>{item.is_active ? "غیرفعال‌سازی" : "فعال‌سازی"}</button> : null}</div></td></tr>)}</tbody>
    </table>{items.length === 0 ? <div className="admin-empty">هنوز خدمتی ثبت نشده است.</div> : null}</div></section>
  </>;
}
