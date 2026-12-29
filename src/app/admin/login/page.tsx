"use client";

import type { FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { adminApi, bootstrapCsrf, errorMessage } from "@/lib/admin-api";

export default function AdminLoginPage() {
  const router = useRouter();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      await bootstrapCsrf();
      await adminApi("/auth/admin/login", { method: "POST", body: JSON.stringify({ identifier, password }) });
      router.replace("/admin");
    } catch (reason) {
      setError(errorMessage(reason));
    } finally {
      setLoading(false);
    }
  }

  return <div className="admin-login">
    <section className="admin-login-card" aria-labelledby="admin-login-title">
      <p className="eyebrow">DAMA GOSTAR / PRIVATE WORKSPACE</p>
      <h1 id="admin-login-title">ورود مدیر</h1>
      <p>این بخش فقط برای حساب مدیریتی مجاز است.</p>
      {error ? <div className="admin-alert admin-alert-error" role="alert">{error}</div> : null}
      <form className="admin-form" onSubmit={submit}>
        <div className="admin-field">
          <label htmlFor="admin-identifier">ایمیل یا شناسه ورود</label>
          <input id="admin-identifier" className="admin-input" autoComplete="username" value={identifier} onChange={(event) => setIdentifier(event.target.value)} required />
        </div>
        <div className="admin-field">
          <label htmlFor="admin-password">گذرواژه</label>
          <input id="admin-password" className="admin-input" type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required />
        </div>
        <button className="admin-button" type="submit" disabled={loading}>{loading ? "در حال ورود…" : "ورود امن"}</button>
      </form>
      <p className="admin-muted" style={{ marginTop: 18 }}>حساب عمومی یا ثبت‌نام مشتری در این نسخه وجود ندارد.</p>
      <Link className="text-link" href="/">بازگشت به وب‌سایت</Link>
    </section>
  </div>;
}
