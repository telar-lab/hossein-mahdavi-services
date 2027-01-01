"use client";

import type { FormEvent } from "react";
import { useCallback, useEffect, useState } from "react";
import { adminApi, errorMessage } from "@/lib/admin-api";

type PublicationReviewSummary = {
  revision_hash: string | null;
  technical_approved_for_current_revision: boolean;
  editorial_approved_for_current_revision: boolean;
};
type ArticleItem = {
  id: string;
  title: string;
  slug: string;
  status: string;
  published_at: string | null;
  publication_review: PublicationReviewSummary;
};
type ArticleDetail = ArticleItem & { summary: string | null; content: string | null };
type ReviewRecord = {
  id: string;
  review_type: "technical" | "editorial";
  reviewer_user_id: string;
  reviewed_revision_hash: string;
  reviewer_qualification: string | null;
  outcome: "approved" | "changes_required" | "rejected" | "withdrawn";
  notes: string | null;
  created_at: string;
};
type AdminIdentity = { id: string; name: string; email: string; role: "admin" };
const empty = { title: "", slug: "", summary: "", content: "" };

function statusLabel(item: ArticleItem): string {
  if (item.status === "published") return "منتشرشده";
  if (item.status === "archived") return "بایگانی‌شده";
  if (item.publication_review.technical_approved_for_current_revision && item.publication_review.editorial_approved_for_current_revision) return "آماده انتشار";
  if (item.publication_review.technical_approved_for_current_revision) return "در انتظار تأیید تحریریه";
  return "در انتظار بازبینی فنی";
}
function reviewLabel(review: ReviewRecord): string {
  if (review.review_type === "technical") {
    if (review.outcome === "approved") return "تأیید فنی";
    if (review.outcome === "changes_required") return "نیازمند اصلاح فنی";
    return "انصراف از تأیید فنی";
  }
  return review.outcome === "approved" ? "تأیید تحریریه" : review.outcome === "rejected" ? "رد تحریریه" : "رویداد تحریریه";
}

