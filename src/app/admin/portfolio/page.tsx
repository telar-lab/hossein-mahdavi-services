"use client";

import type { FormEvent } from "react";
import { useCallback, useEffect, useState } from "react";
import { adminApi, errorMessage } from "@/lib/admin-api";

type ProjectItem = { id: string; title: string; slug: string; status: string; project_date: string | null };
const empty = { title: "", slug: "", summary: "", description: "", project_date: "" };

export default function AdminPortfolioPage() {
  const [items, setItems] = useState<ProjectItem[]>([]);
  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const load = useCallback(async () => {
    try { const response = await adminApi<{ data: ProjectItem[] }>("/admin/portfolio?per_page=50"); setItems(response.data); }
    catch (reason) { setError(errorMessage(reason)); }
  }, []);
  useEffect(() => { void Promise.resolve().then(load); }, [load]);
  async function create(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setSaving(true); setError("");
    try {
      const payload = { ...form, project_date: form.project_date || null };
      await adminApi("/admin/portfolio", { method: "POST", body: JSON.stringify(payload) });
      setForm(empty); await load();
    } catch (reason) { setError(errorMessage(reason)); }
    finally { setSaving(false); }
  }
  async function publish(id: string) {
    try { await adminApi("/admin/portfolio/" + id + "/publish", { method: "POST" }); await load(); }
    catch (reason) { setError(errorMessage(reason)); }
  }
  return <>
    <header className="admin-page-head"><div><h1>نمونه‌کارها</h1><p>ثبت و انتشار پروژه‌های تأییدشده.</p></div></header>
    {error ? <div className="admin-alert admin-alert-error" role="alert">{error}</div> : null}
    <section className="admin-card"><h2>پروژه جدید</h2><form className="admin-form" onSubmit={create}>
      <div className="admin-field"><label htmlFor="project-title">عنوان پروژه</label><input id="project-title" className="admin-input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required /></div>
      <div className="admin-field"><label htmlFor="project-slug">Slug</label><input id="project-slug" className="admin-input" dir="ltr" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} required /></div>
      <div className="admin-field"><label htmlFor="project-date">تاریخ پروژه</label><input id="project-date" className="admin-input" type="date" value={form.project_date} onChange={(e) => setForm({ ...form, project_date: e.target.value })} /></div>
      <div className="admin-field"><label htmlFor="project-summary">خلاصه</label><input id="project-summary" className="admin-input" value={form.summary} onChange={(e) => setForm({ ...form, summary: e.target.value })} required /></div>
      <div className="admin-field admin-field-full"><label htmlFor="project-description">شرح پروژه</label><textarea id="project-description" className="admin-textarea" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required /></div>
      <div className="admin-field-full"><button className="admin-button" disabled={saving}>{saving ? "در حال ذخیره…" : "ذخیره پیش‌نویس"}</button></div>
    </form></section>
    <section className="admin-card" style={{ marginTop: 18 }}><h2>فهرست پروژه‌ها</h2><div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>عنوان</th><th>Slug</th><th>وضعیت</th><th>عملیات</th></tr></thead><tbody>
      {items.map((item) => <tr key={item.id}><td>{item.title}</td><td dir="ltr">{item.slug}</td><td><span className="admin-badge">{item.status}</span></td><td>{item.status === "draft" ? <button className="admin-button" onClick={() => void publish(item.id)}>انتشار</button> : "—"}</td></tr>)}
    </tbody></table>{items.length === 0 ? <div className="admin-empty">نمونه‌کاری ثبت نشده است.</div> : null}</div></section>
    <p className="admin-muted" style={{ marginTop: 12 }}>مدیریت تصاویر گالری تا تکمیل سیاست رسانه و ذخیره‌سازی خصوصی غیرفعال است.</p>
  </>;
}
