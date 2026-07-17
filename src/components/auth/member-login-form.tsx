"use client";

import { useState } from "react";
import { ShieldCheck } from "lucide-react";

type MemberLoginFormProps = {
  emailLabel: string;
  passwordLabel: string;
  submitLabel: string;
  success: string;
};

export function MemberLoginForm({
  emailLabel,
  passwordLabel,
  submitLabel,
  success,
}: MemberLoginFormProps) {
  const [submitted, setSubmitted] = useState(false);

  return (
    <form
      className="grid gap-5"
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(true);
      }}
    >
      <label className="grid gap-2">
        <span className="text-sm font-medium text-zinc-100">{emailLabel}</span>
        <input
          type="email"
          required
          className="h-12 rounded-2xl border border-white/10 bg-black/20 px-4 text-sm text-white outline-none transition focus:border-emerald-300/40"
        />
      </label>

      <label className="grid gap-2">
        <span className="text-sm font-medium text-zinc-100">{passwordLabel}</span>
        <input
          type="password"
          required
          className="h-12 rounded-2xl border border-white/10 bg-black/20 px-4 text-sm text-white outline-none transition focus:border-emerald-300/40"
        />
      </label>

      <button
        type="submit"
        className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-emerald-300 px-6 text-sm font-semibold text-emerald-950 transition hover:bg-emerald-200"
      >
        <ShieldCheck className="h-4 w-4" />
        {submitLabel}
      </button>

      {submitted ? <p className="text-sm text-emerald-200">{success}</p> : null}
    </form>
  );
}