export default function AdminArticlesPage() {
  const [items, setItems] = useState<ArticleItem[]>([]);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<ArticleDetail | null>(null);
  const [reviewHistory, setReviewHistory] = useState<ReviewRecord[]>([]);
  const [reviewOutcome, setReviewOutcome] = useState<"approved" | "changes_required">("approved");
  const [reviewerQualification, setReviewerQualification] = useState("");
  const [reviewNotes, setReviewNotes] = useState("");
  const [editorialNotes, setEditorialNotes] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [saving, setSaving] = useState(false);
  const [reviewBusy, setReviewBusy] = useState(false);

  const load = useCallback(async () => {
    try {
      const response = await adminApi<{ data: ArticleItem[] }>("/admin/articles?per_page=50");
      setItems(response.data);
    } catch (reason) {
      setError(errorMessage(reason));
    }
  }, []);

  useEffect(() => {
    void Promise.resolve().then(async () => {
      try {
        const identity = await adminApi<{ data: AdminIdentity }>("/auth/me");
        setCurrentUserId(identity.data.id);
      } catch (reason) {
        setError(errorMessage(reason));
      }
      await load();
    });
  }, [load]);

  async function edit(id: string) {
    setError("");
    setSuccess("");
    try {
      const response = await adminApi<{ data: ArticleDetail }>("/admin/articles/" + id);
      setEditingId(id);
      setForm({ title: response.data.title, slug: response.data.slug, summary: response.data.summary ?? "", content: response.data.content ?? "" });
      setSelectedArticle(null);
    } catch (reason) {
      setError(errorMessage(reason));
    }
  }

  function cancelEdit() {
    setEditingId(null);
    setForm(empty);
    setError("");
    setSuccess("");
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");
    try {
      const path = editingId ? "/admin/articles/" + editingId : "/admin/articles";
      await adminApi(path, { method: editingId ? "PATCH" : "POST", body: JSON.stringify(form) });
      setForm(empty);
      setEditingId(null);
      setSuccess(editingId
        ? "تغییرات ذخیره شد. تغییر محتوای مؤثر، تأییدهای قبلی را برای نسخه جدید بی‌اعتبار می‌کند."
        : "مقاله به‌صورت پیش‌نویس ایجاد شد.");
      await load();
    } catch (reason) {
      setError(errorMessage(reason));
    } finally {
      setSaving(false);
    }
  }

  async function openReview(id: string) {
    setError("");
    setSuccess("");
    setSelectedArticle(null);
    try {
      const [article, history] = await Promise.all([
        adminApi<{ data: ArticleDetail }>("/admin/articles/" + id),
        adminApi<{ data: ReviewRecord[] }>("/admin/articles/" + id + "/publication-reviews"),
      ]);
      setSelectedArticle(article.data);
      setReviewHistory(history.data);
      setReviewerQualification("");
      setReviewNotes("");
      setEditorialNotes("");
      setReviewOutcome("approved");
    } catch (reason) {
      setError(errorMessage(reason));
    }
  }

  async function recordTechnicalReview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selectedArticle) return;
    setReviewBusy(true);
    setError("");
    setSuccess("");
    try {
      await adminApi("/admin/articles/" + selectedArticle.id + "/technical-review", {
        method: "POST",
        body: JSON.stringify({
          outcome: reviewOutcome,
          reviewer_qualification: reviewerQualification.trim(),
          notes: reviewNotes.trim() || null,
        }),
      });
      await load();
      await openReview(selectedArticle.id);
      setSuccess(reviewOutcome === "approved" ? "تأیید فنی نسخه جاری ثبت شد." : "نیاز به اصلاح فنی ثبت شد.");
    } catch (reason) {
      setError(errorMessage(reason));
    } finally {
      setReviewBusy(false);
    }
  }

  async function recordEditorialDecision(outcome: "approved" | "rejected") {
    if (!selectedArticle) return;
    setReviewBusy(true);
    setError("");
    setSuccess("");
    try {
      await adminApi("/admin/articles/" + selectedArticle.id + "/editorial-approval", {
        method: "POST",
        body: JSON.stringify({ outcome, notes: editorialNotes.trim() || null }),
      });
      await load();
      await openReview(selectedArticle.id);
      setSuccess(outcome === "approved" ? "تأیید تحریریه به‌صورت مستقل ثبت شد." : "رد تحریریه ثبت شد و مقاله منتشر نخواهد شد.");
    } catch (reason) {
      setError(errorMessage(reason));
    } finally {
      setReviewBusy(false);
    }
  }

  async function withdrawReview(id: string, reviewId: string) {
    if (!window.confirm("تأیید فنی خودتان را پس بگیرید؟ رویداد جدید ثبت می‌شود و سابقه حذف نخواهد شد.")) return;
    setReviewBusy(true);
    setError("");
    setSuccess("");
    try {
      await adminApi("/admin/articles/" + id + "/technical-review/" + reviewId + "/withdraw", {
        method: "POST",
        body: JSON.stringify({ notes: "Reviewer withdrew their current technical approval." }),
      });
      await load();
      await openReview(id);
      setSuccess("انصراف از تأیید فنی ثبت شد.");
    } catch (reason) {
      setError(errorMessage(reason));
    } finally {
      setReviewBusy(false);
    }
  }

  async function publish(id: string) {
    setReviewBusy(true);
    setError("");
    setSuccess("");
    try {
      await adminApi("/admin/articles/" + id + "/publish", { method: "POST" });
      await load();
      await openReview(id);
      setSuccess("انتشار مقاله توسط سرور تأیید شد.");
    } catch (reason) {
      setError(errorMessage(reason));
    } finally {
      setReviewBusy(false);
    }
  }

  async function lifecycle(id: string, action: "unpublish" | "archive") {
    const message = action === "archive" ? "این مقاله بایگانی شود؟" : "این مقاله از انتشار خارج شود؟";
    if (!window.confirm(message)) return;
    try {
      await adminApi("/admin/articles/" + id + "/" + action, { method: "POST" });
      await load();
      if (selectedArticle?.id === id) await openReview(id);
    } catch (reason) {
      setError(errorMessage(reason));
    }
  }

  const currentRevision = selectedArticle?.publication_review.revision_hash;
  const latestTechnical = currentRevision
    ? reviewHistory.find((review) => review.review_type === "technical" && review.reviewed_revision_hash === currentRevision)
    : undefined;
  const technicalApproved = selectedArticle?.publication_review.technical_approved_for_current_revision === true;
  const editorialApproved = selectedArticle?.publication_review.editorial_approved_for_current_revision === true;
  const canApproveEditorial = technicalApproved && !editorialApproved && latestTechnical?.outcome === "approved" && latestTechnical.reviewer_user_id !== currentUserId;

  return <>
    <header className="admin-page-head"><div><h1>مقالات و راهنما</h1><p>انتشار فقط پس از بازبینی فنی مجاز و تأیید مستقل تحریریه امکان‌پذیر است.</p></div></header>
    {error ? <div className="admin-alert admin-alert-error" role="alert">{error}</div> : null}
    {success ? <div className="admin-alert admin-alert-success" role="status">{success}</div> : null}
    <section className="admin-card">
      <h2>{editingId ? "ویرایش مقاله" : "مقاله جدید"}</h2>
      <form className="admin-form" onSubmit={save}>
        <div className="admin-field"><label htmlFor="article-title">عنوان</label><input id="article-title" className="admin-input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required /></div>
        <div className="admin-field"><label htmlFor="article-slug">Slug</label><input id="article-slug" className="admin-input" dir="ltr" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} required /></div>
        <div className="admin-field admin-field-full"><label htmlFor="article-summary">خلاصه</label><input id="article-summary" className="admin-input" value={form.summary} onChange={(e) => setForm({ ...form, summary: e.target.value })} /></div>
        <div className="admin-field admin-field-full"><label htmlFor="article-content">متن مقاله (HTML محدود و پاک‌سازی‌شده)</label><textarea id="article-content" className="admin-textarea" value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} /></div>
        <div className="admin-field-full admin-actions"><button className="admin-button" disabled={saving}>{saving ? "در حال ذخیره…" : editingId ? "ذخیره تغییرات" : "ذخیره پیش‌نویس"}</button>{editingId ? <button className="admin-button admin-button-secondary" type="button" onClick={cancelEdit}>لغو ویرایش</button> : null}</div>
      </form>
    </section>

    <section className="admin-card" style={{ marginTop: 18 }}>
      <h2>فهرست مقالات</h2>
      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead><tr><th>عنوان</th><th>Slug</th><th>وضعیت</th><th>شواهد تأیید</th><th>عملیات</th></tr></thead>
          <tbody>
            {items.map((item) => <tr key={item.id}>
              <td>{item.title}</td>
              <td dir="ltr">{item.slug}</td>
              <td><span className="admin-badge">{statusLabel(item)}</span></td>
              <td>{item.publication_review.technical_approved_for_current_revision ? "تأیید فنی معتبر" : "فاقد تأیید فنی معتبر"}{item.publication_review.editorial_approved_for_current_revision ? " · تأیید تحریریه معتبر" : ""}</td>
              <td><div className="admin-actions">
                <button className="admin-button admin-button-secondary" type="button" onClick={() => void edit(item.id)} aria-label={"ویرایش " + item.title}>ویرایش</button>
                <button className="admin-button admin-button-secondary" type="button" onClick={() => void openReview(item.id)}>تاریخچه و تأییدها</button>
                {item.status === "draft" && item.publication_review.technical_approved_for_current_revision && item.publication_review.editorial_approved_for_current_revision
                  ? <button className="admin-button" type="button" disabled={reviewBusy} onClick={() => void publish(item.id)}>انتشار</button>
                  : null}
                {item.status === "published" ? <button className="admin-button admin-button-secondary" type="button" onClick={() => void lifecycle(item.id, "unpublish")}>لغو انتشار</button> : null}
                {item.status !== "archived" ? <button className="admin-button admin-button-secondary" type="button" onClick={() => void lifecycle(item.id, "archive")}>بایگانی</button> : null}
              </div></td>
            </tr>)}
          </tbody>
        </table>
        {items.length === 0 ? <div className="admin-empty">مقاله‌ای ثبت نشده است.</div> : null}
      </div>
    </section>

    {selectedArticle ? <section className="admin-card" style={{ marginTop: 18 }} aria-labelledby="article-review-heading">
      <div className="admin-page-head"><div><h2 id="article-review-heading">تاریخچه و تأیید مقاله: {selectedArticle.title}</h2><p>وضعیت: {statusLabel(selectedArticle)} · نسخه: <code dir="ltr">{currentRevision?.slice(0, 16) ?? "ثبت‌نشده"}…</code></p></div><button className="admin-button admin-button-secondary" type="button" onClick={() => setSelectedArticle(null)}>بستن</button></div>
      {!technicalApproved && selectedArticle.status !== "archived" ? <form className="admin-form" onSubmit={recordTechnicalReview}>
        <div className="admin-field"><label htmlFor="technical-review-outcome">نتیجه بازبینی فنی</label><select id="technical-review-outcome" className="admin-input" value={reviewOutcome} onChange={(e) => setReviewOutcome(e.target.value as "approved" | "changes_required")}><option value="approved">تأیید فنی</option><option value="changes_required">نیازمند اصلاح</option></select></div>
        <div className="admin-field admin-field-full"><label htmlFor="technical-review-qualification">شرح صلاحیت مرتبط بازبین (حداقل ۲۰ نویسه)</label><textarea id="technical-review-qualification" className="admin-textarea" minLength={20} maxLength={2000} required value={reviewerQualification} onChange={(e) => setReviewerQualification(e.target.value)} /></div>
        <div className="admin-field admin-field-full"><label htmlFor="technical-review-notes">دلایل و شواهد تصمیم</label><textarea id="technical-review-notes" className="admin-textarea" maxLength={5000} value={reviewNotes} onChange={(e) => setReviewNotes(e.target.value)} /></div>
        <div className="admin-field-full admin-actions"><button className="admin-button" disabled={reviewBusy || reviewerQualification.trim().length < 20}>{reviewBusy ? "در حال ثبت…" : "ثبت تصمیم فنی"}</button></div>
      </form> : null}
      {technicalApproved && !editorialApproved ? <div className="admin-card" style={{ marginTop: 12 }}>
        <h3>تأیید تحریریه</h3>
        {canApproveEditorial
          ? <><label htmlFor="editorial-review-notes">یادداشت تحریریه (اختیاری)</label><textarea id="editorial-review-notes" className="admin-textarea" value={editorialNotes} onChange={(e) => setEditorialNotes(e.target.value)} /><div className="admin-actions"><button className="admin-button" type="button" disabled={reviewBusy} onClick={() => void recordEditorialDecision("approved")}>تأیید تحریریه</button><button className="admin-button admin-button-secondary" type="button" disabled={reviewBusy || editorialNotes.trim().length === 0} onClick={() => void recordEditorialDecision("rejected")}>رد تحریریه</button></div></>
          : <p role="status">تأیید تحریریه باید توسط کاربری غیر از بازبین فنی ثبت شود.</p>}
      </div> : null}
      <h3>تاریخچه تصمیم‌ها</h3>
      {reviewHistory.length === 0 ? <div className="admin-empty">هنوز تصمیمی ثبت نشده است.</div> : <ol className="admin-review-history">
        {reviewHistory.map((review) => {
          const isCurrent = review.reviewed_revision_hash === currentRevision;
          const isLatestTechnical = review.review_type === "technical" && latestTechnical?.id === review.id;
          return <li key={review.id} className="admin-review-history-item">
            <div><strong>{reviewLabel(review)}</strong> · کاربر #{review.reviewer_user_id} · {new Date(review.created_at).toLocaleString("fa-IR")}</div>
            {review.reviewer_qualification ? <p>شرح صلاحیت: {review.reviewer_qualification}</p> : null}
            <p>نسخه محتوا: <code dir="ltr">{review.reviewed_revision_hash.slice(0, 16)}…</code> · {isCurrent ? "نسخه جاری" : "نسخه قدیمی"}</p>
            {review.notes ? <p>{review.notes}</p> : null}
            {isLatestTechnical && review.outcome === "approved" && review.reviewer_user_id === currentUserId
              ? <button className="admin-button admin-button-secondary" type="button" disabled={reviewBusy} onClick={() => void withdrawReview(selectedArticle.id, review.id)}>پس‌گرفتن تأیید فنی خودم</button>
              : null}
          </li>;
        })}
      </ol>}
    </section> : null}
  </>;
}
