"use client";

import type { FormEvent } from "react";
import { useCallback, useEffect, useState } from "react";
import { adminApi, errorMessage } from "@/lib/admin-api";

type ProjectItem = { id: string; title: string; slug: string; status: string; project_date: string | null };
type ProjectDetail = ProjectItem & { summary: string | null; description: string | null };
const empty = { title: "", slug: "", summary: "", description: "", project_date: "" };

export default function AdminPortfolioPage() {
  const [items, setItems] = useState<ProjectItem[]>([]);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [saving, setSaving] = useState(false);
  const load = useCallback(async () => {
    try { const response = await adminApi<{ data: ProjectItem[] }>("/admin/portfolio?per_page=50"); setItems(response.data); }
    catch (reason) { setError(errorMessage(reason)); }
  }, []);
  useEffect(() => { void Promise.resolve().then(load); }, [load]);
  async function edit(id: string) {
    setError(""); setSuccess("");
    try {
      const response = await adminApi<{ data: ProjectDetail }>("/admin/portfolio/" + id);
      setEditingId(id);
      setForm({ title: response.data.title, slug: response.data.slug, summary: response.data.summary ?? "", description: response.data.description ?? "", project_date: response.data.project_date ?? "" });
    } catch (reason) { setError(errorMessage(reason)); }
  }
  function cancelEdit() { setEditingId(null); setForm(empty); setError(""); setSuccess(""); }
  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setSaving(true); setError(""); setSuccess("");
    try {
      const path = editingId ? "/admin/portfolio/" + editingId : "/admin/portfolio";
      const payload = { ...form, project_date: form.project_date || null };
      await adminApi(path, { method: editingId ? "PATCH" : "POST", body: JSON.stringify(payload) });
      setForm(empty); setEditingId(null);
      setSuccess(editingId ? "تغییرات نمونه‌کار ذخیره شد." : "نمونه‌کار به‌صورت پیش‌نویس ایجاد شد.");
      await load();
    } catch (reason) { setError(errorMessage(reason)); }
    finally { setSaving(false); }
  }
  async function publish(id: string) {
    try { await adminApi("/admin/portfolio/" + id + "/publish", { method: "POST" }); await load(); }
    catch (reason) { setError(errorMessage(reason)); }
  }
  async function lifecycle(id: string, action: "unpublish" | "archive") {
    const message = action === "archive" ? "این نمونه‌کار بایگانی شود؟" : "این نمونه‌کار از انتشار خارج شود؟";
    if (!window.confirm(message)) return;
    try { await adminApi("/admin/portfolio/" + id + "/" + action, { method: "POST" }); await load(); }
    catch (reason) { setError(errorMessage(reason)); }
  }
  return <>
    <header className="admin-page-head"><div><h1>نمونه‌کارها</h1><p>ثبت، ویرایش و انتشار پروژه‌های تأییدشده.</p></div></header>
    {error ? <div className="admin-alert admin-alert-error" role="alert">{error}</div> : null}
    {success ? <div className="admin-alert admin-alert-success" role="status">{success}</div> : null}
    <section className="admin-card"><h2>{editingId ? "ویرایش نمونه‌کار" : "پروژه جدید"}</h2><form className="admin-form" onSubmit={save}>
      <div className="admin-field"><label htmlFor="project-title">عنوان پروژه</label><input id="project-title" className="admin-input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required /></div>
      <div className="admin-field"><label htmlFor="project-slug">Slug</label><input id="project-slug" className="admin-input" dir="ltr" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} required /></div>
      <div className="admin-field"><label htmlFor="project-date">تاریخ پروژه</label><input id="project-date" className="admin-input" type="date" value={form.project_date} onChange={(e) => setForm({ ...form, project_date: e.target.value })} /></div>
      <div className="admin-field"><label htmlFor="project-summary">خلاصه</label><input id="project-summary" className="admin-input" value={form.summary} onChange={(e) => setForm({ ...form, summary: e.target.value })} required /></div>
      <div className="admin-field admin-field-full"><label htmlFor="project-description">شرح پروژه</label><textarea id="project-description" className="admin-textarea" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required /></div>
      <div className="admin-field-full admin-actions"><button className="admin-button" disabled={saving}>{saving ? "در حال ذخیره…" : editingId ? "ذخیره تغییرات" : "ذخیره پیش‌نویس"}</button>{editingId ? <button className="admin-button admin-button-secondary" type="button" onClick={cancelEdit}>لغو ویرایش</button> : null}</div>
    </form></section>
    <section className="admin-card" style={{ marginTop: 18 }}><h2>فهرست پروژه‌ها</h2><div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>عنوان</th><th>Slug</th><th>وضعیت</th><th>عملیات</th></tr></thead><tbody>
      {items.map((item) => <tr key={item.id}><td>{item.title}</td><td dir="ltr">{item.slug}</td><td><span className="admin-badge">{item.status}</span></td><td><div className="admin-actions"><button className="admin-button admin-button-secondary" type="button" onClick={() => void edit(item.id)} aria-label={"ویرایش " + item.title}>ویرایش</button>{item.status === "draft" ? <button className="admin-button" type="button" onClick={() => void publish(item.id)}>انتشار</button> : null}{item.status === "published" ? <button className="admin-button admin-button-secondary" type="button" onClick={() => void lifecycle(item.id, "unpublish")}>لغو انتشار</button> : null}{item.status !== "archived" ? <button className="admin-button admin-button-secondary" type="button" onClick={() => void lifecycle(item.id, "archive")}>بایگانی</button> : null}</div></td></tr>)}
    </tbody></table>{items.length === 0 ? <div className="admin-empty">نمونه‌کاری ثبت نشده است.</div> : null}</div></section>
    <p className="admin-muted" style={{ marginTop: 12 }}>مدیریت تصاویر گالری تا تکمیل سیاست رسانه و ذخیره‌سازی خصوصی غیرفعال است.</p>
  </>;
}
