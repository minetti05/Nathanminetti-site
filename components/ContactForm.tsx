"use client";

import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { sourceKey } from "@/lib/contactSources";
import styles from "./ContactForm.module.css";

export type FormCopy = {
  name: string;
  email: string;
  message: string;
  submit: string;
  sending: string;
  success: string;
  error: string;
  required: string;
};

/**
 * Three fields: name, email, message (all required). If the visitor arrived from one of the
 * site's buttons (/contact?via=workshops), that source is kept silently and sent with the
 * message; it only appears in the email subject.
 */
export function ContactForm({ copy }: { copy: FormCopy }) {
  const params = useSearchParams();
  const via = sourceKey(params.get("via"), params.get("inquiry"));
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    setState("sending");
    const data = { ...Object.fromEntries(new FormData(form).entries()), via };
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean };
      if (res.ok && json.ok) {
        setState("sent");
        form.reset();
      } else {
        setState("error");
      }
    } catch {
      setState("error");
    }
  }

  if (state === "sent") {
    return (
      <div className={styles.success} role="status">
        <p>{copy.success}</p>
      </div>
    );
  }

  const req = <span className={styles.req}>({copy.required.toLowerCase()})</span>;

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate>
      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="cf-name">
            {copy.name} {req}
          </label>
          <input id="cf-name" name="name" type="text" autoComplete="name" required />
        </div>
        <div className={styles.field}>
          <label htmlFor="cf-email">
            {copy.email} {req}
          </label>
          <input id="cf-email" name="email" type="email" autoComplete="email" required />
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor="cf-message">
          {copy.message} {req}
        </label>
        <textarea id="cf-message" name="message" rows={8} required />
      </div>

      {/* Honeypot: hidden from people, tempting to bots */}
      <div className={styles.hp} aria-hidden="true">
        <label htmlFor="cf-website">Website</label>
        <input id="cf-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className={styles.actions}>
        <button type="submit" className="btn btn-primary" disabled={state === "sending"}>
          {state === "sending" ? copy.sending : copy.submit}
        </button>
        {state === "error" && (
          <p className={styles.error} role="alert">
            {copy.error}
          </p>
        )}
      </div>
    </form>
  );
}
