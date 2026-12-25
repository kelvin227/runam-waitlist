"use client";

import { useState, type FormEvent } from "react";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, "");
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

export default function WaitlistForm() {
  const [status, setStatus] = useState<"idle" | "saving" | "done">("idle");
  const [error, setError] = useState("");

  async function join(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setError("");

    if (!url || !key) {
      setError("The waitlist is not connected yet. Please check back soon.");
      return;
    }

    setStatus("saving");
    try {
      const res = await fetch(`${url}/rest/v1/rpc/join_runam_waitlist`, {
        method: "POST",
        headers: {
          apikey: key,
          "Content-Type": "application/json",
          // Legacy anon keys are JWTs and also go in Authorization.
          ...(key.startsWith("eyJ") && { Authorization: `Bearer ${key}` }),
        },
        body: JSON.stringify({
          p_email: data.get("email"),
          p_first_name: data.get("first_name") || null,
          p_interest: data.get("interest"),
          p_consented: data.get("consent") === "on",
          p_company_website: data.get("company_website") ?? "",
        }),
      });
      if (!res.ok) throw new Error();
      setStatus("done");
    } catch {
      setError("We couldn’t save your spot. Check your details and connection, then try again.");
      setStatus("idle");
    }
  }

  if (status === "done") {
    return (
      <div className="card" role="status">
        <h2>You’re on the list 🎉</h2>
        <p>We’ll email you when RunAm is ready for campus.</p>
      </div>
    );
  }

  return (
    <form className="card" onSubmit={join} id="join">
      <h2>Save your spot</h2>
      <label>
        First name (optional)
        <input name="first_name" autoComplete="given-name" maxLength={80} />
      </label>
      <label>
        Email
        <input name="email" type="email" autoComplete="email" required maxLength={254} placeholder="student@campus.edu" />
      </label>
      <label>
        I want to
        <select name="interest" defaultValue="both">
          <option value="both">Get help and earn</option>
          <option value="get_help">Get errands done</option>
          <option value="earn">Earn by running errands</option>
        </select>
      </label>
      {/* Honeypot: hidden from people, filled by bots */}
      <input className="trap" name="company_website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <label className="consent">
        <input name="consent" type="checkbox" required />
        <span>Email me RunAm launch updates. I can unsubscribe anytime.</span>
      </label>
      <button disabled={status === "saving"}>
        {status === "saving" ? "Saving your spot…" : "Join the waitlist"}
      </button>
      {error && <p className="error" role="alert">{error}</p>}
    </form>
  );
}
