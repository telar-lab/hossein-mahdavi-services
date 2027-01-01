"use client";

import type { FormEvent } from "react";
import { useCallback, useEffect, useState } from "react";
import { adminApi, errorMessage } from "@/lib/admin-api";

type ReviewSummary = {
  status: string;
  current_approval: boolean;
  editorial_approved_at: string | null;
  editorial_approved_by_user_id: string | null;
};
type ArticleItem = {
  id: string;
  title: string;
  slug: string;
  status: string;
  published_at: string | null;
  technical_review: ReviewSummary;
};
type ArticleDetail = ArticleItem & { summary: string | null; content: string | null };
type ReviewRecord = {
  id: string;
  reviewer: { id: string; name: string | null };
  qualification_snapshot: string;
  qualification_evidence_reference: string;
  qualification_policy_version: string;
  owner_approval_reference: string;
  eligibility_approved_by_user_id: string;
  content_revision: string;
  outcome: "approved" | "changes_required";
  decision_notes: string;
  decided_at: string;
  revoked_at: string | null;
  is_current: boolean;
};
type AdminIdentity = { id: string; name: string; email: string; role: "admin" };
const empty = { title: "", slug: "", summary: "", content: "" };

function statusLabel(status: string): string {
  const labels: Record<string, string> = {
    draft: "پیش‌نویس",
    pending_technical_review: "در انتظار بازبینی فنی",
    changes_required: "نیازمند اصلاح",
    approved_for_publication: "آماده تأیید تحریریه",
    published: "منتشرشده",
    archived: "بایگانی‌شده",
  };
  return labels[status] ?? status;
}

