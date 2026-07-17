"use client";

import { useState } from "react";

type NewsletterFormProps = {
  emailLabel: string;
  emailPlaceholder: string;
  submitLabel: string;
  categories: string[];
  success: string;
};

export function NewsletterForm({
  emailLabel,
  emailPlaceholder,
  submitLabel,
  categories,
  success,
}: NewsletterFormProps) {
  const [subscribed, setSubscribed] = useState(false);

  return (
    <form
      className="grid gap-5"
      onSubmit={(event) => {
        event.preventDefault();
        setSubscribed(true);
      }}
    >
      <label className="grid gap-2">
        <span className="text-sm font-medium text-zinc-100">{emailLabel}</span>
        <input
          type="email"
          required
          placeholder={emailPlaceholder}
          className="h-12 rounded-2xl border border-white/10 bg-black/20 px-4 text-sm text-white outline-none transition placeholder:text-zinc-500 focus:border-emerald-300/40"
        />
      </label>

      <div className="grid gap-3 sm:grid-cols-2">
        {categories.map((category) => (
          <label
            key={category}
            className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-zinc-200 transition hover:border-emerald-300/30 hover:bg-white/6"
          >
            <input type="checkbox" className="h-4 w-4 rounded border-white/20 accent-emerald-300" />
            <span>{category}</span>
          </label>
        ))}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          className="inline-flex h-12 items-center justify-center rounded-full bg-orange-300 px-6 text-sm font-semibold text-orange-950 transition hover:bg-orange-200"
        >
          {submitLabel}
        </button>
        {subscribed ? <p className="text-sm text-emerald-200">{success}</p> : null}
      </div>
    </form>
  );
}
