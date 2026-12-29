"use client";

import type { FormEvent } from "react";
import { useCallback, useEffect, useState } from "react";
import { adminApi, errorMessage } from "@/lib/admin-api";

type ArticleItem = { id: string; title: string; slug: string; status: string; published_at: string | null };
const empty = { title: "", slug: "", summary: "", content: "" };

export default function AdminArticlesPage() {
  const [items, setItems] = useState<ArticleItem[]>([]);
  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const load = useCallback(async () => {
    try { const response = await adminApi<{ data: ArticleItem[] }>("/admin/articles?per_page=50"); setItems(response.data); }
    catch (reason) { setError(errorMessage(reason)); }
  }, []);
  useEffect(() => { void Promise.resolve().then(load); }, [load]);
  async function create(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setSaving(true); setError("");
    try { await adminApi("/admin/articles", { method: "POST", body: JSON.stringify(form) }); setForm(empty); await load(); }
    catch (reason) { setError(errorMessage(reason)); }
    finally { setSaving(false); }
  }
  async function publish(id: string) {
    try { await adminApi("/admin/articles/" + id + "/publish", { method: "POST" }); await load(); }
    catch (reason) { setError(errorMessage(reason)); }
  }
  return <>
    <header className="admin-page-head"><div><h1>مقالات و راهنما</h1><p>مدیریت محتوای آموزشی و چرخه انتشار.</p></div></header>
    {error ? <div className="admin-alert admin-alert-error" role="alert">{error}</div> : null}
    <section className="admin-card"><h2>مقاله جدید</h2><form className="admin-form" onSubmit={create}>
      <div className="admin-field"><label htmlFor="article-title">عنوان</label><input id="article-title" className="admin-input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required /></div>
      <div className="admin-field"><label htmlFor="article-slug">Slug</label><input id="article-slug" className="admin-input" dir="ltr" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} required /></div>
      <div className="admin-field admin-field-full"><label htmlFor="article-summary">خلاصه</label><input id="article-summary" className="admin-input" value={form.summary} onChange={(e) => setForm({ ...form, summary: e.target.value })} required /></div>
      <div className="admin-field admin-field-full"><label htmlFor="article-content">متن مقاله</label><textarea id="article-content" className="admin-textarea" value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} required /></div>
      <div className="admin-field-full"><button className="admin-button" disabled={saving}>{saving ? "در حال ذخیره…" : "ذخیره پیش‌نویس"}</button></div>
    </form></section>
    <section className="admin-card" style={{ marginTop: 18 }}><h2>فهرست مقالات</h2><div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>عنوان</th><th>Slug</th><th>وضعیت</th><th>عملیات</th></tr></thead><tbody>
      {items.map((item) => <tr key={item.id}><td>{item.title}</td><td dir="ltr">{item.slug}</td><td><span className="admin-badge">{item.status}</span></td><td>{item.status === "draft" ? <button className="admin-button" onClick={() => void publish(item.id)}>انتشار</button> : "—"}</td></tr>)}
    </tbody></table>{items.length === 0 ? <div className="admin-empty">مقاله‌ای ثبت نشده است.</div> : null}</div></section>
  </>;
}
