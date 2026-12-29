"use client";

import type { FormEvent } from "react";
import { useEffect, useMemo, useState } from "react";

type ServiceOption = { id: string | number; title: string; slug: string };
type ApiEnvelope<T> = { success: boolean; data: T; message?: string; errors?: Record<string, string[]> };
type RequestForm = {
  full_name: string;
  phone: string;
  service_id: string;
  city: string;
  area: string;
  address: string;
  description: string;
  preferred_contact_time: string;
};

const emptyForm: RequestForm = {
  full_name: "", phone: "", service_id: "", city: "", area: "",
  address: "", description: "", preferred_contact_time: "",
};
const apiOrigin = (process.env.NEXT_PUBLIC_API_BASE_URL ?? "").replace(/\/+$/, "");

async function apiRequest<T>(path: string, init?: RequestInit): Promise<ApiEnvelope<T>> {
  const response = await fetch(apiOrigin + "/api/v1" + path, {
    ...init,
    credentials: "omit",
    cache: "no-store",
    headers: {
      Accept: "application/json",
      ...(init?.body ? { "Content-Type": "application/json" } : {}),
      ...init?.headers,
    },
  });
  const payload = await response.json().catch(() => null) as ApiEnvelope<T> | null;
  if (!response.ok || !payload?.success) {
    throw new Error(payload?.message || "در حال حاضر امکان ثبت درخواست وجود ندارد. لطفاً بعداً دوباره تلاش کنید.");
  }
  return payload;
}

export function RequestServiceForm() {
  const [services, setServices] = useState<ServiceOption[]>([]);
  const [form, setForm] = useState<RequestForm>(emptyForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [lastPayload, setLastPayload] = useState("");
  const [idempotencyKey, setIdempotencyKey] = useState("");

  useEffect(() => {
    let active = true;
    apiRequest<ServiceOption[]>("/services?per_page=100")
      .then((response) => { if (active) setServices(response.data); })
      .catch((reason: unknown) => { if (active) setError(reason instanceof Error ? reason.message : "دریافت فهرست خدمات ممکن نشد."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const canSubmit = useMemo(() => !loading && !saving && services.length > 0, [loading, saving, services.length]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(""); setSuccess("");
    const payload = {
      full_name: form.full_name.trim(),
      phone: form.phone.trim(),
      service_id: Number(form.service_id),
      city: form.city.trim(),
      area: form.area.trim(),
      address: form.address.trim() || null,
      description: form.description.trim() || null,
      preferred_contact_time: form.preferred_contact_time || null,
    };
    const fingerprint = JSON.stringify(payload);
    const key = lastPayload === fingerprint && idempotencyKey ? idempotencyKey : crypto.randomUUID();
    setLastPayload(fingerprint);
    setIdempotencyKey(key);
    setSaving(true);
    try {
      const response = await apiRequest<{ request_reference: string; status: string }>("/service-requests", {
        method: "POST",
        headers: { "Idempotency-Key": key },
        body: JSON.stringify(payload),
      });
      setSuccess("درخواست شما ثبت شد. کد پیگیری: " + response.data.request_reference);
      setForm(emptyForm);
      setLastPayload("");
      setIdempotencyKey("");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "ثبت درخواست انجام نشد. لطفاً دوباره تلاش کنید.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="request-form-card" aria-labelledby="request-form-title" aria-busy={loading || saving}>
      <div className="request-form-heading">
        <p className="eyebrow">SECURE INTAKE / 07</p>
        <h2 id="request-form-title">فرم درخواست خدمات</h2>
        <p>اطلاعات ضروری را وارد کنید تا درخواست شما برای بررسی اولیه ثبت شود.</p>
      </div>
      {error ? <div className="request-form-message request-form-error" role="alert">{error}</div> : null}
      {success ? <div className="request-form-message request-form-success" role="status">{success}</div> : null}
      {loading ? <p className="request-form-muted" role="status">در حال دریافت فهرست خدمات…</p> : null}
      {!loading && services.length === 0 && !error ? <p className="request-form-muted">در حال حاضر خدمت فعالی برای ثبت درخواست منتشر نشده است.</p> : null}
      <form className="request-form-grid" onSubmit={submit}>
        <div className="request-form-field">
          <label htmlFor="request-full-name">نام و نام خانوادگی</label>
          <input id="request-full-name" name="full_name" autoComplete="name" value={form.full_name} onChange={(event) => setForm({ ...form, full_name: event.target.value })} required maxLength={255} />
        </div>
        <div className="request-form-field">
          <label htmlFor="request-phone">شماره تماس</label>
          <input id="request-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" dir="ltr" value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} required maxLength={255} />
        </div>
        <div className="request-form-field">
          <label htmlFor="request-service">خدمت موردنیاز</label>
          <select id="request-service" name="service_id" value={form.service_id} onChange={(event) => setForm({ ...form, service_id: event.target.value })} required disabled={loading || services.length === 0}>
            <option value="">انتخاب خدمت</option>
            {services.map((service) => <option key={service.id} value={service.id}>{service.title}</option>)}
          </select>
        </div>
        <div className="request-form-field">
          <label htmlFor="request-city">شهر</label>
          <input id="request-city" name="city" value={form.city} onChange={(event) => setForm({ ...form, city: event.target.value })} required maxLength={255} />
        </div>
        <div className="request-form-field">
          <label htmlFor="request-area">محله یا منطقه</label>
          <input id="request-area" name="area" value={form.area} onChange={(event) => setForm({ ...form, area: event.target.value })} required maxLength={255} />
        </div>
        <div className="request-form-field">
          <label htmlFor="request-time">زمان مناسب تماس (اختیاری)</label>
          <select id="request-time" name="preferred_contact_time" value={form.preferred_contact_time} onChange={(event) => setForm({ ...form, preferred_contact_time: event.target.value })}>
            <option value="">بدون ترجیح زمانی</option>
            <option value="morning">صبح</option>
            <option value="midday">میانه روز</option>
            <option value="afternoon">بعدازظهر</option>
          </select>
        </div>
        <div className="request-form-field request-form-field-wide">
          <label htmlFor="request-address">نشانی (اختیاری)</label>
          <input id="request-address" name="address" autoComplete="street-address" value={form.address} onChange={(event) => setForm({ ...form, address: event.target.value })} />
        </div>
        <div className="request-form-field request-form-field-wide">
          <label htmlFor="request-description">شرح کوتاه درخواست (اختیاری)</label>
          <textarea id="request-description" name="description" rows={5} value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} />
        </div>
        <div className="request-form-field-wide request-form-actions">
          <p>بارگذاری تصویر و فایل در این مرحله پشتیبانی نمی‌شود. پس از ثبت، کد پیگیری نمایش داده می‌شود؛ جست‌وجوی عمومی درخواست فعال نیست.</p>
          <button type="submit" className="button button-primary" disabled={!canSubmit || !form.service_id}>{saving ? "در حال ثبت…" : "ثبت درخواست"}</button>
        </div>
      </form>
    </section>
  );
}