export default function AdminArticlesPage() {
  const [items, setItems] = useState<ArticleItem[]>([]);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<ArticleDetail | null>(null);
  const [reviewHistory, setReviewHistory] = useState<ReviewRecord[]>([]);
  const [reviewOutcome, setReviewOutcome] = useState<"approved" | "changes_required">("approved");
  const [decisionNotes, setDecisionNotes] = useState("");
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
        ? "تغییرات ذخیره شد. اگر محتوای مؤثر تغییر کرده باشد، تأییدهای قبلی باطل شده‌اند."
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
        adminApi<{ data: ReviewRecord[] }>("/admin/articles/" + id + "/technical-reviews"),
      ]);
      setSelectedArticle(article.data);
      setReviewHistory(history.data);
      setDecisionNotes("");
      setReviewOutcome("approved");
    } catch (reason) {
      setError(errorMessage(reason));
    }
  }

  async function submitForReview(id: string) {
    setReviewBusy(true);
    setError("");
    setSuccess("");
    try {
      await adminApi("/admin/articles/" + id + "/submit-for-technical-review", { method: "POST" });
      await load();
      await openReview(id);
      setSuccess("نسخه مقاله برای بازبینی فنی ارسال شد.");
    } catch (reason) {
      setError(errorMessage(reason));
    } finally {
      setReviewBusy(false);
    }
  }

  async function recordReview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selectedArticle) return;
    setReviewBusy(true);
    setError("");
    setSuccess("");
    try {
      await adminApi("/admin/articles/" + selectedArticle.id + "/technical-reviews", {
        method: "POST",
        body: JSON.stringify({ outcome: reviewOutcome, decision_notes: decisionNotes.trim() }),
      });
      await load();
      await openReview(selectedArticle.id);
      setSuccess(reviewOutcome === "approved" ? "تصمیم تأیید فنی ثبت شد." : "درخواست اصلاح ثبت شد.");
    } catch (reason) {
      setError(errorMessage(reason));
    } finally {
      setReviewBusy(false);
    }
  }

  async function approveEditorial(id: string) {
    setReviewBusy(true);
    setError("");
    setSuccess("");
    try {
      await adminApi("/admin/articles/" + id + "/editorial-approval", { method: "POST" });
      await load();
      await openReview(id);
      setSuccess("تأیید تحریریه به‌صورت مستقل ثبت شد.");
    } catch (reason) {
      setError(errorMessage(reason));
    } finally {
      setReviewBusy(false);
    }
  }

  async function withdrawReview(id: string, reviewId: string) {
    if (!window.confirm("تصمیم فنی خودتان را پس بگیرید؟ سابقه تصمیم حفظ می‌شود و مقاله به پیش‌نویس برمی‌گردد.")) return;
    setReviewBusy(true);
    setError("");
    setSuccess("");
    try {
      await adminApi("/admin/articles/" + id + "/technical-reviews/" + reviewId + "/withdraw", { method: "POST" });
      await load();
      await openReview(id);
      setSuccess("انصراف از تصمیم ثبت شد؛ سابقه بازبینی حذف نشده است.");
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

  return <>
    <header className="admin-page-head"><div><h1>مقالات و راهنما</h1><p>مدیریت محتوا با بازبینی فنی مستقل و تأیید تحریریه پیش از انتشار.</p></div></header>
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
          <thead><tr><th>عنوان</th><th>Slug</th><th>وضعیت</th><th>وضعیت تأییدها</th><th>عملیات</th></tr></thead>
          <tbody>
            {items.map((item) => <tr key={item.id}>
              <td>{item.title}</td>
              <td dir="ltr">{item.slug}</td>
              <td><span className="admin-badge">{statusLabel(item.status)}</span></td>
              <td>{item.technical_review.current_approval ? "تأیید فنی معتبر" : "فاقد تأیید فنی معتبر"}{item.technical_review.editorial_approved_at ? " · تأیید تحریریه ثبت شده" : ""}</td>
              <td><div className="admin-actions">
                <button className="admin-button admin-button-secondary" type="button" onClick={() => void edit(item.id)} aria-label={"ویرایش " + item.title}>ویرایش</button>
                <button className="admin-button admin-button-secondary" type="button" onClick={() => void openReview(item.id)}>تاریخچه بازبینی</button>
                {item.status === "draft" || item.status === "changes_required"
                  ? <button className="admin-button" type="button" disabled={reviewBusy} onClick={() => void submitForReview(item.id)}>ارسال برای بازبینی فنی</button>
                  : null}
                {item.status === "pending_technical_review"
                  ? <button className="admin-button" type="button" disabled={reviewBusy} onClick={() => void openReview(item.id)}>ثبت بازبینی فنی</button>
                  : null}
                {item.status === "approved_for_publication" && item.technical_review.current_approval && !item.technical_review.editorial_approved_at
                  ? <button className="admin-button" type="button" disabled={reviewBusy} onClick={() => void approveEditorial(item.id)}>تأیید تحریریه</button>
                  : null}
                {item.status === "approved_for_publication" && item.technical_review.current_approval && item.technical_review.editorial_approved_at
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
      <div className="admin-page-head"><div><h2 id="article-review-heading">بازبینی مقاله: {selectedArticle.title}</h2><p>وضعیت: {statusLabel(selectedArticle.status)}</p></div><button className="admin-button admin-button-secondary" type="button" onClick={() => setSelectedArticle(null)}>بستن</button></div>
      {selectedArticle.status === "pending_technical_review" ? <form className="admin-form" onSubmit={recordReview}>
        <div className="admin-field"><label htmlFor="technical-review-outcome">نتیجه بازبینی فنی</label><select id="technical-review-outcome" className="admin-input" value={reviewOutcome} onChange={(e) => setReviewOutcome(e.target.value as "approved" | "changes_required")}><option value="approved">تأیید فنی</option><option value="changes_required">نیازمند اصلاح</option></select></div>
        <div className="admin-field admin-field-full"><label htmlFor="technical-review-notes">دلایل و شواهد تصمیم (حداقل ۱۰ نویسه)</label><textarea id="technical-review-notes" className="admin-textarea" minLength={10} maxLength={5000} required value={decisionNotes} onChange={(e) => setDecisionNotes(e.target.value)} /></div>
        <div className="admin-field-full admin-actions"><button className="admin-button" disabled={reviewBusy || decisionNotes.trim().length < 10}>{reviewBusy ? "در حال ثبت…" : "ثبت تصمیم فنی"}</button></div>
      </form> : null}
      {selectedArticle.status === "approved_for_publication" && selectedArticle.technical_review.current_approval && !selectedArticle.technical_review.editorial_approved_at
        ? <p>بازبینی فنی معتبر است. تأیید تحریریه باید توسط مدیر دیگری ثبت شود.</p>
        : null}
      <h3>تاریخچه تصمیم‌های فنی</h3>
      {reviewHistory.length === 0 ? <div className="admin-empty">هنوز تصمیم فنی ثبت نشده است.</div> : <ol className="admin-review-history">
        {reviewHistory.map((review) => <li key={review.id} className="admin-review-history-item">
          <div><strong>{review.outcome === "approved" ? "تأیید فنی" : "نیازمند اصلاح"}</strong> · {review.reviewer.name ?? "مدیر بازبین"} · {new Date(review.decided_at).toLocaleString("fa-IR")}</div>
          <p>صلاحیت: {review.qualification_snapshot} · نسخه سیاست: {review.qualification_policy_version}</p>
          <p>مرجع تأیید مالک: <span dir="ltr">{review.owner_approval_reference}</span></p>
          <p>نسخه محتوا: <code dir="ltr">{review.content_revision.slice(0, 16)}…</code> · {review.is_current ? "نسخه جاری" : "نسخه قدیمی"}</p>
          <p>{review.decision_notes}</p>
          {review.revoked_at ? <p>تصمیم پس گرفته شده: {new Date(review.revoked_at).toLocaleString("fa-IR")}</p> : null}
          {!review.revoked_at && review.reviewer.id === currentUserId
            ? <button className="admin-button admin-button-secondary" type="button" disabled={reviewBusy} onClick={() => void withdrawReview(selectedArticle.id, review.id)}>پس‌گرفتن تصمیم خودم</button>
            : null}
        </li>)}
      </ol>}
    </section> : null}
  </>;
}
